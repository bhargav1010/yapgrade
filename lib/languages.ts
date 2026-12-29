// The languages you can practise. The menus stay in English.
// To add one: add it here, and add its lessons in lib/lessons.ts,
// its voice in lib/ai/speak.ts and its teaching notes in lib/ai/tutor.ts.
export type LanguageId = "en" | "hi" | "te";
export type Language = { id: LanguageId; name: string; native: string; short: string; freeTalk: string };

// The model sometimes slips a few letters of one Indian script into another. False when it did.
const OTHER = { en: /[\p{Script=Devanagari}\p{Script=Telugu}]/u, hi: /\p{Script=Telugu}/u, te: /\p{Script=Devanagari}/u };
export const pureScript = (text: string, language: LanguageId) => !OTHER[language].test(text.replace(/[।॥]/g, ""));

export const LANGUAGE_IDS = ["en", "hi", "te"] as const;
export const LANGUAGES: Record<LanguageId, Language> = {
  en: { id: "en", name: "English", native: "English", short: "EN", freeTalk: "How’s your day going?" },
  hi: { id: "hi", name: "Hindi", native: "हिन्दी", short: "हि", freeTalk: "आपका दिन कैसा चल रहा है?" },
  te: { id: "te", name: "Telugu", native: "తెలుగు", short: "తె", freeTalk: "మీ రోజు ఎలా గడుస్తోంది?" },
};
