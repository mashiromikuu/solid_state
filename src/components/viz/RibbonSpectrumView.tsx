import { VizFrame } from "./types";

export interface RibbonSpectrumViewProps {
  title?: string;
  energies?: Float32Array;
  edgeTags?: Int8Array;
  ghostPrevious?: boolean;
}

export function RibbonSpectrumView({ title = "RibbonSpectrumView", ghostPrevious = false }: RibbonSpectrumViewProps) {
  return <VizFrame subtitle={`Canvas2D spectrum shell · ghost=${ghostPrevious}`} title={title} />;
}
