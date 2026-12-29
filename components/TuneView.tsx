"use client";

import { useEffect, useRef, useState } from "react";
import Recorder from "./Recorder";
import Screen from "./Screen";
import VoiceLine from "./VoiceLine";
import Yap from "./Yap";
import type { LanguageId } from "@/lib/languages";
import { hearVoice, type Voice } from "@/lib/modulation";
import { checkTake } from "@/lib/tuneCheck";
import { scriptOf, type Take, type Tune } from "@/lib/tunes";
import { useListen } from "@/lib/useListen";
import { saveStars } from "@/lib/useStars";
import { isReady, samplesOf } from "@/lib/voice";

const LEAST = 0.3; // seconds of clear voice: the lines are short
const samplesIn = async (wav: Blob) => new Int16Array(await wav.arrayBuffer(), 44);
type Result = { mine: Voice; yap: Voice | null; ok: boolean; say: string } | "unclear";

// One voice exercise from Learn: the same words said in different ways. Your recording stays in the browser.
export default function TuneView({ tune, language, onClose, onNext }: { tune: Tune; language: LanguageId; onClose: () => void; onNext: () => void }) {
  const script = scriptOf(tune);
  const { state, error, listen, hush } = useListen(script);
  const [at, setAt] = useState(0);
  const [results, setResults] = useState<(Result | undefined)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const done = at >= tune.takes.length;
  const take = tune.takes[at];
  const result = results[at];
  const put = (r?: Result) => setResults((all) => { const next = [...all]; next[at] = r; return next; });

  useEffect(() => { if (at > 0) { window.scrollTo(0, 0); heading.current?.focus({ preventScroll: true }); } }, [at]);

  async function check(wav: Blob) {
    const samples = await samplesIn(wav);
    const mine = hearVoice(samples, LEAST);
    if (!mine) return put("unclear");
    // Yap's voice helps to compare, but the check also works without it.
    const yap = isReady(script) ? await samplesOf(script, at, at).then((s) => hearVoice(s, LEAST), () => null) : null;
    put({ mine, yap, ...checkTake(take, samples, mine, yap) });
  }

  function go(to: number) {
    hush();
    if (to === tune.takes.length) saveStars(`${language}:${tune.id}`, 1);
    setAt(to);
  }

  return (
    <Screen title={tune.title} about={tune.idea} back="All topics" onClose={onClose}>
      {!done && (
        <div key={at} className="slide mt-6 text-center">
          <p className="text-muted">{at + 1} of {tune.takes.length}</p>
          <h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl outline-none">{tune.takes.every((t) => t.goal === "peak") ? `Lift “${take.name}”` : take.name}</h2>
          <p className="mt-1 text-lg">{take.how}</p>
          <div className="pop-in mx-auto mt-5 flex max-w-2xl items-center gap-4">
            <Yap className={`w-12 shrink-0 ${state === "on" ? "is-talking" : ""}`} />
            <div className="line-bubble flex-1">
              <p lang={language} className="text-2xl font-bold sm:text-3xl"><Marked take={take} /></p>
              {take.roman && <p className="mt-1 text-lg text-muted">{take.roman}</p>}
              {take.en && <p className="mt-1 text-muted">{take.en}</p>}
              <button className="btn btn-primary mt-3" onClick={() => listen([at])}>{state === "wait" ? "Getting the voice…" : "Listen"}</button>
            </div>
          </div>
          {error && <p role="alert" className="mt-4 rounded-card bg-error-bg p-3 text-error">{error} You can still try it without Yap.</p>}

          {!result && <div className="mt-6"><Recorder brief language={language} seconds={20} prompt="Your turn. Tap and say it" disabled={false} onStart={hush} onSound={check} /></div>}
          <div role="status">
            {result === "unclear" && <p className="pop-in mt-6 text-lg">I could not follow your voice. Speak a little louder, in a quiet place.</p>}
            {result && result !== "unclear" && (
              <div className="pop-in mt-6">
                <p className={`text-xl font-bold ${result.ok ? "text-success" : ""}`}>{result.ok ? "✓ " : "Not yet. "}{result.say}</p>
                <div className="card mx-auto mt-4 max-w-xl p-5"><VoiceLine mine={result.mine} yap={result.yap} /></div>
              </div>
            )}
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {result && <button className="btn btn-secondary" onClick={() => put(undefined)}>Say it again</button>}
            <button className={`btn ${result ? "btn-primary" : "btn-secondary"}`} onClick={() => go(at + 1)}>{!result ? "Skip" : at + 1 < tune.takes.length ? "Next" : "See them together"}</button>
          </div>
        </div>
      )}

      {done && (
        <>
          <section className="card pop-in mt-6 p-5 sm:p-6">
            <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">Your voice, side by side</h2>
            <p className="mt-1 text-muted">Do the lines look different? Then people can hear the difference too.</p>
            <ul className="mt-4 space-y-5">
              {tune.takes.map((t, i) => {
                const r = results[i];
                return (
                  <li key={i}>
                    <p className="mb-1"><b>{t.name}</b>{r && r !== "unclear" && <span className="text-muted">, {r.mine.movement} steps{r.ok ? " ✓" : ""}</span>}</p>
                    {r && r !== "unclear" ? <VoiceLine mine={r.mine} /> : <p className="text-muted">Not recorded.</p>}
                  </li>
                );
              })}
            </ul>
          </section>
          <div className="mt-6 flex flex-wrap gap-2">
            <button className="btn btn-secondary" onClick={() => { setResults([]); setAt(0); }}>Do it again</button>
            <button className="btn btn-primary" onClick={onNext}>Next exercise</button>
          </div>
        </>
      )}
    </Screen>
  );
}

// The line, with the word to lift marked.
function Marked({ take: { text, strong } }: { take: Take }) {
  if (!strong) return text;
  return text.split(" ").map((word, i) => <span key={i}>{word.replace(/[.,!?]/g, "") === strong ? <mark className="marker text-ink">{word}</mark> : word} </span>);
}
