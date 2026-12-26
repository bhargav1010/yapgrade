// A small party when something goes really well.
export default function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => (
        <i key={i} style={{ "--i": i % 13, "--x": (i * 37) % 100 } as React.CSSProperties} />
      ))}
    </div>
  );
}
