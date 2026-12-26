// Which language you are practising. Remembered in this browser, and shared by every screen.
import { useSyncExternalStore } from "react";
import { LANGUAGES, type Language, type LanguageId } from "./languages";

const KEY = "yapgrade-language";
let current: LanguageId | null = null; // null = not read from the browser yet
const listeners = new Set<() => void>();

export function getLanguage(): LanguageId {
  if (current) return current;
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch {} // storage can be blocked
  current = saved && saved in LANGUAGES ? (saved as LanguageId) : "en";
  return current;
}

export function setLanguage(id: LanguageId) {
  current = id;
  try { localStorage.setItem(KEY, id); } catch {}
  listeners.forEach((tell) => tell());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export const useLanguage = (): Language => LANGUAGES[useSyncExternalStore(subscribe, getLanguage, () => "en" as const)];
