import type { ContentSlot } from "@/demos/schema";

export function FormulaCard({ slot }: { slot: ContentSlot }) {
  return (
    <details className="formula-card" open={slot.defaultExpanded}>
      <summary>{slot.title}</summary>
      <p>{slot.summary}</p>
      <span className="slot-pill">MDX-ready</span>
    </details>
  );
}
