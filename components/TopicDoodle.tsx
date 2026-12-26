// One hand-drawn character per topic. The d-* classes are the moving parts (see motion.css).
// They blink on their own, and perform when their card is hovered or their topic is open.
const ink = { fill: "none", stroke: "var(--color-ink)", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const solid = { ...ink, fill: "var(--color-surface)" } as const;
const blend = { fill: "var(--doodle-fill, url(#blend))" } as const;

// Two eyes and a smile, centred on x, y.
function Face({ x, y, smile = "M-8 9q8 8 16 0" }: { x: number; y: number; smile?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="d-blink"><path {...ink} d="M-9 -2v3M9 -2v3" /></g>
      <path {...ink} d={smile} />
    </g>
  );
}

const DRAWINGS: Record<string, React.ReactNode> = {
  // A sun in sunglasses. The rays turn, and it lifts the glasses to peek at you.
  "daily-life": (
    <>
      <g className="d-spin"><path {...ink} d="M60 12v10M60 98v10M12 60h10M98 60h10M26 26l7 7M87 87l7 7M94 26l-7 7M33 87l-7 7" /></g>
      <circle {...blend} cx="63" cy="63" r="27" />
      <circle {...ink} cx="60" cy="60" r="27" />
      <path {...ink} d="M50 57v3M70 57v3" />
      <g className="d-drop" style={{ "--dy": "-15px" } as React.CSSProperties}><path fill="var(--color-ink)" d="M38 50h19v5a9 9 0 0 1-18 0ZM63 50h19l-1 5a9 9 0 0 1-18 0Z" /><path {...ink} d="M36 50h48" /></g>
      <path {...ink} d="M51 72q9 8 18 0" />
    </>
  ),
  // A briefcase that is a little nervous.
  "job-interviews": (
    <g className="d-shiver">
      <rect {...blend} x="23" y="43" width="82" height="56" rx="9" />
      <rect {...ink} x="18" y="38" width="82" height="56" rx="9" />
      <path {...ink} d="M44 38v-8q0-6 6-6h18q6 0 6 6v8" />
      <Face x={59} y={62} smile="M-9 11q4-5 8 0t9 0" />
      <path {...ink} d="M40 94l-5 14M78 94l5 14" />
      <path className="d-sweat" {...solid} strokeWidth="3" d="M107 24c6 8 6 13 0 13s-6-5 0-13Z" />
    </g>
  ),
  // A coffee mug, steaming.
  workplace: (
    <>
      <g className="d-steam"><path {...ink} d="M42 34q-6-7 0-13t0-12" /><path {...ink} d="M58 34q-6-7 0-13t0-12" /><path {...ink} d="M74 34q-6-7 0-13t0-12" /></g>
      <g className="d-tilt">
        <path {...blend} d="M29 48h62v40q0 16-16 16H45q-16 0-16-16Z" />
        <path {...ink} d="M25 44h62v40q0 16-16 16H41q-16 0-16-16ZM87 54h8q12 0 12 13T95 80h-8" />
        <Face x={56} y={66} />
      </g>
    </>
  ),
  // A telephone that will not stop ringing.
  "client-meetings": (
    <>
      <path className="d-flash" {...ink} d="M14 30l-6-8M106 30l6-8M24 20l-3-9M96 20l3-9" />
      <path {...blend} d="M37 54h54l12 50H25Z" />
      <path {...ink} d="M33 50h54l12 50H21Z" />
      <Face x={60} y={72} />
      <g className="d-ring"><path {...solid} d="M16 46q-2-22 44-22t44 22q0 7-8 7H86q-7 0-7-8 0-5-19-5t-19 5q0 8-7 8H24q-8 0-8-7Z" /></g>
    </>
  ),
  // A round little plane.
  travel: (
    <>
      <path className="d-wind" {...ink} d="M4 46h14M0 62h12M6 78h12" />
      <g className="d-fly">
        <path {...blend} d="M30 50h50q28 0 32 18-4 16-32 16H46q-14 0-20-34Z" />
        <path {...ink} d="M26 46h50q28 0 32 18-4 16-32 16H42q-14 0-20-34L18 26h10l12 20" />
        <path {...solid} d="M46 66h22L50 100H38Z" />
        <g className="d-blink"><path {...ink} d="M80 56v3M94 57v3" /></g>
        <path {...ink} d="M82 67q6 5 11 0" />
      </g>
    </>
  ),
  // A pizza slice, dripping with charm.
  "food-and-shopping": (
    <g className="d-swing">
      <path {...blend} d="M21 38q42-22 84 0L65 108Z" />
      <path {...ink} d="M17 34q42-22 84 0L60 104Z" />
      <path {...solid} d="M12 36q-3-9 6-13 41-18 82 0 9 4 6 13-3 6-10 3-37-14-74 0-7 3-10-3Z" />
      <Face x={59} y={56} />
      <path className="d-drip" {...ink} d="M78 74v14" />
    </g>
  ),
  // A robot with an excitable antenna.
  technology: (
    <>
      <g className="d-wobble"><path {...ink} d="M60 34V18" /><circle {...solid} cx="60" cy="13" r="6" /></g>
      <rect {...blend} x="27" y="39" width="74" height="56" rx="14" />
      <rect {...ink} x="22" y="34" width="74" height="56" rx="14" />
      <path {...ink} d="M22 54h-9v16h9M96 54h9v16h-9M44 90v14M74 90v14" />
      <g className="d-look"><circle cx="46" cy="56" r="6" fill="var(--color-ink)" /><circle cx="73" cy="56" r="6" fill="var(--color-ink)" /></g>
      <path {...ink} d="M42 74h34M53 70v8M65 70v8" />
    </>
  ),
  // A book in reading glasses.
  education: (
    <>
      <path {...blend} d="M65 44q-20-14-46-8v58q26-6 46 8 20-14 46-8V36q-26-6-46 8Z" />
      <path {...ink} d="M60 40q-20-14-46-8v58q26-6 46 8 20-14 46-8V32q-26-6-46 8ZM60 40v14M60 84v14" />
      <path className="d-page" {...ink} d="M60 40q16-24 36-22v14" />
      <g className="d-drop"><circle {...solid} cx="42" cy="58" r="12" /><circle {...solid} cx="78" cy="58" r="12" /><path {...ink} d="M54 58q6-5 12 0" /></g>
      <g className="d-blink" style={{ transformOrigin: "60px 58px" }}><path {...ink} d="M43 57v3M77 57v3" /></g>
      <path {...ink} d="M52 74q8 7 16 0" />
    </>
  ),
  // Two balloons at a party.
  social: (
    <>
      <g className="d-float">
        <ellipse {...blend} cx="46" cy="46" rx="25" ry="29" />
        <ellipse {...ink} cx="42" cy="42" rx="25" ry="29" />
        <path {...ink} d="M42 71l-5 7h10ZM42 78q10 14 16 32" />
        <Face x={42} y={40} />
      </g>
      <g className="d-float d-late">
        <ellipse {...solid} cx="86" cy="54" rx="20" ry="24" />
        <path {...ink} d="M86 78l-5 6h10ZM86 84q-12 10-28 26" />
        <Face x={86} y={52} smile="M-5 8a5 5 0 0 0 10 0Z" />
      </g>
    </>
  ),
  // A microphone that loves attention.
  "public-speaking": (
    <>
      <path className="d-flash" {...ink} d="M22 26l-9-6M18 46H7M98 26l9-6M102 46h11" />
      <g className="d-tilt">
        <rect {...blend} x="40" y="14" width="48" height="62" rx="24" />
        <rect {...ink} x="36" y="10" width="48" height="62" rx="24" />
        <Face x={60} y={36} smile="M-8 8h16q-1 11-8 11t-8-11Z" />
        <path {...ink} d="M26 52q0 32 34 32t34-32M60 84v22M42 108h36" />
      </g>
    </>
  ),
};

export default function TopicDoodle({ id, className = "" }: { id: string; className?: string }) {
  return <svg viewBox="0 0 120 120" className={`doodle ${className}`} aria-hidden="true">{DRAWINGS[id]}</svg>;
}
