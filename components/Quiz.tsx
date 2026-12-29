"use client";

import { useEffect, useRef, useState } from "react";
import Yap from "./Yap";
import Stars from "./Stars";
import type { LanguageId } from "@/lib/languages";
import { GAP, hint, isRight, makeQuiz, shuffle, type Question, type QuizSource } from "@/lib/quiz";
import { useListen } from "@/lib/useListen";

type Props = {
  title: string;
  source: QuizSource; // read once; give the component a new key for another quiz
  language: LanguageId;
  script?: string[]; // every line in the recording that the listening questions use
  back: string;
  onClose: () => void;
  next?: { name: string; go: () => void }; // where to go after a perfect score
  onFinish?: (asked: string[], missed: string[]) => void; // the first time through, with the grammar drills it used
};

const FOREIGN = /[\p{Script=Devanagari}\p{Script=Telugu}]/u;
const message = (e: unknown, otherwise: string) => (e instanceof Error && !(e instanceof TypeError) ? e.message : otherwise);

// Up to ten questions in different directions: pick, listen, type, and put in order. The ones you miss come back at the end.
export default function Quiz({ title, source, language, script = [], back, onClose, next, onFinish }: Props) {
  const [about] = useState(source);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState("");
  const [step, setStep] = useState(0);
  const [missed, setMissed] = useState<Question[]>([]);
  const [again, setAgain] = useState(false); // you are practising what you missed
  const [reply, setReply] = useState<{ right: boolean; choice?: number } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let gone = false;
    makeQuiz(about).then((made) => { if (!gone) setQuestions(made); }, (e) => { if (!gone) setError(message(e, "Could not reach the app. Is npm run dev running?")); });
    return () => { gone = true; };
  }, [about, attempt]);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [step, questions]);

  const lang = (text: string) => (FOREIGN.test(text) ? language : "en");

  function start(list: Question[] | null) {
    setQuestions(list);
    setAgain(list !== null);
    setStep(0);
    setMissed([]);
    setReply(null);
  }

  function answer(right: boolean, choice?: number) {
    if (reply || !question) return;
    setReply({ right, choice });
    if (!right) setMissed([...missed, question]);
  }

  function move() {
    if (step + 1 === last && !again) {
      const ids = (list: Question[]) => list.flatMap((q) => q.drill ?? []);
      onFinish?.(ids(questions!), ids(missed));
    }
    setReply(null);
    setStep(step + 1);
  }

  // The voice cannot be reached, so this question does not count.
  function skip() {
    setQuestions(questions!.filter((q) => q !== question));
  }

  const last = questions?.length ?? 0;
  const question = questions?.[step];
  const right = last - missed.length;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-4">
        <button className="btn btn-secondary shrink-0" onClick={onClose}><span aria-hidden="true">←</span> {back}</button>
        {question && (
          <>
            <div className="progress" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={last} aria-valuenow={step}>
              <span style={{ width: `${(step / last) * 100}%` }} />
            </div>
            <span className="shrink-0 font-bold">{step + 1} of {last}</span>
          </>
        )}
      </div>

      {!questions && (
        <div className="mt-10 flex flex-col items-center text-center">
          <Yap className={`w-16 ${error ? "" : "is-talking"}`} />
          <h1 ref={heading} tabIndex={-1} className="mt-6 text-4xl outline-none">Preparing your quiz</h1>
          {error ? (
            <>
              <p role="alert" className="mt-4 rounded-card bg-error-bg p-4 text-error">{error}</p>
              <button className="btn btn-primary mt-4" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Try again</button>
            </>
          ) : <p role="status" className="mt-4 text-lg text-muted">Yap is writing your questions…</p>}
        </div>
      )}

      {question && (
        <div key={step} className="slide mt-6 text-center">
          <p className="text-muted">{title}</p>
          <h1 ref={heading} tabIndex={-1} className="pop-in mt-1 text-3xl outline-none">{question.ask}</h1>
          {question.text && <p lang={lang(question.text)} className="pop-in stage mx-auto mt-4 max-w-xl px-5 py-4 text-xl" style={{ "--i": 1 } as React.CSSProperties}>{question.text}{question.roman && question.kind === "pick" && <span className="block text-base">{question.roman}</span>}</p>}
          {question.kind === "pick" && question.listen && <Hear key={question.listen} line={question.listen} script={script} onSkip={reply ? undefined : skip} />}

          {question.kind === "pick" && (
            <ul className="mx-auto mt-6 grid max-w-xl gap-3">
              {question.options.map((option, i) => (
                <li key={i} className="pop-in" style={{ "--i": i + 2 } as React.CSSProperties}>
                  <button className="pick" disabled={reply !== null} onClick={() => answer(i === question.answer, i)}
                    data-state={!reply ? "" : i === question.answer ? "right" : i === reply.choice ? "wrong" : "rest"}>
                    <span lang={lang(option.text)}>{option.text}</span>
                    {option.roman && <span className="block text-base font-normal">{option.roman}</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {question.kind === "type" && <Typing hint={question.hint ?? `First letters: ${hint(question.answer)}`} done={reply !== null} onAnswer={(text) => answer(isRight(question, text))} />}
          {question.kind === "order" && <Building words={question.words} lang={lang(question.words.join(""))} done={reply !== null} onAnswer={(text) => answer(isRight(question, text))} />}

          <div role="status">
            {reply && (
              <div className="pop-in mt-5">
                <p className={`text-xl font-bold ${reply.right ? "text-success" : "text-error"}`}>{reply.right ? "Yes, that’s it!" : "Not this time."}</p>
                {!reply.right && question.kind === "type" && <p className="mt-1 text-lg">The answer is <b>{question.answer}</b>{question.text?.includes(GAP) ? <>: {question.text.split(GAP)[0]}<b>{question.answer}</b>{question.text.split(GAP)[1]}</> : "."}</p>}
                <p lang={lang(question.why)} className="mt-1 text-lg">{question.why}</p>
                {!reply.right && !!question.compare?.length && (
                  <div className="card mx-auto mt-4 max-w-xl p-4 text-left">
                    <h2 className="text-lg">When to use the other {question.compare.length > 1 ? "words" : "word"}</h2>
                    <ul className="mt-2 space-y-3">
                      {question.compare.map((rule) => (
                        <li key={rule.word}>
                          <p><b lang={lang(rule.word)}>{rule.word}</b>{rule.sound && ` (${rule.sound})`}: {rule.when}</p>
                          <p lang={lang(rule.used)} className="text-muted">{rule.before}<b>{rule.used}</b>{rule.after}</p>
                          {rule.roman && <p className="text-muted">{rule.roman.before}<b>{rule.roman.used}</b>{rule.roman.after}</p>}
                          {rule.en && <p className="text-muted">{rule.en}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {question.kind === "order" && question.roman && <p className="text-muted">{question.roman}</p>}
              </div>
            )}
          </div>
          {reply && <button autoFocus className="btn btn-primary mt-4" onClick={move}>{step + 1 < last ? "Next question" : "See your score"}</button>}
        </div>
      )}

      {questions && !question && (
        <section className="card pop-in relative mt-8 p-6 text-center sm:p-8">
          <Yap className="mx-auto w-14" />
          <h1 ref={heading} tabIndex={-1} className="mt-4 text-4xl outline-none">{missed.length === 0 ? "All correct!" : "Quiz finished"}</h1>
          <p className="mt-3 flex items-center justify-center gap-2 text-2xl font-bold"><Stars earned={1} of={1} className="size-9" />{right} of {last}</p>
          {missed.length > 0 && (
            <div className="mx-auto mt-6 max-w-xl text-left">
              <h2 className="text-xl">Worth another look</h2>
              <ul className="mt-2 divide-y divide-line">
                {missed.map((q, i) => (
                  <li key={i} className="py-3">
                    <p className="text-muted">{q.ask}{q.text && <span lang={lang(q.text)} className="block">{q.text}{q.kind === "pick" && q.roman && <span className="block text-sm">{q.roman}</span>}</span>}</p>
                    <p className="font-bold">{q.kind === "pick" ? q.options[q.answer].text : q.kind === "type" ? q.answer : q.words.join(" ")}</p>
                    {q.kind === "pick" && q.options[q.answer].roman && <p>{q.options[q.answer].roman}</p>}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button className="btn btn-secondary" onClick={onClose}>{back}</button>
            {missed.length > 0
              ? <button className="btn btn-primary" onClick={() => start(shuffle(missed))}>Practise what you missed</button>
              : <button className={`btn ${next ? "btn-secondary" : "btn-primary"}`} onClick={() => { start(null); setAttempt(attempt + 1); }}>New quiz</button>}
            {next && <button className={`btn ${missed.length ? "btn-secondary" : "btn-primary"}`} onClick={next.go}>{next.name}</button>}
          </div>
        </section>
      )}
    </div>
  );
}

function Hear({ line, script, onSkip }: { line: string; script: string[]; onSkip?: () => void }) {
  const { state, error, listen: play } = useListen(script);
  const listen = (slow: boolean) => play([script.indexOf(line)], slow);

  return (
    <>
      <div className="mt-4 flex items-center justify-center gap-4">
        <Yap className={`w-12 shrink-0 ${state === "on" ? "is-talking" : ""}`} />
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-primary" onClick={() => listen(false)}>{state === "wait" ? "Getting the voice…" : "Listen"}</button>
          <button className="btn btn-secondary" onClick={() => listen(true)}>Slowly</button>
        </div>
      </div>
      {error && (
        <div className="mt-3">
          <p role="alert" className="rounded-card bg-error-bg p-3 text-error">{error}</p>
          {onSkip && <button className="btn btn-secondary mt-2" onClick={onSkip}>Skip this one</button>}
        </div>
      )}
    </>
  );
}

function Typing({ hint, done, onAnswer }: { hint: string; done: boolean; onAnswer: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <form className="mx-auto mt-6 max-w-xl" onSubmit={(e) => { e.preventDefault(); if (text.trim()) onAnswer(text); }}>
      <div className="flex gap-2">
        <input className="field !min-h-14 text-lg" aria-label="Your answer" aria-describedby="quiz-hint" autoComplete="off" autoCapitalize="none" spellCheck={false}
          maxLength={100} readOnly={done} value={text} onChange={(e) => setText(e.target.value)} />
        {!done && <button className="btn btn-primary !min-h-14" disabled={!text.trim()}>Check</button>}
      </div>
      <p id="quiz-hint" className="mt-2 text-muted">{hint}</p>
    </form>
  );
}

function Building({ words, lang, done, onAnswer }: { words: string[]; lang: string; done: boolean; onAnswer: (text: string) => void }) {
  const [tiles] = useState(() => {
    const mixed = shuffle(words);
    return mixed.join(" ") === words.join(" ") ? [...words].reverse() : mixed; // never start with the answer
  });
  const [picked, setPicked] = useState<number[]>([]);
  return (
    <div className="mx-auto mt-6 max-w-xl">
      <div lang={lang} role="group" aria-label="Your sentence" className="flex min-h-18 flex-wrap items-center justify-center gap-2 rounded-card border-2 border-dashed border-line bg-surface p-3">
        {picked.length === 0 && <span lang="en" className="text-muted">Tap the words in order</span>}
        {picked.map((tile) => <button key={tile} className="btn btn-secondary !px-4" disabled={done} onClick={() => setPicked(picked.filter((x) => x !== tile))}>{tiles[tile]}</button>)}
      </div>
      <div lang={lang} role="group" aria-label="Words to use" className="mt-4 flex min-h-11 flex-wrap justify-center gap-2">
        {tiles.map((word, i) => !picked.includes(i) && <button key={i} className="btn btn-secondary !px-4" disabled={done} onClick={() => setPicked([...picked, i])}>{word}</button>)}
      </div>
      {!done && <button className="btn btn-primary mt-4" disabled={picked.length < tiles.length} onClick={() => onAnswer(picked.map((i) => tiles[i]).join(" "))}>Check</button>}
    </div>
  );
}
