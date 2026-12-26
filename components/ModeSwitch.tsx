"use client";

import { setMode, useMode, type Mode } from "@/lib/useMode";

const MODES: { id: Mode; name: string; about: string }[] = [
  { id: "learn", name: "Learn", about: "Read, listen, repeat" },
  { id: "improve", name: "Improve", about: "Speak, get corrected" },
];

// The two sections of the home screen.
export default function ModeSwitch() {
  const { mode } = useMode();
  return (
    <div className="mode" role="group" aria-label="Section" data-mode={mode}>
      {MODES.map((m) => (
        <button key={m.id} title={m.about} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
          {m.name}
        </button>
      ))}
    </div>
  );
}
