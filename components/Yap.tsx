// Yap, your coach: a small badge with a voice wave. Add "is-talking" and the wave moves (see motion.css).
export default function Yap({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="var(--color-ink)" />
      {[8, 16, 24, 14, 6].map((height, i) => (
        <rect key={i} className="yap-bar" style={{ "--i": i } as React.CSSProperties} x={9.500 + i * 6.500} y={24 - height / 2} width="3" height={height} rx="1.500" fill={i === 2 ? "var(--color-accent)" : "#fff"} />
      ))}
    </svg>
  );
}
