import { describe, expect, it } from "vitest";
import {
  berryCurvatureAt,
  fhsChern,
  qwzD,
  qwzEnergy,
  qwzGap,
  qwzNumericalWarnings,
  qwzPhase,
  riemannChern,
  safeQwzChernSummary,
  solidAngleChern
} from "@/lib/numerics";

describe("QWZ L1 numerics", () => {
  it("exports the fixed QWZ d-vector without API typo", () => {
    const [dx, dy, dz] = qwzD(Math.PI / 2, 0, 1);
    expect(dx).toBeCloseTo(1);
    expect(dy).toBeCloseTo(0);
    expect(dz).toBeCloseTo(2);
  });

  it("computes analytic two-band energies", () => {
    expect(qwzEnergy(0, 0, 1)).toEqual({ lower: -3, upper: 3 });
    expect(qwzEnergy(Math.PI, 0, 1)).toEqual({ lower: -1, upper: 1 });
  });

  it.each([
    { m: -3, chern: 0, label: "trivial" },
    { m: -1, chern: 1, label: "topological" },
    { m: 1, chern: -1, label: "topological" },
    { m: 3, chern: 0, label: "trivial" }
  ] as const)("matches the analytic phase table at m=$m", ({ m, chern, label }) => {
    const phase = qwzPhase(m);
    expect(phase.chern).toBe(chern);
    expect(phase.label).toBe(label);
  });

  it.each([
    { m: -2, labels: ["Gamma"] },
    { m: 0, labels: ["X", "Y"] },
    { m: 2, labels: ["M"] }
  ])("finds the gap closing k-points at m=$m", ({ m, labels }) => {
    const gap = qwzGap(m);
    expect(gap.gap).toBeCloseTo(0);
    expect(gap.argmin.map((point) => point.label).sort()).toEqual(labels.sort());
    expect(qwzPhase(m).chern).toBeNull();
  });

  it("keeps Berry curvature sign convention aligned with lower and upper bands", () => {
    const lower = berryCurvatureAt(Math.PI, Math.PI, 1, "lower");
    const upper = berryCurvatureAt(Math.PI, Math.PI, 1, "upper");
    expect(lower).toBeLessThan(0);
    expect(upper).toBeCloseTo(-lower);
  });

  it.each([
    { m: -1, chern: 1 },
    { m: 1, chern: -1 }
  ])("cross-checks Riemann, FHS, and solid-angle Chern for m=$m", ({ m, chern }) => {
    expect(riemannChern(m, 65)).toBeCloseTo(chern, 2);
    expect(fhsChern(m, 33)).toBe(chern);
    expect(solidAngleChern(m, 33)).toBeCloseTo(chern, 2);
  });

  it("refuses invalid Chern output near a gap closing", () => {
    const summary = safeQwzChernSummary(1.99, 65, 0.1);
    expect(summary.riemann).toBeNull();
    expect(summary.fhs).toBeNull();
    expect(summary.solidAngle).toBeNull();
    expect(summary.reason).toContain("gap");
  });

  it("triggers numerical warning ids for gap and grid regimes", () => {
    expect(qwzNumericalWarnings({ m: 1.999, gridN: 129 })).toContain("gap-too-small");
    expect(qwzNumericalWarnings({ m: 1, gridN: 33 })).toContain("grid-too-coarse");
  });
});
