import { describe, expect, it } from "vitest";
import { ribbonProvider } from "@/lib/providers";
import {
  buildQwzRibbonMatrix,
  computeRibbonEigenstate,
  computeRibbonSpectrum,
  jacobiEigenSymmetric,
  type RibbonRequest
} from "@/lib/numerics";

describe("QWZ ribbon L2 foundation", () => {
  const smallRequest: RibbonRequest = {
    model: "qwz",
    m: 1,
    W: 4,
    kSamples: 7,
    boundary: "open"
  };

  it("builds a real symmetric ribbon Hamiltonian", () => {
    const matrix = buildQwzRibbonMatrix({ m: 1, W: 4, kx: 0.4, boundary: "open" });
    const n = 8;
    for (let row = 0; row < n; row += 1) {
      for (let col = 0; col < n; col += 1) {
        expect(matrix[row * n + col]).toBeCloseTo(matrix[col * n + row]);
      }
    }
  });

  it("diagonalizes a deterministic symmetric matrix", () => {
    const matrix = new Float64Array([
      2, 0, 0,
      0, -1, 0,
      0, 0, 3
    ]);
    const eig = jacobiEigenSymmetric(matrix, 3);
    expect(Array.from(eig.values)).toEqual([-1, 2, 3]);
  });

  it("computes a small ribbon spectrum with stable shapes", () => {
    const result = computeRibbonSpectrum(smallRequest);
    expect(result.kx).toHaveLength(7);
    expect(result.stateCount).toBe(8);
    expect(result.energies).toHaveLength(56);
    expect(result.edgeTags).toHaveLength(56);
    expect(Number.isFinite(result.energies[0])).toBe(true);
  });

  it("returns selected eigenstate analysis", () => {
    const result = computeRibbonEigenstate({ ...smallRequest, kIndex: 3, bandIndex: 4 });
    expect(result.psi).toHaveLength(8);
    expect(result.densityY).toHaveLength(4);
    expect(result.phaseY).toHaveLength(4);
    expect(result.centroidY).toBeGreaterThanOrEqual(0);
    expect(result.ipr).toBeGreaterThan(0);
  });

  it("satisfies the ComputeProvider contract through JS fallback in tests", async () => {
    expect(ribbonProvider.mode).toBe("worker");
    expect(ribbonProvider.estimateCost({ kind: "spectrum", payload: smallRequest })).toBe("short");
    const result = await ribbonProvider.compute({ kind: "spectrum", payload: smallRequest });
    expect(result.kind).toBe("spectrum");
    if (result.kind !== "spectrum") {
      throw new Error("expected spectrum result");
    }
    expect(result.payload.energies).toHaveLength(56);
  });
});
