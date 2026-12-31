"use client";

import { useState } from "react";
import { TECHNIQUE_IDS, TECHNIQUES, type TechniqueId } from "@/lib/techniques";

// The steps of your answer, in view while you speak. Yap picks a technique for the question, and you can change it.
export default function Plan({ technique, onChange }: { technique: TechniqueId | null; onChange: (id: TechniqueId | null) => void }) {
  const [open, setOpen] = useState(false);
  const plan = technique && TECHNIQUES[technique];
  const pick = (id: TechniqueId | null) => { onChange(id); setOpen(false); };

  return (
    <section aria-label="Plan your answer" className={`mx-auto mt-5 max-w-2xl text-left ${plan || open ? "card p-4 sm:p-5" : ""}`}>
      <div className={`flex items-center gap-3 ${plan || open ? "justify-between" : "justify-center"}`}>
        {plan ? <p className="min-w-0"><span className="text-muted">Technique to use: </span><b className="text-lg">{plan.name}</b><span className="block text-sm text-muted">Good for: {plan.use.toLowerCase()}</span></p> : open && <b className="text-lg">Plan your answer</b>}
        <button type="button" className="btn btn-secondary shrink-0" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : plan ? "Change" : "Plan your answer"}</button>
      </div>

      {open ? (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {TECHNIQUE_IDS.map((id) => (
            <li key={id}><Choice name={TECHNIQUES[id].name} use={TECHNIQUES[id].use} chosen={id === technique} onClick={() => pick(id)} /></li>
          ))}
          <li className="sm:col-span-2"><Choice name="No plan" use="Just talk" chosen={!technique} onClick={() => pick(null)} /></li>
        </ul>
      ) : plan && (
        <ol key={technique} className="mt-3 grid gap-x-5 gap-y-2 border-t border-line pt-3 sm:grid-cols-2">
          {plan.steps.map((step, i) => (
            <li key={step.name} className="flex gap-3">
              <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
              <span className="min-w-0"><b>{step.name}</b> <span className="text-muted sm:block">{step.ask}</span></span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Choice({ name, use, chosen, onClick }: { name: string; use: string; chosen: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={chosen} onClick={onClick}
      className={`h-full min-h-11 w-full rounded-control border px-3 py-2 text-left ${chosen ? "border-primary bg-tint" : "border-line hover:border-primary hover:bg-tint"}`}>
      <b>{name}</b><span className="block text-sm text-muted">{use}</span>
    </button>
  );
}
