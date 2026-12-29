// The mistakes you made, kept in this browser. Each comes back after 1, 3, 7 and 14 days, and is gone once you know it.
import type { LanguageId } from "./languages";
import { plain } from "./plain";
import { makeStore } from "./store";
import { day } from "./useDaily";

export type Mistake = { id: string; language: LanguageId; original: string; improved: string; why: string; sentence: string; times: number; step: number; due: string }; // times = how often you made it
const WAIT = [1, 3, 7, 14]; // days
const KEEP = 200;

const store = makeStore<Mistake[]>("yapgrade-mistakes", []);
export const useMistakes = store.use;
export const forget = (id: string) => store.set(store.get().filter((m) => m.id !== id));

export function saveMistakes(language: LanguageId, fixes: { original: string; improved: string; why: string }[], corrected: string) {
  if (!fixes.length) return;
  const sentences = corrected.split(/(?<=[.!?।])\s+/);
  const list = [...store.get()];
  for (const { original, improved, why } of fixes) {
    if (!plain(original) || !plain(improved)) continue;
    const id = `${language}:${plain(original)}>${plain(improved)}`;
    const at = list.findIndex((m) => m.id === id);
    const sentence = sentences.find((s) => s.toLowerCase().includes(improved.toLowerCase())) ?? "";
    const [old] = at < 0 ? [] : list.splice(at, 1);
    // Made again: it starts over.
    list.push({ id, language, original, improved, why, sentence: sentence.length <= 200 ? sentence : "", times: (old?.times ?? 0) + 1, step: 0, due: day() });
  }
  store.set(list.slice(-KEEP));
}

// After a practice round. A right answer waits longer for its next turn; a wrong one is back tomorrow.
export function saveMistakeQuiz(asked: string[], missed: string[]) {
  store.set(store.get().flatMap((m) => {
    if (!asked.includes(m.id)) return [m];
    if (missed.includes(m.id)) return [{ ...m, step: 0, due: day(-1) }];
    return m.step >= WAIT.length ? [] : [{ ...m, step: m.step + 1, due: day(-WAIT[m.step]) }];
  }));
}
