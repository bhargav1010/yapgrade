"use client";

import { useLanguage } from "@/lib/useLanguage";
import { modesFor, setMode, useMode, type Mode } from "@/lib/useMode";

const MODES: { id: Mode; name: string; about: string; icon: string }[] = [
  { id: "learn", name: "Learn", about: "Read, listen, repeat", icon: "M12 7v14M12 7a4 4 0 0 0-4-4H2v15h7a3 3 0 0 1 3 3 3 3 0 0 1 3-3h7V3h-6a4 4 0 0 0-4 4Z" },
  { id: "improve", name: "Improve", about: "Speak, get corrected", icon: "M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8" },
  { id: "idioms", name: "Idioms", about: "Sound like a native", icon: "M10 13H4V8a2 2 0 0 1 2-2h4v7ZM10 13c0 2.500-1.300 4-4 4.500M20 13h-6V8a2 2 0 0 1 2-2h4v7ZM20 13c0 2.500-1.300 4-4 4.500" },
  { id: "grammar", name: "Grammar", about: "Pick the right word", icon: "M3 18 8 5h1l5 13M4.900 13h7.200M14.500 17l2.500 2.500 5-6" },
];

// The sections of the home screen: a row of tabs.
export default function ModeSwitch() {
  const { mode } = useMode();
  const shown = modesFor(useLanguage().id);
  const modes = MODES.filter((m) => shown.includes(m.id));
  return (
    <div className="mode" role="group" aria-label="Section" style={{ "--count": modes.length, "--at": modes.findIndex((m) => m.id === mode) } as React.CSSProperties}>
      {modes.map((m) => (
        <button key={m.id} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
          <svg viewBox="0 0 24 24" className="mode-art" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} d={m.icon} /></svg>
          <span><span className="mode-name">{m.name}</span><span className="mode-about">{m.about}</span></span>
        </button>
      ))}
    </div>
  );
}
