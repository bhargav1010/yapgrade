// Server only: reads lines out loud with Gemini. Free voice requests are few, so one request reads a whole
// story, we find the pauses between the lines, and the recording is kept in .cache/voice for next time.
// Online only the temporary folder can be written to, and it is emptied now and then. The browser keeps a copy too.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { askGoogle, CoachError, VOICE_MODELS } from "./gemini";

export type Spoken = { audio: string; clips: [start: number, end: number][] }; // base64 WAV, and where each line is, in seconds

const FOLDER = process.env.VERCEL ? path.join(tmpdir(), "yapgrade-voice") : path.join(process.cwd(), ".cache", "voice");
const KEEP = 100; // recordings, about 2 MB each
const FRAME = 0.02; // seconds

const running = new Map<string, Promise<Spoken>>(); // asked twice at once: read it only once

export function speak(lines: string[]): Promise<Spoken> {
  const id = createHash("sha256").update(JSON.stringify(lines)).digest("hex").slice(0, 32);
  const job = running.get(id) ?? read(id, lines).finally(() => running.delete(id));
  running.set(id, job);
  return job;
}

async function read(id: string, lines: string[]): Promise<Spoken> {
  const file = path.join(FOLDER, `${id}.json`);
  const kept = await readFile(file, "utf8").catch(() => null);
  if (kept) return JSON.parse(kept) as Spoken;

  const parts = await askGoogle(VOICE_MODELS, {
    contents: [{ parts: [{ text: lines.join("\n\n[long pause]\n\n") }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } } },
  }, 60_000);
  const sound = parts.find((p) => p.inlineData)?.inlineData;
  if (!sound) throw new CoachError("The voice did not answer. Please try again.");
  const wav = asWav(Buffer.from(sound.data, "base64"), sound.mimeType);
  const spoken: Spoken = { audio: wav.toString("base64"), clips: findLines(wav, lines) };
  try {
    await mkdir(FOLDER, { recursive: true });
    await writeFile(file, JSON.stringify(spoken));
    await tidy();
  } catch (error) {
    console.error("Keeping the voice:", error); // you can still listen, it is just not kept
  }
  return spoken;
}

async function tidy() {
  const names = await readdir(FOLDER);
  if (names.length <= KEEP) return;
  const files = await Promise.all(names.map(async (name) => ({ name, at: (await stat(path.join(FOLDER, name))).mtimeMs })));
  for (const { name } of files.sort((a, b) => b.at - a.at).slice(KEEP)) await rm(path.join(FOLDER, name), { force: true });
}

// Some voice models send bare samples ("audio/L16;rate=24000"). Browsers need the 44-byte header.
function asWav(sound: Buffer, type: string): Buffer {
  if (sound.toString("ascii", 0, 4) === "RIFF") return sound;
  const rate = Number(type.match(/rate=(\d+)/)?.[1] ?? 24000);
  const head = Buffer.alloc(44);
  head.write("RIFF", 0); head.writeUInt32LE(36 + sound.length, 4); head.write("WAVEfmt ", 8);
  head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(1, 22);
  head.writeUInt32LE(rate, 24); head.writeUInt32LE(rate * 2, 28); head.writeUInt16LE(2, 32); head.writeUInt16LE(16, 34);
  head.write("data", 36); head.writeUInt32LE(sound.length, 40);
  return Buffer.concat([head, sound]);
}

// Which pauses are the ones between lines? Long ones, near where a line of that length should end.
export function findLines(wav: Buffer, lines: string[]): [number, number][] {
  const data = wav.indexOf("data") + 8;
  const step = Math.round(wav.readUInt32LE(24) * FRAME) * 2; // bytes in one frame
  const loud: number[] = [];
  for (let at = data; at + step <= wav.length; at += step) {
    let sum = 0;
    for (let i = at; i < at + step; i += 2) sum += wav.readInt16LE(i) ** 2;
    loud.push(Math.sqrt(sum / (step / 2)));
  }
  const quiet = loud.reduce((a, b) => Math.max(a, b), 0) * 0.03;
  const first = Math.max(0, loud.findIndex((v) => v >= quiet));
  const last = loud.findLastIndex((v) => v >= quiet) + 1;

  const pauses: { from: number; to: number }[] = [];
  for (let i = first, from = -1; i < last; i++) {
    if (loud[i] < quiet) { if (from < 0) from = i; }
    else if (from >= 0) { if (i - from >= 6) pauses.push({ from, to: i }); from = -1; }
  }

  // Dynamic programming: best[p] = the best score when pause p ends line n.
  const letters = lines.map((l) => [...l.replace(/\[[^\]]*\]/g, "").trim()].length + 4); // [excited] is a direction for the voice, and not read out
  const total = letters.reduce((a, b) => a + b, 0);
  const cuts = lines.length - 1;
  const speech = (upTo: number) => { // spoken frames before a moment, without the pauses
    let sum = upTo - first;
    for (const p of pauses) if (p.to <= upTo) sum -= p.to - p.from;
    return sum;
  };
  const before = pauses.map((p) => speech(p.from));
  const spoken = speech(last) || 1;
  let best = pauses.map(() => 0);
  const came: number[][] = [];
  let share = 0;
  for (let n = 0; n < cuts; n++) {
    share += letters[n];
    const wanted = share / total;
    const next = pauses.map((p, i) => {
      let from = -1;
      if (n > 0) for (let k = n - 1; k < i; k++) if (from < 0 || best[k] > best[from]) from = k;
      if (i < n || (n > 0 && from < 0)) return { score: -Infinity, from };
      const long = Math.min(2, (p.to - p.from) * FRAME);
      return { score: (n > 0 ? best[from] : 0) + long - Math.abs(before[i] / spoken - wanted) * 12, from };
    });
    best = next.map((x) => x.score);
    came.push(next.map((x) => x.from));
  }
  const picked: number[] = [];
  if (cuts > 0 && pauses.length >= cuts) {
    let at = best.indexOf(Math.max(...best));
    for (let n = cuts - 1; n >= 0; n--) { picked.unshift(at); at = came[n][at]; }
  }
  if (picked.length < cuts) throw new CoachError("The voice read this too fast to follow. Please try again.");

  const edge = 4; // frames of quiet kept around each line, so no sound is cut off
  return lines.map((_, n) => [
    Math.max(0, (n === 0 ? first : pauses[picked[n - 1]].to) - edge) * FRAME,
    Math.min(loud.length, (n === cuts ? last : pauses[picked[n]].from) + edge) * FRAME,
  ]);
}
