"use client";

import { useEffect, useState } from "react";
import { Listener } from "./Chatter";

const LINES = [
  "Reading your answer…",
  "Having a quiet word with the verbs…",
  "Asking the dictionary nicely…",
  "Looking for fancier words…",
  "Putting the commas to bed…",
];

// Keeps you company while the feedback is being written.
export default function Thinking() {
  const [line, setLine] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setLine((n) => (n + 1) % LINES.length), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-5 flex items-center gap-4 border-t border-line pt-5">
      <Listener className="w-20 shrink-0" />
      <div>
        <p key={line} className="pop-in text-lg font-bold" aria-hidden="true">{LINES[line]}</p>
        <p role="status" className="mt-1 text-sm text-muted">
          Yapgrade is reviewing your answer. This takes a few seconds.
        </p>
      </div>
    </div>
  );
}
