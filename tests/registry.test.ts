import { describe, expect, it } from "vitest";
import { demoRegistry } from "@/demos/registry";

const expectedIds = [
  "b1-two-band",
  "b2-gap-closing",
  "b3-berry-curvature",
  "b4-chern-accumulator",
  "b5-bloch-wrapping",
  "b6-ribbon-spectrum",
  "b7-bulk-boundary",
  "b8-edge-wavefunction"
];

describe("Mainline B registry", () => {
  it("contains exactly B1-B8 MVP demos", () => {
    expect(demoRegistry.map((demo) => demo.id)).toEqual(expectedIds);
  });

  it("keeps every MVP demo in storyline B and P0", () => {
    expect(demoRegistry.every((demo) => demo.definition.meta.storyline === "B")).toBe(true);
    expect(demoRegistry.every((demo) => demo.definition.meta.mvpPriority === "P0")).toBe(true);
  });

  it("exposes placeholder loaders", () => {
    expect(demoRegistry.every((demo) => typeof demo.loader === "function")).toBe(true);
  });
});
