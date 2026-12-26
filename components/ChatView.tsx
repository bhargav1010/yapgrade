"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Waver } from "./Chatter";
import Fixed from "./Fixed";
import Robot from "./Robot";
import { EMPTY, getChat, sendToYap, subscribeToChat } from "@/lib/chatStore";
import { hopWithYap, openTopic } from "@/lib/openTopic";
import { LANGUAGES } from "@/lib/languages";
import { taleId } from "@/lib/stories";
import { useLanguage } from "@/lib/useLanguage";
import { Player } from "@/lib/voice";

// The conversation mode of the main screen: talk about anything, and Yap fixes your English
// and finds you something to practise.
export default function ChatView() {
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const { turns, busy, error } = useSyncExternalStore(subscribeToChat, getChat, () => EMPTY);
  const language = useLanguage();
  const [text, setText] = useState("");
  const player = useRef(new Player());
  const [voiceError, setVoiceError] = useState("");
  const empty = turns.length === 0 && !busy;

  useEffect(() => { input.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [turns, busy, error]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !e.isComposing) hopWithYap(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function listen(line: string, slow = false) {
    setVoiceError("");
    player.current.play([line], [0], slow).catch((e) => setVoiceError(e instanceof Error && !(e instanceof TypeError) ? e.message : "The voice could not be reached."));
  }
  useEffect(() => { const p = player.current; return () => p.stop(); }, []);

  async function send(message: string) {
    const content = message.trim();
    if (!content || busy) return;
    setText("");
    if (!(await sendToYap(content))) setText(content);
    input.current?.focus();
  }

  return (
    <div className="relative">
      <button type="button" className="btn btn-secondary chat-back" title="Esc" onClick={() => hopWithYap(null)}><span aria-hidden="true">←</span> All topics</button>
    <div className={`talk ${empty ? "talk-empty" : ""}`}>
      <div ref={log} className="talk-log" role="log" aria-label="Conversation with Yap">
        {empty ? (
          <div className="flex flex-col items-center text-center">
            <div className="flex items-end gap-6 sm:gap-16">
              <Waver className="w-28 sm:w-40" />
              <Robot whole className="w-26 sm:w-36" />
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl"><span className="marker">What’s on your mind?</span></h1>
            <p className="mt-4 max-w-md text-lg text-muted">Name a topic to talk about, or say what you want to learn, like “bus talk in Telugu”. Yap fixes your {language.name} on the way.{language.id !== "en" && " You can type in English too."}</p>
          </div>
        ) : (
          <div className="space-y-6">
            <h1 className="sr-only">Chat with Yap</h1>
            {turns.map((turn, i) => {
              if (turn.role === "user") return <p key={i} className="say say-me pop-in text-lg">{turn.content}</p>;
              const mine = turns[i - 1];
              return (
                <div key={i} className="flex items-start gap-2 sm:gap-4">
                  <Robot className="mt-1 w-12 shrink-0 sm:w-14" />
                  <div className="min-w-0 flex-1 space-y-4">
                    <p className="say say-yap pop-in text-lg"><span lang={turn.stories.length || turn.phrase ? "en" : language.id}>{turn.reply}</span>{turn.meaning && <span className="mt-1 block text-base text-muted">{turn.meaning}</span>}</p>
                    {turn.corrected && mine?.role === "user" && (
                      <div className="card pop-in p-4" style={{ "--i": 2 } as React.CSSProperties}>
                        <p className="text-sm text-muted">Say it like this</p>
                        <p className="mt-1 text-lg leading-loose">{turn.sayIt ? <span lang={language.id} className="font-bold">{turn.corrected}</span> : <Fixed original={mine.content} corrected={turn.corrected} />}</p>
                        {turn.tip && <p className="mt-1">{turn.tip}</p>}
                      </div>
                    )}
                    {turn.phrase && (
                      <div className="card pop-in p-4" style={{ "--i": 2 } as React.CSSProperties}>
                        <p className="text-muted">{turn.phrase.en}</p>
                        <p lang={turn.teach} className="mt-1 text-2xl font-bold">{turn.phrase.text}</p>
                        {turn.phrase.roman && <p className="mt-1 text-lg text-muted">{turn.phrase.roman}</p>}
                        <div className="mt-3 flex gap-2">
                          <button className="btn btn-primary" onClick={() => listen(turn.phrase!.text)}>Listen</button>
                          <button className="btn btn-secondary" onClick={() => listen(turn.phrase!.text, true)}>Slowly</button>
                        </div>
                        {voiceError && <p role="alert" className="mt-3 text-error">{voiceError}</p>}
                      </div>
                    )}
                    {turn.stories.length > 0 && (
                      <section className="space-y-3" aria-label={`${LANGUAGES[turn.teach].name} stories`}>
                        {turn.topic && <h2 className="pop-in text-xl first-letter:uppercase" style={{ "--i": 2 } as React.CSSProperties}>{turn.topic}</h2>}
                        <ul className="space-y-3">
                          {turn.stories.map((story, n) => (
                            <li key={story.title} className="pop-in" style={{ "--i": n + 3 } as React.CSSProperties}>
                              <button className="bubble w-full text-left" onClick={() => openTopic(taleId(turn.teach, story))}>
                                <span><span className="block text-lg font-bold">{story.title}</span><span className="block text-muted">{story.about}</span></span>
                                <span className="bubble-go" aria-hidden="true">Learn</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                        {i === turns.length - 1 && (
                          <button className="btn btn-secondary" disabled={busy} onClick={() => send(`Give me more stories ${turn.topic ? `about “${turn.topic}” ` : ""}to learn ${LANGUAGES[turn.teach].name}, please.`)}>More stories</button>
                        )}
                      </section>
                    )}
                    {turn.questions.length > 0 && (
                      <section className="space-y-3" aria-label={`Questions about ${turn.topic || "this"}`}>
                        {turn.topic && <h2 className="pop-in text-xl first-letter:uppercase" style={{ "--i": 3 } as React.CSSProperties}>{turn.topic}</h2>}
                        <ul className="space-y-3">
                          {turn.questions.map((q, n) => (
                            <li key={q} className="pop-in" style={{ "--i": n + 4 } as React.CSSProperties}>
                              <Link href={`/practice?ask=${encodeURIComponent(q)}`} className="bubble">
                                <span><span lang={language.id} className="block text-lg">{q}</span>{turn.meanings[n] && <span className="block text-muted">{turn.meanings[n]}</span>}</span>
                                <span className="bubble-go" aria-hidden="true">Talk</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {i === turns.length - 1 && (
                          <button className="btn btn-secondary" disabled={busy} onClick={() => send("Give me 5 different questions, please.")}>More questions</button>
                        )}
                      </section>
                    )}
                    {turn.ideas.length > 0 && (
                      <ul className="grid gap-2 sm:grid-cols-2" aria-label="Topic ideas">
                        {turn.ideas.map((idea, n) => (
                          <li key={idea} className="pop-in" style={{ "--i": n + 3 } as React.CSSProperties}>
                            <button className="topic-row !min-h-14 !px-5" disabled={busy} onClick={() => send(`Let’s talk about ${idea}.`)}><span className="block first-letter:uppercase">{idea}</span></button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
            {busy && (
              <div className="flex items-start gap-2 sm:gap-4">
                <Robot className="mt-1 w-12 shrink-0 sm:w-14" />
                <p role="status" className="say say-yap pop-in flex min-h-12 items-center gap-1.5">
                  <span className="sr-only">Yap is typing</span>
                  {[0, 1, 2].map((n) => <span key={n} aria-hidden="true" className="c-dot size-2 rounded-full bg-ink" style={{ "--i": n } as React.CSSProperties} />)}
                </p>
              </div>
            )}
          </div>
        )}
        {error && <p role="alert" className="mt-4 rounded-card bg-error-bg p-3 text-error">{error}</p>}
      </div>

      <form className="flex gap-2 pt-2 pb-5" onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input ref={input} className="field !min-h-14 !border-2 !border-ink text-lg" aria-label="Your message" placeholder="Type anything, mistakes welcome"
          maxLength={500} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-primary !min-h-14" disabled={busy || !text.trim()}>Send</button>
      </form>
    </div>
    </div>
  );
}
