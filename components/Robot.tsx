// Yap, the chat robot. Drawn in the same hand as the two people on the home screen.
const ink = { fill: "none", stroke: "var(--color-ink)", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export default function Robot({ className = "", whole = false }: { className?: string; whole?: boolean }) {
  return (
    <svg viewBox={whole ? "0 0 160 200" : "20 4 120 100"} overflow="visible" className={`robot ${className}`} aria-hidden="true">
      {whole && (
        <>
          <path {...ink} d="M66 100v12M94 100v12M62 164v22h-12M98 164v22h12M48 122c-14 6-20 16-20 30" />
          <path className="bot-arm" {...ink} d="M112 124c16-2 26-12 30-28M142 96l-8-10M142 96l2-13M142 96l11-6" />
          <rect x="53" y="117" width="64" height="52" rx="12" fill="url(#blend)" />
          <rect {...ink} x="48" y="112" width="64" height="52" rx="12" />
          <path {...ink} d="M66 138h28M66 150h16" />
        </>
      )}
      <g className="bot-head">
        <g className="bot-antenna"><path {...ink} d="M80 34V20" /><circle cx="80" cy="14" r="6" {...ink} fill="url(#blend)" /></g>
        <rect x="39" y="39" width="92" height="66" rx="18" fill="url(#blend)" />
        <rect {...ink} x="34" y="34" width="92" height="66" rx="18" />
        <path {...ink} d="M34 56h-8v20h8M126 56h8v20h-8" />
        <g className="bot-eyes"><circle cx="62" cy="62" r="7" fill="var(--color-ink)" /><circle cx="98" cy="62" r="7" fill="var(--color-ink)" /></g>
        <path {...ink} d="M66 80q14 11 28 0" />
      </g>
    </svg>
  );
}
