"use client";

import { useState } from "react";

const [W, H, LEFT, RIGHT, TOP, BOTTOM] = [440, 190, 34, 14, 14, 26];
type Point = { label: string; value: number };

// One line, with the newest value in large type. Point at the chart, or use the arrow keys, to read the others.
export default function LineChart({ title, unit, about, points, band }: { title: string; unit: string; about: string; points: Point[]; band?: number[] }) {
  const [at, setAt] = useState<number | null>(null);
  if (points.length === 0) return null;
  const highest = Math.max(...points.map((p) => p.value), band?.[1] ?? 0, 4);
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 200].find((s) => highest / s <= 4) ?? 500;
  const top = Math.ceil(highest / step) * step;
  const x = (i: number) => (points.length === 1 ? (LEFT + W - RIGHT) / 2 : LEFT + 6 + (i / (points.length - 1)) * (W - LEFT - RIGHT - 12));
  const y = (value: number) => H - BOTTOM - (value / top) * (H - TOP - BOTTOM);
  const last = points.length - 1;
  const shown = points[at ?? last] ?? points[last];
  const move = (by: number) => setAt((i) => Math.max(0, Math.min(last, (i ?? last) + by)));

  function follow(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const place = ((e.clientX - box.left) / box.width) * W;
    setAt(points.reduce((best, _, i) => (Math.abs(x(i) - place) < Math.abs(x(best) - place) ? i : best), 0));
  }

  return (
    <section className="card p-5">
      <h2 className="text-xl">{title}</h2>
      <p className="mt-1"><span className="text-3xl font-bold">{shown.value}</span> <span className="text-muted">{unit}, {at === null || at === last ? "last time" : shown.label}</span></p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full touch-pan-y" role="img" tabIndex={0} aria-label={`${title}, ${unit}: ${points.map((p) => `${p.label} ${p.value}`).join(", ")}`}
        onPointerMove={follow} onPointerDown={follow} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}>
        {band && <rect x={LEFT} width={W - LEFT - RIGHT} y={y(band[1])} height={y(band[0]) - y(band[1])} fill="var(--color-soft)" />}
        {Array.from({ length: top / step + 1 }, (_, i) => i * step).map((v) => (
          <g key={v}>
            <line x1={LEFT} x2={W - RIGHT} y1={y(v)} y2={y(v)} stroke="var(--color-line)" />
            <text x={LEFT - 8} y={y(v) + 4} textAnchor="end" fontSize="13" fill="var(--color-muted)">{v}</text>
          </g>
        ))}
        {at !== null && <line x1={x(at)} x2={x(at)} y1={TOP} y2={H - BOTTOM} stroke="var(--color-edge)" />}
        <polyline points={points.map((p, i) => `${x(i)},${y(p.value)}`).join(" ")} fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={x(at ?? last)} cy={y(shown.value)} r="5" fill="var(--color-primary)" stroke="var(--color-surface)" strokeWidth="2" />
        <text x={x(0)} y={H - 6} textAnchor={points.length === 1 ? "middle" : "start"} fontSize="13" fill="var(--color-muted)">{points[0].label}</text>
        {last > 0 && points[last].label !== points[0].label && <text x={x(last)} y={H - 6} textAnchor="end" fontSize="13" fill="var(--color-muted)">{points[last].label}</text>}
      </svg>
      <p className="mt-2 text-muted">{about}</p>
    </section>
  );
}
