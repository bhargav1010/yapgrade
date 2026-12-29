// The title of a group of cards: its colour, its name and how many are in it. It stays in view while you scroll past them.
export default function GroupHeading({ name, count, unit }: { name: string; count: number; unit: string }) {
  return (
    <div className="topic-heading">
      <h3 className="text-xl">{name}</h3>
      <span className="text-muted">{count} {count === 1 ? unit : `${unit}s`}</span>
    </div>
  );
}
