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
    id: "b1-two-band",
    storyline: "B",
    title: { en: "Two-band Hamiltonian Explorer", zh: "两带 Hamiltonian 浏览器" },
    oneSentenceIntuition: "A two-band model is a moving d-vector field over the Brillouin zone.",
    physicalQuestion: "How do d(k), eigenstates, and energy bands encode the same Hamiltonian?",
    model: [qwzModel],
    computeMode: ["inline"],
    authenticity: "model",
    difficulty: { math: 2, compute: 1 },
    value: { visualization: 5, interactivity: 5 },
    mvpPriority: "P0",
    webgl: true,
    codeEditor: true,
    phase: 1,
    prerequisites: []
  },
  parameters: [
    qwzMParameter,
    {
      kind: "number",
      key: "t",
      label: { en: "scale t" },
      tex: "t",
      physicalMeaning: "Overall hopping scale; changes energies without changing topology.",
      default: 1,
      range: [0.2, 2],
      step: 0.01,
      affects: ["band-path", "measurements"],
      observeHint: "Change t and compare energy scale against topology indicators."
    },
    {
      kind: "select",
      key: "model",
      label: { en: "model" },
      physicalMeaning: "Switch between QWZ and a trivial reference model.",
      default: "qwz",
      options: [
        { value: "qwz", label: { en: "QWZ" } },
        { value: "trivial", label: { en: "trivial reference" } }
      ],
      affects: ["main", "bloch-sphere", "band-path"],
      observeHint: "Compare Bloch sphere coverage for the two models."
    }
  ],
  mainView: view("d-vector-field", "d-vector field", "bz-heatmap"),
  linkedViews: [
    view("bloch-sphere", "Bloch sphere", "bloch-sphere"),
    view("band-path", "Band path", "band-lines")
  ],
  observables: [
    observable("minGap", "min gap", "Minimum direct gap across the BZ.", "t"),
    observable("argminK", "argmin k", "Momentum point where the gap is smallest."),
    observable("localD", "local d", "d-vector at the linked cursor.")
  ],
  topologyIndicators: baseIndicators,
  tasks: [
    task("find-gamma-closing", "Find the m value where the Gamma point closes.", "Gamma closes at m=-2."),
    task("compare-trivial", "Compare QWZ and the trivial reference on the Bloch sphere.", "The trivial reference never wraps the sphere."),
    task("scale-t", "Change t and identify what changes and what does not.", "The energy scale changes; topology does not.")
  ],
  misconceptions: [
    misconception("bands-are-original", "Bands are the original data.", "Hide d(k) and notice eigenstate geometry is lost."),
    misconception("bloch-space-real-space", "The Bloch sphere is real space.", "Probe k and read the spinor direction legend."),
    misconception("scale-changes-topology", "Changing t changes topology.", "Sweep t while the Chern badge is unchanged.")
  ],
  warnings: baseWarnings,
  slots: makeSlots("Two-band Hamiltonian Explorer"),
  extensions: [extension("codemirror-d-vector", "Constrained d-vector editor", "Enable the CodeMirror 6 L1 expression editor.")]
};

export default PlaceholderDemo;
