// Today's headlines and facts. Loaded once, when the Learn section first needs them.
import { useSyncExternalStore } from "react";
import type { TodayItem } from "./stories";

const NONE: TodayItem[] = [];
let items = NONE;
let asked = 0; // when we last asked
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (Date.now() - asked > 3_600_000) {
    asked = Date.now();
    fetch("/api/today").then((r) => r.json()).then((d: { items: TodayItem[] }) => {
      if (d.items.length === 0) asked = 0; // try again next time
      else items = d.items;
      listeners.forEach((tell) => tell());
    }).catch(() => { asked = 0; });
  }
  return () => { listeners.delete(listener); };
}

export const useToday = () => useSyncExternalStore(subscribe, () => items, () => NONE);
