"use client";

import { useEffect, useRef, useState } from "react";
import { LANGUAGE_IDS, LANGUAGES, type LanguageId } from "@/lib/languages";
import { setLanguage, useLanguage } from "@/lib/useLanguage";

// A small menu of languages. Works with the mouse, touch and the keyboard (arrows, Enter, Esc).
export default function LanguagePicker() {
  const language = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  // Opening moves the keyboard to the language you have now.
  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  function pick(id: LanguageId) {
    setLanguage(id);
    close();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) return;
    if (e.key === "Escape") {
      e.stopPropagation(); // Esc closes this menu, not the screen behind it
      return close();
    }
    if (e.key === "Tab") return setOpen(false);
    const items = [...(list.current?.querySelectorAll<HTMLElement>("button") ?? [])];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const to = { ArrowDown: (at + 1) % items.length, ArrowUp: (at - 1 + items.length) % items.length, Home: 0, End: items.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    items[to].focus();
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown}>
      <button ref={button} type="button" className="language" aria-haspopup="menu" aria-expanded={open}
        aria-label={`Language to practise: ${language.name}`} onClick={() => setOpen(!open)}>
        <span className="language-badge" aria-hidden="true">{language.short}</span>
        <span className="hidden sm:inline" aria-hidden="true">{language.native}</span>
        <svg viewBox="0 0 24 24" className="language-arrow size-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && (
        <div className="language-menu">
          <p className="px-3 pt-1 pb-2 text-sm text-muted" id="language-title">I want to speak</p>
          <ul ref={list} role="menu" aria-labelledby="language-title">
            {LANGUAGE_IDS.map((id, i) => {
              const { name, native, short } = LANGUAGES[id];
              return (
                <li key={id} role="none" className="pop-in" style={{ "--i": i } as React.CSSProperties}>
                  <button type="button" role="menuitemradio" aria-checked={id === language.id} tabIndex={-1} className="language-item" onClick={() => pick(id)}>
                    <span className="language-badge" aria-hidden="true">{short}</span>
                    <span className="flex-1">
                      <span className="block font-bold">{name}</span>
                      {id !== "en" && <span lang={id} className="block text-sm text-muted">{native}</span>}
                    </span>
                    {id === language.id && (
                      <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
