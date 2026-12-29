"use client";

import { useState } from "react";
import Recorder from "./Recorder";
import Spoken from "./Spoken";
import VoiceLine from "./VoiceLine";
import type { LanguageId } from "@/lib/languages";
import { hearVoice, type Voice } from "@/lib/modulation";
import { useListen } from "@/lib/useListen";
import { samplesOf } from "@/lib/voice";

const LONGEST = 350; // letters: about 25 seconds, short enough to copy

// Whole sentences from the start of your answer. Square brackets would be read as directions for the voice.
function opening(text: string): { part: string; all: boolean } {
  const clean = text.replace(/[[\]]/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= LONGEST) return { part: clean, all: true };
  let part = "";
  for (const sentence of clean.split(/(?<=[.!?।])\s/)) {
    if (part && part.length + sentence.length > LONGEST) break;
    part = `${part} ${sentence}`.trim();
  }
  if (part.length > LONGEST * 1.5) part = part.slice(0, LONGEST).replace(/\s\S*$/, ""); // one endless sentence
  return { part, all: false };
}

// Your corrected answer, said by Yap with clear ups and downs. Then you say it, and see what changed.
// One voice request, when you press Listen. Your own recording stays in the browser.
export default function BetterVoice({ corrected, before, language }: { corrected: string; before: Voice | null; language: LanguageId }) {
  const { part, all } = opening(corrected);
  const script = [`[warm and lively, voice clearly up on the important words, down at the end of each sentence] ${part}`];
  const { state, word, error, listen, hush } = useListen(script);
  const [tried, setTried] = useState(false);
  const [yap, setYap] = useState<Voice | null>(null);
  const [mine, setMine] = useState<Voice | "unclear" | null>(null);

  function play(slow = false) {
    setTried(true);
    listen([0], slow);
    // The same recording, not a second request. Without it you can still listen and speak.
    if (!yap) samplesOf(script, 0, 0).then((s) => setYap(hearVoice(s)), () => {});
  }

  const more = mine && mine !== "unclear" && before ? Math.round((mine.movement - before.movement) * 10) / 10 : 0;
  return (
    <div className="mt-6 border-t border-line pt-5">
      <h3 className="text-xl">Now hear it said better</h3>
      <p className="mt-1 text-muted">{all ? "Your corrected answer" : "The first part of your corrected answer"}, with more ups and downs.</p>
      <p lang={language} className="mt-3 text-xl leading-relaxed"><Spoken text={part} at={word} /></p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={() => play()}>{state === "wait" ? "Getting the voice…" : "Listen"}</button>
        <button className="btn btn-secondary" onClick={() => play(true)}>Slowly</button>
      </div>
      {error && <p role="alert" className="mt-3 rounded-card bg-error-bg p-3 text-error">{error} You can still say it yourself.</p>}
      {yap && !mine && <div className="pop-in mt-4"><p className="mb-1">Yap’s voice: {yap.movement} steps</p><VoiceLine yap={yap} /></div>}

      {tried && (
        <div className="mt-6 text-center">
          {!mine && <Recorder brief language={language} seconds={60} prompt="Your turn. Say it like Yap" disabled={false} onStart={hush} onSound={async (wav) => setMine(hearVoice(new Int16Array(await wav.arrayBuffer(), 44)) ?? "unclear")} />}
          <div role="status">
            {mine === "unclear" && <p className="pop-in text-lg">I could not follow your voice. Speak a little louder, in a quiet place.</p>}
            {mine && mine !== "unclear" && (
              <div className="pop-in text-left">
                <p className="text-lg font-bold">{!before ? `Your voice moved ${mine.movement} steps.` : more >= 0.5 ? `✓ Your voice moves more now: ${before.movement} steps before, ${mine.movement} now.` : `${before.movement} steps before, ${mine.movement} now.`}</p>
                {yap && <p className="mb-3 mt-1">{mine.movement < yap.movement * 0.6 ? "Yap still goes higher and lower than you. Pick one word in each sentence and lift it." : "Do your high parts come at the same words as Yap’s?"}</p>}
                <VoiceLine mine={mine} yap={yap} />
              </div>
            )}
          </div>
          {mine && <button className="btn btn-secondary mt-4" onClick={() => setMine(null)}>Say it again</button>}
        </div>
      )}
    </div>
  );
}
