"use client";

import { useEffect, useRef, useState } from "react";
import type { LanguageId } from "@/lib/languages";
import { toWav } from "@/lib/wav";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// A smooth line across a 320 x 64 box that fades to flat at both ends.
function wavePath(height: number, shift: number) {
  let d = "M0 32";
  for (let x = 4; x <= 320; x += 4) {
    const y = 32 + Math.sin(x / 24 + shift) * height * Math.sin((Math.PI * x) / 320);
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return d;
}

type Status = "idle" | "starting" | "listening" | "writing";
type Props = {
  language: LanguageId;
  seconds?: number; // the longest you can speak
  prompt?: string; // under the button, in place of "Tap to speak"
  countdown?: boolean; // a ring that empties, in place of the time
  before?: () => Promise<void>; // runs when the microphone is ready, just before the recording
  brief?: boolean; // one short line instead of a whole answer: no player
  disabled: boolean;
  onStart: () => void;
  onTranscript?: (text: string, wav: Blob) => void;
  onSound?: (wav: Blob) => void | Promise<void>; // only the sound: nothing is sent anywhere, and there are no words
};

export default function Recorder(props: Props) {
  const most = props.seconds ?? 120;
  const [status, setStatus] = useState<Status>("idle");
  const [seconds, setSeconds] = useState(0);
  const [playback, setPlayback] = useState("");
  const [error, setError] = useState("");
  const [unheard, setUnheard] = useState(false); // you recorded, but there were no words in it
  const [ready, setReady] = useState(false); // the microphone is on, and "before" is running
  const recorder = useRef<MediaRecorder | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const wave = useRef<SVGSVGElement>(null);
  const active = useRef(true);
  // Recording ends long after it starts, so always call the newest callbacks.
  const latest = useRef(props);
  useEffect(() => { latest.current = props; });

  function stop() {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  // Switch the mic off if you leave the screen (like ngOnDestroy).
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; stop(); };
  }, []);

  // Timer, plus the automatic stop at the end.
  useEffect(() => {
    if (status !== "listening") return;
    const started = Date.now();
    const timer = setInterval(() => {
      const passed = Math.floor((Date.now() - started) / 1000);
      setSeconds(Math.min(passed, most));
      if (passed >= most) stop();
    }, 250);
    return () => clearInterval(timer);
  }, [status, most]);

  // Makes the rings and the wave follow your voice. It changes styles directly,
  // which avoids redrawing the React component 60 times a second.
  function followVolume(stream: MediaStream) {
    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    context.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let smooth = 0;
    let frame = 0;
    let began = 0;
    const draw = (time: number) => {
      analyser.getByteTimeDomainData(data);
      const loudness = Math.sqrt(data.reduce((sum, v) => sum + (v - 128) ** 2, 0) / data.length) / 128;
      const level = Math.min(1, loudness * 6);
      smooth += (level - smooth) * 0.15; // ease towards the new level, so the wave flows
      root.current?.style.setProperty("--level", String(smooth));
      began ||= time;
      const grow = Math.min(1, (time - began) / 900); // starts as the flat line the button turned into
      wave.current?.querySelectorAll("path").forEach((path, n) => {
        path.setAttribute("d", wavePath(grow * (4 + smooth * (26 - n * 7)), still ? n * 2 : time / (220 + n * 90) + n * 2));
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); root.current?.style.removeProperty("--level"); context.close(); };
  }

  async function write(recording: Blob) {
    setStatus("writing");
    try {
      const wav = await toWav(recording);
      if (latest.current.onSound) {
        await latest.current.onSound(wav);
        return setStatus("idle");
      }
      const form = new FormData();
      form.append("audio", wav, "answer.wav");
      form.append("language", latest.current.language);
      if (latest.current.brief) form.append("lesson", "yes");
      const res = await fetch("/api/transcribe", { method: "POST", body: form });
      const data = await res.json();
      if (res.status === 422) { // only silence or noise: nothing to correct, so just offer another go
        setPlayback("");
        setUnheard(true);
        return setStatus("idle");
      }
      if (!res.ok) throw new Error(data.error);
      setStatus("idle");
      latest.current.onTranscript?.(data.text, wav); // the parent shows the text and gets feedback
    } catch (e) {
      // Browser errors (DOMException) mean the audio could not be read.
      const known = e instanceof Error && !(e instanceof DOMException) && !(e instanceof TypeError);
      setError(known ? e.message : "Could not process the recording. Please try again.");
      setStatus("idle");
    }
  }

  async function start() {
    setError("");
    setUnheard(false);
    setSeconds(0);
    setPlayback((old) => { if (old) URL.revokeObjectURL(old); return ""; });
    latest.current.onStart();
    setStatus("starting");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!active.current) return stream.getTracks().forEach((t) => t.stop());
      if (latest.current.before) {
        setReady(true);
        await latest.current.before();
        setReady(false);
        if (!active.current) return stream.getTracks().forEach((t) => t.stop());
      }
      const media = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      let stopVolume = () => {};
      media.ondataavailable = (e) => chunks.push(e.data);
      media.onstop = () => {
        stopVolume();
        media.stream.getTracks().forEach((t) => t.stop()); // turns the mic light off
        if (!active.current) return setStatus("idle");
        const recording = new Blob(chunks, { type: media.mimeType });
        setPlayback(URL.createObjectURL(recording));
        write(recording);
      };
      recorder.current = media;
      media.start();
      stopVolume = followVolume(stream);
      setStatus("listening");
    } catch (e) {
      stream?.getTracks().forEach((t) => t.stop());
      const name = e instanceof Error ? e.name : "";
      setError(
        name === "NotAllowedError"
          ? "The microphone is blocked. Allow it from the icon in the address bar, then try again."
          : name === "NotFoundError"
            ? "No microphone was found."
            : "Recording could not start in this browser.",
      );
      setStatus("idle");
    }
  }

  const listening = status === "listening";
  const message = {
    idle: unheard ? "I didn’t hear any words. Tap to try again." : props.prompt ? props.prompt : props.brief ? "Your turn. Tap and say it" : playback ? "Tap to speak again" : "Tap to speak",
    starting: ready ? "Get ready…" : "Waiting for the microphone…",
    listening: seconds >= most - 15 ? `${most - seconds} seconds left` : "Yapgrade is listening",
    writing: props.onSound ? "Listening to your voice…" : "Writing down what you said…",
  }[status];

  return (
    <div ref={root} className="flex flex-col items-center text-center">
      <div className={`relative ${props.brief ? "p-5" : "p-6"}`}>
        <button
          type="button"
          aria-label={listening ? "Stop recording" : "Start recording"}
          onClick={listening ? stop : start}
          disabled={props.disabled || status === "starting" || status === "writing"}
          className="orb"
          data-state={status}
        >
          {/* Two soft blobs of colour that drift around the button. While you speak they are a glow behind the wave. */}
          <span className="orb-blob" /><span className="orb-blob" />
          {/* When you tap, this circle squeezes into a line, and the line becomes your wave. */}
          <span className="orb-core">
            <span className="orb-bars" aria-hidden="true">
              {[16, 32, 46, 28, 12].map((height, i) => <i key={i} style={{ height, "--i": i } as React.CSSProperties} />)}
            </span>
          </span>
          {listening && (
            <svg ref={wave} viewBox="0 0 320 64" aria-hidden="true" className="orb-wave" fill="none" stroke="currentColor" strokeLinecap="round">
              <path strokeWidth="3" d="M0 32H320" />
              <path strokeWidth="2" opacity="0.5" d="M0 32H320" />
              <path strokeWidth="1.500" opacity="0.25" d="M0 32H320" />
            </svg>
          )}
        </button>
        {/* The time sits at the start of the line, and a small tick finishes it. */}
        {listening && (
          <>
            {props.countdown ? (
              <span className="orb-time orb-ring" data-last={most - seconds <= 5} role="timer" aria-label={`${most - seconds} seconds left`}>
                <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" strokeWidth="4"><circle cx="24" cy="24" r="21" stroke="var(--color-line)" /><circle cx="24" cy="24" r="21" pathLength={1} stroke="currentColor" strokeDasharray="1" strokeDashoffset={Math.min(1, (seconds + 1) / most)} /></svg>
                {most - seconds}
              </span>
            ) : <span className="orb-time">{clock(seconds)}</span>}
            <button type="button" className="orb-done" aria-label="Done" title="Done" onClick={stop}>
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>
            </button>
          </>
        )}
      </div>
      <p role="status" className="relative font-bold">{message}</p>
      {unheard && status === "idle" && <p className="mt-1 text-muted">Check that your microphone is on, and speak a little closer.</p>}
      {playback && status === "idle" && !props.brief && (
        <audio controls src={playback} aria-label="Listen to your recording" className="mt-3 h-10 w-full max-w-xs" />
      )}
      {error && <p role="alert" className="mt-3 w-full rounded-card bg-error-bg p-4 text-error">{error}</p>}
    </div>
  );
}
