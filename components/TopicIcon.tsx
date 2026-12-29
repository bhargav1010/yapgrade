import type { Topic } from "@/lib/topics";

export default function TopicIcon({ topic, className = "" }: { topic: Topic; className?: string }) {
  return <span className={`glyph ${className}`} aria-hidden="true"><span className="glyph-char">{topic.icon}</span></span>;
}
