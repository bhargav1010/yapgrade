// How your voice goes up and down. Worked out in the browser from the recording, so it uses no AI requests.
// Pitch is counted in steps, like the keys of a piano (12 steps = an octave), from the middle of your own voice.
// So a deep voice and a high voice are measured in the same way.
export const STEP = 0.03; // seconds between two points of the line
export const FLAT = 4; // less movement than this sounds flat
export const LIVELY = 7; // more than this sounds lively

export type Voice = {
  line: (number | null)[]; // one point every STEP seconds. null = no clear note there: a pause, or a sound like "s"
  movement: number; // steps between your low and your high notes
  flat: { from: number; to: number } | null; // the longest stretch on nearly one note, in seconds
};

const RATE = 8000; // enough for pitch, and half the work
const HOP = RATE * STEP;
const WINDOW = 320; // samples compared: 40 ms
const [LOW, HIGH] = [70, 400]; // the notes people speak on, in Hz
const LEAST = 1; // seconds of clear voice needed to judge a talk
const LONG_FLAT = 6; // seconds

const at = (sorted: number[], share: number) => sorted[Math.round((sorted.length - 1) * share)] ?? 0;
const inOrder = (list: number[]) => [...list].sort((a, b) => a - b);
const spread = (notes: number[]) => { const s = inOrder(notes); return at(s, 0.9) - at(s, 0.1); };

// The note at one moment, in Hz: a voice repeats itself, and we look for how soon it does. 0 = no clear note.
function noteAt(x: Float32Array, from: number): number {
  const [least, most] = [Math.floor(RATE / HIGH), Math.ceil(RATE / LOW)];
  if (from + WINDOW + most + 1 >= x.length) return 0;
  let own = 0;
  for (let i = from; i < from + WINDOW; i++) own += x[i] ** 2;
  let moved = 0;
  for (let i = from + least; i < from + least + WINDOW; i++) moved += x[i] ** 2;
  const like: number[] = [];
  let best = 0;
  for (let lag = least; lag <= most; lag++) {
    let sum = 0;
    for (let i = from; i < from + WINDOW; i++) sum += x[i] * x[i + lag];
    const r = sum / Math.sqrt(own * moved + 1);
    like.push(r);
    best = Math.max(best, r);
    moved += x[from + lag + WINDOW] ** 2 - x[from + lag] ** 2;
  }
  if (best < 0.6) return 0;
  // Twice as long also fits, so take the first peak that is nearly as good as the best one.
  const peak = like.findIndex((r, i) => i > 0 && i < like.length - 1 && r >= best * 0.9 && r >= like[i - 1] && r >= like[i + 1]);
  if (peak < 0) return 0;
  const [a, b, c] = [like[peak - 1], like[peak], like[peak + 1]];
  const between = (a - c) / (2 * (a - 2 * b + c) || 1); // the top lies between two samples
  return RATE / (least + peak + between);
}

// samples = 16 kHz, one channel. least = seconds of clear voice needed. null = the sound was not clear enough to say anything.
export function hearVoice(samples: Int16Array, least = LEAST): Voice | null {
  const x = new Float32Array(samples.length >> 1);
  for (let i = 0; i < x.length; i++) x[i] = (samples[2 * i] + samples[2 * i + 1]) / 2;
  const loud: number[] = [];
  for (let from = 0; from + WINDOW <= x.length; from += HOP) {
    let sum = 0;
    for (let i = from; i < from + WINDOW; i++) sum += x[i] ** 2;
    loud.push(Math.sqrt(sum / WINDOW));
  }
  const sorted = inOrder(loud);
  const quiet = Math.max(30, at(sorted, 0.95) * 0.1, Math.min(at(sorted, 0.05) * 2, at(sorted, 0.95) * 0.3)); // the last part: the noise of the room, unless you never paused
  const raw = loud.map((v, i) => (v > quiet ? noteAt(x, i * HOP) : 0));
  // One point far from both neighbours is a wrong guess, so each point takes the middle of the notes around it.
  const smooth = raw.map((v, i) => {
    const near = raw.slice(Math.max(0, i - 2), i + 3).filter(Boolean);
    return v && near.length >= 3 ? at(inOrder(near), 0.5) : 0;
  });
  const heard = smooth.filter(Boolean);
  if (heard.length * STEP < least) return null;
  const middle = at(inOrder(heard), 0.5);
  const line = smooth.map((v) => {
    const steps = v ? 12 * Math.log2(v / middle) : null;
    return steps !== null && Math.abs(steps) <= 14 ? steps : null; // further away is nearly always a wrong guess
  });
  const notes = line.filter((v) => v !== null);
  return { line, movement: Math.round(spread(notes) * 10) / 10, flat: findFlat(line) };
}

// The longest stretch where every few seconds sound flat.
function findFlat(line: (number | null)[]): Voice["flat"] {
  const size = Math.round(LONG_FLAT / STEP);
  let best: Voice["flat"] = null;
  let start = -1;
  for (let i = 0; i + size <= line.length; i += 10) {
    const notes = line.slice(i, i + size).filter((v) => v !== null);
    const flat = notes.length > size * 0.25 && spread(notes) < FLAT * 0.8;
    if (!flat) { start = -1; continue; }
    if (start < 0) start = i;
    if (!best || i + size - start > (best.to - best.from) / STEP) best = { from: start * STEP, to: (i + size) * STEP };
  }
  return best;
}

const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / (list.length || 1);

// How far the voice climbs (+) or falls (-) on the last word, in steps.
export function ending({ line }: Voice): number {
  const notes = line.filter((v) => v !== null);
  return mean(notes.slice(-5)) - mean(notes.slice(-18, -8));
}

// Where the highest note is: 0 = at the start, 1 = at the end.
export function peakAt({ line }: Voice): number {
  const from = line.findIndex((v) => v !== null);
  const used = line.slice(from, line.findLastIndex((v) => v !== null) + 1);
  // Three points together, so one odd point does not win.
  const near = used.map((_, i) => { const few = used.slice(Math.max(0, i - 1), i + 2).filter((v) => v !== null); return few.length === 3 ? mean(few) : -Infinity; });
  return near.indexOf(Math.max(...near)) / Math.max(1, used.length - 1);
}
