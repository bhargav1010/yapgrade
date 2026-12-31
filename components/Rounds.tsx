"use client";

import { useState } from "react";
import DeliveryReport from "./DeliveryReport";
import { CorrectedText, HowBuilt } from "./FeedbackView";
import Plan from "./Plan";
import Recorder from "./Recorder";
import Screen from "./Screen";
import Thinking from "./Thinking";
import { countFixes, getFeedback } from "@/lib/coach";
import { measure, total, withoutHums, type Delivery } from "@/lib/delivery";
import type { Feedback } from "@/lib/schema";
import { saveTalk } from "@/lib/talks";
import { suggest, type TechniqueId } from "@/lib/techniques";
import { useLanguage } from "@/lib/useLanguage";

const ROUNDS = [
  { seconds: 120, name: "2 minutes", tip: "Say everything you want to say." },
  { seconds: 90, name: "90 seconds", tip: "The same talk in less time. Use the corrections, and keep the best parts." },
  { seconds: 60, name: "60 seconds", tip: "One more time. Only what matters." },
];
type Round = { text: string; delivery: Delivery; feedback: Feedback | null };

// The same talk three times, each time shorter. You get corrections after the first round, and see what changed at the end.
export default function Rounds({ question, freeTalk = false, plan, back, onClose, onOther }: { question: string; freeTalk?: boolean; plan?: TechniqueId | null; back?: string; onClose: () => void; onOther?: () => void }) {
  const { id: language, name } = useLanguage();
  const [technique, setTechnique] = useState<TechniqueId | null>(() => (plan !== undefined ? plan : suggest(question)));
  const [rounds, setRounds] = useState<Round[]>([]);
  const [speaking, setSpeaking] = useState(true); // false = looking at the round you finished
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const at = speaking ? rounds.length : rounds.length - 1;
  const last = rounds.at(-1);

  async function done(said: string, wav: Blob) {
    const text = withoutHums(said);
    const delivery = await measure(wav, said, language);
    const all = [...rounds, { text, delivery, feedback: null }];
    setRounds(all);
    setSpeaking(false);
    // The round in the middle needs no corrections, which saves requests.
    if (all.length === 2) return saveTalk(language, delivery, null);
    check(all);
  }

  async function check(all: Round[]) {
    const { text, delivery } = all.at(-1)!;
    setChecking(true);
    setError("");
    try {
      const feedback = await getFeedback({ question, level: "intermediate", freeTalk, language, technique, transcript: text }, delivery);
      setRounds(all.map((r, i) => (i === all.length - 1 ? { ...r, feedback } : r)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
    setChecking(false);
  }

  const finished = !speaking && rounds.length === ROUNDS.length;
  return (
    <Screen title={question} about={language === "en" ? undefined : `Answer in ${name}. Simple words are fine.`} back={back} onClose={onClose}>
      <ol className="mt-5 flex flex-wrap gap-2" aria-label="Rounds">
        {ROUNDS.map((r, i) => (
          <li key={r.name} aria-current={i === at ? "step" : undefined} className={`rounded-control border px-3 py-2 ${i === at ? "border-primary bg-tint font-bold text-primary-dark" : "border-line bg-surface text-muted"}`}>
            {i < rounds.length && <span aria-label="done">✓ </span>}Round {i + 1}: {r.name}
          </li>
        ))}
      </ol>

      {speaking ? (
        <div key={at} className="slide mt-6 text-center">
          <p className="text-lg">{ROUNDS[at].tip}</p>
          {!freeTalk && <Plan technique={technique} onChange={setTechnique} />}
          <Recorder language={language} seconds={ROUNDS[at].seconds} disabled={false} onStart={() => {}} onTranscript={done} />
          {rounds[0]?.feedback && (
            <details className="card mx-auto mt-6 max-w-2xl p-5 text-left">
              <summary className="cursor-pointer font-bold">See your corrected first round</summary>
              <p className="mt-3 text-lg leading-relaxed">{rounds[0].feedback.corrected}</p>
            </details>
          )}
        </div>
      ) : last && (
        <div className="mt-6">
          {finished && <Compare rounds={rounds} />}
          {last.feedback ? <div className={finished ? "mt-6" : ""}><CorrectedText original={last.text} feedback={last.feedback} /></div> : (
            <section className="card pop-in mt-6 p-5 sm:p-6">
              <h2 className="text-2xl">You said</h2>
              <p className="mt-2 text-lg leading-relaxed">{last.text}</p>
              {checking && <Thinking />}
              {error && <><p role="alert" className="mt-4 rounded-card bg-error-bg p-4 text-error">{error}</p><button className="btn btn-secondary mt-3" onClick={() => check(rounds)}>Try feedback again</button></>}
            </section>
          )}
          {last.feedback?.structure && <div className="mt-6"><HowBuilt structure={last.feedback.structure} language={language} /></div>}
          {!finished && <DeliveryReport delivery={last.delivery} language={language} corrected={last.feedback?.corrected} />}
          <div className="mt-6 flex flex-wrap gap-2">
            {finished ? (
              <>
                <button className="btn btn-secondary" disabled={checking} onClick={() => { setRounds([]); setSpeaking(true); setError(""); }}>Do all three again</button>
                {onOther && <button className="btn btn-primary" onClick={onOther}>Another question</button>}
              </>
            ) : <button className="btn btn-primary btn-big" disabled={checking} onClick={() => { setSpeaking(true); setError(""); window.scrollTo(0, 0); }}>Round {rounds.length + 1}: {ROUNDS[rounds.length].name}</button>}
          </div>
        </div>
      )}
    </Screen>
  );
}

function Compare({ rounds }: { rounds: Round[] }) {
  // For each 100 words, because the rounds are not equally long.
  const share = (n: number, words: number) => (words ? Math.round((n / words) * 100) : 0);
  const mistakes = rounds.map((r) => (r.feedback ? share(countFixes(r.text, r.feedback.corrected), r.delivery.words) : null));
  const rows: [string, (string | number)[]][] = [
    ["Words", rounds.map((r) => r.delivery.words)],
    ["Words a minute", rounds.map((r) => r.delivery.speed)],
    ["Long pauses", rounds.map((r) => r.delivery.pauses)],
    ["Voice movement", rounds.map((r) => r.delivery.voice?.movement ?? "–")],
    ["Filler words per 100", rounds.map((r) => share(total(r.delivery.fillers), r.delivery.words))],
    ["Corrections per 100 words", mistakes.map((m) => m ?? "–")],
  ];
  const [first, end] = [rounds[0].delivery, rounds[2].delivery];
  const wins = [
    end.speed > first.speed && `You spoke ${end.speed - first.speed} words a minute faster.`,
    share(end.pauses, end.words) < share(first.pauses, first.words) && "You paused less.",
    share(total(end.fillers), end.words) < share(total(first.fillers), first.words) && "You used fewer filler words.",
    mistakes[0] !== null && mistakes[2] !== null && mistakes[2] < mistakes[0] && "You needed fewer corrections.",
  ].filter(Boolean);
  return (
    <section className="card pop-in p-5 sm:p-6">
      <h2 className="text-2xl">What changed</h2>
      <p className="mt-2 text-lg">{wins.length ? wins.join(" ") : "You said it three times, and that is the practice that counts."}</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left">
          <thead><tr className="border-b border-line text-muted"><th className="py-2 pr-3 font-normal"><span className="sr-only">Measure</span></th>{rounds.map((_, i) => <th key={i} className="py-2 pr-3 font-normal">Round {i + 1}</th>)}</tr></thead>
          <tbody>{rows.map(([name, values]) => <tr key={name} className="border-b border-line last:border-0"><th className="py-3 pr-3 font-normal">{name}</th>{values.map((v, i) => <td key={i} className="py-3 pr-3 text-lg font-bold tabular-nums">{v}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
