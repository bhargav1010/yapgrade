// Plays lines out loud. One recording holds a whole story, and we play the piece with the line you want.
type Voice = { url: string; clips: [start: number, end: number][] };

const loaded = new Map<string, Promise<Voice>>();
const ready = new Set<string>();

const BOX = "yapgrade-voice";
const KEEP = 30; // recordings, a few MB each
async function keep(box: Cache, name: string, res: Response) {
  await box.put(name, res);
  const all = await box.keys(); // oldest first
  await Promise.all(all.slice(0, -KEEP).map((old) => box.delete(old)));
}

export const isReady = (lines: string[]) => ready.has(JSON.stringify(lines));

// Safe to call early and often: each set of lines is fetched once.
export function loadVoice(lines: string[]): Promise<Voice> {
  const id = JSON.stringify(lines);
  const known = loaded.get(id);
  if (known) return known;
  const job = (async () => {
    // Free voice requests are few, so this browser keeps its recordings.
    const box = "caches" in window ? await caches.open(BOX).catch(() => null) : null; // can be missing or blocked: then we just ask again
    const name = `/voice/${encodeURIComponent(id)}`;
    let res = await box?.match(name).catch(() => undefined);
    if (!res) {
      res = await fetch("/api/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lines }) });
      if (!res.ok) throw new Error((await res.json()).error);
      if (box) await keep(box, name, res.clone()).catch(() => {});
    }
    const clips = JSON.parse(res.headers.get("X-Clips") ?? "[]");
    return { url: URL.createObjectURL(await res.blob()), clips };
  })();
  loaded.set(id, job);
  job.then(() => ready.add(id)).catch(() => loaded.delete(id)); // so you can try again
  return job;
}

// The sound of some lines of a recording, first to last, as 16 kHz samples: the same as your own recordings.
export async function samplesOf(script: string[], first: number, last: number): Promise<Int16Array> {
  const { url, clips } = await loadVoice(script);
  const sound = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await (await fetch(url)).arrayBuffer());
  const part = sound.getChannelData(0).slice(Math.floor(clips[first][0] * 16000), Math.ceil(clips[last][1] * 16000));
  return Int16Array.from(part, (v) => Math.max(-1, Math.min(1, v)) * 0x7fff);
}

export class Player {
  private audio: HTMLAudioElement | null = null;
  private turn = 0; // goes up with every play or stop, so an older one knows it is over

  stop() {
    this.turn++; // the loop below sees this and ends
    this.audio?.pause();
  }

  // Plays the wanted lines one after another. "script" is every line in the recording.
  // onLine is told which one is playing, and onTime how much of it has been said (0 to 1). Resolves when it is over or was stopped; throws if there is no voice.
  async play(script: string[], wanted: number[], slow = false, onLine?: (index: number) => void, onTime?: (part: number) => void) {
    this.stop();
    const turn = this.turn;
    const audio = (this.audio ??= new Audio()); // always the same one: Safari trusts the player you started with a click
    const { url, clips } = await loadVoice(script);
    if (turn !== this.turn) return;
    if (audio.src !== url) {
      audio.src = url;
      await new Promise<void>((done, fail) => {
        audio.onloadedmetadata = () => done();
        audio.onerror = () => fail(new Error("The recording could not be played."));
      });
    }
    for (const index of wanted) {
      if (turn !== this.turn) return;
      const [start, end] = clips[index];
      onLine?.(index);
      audio.currentTime = start;
      audio.playbackRate = slow ? 0.7 : 1; // browsers keep the pitch the same
      try {
        await audio.play();
      } catch (error) {
        if (turn !== this.turn) return;
        // The browser wants a click before the first sound. The Listen button gives it one.
        if (error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "AbortError")) return;
        throw error;
      }
      await new Promise<void>((done) => {
        const timer = setInterval(() => {
          if (turn === this.turn && audio.currentTime < end && !audio.ended) return onTime?.((audio.currentTime - start) / (end - start));
          clearInterval(timer);
          done();
        }, 25);
      });
      if (turn === this.turn) audio.pause();
    }
  }
}
