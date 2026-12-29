"use client";

import GroupHeading from "./GroupHeading";
import { useMistakes } from "@/lib/mistakes";
import { useTalks } from "@/lib/talks";
import { day } from "@/lib/useDaily";
import { useLanguage } from "@/lib/useLanguage";
import { WAYS } from "@/lib/ways";

// The first cards of Improve: other ways to practise than answering a question.
export default function WaysToPractise({ arrow, onOpen }: { arrow: React.ReactNode; onOpen: (id: string) => void }) {
  const { id: language } = useLanguage();
  const due = useMistakes().filter((m) => m.language === language && m.due <= day()).length;
  const talks = useTalks().filter((t) => t.language === language).length;
  const foot: Record<string, string> = {
    [WAYS.mistakes]: due ? `${due} to practise today` : "Nothing due today",
    [WAYS.progress]: talks ? `${talks} ${talks === 1 ? "talk" : "talks"} so far` : "Starts with your first talk",
  };
  const cards = [
    { id: WAYS.role, icon: "🎭", name: "Role play", about: "An interview, a client, a shop. Yap plays the other person and asks questions.", foot: "8 situations" },
    { id: WAYS.challenge, icon: "⚡", name: "30-second challenge", about: "A surprise topic, and no time to prepare.", foot: "30 seconds" },
    { id: WAYS.again, icon: "🔁", name: "Say it again, better", about: "The same talk three times, shorter each time.", foot: "3 rounds" },
    { id: WAYS.mistakes, icon: "📝", name: "My mistakes", about: "Your own mistakes come back until you know them.", foot: "" },
    { id: WAYS.progress, icon: "📈", name: "Your progress", about: "Speed, filler words and corrections over time.", foot: "" },
  ];
  return (
    <section aria-label="Ways to practise">
      <GroupHeading name="Ways to practise" count={cards.length} unit="way" />
      <ul className="ways grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
        {cards.map((c, i) => (
          <li key={c.id} data-hue={i} className="pop-in" style={{ "--i": i } as React.CSSProperties}>
            <button id={`card-${c.id}`} className="topic-row feature" onClick={() => onOpen(c.id)}>
              <span className="glyph w-12" aria-hidden="true"><span className="glyph-char">{c.icon}</span></span>
              <span className="block text-lg">{c.name}</span>
              <span className="block font-normal text-muted">{c.about}</span>
              <span className="feature-foot">{c.foot || foot[c.id]} {arrow}</span>
              <span className="feature-art glyph-char" aria-hidden="true">{c.icon}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
