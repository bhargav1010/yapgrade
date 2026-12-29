import GroupHeading from "./GroupHeading";
import Stars from "./Stars";
import { GRAMMAR_DAILY, GRAMMAR_GROUPS, grammarFor } from "@/lib/grammar";
import type { LanguageId } from "@/lib/languages";
import { useDaily } from "@/lib/useDaily";
import { useStars } from "@/lib/useStars";

// The Grammar section of the home screen. The daily quiz appears once you have completed a lesson.
export default function GrammarList({ language, term, onOpen }: { language: LanguageId; term: string; onOpen: (id: string) => void }) {
  const stars = useStars();
  const { done, streak } = useDaily(language);
  const learned = grammarFor(language).filter((l) => stars[l.id] !== undefined).length;
  const groups = GRAMMAR_GROUPS[language].map((g) => ({ ...g, lessons: g.lessons.filter((l) => `${l.title} ${l.sound ?? ""} ${l.idea} ${g.name} ${l.rules.map((r) => r.word).join(" ")}`.toLowerCase().includes(term)) })).filter((g) => g.lessons.length > 0);
  return (
    <>
      {!term && learned > 0 && (
        <div className="card mt-3 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <p className="text-lg">
            <b>{done ? "Done for today!" : "Today’s quiz"}</b>{" "}
            {done ? "Come back tomorrow for new questions." : "Ten questions from the lessons you completed."}
            {streak > 0 && <span className="block text-base text-muted">{streak} {streak === 1 ? "day" : "days"} in a row</span>}
          </p>
          <button className={`btn ${done ? "btn-secondary" : "btn-primary"}`} onClick={() => onOpen(GRAMMAR_DAILY)}>{done ? "Practise more" : "Start"}</button>
        </div>
      )}
      {groups.map(({ name, lessons }, g) => (
        <section key={name} aria-label={name} data-hue={g % 5}>
          <GroupHeading name={name} count={lessons.length} unit="lesson" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson, i) => (
              <li key={lesson.id} className={g === 0 ? "pop-in" : undefined} style={{ "--i": i } as React.CSSProperties}>
                <button id={`card-${lesson.id}`} className="topic-row" onClick={() => onOpen(lesson.id)}>
                  <span className="glyph w-10 sm:w-12" aria-hidden="true"><span className="glyph-char">{lesson.icon}</span></span>
                  <span className="min-w-0 flex-1 break-words">
                    <span lang={language}>{lesson.title}</span>
                    {lesson.sound && <span className="block font-normal">{lesson.sound}</span>}
                    <span className="block text-sm font-normal text-muted">{lesson.idea}</span>
                  </span>
                  {stars[lesson.id] !== undefined && <span className="shrink-0"><Stars earned={1} of={1} className="size-5" /><span className="sr-only">Completed</span></span>}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {groups.length === 0 && <p className="py-6 text-lg text-muted">No lesson matches “{term}”.</p>}
    </>
  );
}
