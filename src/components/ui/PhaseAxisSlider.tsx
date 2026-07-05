export function PhaseAxisSlider({ value = 1 }: { value?: number }) {
  return (
    <div className="phase-axis" aria-label="PhaseAxisSlider">
      <span>C=0</span>
      <span>C=+1</span>
      <span>C=-1</span>
      <span>C=0</span>
      <input aria-label="m phase axis" defaultValue={value} max={4} min={-4} step={0.01} type="range" />
    </div>
  );
}
