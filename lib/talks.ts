// Numbers from your past talks, for the Progress page. Kept in this browser. Your words and your voice are not saved.
import type { Delivery } from "./delivery";
import { total } from "./delivery";
import type { LanguageId } from "./languages";
import { makeStore } from "./store";

export type Talk = { at: number; language: LanguageId; seconds: number; words: number; speed: number; pauses: number; fillers: number; mistakes: number | null; movement?: number | null }; // mistakes: null = not checked. movement = see lib/modulation.ts
const KEEP = 300;
const FEWEST = 8; // words. Less than this says nothing about your speed

const store = makeStore<Talk[]>("yapgrade-talks", []);
export const useTalks = store.use;
export const clearTalks = (language: LanguageId) => store.set(store.get().filter((t) => t.language !== language));

export function saveTalk(language: LanguageId, { seconds, words, speed, pauses, fillers, voice }: Delivery, mistakes: number | null) {
  if (words < FEWEST) return;
  store.set([...store.get(), { at: Date.now(), language, seconds: Math.round(seconds), words, speed, pauses, fillers: total(fillers), mistakes, movement: voice?.movement ?? null }].slice(-KEEP));
}
