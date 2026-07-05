import { VizFrame } from "./types";

export interface ChernAccumulatorProps {
  title?: string;
  progress?: number;
  cumulative?: Float32Array;
  finalValue?: number | null;
}

export function ChernAccumulator({ title = "ChernAccumulator", progress = 0, cumulative, finalValue }: ChernAccumulatorProps) {
  if (!cumulative || cumulative.length === 0) {
    return <VizFrame subtitle={`scan progress ${(progress * 100).toFixed(0)}%`} title={title} />;
  }

  const visible = Math.max(1, Math.floor(cumulative.length * progress));
  const current = cumulative[visible - 1] ?? 0;
  const maxAbs = Math.max(1, ...Array.from(cumulative, Math.abs));
  const barHeight = Math.min(100, (Math.abs(current) / maxAbs) * 100);

  return (
    <div className="accumulator-viz">
      <div className="accumulator-viz__tube">
        <div
          className={current >= 0 ? "accumulator-viz__fill accumulator-viz__fill--positive" : "accumulator-viz__fill accumulator-viz__fill--negative"}
          style={{ height: `${barHeight}%` }}
        />
      </div>
      <div className="accumulator-viz__readout">
        <strong>{title}</strong>
        <span>scan {(progress * 100).toFixed(0)}%</span>
        <b>{current.toFixed(3)}</b>
        <small>target {finalValue == null ? "gated" : finalValue.toFixed(0)}</small>
      </div>
    </div>
  );
}
