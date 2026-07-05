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
    id: "b7-bulk-boundary",
    storyline: "B",
    title: { en: "Bulk-Boundary Correspondence", zh: "体-边对应" },
    oneSentenceIntuition: "Bulk Chern number and edge-mode count are locked by the same gap.",
    physicalQuestion: "Why do independent bulk and edge calculations agree?",
    model: [qwzModel],
    computeMode: ["inline", "worker"],
    authenticity: "model",
    difficulty: { math: 3, compute: 3 },
    value: { visualization: 5, interactivity: 5 },
    mvpPriority: "P0",
    webgl: false,
    codeEditor: false,
    phase: 1,
    prerequisites: ["b6-ribbon-spectrum"]
  },
  parameters: [
    qwzMParameter,
    gridParameter,
    {
      kind: "number",
      key: "W",
      label: { en: "width W" },
      physicalMeaning: "Ribbon width for the edge-side calculation.",
      default: 40,
      range: [10, 80],
      step: 1,
      affects: ["edge-spectrum", "lock-indicator"],
      observeHint: "Finite width changes spectral details, not the stable count."
    },
    {
      kind: "number",
      key: "edgePerturbation",
      label: { en: "edge perturbation" },
      physicalMeaning: "Optional edge-local potential in the ribbon calculation.",
      default: 0,
      range: [-1, 1],
      step: 0.01,
      affects: ["edge-spectrum"],
      observeHint: "Move edge dispersion without changing the protected count."
    }
  ],
  mainView: view("bulk-edge-split", "Bulk-edge split view", "custom", 680),
  linkedViews: [view("bulk-curvature", "Bulk curvature", "bz-heatmap"), view("edge-spectrum", "Edge spectrum", "ribbon-spectrum")],
  observables: [
    observable("bulkChern", "bulk C", "FHS Chern from periodic bulk."),
    observable("edgeCount", "edge count", "In-gap edge modes from open ribbon."),
    observable("lock", "lock state", "Whether stable C and edge count agree.")
  ],
  topologyIndicators: baseIndicators,
  tasks: [
    task("sweep-lock", "Sweep m and record synchronized jumps.", "Bulk and edge integers jump at the same critical m."),
    task("change-width", "Change W and describe what changes.", "Finite-size details change; the stable count does not."),
    task("edge-potential", "Add edge perturbation and watch the count.", "Protected chiral count is unchanged away from criticality.")
  ],
  misconceptions: [
    misconception("definition-loop", "Bulk-boundary is just a definition.", "The two sides use independent compute chains."),
    misconception("edge-details-change-count", "Boundary details set the count.", "Edge perturbation moves branches but preserves count."),
    misconception("always-instant", "The lock is instant in finite UI.", "Worker delay and finite W can show temporary warning states.")
  ],
  warnings: baseWarnings,
  slots: makeSlots("Bulk-Boundary Correspondence"),
  extensions: [extension("challenge-mode", "Find-a-counterexample challenge", "Track attempts to make stable bulk and edge integers differ.")]
};

export default PlaceholderDemo;
