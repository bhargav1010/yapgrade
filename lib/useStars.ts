// Your best stars for each lesson, remembered in this browser.
import { useSyncExternalStore } from "react";

const KEY = "yapgrade-stars";
type Stars = Record<string, number>; // "te:tea-stall" -> 14
const NONE: Stars = {};
let stars: Stars | null = null;
const listeners = new Set<() => void>();

function read(): Stars {
  if (!stars) {
    try { stars = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Stars; } catch { stars = {}; }
  }
  return stars;
}

export function saveStars(id: string, earned: number) {
  if ((read()[id] ?? -1) >= earned) return;
  stars = { ...read(), [id]: earned };
  try { localStorage.setItem(KEY, JSON.stringify(stars)); } catch {}
  listeners.forEach((tell) => tell());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export const useStars = () => useSyncExternalStore(subscribe, read, () => NONE);
