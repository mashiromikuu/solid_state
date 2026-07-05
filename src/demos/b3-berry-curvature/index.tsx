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
    id: "b3-berry-curvature",
    storyline: "B",
    title: { en: "Berry Curvature Heatmap", zh: "Berry 曲率热图" },
    oneSentenceIntuition: "Berry curvature concentrates where the d-vector turns fastest.",
    physicalQuestion: "Where does Berry curvature live in the Brillouin zone?",
    model: [qwzModel],
    computeMode: ["inline"],
    authenticity: "model",
    difficulty: { math: 3, compute: 2 },
    value: { visualization: 5, interactivity: 4 },
    mvpPriority: "P0",
    webgl: true,
    codeEditor: true,
    phase: 1,
    prerequisites: ["b2-gap-closing"]
  },
  parameters: [
    qwzMParameter,
    gridParameter,
    {
      kind: "select",
      key: "band",
      label: { en: "band" },
      physicalMeaning: "Occupied lower band or unoccupied upper band.",
      default: "lower",
      options: [
        { value: "lower", label: { en: "lower" } },
        { value: "upper", label: { en: "upper" } }
      ],
      affects: ["berry-heatmap", "measurements"],
      observeHint: "Upper band curvature should flip sign."
    },
    {
      kind: "select",
      key: "colormap",
      label: { en: "colormap" },
      physicalMeaning: "Signed curvature color scaling.",
      default: "signed-log",
      options: [
        { value: "linear", label: { en: "linear" } },
        { value: "signed-log", label: { en: "signed log" } }
      ],
      affects: ["berry-heatmap"],
      observeHint: "Use signed log near critical peaks."
    }
  ],
  mainView: view("berry-heatmap", "Berry curvature heatmap", "bz-heatmap", 420),
  linkedViews: [view("mini-bloch", "Mini Bloch sphere", "bloch-sphere"), view("gap-map", "Gap map", "bz-heatmap")],
  observables: [
    observable("peak", "peak curvature", "Largest absolute Berry curvature sample."),
    observable("riemann", "Riemann integral", "Finite-difference curvature integral over 2pi."),
    observable("fhs", "FHS Chern", "Fukui-Hatsugai-Suzuki lattice Chern value.")
  ],
  topologyIndicators: baseIndicators,
  tasks: [
    task("track-peak", "Track the curvature peak as m approaches 2.", "The peak sharpens near M."),
    task("flip-band", "Switch lower to upper band and compare colors.", "Two-band curvature changes sign."),
    task("coarse-grid", "Lower N and trigger a warning.", "Coarse grids under-sample the peak.")
  ],
  misconceptions: [
    misconception("real-space-field", "Berry curvature is a real-space magnetic field.", "The probe lives only in k-space."),
    misconception("trivial-zero-curvature", "Trivial phase means curvature is zero everywhere.", "Set m=3 and observe cancellation."),
    misconception("curvature-is-label", "Curvature at one point gives Chern number.", "Use B4 to accumulate the full BZ.")
  ],
  warnings: baseWarnings,
  slots: makeSlots("Berry Curvature Heatmap"),
  extensions: [extension("codemirror-curvature", "Custom d-vector curvature", "Run the same heatmap on constrained custom two-band functions.")]
};

export default PlaceholderDemo;
