export function GapMeter({ value }: { value?: number }) {
  const gap = value ?? 0;
  const width = value == null ? 4 : Math.max(4, Math.min(100, gap * 50));
  const state = value == null ? "pending" : gap < 0.05 ? "critical" : gap < 0.25 ? "near" : "open";
  return (
    <div className={`gap-meter gap-meter--${state}`} aria-label="GapMeter">
      <span>GapMeter</span>
      <div className="gap-meter__track">
        <div className="gap-meter__bar" style={{ width: `${width}%` }} />
      </div>
      <strong>{value == null ? "pending" : gap.toFixed(3)}</strong>
    </div>
  );
}
