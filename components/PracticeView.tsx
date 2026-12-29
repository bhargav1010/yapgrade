"use client";

import Link from "next/link";
import { useState } from "react";
import { CorrectedText, FeedbackPanel } from "./FeedbackView";
import Quiz from "./Quiz";
import Recorder from "./Recorder";
import Sounds from "./Sounds";
import Thinking from "./Thinking";
import TopicIcon from "./TopicIcon";
import { useLanguage } from "@/lib/useLanguage";
import type { Level } from "@/lib/levels";
import type { Feedback } from "@/lib/schema";
import { checkSounds, type SoundCheck } from "@/lib/sounds";
import type { Topic } from "@/lib/topics";

type Props = {
  label: string;
  topic?: Topic;
  question: string;
  nextHref: string | null;
  level: Level;
  freeTalk: boolean;
  // Set on the home screen only.
  intro?: React.ReactNode; // shown under the question
  onStart?: () => void;
  onBack?: () => void;
};

export default function PracticeView({ label, topic, question, nextHref, level, freeTalk, onStart, intro, onBack }: Props) {
  const { id: language, name: languageName } = useLanguage();
  // Props are like @Input(); useState is like a component field that redraws the view when set.
  const [heard, setHeard] = useState(""); // what you said, in words
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Feedback | null>(null);
  const [sounds, setSounds] = useState<SoundCheck | null>(null); // English only
  const [quiz, setQuiz] = useState(false);
  const [round, setRound] = useState(0); // a new round gives a fresh recorder

  function clear() {
    setHeard("");
    setResult(null);
    setError("");
    setSounds(null);
  }

  async function getFeedback(text: string) {
    setHeard(text);
    setLoading(true);
    setError("");
    try {
      // Like HttpClient.post, using the browser's own fetch and async/await.
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, level, freeTalk, language, transcript: text.slice(0, 3000) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data.feedback);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Could not reach the app. Is npm run dev running?");
    } finally {
      setLoading(false);
    }
  }

  if (quiz && result) {
    return <Quiz title="From your corrections" source={{ kind: "corrections", feedback: result, language }} language={language} back="Back to your answer" onClose={() => setQuiz(false)} />;
  }

  return (
    <>
      {topic && <Link href={`/#${topic.id}`} className="btn btn-secondary">← {topic.name}</Link>}
      {!topic && !onStart && <Link href="/#chat" className="btn btn-secondary">← Back to the chat</Link>}

      {/* One centred column at first. The side panel appears only once there is feedback. */}
      <div className={result ? "mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : `mx-auto max-w-3xl ${onStart ? "" : "mt-6"}`}>
        <div className="min-w-0">
          <div className="pop-in text-center">
            {topic && !heard && <div className="act stage mx-auto mb-4 grid size-32 place-items-center"><TopicIcon topic={topic} className="w-24" /></div>}
            {label && <p className="text-muted">{label}</p>}
            <h1 className="mt-1 text-4xl sm:text-5xl">
              <span lang={language} className={onStart ? "marker" : ""}>{question}</span>
            </h1>
            {topic && language !== "en" && <p className="mt-3 text-lg text-muted">Answer in {languageName}. Simple words are fine.</p>}
            {intro}
          </div>

          <div className="mt-4">
            {/* Speaking goes straight to feedback: no extra clicks. */}
            <Recorder key={round} language={language} disabled={loading} onStart={() => { clear(); onStart?.(); }} 
              onTranscript={(text, wav) => { if (language === "en") setSounds(checkSounds(wav, text)); getFeedback(text); }} />
          </div>

          {heard && !result && (
            <section className="card pop-in mt-6 p-5 sm:p-6">
              <h2 className="text-2xl">You said</h2>
              <p className="mt-2 text-lg leading-relaxed">{heard}</p>
              {loading && <Thinking />}
              {error && (
                <>
                  <p role="alert" className="mt-4 rounded-card bg-error-bg p-4 text-error">{error}</p>
                  <button className="btn btn-primary mt-3" onClick={() => getFeedback(heard)}>Try feedback again</button>
                </>
              )}
            </section>
          )}

          {result && (
            <div className="mt-6">
              <CorrectedText original={heard} feedback={result} />
              {sounds && <Sounds job={sounds} />}
              <section className="stage mt-6 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <p className="text-lg"><b>Make it stick.</b> Ten quick questions from your corrections.</p>
                <button className="btn btn-primary" onClick={() => setQuiz(true)}>Take the quiz</button>
              </section>
              <div className="mt-6 flex flex-wrap gap-2">
                <button className="btn btn-secondary" onClick={() => { clear(); setRound(round + 1); }}>
                  Try again
                </button>
                {nextHref && (
                  <Link href={`${nextHref}&level=${level}`} className="btn btn-primary">Next question</Link>
                )}
                {onBack && <button className="btn btn-primary" onClick={onBack}>Back to home</button>}
              </div>
            </div>
          )}
        </div>

        {result && <FeedbackPanel feedback={result} />}
      </div>
    </>
  );
}
