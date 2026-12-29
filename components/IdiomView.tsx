"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Quiz from "./Quiz";
import StoryView from "./StoryView";
import type { Idiom } from "@/lib/idioms";
import { LANGUAGES } from "@/lib/languages";
import { useListen } from "@/lib/useListen";
import { saveStars } from "@/lib/useStars";

type Props = { idiom: Idiom; known: Idiom[]; onClose: () => void; onNext: () => void }; // known = the idioms you have completed

// One idiom: what it means, how it is used, and ways to practise it. Its quiz completes it.
export default function IdiomView({ idiom, known, onClose, onNext }: Props) {
  const { id, icon, text, meaning, before, used, after } = idiom;
  const [screen, setScreen] = useState<"idiom" | "story" | "quiz">("idiom");
  const { state, error, listen, hush } = useListen([text, before + used + after]);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (screen !== "idiom") return;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [screen]);

  if (screen === "quiz") {
    return <Quiz title={text} source={{ kind: "idiom", idiom, known }} language="en" back="Back to the idiom" onClose={() => setScreen("idiom")} next={{ name: "Next idiom", go: onNext }} onFinish={() => saveStars(id, 1)} />;
  }
  if (screen === "story") {
    return <StoryView id={id} title={text} icon={icon} language={LANGUAGES.en} back="Back to the idiom" onClose={() => setScreen("idiom")}
      about={`Someone uses this idiom, changed to fit the speaker (my, his). Meaning: ${meaning}. List it in the phrases.`} />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button className="btn btn-secondary" onClick={onClose}><span aria-hidden="true">←</span> All idioms</button>
      <header className="pop-in stage act mt-4 flex items-center gap-4 p-5 sm:p-6">
        <span className="glyph w-16 shrink-0 sm:w-20" aria-hidden="true"><span className="glyph-char">{icon}</span></span>
        <h1 ref={heading} tabIndex={-1} className="min-w-0 text-3xl outline-none first-letter:uppercase sm:text-4xl">{text}</h1>
      </header>
      <section className="card pop-in mt-4 divide-y divide-line" style={{ "--i": 1 } as React.CSSProperties}>
        <div className="p-5 sm:p-6">
          <h2 className="text-muted">What it means</h2>
          <p className="mt-1 text-2xl font-bold first-letter:uppercase">{meaning}</p>
        </div>
        <div className="p-5 sm:p-6">
          <h2 className="text-muted">How to use it</h2>
          <p className="mt-1 text-xl leading-relaxed">{before}<span className="marker !px-0 font-bold">{used}</span>{after}</p>
          <div className="mt-4 flex gap-2">
            <button className="btn btn-secondary" onClick={() => listen([0, 1])}>{state === "wait" ? "Getting the voice…" : "Listen"}</button>
            <button className="btn btn-secondary" onClick={() => listen([0, 1], true)}>Slowly</button>
          </div>
          {error && <p role="alert" className="mt-3 rounded-card bg-error-bg p-3 text-error">{error}</p>}
        </div>
      </section>
      <div className="mt-6 flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={() => { hush(); setScreen("quiz"); }}>Got it, quiz me</button>
        <button className="btn btn-secondary" onClick={() => { hush(); setScreen("story"); }}>Read a story with it</button>
        <Link className="btn btn-secondary" href={`/practice?topic=${id.replace("idiom-", "idioms-")}&q=1`}>Use it yourself</Link>
        <button className="btn btn-secondary" onClick={onNext}>Next idiom</button>
      </div>
    </div>
  );
}
