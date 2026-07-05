import { VizFrame } from "./types";

export interface BlochSphereViewProps {
  title?: string;
  vector?: [number, number, number];
  meshPoints?: Float32Array;
}

export function BlochSphereView({ title = "BlochSphereView", vector }: BlochSphereViewProps) {
  const label = vector ? `d-hat=(${vector.map((v) => v.toFixed(2)).join(", ")})` : "three.js shell";
  return <VizFrame subtitle={label} title={title} />;
}
