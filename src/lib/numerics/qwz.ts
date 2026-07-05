export type Vec2 = readonly [number, number];
export type Vec3 = readonly [number, number, number];
export type Band = "lower" | "upper";

export interface Complex {
  re: number;
  im: number;
}

export interface QwzGapInfo {
  gap: number;
  halfGap: number;
  argmin: { label: "Gamma" | "X" | "Y" | "M"; k: Vec2 }[];
}

export interface QwzPhaseInfo {
  chern: -1 | 0 | 1 | null;
  label: "topological" | "trivial" | "critical";
  nearestCritical: -2 | 0 | 2;
  gap: number;
}

export interface BerryGridResult {
  values: Float32Array;
  gridN: number;
  band: Band;
  integralOver2Pi: number;
  peak: { value: number; k: Vec2 };
}

export interface ChernSummary {
  riemann: number | null;
  fhs: number | null;
  solidAngle: number | null;
  reason?: string;
}

const TAU = Math.PI * 2;
const CRITICAL_M = [-2, 0, 2] as const;
const HIGH_SYMMETRY = [
  { label: "Gamma" as const, k: [0, 0] as Vec2, massOffset: 2 },
  { label: "X" as const, k: [Math.PI, 0] as Vec2, massOffset: 0 },
  { label: "Y" as const, k: [0, Math.PI] as Vec2, massOffset: 0 },
  { label: "M" as const, k: [Math.PI, Math.PI] as Vec2, massOffset: -2 }
];

function dot(a: Vec3, b: Vec3) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
}

function vecSub(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function vecScale(a: Vec3, scale: number): Vec3 {
  return [a[0] * scale, a[1] * scale, a[2] * scale];
}

function norm(a: Vec3) {
  return Math.hypot(a[0], a[1], a[2]);
}

function normalize(a: Vec3): Vec3 {
  const length = norm(a);
  if (length === 0) {
    return [Number.NaN, Number.NaN, Number.NaN];
  }
  return [a[0] / length, a[1] / length, a[2] / length];
}

function c(re: number, im = 0): Complex {
  return { re, im };
}

function cConj(a: Complex): Complex {
  return c(a.re, -a.im);
}

function cMul(a: Complex, b: Complex): Complex {
  return c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
}

function cAbs(a: Complex) {
  return Math.hypot(a.re, a.im);
}

function cNormalize(a: Complex): Complex {
  const length = cAbs(a);
  return length === 0 ? c(1, 0) : c(a.re / length, a.im / length);
}

function cArg(a: Complex) {
  return Math.atan2(a.im, a.re);
}

function spinorInner(a: readonly [Complex, Complex], b: readonly [Complex, Complex]): Complex {
  return [
    cMul(cConj(a[0]), b[0]),
    cMul(cConj(a[1]), b[1])
  ].reduce((sum, value) => c(sum.re + value.re, sum.im + value.im), c(0, 0));
}

function lowerBandSpinor(kx: number, ky: number, m: number): readonly [Complex, Complex] {
  const [dx, dy, dz] = qwzD(kx, ky, m);
  const r = Math.hypot(dx, dy, dz);

  if (r === 0) {
    return [c(Number.NaN), c(Number.NaN)];
  }

  if (Math.abs(r + dz) > 1e-12) {
    const a = c(-dx / (r + dz), dy / (r + dz));
    const b = c(1, 0);
    const length = Math.hypot(cAbs(a), 1);
    return [c(a.re / length, a.im / length), c(b.re / length, b.im / length)];
  }

  const a = c(1, 0);
  const b = c(-dx / (r - dz), -dy / (r - dz));
  const length = Math.hypot(1, cAbs(b));
  return [c(a.re / length, a.im / length), c(b.re / length, b.im / length)];
}

export function qwzD(kx: number, ky: number, m: number, t = 1): Vec3 {
  return [t * Math.sin(kx), t * Math.sin(ky), t * (m + Math.cos(kx) + Math.cos(ky))];
}

export function qwzEnergy(kx: number, ky: number, m: number, t = 1): { lower: number; upper: number } {
  const radius = norm(qwzD(kx, ky, m, t));
  return { lower: -radius, upper: radius };
}

export function qwzGap(m: number, t = 1, tolerance = 1e-12): QwzGapInfo {
  const halfGap = Math.min(...HIGH_SYMMETRY.map((point) => Math.abs(t * (m + point.massOffset))));
  const argmin = HIGH_SYMMETRY.filter((point) => Math.abs(Math.abs(t * (m + point.massOffset)) - halfGap) <= tolerance).map(
    (point) => ({ label: point.label, k: point.k })
  );

  return { gap: 2 * halfGap, halfGap, argmin };
}

export function qwzPhase(m: number, gapTolerance = 1e-6): QwzPhaseInfo {
  const gap = qwzGap(m).gap;
  const nearestCritical = CRITICAL_M.reduce((best, point) => (Math.abs(m - point) < Math.abs(m - best) ? point : best), -2);

  if (gap < gapTolerance) {
    return { chern: null, label: "critical", nearestCritical, gap };
  }

  if (Math.abs(m) > 2) {
    return { chern: 0, label: "trivial", nearestCritical, gap };
  }

  if (m > 0) {
    return { chern: -1, label: "topological", nearestCritical, gap };
  }

  return { chern: 1, label: "topological", nearestCritical, gap };
}

export function qwzDhat(kx: number, ky: number, m: number): Vec3 {
  return normalize(qwzD(kx, ky, m));
}

export function berryCurvatureAt(kx: number, ky: number, m: number, band: Band = "lower", h = 1e-3): number {
  const n = qwzDhat(kx, ky, m);
  const dnx = vecScale(vecSub(qwzDhat(kx + h, ky, m), qwzDhat(kx - h, ky, m)), 1 / (2 * h));
  const dny = vecScale(vecSub(qwzDhat(kx, ky + h, m), qwzDhat(kx, ky - h, m)), 1 / (2 * h));
  const lowerCurvature = 0.5 * dot(n, cross(dnx, dny));
  return band === "lower" ? lowerCurvature : -lowerCurvature;
}

export function berryCurvatureGrid(m: number, gridN = 129, band: Band = "lower"): BerryGridResult {
  const values = new Float32Array(gridN * gridN);
  const dk = TAU / gridN;
  let sum = 0;
  let peakAbs = -Infinity;
  let peak = { value: 0, k: [0, 0] as Vec2 };

  for (let ix = 0; ix < gridN; ix += 1) {
    for (let iy = 0; iy < gridN; iy += 1) {
      const kx = -Math.PI + (ix + 0.5) * dk;
      const ky = -Math.PI + (iy + 0.5) * dk;
      const value = berryCurvatureAt(kx, ky, m, band);
      values[ix * gridN + iy] = value;
      sum += value * dk * dk;

      if (Math.abs(value) > peakAbs) {
        peakAbs = Math.abs(value);
        peak = { value, k: [kx, ky] };
      }
    }
  }

  return { values, gridN, band, integralOver2Pi: sum / TAU, peak };
}

export function riemannChern(m: number, gridN = 129, band: Band = "lower"): number {
  return berryCurvatureGrid(m, gridN, band).integralOver2Pi;
}

function fhsLink(a: readonly [Complex, Complex], b: readonly [Complex, Complex]): Complex {
  return cNormalize(spinorInner(a, b));
}

export function fhsChern(m: number, gridN = 33, band: Band = "lower", gapTolerance = 1e-6): number | null {
  if (qwzGap(m).gap < gapTolerance) {
    return null;
  }

  const spinors = Array.from({ length: gridN * gridN }, (_, index) => {
    const ix = Math.floor(index / gridN);
    const iy = index % gridN;
    const kx = -Math.PI + (TAU * ix) / gridN;
    const ky = -Math.PI + (TAU * iy) / gridN;
    return lowerBandSpinor(kx, ky, m);
  });

  const at = (ix: number, iy: number) => spinors[((ix + gridN) % gridN) * gridN + ((iy + gridN) % gridN)];
  let flux = 0;

  for (let ix = 0; ix < gridN; ix += 1) {
    for (let iy = 0; iy < gridN; iy += 1) {
      const u = at(ix, iy);
      const ux = at(ix + 1, iy);
      const uy = at(ix, iy + 1);
      const uxy = at(ix + 1, iy + 1);
      const plaquette = cMul(cMul(fhsLink(u, ux), fhsLink(ux, uxy)), cMul(cConj(fhsLink(uy, uxy)), cConj(fhsLink(u, uy))));
      flux += cArg(plaquette);
    }
  }

  const lower = -flux / TAU;
  return band === "lower" ? Math.round(lower) : Math.round(-lower);
}

function solidAngleTriangle(a: Vec3, b: Vec3, cPoint: Vec3) {
  const numerator = dot(a, cross(b, cPoint));
  const denominator = 1 + dot(a, b) + dot(b, cPoint) + dot(cPoint, a);
  return 2 * Math.atan2(numerator, denominator);
}

export function solidAngleChern(m: number, gridN = 33, gapTolerance = 1e-6): number | null {
  if (qwzGap(m).gap < gapTolerance) {
    return null;
  }

  const vectors = Array.from({ length: gridN * gridN }, (_, index) => {
    const ix = Math.floor(index / gridN);
    const iy = index % gridN;
    return qwzDhat(-Math.PI + (TAU * ix) / gridN, -Math.PI + (TAU * iy) / gridN, m);
  });

  const at = (ix: number, iy: number) => vectors[((ix + gridN) % gridN) * gridN + ((iy + gridN) % gridN)];
  let omega = 0;

  for (let ix = 0; ix < gridN; ix += 1) {
    for (let iy = 0; iy < gridN; iy += 1) {
      const n00 = at(ix, iy);
      const n10 = at(ix + 1, iy);
      const n01 = at(ix, iy + 1);
      const n11 = at(ix + 1, iy + 1);
      omega += solidAngleTriangle(n00, n10, n11);
      omega += solidAngleTriangle(n00, n11, n01);
    }
  }

  return omega / (2 * TAU);
}

export function safeQwzChernSummary(m: number, gridN = 65, gapTolerance = 0.1): ChernSummary {
  const gap = qwzGap(m).gap;
  if (gap <= gapTolerance) {
    return {
      riemann: null,
      fhs: null,
      solidAngle: null,
      reason: `gap ${gap.toFixed(4)} <= ${gapTolerance}`
    };
  }

  return {
    riemann: riemannChern(m, gridN),
    fhs: fhsChern(m, gridN, "lower", gapTolerance),
    solidAngle: solidAngleChern(m, gridN, gapTolerance)
  };
}

export function qwzNumericalWarnings({ m, gridN }: { m: number; gridN: number }) {
  const warnings: string[] = [];
  const gap = qwzGap(m).gap;

  if (gap < 0.05) {
    warnings.push("gap-too-small");
  }

  if (gridN < 65 || (gap < 0.2 && gridN < 129)) {
    warnings.push("grid-too-coarse");
  }

  return warnings;
}
