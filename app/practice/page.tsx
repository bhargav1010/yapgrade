import { notFound } from "next/navigation";
import { Suspense } from "react";
import PracticeView from "@/components/PracticeView";
import { LEVELS } from "@/lib/levels";
import { TOPICS } from "@/lib/topics";

// Route "/practice". The query string says which question to show
// (like ActivatedRoute.queryParams, but passed in as a prop).
export default function PracticePage({ searchParams }: PageProps<"/practice">) {
  // The query string is only known at request time. Next.js shows the fallback
  // until it is read (like an *ngIf with a loading template around async data).
  return (
    <Suspense fallback={<p className="text-muted">Loading question…</p>}>
      <Practice searchParams={searchParams} />
    </Suspense>
  );
}

async function Practice({ searchParams }: Pick<PageProps<"/practice">, "searchParams">) {
  const { topic, q, level, ask } = await searchParams;
  const levelId = LEVELS.find((l) => l.id === level)?.id ?? "intermediate";

  // A question that Yap, the chat buddy, made for you.
  if (typeof ask === "string" && ask.trim()) {
    const custom = ask.trim().slice(0, 200);
    return <PracticeView key={custom} label="Made for you" question={custom} nextHref={null} level={levelId} freeTalk={false} />;
  }

  // Free talk lives on the home screen; this page is for topic questions.
  const found = TOPICS.find((t) => t.id === topic);
  const index = Number(q ?? 0);
  if (!found || !found.questions[index]) notFound();
  const label = `${found.name}, question ${index + 1} of ${found.questions.length}`;
  const question = found.questions[index];
  const nextHref = `/practice?topic=${found.id}&q=${(index + 1) % found.questions.length}`;

  // A new key gives a fresh component, so the old transcript does not carry over.
  return <PracticeView key={question} label={label} topic={found} question={question} nextHref={nextHref} level={levelId} freeTalk={false} />;
}
