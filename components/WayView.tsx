"use client";

import { useState } from "react";
import MistakesView from "./MistakesView";
import PracticeView from "./PracticeView";
import ProgressView from "./ProgressView";
import RolePlay, { RoleList } from "./RolePlay";
import Rounds from "./Rounds";
import { SCENES } from "@/lib/scenes";
import { surprise, WAYS } from "@/lib/ways";

export const isWay = (id: string) => Object.values(WAYS).includes(id) || SCENES.some((s) => id === `role-${s.id}`);

// Opens the way to practise that belongs to an address.
export default function WayView({ id, onOpen, onClose }: { id: string; onOpen: (id: string) => void; onClose: () => void }) {
  const [question, setQuestion] = useState(() => surprise());
  const other = () => { setQuestion(surprise(question)); window.scrollTo(0, 0); };
  if (id === WAYS.role) return <RoleList onOpen={onOpen} onClose={onClose} />;
  if (id === WAYS.mistakes) return <MistakesView onClose={onClose} />;
  if (id === WAYS.progress) return <ProgressView onClose={onClose} />;
  if (id === WAYS.again) return <Rounds key={question} question={question} onClose={onClose} onOther={other} />;
  if (id === WAYS.challenge) {
    return (
      <>
        <button className="btn btn-secondary" onClick={onClose}><span aria-hidden="true">←</span> All topics</button>
        <PracticeView key={question} label="30-second challenge" question={question} nextHref={null} level="intermediate" freeTalk={false} seconds={30} surprise back="New challenge" onBack={other} />
      </>
    );
  }
  const scene = SCENES.find((s) => id === `role-${s.id}`);
  return scene ? <RolePlay scene={scene} onClose={() => onOpen(WAYS.role)} /> : null;
}
