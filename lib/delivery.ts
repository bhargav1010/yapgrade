// How you spoke, not what you said: speed, long pauses, filler words and repeated words.
// All of it is worked out in the browser, so it uses no AI requests.
import type { LanguageId } from "./languages";
import { hearVoice, type Voice } from "./modulation";
import { plain } from "./plain";

export type Count = { word: string; count: number };
export type Delivery = {
  seconds: number; // from your first word to your last
  words: number;
  speed: number; // words a minute
  pauses: number; // longer than LONG
  longest: number; // seconds
  fillers: Count[];
  repeats: Count[];
  voice: Voice | null; // the ups and downs. null = not clear enough, or several answers together
};

const FRAME = 480; // samples: 30 ms at 16 kHz
export const LONG = 1.2; // seconds. A shorter pause is just a breath
export const EASY = [100, 170]; // words a minute that are easy to follow, in English

// --- Pauses: stretches much quieter than your own voice ---
export function findPauses(samples: Int16Array, least = LONG) {
  const loud: number[] = [];
  for (let at = 0; at + FRAME <= samples.length; at += FRAME) {
    let sum = 0;
    for (let i = at; i < at + FRAME; i++) sum += samples[i] ** 2;
    loud.push(Math.sqrt(sum / FRAME));
  }
  const sorted = [...loud].sort((a, b) => a - b);
  const part = (share: number) => sorted[Math.floor((sorted.length - 1) * share)] ?? 0;
  const room = part(0.05); // the noise of the room
  const quiet = room + (part(0.95) - room) * 0.12;
  // One loud frame alone is a click, not a word.
  const voice = loud.map((v, i) => v > quiet && ((loud[i - 1] ?? 0) > quiet || (loud[i + 1] ?? 0) > quiet));
  const first = voice.indexOf(true);
  const last = voice.lastIndexOf(true);
  const pauses: number[] = [];
  for (let i = first, silent = 0; first >= 0 && i <= last; i++) {
    if (!voice[i]) { silent++; continue; }
    const seconds = (silent * FRAME) / 16000;
    if (seconds >= least) pauses.push(seconds);
    silent = 0;
  }
  return { seconds: first < 0 ? 0 : ((last - first + 1) * FRAME) / 16000, pauses };
}

// --- Words ---
const HUM = /^(u+m+|u+h+|u+h+m+|e+r+m*|h+m+|m+h*m+|a+h+)$/; // sounds you make while you think
const HUM_SCRIPT = new Set(["उम", "उम्म", "उह", "हम्म", "ఉమ్", "ఉమ్మ్", "హ్మ్మ్", "మ్మ్"]);
const isHum = (word: string) => HUM.test(word) || HUM_SCRIPT.has(word);

// Your words without "um" and "uh". They are counted, but they are not grammar mistakes.
export function withoutHums(text: string): string {
  const kept: string[] = [];
  let hummed = false;
  for (const word of text.split(/\s+/)) {
    if (isHum(plain(word))) {
      hummed = true;
      if (kept.length) kept[kept.length - 1] = kept[kept.length - 1].replace(/,$/, ""); // the comma belonged to the "um"
      continue;
    }
    if (!(hummed && plain(word) === plain(kept.at(-1) ?? ""))) kept.push(word); // "I, uh, I went" is one "I"
    hummed = false;
  }
  const left = kept.join(" ");
  return plain(left) ? left[0].toUpperCase() + left.slice(1) : text;
}

// "like" and "you know" are often real words: "I like tea", "it was like a dream", "do you know him?"
const set = (words: string) => new Set(words.split(" "));
const BEFORE_LIKE = set("was were is are it's that's and but so just um uh know be i'm");
const A_THING = set("a an the this that my his her our their me him them it you");
const ASKING = set("do did if as don't didn't would should could let");
const KNOWN = set("what how why that where who when the him her them it about if this a my");

function findFillers(text: string, language: LanguageId): Count[] {
  const words = text.split(/\s+/).filter((w) => plain(w));
  const clean = words.map(plain);
  const comma = words.map((w) => /[,.…]$/.test(w));
  const found: string[] = [];
  clean.forEach((word, i) => {
    const [before = "", next = ""] = [clean[i - 1], clean[i + 1]];
    if (isHum(word)) found.push(/m/.test(word) ? "um" : "uh");
    else if (language === "en") {
      if (word === "like" && (comma[i] || ((comma[i - 1] || BEFORE_LIKE.has(before)) && !A_THING.has(next)))) found.push("like");
      if (word === "you" && next === "know" && !ASKING.has(before) && !(KNOWN.has(clean[i + 2]) && !comma[i + 1])) found.push("you know");
      if (word === "i" && next === "mean" && before !== "what") found.push("I mean");
      if (word === "basically" || word === "actually" || word === "literally") found.push(word);
    } else if (["मतलब", "అంటే"].includes(word)) found.push(word); // real words, but common fillers too
  });
  // Said once, a real word is not a habit.
  return tally(found).filter((f) => f.count > 1 || f.word === "um" || f.word === "uh");
}

const COMMON = set("about above after again also always another around because been before being came come could does doing done down each even every from gave give goes going gone good have having here into just know like long made make many more most much need never only other over people really said same some something take than that that's their them then there there's these they they're thing things think this those time very want wanted well went were what when where which while will with work would your you're don't didn't it's i'm first last still such through today yesterday");
function findRepeats(text: string, language: LanguageId): Count[] {
  if (language !== "en") return []; // Hindi and Telugu repeat words on purpose
  return tally(plain(text).split(" ").filter((w) => w.length > 3 && !COMMON.has(w))).filter((w) => w.count > 2).slice(0, 4);
}

function tally(words: string[]): Count[] {
  const counts = new Map<string, number>();
  for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1);
  return [...counts].map(([word, count]) => ({ word, count })).sort((a, b) => b.count - a.count);
}

export function describe(samples: Int16Array, text: string, language: LanguageId): Delivery {
  const { seconds, pauses } = findPauses(samples);
  const words = plain(withoutHums(text)).split(" ").filter(Boolean).length;
  return {
    seconds, words,
    speed: seconds ? Math.round(words / (seconds / 60)) : 0,
    pauses: pauses.length,
    longest: Math.max(0, ...pauses),
    fillers: findFillers(text, language),
    repeats: findRepeats(text, language),
    voice: hearVoice(samples),
  };
}

// wav = the 16 kHz recording from lib/wav.ts, which has a 44-byte header.
export const measure = async (wav: Blob, text: string, language: LanguageId) => describe(new Int16Array(await wav.arrayBuffer(), 44), text, language);

export const total = (counts: Count[]) => counts.reduce((n, c) => n + c.count, 0);

// Several answers seen as one talk.
export function together(parts: Delivery[]): Delivery {
  const sum = (of: (d: Delivery) => number) => parts.reduce((n, d) => n + of(d), 0);
  const join = (of: (d: Delivery) => Count[]) => tally(parts.flatMap(of).flatMap((c) => Array<string>(c.count).fill(c.word)));
  const seconds = sum((d) => d.seconds), words = sum((d) => d.words);
  return { seconds, words, speed: seconds ? Math.round(words / (seconds / 60)) : 0, pauses: sum((d) => d.pauses), longest: Math.max(0, ...parts.map((d) => d.longest)), fillers: join((d) => d.fillers), repeats: join((d) => d.repeats), voice: null };
}
