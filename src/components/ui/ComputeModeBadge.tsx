import type { ComputeMode } from "@/demos/schema";

const labels: Record<ComputeMode, string> = {
  inline: "L1 inline",
  worker: "L2 worker",
  precomputed: "L3 precomputed",
  remote: "L4 remote"
};

export function ComputeModeBadge({ modes }: { modes: ComputeMode[] }) {
  return (
    <div className="badge-row" aria-label="compute modes">
      {modes.map((mode) => (
        <span className={`compute-badge compute-badge--${mode}`} key={mode}>
          {labels[mode]}
        </span>
      ))}
    </div>
  );
}
