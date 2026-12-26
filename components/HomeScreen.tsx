"use client";

import { startTransition, useCallback, useEffect, useRef, useState, ViewTransition } from "react";
import { Listener, Waver } from "./Chatter";
import ChatView from "./ChatView";
import HomeExplorer from "./HomeExplorer";
import Pitch from "./Pitch";
import PracticeView from "./PracticeView";
import StoryView from "./StoryView";
import TopicStage from "./TopicStage";
import { CHAT, openTopic, TOPIC_EVENT } from "@/lib/openTopic";
import { lessonsFor } from "@/lib/lessons";
import { LANGUAGES } from "@/lib/languages";
import { readTale, TODAY_ID } from "@/lib/stories";
import { TOPICS } from "@/lib/topics";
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
  const { learning, switched } = useMode();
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
  if (topicId && learning && TODAY_ID.test(topicId)) {
    const news = topicId.startsWith("news");
    return <StoryView key={`${language.id}:${topicId}`} id={topicId} title={news ? "In the news" : "On this day"} icon={news ? "📰" : "💡"} language={language} onClose={close} />;
  }
  if (topic) return <TopicStage key={topic.id} topic={topic} onClose={close} />;

  return (
    <div className={talking ? "" : `home-fit ${switched ? "calm" : ""}`}>
      {talking && (
        <button className="btn btn-secondary pop-in mb-2" onClick={back}>← Back</button>
      )}
      <ViewTransition exit="hero-away" enter="hero-back" default="none">
        <div className="relative">
          {!talking && (
            <>
              <Waver className="pointer-events-none absolute bottom-0 left-0 hidden w-52 xl:block" />
              <Listener className="pointer-events-none absolute right-0 bottom-0 hidden w-52 xl:block" />
            </>
          )}
          {learning ? (
            <div className="pop-in text-center">
              <h1 className="mt-1 text-4xl sm:text-5xl"><span lang={language.id} className="marker">{language.freeTalk}</span></h1>
              <Pitch learning />
              <button className="orb mx-auto mt-10" aria-label={`Start: ${upNext.title}`} onClick={() => openTopic(`play-${upNext.id}`)}>
                <span className="orb-blob" /><span className="orb-blob" />
                <span className="orb-core"><svg viewBox="0 0 24 24" className="size-12" aria-hidden="true" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M8 5.500v13l10.500-6.500Z" /></svg></span>
              </button>
              <p className="relative mt-6 font-bold">Start: {upNext.title}</p>
            </div>
          ) : <PracticeView
            key={session}
            label=""
            question={language.freeTalk}
            nextHref={null}
            level="intermediate"
            freeTalk
            intro={!talking && <Pitch />}
            onStart={() => setTalking(true)}
            onBack={back}
          />}
          {/* Smaller screens: the pair sits under the button. */}
          {!talking && (
            <div className="mx-auto flex max-w-sm justify-between xl:hidden">
              <Waver className="w-32" />
              <Listener className="w-32" />
            </div>
          )}
        </div>
      </ViewTransition>
      {!talking && (
        <ViewTransition exit="cards-away" enter="cards-back" default="none">
          <div className="contents-fit"><HomeExplorer onOpen={openTopic} /></div>
        </ViewTransition>
      )}
    </div>
  );
}
