// Server only: takes the recording out of a request and checks it. We never store it.
const MAX_BYTES = 5 * 1024 * 1024; // about 2.5 minutes of 16 kHz mono audio

// Check the WAV header: PCM, one channel, 16,000 samples per second.
const isExpectedWav = (b: Buffer) =>
  b.length > 44 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WAVE" &&
  b.readUInt16LE(20) === 1 && b.readUInt16LE(22) === 1 && b.readUInt32LE(24) === 16000;
// Speech to text invents words when there is only silence, so look for a voice first.
function isSilent(b: Buffer): boolean {
  const FRAME = 480 * 2; // 30 ms
  let loud = 0;
  for (let at = 44; at + FRAME <= b.length; at += FRAME) {
    let sum = 0;
    for (let i = at; i < at + FRAME; i += 2) sum += b.readInt16LE(i) ** 2;
    if (Math.sqrt(sum / 480) > 200) loud++;
  }
  return loud < 4;
}

type Recording = { form: FormData; wav: Buffer; error?: undefined } | { error: string; status: number };

export async function readRecording(request: Request): Promise<Recording> {
  // Check the size before reading the body into memory.
  const length = Number(request.headers.get("content-length"));
  if (!length || length > MAX_BYTES) return { error: "The recording is too large.", status: 413 };

  const form = await request.formData().catch(() => null);
  const audio = form?.get("audio");
  if (!form || !(audio instanceof Blob) || audio.size === 0) return { error: "No recording was received.", status: 400 };

  const wav = Buffer.from(await audio.arrayBuffer());
  if (!isExpectedWav(wav)) return { error: "Could not read the recording. Please record again.", status: 400 };

  if (isSilent(wav)) return { error: "I could not hear you. Check your microphone and try again.", status: 422 };
  return { form, wav };
}
