// A value kept in this browser. Components that use it are drawn again when it changes.
import { useSyncExternalStore } from "react";

export function makeStore<T>(key: string, empty: T) {
  let value: T | undefined; // undefined = not read from the browser yet
  const listeners = new Set<() => void>();
  const get = (): T => {
    if (value === undefined) {
      try { value = (JSON.parse(localStorage.getItem(key) ?? "null") as T) ?? empty; } catch { value = empty; } // storage can be blocked
    }
    return value;
  };
  const set = (next: T) => {
    value = next;
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
    listeners.forEach((tell) => tell());
  };
  const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
  return { get, set, use: () => useSyncExternalStore(subscribe, get, () => empty) };
}
