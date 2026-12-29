// The voice exercises in Learn: the same words said in different ways. Written by hand.
import type { LanguageId } from "./languages";

// What to listen for in your recording. "peak" = the highest note is on the same word as Yap's.
export type Goal = "lively" | "calm" | "up" | "down" | "pause" | "peak";
export type Take = {
  name: string; // Excited
  how: string; // what to do with your voice
  mood: string; // a direction for Yap's voice, never read out
  goal: Goal;
  text: string;
  strong?: string; // the word to say higher
  roman?: string;
  en?: string;
};
export type Tune = { id: string; icon: string; title: string; idea: string; takes: Take[] };

// Yap reads all the lines of an exercise in one recording, because free voice requests are few.
export const scriptOf = (tune: Tune) => tune.takes.map((t) => `[${t.mood}] ${t.text}`);

type Words = Record<LanguageId, [text: string, roman?: string]>;
const say = (en: string, hi: [string, string], te: [string, string]): Words => ({ en: [en], hi, te });
type Way = Omit<Take, "text" | "roman" | "en">;

const EXCITED: Way = { name: "Excited", how: "Go high on the good news, and a little faster.", mood: "excited", goal: "lively" };
const CALM: Way = { name: "Calm", how: "Stay low and even. Take your time.", mood: "calm, slow", goal: "calm" };
const SORRY: Way = { name: "Sorry", how: "Softer and slower. Let your voice fall at the end.", mood: "sorry, soft, voice falls at the end", goal: "down" };
const FIRM: Way = { name: "Firm", how: "Steady, and clearly down at the end. No question in your voice.", mood: "firm, voice falls at the end", goal: "down" };
const ASKING: Way = { name: "Asking", how: "Let your voice climb on the last word.", mood: "asking, voice rises at the end", goal: "up" };
const TELLING: Way = { name: "Telling", how: "Let your voice drop on the last word, like a full stop.", mood: "plain statement, voice falls at the end", goal: "down" };
const SURPRISED: Way = { name: "Surprised", how: "Jump up high, as if you cannot believe it.", mood: "very surprised, voice rises at the end", goal: "up" };
const WARM: Way = { name: "Warm", how: "Smile while you speak. Let your voice move up and down.", mood: "warm, friendly, smiling", goal: "lively" };

const tune = (id: string, icon: string, title: string, idea: string, lines: [Way, Words][]) => (language: LanguageId): Tune => ({
  id: `voice-${id}`, icon, title, idea,
  takes: lines.map(([way, words]) => ({ ...way, text: words[language][0], roman: words[language][1], en: language === "en" ? undefined : words.en[0] })),
});

const NEWS = say("I got the job, and I start on Monday.", ["मुझे नौकरी मिल गई, और सोमवार से काम शुरू है।", "Mujhe naukri mil gayi, aur somvaar se kaam shuru hai."], ["నాకు ఉద్యోగం వచ్చింది, సోమవారం నుంచి మొదలు.", "Naaku udyogam vachchindi, somavaaram nunchi modalu."]);
const WAIT = say("Please wait for five minutes.", ["कृपया पाँच मिनट रुकिए।", "Kripya paanch minute rukiye."], ["దయచేసి ఐదు నిమిషాలు ఆగండి.", "Dayachesi aidu nimishaalu aagandi."]);
const COMING = say("You are coming tomorrow", ["आप कल आ रहे हैं", "Aap kal aa rahe hain"], ["మీరు రేపు వస్తున్నారు", "Meeru repu vastunnaaru"]);
const FINISHED = say("It is already finished", ["यह पहले ही ख़त्म हो गया", "Yah pehle hi khatm ho gaya"], ["ఇది అప్పుడే అయిపోయింది", "Idi appude ayipoyindi"]);
const mark = (words: Words, sign: string): Words => {
  const end = (language: LanguageId): [string, string?] => [words[language][0] + (sign === "." && language === "hi" ? "।" : sign), words[language][1] && words[language][1] + sign];
  return { en: end("en"), hi: end("hi"), te: end("te") };
};

const FEELINGS = [
  tune("good-news", "🎉", "Good news, three ways", "The words stay the same. Only your voice tells people how you feel.", [[EXCITED, NEWS], [CALM, NEWS], [WARM, NEWS]]),
  tune("please-wait", "⏳", "Please wait", "The same request can sound kind, sorry or strict.", [[WARM, WAIT], [SORRY, WAIT], [FIRM, WAIT]]),
  tune("greeting", "👋", "A warm hello", "People decide in seconds if you are glad to see them.", [
    [WARM, say("Hello! It is so good to see you.", ["नमस्ते! आपसे मिलकर बहुत अच्छा लगा।", "Namaste! Aapse milkar bahut achchha laga."], ["నమస్తే! మిమ్మల్ని కలవడం చాలా సంతోషం.", "Namaste! Mimmalni kalavadam chaalaa santosham."])],
    [EXCITED, say("Come in, come in! We were waiting for you!", ["आइए, आइए! हम आपका इंतज़ार कर रहे थे!", "Aaiye, aaiye! Hum aapka intazaar kar rahe the!"], ["రండి, రండి! మీ కోసం ఎదురు చూస్తున్నాం!", "Randi, randi! Mee kosam eduru choostunnaam!"])],
  ]),
];
const ENDINGS = [
  tune("ask-or-tell", "❓", "Asking or telling?", "Up at the end asks. Down at the end tells.", [[ASKING, mark(COMING, "?")], [TELLING, mark(COMING, ".")]]),
  tune("surprise", "🤔", "Surprised or sure?", "A small climb at the end turns a fact into surprise.", [[SURPRISED, mark(FINISHED, "?")], [FIRM, mark(FINISHED, ".")]]),
];

const plainTake = (way: Way, text: string, strong?: string): Take => ({ ...way, text, strong });
const stress = (word: string, means: string): Way => ({ name: word, how: `Say “${word}” higher and longer than the rest. ${means}`, mood: `strong stress on the word "${word}", the other words flat`, goal: "peak" });
const PAUSE: Way = { name: "With a pause", how: "Stop for a full second at the dots. Let people wait.", mood: "slow, dramatic, a long silent pause at the dots", goal: "pause" };

// These depend on how English works, so they are in English only.
const STRESS: Tune[] = [
  { id: "voice-who-took-it", icon: "🎯", title: "One word changes everything", idea: "Seven words, and a new meaning each time you lift another one.", takes: [
    plainTake(stress("I", "It means: somebody else said it."), "I didn’t say he took the money.", "I"),
    plainTake(stress("he", "It means: someone took it, but not him."), "I didn’t say he took the money.", "he"),
    plainTake(stress("money", "It means: he took something else."), "I didn’t say he took the money.", "money"),
  ] },
  { id: "voice-blue-one", icon: "🎁", title: "Not that one", idea: "Lift the word that corrects a mistake.", takes: [
    plainTake(stress("blue", "They gave you the red one."), "No, I wanted the blue one, please.", "blue"),
    plainTake(stress("two", "They gave you three."), "No, I wanted two coffees, please.", "two"),
  ] },
];
const TALKS: Tune[] = [
  { id: "voice-pause", icon: "⏸", title: "The power of a pause", idea: "A silence before the important word makes people listen.", takes: [
    plainTake(PAUSE, "There is only one thing we need… time."),
    plainTake(PAUSE, "We tried for ten years… and then it worked."),
  ] },
  { id: "voice-opening", icon: "🎤", title: "Open a talk", idea: "A good first line starts high and ends sure.", takes: [
    plainTake({ ...EXCITED, how: "Start high and bright, so people look up." }, "Good morning, everyone! I have a story for you today."),
    plainTake({ ...FIRM, how: "Slow down, and end low. This is your main point." }, "By the end, you will see why this matters."),
  ] },
  { id: "voice-story", icon: "📖", title: "Tell a story", idea: "Your voice paints the picture: quiet, then a surprise.", takes: [
    plainTake({ ...CALM, name: "Quiet", how: "Low and slow. Something is about to happen." }, "It was late, and the whole street was dark."),
    plainTake({ ...EXCITED, name: "The surprise", how: "Suddenly high. Everybody should jump." }, "And then, all the lights came on!"),
  ] },
];

const made = new Map<LanguageId, Tune[]>();
export function tunesFor(language: LanguageId): Tune[] {
  const known = made.get(language);
  if (known) return known;
  const tunes = [...[...FEELINGS, ...ENDINGS].map((t) => t(language)), ...(language === "en" ? [...STRESS, ...TALKS] : [])];
  made.set(language, tunes);
  return tunes;
}
