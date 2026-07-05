import { VizFrame } from "./types";

export interface BZHeatmapProps {
  title?: string;
  values?: Float32Array;
  gridSize?: number;
  colorMap?: "diverging" | "cyclic" | "sequential";
  shaderReady?: boolean;
}

export function BZHeatmap({ title = "BZHeatmap", gridSize = 0, colorMap = "diverging", shaderReady = true }: BZHeatmapProps) {
  return <VizFrame subtitle={`${gridSize || "N"} x ${gridSize || "N"} · ${colorMap} · shaderReady=${shaderReady}`} title={title} />;
}
