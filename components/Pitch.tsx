const RESULTS = ["more natural", "more confident", "more fluent", "much clearer"];
const STEPS = ["listen to it", "say it back", "feel confident", "surprise a friend"];

// One line under the home heading that says what the app is for. The last words keep rolling over.
export default function Pitch({ learning = false }: { learning?: boolean }) {
  return (
    <p className="pop-in mt-3 text-lg text-muted" style={{ "--i": 4 } as React.CSSProperties}>
      {learning ? "Read a short story, then" : "Talk for two minutes. Yapgrade helps you sound"}{" "}
      {/* Screen readers get one plain sentence instead of the moving words. */}
      <span className="sr-only">{learning ? "listen to it, say it back and feel confident." : "more natural, confident and fluent."}</span>
      <span className="pitch-words" aria-hidden="true">
        {(learning ? STEPS : RESULTS).map((words, i) => <span key={words} style={{ "--i": i } as React.CSSProperties}>{words}</span>)}
      </span>
    </p>
  );
}
