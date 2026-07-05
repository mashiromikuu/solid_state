import type {
  ContentSlots,
  ExtensionSlot,
  IndicatorSpec,
  LearningTask,
  Misconception,
  ModelRef,
  NumericalWarningRule,
  NumberParameterSpec,
  ObservableSpec,
  ViewSpec
} from "./schema";

export const qwzModel: ModelRef = {
  id: "qwz",
  name: "QWZ",
  hamiltonianTeX:
    "H(k)=sin(k_x) sigma_x + sin(k_y) sigma_y + (m + cos(k_x) + cos(k_y)) sigma_z",
  notes: "Fixed two-band Chern insulator baseline for Mainline B MVP."
};

export function makeSlots(topic: string): ContentSlots {
  return {
    intuition: {
      key: "intuition",
      title: "Intuition",
      summary: `${topic} starts from the manipulable visual state before formulas.`,
      defaultExpanded: true,
      mdxReady: true
    },
    derivation: {
      key: "derivation",
      title: "Derivation",
      summary: "KaTeX-ready derivation slot reserved for the current parameters.",
      defaultExpanded: false,
      mdxReady: true
    },
    code: {
      key: "code",
      title: "Code",
      summary: "Reference code and constrained editor entry points live here.",
      defaultExpanded: false,
      mdxReady: true
    },
    exercise: {
      key: "exercise",
      title: "Exercise",
      summary: "Long-form exercises and auto-check prompts live here.",
      defaultExpanded: false,
      mdxReady: true
    },
    reading: {
      key: "reading",
      title: "Reading",
      summary: "Papers, adjacent demos, and extension notes live here.",
      defaultExpanded: false,
      mdxReady: true
    }
  };
}

export const baseWarnings: NumericalWarningRule[] = [
  {
    id: "gap-too-small",
    level: "warn",
    title: "Gap too small",
    condition: "derived.gap < 0.05",
    message: "Chern output is gated near a gap closing; increase distance from the critical point.",
    suggestedAction: "Move m away from -2, 0, or 2."
  },
  {
    id: "grid-too-coarse",
    level: "warn",
    title: "Grid too coarse",
    condition: "derived.peakWidthInCells < 2",
    message: "Berry curvature peak is under-sampled on the current grid.",
    suggestedAction: "Increase grid N."
  }
];

export const baseIndicators: IndicatorSpec[] = [
  {
    key: "chern",
    label: { en: "Chern badge" },
    kind: "topology",
    description: "TopologyBadge renders the current Chern sector."
  },
  {
    key: "warnings",
    label: { en: "Numerical warnings" },
    kind: "warning",
    description: "NumericalWarningBadge exposes honest-numerics gates."
  }
];

export const qwzMParameter: NumberParameterSpec = {
  kind: "number",
  key: "m",
  label: { en: "mass m" },
  tex: "m",
  physicalMeaning: "QWZ mass term controlling gap closings and Chern sectors.",
  default: 1,
  range: [-4, 4],
  step: 0.01,
  affects: ["main", "linked", "measurements"],
  observeHint: "Sweep across m=-2, 0, 2 and watch the topological response."
};

export const gridParameter: NumberParameterSpec = {
  kind: "number",
  key: "gridN",
  label: { en: "grid N" },
  physicalMeaning: "Momentum-space sampling resolution.",
  default: 129,
  range: [33, 257],
  step: 2,
  affects: ["main", "measurements", "warnings"],
  observeHint: "Lower N to expose coarse-grid warnings."
};

export function task(id: string, prompt: string, reveal: string): LearningTask {
  return { id, prompt, reveal };
}

export function misconception(id: string, belief: string, counterInteraction: string): Misconception {
  return { id, belief, counterInteraction };
}

export function observable(key: string, label: string, description: string, unit?: string): ObservableSpec {
  return { key, label: { en: label }, description, unit };
}

export function view(id: string, title: string, kind: ViewSpec["kind"], minWidthPx = 320): ViewSpec {
  return {
    id,
    title: { en: title },
    kind,
    emitsCursor: ["k-point"],
    respondsToCursor: ["k-point"],
    minWidthPx
  };
}

export function extension(id: string, title: string, description: string): ExtensionSlot {
  return { id, title, description, phase: 1 };
}
