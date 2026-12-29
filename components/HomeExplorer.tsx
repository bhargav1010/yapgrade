"use client";

import { useEffect, useLayoutEffect, useRef, useState, ViewTransition } from "react";
import GrammarList from "./GrammarList";
import IdiomList from "./IdiomList";
import ModeSwitch from "./ModeSwitch";
import TopicIcon from "./TopicIcon";
import Stars from "./Stars";
import { lessonsFor } from "@/lib/lessons";
import { grammarFor } from "@/lib/grammar";
import { IDIOMS } from "@/lib/idioms";
import { SECTIONS, TOPICS } from "@/lib/topics";
import { useLanguage } from "@/lib/useLanguage";
import { useMode } from "@/lib/useMode";
import { useStars } from "@/lib/useStars";
import { maxStars } from "./LessonGame";

const STEP = 80; // topics drawn at a time; more appear as you scroll

// Kept outside the component, so you come back to the same place in the list.
const saved = { count: STEP, top: 0, search: "" };

export default function HomeExplorer({ onOpen }: { onOpen: (id: string) => void }) {
  const more = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState(() => saved.search);
  const [count, setCount] = useState(() => saved.count);

  const stars = useStars();
  const { mode, learning } = useMode();
  const { id: language } = useLanguage();
  const topics = mode === "learn" || mode === "improve"; // the other two have their own lists
  const [heading, things] = {
    learn: ["Pick a story", `${TOPICS.length.toLocaleString("en")} topics`],
    improve: ["Choose a topic", `${TOPICS.length.toLocaleString("en")} topics`],
    idioms: ["Pick an idiom", `${IDIOMS.length} idioms`],
    grammar: ["Pick a lesson", `${grammarFor(language).length} lessons`],
  }[mode];

  // Derived values are just calculated on each render; no pipe or observable needed.
  const term = search.trim().toLowerCase();
  const sections = SECTIONS.map((s) => ({
    name: s.name,
    topics: term ? s.topics.filter((t) => `${t.name} ${s.name} ${t.questions.join(" ")}`.toLowerCase().includes(term)) : s.topics,
  })).filter((s) => s.topics.length > 0);
  // Our own beginner situations come first when you learn a new language.
  const lessons = (learning ? lessonsFor(learning) : []).filter((l) => !term || `${l.title} ${l.scene} ${l.lines.map((x) => x.en).join(" ")}`.toLowerCase().includes(term));
  const total = sections.reduce((n, s) => n + s.topics.length, 0);
  const starts = sections.map((_, i) => sections.slice(0, i).reduce((n, s) => n + s.topics.length, 0));

  useLayoutEffect(() => {
    if (saved.top) window.scrollTo(0, saved.top);
    const keep = () => { saved.top = window.scrollY; };
    window.addEventListener("scroll", keep, { passive: true });
    return () => window.removeEventListener("scroll", keep);
  }, []);

  // Draw the next batch shortly before you reach the end of the list.
  useEffect(() => {
    const target = more.current;
    if (!target || !topics || count >= total) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setCount((n) => (saved.count = n + STEP));
    }, { rootMargin: "600px" });
    watcher.observe(target);
    return () => watcher.disconnect();
  }, [count, total, topics]);

  function find(value: string) {
    saved.search = value;
    saved.count = STEP;
    setSearch(value);
    setCount(STEP);
  }

  return (
    <section className="mt-8">
      <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr]">
        <h2 className="text-3xl">{heading}</h2>
        {/* On a small screen the sections come first, then the title of what they show. */}
        <div className="order-first sm:col-span-2 lg:order-none lg:col-span-1"><ModeSwitch /></div>
        <input type="search" aria-label="Search" className="field lg:max-w-xs lg:justify-self-end" value={search}
          placeholder={`Search ${things}`} onChange={(e) => find(e.target.value)} />
      </div>

      <div className="topic-list">
        {mode === "grammar" && <GrammarList language={language} term={term} onOpen={onOpen} />}
        {mode === "idioms" && <IdiomList term={term} onOpen={onOpen} />}
        {lessons.length > 0 && (
          <section aria-label="Start here">
            <h3 className="topic-heading text-lg">Start here</h3>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {lessons.map((lesson, i) => (
                <li key={lesson.id} className="pop-in" style={{ "--i": i } as React.CSSProperties}>
                  <button className="topic-row act" onClick={() => onOpen(`play-${lesson.id}`)}>
                    <span className="glyph w-10 sm:w-14" aria-hidden="true"><span className="glyph-char">{lesson.icon}</span></span>
                    <span className="min-w-0 break-words">
                      {lesson.title}
                      {stars[`${learning}:${lesson.id}`] !== undefined && (
                        <span className="flex items-center gap-1 text-sm font-normal text-muted"><Stars earned={1} of={1} className="size-4" />{stars[`${learning}:${lesson.id}`]} of {maxStars(lesson)}</span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {topics && sections.map((section, s) => starts[s] < count && (
          <section key={section.name} aria-label={section.name}>
            <h3 className="topic-heading text-lg">{section.name}</h3>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {section.topics.slice(0, count - starts[s]).map((topic, i) => (
                <li key={topic.id} className="pop-in" style={{ "--i": (starts[s] + i) % 20 } as React.CSSProperties}>
                  <ViewTransition name={`topic-${topic.id}`} share="morph" default="none">
                    <button id={`card-${topic.id}`} className="topic-row act" onClick={() => onOpen(topic.id)}>
                      <TopicIcon topic={topic} className="w-10 sm:w-14" />
                      <span className="min-w-0 break-words">{topic.name}</span>
                    </button>
                  </ViewTransition>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {topics && total === 0 && lessons.length === 0 && <p className="py-6 text-lg text-muted">Nothing matches “{search}”. Chat with Yap to get questions on any topic.</p>}
        <div ref={more} />
      </div>
    </section>
  );
}
