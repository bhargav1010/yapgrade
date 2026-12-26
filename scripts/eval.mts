// An "eval": fixed test inputs run through the real prompt and model, so you can
// compare models (or prompt changes) with numbers instead of a feeling.
// Usage: npm run eval            or: npm run eval -- hi     (en, hi or te)
//        GEMINI_MODEL=other-model npm run eval
import { correct } from "../lib/ai/correct";
import { TEXT_MODELS } from "../lib/ai/gemini";
import { LANGUAGE_IDS, type LanguageId } from "../lib/languages";
import { plain } from "../lib/plain";

try { process.loadEnvFile(".env.local"); } catch {} // values already set in the terminal win

// fix = text that "corrected" should contain. Sentences without it are already correct.
type Case = { say: string; fix?: RegExp | string[] }; // a list = every right answer, compared as whole sentences
const ENGLISH: Case[] = [
  { say: "Yesterday I go to the office early.", fix: /I went/i },
  { say: "She don't like spicy food.", fix: /doesn't|does not/i },
  { say: "I am working in this company since three years.", fix: /have been working.*for three years/i },
  { say: "We discussed about the new design in the meeting.", fix: /discussed the new design/i },
  { say: "He gave me many advices about my career.", fix: /much advice|a lot of advice|lots of advice|some advice/i },
  { say: "I am good in solving problems.", fix: /good at solving/i },
  { say: "If I will get time, I will call you.", fix: /if I get/i },
  { say: "I usually spend my weekend with my family and we watch a film together." },
  { say: "I have shifted to a new flat and my neighbours are very helpful." },
  { say: "Kindly let me know if the revised timeline works for you." },
];

const CASES: Record<LanguageId, Case[]> = {
  en: ENGLISH,
  hi: [
    { say: "मेरी भाई कल दिल्ली जाऊँगा।", fix: ["मेरा भाई कल दिल्ली जाएगा"] },
    { say: "मुझे चाय पसंद हूँ।", fix: ["मुझे चाय पसंद है"] },
    { say: "मैं रोटी खाया।", fix: ["मैंने रोटी खाई", "मैंने रोटी खायी"] },
    { say: "लड़की स्कूल जाता है।", fix: ["लड़की स्कूल जाती है"] },
    { say: "मैंने बाज़ार गया।", fix: ["मैं बाज़ार गया"] },
    { say: "वह मेरे को किताब दिया।", fix: ["उसने मुझे किताब दी"] },
    { say: "मैं कल से बीमार हूँ इसलिए मैं दवाई लिया।", fix: ["मैं कल से बीमार हूँ इसलिए मैंने दवाई ली"] },
    { say: "हम कल फिल्म देखने जाएगा।", fix: ["हम कल फिल्म देखने जाएंगे"] },
    { say: "मैं दो साल से इस कंपनी में काम कर रहा हूँ।" },
    { say: "मुझे ऑफिस जाना है क्योंकि आज मीटिंग है।" },
    { say: "मेरी बहन ने नई गाड़ी खरीदी।" },
    { say: "बच्चे बाहर खेल रहे हैं।" },
  ],
  te: [
    { say: "నేను రేపు సినిమా చూశాను.", fix: ["నేను రేపు సినిమా చూస్తాను"] },
    { say: "వాళ్ళు బడికి వెళ్తున్నాడు.", fix: ["వాళ్ళు బడికి వెళ్తున్నారు"] },
    { say: "మా అక్క నిన్న వచ్చాడు.", fix: ["మా అక్క నిన్న వచ్చింది"] },
    { say: "నేను అన్నం తింటున్నాడు.", fix: ["నేను అన్నం తింటున్నాను"] },
    { say: "మేము నిన్న గుడికి వెళ్తాము.", fix: ["మేము నిన్న గుడికి వెళ్ళాము", "మేము నిన్న గుడికి వెళ్ళాం"] },
    { say: "మీరు ఎక్కడ ఉన్నావు?", fix: ["మీరు ఎక్కడ ఉన్నారు"] },
    { say: "మా అమ్మ చాలా బాగా వంట చేస్తుంది." },
    { say: "రేపు ఉదయం నేను ఆఫీసుకి వెళ్ళాలి." },
    { say: "నాకు కాఫీ అంటే చాలా ఇష్టం." },
  ],
};

const language = LANGUAGE_IDS.find((id) => id === process.argv[2]) ?? "en";
const list = CASES[language];
console.log(`Language: ${language}, model: ${TEXT_MODELS[0]}\n`);
let passed = 0;
let seconds = 0;

for (const [i, { say, fix }] of list.entries()) {
  // Free Gemini allows about 15 requests a minute.
  if (i > 0) await new Promise((r) => setTimeout(r, 3200));
  const start = Date.now();
  try {
    const out = await correct(say, language);
    const took = (Date.now() - start) / 1000;
    seconds += took;
    // A mistake must be fixed AND listed; a correct sentence must get no "error".
    const said = out.corrected.replaceAll("’", "'");
    const ok = !fix ? out.fixes.length === 0 && plain(said) === plain(say)
      : out.fixes.length > 0 && (Array.isArray(fix) ? fix.some((f) => plain(f) === plain(said)) : fix.test(said));
    if (ok) passed++;
    console.log(`${ok ? "PASS" : "FAIL"} ${i + 1}. ${say}  (${took.toFixed(1)}s)`);
    console.log(`     corrected: ${out.corrected}`);
    for (const f of out.fixes) console.log(`     ${f.original} -> ${f.improved}: ${f.why}`);
  } catch (error) {
    console.log(`FAIL ${i + 1}. ${say}\n     ${error instanceof Error ? error.message : error}`);
  }
}
console.log(`\nScore: ${passed}/${list.length}, total time ${seconds.toFixed(0)}s`);
console.log("The pass rule is simple text matching, so read the FAIL lines before judging a model.");
