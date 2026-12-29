import VoiceLine from "./VoiceLine";
import { FLAT, LIVELY, type Voice } from "@/lib/modulation";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// The ups and downs of your voice in one talk. We measure movement only: nobody can hear from this if you sounded sure or sad.
export default function VoiceReport({ voice }: { voice: Voice | null }) {
  if (!voice) return <><h3 className="text-xl">Your voice</h3><p className="mt-1 text-muted">The recording was not clear enough to follow the ups and downs. A quiet room and a closer microphone help.</p></>;
  const { movement, flat } = voice;
  const [name, tip] = movement < FLAT ? ["Quite flat", "Pick the most important word in each sentence and say it a little higher."]
    : movement < LIVELY ? ["Some ups and downs", "Good. Go a little higher on the words that matter, and lower at the end of a sentence."]
      : ["Lively", "Your voice moves well, and that is easy to listen to."];
  return (
    <>
      <h3 className="text-xl">Your voice: {name.toLowerCase()}</h3>
      <p className="mt-1">{movement} steps between your low and your high notes, like keys on a piano. {tip}</p>
      <div className="mt-3"><VoiceLine mine={voice} /></div>
      {flat && movement >= FLAT && <p className="mt-2">From {clock(flat.from)} to {clock(flat.to)} you stayed close to one note.</p>}
    </>
  );
}
