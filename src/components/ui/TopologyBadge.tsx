export function TopologyBadge({
  value = "pending",
  state = "topological",
  detail
}: {
  value?: string | number | null;
  state?: "topological" | "trivial" | "critical";
  detail?: string;
}) {
  return (
    <div className={`topology-badge topology-badge--${state}`} aria-label={`TopologyBadge ${value}`}>
      <span>C</span>
      <strong>{value ?? "gated"}</strong>
      {detail ? <small>{detail}</small> : null}
    </div>
  );
}
