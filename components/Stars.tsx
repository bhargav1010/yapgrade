const STAR = "M12 2.500l2.900 6.100 6.600.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.9Z";

export default function Stars({ earned, of = 3, className = "" }: { earned: number; of?: number; className?: string }) {
  return (
    <span className="inline-flex gap-1" role="img" aria-label={`${earned} of ${of} stars`}>
      {Array.from({ length: of }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={`star ${i < earned ? "star-on" : ""} ${className}`} style={{ "--i": i } as React.CSSProperties}><path d={STAR} /></svg>
      ))}
    </span>
  );
}
