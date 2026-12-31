"use client";

import Link from "next/link";
import { useState } from "react";
import DeliveryReport from "./DeliveryReport";
import { CorrectedText, FeedbackPanel } from "./FeedbackView";
import Headline from "./Headline";
import Plan from "./Plan";
import Quiz from "./Quiz";
import Recorder from "./Recorder";
import Rounds from "./Rounds";
import Sounds from "./Sounds";
import Thinking from "./Thinking";
import ToneSwitch from "./ToneSwitch";
import TopicIcon from "./TopicIcon";
import { getFeedback } from "@/lib/coach";
import { measure, withoutHums, type Delivery } from "@/lib/delivery";
import { useLanguage } from "@/lib/useLanguage";
import type { Level } from "@/lib/levels";
import type { Feedback } from "@/lib/schema";
import { checkSounds, type SoundCheck } from "@/lib/sounds";
import type { Topic } from "@/lib/topics";
import { suggest, type TechniqueId } from "@/lib/techniques";
import { surprise as anyQuestion } from "@/lib/ways";

type Props = {
  label: string;
  topic?: Topic;
  question: string;
  nextHref: string | null;
  level: Level;
  freeTalk: boolean;
  seconds?: number; // the longest you can speak
  surprise?: boolean; // the question stays hidden until you start
  back?: string; // the name of the button that onBack belongs to
  // Set on the home screen only.
  intro?: React.ReactNode; // shown under the question
  onStart?: () => void;
  onBack?: () => void;
};

export default function PracticeView({ label, topic, question, nextHref, level, freeTalk, seconds, surprise, back = "Back to home", onStart, intro, onBack }: Props) {
  const { id: language, name: languageName } = useLanguage();
  // Props are like @Input(); useState is like a component field that redraws the view when set.
  const [heard, setHeard] = useState(""); // what you said, in words
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Feedback | null>(null);
  const [sounds, setSounds] = useState<SoundCheck | null>(null); // English only
  const [quiz, setQuiz] = useState(false);
  const [again, setAgain] = useState(false); // the same talk in less and less time
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const [shown, setShown] = useState(!surprise);
  const [passing, setPassing] = useState(""); // the questions that fly by before yours
  const [technique, setTechnique] = useState<TechniqueId | null>(() => (freeTalk ? null : suggest(question)));
  const [round, setRound] = useState(0); // a new round gives a fresh recorder

  function clear() {
    setHeard("");
    setResult(null);
    setError("");
    setSounds(null);
    setDelivery(null);
  }

  // Questions fly by, slow down, and yours is the last one.
  async function spin() {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const until = Date.now() + 1300; // a browser tab in the background counts slowly, and you should never wait long
      for (let i = 0; i < 11 && Date.now() < until; i++) {
        setPassing(anyQuestion(question));
        await new Promise((done) => setTimeout(done, 45 + i * i * 2));
      }
    }
    setPassing("");
    setShown(true);
  }

  // "Um" and "uh" are counted in the report, and left out of the corrections.
  async function listenTo(text: string, wav: Blob) {
    if (language === "en") setSounds(checkSounds(wav, text));
    const how = await measure(wav, text, language).catch(() => null);
    setDelivery(how);
    review(withoutHums(text), how);
  }

  async function review(text: string, how = delivery) {
    setHeard(text);
    setLoading(true);
    setError("");
    try {
      setResult(await getFeedback({ question, level, freeTalk, language, technique, transcript: text }, how));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (quiz && result) {
    return <Quiz title="From your corrections" source={{ kind: "corrections", feedback: result, language }} language={language} back="Back to your answer" onClose={() => setQuiz(false)} />;
  }

  if (again) return <Rounds question={question} freeTalk={freeTalk} plan={technique} back="Back to your answer" onClose={() => setAgain(false)} />;

  return (
    <>
      {topic && <Link href={`/#${topic.id}`} className="btn btn-secondary">← {topic.name}</Link>}
      {!topic && !onStart && !onBack && <Link href="/#chat" className="btn btn-secondary">← Back to the chat</Link>}

      {/* One centred column at first. The side panel appears only once there is feedback. */}
      <div className={result ? "mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : `mx-auto max-w-3xl ${onStart ? "" : "mt-6"}`}>
        <div className="min-w-0">
          <div className="pop-in text-center">
            {topic && !heard && <TopicIcon topic={topic} className="mx-auto mb-4 w-14" />}
            {label && <p className="text-muted">{label}</p>}
            <h1 className={`mt-1 text-4xl sm:text-5xl ${surprise && !heard ? "grid min-h-28 place-items-center sm:min-h-24" : ""}`}>
              {shown ? <span lang={language} className={surprise ? "landed" : undefined}>{freeTalk ? <Headline text={question} words={2} /> : question}</span> : passing ? <span key={passing} aria-hidden="true" className="passing">{passing}</span> : "Ready?"}
            </h1>
            {topic && language !== "en" && <p className="mt-3 text-lg text-muted">Answer in {languageName}. Simple words are fine.</p>}
            {intro}
          </div>
          {!freeTalk && shown && <Plan technique={technique} onChange={setTechnique} />}

          <div className="mt-4">
            {/* Speaking goes straight to feedback: no extra clicks. */}
            <Recorder key={round} language={language} disabled={loading} seconds={seconds} countdown={surprise} before={surprise && !shown ? spin : undefined}
              prompt={shown ? undefined : "Tap, see your topic, and start talking"} onStart={() => { clear(); onStart?.(); }} onTranscript={listenTo} />
          </div>

          {heard && !result && (
            <section className="card pop-in mt-6 p-5 sm:p-6">
              <h2 className="text-2xl">You said</h2>
              <p className="mt-2 text-lg leading-relaxed">{heard}</p>
              {loading && <Thinking />}
              {error && (
                <>
                  <p role="alert" className="mt-4 rounded-card bg-error-bg p-4 text-error">{error}</p>
                  <button className="btn btn-primary mt-3" onClick={() => review(heard)}>Try feedback again</button>
                </>
              )}
            </section>
          )}

          {result && (
            <div className="mt-6">
              <CorrectedText original={heard} feedback={result} />
              <ToneSwitch text={result.polished || result.corrected} language={language} />
              {delivery && <DeliveryReport delivery={delivery} language={language} corrected={result.corrected} />}
              {sounds && <Sounds job={sounds} />}
              <section className="stage mt-6 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <p className="text-lg"><b>Make it stick.</b> Ten quick questions from your corrections.</p>
                <button className="btn btn-primary" onClick={() => setQuiz(true)}>Take the quiz</button>
              </section>
              <div className="mt-6 flex flex-wrap gap-2">
                <button className="btn btn-secondary" onClick={() => { clear(); setRound(round + 1); }}>
                  Try again
                </button>
                <button className="btn btn-secondary" onClick={() => setAgain(true)}>Say it again, better</button>
                {nextHref && (
                  <Link href={`${nextHref}&level=${level}`} className="btn btn-primary">Next question</Link>
                )}
                {onBack && <button className="btn btn-primary" onClick={onBack}>{back}</button>}
              </div>
            </div>
          )}
        </div>

        {result && <FeedbackPanel feedback={result} language={language} />}
      </div>
    </>
  );
}
