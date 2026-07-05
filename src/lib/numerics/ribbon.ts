export type BoundaryCondition = "open" | "periodic";

export interface RibbonRequest {
  model: "qwz";
  m: number;
  W: number;
  kSamples: number;
  boundary: BoundaryCondition;
  edgePerturbation?: number;
}

export interface RibbonResult {
  kx: Float32Array;
  energies: Float32Array;
  edgeTags: Int8Array;
  stateCount: number;
  W: number;
}

export interface EigenstateRequest extends RibbonRequest {
  kIndex: number;
  bandIndex: number;
}

export interface EigenstateResult {
  kx: number;
  energy: number;
  psi: Float32Array;
  densityY: Float32Array;
  phaseY: Float32Array;
  centroidY: number;
  ipr: number;
  xi: number | null;
  fitResidual: number | null;
}

export interface SymmetricEigenResult {
  values: Float64Array;
  vectors: Float64Array;
}

function idx(row: number, col: number, n: number) {
  return row * n + col;
}

function setSym(matrix: Float64Array, n: number, row: number, col: number, value: number) {
  matrix[idx(row, col, n)] += value;
  if (row !== col) {
    matrix[idx(col, row, n)] += value;
  }
}

function addBlock(matrix: Float64Array, n: number, y0: number, y1: number, block: readonly [number, number, number, number], transpose = false) {
  const r = 2 * y0;
  const c = 2 * y1;
  const [a, b, cValue, d] = block;
  const values = transpose ? [a, cValue, b, d] : [a, b, cValue, d];
  matrix[idx(r, c, n)] += values[0];
  matrix[idx(r, c + 1, n)] += values[1];
  matrix[idx(r + 1, c, n)] += values[2];
  matrix[idx(r + 1, c + 1, n)] += values[3];
}

export function buildQwzRibbonMatrix({
  m,
  W,
  kx,
  boundary,
  edgePerturbation = 0
}: {
  m: number;
  W: number;
  kx: number;
  boundary: BoundaryCondition;
  edgePerturbation?: number;
}) {
  const n = 2 * W;
  const matrix = new Float64Array(n * n);
  const sx = Math.sin(kx);
  const dz = m + Math.cos(kx);
  const hop: readonly [number, number, number, number] = [0.5, -0.5, 0.5, -0.5];

  for (let y = 0; y < W; y += 1) {
    const edgeShift = y === 0 ? -edgePerturbation : y === W - 1 ? edgePerturbation : 0;
    setSym(matrix, n, 2 * y, 2 * y, dz + edgeShift);
    setSym(matrix, n, 2 * y + 1, 2 * y + 1, -dz + edgeShift);
    setSym(matrix, n, 2 * y, 2 * y + 1, sx);
  }

  for (let y = 0; y < W - 1; y += 1) {
    addBlock(matrix, n, y, y + 1, hop);
    addBlock(matrix, n, y + 1, y, hop, true);
  }

  if (boundary === "periodic" && W > 2) {
    addBlock(matrix, n, W - 1, 0, hop);
    addBlock(matrix, n, 0, W - 1, hop, true);
  }

  return matrix;
}

export function jacobiEigenSymmetric(input: Float64Array, n: number, maxSweeps = 80, tolerance = 1e-10): SymmetricEigenResult {
  const matrix = new Float64Array(input);
  const vectors = new Float64Array(n * n);
  for (let i = 0; i < n; i += 1) {
    vectors[idx(i, i, n)] = 1;
  }

  for (let sweep = 0; sweep < maxSweeps; sweep += 1) {
    let changed = false;
    for (let p = 0; p < n - 1; p += 1) {
      for (let q = p + 1; q < n; q += 1) {
        const apq = matrix[idx(p, q, n)];
        if (Math.abs(apq) < tolerance) {
          continue;
        }
        const app = matrix[idx(p, p, n)];
        const aqq = matrix[idx(q, q, n)];
        const theta = (aqq - app) / (2 * apq);
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const cosine = 1 / Math.sqrt(1 + t * t);
        const sine = t * cosine;

        for (let k = 0; k < n; k += 1) {
          const mkp = matrix[idx(k, p, n)];
          const mkq = matrix[idx(k, q, n)];
          matrix[idx(k, p, n)] = cosine * mkp - sine * mkq;
          matrix[idx(k, q, n)] = sine * mkp + cosine * mkq;
        }
        for (let k = 0; k < n; k += 1) {
          const mpk = matrix[idx(p, k, n)];
          const mqk = matrix[idx(q, k, n)];
          matrix[idx(p, k, n)] = cosine * mpk - sine * mqk;
          matrix[idx(q, k, n)] = sine * mpk + cosine * mqk;
        }
        matrix[idx(p, q, n)] = 0;
        matrix[idx(q, p, n)] = 0;

        for (let k = 0; k < n; k += 1) {
          const vkp = vectors[idx(k, p, n)];
          const vkq = vectors[idx(k, q, n)];
          vectors[idx(k, p, n)] = cosine * vkp - sine * vkq;
          vectors[idx(k, q, n)] = sine * vkp + cosine * vkq;
        }
        changed = true;
      }
    }
    if (!changed) {
      break;
    }
  }

  const order = Array.from({ length: n }, (_, index) => index).sort((a, b) => matrix[idx(a, a, n)] - matrix[idx(b, b, n)]);
  const values = new Float64Array(n);
  const sortedVectors = new Float64Array(n * n);
  order.forEach((source, target) => {
    values[target] = matrix[idx(source, source, n)];
    for (let row = 0; row < n; row += 1) {
      sortedVectors[idx(row, target, n)] = vectors[idx(row, source, n)];
    }
  });

  return { values, vectors: sortedVectors };
}

export function analyzeEigenvector(vector: Float64Array, stateIndex: number, W: number) {
  const densityY = new Float32Array(W);
  const phaseY = new Float32Array(W);
  let norm = 0;
  for (let y = 0; y < W; y += 1) {
    const a = vector[idx(2 * y, stateIndex, 2 * W)];
    const b = vector[idx(2 * y + 1, stateIndex, 2 * W)];
    const density = a * a + b * b;
    densityY[y] = density;
    phaseY[y] = Math.atan2(b, a);
    norm += density;
  }

  let centroidY = 0;
  let ipr = 0;
  for (let y = 0; y < W; y += 1) {
    densityY[y] = norm > 0 ? densityY[y] / norm : densityY[y];
    centroidY += y * densityY[y];
    ipr += densityY[y] * densityY[y];
  }

  const edge = centroidY < W / 2 ? 0 : W - 1;
  const points: { x: number; y: number }[] = [];
  for (let y = 0; y < W; y += 1) {
    const distance = Math.abs(y - edge);
    const density = densityY[y];
    if (distance >= 1 && density > 1e-8) {
      points.push({ x: distance, y: Math.log(density) });
    }
  }
  const fit = fitLine(points.slice(0, Math.min(points.length, Math.max(4, Math.floor(W / 2)))));
  const xi = fit && fit.slope < 0 ? -2 / fit.slope : null;

  return {
    densityY,
    phaseY,
    centroidY,
    ipr,
    xi,
    fitResidual: fit?.residual ?? null
  };
}

function fitLine(points: { x: number; y: number }[]) {
  if (points.length < 3) {
    return null;
  }
  const n = points.length;
  const sx = points.reduce((sum, point) => sum + point.x, 0);
  const sy = points.reduce((sum, point) => sum + point.y, 0);
  const sxx = points.reduce((sum, point) => sum + point.x * point.x, 0);
  const sxy = points.reduce((sum, point) => sum + point.x * point.y, 0);
  const denom = n * sxx - sx * sx;
  if (Math.abs(denom) < 1e-12) {
    return null;
  }
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  const residual = Math.sqrt(points.reduce((sum, point) => sum + (point.y - (slope * point.x + intercept)) ** 2, 0) / n);
  return { slope, intercept, residual };
}

function edgeTag(vector: Float64Array, stateIndex: number, W: number) {
  const analysis = analyzeEigenvector(vector, stateIndex, W);
  if (analysis.centroidY < W * 0.24) {
    return -1;
  }
  if (analysis.centroidY > W * 0.76) {
    return 1;
  }
  return 0;
}

export function computeRibbonSpectrum(request: RibbonRequest): RibbonResult {
  const W = Math.max(4, Math.min(80, Math.round(request.W)));
  const kSamples = Math.max(7, Math.min(401, Math.round(request.kSamples)));
  const stateCount = 2 * W;
  const kx = new Float32Array(kSamples);
  const energies = new Float32Array(kSamples * stateCount);
  const edgeTags = new Int8Array(kSamples * stateCount);

  for (let kIndex = 0; kIndex < kSamples; kIndex += 1) {
    const k = -Math.PI + (2 * Math.PI * kIndex) / Math.max(1, kSamples - 1);
    kx[kIndex] = k;
    const matrix = buildQwzRibbonMatrix({ m: request.m, W, kx: k, boundary: request.boundary, edgePerturbation: request.edgePerturbation });
    const eig = jacobiEigenSymmetric(matrix, stateCount, 70);
    for (let band = 0; band < stateCount; band += 1) {
      const index = kIndex * stateCount + band;
      energies[index] = eig.values[band];
      edgeTags[index] = Math.abs(eig.values[band]) < 1.2 ? edgeTag(eig.vectors, band, W) : 0;
    }
  }

  return { kx, energies, edgeTags, stateCount, W };
}

export function computeRibbonEigenstate(request: EigenstateRequest): EigenstateResult {
  const W = Math.max(4, Math.min(80, Math.round(request.W)));
  const kSamples = Math.max(7, Math.min(401, Math.round(request.kSamples)));
  const stateCount = 2 * W;
  const kIndex = Math.max(0, Math.min(kSamples - 1, Math.round(request.kIndex)));
  const bandIndex = Math.max(0, Math.min(stateCount - 1, Math.round(request.bandIndex)));
  const kx = -Math.PI + (2 * Math.PI * kIndex) / Math.max(1, kSamples - 1);
  const matrix = buildQwzRibbonMatrix({ m: request.m, W, kx, boundary: request.boundary, edgePerturbation: request.edgePerturbation });
  const eig = jacobiEigenSymmetric(matrix, stateCount, 80);
  const psi = new Float32Array(stateCount);
  for (let row = 0; row < stateCount; row += 1) {
    psi[row] = eig.vectors[idx(row, bandIndex, stateCount)];
  }
  const analysis = analyzeEigenvector(eig.vectors, bandIndex, W);
  return {
    kx,
    energy: eig.values[bandIndex],
    psi,
    ...analysis
  };
}
