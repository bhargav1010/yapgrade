"use client";

import { useState } from "react";
import Spoken from "./Spoken";
import type { LanguageId } from "@/lib/languages";
import { post } from "@/lib/post";
import { TONES, type Tones } from "@/lib/schema";
import { useListen } from "@/lib/useListen";

const FOR = { casual: "For a close friend", polite: "For someone older or new to you", professional: "For a client or your manager" };
const NAME = { casual: "Casual", polite: "Polite", professional: "Professional" };

// Your answer said in three tones. It asks the coach only when you press a tone, and once for all three.
export default function ToneSwitch({ text, language }: { text: string; language: LanguageId }) {
  const [tones, setTones] = useState<Tones | null>(null);
  const [tone, setTone] = useState<(typeof TONES)[number] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function pick(next: (typeof TONES)[number]) {
    setTone(next);
    if (tones || loading) return;
    setError("");
    setLoading(true);
    try {
      setTones((await post<{ tones: Tones }>("/api/tone", { text: text.slice(0, 5000), language })).tones);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      setTone(null);
    }
    setLoading(false);
  }

  return (
    <section className="card pop-in mt-6 p-5 sm:p-6">
      <h2 className="text-2xl">Change the tone</h2>
      <p className="mt-1 text-muted">Hear how you would say it to different people.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Tone">
        {TONES.map((t) => <button key={t} className={`btn ${tone === t ? "btn-primary" : "btn-secondary"}`} aria-pressed={tone === t} onClick={() => pick(t)}>{NAME[t]}</button>)}
      </div>
      <div aria-live="polite">
        {loading && <p className="mt-4 text-muted">Yap is finding the words…</p>}
        {error && <p role="alert" className="mt-4 rounded-card bg-error-bg p-4 text-error">{error}</p>}
        {tones && tone && <Say key={tone} about={FOR[tone]} language={language} {...tones[tone]} />}
      </div>
    </section>
  );
}

function Say({ about, text, meaning, language }: { about: string; text: string; meaning: string; language: LanguageId }) {
  const { state, word, error, listen } = useListen([text]);
  return (
    <div className="pop-in mt-4">
      <p className="text-sm text-muted">{about}</p>
      <p lang={language} className="mt-1 text-xl leading-relaxed"><Spoken text={text} at={word} /></p>
      {meaning && <p className="mt-1 text-muted">{meaning}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn btn-secondary" onClick={() => listen([0])}>{state === "wait" ? "Getting the voice…" : "Listen"}</button>
        <button className="btn btn-secondary" onClick={() => listen([0], true)}>Slowly</button>
      </div>
      {error && <p role="alert" className="mt-3 rounded-card bg-error-bg p-3 text-error">{error}</p>}
    </div>
  );
}
