import { VizFrame } from "./types";

export interface BandPathPlotProps {
  title?: string;
  energies?: Float32Array;
  pathLabels?: string[];
  selectedIndex?: number;
}

function pathFor(values: number[], width: number, height: number, yMax: number) {
  return values
    .map((value, index) => {
      const x = (index / Math.max(1, values.length - 1)) * width;
      const y = height / 2 - (value / yMax) * (height * 0.42);
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

export function BandPathPlot({ title = "BandPathPlot", energies, pathLabels = ["Gamma", "X", "M", "Gamma"], selectedIndex }: BandPathPlotProps) {
  if (!energies || energies.length < 4) {
    return <VizFrame subtitle={`path ${pathLabels.join(" -> ")}`} title={title} />;
  }

  const points = energies.length / 2;
  const lower = Array.from({ length: points }, (_, index) => energies[index * 2]);
  const upper = Array.from({ length: points }, (_, index) => energies[index * 2 + 1]);
  const yMax = Math.max(1, ...upper.map(Math.abs), ...lower.map(Math.abs));
  const width = 640;
  const height = 280;
  const selectedX = selectedIndex == null ? null : (selectedIndex / Math.max(1, points - 1)) * width;

  return (
    <div className="svg-viz">
      <svg aria-label={title} viewBox={`0 0 ${width} ${height}`}>
        <rect className="plot-bg" height={height} width={width} />
        <line className="plot-axis" x1={0} x2={width} y1={height / 2} y2={height / 2} />
        <path className="band-fill" d={`${pathFor(upper, width, height, yMax)} ${pathFor([...lower].reverse(), width, height, yMax).replace("M", "L")} Z`} />
        <path className="band-line band-line--upper" d={pathFor(upper, width, height, yMax)} />
        <path className="band-line band-line--lower" d={pathFor(lower, width, height, yMax)} />
        {selectedX == null ? null : <line className="plot-cursor" x1={selectedX} x2={selectedX} y1={0} y2={height} />}
      </svg>
      <div className="canvas-viz__label">
        <strong>{title}</strong>
        <span>{pathLabels.join(" -> ")}</span>
      </div>
    </div>
  );
}
