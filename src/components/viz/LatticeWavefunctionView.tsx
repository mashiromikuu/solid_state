import { VizFrame } from "./types";

export interface LatticeWavefunctionViewProps {
  title?: string;
  amplitudes?: Float32Array;
  phases?: Float32Array;
  width?: number;
}

export function LatticeWavefunctionView({ title = "LatticeWavefunctionView", width = 40 }: LatticeWavefunctionViewProps) {
  return <VizFrame subtitle={`wavefunction strip shell · W=${width}`} title={title} />;
}
