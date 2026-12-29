// The daily grammar quiz, one for each language: your streak, and the questions you got wrong, remembered in this browser.
import { useSyncExternalStore } from "react";
import type { LanguageId } from "./languages";

const KEY = "yapgrade-daily";
const keyOf = (language: LanguageId) => (language === "en" ? KEY : `${KEY}-${language}`);
type Daily = { last: string; streak: number; missed: string[] }; // last = the day of your last daily quiz, like 2026-12-28
const NONE: Daily = { last: "", streak: 0, missed: [] };
const daily: Partial<Record<LanguageId, Daily>> = {};
const listeners = new Set<() => void>();

export const day = (ago = 0) => { const d = new Date(); d.setDate(d.getDate() - ago); return d.toLocaleDateString("en-CA"); }; // your own day, not London's

function read(language: LanguageId): Daily {
  const known = daily[language];
  if (known) return known;
  let saved = NONE;
  try { saved = { ...NONE, ...(JSON.parse(localStorage.getItem(keyOf(language)) ?? "{}") as Partial<Daily>) }; } catch {}
  return (daily[language] = saved);
}

// Call it after a grammar quiz. Right answers leave the list of mistakes, wrong ones join it.
export function saveGrammarQuiz(language: LanguageId, asked: string[], missed: string[], isDaily: boolean) {
  const old = read(language);
  const kept = old.missed.filter((id) => !asked.includes(id));
  const next = { ...old, missed: [...new Set([...kept, ...missed])].slice(-60) };
  if (isDaily && old.last !== day()) Object.assign(next, { last: day(), streak: old.last === day(1) ? old.streak + 1 : 1 });
  daily[language] = next;
  try { localStorage.setItem(keyOf(language), JSON.stringify(next)); } catch {}
  listeners.forEach((tell) => tell());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useDaily(language: LanguageId) {
  const { last, streak, missed } = useSyncExternalStore(subscribe, () => read(language), () => NONE);
  // Read in the browser only: the page is built ahead of time, when nobody knows your date.
  const today = useSyncExternalStore(subscribe, () => day(), () => "");
  const yesterday = useSyncExternalStore(subscribe, () => day(1), () => "");
  const done = last !== "" && last === today;
  return { done, streak: done || last === yesterday ? streak : 0, missed };
}
