"use client";

import { useState } from "react";
import { addedStyle, removedStyle } from "./Fixed";
import Quiz from "./Quiz";
import Screen from "./Screen";
import { forget, saveMistakeQuiz, useMistakes } from "@/lib/mistakes";
import { day } from "@/lib/useDaily";
import { useLanguage } from "@/lib/useLanguage";

// Every mistake you made while speaking. The ones that are due come back as a short practice.
export default function MistakesView({ onClose }: { onClose: () => void }) {
  const { id: language, name } = useLanguage();
  const [practising, setPractising] = useState(false);
  const mine = useMistakes().filter((m) => m.language === language).sort((a, b) => b.times - a.times || a.step - b.step);
  const due = mine.filter((m) => m.due <= day());

  if (practising) {
    return <Quiz title="From your own mistakes" source={{ kind: "mistakes", pick: () => (due.length ? due : mine) }} language={language} back="My mistakes" onClose={() => setPractising(false)} onFinish={saveMistakeQuiz} />;
  }
  return (
    <Screen title="My mistakes" about={`What you got wrong when you spoke ${name}. Each one comes back after 1, 3, 7 and 14 days, until you know it.`} onClose={onClose}>
      {mine.length === 0 ? (
        <p className="stage mt-6 p-5 text-lg">Nothing here yet. Talk about any topic in Improve, and the mistakes you make are kept here to practise.</p>
      ) : (
        <>
          <section className="stage mt-6 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <p className="text-lg"><b>{due.length ? `${due.length} to practise today.` : "Done for today."}</b> {due.length ? "It takes a minute or two." : "Come back tomorrow, or practise them all now."}</p>
            <button className={`btn ${due.length ? "btn-primary" : "btn-secondary"}`} onClick={() => setPractising(true)}>{due.length ? "Start" : "Practise anyway"}</button>
          </section>
          <ul className="card mt-6 divide-y divide-line">
            {mine.map((m) => (
              <li key={m.id} className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
                <div className="min-w-0 flex-1 basis-60">
                  <p lang={language} className="text-lg"><del className={removedStyle}>{m.original}</del><span aria-label="becomes"> → </span><ins className={addedStyle}>{m.improved}</ins></p>
                  {m.why && <p className="mt-1">{m.why}</p>}
                  <p className="mt-1 text-sm text-muted">{m.times === 1 ? "Made once" : `Made ${m.times} times`}{m.step > 0 && `, remembered ${m.step === 1 ? "once" : `${m.step} times`}`}</p>
                </div>
                <button className="btn btn-secondary" aria-label={`Remove “${m.improved}”`} onClick={() => forget(m.id)}>I know this</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Screen>
  );
}
