export function GapMeter({ value }: { value?: number }) {
  const gap = value ?? 0;
  const width = Math.max(4, Math.min(100, gap * 50));
  return (
    <div className="gap-meter" aria-label="GapMeter">
      <span>GapMeter</span>
      <div className="gap-meter__track">
        <div className="gap-meter__bar" style={{ width: `${width}%` }} />
      </div>
      <strong>{value == null ? "pending" : gap.toFixed(3)}</strong>
    </div>
  );
}
