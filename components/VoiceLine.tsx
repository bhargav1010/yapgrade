import type { Voice } from "@/lib/modulation";

const [W, H, POINTS] = [640, 130, 200];

// Fewer points for a long recording: each one is the middle of the notes around it.
function shorten(line: (number | null)[]): (number | null)[] {
  const from = line.findIndex((v) => v !== null);
  const used = line.slice(from, line.findLastIndex((v) => v !== null) + 1);
  const size = Math.max(1, used.length / POINTS);
  return Array.from({ length: Math.ceil(used.length / size) }, (_, i) => {
    const near = used.slice(Math.floor(i * size), Math.max(Math.floor(i * size) + 1, Math.floor((i + 1) * size))).filter((v) => v !== null);
    return near.length ? near.sort((a, b) => a - b)[near.length >> 1] : null;
  });
}

// The melody of a voice: higher on the picture is a higher note. With Yap's line too, both are drawn from start to end, whatever their length.
export default function VoiceLine({ mine, yap }: { mine?: Voice; yap?: Voice | null }) {
  const lines = [...(yap ? [{ of: yap, name: "Yap", colour: "#b45309" }] : []), ...(mine ? [{ of: mine, name: "You", colour: "var(--color-primary)" }] : [])].map((l) => ({ ...l, points: shorten(l.of.line) }));
  // Never closer than this, so a flat voice also looks flat.
  const reach = Math.max(7, ...lines.flatMap((l) => l.points.map((v) => Math.abs(v ?? 0))));
  const path = (points: (number | null)[]) => {
    let d = "";
    points.forEach((v, i) => {
      if (v === null) return;
      const at = `${((i / Math.max(1, points.length - 1)) * (W - 8) + 4).toFixed(1)} ${(H / 2 - (v / reach) * (H / 2 - 8)).toFixed(1)}`;
      d += points[i - 1] == null ? `M${at}h.1` : `L${at}`;
    });
    return d;
  };
  return (
    <figure className="text-left">
      {lines.length > 1 && (
        <figcaption className="mb-1 flex gap-5">
          {[...lines].reverse().map((l) => <span key={l.name} className="flex items-center gap-2"><i className="h-1 w-6 rounded-full" style={{ background: l.colour }} />{l.name}</span>)}
        </figcaption>
      )}
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-control bg-soft" role="img" aria-label={lines.map((l) => `${l.name}: ${l.of.movement} steps between low and high notes`).join(". ")}>
        <line x1="0" x2={W} y1={H / 2} y2={H / 2} stroke="#cbd5e1" strokeDasharray="4 6" />
        {lines.map((l) => <path key={l.name} d={path(l.points)} className="melody" fill="none" stroke={l.colour} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" />)}
      </svg>
    </figure>
  );
}
