// The Yapgrade app icon: a "Y" standing in for the tallest bar of a voice wave.
export default function Logo({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="var(--color-primary)" />
      <g fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="#fff" d="M15 13 21 23l6-10M21 23v12" />
        <g stroke="var(--color-accent)">
          <path className="logo-bar" d="M8 20v8" />
          <path className="logo-bar" d="M33.5 18.5v11" />
          <path className="logo-bar" d="M40 23.5v1" />
        </g>
      </g>
    </svg>
  );
}
