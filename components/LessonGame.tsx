"use client";

import { useEffect, useRef, useState } from "react";
import Recorder from "./Recorder";
import Yap from "./Yap";
import Sounds from "./Sounds";
import Stars from "./Stars";
import VoiceMatch from "./VoiceMatch";
import type { Language } from "@/lib/languages";
import type { Lesson } from "@/lib/lessons";
import { score, type Score } from "@/lib/score";
import { checkSounds, type SoundCheck } from "@/lib/sounds";
import { saveStars } from "@/lib/useStars";
import { isReady, Player } from "@/lib/voice";

const QUIZ = 3; // listening questions at the end
const PRAISE = ["Not quite. Listen once more and copy the tune.", "Good start! I could hear some of it.", "Nice! Very close.", "Great! I understood every word."];

export const maxStars = (lesson: Lesson) => lesson.lines.length * 3 + QUIZ;

const shuffle = <T,>(list: T[]) => list.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

type Props = { lesson: Lesson; language: Language; onClose: () => void; onNext?: () => void; onQuiz?: () => void; back?: string; script?: string[] }; // script = every line in the recording these lines come from

// One situation: hear each line, say it back for stars, then a quick listening round.
export default function LessonGame({ lesson, language, onClose, onNext, onQuiz, back = "All topics", script = lesson.lines.map((l) => l.text) }: Props) {
  const { lines } = lesson;
  const [step, setStep] = useState(0);
  const [earned, setEarned] = useState<number[]>([]); // best stars for each step
  const [result, setResult] = useState<Score | null>(null);
  const [heard, setHeard] = useState("");
  const [sounds, setSounds] = useState<SoundCheck | null>(null); // English only
  const [recording, setRecording] = useState<Blob | null>(null); // your voice, to put beside Yap's
  const [choice, setChoice] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false); // the voice is still being made
  const [voiceError, setVoiceError] = useState("");
  // Which lines the quiz plays, and the three answers to pick from.
  const [quiz] = useState(() =>
    shuffle(lines.map((_, i) => i)).slice(0, QUIZ).map((answer) => ({
      answer,
      options: shuffle([answer, ...shuffle(lines.map((_, i) => i).filter((i) => i !== answer)).slice(0, 2)]),
    })),
  );
  const player = useRef(new Player());
  const latest = useRef(0); // which press of a Listen button we are on
  const title = useRef<HTMLHeadingElement>(null);

  const last = lines.length + quiz.length;
  const done = step >= last;
  const question = step >= lines.length && !done ? quiz[step - lines.length] : null;
  const line = done ? null : lines[question ? question.answer : step];
  const spoken = lines.filter((_, i) => (earned[i] ?? 0) > 0).length;
  const total = earned.reduce((sum, n) => sum + (n ?? 0), 0);

  const hush = () => { latest.current++; player.current.stop(); setPlaying(false); setLoading(false); };

  async function listen(text: string, slow = false) {
    const mine = ++latest.current;
    setVoiceError("");
    setLoading(!isReady(script));
    try {
      await player.current.play(script, [script.indexOf(text)], slow, () => { setLoading(false); setPlaying(true); });
    } catch (e) {
      if (mine === latest.current) setVoiceError(e instanceof Error && !(e instanceof TypeError) ? e.message : "The voice could not be reached. Is npm run dev running?");
    }
    if (mine === latest.current) { setPlaying(false); setLoading(false); }
  }

  // Every new line is read out once.
  const say = useRef(listen);
  useEffect(() => { say.current = listen; });
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    if (!line) return;
    const wait = setTimeout(() => say.current(line.text), 450);
    const p = player.current;
    return () => { clearTimeout(wait); p.stop(); };
  }, [step, line]);

  useEffect(() => { if (done) saveStars(`${language.id}:${lesson.id}`, total); }, [done, language.id, lesson.id, total]);

  const earn = (stars: number) => setEarned((all) => { const next = [...all]; next[step] = Math.max(next[step] ?? 0, stars); return next; });

  function go(to: number) {
    hush();
    setStep(to);
    setResult(null);
    setHeard("");
    setChoice(null);
    if (to === 0) setEarned([]);
  }

  function check(text: string, wav: Blob) {
    const found = score(lines[step].text, text);
    // With no stars you said something else, so there is nothing to compare.
    setSounds(language.id === "en" && found.stars > 0 ? checkSounds(wav, lines[step].text) : null);
    setHeard(text);
    setRecording(found.stars > 0 ? wav : null);
    setResult(found);
    earn(found.stars);
  }

  function answer(i: number) {
    if (!question || choice !== null) return;
    setChoice(i);
    earn(i === question.answer ? 1 : 0);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-4">
        <button className="btn btn-secondary shrink-0" onClick={onClose}><span aria-hidden="true">←</span> {back}</button>
        <div className="progress" role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={last} aria-valuenow={Math.min(step, last)}>
          <span style={{ width: `${(Math.min(step, last) / last) * 100}%` }} />
        </div>
        <span className="flex shrink-0 items-center gap-1 text-lg font-bold" aria-label={`${total} stars`}><Stars earned={1} of={1} className="size-6" />{total}</span>
      </div>

      {line && (
        <div key={step} className="slide mt-4 text-center">
          <p className="pop-in stage px-5 py-3 text-lg">{question ? "Quick round! Listen, then pick what Yap said." : lesson.scene}</p>
          <h1 ref={title} tabIndex={-1} className="pop-in mt-4 text-3xl outline-none sm:text-4xl" style={{ "--i": 1 } as React.CSSProperties}>
            {question ? "What did Yap say?" : language.id === "en" ? "Say it like Yap" : <><span className="block text-lg font-normal text-muted">Say this in {language.name}</span>{line.en}</>}
          </h1>

          <div className="pop-in mt-4 flex items-center justify-center gap-4" style={{ "--i": 3 } as React.CSSProperties}>
            <Yap className={`w-12 shrink-0 sm:w-14 ${playing ? "is-talking" : ""}`} />
            <div className="line-bubble">
              {question && choice === null ? (
                <span className="voice-bars" data-on={playing} aria-hidden="true">{[14, 26, 38, 26, 14].map((height, i) => <i key={i} style={{ height, "--i": i } as React.CSSProperties} />)}</span>
              ) : (
                <>
                  <p lang={language.id} className="text-3xl font-bold sm:text-4xl">
                    {result ? result.words.map((w, i) => <span key={i} className={w.ok ? "word-ok" : "word-miss"}>{w.text} </span>) : line.text}
                  </p>
                  {line.roman && <p className="mt-1 text-lg text-muted">{line.roman}</p>}
                </>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn btn-primary" onClick={() => listen(line.text)}>{loading ? "Getting the voice…" : "Listen"}</button>
                <button className="btn btn-secondary" onClick={() => listen(line.text, true)}>Slowly</button>
              </div>
            </div>
          </div>
          {voiceError && <p role="alert" className="mt-4 rounded-card bg-error-bg p-3 text-error">{voiceError}</p>}

          {question ? (
            <ul className="mx-auto mt-8 grid max-w-md gap-3">
              {question.options.map((i, n) => (
                <li key={i} className="pop-in" style={{ "--i": n + 4 } as React.CSSProperties}>
                  <button className="pick" disabled={choice !== null} onClick={() => answer(i)}
                    data-state={choice === null ? "" : i === question.answer ? "right" : i === choice ? "wrong" : "rest"}>{lines[i].en}</button>
                </li>
              ))}
            </ul>
          ) : (
            !result && (
              <Recorder brief language={language.id} disabled={false} onStart={hush} onTranscript={check} />
            )
          )}

          <div role="status">
            {result && (
              <div className="pop-in mt-6">
                <Stars earned={result.stars} className="size-12" />
                <p className="mt-2 text-xl font-bold">{PRAISE[result.stars]}</p>
                {result.stars < 3 && <p className="mt-1 text-muted">I heard: <span lang={language.id}>{heard}</span></p>}
                {recording && <VoiceMatch key={step} wav={recording} script={script} first={script.indexOf(line!.text)} />}
                {sounds && <Sounds job={sounds} brief />}
              </div>
            )}
            {question && choice !== null && <p className="pop-in mt-4 text-xl font-bold">{choice === question.answer ? "Yes! Sharp ears." : `Almost. It was “${line.en}”`}</p>}
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {result && <button className="btn btn-secondary" onClick={() => setResult(null)}>Say it again</button>}
            {(result || choice !== null) && <button className="btn btn-primary" onClick={() => go(step + 1)}>Next</button>}
            {!result && !question && <button className="btn btn-secondary" onClick={() => go(step + 1)}>Skip</button>}
          </div>
        </div>
      )}

      {done && (
        <section className="card pop-in relative mt-8 p-8 text-center">
          <Yap className="mx-auto w-14" />
          <h1 ref={title} tabIndex={-1} className="mt-4 text-4xl outline-none">{spoken > 0 ? "Lesson complete" : "All done"}</h1>
          <p className="mt-3 flex items-center justify-center gap-2 text-2xl font-bold"><Stars earned={1} of={1} className="size-9" />{total} of {maxStars(lesson)}</p>
          <p className="mt-2 text-lg text-muted">{spoken > 0 ? `You said ${spoken} of ${lines.length} lines in ${language.name}.` : "Next time, try saying the lines out loud."}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button className="btn btn-secondary" onClick={() => go(0)}>Play again</button>
            <button className={`btn ${onQuiz ? "btn-secondary" : "btn-primary"}`} onClick={onNext ?? onClose}>{onNext ? "Next situation" : back}</button>
            {onQuiz && <button className="btn btn-primary" onClick={onQuiz}>Take the quiz</button>}
          </div>
        </section>
      )}
    </div>
  );
}
