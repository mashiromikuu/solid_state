import { VizFrame } from "./types";

export interface BandSurfaceViewProps {
  title?: string;
  resolution?: number;
  energies?: Float32Array;
}

export function BandSurfaceView({ title = "BandSurfaceView", resolution = 96 }: BandSurfaceViewProps) {
  return <VizFrame subtitle={`three.js surface shell · ${resolution} samples`} title={title} />;
}
