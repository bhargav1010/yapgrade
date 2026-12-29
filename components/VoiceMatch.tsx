"use client";

import { useEffect, useState } from "react";
import VoiceLine from "./VoiceLine";
import { hearVoice, type Voice } from "@/lib/modulation";
import { isReady, samplesOf } from "@/lib/voice";

const LEAST = 0.4; // seconds of clear voice: a single line is short

// Your voice beside Yap's, for the same words. first and last are lines of the recording "script".
export default function VoiceMatch({ wav, script, first, last = first }: { wav: Blob; script: string[]; first: number; last?: number }) {
  const [voices, setVoices] = useState<{ mine: Voice; yap: Voice } | null>(null);
  const key = script.join("\n");

  useEffect(() => {
    let here = true;
    (async () => {
      const lines = key.split("\n");
      if (!isReady(lines)) return; // never ask for a new recording just for this
      const mine = hearVoice(new Int16Array(await wav.arrayBuffer(), 44), LEAST);
      const yap = mine && hearVoice(await samplesOf(lines, first, last), LEAST);
      if (here && mine && yap) setVoices({ mine, yap });
    })().catch(() => {}); // an extra: without it, the rest of the answer is still there
    return () => { here = false; };
  }, [wav, key, first, last]);

  if (!voices) return null;
  const share = voices.mine.movement / (voices.yap.movement || 1);
  return (
    <section className="card pop-in mx-auto mt-4 max-w-xl p-5 text-left">
      <h2 className="text-xl">Your voice and Yap’s</h2>
      <p className="mb-3 mt-1">{share < 0.6 ? "Yours stays flatter. Listen again, and go higher where Yap does." : share > 1.7 ? "Yours moves more than Yap’s. Try it a little calmer." : "Yours moves about as much as Yap’s. Do the high parts come at the same words?"}</p>
      <VoiceLine {...voices} />
    </section>
  );
}
