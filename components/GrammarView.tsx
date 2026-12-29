"use client";

import { useEffect, useRef, useState } from "react";
import Quiz from "./Quiz";
import { grammarFor, lessonDrills, type GrammarLesson } from "@/lib/grammar";
import type { LanguageId } from "@/lib/languages";
import { saveGrammarQuiz } from "@/lib/useDaily";
import { useListen } from "@/lib/useListen";
import { saveStars } from "@/lib/useStars";

type Props = { lesson: GrammarLesson; language: LanguageId; onClose: () => void; onNext: () => void };

// One grammar lesson: which word, when, with an example of each. Then a quiz about it.
export default function GrammarView({ lesson, language, onClose, onNext }: Props) {
  const { id, icon, title, sound, idea, rules, trap } = lesson;
  const [quiz, setQuiz] = useState(false);
  const { state, error, listen, hush } = useListen(rules.map((r) => r.before + r.used + r.after));
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (quiz) return;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [quiz]);

  if (quiz) {
    return <Quiz title={title} source={{ kind: "grammar", pick: () => lessonDrills(lesson, grammarFor(language)) }} language={language} back="Back to the lesson" onClose={() => setQuiz(false)} next={{ name: "Next lesson", go: onNext }}
      onFinish={(asked, missed) => { saveStars(id, asked.length - missed.length); saveGrammarQuiz(language, asked, missed, false); }} />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button className="btn btn-secondary" onClick={onClose}><span aria-hidden="true">←</span> All lessons</button>
      <header className="pop-in stage act mt-4 flex items-center gap-4 p-5 sm:p-6">
        <span className="glyph w-16 shrink-0 sm:w-20" aria-hidden="true"><span className="glyph-char">{icon}</span></span>
        <div className="min-w-0">
          <h1 ref={heading} lang={language} tabIndex={-1} className="text-3xl outline-none sm:text-4xl">{title}</h1>
          {sound && <p className="text-lg">{sound}</p>}
          <p className="mt-1 text-lg">{idea}</p>
        </div>
      </header>

      <ul className="mt-4 space-y-3">
        {rules.map((rule, i) => (
          <li key={i} className="card pop-in p-5" style={{ "--i": i + 1 } as React.CSSProperties}>
            <h2 className="text-2xl first-letter:uppercase"><span lang={language}>{rule.word}</span>{rule.sound && <span className="ml-2 text-lg font-normal text-muted">{rule.sound}</span>}</h2>
            <p className="text-muted first-letter:uppercase">{rule.when}</p>
            <button lang={language} className="sentence mt-2 text-xl" onClick={() => listen([i])}>{rule.before}<b className="marker !px-0">{rule.used}</b>{rule.after}</button>
            {rule.roman && <p>{rule.roman.before}<b>{rule.roman.used}</b>{rule.roman.after}</p>}
            {rule.en && <p className="text-muted">{rule.en}</p>}
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-muted">{state === "wait" ? "Getting the voice ready…" : "Tap any example to hear it."}</p>
      {error && <p role="alert" className="mt-2 rounded-card bg-error-bg p-3 text-error">{error}</p>}

      <section className="card pop-in mt-4 p-5" style={{ "--i": rules.length + 1 } as React.CSSProperties}>
        <h2 className="text-xl">A common mistake</h2>
        <p className="mt-2 text-lg"><span className="font-bold text-error">✗ <span className="sr-only">Wrong: </span></span><del lang={language} className="text-muted">{trap[0].text}</del> {trap[0].roman && <del className="text-base text-muted">{trap[0].roman}</del>}</p>
        <p className="mt-1 text-lg"><span className="font-bold text-success">✓ <span className="sr-only">Right: </span></span><span lang={language}>{trap[1].text}</span> {trap[1].roman && <span className="text-base text-muted">{trap[1].roman}</span>}</p>
      </section>

      <div className="mt-6 flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={() => { hush(); setQuiz(true); }}>Got it, quiz me</button>
        <button className="btn btn-secondary" onClick={onNext}>Next lesson</button>
      </div>
    </div>
  );
}
