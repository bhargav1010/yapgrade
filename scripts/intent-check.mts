// Does Yap understand what you want?  Run: npx tsx scripts/intent-check.mts
import { understand, type Intent } from "../lib/ai/intent";
import type { LanguageId } from "../lib/languages";
try { process.loadEnvFile(".env.local"); } catch {}
type Case = [text: string, goal: Intent["goal"], language?: LanguageId, current?: LanguageId, before?: [string, string]];
const STORIES: [string, string] = ["teach me bus talk in telugu", "Let's learn that in Telugu! Topic: on the bus. Stories: Finding a seat; Asking for the stop"];
const CASES: Case[] = [
  ["I want to learn how to comunicate during bus joruney to the people in telugu", "learn", "te"],
  ["I want to learn hindi", "learn", "hi"],
  ["can u teach me what to say at a job interview", "learn", "en"],
  ["i want to learn how to bargain", "learn", "te", "te"],
  ["tell me a story", "learn", "hi", "hi"],
  ["More stories about the bus in Telugu, please.", "learn", "te", "en", STORIES],
  ["give me some other ones", "learn", undefined, "en", STORIES],
  ["I know Telugu but I want to learn English for office", "learn", "en", "te"],
  ["how do i say where is the bus stop in telugu", "translate", "te"],
  ["what is thank you in hindi", "translate", "hi"],
  ["I want to learn Tamil", "learn"],
  ["hello", "chat"], ["hey yap how are you", "chat"],
  ["space travel", "chat"],
  ["I went to market yesterday and buyed mangoes", "chat"],
  ["my son is learning to drive", "chat"],
  ["Let’s talk about Street food.", "chat"],
  ["Give me 5 different questions, please.", "chat"],
  ["why is the sky blue?", "chat"],
  ["मुझे क्रिकेट पसंद है", "chat", undefined, "hi"],
];
let right = 0;
// A few at a time: quick, and within the free limit of 15 requests a minute.
const check = async ([text, goal, language, current = "en", before]: Case) => {
  const started = Date.now();
  const out = await understand([...(before ? [{ role: "user" as const, content: before[0] }, { role: "assistant" as const, content: before[1] }] : []), { role: "user", content: text }], current);
  const ok = out.goal === goal && (!language || out.language === language);
  if (ok) right++;
  console.log(ok ? "ok   " : "WRONG", `${((Date.now() - started) / 1000).toFixed(1)}s`, text, "->", JSON.stringify(out));
};
for (let i = 0; i < CASES.length; i += 4) await Promise.all(CASES.slice(i, i + 4).map(check));
console.log(`${right} of ${CASES.length} right`);
