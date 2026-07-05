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
    id: "b5-bloch-wrapping",
    storyline: "B",
    title: { en: "Bloch Sphere Wrapping", zh: "Bloch 球包裹" },
    oneSentenceIntuition: "Chern number counts how the normalized d-vector wraps the sphere.",
    physicalQuestion: "Why is Chern number an integer?",
    model: [qwzModel],
    computeMode: ["inline"],
    authenticity: "model",
    difficulty: { math: 3, compute: 1 },
    value: { visualization: 5, interactivity: 4 },
    mvpPriority: "P0",
    webgl: true,
    codeEditor: true,
    phase: 1,
    prerequisites: ["b4-chern-accumulator"]
  },
  parameters: [
    qwzMParameter,
    gridParameter,
    {
      kind: "number",
      key: "deformation",
      label: { en: "visual deformation" },
      physicalMeaning: "Conceptual interpolation from flat BZ mesh to sphere image.",
      default: 1,
      range: [0, 1],
      step: 0.01,
      affects: ["bloch-wrapping"],
      observeHint: "Only the endpoints and solid-angle count are real computations."
    }
  ],
  mainView: view("bloch-wrapping", "Sphere wrapping mesh", "bloch-sphere", 460),
  linkedViews: [view("bz-thumbnail", "BZ thumbnail", "bz-heatmap"), view("winding-counter", "Winding counter", "custom")],
  observables: [
    observable("solidAngle", "solid-angle count", "Signed sphere area over 4pi."),
    observable("residual", "solid-angle residual", "Distance to nearest integer."),
    observable("coverage", "coverage", "Qualitative sphere coverage.")
  ],
  topologyIndicators: baseIndicators,
  tasks: [
    task("compare-coverage", "Compare m=3 and m=1 coverage.", "Trivial phase covers only part of the sphere."),
    task("cross-critical", "Sweep m across a critical point and watch wrapping change.", "The map must become undefined at d=0."),
    task("explain-normalization", "Explain why |d| disappears from this view.", "Only the direction d-hat matters.")
  ],
  misconceptions: [
    misconception("animation-is-dynamics", "The deformation is real dynamics.", "The mixed badge marks it as visual interpolation."),
    misconception("magnitude-matters", "|d| sets Chern number.", "Normalize to d-hat before wrapping."),
    misconception("all-maps-integer", "Any map gives the same integer.", "Only maps from a closed BZ to S2 with no gap closing apply.")
  ],
  warnings: baseWarnings,
  slots: makeSlots("Bloch Sphere Wrapping"),
  extensions: [extension("preimage-probe", "Preimage probe", "Pick a point on the sphere and count signed preimages.")]
};

export default PlaceholderDemo;
