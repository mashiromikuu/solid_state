import type { ComponentType } from "react";

export type Storyline = "B";
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type ComputeMode = "inline" | "worker" | "precomputed" | "remote";
export type Authenticity = "concept" | "model" | "precomputed-model";
export type MvpPriority = "P0" | "P1" | "P2";
export type SlotKey = "intuition" | "derivation" | "code" | "exercise" | "reading";

export interface LocalizedString {
  en: string;
  zh?: string;
}

export interface ModelRef {
  id: string;
  name: string;
  hamiltonianTeX?: string;
  notes?: string;
}

export interface DemoMeta {
  id: string;
  storyline: Storyline;
  title: LocalizedString;
  oneSentenceIntuition: string;
  physicalQuestion: string;
  model: ModelRef[];
  computeMode: ComputeMode[];
  authenticity: Authenticity;
  difficulty: { math: DifficultyLevel; compute: DifficultyLevel };
  value: { visualization: DifficultyLevel; interactivity: DifficultyLevel };
  mvpPriority: MvpPriority;
  webgl: boolean;
  codeEditor: boolean;
  phase: 1;
  prerequisites: string[];
}

export type ParameterKind = "number" | "select" | "toggle" | "button";

interface BaseParameterSpec {
  key: string;
  label: LocalizedString;
  tex?: string;
  physicalMeaning: string;
  affects: string[];
  observeHint: string;
}

export interface NumberParameterSpec extends BaseParameterSpec {
  kind: "number";
  default: number;
  range: [number, number];
  step?: number;
  unit?: string;
}

export interface SelectParameterSpec extends BaseParameterSpec {
  kind: "select";
  default: string;
  options: { value: string; label: LocalizedString }[];
}

export interface ToggleParameterSpec extends BaseParameterSpec {
  kind: "toggle";
  default: boolean;
}

export interface ButtonParameterSpec extends BaseParameterSpec {
  kind: "button";
  default?: never;
}

export type ParameterSpec =
  | NumberParameterSpec
  | SelectParameterSpec
  | ToggleParameterSpec
  | ButtonParameterSpec;

export type ViewKind =
  | "bz-heatmap"
  | "bloch-sphere"
  | "band-lines"
  | "band-surface"
  | "ribbon-spectrum"
  | "real-lattice"
  | "wavefunction"
  | "phase-diagram"
  | "accumulator"
  | "custom";

export type CursorKind = "k-point" | "energy-state" | "real-space-site" | "phase-axis";

export interface ViewSpec {
  id: string;
  title: LocalizedString;
  kind: ViewKind;
  emitsCursor?: CursorKind[];
  respondsToCursor?: CursorKind[];
  minWidthPx: number;
}

export interface ObservableSpec {
  key: string;
  label: LocalizedString;
  unit?: string;
  description: string;
}

export interface IndicatorSpec {
  key: string;
  label: LocalizedString;
  kind: "topology" | "gap" | "warning" | "worker-status" | "custom";
  description: string;
}

export interface LearningTask {
  id: string;
  prompt: string;
  autoCheck?: {
    kind: "parameter-threshold" | "route-visited" | "interaction-trace";
    description: string;
  };
  reveal: string;
}

export interface Misconception {
  id: string;
  belief: string;
  counterInteraction: string;
}

export interface NumericalWarningRule {
  id: string;
  level: "info" | "warn" | "danger";
  title: string;
  condition: string;
  message: string;
  suggestedAction?: string;
}

export interface ContentSlot {
  key: SlotKey;
  title: string;
  summary: string;
  defaultExpanded: boolean;
  mdxReady: true;
}

export type ContentSlots = Record<SlotKey, ContentSlot>;

export interface ExtensionSlot {
  id: string;
  title: string;
  description: string;
  phase: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface DemoDefinition {
  meta: DemoMeta;
  parameters: ParameterSpec[];
  mainView: ViewSpec;
  linkedViews: ViewSpec[];
  observables: ObservableSpec[];
  topologyIndicators: IndicatorSpec[];
  tasks: LearningTask[];
  misconceptions: Misconception[];
  warnings: NumericalWarningRule[];
  slots: ContentSlots;
  extensions: ExtensionSlot[];
}

export interface DemoComponentProps {
  definition: DemoDefinition;
}

export interface DemoModule {
  definition: DemoDefinition;
  default: ComponentType<DemoComponentProps>;
}

export interface DemoRegistration {
  id: string;
  definition: DemoDefinition;
  datasets: string[];
  loader: () => Promise<DemoModule>;
}
