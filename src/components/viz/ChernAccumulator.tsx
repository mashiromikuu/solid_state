import { VizFrame } from "./types";

export interface ChernAccumulatorProps {
  title?: string;
  progress?: number;
  cumulative?: Float32Array;
}

export function ChernAccumulator({ title = "ChernAccumulator", progress = 0 }: ChernAccumulatorProps) {
  return <VizFrame subtitle={`scan progress ${(progress * 100).toFixed(0)}%`} title={title} />;
}
