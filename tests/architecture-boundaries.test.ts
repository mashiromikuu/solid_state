import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("demo architecture boundaries", () => {
  it("does not import another demo package internals", () => {
    const demosDir = join(process.cwd(), "src", "demos");
    const demoDirs = readdirSync(demosDir).filter((entry) => /^b\d-/.test(entry));

    for (const demoDir of demoDirs) {
      const source = readFileSync(join(demosDir, demoDir, "index.tsx"), "utf8");
      for (const other of demoDirs.filter((entry) => entry !== demoDir)) {
        expect(source, `${demoDir} should not import ${other}`).not.toContain(`../${other}`);
        expect(source, `${demoDir} should not import ${other}`).not.toContain(`@/demos/${other}`);
      }
    }
  });
});
