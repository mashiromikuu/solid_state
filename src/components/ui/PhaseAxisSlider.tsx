export function PhaseAxisSlider({
  value = 1,
  onChange
}: {
  value?: number;
  onChange?: (value: number) => void;
}) {
  return (
    <div className="phase-axis" aria-label="PhaseAxisSlider">
      <span>C=0</span>
      <span>C=+1</span>
      <span>C=-1</span>
      <span>C=0</span>
      <input
        aria-label="m phase axis"
        max={4}
        min={-4}
        onChange={(event) => onChange?.(Number(event.currentTarget.value))}
        step={0.01}
        type="range"
        value={value}
      />
    </div>
  );
}
