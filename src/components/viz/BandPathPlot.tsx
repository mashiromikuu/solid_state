import { VizFrame } from "./types";

export interface BandPathPlotProps {
  title?: string;
  energies?: Float32Array;
  pathLabels?: string[];
}

export function BandPathPlot({ title = "BandPathPlot", pathLabels = ["Gamma", "X", "M", "Gamma"] }: BandPathPlotProps) {
  return <VizFrame subtitle={`path ${pathLabels.join(" -> ")}`} title={title} />;
}
