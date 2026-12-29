"use client";

import { useLanguage } from "@/lib/useLanguage";
import { modesFor, setMode, useMode, type Mode } from "@/lib/useMode";

// Drawn in the same hand as the topic characters. The m-* parts move (see motion.css).
const ink = { fill: "none", stroke: "var(--color-ink)", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const body = { ...ink, fill: "var(--mode-fill, url(#blend))" } as const; // white until you choose it
const Eyes = ({ d }: { d: string }) => <g className="d-blink"><path {...ink} strokeWidth={5} d={d} /></g>;

const MODES: { id: Mode; name: string; about: string; drawing: React.ReactNode }[] = [
  {
    // A book that turns its own page.
    id: "learn", name: "Learn", about: "Read, listen, repeat",
    drawing: (
      <>
        <path {...body} d="M60 38C46 27 28 25 10 29v62c18-4 36-2 50 9 14-11 32-13 50-9V29C92 25 74 27 60 38Z" />
        <path {...ink} d="M60 38v12M60 86v14" />
        <path className="m-page" {...ink} fill="var(--color-surface)" d="M60 38c4-14 14-23 30-26v14c-12 1-22 5-30 12Z" />
        <Eyes d="M42 56v4M78 56v4" />
        <path {...ink} d="M48 70q12 11 24 0" />
      </>
    ),
  },
  {
    // A microphone in the middle of a sentence.
    id: "improve", name: "Improve", about: "Speak, get corrected",
    drawing: (
      <>
        <path {...ink} d="M27 50a33 33 0 0 0 66 0M60 83v21M44 104h32" />
        <rect {...body} x="38" y="10" width="44" height="60" rx="22" />
        <Eyes d="M52 34v4M68 34v4" />
        <ellipse className="m-mouth" cx="60" cy="52" rx="7" ry="5" fill="var(--color-ink)" />
        <path className="m-wave" {...ink} d="M12 34q-6 12 0 24M108 34q6 12 0 24" />
      </>
    ),
  },
  {
    // Let the cat out of the bag.
    id: "idioms", name: "Idioms", about: "Say it like a native speaker",
    drawing: (
      <>
        <g className="m-cat">
          <path {...body} d="M38 28 36 8l17 9q7-2 14 0l17-9-2 20q4 7 4 15c0 15-11 25-26 25S34 58 34 43q0-8 4-15Z" />
          <Eyes d="M50 38v4M70 38v4" />
          <path {...ink} d="M52 50q4 5 8 0q4 5 8 0M22 42l-10-3M22 50l-10 3M98 42l10-3M98 50l10 3" />
        </g>
        <path {...ink} fill="var(--color-surface)" d="M22 62l10 5 9-5 10 5 9-5 10 5 9-5 10 5 9-5-6 43q-1 5-6 5H34q-5 0-6-5Z" />
        <path {...ink} d="M52 86h16" />
      </>
    ),
  },
  {
    // A puzzle piece that turns until it fits.
    id: "grammar", name: "Grammar", about: "Pick the right word",
    drawing: (
      <g className="m-piece">
        <path {...body} d="M26 30h22c-7-20 31-20 24 0h22v24c20-7 20 31 0 24v26H26V78c-18 6-18-30 0-24Z" />
        <Eyes d="M49 58v4M71 58v4" />
        <path {...ink} d="M50 76q10 9 20 0" />
      </g>
    ),
  },
];

// The sections of the home screen: a character for each, and a highlighter under the one you chose.
export default function ModeSwitch() {
  const { mode } = useMode();
  const shown = modesFor(useLanguage().id);
  const modes = MODES.filter((m) => shown.includes(m.id));
  return (
    <div className="mode" role="group" aria-label="Section" style={{ "--count": modes.length, "--at": modes.findIndex((m) => m.id === mode) } as React.CSSProperties}>
      {modes.map((m) => (
        <button key={m.id} title={m.about} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
          <svg viewBox="0 0 120 112" className="mode-art" aria-hidden="true">{m.drawing}</svg>
          <span>{m.name}</span>
        </button>
      ))}
    </div>
  );
}
