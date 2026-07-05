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

const ribbonWarning = {
  id: "ribbon-too-narrow",
  level: "warn" as const,
  title: "Ribbon too narrow",
  condition: "derived.localizationLength > state.W / 4",
  message: "Edge states may hybridize across a finite ribbon.",
  suggestedAction: "Increase W."
};

export const definition: DemoDefinition = {
  meta: {
    id: "b6-ribbon-spectrum",
    storyline: "B",
    title: { en: "Chern Insulator Ribbon Spectrum", zh: "Chern 绝缘体条带谱" },
    oneSentenceIntuition: "Open boundaries reveal in-gap chiral lines.",
    physicalQuestion: "What new states appear when one direction is open?",
    model: [qwzModel],
    computeMode: ["worker"],
    authenticity: "model",
    difficulty: { math: 3, compute: 3 },
    value: { visualization: 5, interactivity: 4 },
    mvpPriority: "P0",
    webgl: false,
    codeEditor: false,
    phase: 1,
    prerequisites: ["b5-bloch-wrapping"]
  },
  parameters: [
    qwzMParameter,
    {
      kind: "number",
      key: "W",
      label: { en: "width W" },
      physicalMeaning: "Number of sites across the open ribbon.",
      default: 40,
      range: [10, 80],
      step: 1,
      affects: ["ribbon-spectrum", "warnings"],
      observeHint: "Narrow ribbons expose finite-size hybridization."
    },
    {
      kind: "select",
      key: "boundary",
      label: { en: "boundary" },
      physicalMeaning: "Open or periodic boundary condition in y.",
      default: "open",
      options: [
        { value: "open", label: { en: "open" } },
        { value: "periodic", label: { en: "periodic" } }
      ],
      affects: ["ribbon-spectrum"],
      observeHint: "Periodic y removes the physical edge."
    },
    {
      kind: "number",
      key: "kxSamples",
      label: { en: "kx samples" },
      physicalMeaning: "Momentum samples along the ribbon.",
      default: 201,
      range: [101, 401],
      step: 10,
      affects: ["ribbon-spectrum"],
      observeHint: "Higher sampling smooths the edge branches."
    }
  ],
  mainView: view("ribbon-spectrum", "Ribbon spectrum", "ribbon-spectrum", 460),
  linkedViews: [view("edge-counter", "Edge mode counter", "custom"), view("ribbon-cartoon", "Ribbon geometry", "real-lattice")],
  observables: [
    observable("edgeModes", "edge modes per edge", "Count of in-gap chiral modes."),
    observable("workerStatus", "worker status", "Progress for L2 ribbon computation."),
    observable("hybridization", "hybridization gap", "Finite-width edge-state splitting.")
  ],
  topologyIndicators: [...baseIndicators, { key: "worker", label: { en: "Worker status" }, kind: "worker-status", description: "L2 progress and ghost previous result." }],
  tasks: [
    task("count-edge-modes", "Count edge modes at m=1.", "|C|=1 gives one mode per edge."),
    task("switch-boundary", "Switch to periodic y and watch in-gap states disappear.", "The states require an open edge."),
    task("narrow-ribbon", "Reduce W and inspect hybridization.", "Finite width can split edge crossings.")
  ],
  misconceptions: [
    misconception("edge-is-noise", "Edge states are numerical noise.", "Switch periodic boundary as a controlled comparison."),
    misconception("hybridization-breaks-topology", "Finite-size splitting destroys topology.", "Increase W and watch the splitting close exponentially."),
    misconception("any-boundary-state-topological", "Any boundary state is topological.", "B10 is reserved for non-topological boundary states.")
  ],
  warnings: [...baseWarnings, ribbonWarning],
  slots: makeSlots("Chern Insulator Ribbon Spectrum"),
  extensions: [extension("wavefunction-popover", "Wavefunction popover", "Hover a spectral state and preview psi(y).")]
};

export default PlaceholderDemo;
