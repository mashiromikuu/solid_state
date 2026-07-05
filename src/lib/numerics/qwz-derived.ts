import {
  berryCurvatureGrid,
  fhsChern,
  qwzD,
  qwzDhat,
  qwzEnergy,
  qwzGap,
  qwzPhase,
  riemannChern,
  solidAngleChern,
  type Band,
  type Vec2,
  type Vec3
} from "./qwz";

export interface BandPathData {
  energies: Float32Array;
  labels: string[];
}

export interface ScalarGridData {
  values: Float32Array;
  gridN: number;
}

export interface CumulativeChernData {
  cumulative: Float32Array;
  finalValue: number;
}

export function normalizedGridN(value: number, min = 33, max = 257) {
  const rounded = Math.max(min, Math.min(max, Math.round(value)));
  return rounded % 2 === 0 ? rounded + 1 : rounded;
}

export function trivialD(kx: number, ky: number, m: number, t = 1): Vec3 {
  return [0, 0, t * (m + 2 + Math.cos(kx) * Math.cos(ky))];
}

function norm(v: Vec3) {
  return Math.hypot(v[0], v[1], v[2]);
}

export function dAt(kx: number, ky: number, m: number, t = 1, model = "qwz"): Vec3 {
  return model === "trivial" ? trivialD(kx, ky, m, t) : qwzD(kx, ky, m, t);
}

export function localEnergy(kx: number, ky: number, m: number, t = 1, model = "qwz") {
  const radius = norm(dAt(kx, ky, m, t, model));
  return { lower: -radius, upper: radius };
}

export function dNormGrid(m: number, gridN = 65, t = 1, model = "qwz"): ScalarGridData {
  const values = new Float32Array(gridN * gridN);
  const dk = (2 * Math.PI) / gridN;
  for (let ix = 0; ix < gridN; ix += 1) {
    for (let iy = 0; iy < gridN; iy += 1) {
      const kx = -Math.PI + (ix + 0.5) * dk;
      const ky = -Math.PI + (iy + 0.5) * dk;
      values[ix * gridN + iy] = norm(dAt(kx, ky, m, t, model));
    }
  }
  return { values, gridN };
}

export function gapGrid(m: number, gridN = 65): ScalarGridData {
  const values = new Float32Array(gridN * gridN);
  const dk = (2 * Math.PI) / gridN;
  for (let ix = 0; ix < gridN; ix += 1) {
    for (let iy = 0; iy < gridN; iy += 1) {
      const kx = -Math.PI + (ix + 0.5) * dk;
      const ky = -Math.PI + (iy + 0.5) * dk;
      values[ix * gridN + iy] = 2 * norm(qwzD(kx, ky, m));
    }
  }
  return { values, gridN };
}

function interpolatePath(points: Vec2[], samplesPerSegment: number): Vec2[] {
  const path: Vec2[] = [];
  for (let segment = 0; segment < points.length - 1; segment += 1) {
    const [x0, y0] = points[segment];
    const [x1, y1] = points[segment + 1];
    for (let index = 0; index < samplesPerSegment; index += 1) {
      const t = index / samplesPerSegment;
      path.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  path.push(points[points.length - 1]);
  return path;
}

export function bandPathData(m: number, t = 1, model = "qwz", samplesPerSegment = 48): BandPathData {
  const labels = ["Gamma", "X", "M", "Gamma"];
  const points = interpolatePath(
    [
      [0, 0],
      [Math.PI, 0],
      [Math.PI, Math.PI],
      [0, 0]
    ],
    samplesPerSegment
  );
  const energies = new Float32Array(points.length * 2);
  points.forEach(([kx, ky], index) => {
    const energy = model === "qwz" ? qwzEnergy(kx, ky, m, t) : localEnergy(kx, ky, m, t, model);
    energies[index * 2] = energy.lower;
    energies[index * 2 + 1] = energy.upper;
  });
  return { energies, labels };
}

export function surfaceEnergySamples(m: number, gridN = 48): Float32Array {
  const values = new Float32Array(gridN * gridN * 2);
  const dk = (2 * Math.PI) / gridN;
  let cursor = 0;
  for (let ix = 0; ix < gridN; ix += 1) {
    for (let iy = 0; iy < gridN; iy += 1) {
      const energy = qwzEnergy(-Math.PI + ix * dk, -Math.PI + iy * dk, m);
      values[cursor] = energy.lower;
      values[cursor + 1] = energy.upper;
      cursor += 2;
    }
  }
  return values;
}

export function cumulativeChern(m: number, gridN = 65, band: Band = "lower"): CumulativeChernData {
  const grid = berryCurvatureGrid(m, gridN, band);
  const dk = (2 * Math.PI) / gridN;
  const cumulative = new Float32Array(gridN);
  let sum = 0;
  for (let ix = 0; ix < gridN; ix += 1) {
    for (let iy = 0; iy < gridN; iy += 1) {
      sum += grid.values[ix * gridN + iy] * dk * dk;
    }
    cumulative[ix] = sum / (2 * Math.PI);
  }
  return { cumulative, finalValue: cumulative[gridN - 1] };
}

export function qwzReadouts(m: number, gridN = 65) {
  const phase = qwzPhase(m, 0.05);
  const gap = qwzGap(m);
  const fhs = fhsChern(m, gridN, "lower", 0.05);
  const riemann = gap.gap < 0.05 ? null : riemannChern(m, gridN);
  const solid = solidAngleChern(m, Math.min(gridN, 65), 0.05);
  return { phase, gap, fhs, riemann, solid };
}

export function dHatAtProbe(kx: number, ky: number, m: number): Vec3 {
  return qwzDhat(kx, ky, m);
}
