"use client";

import { useEffect, useRef } from "react";
import Headline from "./Headline";

// A screen you opened from the home page: a way back, a title and what it is for.
export default function Screen({ title, about, back = "All topics", onClose, children }: { title: string; about?: string; back?: string; onClose: () => void; children: React.ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="mx-auto max-w-4xl">
      <button className="btn btn-secondary" onClick={onClose}><span aria-hidden="true">←</span> {back}</button>
      <h1 ref={heading} tabIndex={-1} className="mt-6 text-4xl outline-none sm:text-5xl"><Headline text={title} /></h1>
      {about && <p className="mt-2 text-lg text-muted">{about}</p>}
      {children}
    </div>
  );
}
