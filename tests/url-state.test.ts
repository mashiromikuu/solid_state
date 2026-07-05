import { describe, expect, it } from "vitest";
import { parseUrlState, roundTripUrlState, serializeUrlState } from "@/lib/url-state";

describe("URL state serialization", () => {
  it("round-trips numbers, booleans, strings, and arrays", () => {
    const state = {
      demo: "b3-berry-curvature",
      m: 1.25,
      gridN: 129,
      showWarnings: true,
      expanded: ["intuition", "derivation"]
    };

    expect(roundTripUrlState(state)).toEqual(state);
  });

  it("serializes keys in stable order", () => {
    expect(serializeUrlState({ z: 1, a: "first", skip: undefined })).toBe("a=first&z=1");
  });

  it("parses leading question marks", () => {
    expect(parseUrlState("?m=-1&expanded=intuition%2Ccode")).toEqual({
      m: -1,
      expanded: ["intuition", "code"]
    });
  });
});
