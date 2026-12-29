import GroupHeading from "./GroupHeading";
import Stars from "./Stars";
import { IDIOM_GROUPS } from "@/lib/idioms";
import { useStars } from "@/lib/useStars";

// The Idioms section of the home screen. A star marks the ones you have completed.
export default function IdiomList({ term, onOpen }: { term: string; onOpen: (id: string) => void }) {
  const stars = useStars();
  const groups = IDIOM_GROUPS.map((g) => ({ ...g, idioms: g.idioms.filter((i) => `${i.text} ${i.meaning} ${g.name}`.toLowerCase().includes(term)) })).filter((g) => g.idioms.length > 0);
  return (
    <>
      {groups.map(({ name, idioms }, g) => (
        <section key={name} aria-label={name} data-hue={g % 5}>
          <GroupHeading name={name} count={idioms.length} unit="idiom" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {idioms.map((idiom, i) => (
              <li key={idiom.id} className={g === 0 ? "pop-in" : undefined} style={{ "--i": i } as React.CSSProperties}>
                <button id={`card-${idiom.id}`} className="topic-row" onClick={() => onOpen(idiom.id)}>
                  <span className="glyph w-10 sm:w-12" aria-hidden="true"><span className="glyph-char">{idiom.icon}</span></span>
                  <span className="min-w-0 flex-1 break-words">
                    <span className="block first-letter:uppercase">{idiom.text}</span>
                    <span className="block text-sm font-normal text-muted first-letter:uppercase">{idiom.meaning}</span>
                  </span>
                  {stars[idiom.id] !== undefined && <span className="shrink-0"><Stars earned={1} of={1} className="size-5" /><span className="sr-only">Completed</span></span>}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {groups.length === 0 && <p className="py-6 text-lg text-muted">No idiom matches “{term}”.</p>}
    </>
  );
}
