"use client";

import { useEffect, useRef, useState } from "react";
import DeliveryReport from "./DeliveryReport";
import Fixed from "./Fixed";
import Recorder from "./Recorder";
import Screen from "./Screen";
import Spoken from "./Spoken";
import Yap from "./Yap";
import { countFixes } from "@/lib/coach";
import { measure, together, withoutHums, type Delivery } from "@/lib/delivery";
import type { LanguageId } from "@/lib/languages";
import { saveMistakes } from "@/lib/mistakes";
import { post } from "@/lib/post";
import { ANSWERS, FEWEST, SCENES, type Scene } from "@/lib/scenes";
import type { RoleReply, RoleReview, Turn } from "@/lib/schema";
import { saveTalk } from "@/lib/talks";
import { useLanguage } from "@/lib/useLanguage";
import { useListen } from "@/lib/useListen";

export function RoleList({ onOpen, onClose }: { onOpen: (id: string) => void; onClose: () => void }) {
  return (
    <Screen title="Role play" about="Pick a situation. Yap plays the other person, asks questions, and tells you how it went." onClose={onClose}>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {SCENES.map((s, i) => (
          <li key={s.id} data-hue={i % 5} className="pop-in" style={{ "--i": i } as React.CSSProperties}>
            <button className="topic-row" onClick={() => onOpen(`role-${s.id}`)}>
              <span className="glyph w-12" aria-hidden="true"><span className="glyph-char">{s.icon}</span></span>
              <span className="min-w-0"><span className="block text-lg">{s.title}</span><span className="block font-normal text-muted">{s.about}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </Screen>
  );
}

type Said = Turn & { meaning?: string };

export default function RolePlay({ scene, onClose }: { scene: Scene; onClose: () => void }) {
  const { id: language, name } = useLanguage();
  const opening: Said[] = [{ who: "yap", text: scene.start[language], meaning: language === "en" ? "" : scene.meaning }];
  const [turns, setTurns] = useState(opening);
  const [parts, setParts] = useState<Delivery[]>([]);
  const [busy, setBusy] = useState<"" | "reply" | "review">("");
  const [failed, setFailed] = useState<{ want: "reply" | "review"; message: string } | null>(null);
  const [over, setOver] = useState(false);
  const [review, setReview] = useState<RoleReview | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const mine = turns.filter((t) => t.who === "me");

  // Keeps the newest line and the button in view.
  useEffect(() => { if (turns.length > 1 && !review) end.current?.scrollIntoView({ block: "end" }); }, [turns, busy, review]);

  const send = <T,>(want: "reply" | "review", all: Said[]) => post<T>("/api/role", { scene: scene.id, language, want, turns: all.map(({ who, text }) => ({ who, text })) });

  async function answer(all: Said[]) {
    setBusy("reply");
    setFailed(null);
    try {
      const { reply, meaning, over } = await send<RoleReply>("reply", all);
      setTurns([...all, { who: "yap", text: reply, meaning }]);
      setOver(over);
    } catch (e) {
      setFailed({ want: "reply", message: e instanceof Error ? e.message : "" });
    }
    setBusy("");
  }

  async function heard(said: string, wav: Blob) {
    const all: Said[] = [...turns, { who: "me", text: withoutHums(said).slice(0, 2000) }];
    setTurns(all);
    const how = await measure(wav, said, language).catch(() => null);
    if (how) setParts((p) => [...p, how]);
    answer(all);
  }

  async function finish() {
    setBusy("review");
    setFailed(null);
    try {
      const result = await send<RoleReview>("review", turns);
      saveMistakes(language, result.fixes, result.corrected);
      if (parts.length) saveTalk(language, together(parts), countFixes(mine.map((t) => t.text).join(" "), result.corrected));
      setReview(result);
      window.scrollTo(0, 0);
    } catch (e) {
      setFailed({ want: "review", message: e instanceof Error ? e.message : "" });
    }
    setBusy("");
  }

  function restart() {
    setTurns(opening);
    setParts([]);
    setOver(false);
    setReview(null);
  }

  if (review) {
    return (
      <Screen key="review" title={review.reached ? "You did it" : "Good try"} about={review.summary} back="All role plays" onClose={onClose}>
        <div className="mt-6 space-y-6">
          <section className="card pop-in grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <div><h2 className="text-xl">One strength</h2><p className="mt-1">{review.strength}</p></div>
            <div><h2 className="text-xl">Next time</h2><p className="mt-1">{review.nextStep}</p></div>
          </section>
          {review.better.length > 0 && (
            <section className="card pop-in p-5 sm:p-6">
              <h2 className="text-2xl">Lines that could work better</h2>
              <ul className="divide-y divide-line">
                {review.better.map((b) => (
                  <li key={b.said} className="py-4 last:pb-0">
                    <p className="text-muted">You said “<span lang={language}>{b.said}</span>”</p>
                    <p lang={language} className="mt-1 text-lg font-bold">{b.better}</p>
                    <p className="mt-1">{b.why}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="card pop-in p-5 sm:p-6">
            <h2 className="text-2xl">Your lines, corrected</h2>
            <p lang={language} className="mt-3 text-lg leading-loose"><Fixed original={mine.map((t) => t.text).join(" ")} corrected={review.corrected} /></p>
            {review.fixes.length === 0 && <p className="mt-2 text-success">✓ Nothing to correct. Nicely said.</p>}
          </section>
        </div>
        {parts.length > 0 && <DeliveryReport delivery={together(parts)} language={language} together />}
        <div className="mt-6 flex flex-wrap gap-2">
          <button className="btn btn-secondary" onClick={onClose}>All role plays</button>
          <button className="btn btn-primary" onClick={restart}>Play it again</button>
        </div>
      </Screen>
    );
  }

  return (
    <Screen key="scene" title={scene.title} about={`${scene.about}${language === "en" ? "" : ` Speak ${name}.`}`} back="All role plays" onClose={onClose}>
      <ol className="mt-6 space-y-4" aria-label="Conversation">
        {turns.map((t, i) => <li key={i} className="pop-in">{t.who === "me" ? <p lang={language} className="say say-me text-lg">{t.text}</p> : <Line {...t} language={language} />}</li>)}
        {busy === "reply" && (
          <li className="pop-in flex items-end gap-2">
            <Yap className="w-9 shrink-0" />
            <p role="status" className="say say-yap flex min-h-12 items-center gap-1.5"><span className="sr-only">Yap is thinking of an answer</span>{[0, 1, 2].map((i) => <i key={i} className="typing size-2 rounded-full bg-muted" style={{ "--i": i } as React.CSSProperties} />)}</p>
          </li>
        )}
      </ol>
      <div className="mt-6 text-center">
        {busy === "review" && (
          <div role="status" className="flex items-center justify-center gap-3 py-6 text-lg">
            <Yap className="is-talking w-10" />Looking back at your conversation…
          </div>
        )}
        {failed && (
          <div>
            <p role="alert" className="rounded-card bg-error-bg p-4 text-error">{failed.message || "Something went wrong. Please try again."}</p>
            <button className="btn btn-primary mt-3" onClick={() => (failed.want === "reply" ? answer(turns) : finish())}>Try again</button>
          </div>
        )}
        {!busy && !failed && !over && <Recorder brief language={language} seconds={60} prompt="Your turn. Tap and answer" disabled={false} onStart={() => {}} onTranscript={heard} />}
        {!busy && !failed && over && <p className="mb-4 text-lg">That is the end of the scene.</p>}
        {!busy && !failed && mine.length >= FEWEST && <button className={`btn ${over ? "btn-primary btn-big" : "btn-secondary"} mt-2`} onClick={finish}>{over ? "See how it went" : "End it and see how it went"}</button>}
        {!busy && !failed && !over && <p className="mt-3 text-sm text-muted">Answer {mine.length + 1} of {ANSWERS}</p>}
      </div>
      <div ref={end} />
    </Screen>
  );
}

function Line({ text, meaning, language }: Said & { language: LanguageId }) {
  const { state, word, error, listen } = useListen([text]);
  return (
    <div>
      <div className="flex items-end gap-2">
        <Yap className={`w-9 shrink-0 ${state === "on" ? "is-talking" : ""}`} />
        <div className="say say-yap">
          <p lang={language} className="text-lg"><Spoken text={text} at={word} /></p>
          {meaning && <p className="mt-1 text-muted">{meaning}</p>}
        </div>
        <button className="btn btn-secondary shrink-0" aria-label="Listen to this line" onClick={() => listen([0])}>{state === "wait" ? "Wait…" : "Listen"}</button>
      </div>
      {error && <p role="alert" className="mt-2 rounded-card bg-error-bg p-3 text-error">{error}</p>}
    </div>
  );
}
