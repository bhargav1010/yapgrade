import { z } from "zod";
import { LANGUAGE_IDS, type LanguageId } from "./languages";
import type { Line } from "./lessons";
import { keyOf, TECHNIQUE_IDS, type Step } from "./techniques";

// One Zod schema gives us both runtime validation and the TypeScript type.
// A TypeScript interface alone disappears at runtime, so it cannot check an AI reply.
export const feedbackSchema = z.object({
  corrected: z.string(),
  polished: z.string(),
  meaning: z.string(), // "polished" in English, when you practise another language
  items: z
    .array(
      z.object({
        category: z.enum(["grammar", "vocabulary", "structure", "expression", "communication"]),
        type: z.enum(["error", "style"]),
        original: z.string(),
        improved: z.string(),
        explanation: z.string(),
        example: z.string(),
      }),
    )
    .max(4),
  // Richer words and phrases to use in place of plain ones.
  words: z
    .array(z.object({ original: z.string(), alternatives: z.array(z.string()).max(3), example: z.string() }))
    .max(5),
  strength: z.string(),
  nextStep: z.string(),
  // How the answer was built. "said" is your own words for that step, or "" when it is missing. null = does not apply.
  structure: z.object({ technique: z.enum(TECHNIQUE_IDS), said: z.array(z.string()), tip: z.string() }).nullable(),
});

// What the model fills in after the mistakes are fixed. lib/ai/analyze.ts turns it into the feedback above.
// Each technique has its own steps, so each one gets its own fields.
export const reviewSchema = (steps: Step[]) => feedbackSchema.pick({ polished: true, meaning: true, words: true, strength: true, nextStep: true }).extend({
  style: z
    .array(z.object({ original: z.string(), improved: z.string(), explanation: z.string(), example: z.string() }))
    .max(2),
  structure: z.object({ fits: z.boolean(), steps: z.object(Object.fromEntries(steps.map((s) => [keyOf(s.name), z.string()]))), tip: z.string() }),
});

export type Feedback = z.infer<typeof feedbackSchema>;

// What the browser may send to /api/analyze. Never trust a request body.
export const analyzeRequestSchema = z.object({
  question: z.string().trim().min(1).max(200),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  transcript: z.string().trim().min(1).max(3000),
  freeTalk: z.boolean(),
  technique: z.enum(TECHNIQUE_IDS).nullable(), // how you planned to build the answer. null = no plan
  language: z.enum(LANGUAGE_IDS),
});

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;

// What the browser may send to /api/chat: the recent messages, ending with the user's.
export const chatRequestSchema = z.object({
  language: z.enum(LANGUAGE_IDS),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1200) }))
    .min(1)
    .max(12)
    .refine((m) => m[m.length - 1].role === "user" && m[m.length - 1].content.length <= 500),
});

// What the browser may send to /api/tone: the text to say in three ways.
export const toneRequestSchema = z.object({ language: z.enum(LANGUAGE_IDS), text: z.string().trim().min(1).max(5000) });
export const TONES = ["casual", "polite", "professional"] as const;
export type Tones = Record<(typeof TONES)[number], { text: string; meaning: string }>; // meaning = in English, when you practise another language

// What the browser may send to /api/role: the scene and everything said so far, ending with you.
export const roleRequestSchema = z.object({
  scene: z.string().max(40),
  language: z.enum(LANGUAGE_IDS),
  want: z.enum(["reply", "review"]),
  turns: z.array(z.object({ who: z.enum(["yap", "me"]), text: z.string().trim().min(1).max(2000) })).min(2).max(14).refine((t) => t.some((x) => x.who === "me")),
});
export type Turn = z.infer<typeof roleRequestSchema>["turns"][number];
export type RoleReply = { reply: string; meaning: string; over: boolean };
export type RoleReview = {
  reached: boolean; // you got what you wanted
  summary: string;
  strength: string;
  nextStep: string;
  better: { said: string; better: string; why: string }[];
  corrected: string;
  fixes: { original: string; improved: string; why: string }[];
};

export const questionsRequestSchema = z.object({
  language: z.enum(LANGUAGE_IDS).exclude(["en"]),
  questions: z.array(z.string().trim().min(1).max(200)).min(1).max(10),
});

// What the browser may send to /api/quiz: the story you read, or the feedback you got.
const some = z.string().trim().min(1).max(1000);
export const quizRequestSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("story"), language: z.enum(LANGUAGE_IDS), title: some, lines: z.array(some).min(3).max(20) }),
  z.object({
    kind: z.literal("corrections"),
    language: z.enum(LANGUAGE_IDS),
    corrected: z.string().trim().min(1).max(5000),
    polished: z.string().max(8000),
    items: z.array(z.object({ original: z.string().max(1000), improved: z.string().max(1000), explanation: z.string().max(1000) })).max(4),
    words: z.array(z.object({ original: z.string().max(1000), alternatives: z.array(z.string().max(1000)).max(3) })).max(5),
  }),
]);

export type QuizRequest = z.infer<typeof quizRequestSchema>;

export type ChatRequest = z.infer<typeof chatRequestSchema>;

// One word that was said wrong. "said" and "right" are spelled by sound, like WENZ-day.
export type Sound = { word: string; said: string; right: string; tip: string };

export type StoryIdea = { title: string; about: string };

export type ChatReply = {
  reply: string;
  meaning: string; // the reply in English, when you practise another language
  corrected: string; // "" when there was nothing to fix
  sayIt: boolean; // you typed in English: "corrected" is how to say it, not a list of fixes
  tip: string;
  topic: string; // what you want to talk about, or "" if you have not said yet
  questions: string[]; // written for that topic, whatever it is
  meanings: string[]; // the questions in English, when you practise another language
  ideas: string[]; // topics to choose from when there is none yet
  teach: LanguageId; // the language of "stories" and "phrase", which need not be the one you chat in
  stories: StoryIdea[]; // when you want to learn: stories to pick from
  phrase: Line | null; // when you ask how to say something
};
