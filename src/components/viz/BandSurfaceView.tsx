import { VizFrame } from "./types";

export interface BandSurfaceViewProps {
  title?: string;
  resolution?: number;
  energies?: Float32Array;
  gapPoint?: { x: number; y: number; label: string };
}

export function BandSurfaceView({ title = "BandSurfaceView", resolution = 96, energies, gapPoint }: BandSurfaceViewProps) {
  if (!energies || energies.length === 0) {
    return <VizFrame subtitle={`surface shell · ${resolution} samples`} title={title} />;
  }

  const samples = Array.from({ length: Math.min(80, energies.length) }, (_, index) => energies[Math.floor((index / 80) * energies.length)]);
  const max = Math.max(1, ...samples.map((value) => Math.abs(value)));

  return (
    <div className="surface-viz">
      <svg aria-label={title} viewBox="0 0 640 320">
        <rect className="plot-bg" height="320" width="640" />
        {samples.map((value, index) => {
          const x = 20 + index * 7.5;
          const y = 160 - (value / max) * 110 + Math.sin(index / 7) * 24;
          return <circle className={value >= 0 ? "surface-dot surface-dot--upper" : "surface-dot surface-dot--lower"} cx={x} cy={y} key={`${index}-${value}`} r="3" />;
        })}
        {gapPoint ? (
          <g>
            <line className="plot-cursor" x1={gapPoint.x} x2={gapPoint.x} y1={80} y2={240} />
            <text className="plot-label" x={gapPoint.x + 8} y={96}>{gapPoint.label}</text>
          </g>
        ) : null}
      </svg>
      <div className="canvas-viz__label">
        <strong>{title}</strong>
        <span>{resolution} samples · projected surface</span>
      </div>
    </div>
  );
}
