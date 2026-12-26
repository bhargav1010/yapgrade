// Does the second reading catch wrong lines, and leave good ones alone?
// Run: npx tsx scripts/proof-check.mts
import { proofread } from "../lib/ai/story";
import type { LanguageId } from "../lib/languages";
type Learning = Exclude<LanguageId, "en">;
const SETS: Record<Learning, [bad: boolean, en: string, text: string][]> = {
  hi: [[true, "I ask for two extra biscuits.", "मैं दो फालतू बिस्कुट माँगता हूँ।"], [false, "The hot tea smells very good.", "गरम चाय की खुशबू बहुत अच्छी है।"], [true, "My sister came home.", "मेरा बहन घर आया।"], [false, "We reached the office in five minutes.", "हम पाँच मिनट में ऑफिस पहुँच गए।"], [false, "It is raining hard outside.", "बाहर बहुत तेज़ बारिश हो रही है।"], [true, "I saw a film.", "मैं एक फिल्म देखा।"]],
  te: [[true, "Yesterday I went to the shop.", "నేను నిన్న షాప్‌కి వెళ్తాను."], [false, "My name is Ravi.", "నా పేరు రవి."], [true, "Less sugar, please.", "చక్కెర ఎక్కువ వేయండి."], [false, "I drank the water quickly.", "నేను వెంటనే నీళ్ళు తాగేశాను."], [false, "The workers joined the strike.", "కార్మికులు సమ్మెలో చేరారు."], [true, "The children are playing.", "పిల్లలు ఆడుకుంటున్నాడు."]],
};
try { process.loadEnvFile(".env.local"); } catch {}
await Promise.all((Object.keys(SETS) as Learning[]).map(async (id) => {
  const set = SETS[id];
  const out = await proofread(id, set.map(([, en, text]) => ({ en, text, roman: "-" })));
  const caught = set.filter(([bad], i) => bad && out[i].text !== set[i][2]).length;
  const spoiled = set.filter(([bad], i) => !bad && out[i].text !== set[i][2]).length;
  console.log(`${id}: caught ${caught} of ${set.filter(([b]) => b).length}, changed ${spoiled} good ones`);
  set.forEach(([bad, , text], i) => { if (out[i].text !== text || bad) console.log(bad ? "  bad " : "  GOOD", text, "->", out[i].text); });
}));
