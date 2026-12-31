// Checks how well the coach finds the steps of each speaking technique (lib/techniques.ts).
// Every answer leaves out one step on purpose: the coach must see that it is missing, and find the others.
// Usage: npx tsx scripts/technique-check.mts          or with some names: ... prep star
// One request for each answer.
import { review } from "../lib/ai/analyze";
import type { LanguageId } from "../lib/languages";
import { TECHNIQUES, type TechniqueId } from "../lib/techniques";

try { process.loadEnvFile(".env.local"); } catch {}

type Case = { technique: TechniqueId; missing: number | null; question: string; say: string; language?: LanguageId }; // missing = the number of the step, from 0
const CASES: Case[] = [
  { technique: "prep", missing: 2, question: "Do you prefer working from home?", say: "I think working from home is better. The reason is I can focus without noise. So that is why I choose home." },
  { technique: "answer", missing: 1, question: "What is your favourite food?", say: "My favourite food is biryani." },
  { technique: "three", missing: 2, question: "What are your strengths?", say: "First, I am very patient with people. Second, I learn new tools quickly." },
  { technique: "what", missing: 1, question: "Give an update on a delayed task.", say: "The payment page is two days late. Tomorrow I will finish the tests and send it to the client." },
  { technique: "time", missing: 2, question: "Tell me about yourself.", say: "I studied commerce in college and worked in a bank. Now I am a tester in a software company." },
  { technique: "simple", missing: 1, question: "Explain an API to a friend.", say: "An API is a way for two apps to talk to each other. For example, a travel site asks the airline for ticket prices." },
  { technique: "star", missing: 3, question: "Tell me about a time you solved a problem.", say: "Last year our website stopped working during a sale. I was responsible for the servers. I called the team and we added two more machines." },
  { technique: "but", missing: 2, question: "Describe a memorable trip.", say: "Last summer I was in Goa with my friends and we were enjoying the beach. But then somebody stole my bag." },
  { technique: "solve", missing: 2, question: "Persuade your boss to try a new idea.", say: "Our meetings take three hours every day. I suggest we write a short message every morning instead." },
  { technique: "aida", missing: 3, question: "Sell me the pen in your hand.", say: "Did you know most people lose a pen every week? You also hate it when you need a pen and cannot find one. Imagine a pen that rings when you lose it." },
  { technique: "sbi", missing: 2, question: "Give a teammate feedback.", say: "In the client meeting yesterday, you interrupted Ravi three times while he was speaking." },
  { technique: "desc", missing: 1, question: "Say no to a last-minute change.", say: "The release is tonight and this change came one hour ago. I would like to add it next week. Then we can test it properly and nothing will break." },
  { technique: "prep", missing: null, question: "Should pets be allowed in offices?", say: "I think pets should be allowed in offices. They help people relax. In my last office there was a dog and everyone smiled more. So yes, I want pets at work." },
  { technique: "star", missing: null, question: "Describe a challenging project.", say: "In 2023 our shop had very few customers. My job was to bring more people in. I started a page online and posted every day. After three months our sales doubled." },
  { technique: "prep", missing: 2, language: "hi", question: "Do you prefer working from home?", say: "मुझे घर से काम करना बेहतर लगता है। क्योंकि घर पर शोर नहीं होता। इसीलिए मैं घर से काम करना चुनता हूँ।" },
  { technique: "what", missing: 1, language: "te", question: "Give an update on a delayed task.", say: "పేమెంట్ పేజీ రెండు రోజులు ఆలస్యం అయింది. రేపు నేను టెస్టులు పూర్తి చేసి క్లయింట్‌కి పంపిస్తాను." },
];

const only = process.argv.slice(2);
const list = CASES.filter((c) => !only.length || only.includes(c.technique));
let right = 0;
let total = 0;
for (const [i, { technique, missing, question, say, language = "en" }] of list.entries()) {
  if (i > 0) await new Promise((r) => setTimeout(r, 3200)); // free Gemini allows about 15 requests a minute
  const { steps } = TECHNIQUES[technique];
  total += steps.length;
  try {
    const { structure } = await review({ question, technique, language, level: "intermediate", freeTalk: false, transcript: say }, say, []);
    const ok = steps.map((_, n) => Boolean(structure?.said[n]) === (n !== missing));
    right += ok.filter(Boolean).length;
    console.log(`${ok.every(Boolean) ? "PASS" : "FAIL"} ${technique} (${language})`);
    steps.forEach((s, n) => console.log(`     ${ok[n] ? "ok " : "NO "} ${s.name}: ${structure?.said[n] || "(missing)"}`));
    console.log(`     tip: ${structure?.tip}`);
  } catch (error) {
    console.log(`FAIL ${technique}\n     ${error instanceof Error ? error.message : error}`);
  }
}
console.log(`\nSteps judged correctly: ${right}/${total}`);
