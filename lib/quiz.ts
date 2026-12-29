// The quiz after a story, your corrections, an idiom or a grammar lesson: up to ten questions that ask in different ways.
// Most are built here from what you have just read, so they are always right. The coach writes the rest.
import type { Drill, Rule } from "./grammar";
import { IDIOMS, type Idiom } from "./idioms";
import type { LanguageId } from "./languages";
import type { Line } from "./lessons";
import type { Mistake } from "./mistakes";
import { plain } from "./plain";
import type { Feedback } from "./schema";
import type { Story } from "./stories";

export const QUESTIONS = 10;
export const GAP = "_____";

export type Option = { text: string; roman?: string };
type Common = { ask: string; text?: string; roman?: string; why: string; compare?: Rule[]; drill?: string }; // why = shown after you answer, compare = shown with it after a wrong answer, drill = the grammar drill it comes from, roman = how the text sounds
export type Pick = Common & { kind: "pick"; options: Option[]; answer: number; listen?: string }; // listen = a line to play, hidden until you answer
export type Order = Common & { kind: "order"; words: string[] }; // words in the right order
export type Type = Common & { kind: "type"; answer: string; hint?: string };
export type Question = Pick | Order | Type;

// What the quiz is about.
export type QuizSource =
  | { kind: "story"; story: Story; language: LanguageId }
  | { kind: "corrections"; feedback: Feedback; language: LanguageId }
  | { kind: "idiom"; idiom: Idiom; known: Idiom[] } // known = the ones you completed before
  | { kind: "grammar"; pick: () => Drill[] }
  | { kind: "mistakes"; pick: () => Mistake[] };

export const shuffle = <T,>(list: T[]) => list.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
const unique = <T,>(list: T[], key: (x: T) => string) => [...new Map([...list].reverse().map((x) => [key(x), x])).values()].reverse(); // keeps the first of each

// Mixes the right answer with wrong ones. Returns nothing when there is no real choice.
export function choose(question: Common & { listen?: string }, right: Option, wrong: Option[], most = 3): Pick[] {
  const others = unique(wrong, (o) => plain(o.text)).filter((o) => plain(o.text) && plain(o.text) !== plain(right.text)).slice(0, most);
  if (!others.length || !plain(right.text)) return [];
  const options = shuffle([right, ...others]);
  return [{ kind: "pick", ...question, options, answer: options.indexOf(right) }];
}

// One from each kind in turn, so two questions in a row rarely look alike.
function mix(kinds: Question[][]): Question[] {
  const all: Question[] = [];
  for (let i = 0; all.length < QUESTIONS && kinds.some((k) => i < k.length); i++) all.push(...kinds.flatMap((k) => k.slice(i, i + 1)));
  return all.slice(0, QUESTIONS);
}

function gap(sentence: string, phrase: string): string | null {
  const at = sentence.toLowerCase().indexOf(phrase.toLowerCase());
  const letter = /[\p{L}\p{M}\p{N}]/u;
  if (at < 0 || letter.test(sentence[at - 1] ?? "") || letter.test(sentence[at + phrase.length] ?? "")) return null; // "art" is not a word in "start"
  return sentence.slice(0, at) + GAP + sentence.slice(at + phrase.length);
}

const wordsOf = (text: string) => text.replace(/["“”]/g, "").split(/\s+/).filter((w) => plain(w));
function order(line: { text: string; roman?: string }, ask: string, text?: string, [least, most] = [3, 9]): Order[] {
  const words = wordsOf(line.text);
  if (words.length < least || words.length > most || new Set(words.map(plain)).size < 3) return [];
  return [{ kind: "order", ask, text, words, roman: line.roman, why: line.text }];
}

export function storyQuiz(story: Story, language: LanguageId, written: Question[]): Question[] {
  const english = language === "en";
  const words = shuffle(unique(unique(story.words, (w) => plain(w.text)), (w) => plain(w.en)));
  const lines = shuffle(unique(story.paragraphs.flat(), (l) => plain(l.text)));
  const said = ({ text, roman }: Line): Option => ({ text, roman });
  const meant = ({ en }: Line): Option => ({ text: en });
  const pair = (l: Line) => (english ? `“${l.text}”: ${l.en}` : `${l.text} (${l.roman}): ${l.en}`);
  const near = (line: Line) => lines.filter((l) => l !== line).sort((a, b) => Math.abs(a.text.length - line.text.length) - Math.abs(b.text.length - line.text.length));

  const meaning = words.flatMap((w) => choose({ ask: `What does “${w.text}” mean?`, text: w.roman || undefined, why: pair(w) }, meant(w), words.filter((x) => x !== w).map(meant)));
  // The other way round, starting from the words the questions above reach last.
  const recall = [...words].reverse().flatMap((w): Question[] => {
    if (!english) return choose({ ask: `How do you say “${w.en}”?`, why: pair(w) }, said(w), words.filter((x) => x !== w).map(said));
    const text = lines.map((l) => gap(l.text, w.text)).find(Boolean);
    return text ? [{ kind: "type", ask: `Type the missing phrase. It means “${w.en}”.`, text, answer: w.text, why: pair(w) }] : [];
  });
  const hearing = lines.flatMap((l) => choose({ ask: english ? "Listen. What did you hear?" : "Listen. What does it mean?", listen: l.text, why: english ? l.text : pair(l) }, meant(l), near(l).map(meant), 2));
  const reading = english ? [] : [...lines].reverse().flatMap((l) => choose({ ask: "What does this sentence mean?", text: l.text, why: pair(l) }, meant(l), near(l).map(meant), 2));
  const building = lines.flatMap((l) => order(l, "Build the sentence from the story", english ? undefined : l.en, [3, english ? 9 : 6]));
  return mix([meaning, written, hearing, recall, building, reading]);
}

export function correctionsQuiz({ corrected, polished, items, words }: Feedback, written: Question[]): Question[] {
  const sentences = (text: string) => text.split(/(?<=[.!?।])\s+/).filter(Boolean);
  const mine = sentences(corrected);
  // Your own mistakes, back in your own sentences.
  const fixes = items.filter((i) => i.type === "error").flatMap((i) => {
    const text = mine.map((s) => gap(s, i.improved)).find(Boolean);
    return text ? choose({ ask: "You said this one. Which is right?", text: plain(text.replace(GAP, "")) ? text : undefined, why: i.explanation || `“${i.improved}” is right here.` }, { text: i.improved }, [{ text: i.original }]) : [];
  });
  const richer = words.filter((w) => w.alternatives.length).flatMap((w) =>
    choose({ ask: `What could you say instead of “${w.original}”?`, why: w.example || w.alternatives.join(", ") }, { text: w.alternatives[0] },
      words.filter((x) => x !== w).flatMap((x) => x.alternatives.slice(0, 1)).map((text) => ({ text }))));
  const building = unique([...mine, ...sentences(polished)], plain).flatMap((text) => order({ text }, "Build the sentence from your feedback"));
  return mix([fixes, written, richer.slice(0, 2), building.slice(0, 2)]);
}

// The idiom you have just learned from every direction, with a few you completed before in between.
export function idiomQuiz(idiom: Idiom, known: Idiom[]): Question[] {
  const again = shuffle(known.filter((x) => x !== idiom)).slice(0, QUESTIONS / 2).flatMap((x) => shuffle(waysToAsk(x)).slice(0, 1));
  return mix([waysToAsk(idiom), again]);
}

function waysToAsk(idiom: Idiom): Question[] {
  const { text, meaning, before, used, after } = idiom;
  const others = shuffle(IDIOMS.filter((x) => x.group !== idiom.group)); // never two idioms that mean almost the same
  const why = `“${text}”: ${meaning}`;
  const sentence = before + GAP + after;
  // All with the same first letter size, so a capital does not give the answer away.
  const fit = (o: Idiom): Option => ({ text: (before ? o.used[0].toLowerCase() : o.used[0].toUpperCase()) + o.used.slice(1) });
  return [
    ...choose({ ask: `What does “${text}” mean?`, why }, { text: meaning }, others.map((o) => ({ text: o.meaning }))),
    ...choose({ ask: "Which idiom fits?", text: sentence, why }, fit(idiom), others.map(fit)),
    ...order({ text }, "Build the idiom", `It means: ${meaning}`, [4, 12]), // a short idiom has nothing to put in order
    ...choose({ ask: "Which idiom means this?", text: meaning, why }, { text }, others.map((o) => ({ text: o.text }))),
    { kind: "type", ask: `Type the idiom. It means “${meaning}”.`, text: sentence, answer: used, why },
  ];
}

// Your own old mistakes, in the sentences you made them in. With only a few, each is asked in two ways.
export function mistakesQuiz(list: Mistake[]): Question[] {
  const ways = shuffle(list).slice(0, QUESTIONS).map((m, i): Question[] => {
    const text = gap(m.sentence, m.improved);
    const about = { text: text && plain(text.replace(GAP, "")) ? text : undefined, why: m.why || `“${m.improved}” is right here.`, drill: m.id };
    const pick = choose({ ask: "You got this wrong before. Which is right?", ...about }, { text: m.improved }, [{ text: m.original }]);
    // Typing needs a Hindi or Telugu keyboard, so only English asks for it.
    const type: Question[] = m.language === "en" && about.text ? [{ kind: "type", ask: "Type the right words", answer: m.improved, hint: `You said “${m.original}”.`, ...about }] : [];
    return i % 2 && type.length ? [...type, ...pick] : [...pick, ...type];
  });
  return list.length > 4 ? ways.flatMap((w) => w.slice(0, 1)) : mix([ways.flatMap((w) => w.slice(0, 1)), ways.flatMap((w) => w.slice(1))]);
}

const an = (word: string) => `${/^[aeiou]/.test(word) ? "an" : "a"} ${word}`;

export function grammarQuiz(drills: Drill[]): Question[] {
  return drills.flatMap((d, i): Question[] => {
    const { id, before, used, after, wrong, part, parts = [], roman: sound, en } = d;
    const about = { drill: id, why: en ? `${d.why} “${en}”` : d.why, compare: d.compare };
    const put = (word: string) => before + word + after;
    const hear = (word?: string) => (sound && word ? sound.before + word + sound.after : undefined); // the same sentence, in English letters
    const right: Option = { text: used, roman: sound?.used };
    if (part) {
      const sounds = sound && wordsOf(sound.before + " " + sound.after);
      const rest = wordsOf(before + " " + after).map((w, n) => ({ text: w.replace(/[^\p{L}\p{M}']/gu, ""), roman: sounds?.[n]?.replace(/[^\w'-]/g, "") }));
      const whole = { text: put(used), roman: hear(sound?.used), ...about };
      return i % 2 && unique(rest, (w) => plain(w.text)).length > 1
        ? choose({ ask: `Which word is ${an(part)}?`, ...whole }, right, shuffle(rest))
        : choose({ ask: `What kind of word is “${used}” here?`, ...whole }, { text: part }, shuffle(parts).map((text) => ({ text })));
    }
    const fine = Math.random() < .5;
    const slip = shuffle(wrong)[0];
    const said = fine ? right : slip;
    const name = (o: Option) => (o.roman ? `“${o.text}” (${o.roman})` : `“${o.text}”`);
    const no = `No, it should be ${name(fine ? slip : right)}`;
    const meaning = en ? ` “${en}”` : ""; // a beginner needs to know what the sentence should say
    const ways: (() => Question[])[] = [
      () => choose({ ask: `Which one fits?${meaning}`, text: put(GAP), roman: hear(GAP), ...about }, right, wrong),
      () => choose({ ask: en ? `How do you say${meaning}` : "Which sentence is right?", ...about }, { text: put(used), roman: hear(sound?.used) }, wrong.map((w) => ({ text: put(w.text), roman: hear(w.roman) }))),
      () => choose({ ask: `Is this sentence right?${meaning}`, text: put(said.text), roman: hear(said.roman), ...about }, { text: fine ? "Yes, it’s right" : no }, [{ text: fine ? no : "Yes, it’s right" }]),
      // Typing needs a Hindi or Telugu keyboard, so only English asks for it.
      () => [{ kind: "type", ask: "Type the missing word", text: put(GAP), answer: used, hint: `Choose from: ${shuffle([right, ...wrong]).map((o) => o.text).join(", ")}`, ...about }],
    ];
    return ways[i % (en ? 3 : 4)]();
  });
}

export const isRight = (question: Order | Type, reply: string) => plain(reply) === plain(question.kind === "type" ? question.answer : question.words.join(" "));

// "ended up" -> "e… u…", so typing is a memory test and not a guessing game.
export const hint = (answer: string) => answer.split(/\s+/).map((w) => `${w[0]}…`).join(" ");

const asked = new Map<string, Promise<Question[]>>(); // so taking the same quiz again does not use another request

function askCoach(body: object): Promise<Question[]> {
  const key = JSON.stringify(body);
  const known = asked.get(key);
  if (known) return known;
  const job = (async () => {
    const res = await fetch("/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: key });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data.questions as Question[];
  })();
  asked.set(key, job);
  job.catch(() => asked.delete(key));
  return job;
}

export async function makeQuiz(source: QuizSource): Promise<Question[]> {
  if (source.kind === "idiom") return idiomQuiz(source.idiom, source.known);
  if (source.kind === "grammar") return grammarQuiz(source.pick());
  if (source.kind === "mistakes") return mistakesQuiz(source.pick());
  if (source.kind === "corrections") {
    const { feedback, language } = source;
    const { corrected, polished, items, words } = feedback;
    return correctionsQuiz(feedback, await askCoach({ kind: "corrections", language, corrected, polished,
      items: items.map(({ original, improved, explanation }) => ({ original, improved, explanation })),
      words: words.map(({ original, alternatives }) => ({ original, alternatives })) }));
  }
  const { story, language } = source;
  // A story has enough in it for a full quiz, even when the coach cannot be reached.
  const written = await askCoach({ kind: "story", language, title: story.title, lines: story.paragraphs.flat().map((l) => l.en) }).catch(() => []);
  return storyQuiz(story, language, written);
}
