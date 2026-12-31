"use client";

import { Fragment, startTransition, useCallback, useEffect, useRef, useState, ViewTransition } from "react";
import ChatView from "./ChatView";
import GrammarView from "./GrammarView";
import HomeExplorer from "./HomeExplorer";
import IdiomView from "./IdiomView";
import ModeSwitch from "./ModeSwitch";
import Pitch from "./Pitch";
import PracticeView from "./PracticeView";
import Quiz from "./Quiz";
import StoryView from "./StoryView";
import TopicStage from "./TopicStage";
import TuneView from "./TuneView";
import Waves from "./Waves";
import WayView, { isWay } from "./WayView";
import { CHAT, openTopic, TOPIC_EVENT } from "@/lib/openTopic";
import { dailyDrills, GRAMMAR_DAILY, grammarFor } from "@/lib/grammar";
import { IDIOMS } from "@/lib/idioms";
import { lessonsFor } from "@/lib/lessons";
import { LANGUAGES, type LanguageId } from "@/lib/languages";
import { readTale } from "@/lib/stories";
import { TOPICS } from "@/lib/topics";
import { tunesFor } from "@/lib/tunes";
import { saveGrammarQuiz, useDaily } from "@/lib/useDaily";
import { useLanguage } from "@/lib/useLanguage";
import { useMode } from "@/lib/useMode";
import { useStars } from "@/lib/useStars";

// The home screen is also the speaking screen. Once you start talking, or open a topic,
// everything else is hidden until you go back.
export default function HomeScreen() {
  const [talking, setTalking] = useState(false);
  const [session, setSession] = useState(0); // changing the key resets the conversation
  const [topicId, setTopicId] = useState<string | null>(null);
  const lastTopic = useRef<string | null>(null);
  const topic = TOPICS.find((t) => t.id === topicId);

  const language = useLanguage();
  const stars = useStars();
  const { missed } = useDaily(language.id);
  const grammar = grammarFor(language.id);
  const { mode, learning, switched } = useMode();
  const tunes = tunesFor(language.id).map((t) => ({ ...t, id: `${language.id}:${t.id}`, open: t.id })); // the stars are kept for each language
  const lessons = learning ? lessonsFor(learning) : [];
  const playing = lessons.findIndex((l) => topicId === `play-${l.id}`);

  // The open topic lives in the address (/#travel), so the browser's Back button closes it.
  useEffect(() => {
    // startTransition is what makes <ViewTransition> animate the change.
    const read = () => startTransition(() => {
      setTopicId(window.location.hash.slice(1) || null);
      setTalking(false);
    });
    const changed = (e: Event) => {
      setSession((n) => n + 1);
      if (!(e as CustomEvent<{ quiet: boolean }>).detail.quiet) return read();
      setTopicId(window.location.hash.slice(1) || null);
      setTalking(false);
    };
    read();
    window.addEventListener("popstate", read);
    window.addEventListener(TOPIC_EVENT, changed);
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener(TOPIC_EVENT, changed);
    };
  }, []);

  // Out of sight, the top of the page stops moving. That saves a phone's battery while you look through the topics.
  const watchTop = useCallback((top: HTMLDivElement | null) => {
    if (!top) return;
    const root = document.documentElement;
    const watcher = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) delete root.dataset.rest; else root.dataset.rest = "yes"; });
    watcher.observe(top);
    return () => { watcher.disconnect(); delete root.dataset.rest; };
  }, []);

  const close = useCallback(() => openTopic(null), []);

  // Coming back from a topic: return the keyboard to the card it came from.
  useEffect(() => {
    if (topicId) lastTopic.current = topicId;
    else if (lastTopic.current) document.getElementById(`card-${lastTopic.current}`)?.focus({ preventScroll: true });
  }, [topicId]);

  function back() {
    setTalking(false);
    setSession(session + 1);
  }

  // The big button opens the first situation you have not finished.
  const upNext = lessons.find((l) => stars[`${language.id}:${l.id}`] === undefined) ?? lessons[0];

  // For idioms and grammar, the next one is the first after this that you have not completed yet.
  const nextOf = <T extends { id: string }>(list: T[], from = -1) => {
    const rest = [...list.slice(from + 1), ...list.slice(0, from + 1)];
    return rest.find((x, i) => stars[x.id] === undefined && (from < 0 || i < list.length - 1)) ?? rest[0];
  };
  const start = mode === "idioms" ? nextOf(IDIOMS) : { id: mode === "grammar" ? nextOf(grammar).id : `play-${upNext?.id}`, text: mode === "grammar" ? nextOf(grammar).title : upNext?.title };
  const startName = start.text && start.text[0].toUpperCase() + start.text.slice(1);

  // Your progress in this section.
  const list = mode === "idioms" ? IDIOMS.map((i) => i.id) : mode === "grammar" ? grammar.map((l) => l.id) : lessons.map((l) => `${language.id}:${l.id}`);
  const finished = list.filter((id) => stars[id] !== undefined).length;

  // A look at what the big button opens.
  const idiom = IDIOMS.find((i) => i.id === start.id);
  const peek: PeekLine[] = mode === "idioms" && idiom ? [{ note: idiom.meaning, text: idiom.before + idiom.used + idiom.after }]
    : mode === "grammar" ? nextOf(grammar).rules.slice(0, 3).map((r) => ({ note: r.word, text: r.before + r.used + r.after }))
    : (upNext?.lines ?? []).slice(0, 3).map((l) => ({ note: language.id === "en" ? "" : l.en, text: l.text }));

  if (topicId) {
    const completed = (id: string) => stars[id] !== undefined;
    const at = language.id === "en" ? IDIOMS.findIndex((i) => i.id === topicId) : -1;
    if (at >= 0) return <IdiomView key={topicId} idiom={IDIOMS[at]} known={IDIOMS.filter((i) => completed(i.id))} onClose={close} onNext={() => openTopic(nextOf(IDIOMS, at).id)} />;
    const lesson = grammar.findIndex((l) => l.id === topicId);
    if (lesson >= 0) return <GrammarView key={topicId} lesson={grammar[lesson]} language={language.id} onClose={close} onNext={() => openTopic(nextOf(grammar, lesson).id)} />;
    const sung = tunes.findIndex((t) => t.open === topicId);
    if (sung >= 0) return <TuneView key={`${language.id}:${topicId}`} tune={{ ...tunes[sung], id: tunes[sung].open }} language={language.id} onClose={close} onNext={() => openTopic(nextOf(tunes, sung).open)} />;
    if (topicId === GRAMMAR_DAILY && grammar.some((l) => completed(l.id))) {
      return <Quiz key={language.id} title="Today’s quiz" source={{ kind: "grammar", pick: () => dailyDrills(grammar, missed, completed) }} language={language.id} back="All lessons" onClose={close} onFinish={(asked, wrong) => saveGrammarQuiz(language.id, asked, wrong, true)} />;
    }
  }
  if (topicId && isWay(topicId)) return <WayView key={`${language.id}:${topicId}`} id={topicId} onOpen={openTopic} onClose={close} />;
  if (topicId === CHAT) {
    return <ViewTransition enter="cards-back" exit="cards-away" default="none"><div><ChatView key={language.id} /></div></ViewTransition>;
  }
  const tale = readTale(topicId);
  if (tale) {
    return <StoryView key={topicId} id={topicId!} title={tale.idea.title} about={tale.idea.about} icon="📖" language={LANGUAGES[tale.language]} back="Back to the chat" onClose={() => openTopic(CHAT)} />;
  }
  if (playing >= 0) {
    const next = lessons[playing + 1];
    const { title, icon } = lessons[playing];
    return (
      <StoryView key={`${language.id}:${topicId}`} id={`play-${lessons[playing].id}`} title={title} icon={icon} phrases={lessons[playing]} language={language}
        onClose={close} onNext={next && (() => openTopic(`play-${next.id}`))} />
    );
  }
  if (topic && learning) return <StoryView key={`${language.id}:${topic.id}`} id={topic.id} title={topic.name} icon={topic.icon || "💬"} language={language} onClose={close} />;
  if (topic) return <TopicStage key={topic.id} topic={topic} onClose={close} />;

  return (
    <div className={!talking && switched ? "calm" : ""}>
      {talking && (
        <button className="btn btn-secondary pop-in mb-2" onClick={back}>← Back</button>
      )}
      <ViewTransition exit="hero-away" enter="hero-back" default="none">
        <div ref={watchTop}>
          {!talking && <ModeSwitch />}
          {mode !== "improve" ? (
            // The key makes the panel arrive again when you change section.
            <div key={mode} className="hero grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-14">
              <Waves />
              <div>
                <h1 lang={learning ? language.id : "en"} className="text-5xl sm:text-6xl">
                  {(mode === "idioms" ? "Speak in idioms" : mode === "grammar" ? "Which word, when?" : language.freeTalk).split(" ").map((word, i, all) => <Fragment key={i}><span className={`rise inline-block ${i >= all.length - 2 ? "hl" : ""}`} style={{ "--i": i } as React.CSSProperties}>{word}</span> </Fragment>)}
                </h1>
                <div className="rise" style={{ "--i": 4 } as React.CSSProperties}>
                {learning ? <Pitch learning /> : <p className="mt-3 text-lg text-muted">{mode === "grammar" ? language.id === "en" ? "Has or had? In or on? Learn the rule, then try it." : `See how ${language.name} works, one small rule at a time.` : "See what it means, hear it, then use it yourself."}</p>}
                </div>
                <button className="btn btn-primary btn-big rise mt-7" style={{ "--i": 6 } as React.CSSProperties} onClick={() => openTopic(start.id)}>
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true" fill="currentColor"><path d="M7 4.500v15l12-7.500Z" /></svg>
                  <span>{mode === "learn" ? "Start" : "Next"}: {startName}</span>
                </button>
                <div className="rise mt-7 flex max-w-sm items-center gap-3" style={{ "--i": 8 } as React.CSSProperties}>
                  <div className="progress" role="progressbar" aria-label="Completed" aria-valuemin={0} aria-valuemax={list.length} aria-valuenow={finished}><span style={{ width: `${(finished / list.length) * 100}%` }} /></div>
                  <span className="shrink-0 text-muted">{finished} of {list.length} done</span>
                </div>
              </div>
              <Peek title={mode === "idioms" ? "What it means" : "In this lesson"} lines={peek} language={language.id} />
            </div>
          ) : (
            <div className={talking ? "" : "hero grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-14"}>
              {!talking && <Waves />}
              <PracticeView
                key={session}
                label=""
                question={language.freeTalk}
                nextHref={null}
                level="intermediate"
                freeTalk
                intro={!talking && <Pitch />}
                onStart={() => setTalking(true)}
                onBack={back}
              />
              {!talking && (
                <div className="hero-peek">
                  <h2 className="text-base text-muted">An example</h2>
                  <p className="mt-3 text-sm text-muted">You say</p>
                  <p className="text-lg">Yesterday I <del className="strike text-[#fca5a5]">go</del> to the market.</p>
                  <p className="late mt-3 text-sm text-muted">Corrected</p>
                  <p className="late text-lg">Yesterday I <b className="text-[#86efac]">went</b> to the market.</p>
                  <p className="late mt-3 text-sm text-muted" style={{ "--i": 1 } as React.CSSProperties}>Say it better</p>
                  <p className="late text-lg" style={{ "--i": 1 } as React.CSSProperties}>I stopped by the market yesterday.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </ViewTransition>
      {!talking && (
        <ViewTransition exit="cards-away" enter="cards-back" default="none">
          <div><HomeExplorer onOpen={openTopic} /></div>
        </ViewTransition>
      )}
    </div>
  );
}

type PeekLine = { note: string; text: string };

// The lines light up one after the other, as if someone reads them out.
function Peek({ title, lines, language }: { title: string; lines: PeekLine[]; language: LanguageId }) {
  return (
    <div className="hero-peek">
      <h2 className="text-base text-muted">{title}</h2>
      <ul className="mt-1 divide-y divide-white/15">
        {lines.map((line, i) => (
          <li key={line.note + line.text} className="py-3 last:pb-0">
            {line.note && <p className="text-muted"><span className="block first-letter:uppercase">{line.note}</span></p>}
            <p lang={language} className="text-lg"><span className="read" style={{ "--i": i } as React.CSSProperties}>{line.text}</span></p>
          </li>
        ))}
      </ul>
    </div>
  );
}
