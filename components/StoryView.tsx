"use client";

import { useEffect, useRef, useState } from "react";
import LessonGame from "./LessonGame";
import ParagraphGame from "./ParagraphGame";
import Quiz from "./Quiz";
import Yap from "./Yap";
import type { Language } from "@/lib/languages";
import type { Lesson } from "@/lib/lessons";
import { savedStory, saveStory, storyLesson, type Story } from "@/lib/stories";
import { isReady, loadVoice, Player } from "@/lib/voice";

type Props = {
  id: string; // a topic, "play-…" for one of our situations, or "news-…" / "fact-…"
  title: string;
  icon: string;
  language: Language;
  about?: string; // what happens in it, for a story you picked in the chat
  back?: string; // where the button at the top goes
  phrases?: Lesson; // our own lines for this situation, which work without the internet
  onClose: () => void;
  onNext?: () => void;
};

// The Learn section: read a short story (with its English, for another language), hear it, then say it.
export default function StoryView({ id, title, icon, language, about, back = "All topics", phrases, onClose, onNext }: Props) {
  const learning = language.id;
  const english = learning === "en"; // nothing to translate, and no need to spell out the sound
  const [story, setStory] = useState<Story | null>(() => savedStory(learning, id));
  const [not, setNot] = useState<string>(); // the story you have just read, when you ask for another
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [game, setGame] = useState<Lesson | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [aloud, setAloud] = useState<number | null>(null); // the paragraph you are saying yourself
  const [now, setNow] = useState(""); // the sentence being read out: "paragraph-sentence"
  const [voiceError, setVoiceError] = useState("");
  const player = useRef(new Player());
  const latest = useRef(0); // which press of a Listen button we are on
  const heading = useRef<HTMLHeadingElement>(null);
  const missing = story === null;

  useEffect(() => {
    if (!missing) return;
    const stop = new AbortController();
    (async () => {
      // Wait a moment, so leaving straight away does not start any work.
      await new Promise((r) => setTimeout(r, 60));
      if (stop.signal.aborted) return;
      try {
        const res = await fetch("/api/story", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(about ? { language: learning, id: "tale", not, about: `${title}. ${about}` } : { language: learning, id, not }),
          signal: stop.signal,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        saveStory(learning, id, data.story);
        setStory(data.story);
      } catch (e) {
        if (stop.signal.aborted) return;
        setError(e instanceof Error && !(e instanceof TypeError) ? e.message : "Could not reach the app. Is npm run dev running?");
      }
    })();
    return () => stop.abort();
  }, [missing, learning, id, title, about, not, attempt]);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [missing, game, quiz, aloud]);
  useEffect(() => { const p = player.current; return () => p.stop(); }, []);

  // One recording for the whole story: its sentences, then its words.
  const all = (story?.paragraphs ?? []).flatMap((lines, p) => lines.map((line, s) => ({ key: `${p}-${s}`, line })));
  const spoken = [...all, ...(story?.words ?? []).map((line, i) => ({ key: `word-${i}`, line }))];
  const script = spoken.map((x) => x.line.text);

  // Making the recording takes a few seconds, so start while you read.
  const early = story && script.join("\n");
  useEffect(() => { if (early) loadVoice(early.split("\n")).catch(() => {}); }, [early]); // a problem is shown when you press Listen

  function hush() {
    player.current.stop();
    setNow("");
  }

  async function play(keys: string[], slow = false) {
    const mine = ++latest.current;
    setVoiceError("");
    setNow(isReady(script) ? "start" : "wait");
    try {
      await player.current.play(script, keys.map((key) => spoken.findIndex((x) => x.key === key)), slow, (i) => setNow(spoken[i].key));
    } catch (e) {
      if (mine === latest.current) setVoiceError(e instanceof Error && !(e instanceof TypeError) ? e.message : "The voice could not be reached. Is npm run dev running?");
    }
    if (mine === latest.current) setNow("");
  }

  if (quiz && story) {
    return <Quiz title={story.title} source={{ kind: "story", story, language: learning }} script={script} language={learning} back="Back to the story" onClose={() => setQuiz(false)} />;
  }
  if (aloud !== null && story) return <ParagraphGame story={story} start={aloud} script={script} language={language} onClose={() => setAloud(null)} onQuiz={() => { setAloud(null); setQuiz(true); }} />;
  if (game) return <LessonGame onQuiz={story ? () => { setGame(null); setQuiz(true); } : undefined} lesson={game} script={story ? script : undefined} language={language} back={story ? "Back to the story" : undefined} onClose={story ? () => setGame(null) : onClose} onNext={onNext} />;

  const top = <button className="btn btn-secondary" onClick={onClose}><span aria-hidden="true">←</span> {back}</button>;

  if (!story) {
    return (
      <div className="mx-auto max-w-3xl">
        {top}
        <div className="mt-10 flex flex-col items-center text-center">
          <Yap className={`w-16 ${error ? "" : "is-talking"}`} />
          <h1 ref={heading} tabIndex={-1} className="mt-6 text-4xl outline-none">{title}</h1>
          {error ? (
            <>
              <p role="alert" className="mt-4 rounded-card bg-error-bg p-4 text-error">{error}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {phrases && <button className="btn btn-secondary" onClick={() => setGame(phrases)}>Practise {phrases.lines.length} quick lines</button>}
                <button className="btn btn-primary" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Try again</button>
              </div>
            </>
          ) : <p role="status" className="mt-4 text-lg text-muted">Yap is writing your {language.name} story…</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {top}
      <header className="pop-in stage mt-4 flex items-center gap-4 p-5 sm:p-6">
        <span className="glyph w-12 shrink-0 sm:w-14" aria-hidden="true"><span className="glyph-char">{icon}</span></span>
        <div className="min-w-0">
          <p>{title}</p>
          <h1 ref={heading} tabIndex={-1} className="text-3xl outline-none sm:text-4xl">{story.title}</h1>
        </div>
      </header>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {now ? <button className="btn btn-primary" onClick={hush}>Stop</button> : <button className="btn btn-primary" onClick={() => play(all.map((x) => x.key))}>Listen to the story</button>}
        <p role="status" className="text-muted">{now === "wait" ? "Getting the voice ready…" : "Tap any sentence to hear it."}</p>
      </div>
      {voiceError && <p role="alert" className="mt-4 rounded-card bg-error-bg p-3 text-error">{voiceError}</p>}

      {story.paragraphs.map((lines, p) => {
        const mine = lines.map((_, s) => `${p}-${s}`);
        const row = (field: "en" | "text" | "roman") => lines.map((line, s) => {
          const on = now === `${p}-${s}`;
          // Only the new language is a button: one stop per sentence for the keyboard.
          return field === "text"
            ? <span key={s}><button className="sentence" data-on={on} onClick={() => play([mine[s]])}>{line.text}</button> </span>
            : <span key={s}><span className="sentence" data-on={on} onClick={() => play([mine[s]])}>{line[field]}</span> </span>;
        });
        return (
          <section key={p} className="card pop-in mt-4 p-5 sm:p-6" style={{ "--i": p + 1 } as React.CSSProperties} aria-label={`Part ${p + 1}`}>
            {!english && <p className="mb-3 text-lg">{row("en")}</p>}
            <p lang={language.id} className={english ? "text-xl leading-relaxed" : "text-2xl font-bold"}>{row("text")}</p>
            {!english && <p className="mt-3 text-lg text-muted">{row("roman")}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn btn-secondary" aria-label={`Listen to part ${p + 1}`} onClick={() => play(mine)}>Listen</button>
              <button className="btn btn-secondary" aria-label={`Listen to part ${p + 1} slowly`} onClick={() => play(mine, true)}>Slowly</button>
              <button className="btn btn-secondary" aria-label={`Say part ${p + 1} yourself`} onClick={() => { hush(); setAloud(p); }}>Say the paragraph</button>
            </div>
          </section>
        );
      })}

      {story.words.length > 0 && (
        <section>
          <h2 className="mt-8 text-2xl">{english ? "Phrases to keep" : "Words to keep"}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {story.words.map((word, i) => (
              <li key={i}>
                <button className="word" data-on={now === `word-${i}`} onClick={() => play([`word-${i}`])}>
                  <span lang={language.id} className="block text-xl font-bold">{word.text}</span>
                  {word.roman && <span className="block text-muted">{word.roman}</span>}
                  <span className="block">{word.en}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <button className="btn btn-primary" onClick={() => { hush(); setGame(storyLesson(id.replace(/^play-/, ""), icon, story)); }}>Say it line by line</button>
        <button className="btn btn-primary" onClick={() => { hush(); setAloud(0); }}>Say whole paragraphs</button>
        <button className="btn btn-primary" onClick={() => { hush(); setQuiz(true); }}>Take the quiz</button>
        <button className="btn btn-secondary" onClick={() => { hush(); setNot(story.title.slice(0, 100)); setStory(null); }}>New story</button>
        {onNext && <button className="btn btn-secondary" onClick={onNext}>Next situation</button>}
      </div>
      <p className="mt-4 text-sm text-muted">
        Written by AI, so a sentence may sometimes sound a little off.
      </p>
    </div>
  );
}
