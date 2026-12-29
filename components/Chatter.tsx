// Original hand-drawn style characters. SVG has no background and stays sharp at any size.
const ink = { fill: "none", stroke: "var(--color-ink)", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ACCENT = "var(--bubble, url(#blend))";

export function Waver({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 300" overflow="visible" className={className} aria-hidden="true">
      <g className="c-bubble">
      <path fill={ACCENT} d="M52 20c40-18 130-14 142 22s-28 62-76 58l-30 26 4-31C52 88 24 40 52 20Z" />
      <path {...ink} d="M46 18c42-20 134-12 144 24 9 33-32 62-78 56l-32 27 5-32C48 86 18 38 46 18Z" />
      <text x="117" y="72" textAnchor="middle" fontSize="40" fontWeight="700" fill="var(--color-ink)">Hi!</text>
      </g>
      <path {...ink} d="M99 142c28-2 46 18 45 43s-21 43-47 42-44-20-43-45 19-38 45-40Z" />
      <path {...ink} d="M80 173q4-6 9 0M111 172q4-6 9 0M76 193q23 27 48-1Z" />
      <path {...ink} d="M98 228c2 16 1 34-1 48M97 276l-22 20M97 276l23 19M96 245c-18 6-31 18-37 32" />
      <path className="c-arm" {...ink} d="M98 244c26 3 46-9 58-34M156 210l-3-16M156 210l8-14M156 210l15-6" />
    </svg>
  );
}

export function Listener({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 300" overflow="visible" className={className} aria-hidden="true">
      <g className="c-bubble">
      <path fill={ACCENT} d="M54 34c34-30 138-26 148 14s-30 58-66 56l8 30-34-28C58 106 30 62 54 34Z" />
      <path {...ink} d="M50 30c36-32 142-26 150 16 8 36-30 62-68 58l10 32-36-30C52 108 22 62 50 30Z" />
      {[90, 122, 154].map((x, i) => (
        <circle key={x} className="c-dot" style={{ "--i": i } as React.CSSProperties} cx={x} cy="66" r="7" fill="var(--color-ink)" />
      ))}
      </g>
      <g className="c-head">
      <path {...ink} d="M141 146c27 1 45 19 43 44s-22 41-47 39-42-21-40-45 19-39 44-38Z" />
      <path className="c-blink" {...ink} d="M121 180v2M152 180v2" />
      <path {...ink} d="M122 200q17 16 34 1" />
      {/* headphones: this one is all ears */}
      <path {...ink} d="M100 182c-2-62 86-60 83 4M100 176c-12 0-12 28 1 28ZM183 180c12 1 11 28-2 27Z" />
      </g>
      <path {...ink} d="M140 230c-2 15-1 32 1 46M141 276l-22 19M141 276l23 20M141 246c-22 0-38-10-47-28M141 247c17 7 30 19 35 31" />
    </svg>
  );
}
