"use client";

import { useState } from "react";
import LineChart from "./LineChart";
import Screen from "./Screen";
import { EASY } from "@/lib/delivery";
import { clearTalks, useTalks, type Talk } from "@/lib/talks";
import { useLanguage } from "@/lib/useLanguage";

const SHOWN = 20; // talks in a chart
const share = (n: number, words: number) => Math.round((n / words) * 1000) / 10;
const date = (at: number) => new Date(at).toLocaleDateString("en", { day: "numeric", month: "short" });

// Speed, fillers and mistakes over time. Everything comes from lib/talks.ts, which lives in this browser.
export default function ProgressView({ onClose }: { onClose: () => void }) {
  const { id: language, name } = useLanguage();
  const [sure, setSure] = useState(false);
  const talks = useTalks().filter((t) => t.language === language);
  const recent = talks.slice(-SHOWN);
  const points = (of: (t: Talk) => number | null) => recent.flatMap((t) => { const value = of(t); return value === null ? [] : [{ label: date(t.at), value }]; });
  const minutes = talks.reduce((n, t) => n + t.seconds, 0) / 60;
  const tiles = [
    [talks.length, talks.length === 1 ? "talk" : "talks"],
    [minutes < 10 ? minutes.toFixed(1) : Math.round(minutes), "minutes spoken"],
    [new Set(talks.map((t) => new Date(t.at).toDateString())).size, "days of practice"],
  ];

  return (
    <Screen title="Your progress" about={`How your spoken ${name} changes over time.`} onClose={onClose}>
      {talks.length === 0 ? (
        <p className="stage mt-6 p-5 text-lg">Your first talk will show up here. Talk about any topic in Improve for at least a sentence or two.</p>
      ) : (
        <>
          <dl className="card mt-6 grid grid-cols-3 divide-x divide-line">
            {tiles.map(([value, label]) => <div key={label} className="flex flex-col-reverse justify-end px-3 py-4 text-center"><dt className="text-muted">{label}</dt><dd className="text-3xl font-bold">{value}</dd></div>)}
          </dl>
          <div className="mt-6 grid gap-4 sm:gap-6 lg:grid-cols-2">
            <LineChart title="Speed" unit="words a minute" about={language === "en" ? `${EASY[0]} to ${EASY[1]} is easy to follow.` : "Watch how it changes. There is no right number."} points={points((t) => t.speed)} band={language === "en" ? EASY : undefined} />
            <LineChart title="Corrections" unit="per 100 words" about="Lower is better." points={points((t) => (t.mistakes === null ? null : share(t.mistakes, t.words)))} />
            <LineChart title="Filler words" unit="per 100 words" about="Lower is better. “Um”, “like” and “you know”." points={points((t) => share(t.fillers, t.words))} />
            <LineChart title="Voice movement" unit="steps" about="From your low to your high notes, like keys on a piano. Under 4 sounds flat." points={points((t) => t.movement ?? null)} />
            <LineChart title="Long pauses" unit="per 100 words" about="Lower is better." points={points((t) => share(t.pauses, t.words))} />
          </div>
          <details className="card mt-6 p-5">
            <summary className="cursor-pointer font-bold">See the numbers</summary>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left tabular-nums">
                <thead><tr className="border-b border-line text-muted">{["Day", "Seconds", "Words", "Words a minute", "Corrections", "Fillers", "Long pauses", "Voice movement"].map((h) => <th key={h} className="py-2 pr-4 font-normal">{h}</th>)}</tr></thead>
                <tbody>{[...recent].reverse().map((t) => <tr key={t.at} className="border-b border-line last:border-0">{[date(t.at), t.seconds, t.words, t.speed, t.mistakes ?? "–", t.fillers, t.pauses, t.movement ?? "–"].map((v, i) => <td key={i} className="py-2 pr-4">{v}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </details>
          <p className="mt-6 text-muted">These numbers are kept in this browser only. Your recordings and your words are not saved.</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {sure && <span>Delete all {name} numbers? This cannot be undone.</span>}
            {sure && <button className="btn btn-secondary text-error" onClick={() => { clearTalks(language); setSure(false); }}>Yes, delete</button>}
            <button className="btn btn-secondary" onClick={() => setSure(!sure)}>{sure ? "Keep them" : "Delete these numbers"}</button>
          </div>
        </>
      )}
    </Screen>
  );
}
