import Confetti from "./Confetti";
import Fixed, { addedStyle, removedStyle } from "./Fixed";
import { diffWords } from "@/lib/diff";
import type { Feedback } from "@/lib/schema";

// Below the recorder: your whole answer with the fixes marked, then a richer version.
export function CorrectedText({ original, feedback }: { original: string; feedback: Feedback }) {
  const clean = diffWords(original, feedback.corrected).every((c) => "same" in c);

  return (
    <section className="card pop-in relative divide-y divide-line">
      {clean && <Confetti />}
      <div className="p-5 sm:p-6">
        <h2 className="text-2xl">Your answer, corrected</h2>
        <p className="mt-3 text-lg leading-loose">
          <Fixed original={original} corrected={feedback.corrected} />
        </p>
        {clean && <p className="mt-2 text-success">✓ Nothing to correct. Nicely said.</p>}
      </div>
      <div className="p-5 sm:p-6">
        <h2 className="text-2xl">Say it richer</h2>
        <p className="mt-3 text-xl leading-relaxed text-primary">{feedback.polished}</p>
        {feedback.meaning && <p className="mt-1 text-muted">{feedback.meaning}</p>}
      </div>
    </section>
  );
}

// Right-hand panel: quick view of mistakes and better words.
export function FeedbackPanel({ feedback }: { feedback: Feedback }) {
  return (
    <aside aria-label="Feedback" className="space-y-4">
      <section className="card pop-in p-5" style={{ "--i": 3 } as React.CSSProperties}>
        <h2 className="text-2xl">Mistakes</h2>
        {feedback.items.length === 0 && <p className="mt-2 text-success">✓ No mistakes to fix.</p>}
        <ul className="divide-y divide-line">
          {feedback.items.map((item, i) => (
            <li key={i} className="py-3 last:pb-0">
              <p className="text-sm text-muted">
                {item.type === "error" ? "Fix" : "Style tip"} · <span className="capitalize">{item.category}</span>
              </p>
              <p className="mt-1">
                <del className={removedStyle}>{item.original}</del>
                <span aria-label="becomes"> → </span>
                <ins className={addedStyle}>{item.improved}</ins>
              </p>
              <p className="mt-1">{item.explanation}</p>
              {item.example && <p className="mt-1 text-sm text-muted">Example: {item.example}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="card pop-in p-5" style={{ "--i": 5 } as React.CSSProperties}>
        <h2 className="text-2xl">Words you can use</h2>
        {feedback.words.length === 0 && <p className="mt-2 text-muted">No word swaps this time.</p>}
        <ul className="divide-y divide-line">
          {feedback.words.map((word, i) => (
            <li key={i} className="py-3 last:pb-0">
              <p className="text-sm text-muted">Instead of “{word.original}”</p>
              <p className="mt-2 flex flex-wrap gap-2">
                {word.alternatives.map((alt) => (
                  <span key={alt} className="rounded-control bg-success-bg px-3 py-1 font-bold text-success">{alt}</span>
                ))}
              </p>
              <p className="mt-2 text-sm text-muted">{word.example}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card pop-in p-5" style={{ "--i": 7 } as React.CSSProperties}>
          <h3 className="text-xl">One strength</h3>
          <p className="mt-1">{feedback.strength}</p>
          <h3 className="mt-4 text-xl">Next step</h3>
          <p className="mt-1">{feedback.nextStep}</p>
        </section>
    </aside>
  );
}
