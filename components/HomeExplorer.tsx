"use client";

import { memo, startTransition, useEffect, useLayoutEffect, useRef, useState, ViewTransition } from "react";
import GroupHeading from "./GroupHeading";
import Headline from "./Headline";
import GrammarList from "./GrammarList";
import IdiomList from "./IdiomList";
import TopicIcon from "./TopicIcon";
import TuneList from "./TuneList";
import WaysToPractise from "./WaysToPractise";
import Stars from "./Stars";
import { lessonsFor } from "@/lib/lessons";
import { grammarFor } from "@/lib/grammar";
import { IDIOMS } from "@/lib/idioms";
import { SECTIONS, TOPICS, type Topic } from "@/lib/topics";
import { tunesFor } from "@/lib/tunes";
import { useLanguage } from "@/lib/useLanguage";
import { useMode } from "@/lib/useMode";
import { useStars } from "@/lib/useStars";
import { maxStars } from "./LessonGame";

const HUES = 5; // the card colours in motion.css
const ARROW = <svg viewBox="0 0 24 24" className="feature-go" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const STEP = 40; // topics drawn at a time; more appear as you scroll
const ARRIVE = 20; // only the first ones make an entrance. Later ones are just there, so scrolling stays smooth

// Kept outside the component, so you come back to the same place in the list.
const saved = { count: STEP, top: 0, search: "" };

export default function HomeExplorer({ onOpen }: { onOpen: (id: string) => void }) {
  const more = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState(() => saved.search);
  const [count, setCount] = useState(() => saved.count);

  const stars = useStars();
  const { mode, learning } = useMode();
  const { id: language } = useLanguage();
  const topics = mode === "learn" || mode === "improve"; // the others have their own lists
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
  const tunes = (learning ? tunesFor(learning) : []).filter((t) => !term || `voice ${t.title} ${t.idea} ${t.takes.map((x) => `${x.name} ${x.text} ${x.en ?? ""}`).join(" ")}`.toLowerCase().includes(term));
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
      // startTransition: drawing cards never holds up your scrolling.
      if (entry.isIntersecting) startTransition(() => setCount((n) => (saved.count = n + STEP)));
    }, { rootMargin: "1500px" });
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
      <div className="grid items-center gap-3 sm:grid-cols-2">
        <h2 className="text-3xl sm:text-4xl"><Headline text={heading} /></h2>
        <input type="search" aria-label="Search" className="field sm:max-w-sm sm:justify-self-end" value={search}
          placeholder={`Search ${things}`} onChange={(e) => find(e.target.value)} />
      </div>

      <div className="topic-list">
        {mode === "grammar" && <GrammarList language={language} term={term} onOpen={onOpen} />}
        {mode === "idioms" && <IdiomList term={term} onOpen={onOpen} />}
        {mode === "improve" && !term && <WaysToPractise arrow={ARROW} onOpen={onOpen} />}
        {lessons.length > 0 && (
          <section aria-label="Start here">
            <GroupHeading name="Start here" count={lessons.length} unit="lesson" />
            <ul className={`grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 ${term ? "" : "bento"}`}>
              {lessons.map((lesson, i) => (
                <li key={lesson.id} data-hue={i % HUES} className="pop-in" style={{ "--i": i } as React.CSSProperties}>
                  <button className="topic-row feature" onClick={() => onOpen(`play-${lesson.id}`)}>
                    <span className="glyph w-12" aria-hidden="true"><span className="glyph-char">{lesson.icon}</span></span>
                    <span className="block text-lg">{lesson.title}</span>
                    <span className="block font-normal text-muted">{lesson.scene}</span>
                    <span className="feature-foot">
                      {stars[`${learning}:${lesson.id}`] === undefined ? `${lesson.lines.length} lines to say`
                        : <span className="flex items-center gap-1"><Stars earned={1} of={1} className="size-4" />{stars[`${learning}:${lesson.id}`]} of {maxStars(lesson)}</span>}
                      {ARROW}
                    </span>
                    <span className="feature-art glyph-char" aria-hidden="true">{lesson.icon}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {learning && tunes.length > 0 && <TuneList tunes={tunes} language={learning} onOpen={onOpen} />}
        {topics && sections.map((section, s) => starts[s] < count && (
          <section key={section.name} aria-label={section.name} data-hue={s % HUES}>
            <GroupHeading name={section.name} count={section.topics.length} unit="topic" />
            <ul className={section.name === "Popular" ? "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5" : "grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4"}>
              {section.topics.slice(0, count - starts[s]).map((topic, i) => (
                <Card key={topic.id} topic={topic} at={starts[s] + i} hue={section.name === "Popular" ? i % HUES : undefined} onOpen={onOpen} />
              ))}
            </ul>
          </section>
        ))}
        {topics && total === 0 && lessons.length === 0 && tunes.length === 0 && <p className="py-6 text-lg text-muted">Nothing matches “{search}”. Chat with Yap to get questions on any topic.</p>}
        <div ref={more} />
      </div>
    </section>
  );
}

// One topic. The popular ones have a colour of their own and more in them.
// memo: a card that is already there is not drawn again when more arrive below it.
const Card = memo(function Card({ topic, at, hue, onOpen }: { topic: Topic; at: number; hue?: number; onOpen: (id: string) => void }) {
  return (
    <li data-hue={hue} className={at < ARRIVE ? "pop-in" : undefined} style={{ "--i": at } as React.CSSProperties}>
      <ViewTransition name={`topic-${topic.id}`} share="morph" default="none">
        {hue !== undefined ? (
          <button id={`card-${topic.id}`} className="topic-row feature" onClick={() => onOpen(topic.id)}>
            <TopicIcon topic={topic} className="w-12" />
            <span className="block text-lg">{topic.name}</span>
            <span className="block font-normal text-muted">{topic.questions[0]}</span>
            <span className="feature-foot">{topic.questions.length} questions {ARROW}</span>
            <span className="feature-art glyph-char" aria-hidden="true">{topic.icon}</span>
          </button>
        ) : (
          <button id={`card-${topic.id}`} className="topic-row" onClick={() => onOpen(topic.id)}>
            <TopicIcon topic={topic} className="w-10 sm:w-12" />
            <span className="min-w-0 break-words">
              {topic.name}
              <span className="hidden text-sm font-normal text-muted sm:block">{topic.questions[0]}</span>
            </span>
          </button>
        )}
      </ViewTransition>
    </li>
  );
});
