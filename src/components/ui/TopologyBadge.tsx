export function TopologyBadge({ value = "pending", state = "topological" }: { value?: string; state?: "topological" | "trivial" | "critical" }) {
  return (
    <div className={`topology-badge topology-badge--${state}`} aria-label={`TopologyBadge ${value}`}>
      <span>C</span>
      <strong>{value}</strong>
    </div>
  );
}
