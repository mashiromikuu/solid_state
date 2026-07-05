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
    id: "b8-edge-wavefunction",
    storyline: "B",
    title: { en: "Edge State Wavefunction Viewer", zh: "边界态波函数查看器" },
    oneSentenceIntuition: "A chiral edge state is a finite-thickness wavefunction skin.",
    physicalQuestion: "Where is an edge state localized, and how fast does it decay?",
    model: [qwzModel],
    computeMode: ["worker"],
    authenticity: "model",
    difficulty: { math: 2, compute: 3 },
    value: { visualization: 5, interactivity: 4 },
    mvpPriority: "P0",
    webgl: false,
    codeEditor: false,
    phase: 1,
    prerequisites: ["b7-bulk-boundary"]
  },
  parameters: [
    qwzMParameter,
    {
      kind: "number",
      key: "W",
      label: { en: "width W" },
      physicalMeaning: "Ribbon width for selected eigenstates.",
      default: 40,
      range: [10, 80],
      step: 1,
      affects: ["spectrum-selector", "wavefunction-strip", "warnings"],
      observeHint: "Make W small enough to see two-edge overlap."
    },
    {
      kind: "number",
      key: "selectedState",
      label: { en: "selected state" },
      physicalMeaning: "Index of the selected spectral state.",
      default: 0,
      range: [0, 120],
      step: 1,
      affects: ["wavefunction-strip", "analysis"],
      observeHint: "Compare an in-gap state with a bulk-band state."
    },
    {
      kind: "number",
      key: "boundaryDisorder",
      label: { en: "boundary disorder" },
      physicalMeaning: "Optional edge-local disorder amplitude.",
      default: 0,
      range: [0, 2],
      step: 0.05,
      affects: ["wavefunction-strip", "analysis"],
      observeHint: "Deform the edge wavefunction without removing it."
    }
  ],
  mainView: view("wavefunction-viewer", "Wavefunction viewer", "wavefunction", 520),
  linkedViews: [view("spectrum-selector", "Spectrum selector", "ribbon-spectrum"), view("profile-fit", "Profile fit", "custom")],
  observables: [
    observable("centroid", "centroid", "Wavefunction center across the ribbon."),
    observable("ipr", "IPR", "Inverse participation ratio for localization."),
    observable("xi", "xi", "Exponential decay length from log-profile fit.")
  ],
  topologyIndicators: baseIndicators,
  tasks: [
    task("edge-vs-bulk", "Select one edge state and one bulk state and compare.", "Edge states localize near one boundary."),
    task("measure-xi", "Move m toward 2 and track xi.", "Localization length grows as the bulk gap closes."),
    task("add-disorder", "Add boundary disorder and test whether chirality reverses.", "The single chiral branch is robust away from the opposite edge.")
  ],
  misconceptions: [
    misconception("infinitely-thin-edge", "Edge states are infinitely thin.", "The xi meter shows finite penetration depth."),
    misconception("disorder-reverses", "Boundary disorder reverses a chiral state.", "There is no local counter-propagating partner on the same edge."),
    misconception("phase-is-energy", "Wavefunction hue is energy.", "The legend states hue = arg psi.")
  ],
  warnings: baseWarnings,
  slots: makeSlots("Edge State Wavefunction Viewer"),
  extensions: [extension("xi-gap-recorder", "xi-gap recorder", "Accumulate measured xi versus gap to reveal inverse scaling.")]
};

export default PlaceholderDemo;
