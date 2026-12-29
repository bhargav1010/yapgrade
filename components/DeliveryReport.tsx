import BetterVoice from "./BetterVoice";
import VoiceReport from "./VoiceReport";
import { EASY, total, type Count, type Delivery } from "@/lib/delivery";
import type { LanguageId } from "@/lib/languages";

const list = (counts: Count[]) => counts.map((c) => `“${c.word}” ${c.count}`).join(", ");
const times = (n: number) => (n === 1 ? "once" : `${n} times`);

// How you spoke: speed, pauses, fillers, repeated words and the ups and downs of your voice. together = several answers in one report, so there is no single voice line.
// Worked out in the browser (lib/delivery.ts). corrected = your answer without the mistakes, to hear and say again.
export default function DeliveryReport({ delivery: d, language, together, corrected }: { delivery: Delivery; language: LanguageId; together?: boolean; corrected?: string }) {
  const short = d.words < 8;
  const fillers = total(d.fillers);
  const tiles = [
    {
      // Words are longer in Hindi and Telugu, so only English has a range to compare with.
      name: "Speed", value: short ? "–" : d.speed, unit: short ? "" : "words a minute",
      note: short ? "Say a little more to see your speed." : language !== "en" ? "Compare it with your next talk." : d.speed < EASY[0] ? "On the slow side. Try longer phrases in one breath." : d.speed > EASY[1] ? "Quite fast. Slow down for the important words." : "Easy to follow.",
    },
    { name: "Long pauses", value: d.pauses, unit: "", note: d.pauses ? `The longest was ${d.longest.toFixed(1)} seconds.` : "You kept going." },
    { name: "Filler words", value: fillers, unit: "", note: fillers ? `${list(d.fillers)}. A short silence sounds better.` : "None that I heard." },
    ...(language === "en" ? [{ name: "Repeated words", value: d.repeats.length, unit: "", note: d.repeats.length ? `You said ${d.repeats.map((r) => `“${r.word}” ${times(r.count)}`).join(", ")}.` : "A good mix of words." }] : []),
  ];
  return (
    <section className="card pop-in mt-6 p-5 sm:p-6">
      <h2 className="text-2xl">How you spoke</h2>
      <dl className={`mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2 ${tiles.length > 3 ? "" : "lg:grid-cols-3"}`}>
        {tiles.map((t) => (
          <div key={t.name}>
            <dt className="text-muted">{t.name}</dt>
            <dd>
              <span className="text-3xl font-bold">{t.value}</span>{t.unit && <span className="ml-2 text-muted">{t.unit}</span>}
              <span className="mt-1 block">{t.note}</span>
            </dd>
          </div>
        ))}
      </dl>
      {!short && !together && <div className="mt-6 border-t border-line pt-5"><VoiceReport voice={d.voice} />{corrected && <BetterVoice key={corrected} corrected={corrected} before={d.voice} language={language} />}</div>}
    </section>
  );
}
