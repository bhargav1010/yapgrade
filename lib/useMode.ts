// The sections: "learn" (read, listen, repeat), "improve" (speak freely, get corrections), "idioms" (English only) and "grammar".
// Remembered in this browser.
import { useSyncExternalStore } from "react";
import type { LanguageId } from "./languages";
import { useLanguage } from "./useLanguage";

export type Mode = "learn" | "improve" | "idioms" | "grammar";
const MODES: Mode[] = ["learn", "improve", "idioms", "grammar"];
export const modesFor = (language: LanguageId) => MODES.filter((m) => language === "en" || m !== "idioms");
const KEY = "yapgrade-mode";
let current: Mode | null = null; // null = not read from the browser yet
let switched = false; // you have used the switch
const listeners = new Set<() => void>();

function getMode(): Mode {
  if (current) return current;
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch {} // storage can be blocked
  current = MODES.find((m) => m === saved) ?? "learn";
  return current;
}

export function setMode(mode: Mode) {
  current = mode;
  switched = true;
  try { localStorage.setItem(KEY, mode); } catch {}
  listeners.forEach((tell) => tell());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

// learning = the language you are learning, but only while the Learn section is open.
// switched = you went from one section to the other, so the page should just change, not make an entrance again.
export function useMode(): { mode: Mode; learning?: LanguageId; switched: boolean } {
  const chosen = useSyncExternalStore(subscribe, getMode, () => "learn" as const);
  const language = useLanguage().id;
  const mode = modesFor(language).includes(chosen) ? chosen : "learn";
  const again = useSyncExternalStore(subscribe, () => switched, () => false);
  return { mode, learning: mode === "learn" ? language : undefined, switched: again };
}
