import PlaceholderDemo from "../PlaceholderDemo";
import {
  baseIndicators,
  baseWarnings,
  extension,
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
    id: "b2-gap-closing",
    storyline: "B",
    title: { en: "Gap Closing and Topological Phase Transition", zh: "能隙闭合与拓扑相变" },
    oneSentenceIntuition: "Topology changes only when the gap is pinched shut.",
    physicalQuestion: "Why must different Chern sectors meet at a gap closing?",
    model: [qwzModel],
    computeMode: ["inline"],
    authenticity: "model",
    difficulty: { math: 2, compute: 1 },
    value: { visualization: 5, interactivity: 5 },
    mvpPriority: "P0",
    webgl: true,
    codeEditor: false,
    phase: 1,
    prerequisites: ["b1-two-band"]
  },
  parameters: [
    { ...qwzMParameter, default: 1.5 },
    {
      kind: "toggle",
      key: "scanPlay",
      label: { en: "scan play" },
      physicalMeaning: "Automatic sweep across the QWZ phase axis.",
      default: false,
      affects: ["band-surface", "phase-axis", "gap-meter"],
      observeHint: "Count the pulses at m=-2, 0, and 2."
    },
    {
      kind: "number",
      key: "surfaceGrid",
      label: { en: "surface grid" },
      physicalMeaning: "Band surface sampling resolution.",
      default: 96,
      range: [48, 160],
      step: 8,
      affects: ["band-surface", "warnings"],
      observeHint: "Too few samples make the Dirac cone look rounded."
    }
  ],
  mainView: view("band-surface", "Band surface", "band-surface", 420),
  linkedViews: [view("phase-axis", "Phase axis", "phase-diagram"), view("gap-meter", "Gap meter", "custom")],
  observables: [
    observable("gap", "gap", "Current minimum direct gap.", "t"),
    observable("criticalPoint", "critical point", "Nearest QWZ critical point."),
    observable("chern", "Chern sector", "Analytic QWZ phase sector.")
  ],
  topologyIndicators: baseIndicators,
  tasks: [
    task("find-critical-m", "Find m=-2, 0, and 2 and name their k points.", "Gamma, X/Y, and M close in the QWZ sequence."),
    task("jump-at-zero", "Explain why m=0 changes C by two.", "Two inequivalent points close at X and Y."),
    task("failed-path", "Try to move from m=1 to m=3 without a pulse.", "The pulse is unavoidable because the gap must close.")
  ],
  misconceptions: [
    misconception("small-gap-is-topology", "A small gap means topological.", "Compare m=1.9 and m=2.1."),
    misconception("transition-is-blurry", "A transition is a broad crossover.", "The Chern badge changes only at a gap closing."),
    misconception("always-gamma", "Gap closing always happens at Gamma.", "Locate X/Y and M closings.")
  ],
  warnings: baseWarnings,
  slots: makeSlots("Gap Closing and Topological Phase Transition"),
  extensions: [extension("pin-compare-surfaces", "Pin compare surfaces", "Overlay pre- and post-transition band surfaces.")]
};

export default PlaceholderDemo;
