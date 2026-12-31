"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, ViewTransition } from "react";
import TopicIcon from "./TopicIcon";
import type { Topic } from "@/lib/topics";
import { suggest, TECHNIQUES } from "@/lib/techniques";
import { useLanguage } from "@/lib/useLanguage";

const STEPS = 11; // how many bubbles the random picker hops through

// One open topic. It replaces the whole home screen: the card you clicked grows into
// the coloured panel, and its questions are listed beside it.
export default function TopicStage({ topic, onClose }: { topic: Topic; onClose: () => void }) {
  const router = useRouter();
  const language = useLanguage();
  const title = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [picked, setPicked] = useState<number | null>(null);
  const href = (index: number) => `/practice?topic=${topic.id}&q=${index}`;

  // Before the first paint, so the growing card lands in the right place.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Hops through the bubbles, slows down, then opens the one it lands on.
  function surprise() {
    const count = topic.questions.length;
    const target = Math.floor(Math.random() * count);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return router.push(href(target));
    const hop = (step: number) => {
      setPicked((target + step + count * STEPS - STEPS) % count);
      timer.current = setTimeout(() => {
        if (step < STEPS) return hop(step + 1);
        router.push(href(target));
        setPicked(null);
      }, step < STEPS ? 50 + step * 11 : 550);
    };
    hop(0);
  }

  return (
    <div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <ViewTransition name={`topic-${topic.id}`} share="morph" default="none">
          <section className="stage relative flex flex-col items-center p-6 text-center sm:p-8 lg:sticky lg:top-24">
            <button className="close-topic" aria-label="Close this topic" onClick={onClose}>
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <TopicIcon topic={topic} className="w-16" />
            <h1 ref={title} tabIndex={-1} className="mt-4 text-4xl outline-none">{topic.name}</h1>
            <p className="mt-3 text-lg">{language.id === "en" ? topic.quip : `Pick a question and answer it in ${language.name}.`}</p>
            <button className="btn btn-primary mt-6" onClick={surprise} disabled={picked !== null}>
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <g fill="currentColor"><circle cx="8.500" cy="8.500" r="1.600" /><circle cx="12" cy="12" r="1.600" /><circle cx="15.500" cy="15.500" r="1.600" /></g>
              </svg>
              {picked === null ? "Pick one for me" : "Choosing…"}
            </button>
          </section>
        </ViewTransition>

        <ul className="space-y-3" aria-label={`${topic.name} questions`}>
          {topic.questions.map((text, index) => (
            <li key={text} className="pop-in" style={{ "--i": index + 2 } as React.CSSProperties}>
              <Link href={href(index)} className={`bubble ${picked === index ? "is-picked" : ""}`}>
                <span className="min-w-0">
                  <span className="block text-lg sm:text-xl">{text}</span>
                  <span className="mt-1 block text-sm text-muted">Technique: <b>{TECHNIQUES[suggest(text)].name}</b></span>
                </span>
                <span className="bubble-go" aria-hidden="true">Talk</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
