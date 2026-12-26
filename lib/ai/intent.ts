// Server only: the first step of every chat message. What does the user want, and in which language?
import { z } from "zod";
import { askForJson, type Message } from "./ask";
import { LANGUAGE_IDS, LANGUAGES, type LanguageId } from "../languages";

const schema = z.object({
  goal: z.enum(["learn", "translate", "chat"]),
  language: z.string(),
  topic: z.string(),
  phrase: z.string(),
});

export type Intent = {
  goal: "learn" | "translate" | "chat";
  language: LanguageId; // the one to learn or translate into
  unknown: string; // a language we do not have, or ""
  topic: string;
  phrase: string;
};

const SYSTEM = `You sort messages in a language learning app. Look at the last user message; earlier ones only help you understand it.
"goal":
- "learn": they want to be taught what to say in some situation, or they ask for a lesson or a story, or for more or other stories.
- "translate": they ask how to say one certain word or sentence in a language.
- "chat": everything else: greetings, telling you something, naming a topic to talk about, asking for questions, asking for facts.
"language": the language they want to learn or translate into, in English, for example "Telugu". "" if they do not name one.
"topic": the situation or subject in 1 to 5 words of correct English. "" if there is none. The name of a language is not a topic.
"phrase": only for "translate": the words to translate, exactly as written. Otherwise "".
Reply only with JSON.`;

const example = (text: string, goal: Intent["goal"], language = "", topic = "", phrase = ""): Message[] => [
  { role: "user", content: text },
  { role: "assistant", content: JSON.stringify({ goal, language, topic, phrase }) },
];
const EXAMPLES = [
  ...example("i want learn what to say in hospital in hindi", "learn", "Hindi", "at the hospital"),
  ...example("hi", "chat"),
  ...example("how do you say good night in Tamil?", "translate", "Tamil", "", "good night"),
  ...example("Let's talk about cricket.", "chat", "", "cricket"),
  ...example("teach me to order food", "learn", "", "ordering food"),
  ...example("yesterday I learned to swim, it was so fun", "chat", "", "swimming"),
  ...example("give me a story about a wedding", "learn", "", "at a wedding"),
  ...example("Give me 5 different questions, please.", "chat"),
];

// Languages named in the message itself. More dependable than the model, when there is exactly one.
const named = (text: string) => LANGUAGE_IDS.filter((id) => new RegExp(`\\b${LANGUAGES[id].name}\\b`, "i").test(text) || (id !== "en" && text.includes(LANGUAGES[id].native)));

// This costs a second and a free request, so ordinary chat skips it. Only messages with one of these words need a closer look.
const HINT = /\b(learn|teach|lessons?|stor(y|ies)|say|speak|translate|meaning|how to|more|others?|another|different)\b|सीख|सिखा|कहानी|నేర్చు|నేర్ప|కథ/i;

export async function understand(messages: Message[], current: LanguageId): Promise<Intent> {
  const last = messages[messages.length - 1].content;
  const mentioned = named(last);
  if (!HINT.test(last) && mentioned.length === 0 && !/\bin [a-z]+\W*$/i.test(last)) return { goal: "chat", language: current, unknown: "", topic: "", phrase: "" };
  const before = messages.slice(-4, -1).map((m) => `${m.role === "user" ? "User" : "App"}: ${m.content.slice(0, 300)}`).join("\n");
  const content = before ? `Earlier:\n${before}\n\nLast user message: ${last}` : last;
  const out = await askForJson([{ role: "system", content: SYSTEM }, ...EXAMPLES, { role: "user", content }], schema, { temperature: 0 })
    // No answer. Plain rules are better than nothing.
    .catch(() => ({ goal: /\b(learn|teach|lesson|story|stories)\b/i.test(last) ? "learn" as const : "chat" as const, language: "", topic: "", phrase: "" }));

  const wanted = out.language.trim();
  const known = LANGUAGE_IDS.find((id) => LANGUAGES[id].name.toLowerCase() === wanted.toLowerCase());
  const goal = out.goal === "translate" && !out.phrase.trim() ? "learn" : out.goal;
  return {
    goal,
    language: mentioned.length === 1 ? mentioned[0] : known ?? current,
    unknown: goal !== "chat" && wanted && !known && mentioned.length === 0 ? wanted.slice(0, 30) : "",
    topic: /^(a |the )?(story|stories|lesson|language)$/i.test(out.topic.trim()) ? "" : out.topic.trim().slice(0, 60),
    phrase: out.phrase.trim().slice(0, 200),
  };
}
