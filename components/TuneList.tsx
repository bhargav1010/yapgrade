import GroupHeading from "./GroupHeading";
import Stars from "./Stars";
import type { LanguageId } from "@/lib/languages";
import type { Tune } from "@/lib/tunes";
import { useStars } from "@/lib/useStars";

// The voice exercises in Learn. A star marks the ones you have completed.
export default function TuneList({ tunes, language, onOpen }: { tunes: Tune[]; language: LanguageId; onOpen: (id: string) => void }) {
  const stars = useStars();
  return (
    <section aria-label="Say it with feeling" data-hue={1}>
      <GroupHeading name="Say it with feeling" count={tunes.length} unit="exercise" />
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {tunes.map((tune, i) => (
          <li key={tune.id} className="pop-in" style={{ "--i": i } as React.CSSProperties}>
            <button id={`card-${tune.id}`} className="topic-row" onClick={() => onOpen(tune.id)}>
              <span className="glyph w-10 sm:w-12" aria-hidden="true"><span className="glyph-char">{tune.icon}</span></span>
              <span className="min-w-0 flex-1 break-words">
                {tune.title}
                <span className="hidden text-sm font-normal text-muted sm:block">{tune.idea}</span>
              </span>
              {stars[`${language}:${tune.id}`] !== undefined && <span className="shrink-0"><Stars earned={1} of={1} className="size-5" /><span className="sr-only">Completed</span></span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
