"use client";

import { useEffect, useRef, useState } from "react";
import Recorder from "./Recorder";
import Sounds from "./Sounds";
import Stars from "./Stars";
import VoiceMatch from "./VoiceMatch";
import Yap from "./Yap";
import type { Language } from "@/lib/languages";
import { scoreParagraph, type Score } from "@/lib/score";
import { checkSounds, type SoundCheck } from "@/lib/sounds";
import type { Story } from "@/lib/stories";
import { isReady, Player } from "@/lib/voice";

const PRAISE = ["That was quite different. Listen once more, then try again.", "Good start. Listen to the underlined parts, then try again.", "Nice! Most of it was clear.", "Great! Nearly every word."];

type Props = { story: Story; start: number; script: string[]; language: Language; onClose: () => void; onQuiz: () => void }; // script = every line in the recording. It starts with the story's sentences

// Listen to a whole paragraph, then say all of it. Yap checks which words it heard.
export default function ParagraphGame({ story, start, script, language, onClose, onQuiz }: Props) {
  const english = language.id === "en";
  const [at, setAt] = useState(start);
  const [now, setNow] = useState<number | "wait" | null>(null); // the line being read out
  const [hidden, setHidden] = useState(false);
  const [heard, setHeard] = useState("");
  const [result, setResult] = useState<Score | null>(null);
  const [recording, setRecording] = useState<Blob | null>(null);
  const [sounds, setSounds] = useState<SoundCheck | null>(null); // English only
  const [voiceError, setVoiceError] = useState("");
  const player = useRef(new Player());
  const latest = useRef(0); // which press of Listen we are on
  const title = useRef<HTMLHeadingElement>(null);

  const lines = story.paragraphs[at];
  const first = story.paragraphs.slice(0, at).reduce((n, p) => n + p.length, 0);
  const text = lines.map((l) => l.text).join(" ");
  const last = at + 1 === story.paragraphs.length;

  useEffect(() => {
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
    const p = player.current;
    return () => p.stop();
  }, [at]);

  const hush = () => { latest.current++; player.current.stop(); setNow(null); };

  async function listen(wanted: number[], slow = false) {
    const mine = ++latest.current;
    setVoiceError("");
    setNow(isReady(script) ? null : "wait");
    try {
      await player.current.play(script, wanted.map((i) => first + i), slow, (i) => setNow(i - first));
    } catch (e) {
      if (mine === latest.current) setVoiceError(e instanceof Error && !(e instanceof TypeError) ? e.message : "The voice could not be reached.");
    }
    if (mine === latest.current) setNow(null);
  }

  function clear() {
    setResult(null);
    setHeard("");
    setRecording(null);
    setSounds(null);
  }

  function check(said: string, wav: Blob) {
    const found = scoreParagraph(text, said, english);
    setHeard(said);
    setResult(found);
    // With no stars you said something else, so there is nothing to compare.
    setRecording(found.stars > 0 ? wav : null);
    setSounds(english && found.stars > 0 ? checkSounds(wav, text) : null);
  }

  const good = result?.words.filter((w) => w.ok).length ?? 0;
  const everyLine = lines.map((_, i) => i);
  return (
    <div className="mx-auto max-w-3xl">
      <button className="btn btn-secondary" onClick={onClose}><span aria-hidden="true">←</span> Back to the story</button>
      <p className="mt-6 text-muted">{story.title}, paragraph {at + 1} of {story.paragraphs.length}</p>
      <h1 ref={title} tabIndex={-1} className="mt-1 text-3xl outline-none sm:text-4xl">Listen, then say all of it</h1>

      <section key={at} className="card slide mt-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Yap className={`mr-1 w-11 shrink-0 ${typeof now === "number" ? "is-talking" : ""}`} />
          {now === null ? <button className="btn btn-primary" onClick={() => listen(everyLine)}>Listen</button> : <button className="btn btn-primary" onClick={hush}>{now === "wait" ? "Getting the voice…" : "Stop"}</button>}
          <button className="btn btn-secondary" onClick={() => listen(everyLine, true)}>Slowly</button>
          {!result && <button className="btn btn-secondary" aria-pressed={hidden} onClick={() => setHidden(!hidden)}>{hidden ? "Show the text" : "Hide the text"}</button>}
        </div>
        {voiceError && <p role="alert" className="mt-4 rounded-card bg-error-bg p-3 text-error">{voiceError}</p>}
        {result ? (
          <p lang={language.id} className="mt-4 text-xl leading-relaxed">{result.words.map((w, i) => <span key={i}><span className={w.ok ? "word-ok" : "word-miss"}>{w.text}</span> </span>)}</p>
        ) : hidden ? <p className="mt-4 text-lg text-muted">The text is hidden. Say what you remember.</p> : (
          <>
            {!english && <p className="mt-4 text-lg">{lines.map((l) => l.en).join(" ")}</p>}
            <p lang={language.id} className="mt-4 text-xl leading-relaxed">{lines.map((l, i) => <span key={i}><button className="sentence" data-on={now === i} onClick={() => listen([i])}>{l.text}</button> </span>)}</p>
            {!english && <p className="mt-3 text-lg text-muted">{lines.map((l) => l.roman).join(" ")}</p>}
          </>
        )}
      </section>

      {!result && <Recorder key={`say-${at}`} brief language={language.id} seconds={120} prompt="Tap and say the paragraph" disabled={false} onStart={hush} onTranscript={check} />}
      <div role="status" className="text-center">
        {result && (
          <div className="pop-in mt-6">
            <Stars earned={result.stars} className="size-12" />
            <p className="mt-2 text-xl font-bold">{good === result.words.length ? "Perfect! I heard all of it." : PRAISE[result.stars]}</p>
            <p className="mt-1 text-lg">I heard {good} of {result.words.length} words.{good < result.words.length && " The ones I missed are underlined."}</p>
          </div>
        )}
      </div>
      {result && (
        <>
          {good < result.words.length && <details className="card mx-auto mt-4 max-w-xl p-5"><summary className="cursor-pointer font-bold">What I heard</summary><p lang={language.id} className="mt-2 text-lg">{heard}</p></details>}
          {recording && <VoiceMatch wav={recording} script={script} first={first} last={first + lines.length - 1} />}
          {sounds && <Sounds job={sounds} brief />}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button className="btn btn-secondary" onClick={clear}>Say it again</button>
            {last ? <button className="btn btn-primary" onClick={onQuiz}>Take the quiz</button> : <button className="btn btn-primary" onClick={() => { hush(); clear(); setAt(at + 1); }}>Next paragraph</button>}
          </div>
        </>
      )}
    </div>
  );
}
