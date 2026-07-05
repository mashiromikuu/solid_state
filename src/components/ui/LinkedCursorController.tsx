export interface LinkedCursorState {
  kind: "k-point" | "energy-state" | "real-space-site" | "phase-axis";
  label: string;
}

export function LinkedCursorController({ cursor }: { cursor?: LinkedCursorState }) {
  return (
    <div className="linked-cursor" aria-label="LinkedCursorController">
      <span>Linked cursor</span>
      <strong>{cursor?.label ?? "idle"}</strong>
    </div>
  );
}
