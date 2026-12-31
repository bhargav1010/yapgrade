// Slow voice waves along the bottom of the welcome panel. Each line repeats every 360 units, so sliding it by half its width never shows a seam.
const wave = (height: number) => {
  let d = "M0 60";
  for (let x = 0; x < 2880; x += 360) d += `q90 ${-height} 180 0t180 0`;
  return d;
};

export default function Waves() {
  return (
    <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="waves" aria-hidden="true" fill="none" stroke="currentColor">
      {[70, 44, 24].map((height, i) => <path key={height} d={wave(height)} strokeWidth={3 - i * 0.8} vectorEffect="non-scaling-stroke" opacity={0.8 - i * 0.25} style={{ "--i": i } as React.CSSProperties} />)}
    </svg>
  );
}
