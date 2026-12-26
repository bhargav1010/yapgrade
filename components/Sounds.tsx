"use client";

import { useEffect, useRef, useState } from "react";
import type { Sound } from "@/lib/schema";
import type { SoundCheck } from "@/lib/sounds";
import { isReady, Player } from "@/lib/voice";

// How your words sounded. "job" is the check that is already running (see lib/sounds.ts).
export default function Sounds({ job, brief }: { job: SoundCheck; brief?: boolean }) {
  const [words, setWords] = useState<Sound[] | null>(null); // null = still checking
  const [problem, setProblem] = useState(""); // why it could not be checked
  const [loading, setLoading] = useState(""); // the word whose voice is being made
  const [voiceError, setVoiceError] = useState("");
  const player = useRef(new Player());

  const show = (found: Sound[] | string) => (typeof found === "string" ? setProblem(found) : setWords(found));

  async function again() {
    setProblem("");
    show(await job.again());
  }

  useEffect(() => {
    const p = player.current;
    let here = true;
    job.first.then((found) => { if (here) show(found); });
    return () => { here = false; p.stop(); };
  }, [job]);

  async function listen(index: number, slow = false) {
    if (!words) return;
    const script = words.map((w) => w.word); // one recording for all of them
    setVoiceError("");
    setLoading(isReady(script) ? "" : words[index].word);
    try {
      await player.current.play(script, [index], slow, () => setLoading(""));
    } catch (e) {
      setVoiceError(e instanceof Error && !(e instanceof TypeError) ? e.message : "The voice could not be reached.");
    }
    setLoading("");
  }

  const checking = !words && !problem;
  const some = words !== null && words.length > 0;
  if (brief && checking) return <p role="status" className="mt-2 text-muted">Checking your pronunciation…</p>;
  if (brief && words && !some) return null;

  return (
    <section className={`card pop-in p-5 text-left sm:p-6 ${brief ? "mx-auto mt-4 max-w-md" : "mt-6"}`}>
      <h2 className="text-2xl">Pronunciation</h2>
      <div role="status">
        {checking && <p className="mt-2 text-muted">Listening to how you said it…</p>}
        {problem && <p className="mt-2 text-muted">I could not check it this time. {problem}</p>}
        {words && !some && <p className="mt-2 text-success">✓ I did not hear any words to fix.</p>}
      </div>
      {problem && <button className="btn btn-secondary mt-3" onClick={again}>Check again</button>}
      {some && (
        <ul className="divide-y divide-line">
          {words.map((w, i) => (
            <li key={w.word} className="flex flex-wrap items-center justify-between gap-3 py-4 last:pb-0">
              <div className="min-w-0 flex-1 basis-60">
                <p className="text-xl font-bold">{w.word}</p>
                <p className="mt-1">
                  <span className="text-muted">You said</span> <span className="font-bold text-error">{w.said}</span>
                  <span className="text-muted">. Say</span> <span className="font-bold text-success">{w.right}</span>
                </p>
                <p className="mt-1 text-muted">{w.tip}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-secondary" aria-label={`Listen to ${w.word}`} onClick={() => listen(i)}>{loading === w.word ? "Getting the voice…" : "Listen"}</button>
                <button className="btn btn-secondary" aria-label={`Listen to ${w.word} slowly`} onClick={() => listen(i, true)}>Slowly</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {voiceError && <p role="alert" className="mt-3 rounded-card bg-error-bg p-3 text-error">{voiceError}</p>}
    </section>
  );
}
