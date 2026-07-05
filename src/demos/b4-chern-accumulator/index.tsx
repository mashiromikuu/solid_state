import PlaceholderDemo from "../PlaceholderDemo";
import {
  baseIndicators,
  baseWarnings,
  extension,
  gridParameter,
  makeSlots,
  misconception,
  observable,
  qwzMParameter,
  qwzModel,
  task,
  view
} from "../shared";
import type { DemoDefinition } from "../schema";

export const definition: DemoDefinition = {
  meta: {
    id: "b4-chern-accumulator",
    storyline: "B",
    title: { en: "Chern Number Accumulator", zh: "Chern 数积累器" },
    oneSentenceIntuition: "Chern number is accumulated across the whole Brillouin zone.",
    physicalQuestion: "How does a local curvature map add up to an integer?",
    model: [qwzModel],
    computeMode: ["inline"],
    authenticity: "model",
    difficulty: { math: 3, compute: 2 },
    value: { visualization: 5, interactivity: 3 },
    mvpPriority: "P0",
    webgl: true,
    codeEditor: false,
    phase: 1,
    prerequisites: ["b3-berry-curvature"]
  },
  parameters: [
    qwzMParameter,
    gridParameter,
    {
      kind: "number",
      key: "scrub",
      label: { en: "scan position" },
      physicalMeaning: "Accumulator scan position from left to right.",
      default: 1,
      range: [0, 1],
      step: 0.01,
      affects: ["accumulator"],
      observeHint: "Scrub to see positive and negative contributions enter the total."
    }
  ],
  mainView: view("chern-accumulator", "Chern accumulator", "accumulator", 420),
  linkedViews: [view("phase-axis", "Phase axis", "phase-diagram"), view("curvature-map", "Curvature map", "bz-heatmap")],
  observables: [
    observable("riemann", "Riemann C", "Accumulated curvature integral over 2pi."),
    observable("fhs", "FHS C", "Integer lattice Chern when gapped."),
    observable("residual", "residual", "Distance to nearest integer.")
  ],
  topologyIndicators: baseIndicators,
  tasks: [
    task("trivial-cancellation", "Play m=3 and watch the total return to zero.", "Positive and negative curvature cancel."),
    task("sign-compare", "Compare m=1 and m=-1 end values.", "The signs are opposite."),
    task("near-critical-refusal", "Set m near 2 and explain why output is gated.", "The band is not safely isolated.")
  ],
  misconceptions: [
    misconception("chern-local", "C is a local property.", "The accumulator reveals the whole-zone sum."),
    misconception("noninteger-not-topology", "A non-integer numerical value means topology failed.", "Riemann residual is discretization error."),
    misconception("fhs-always-safe", "FHS is always trustworthy.", "Near gap closing it must refuse output.")
  ],
  warnings: baseWarnings,
  slots: makeSlots("Chern Number Accumulator"),
  extensions: [extension("dual-accumulator", "Dual accumulator race", "Compare two m values side by side.")]
};

export default PlaceholderDemo;
