import type { DemoDefinition, ViewSpec } from "@/demos/schema";
import {
  BandPathPlot,
  BandSurfaceView,
  BlochSphereView,
  BZHeatmap,
  ChernAccumulator,
  LatticeWavefunctionView,
  RibbonSpectrumView,
  VizFrame
} from "@/components/viz";
import {
  ComputeModeBadge,
  FormulaCard,
  GapMeter,
  LinkedCursorController,
  MeasurementPanel,
  NumericalWarningBadge,
  ObservationTaskCard,
  ParameterPanel,
  PhaseAxisSlider,
  TopologyBadge
} from "@/components/ui";
import { DemoNav } from "./DemoNav";

function renderView(view: ViewSpec) {
  switch (view.kind) {
    case "bz-heatmap":
      return <BZHeatmap title={view.title.en} />;
    case "bloch-sphere":
      return <BlochSphereView title={view.title.en} />;
    case "band-lines":
      return <BandPathPlot title={view.title.en} />;
    case "band-surface":
      return <BandSurfaceView title={view.title.en} />;
    case "accumulator":
      return <ChernAccumulator title={view.title.en} />;
    case "ribbon-spectrum":
      return <RibbonSpectrumView title={view.title.en} />;
    case "wavefunction":
      return <LatticeWavefunctionView title={view.title.en} />;
    case "phase-diagram":
      return <PhaseAxisSlider />;
    case "real-lattice":
      return <VizFrame subtitle="real-space shell" title={view.title.en} />;
    case "custom":
      return <VizFrame subtitle="custom component shell" title={view.title.en} />;
    default:
      return <VizFrame title={view.title.en} />;
  }
}

export function DemoShell({ definition, variant = "demo" }: { definition: DemoDefinition; variant?: "demo" | "placeholder" }) {
  const { meta } = definition;

  return (
    <div className="app-shell">
      <DemoNav activeId={meta.id} />
      <main className="demo-page">
        <header className="demo-hero">
          <div>
            <p className="eyebrow">Mainline B · Phase {meta.phase} · {variant}</p>
            <h1>{meta.title.en}</h1>
            <p className="demo-question">{meta.physicalQuestion}</p>
          </div>
          <div className="demo-hero__badges">
            <ComputeModeBadge modes={meta.computeMode} />
            <TopologyBadge value="shell" />
          </div>
        </header>

        <section className="intuition-band">
          <strong>{meta.oneSentenceIntuition}</strong>
          <span>{meta.authenticity} · math {meta.difficulty.math}/5 · compute {meta.difficulty.compute}/5</span>
        </section>

        <section className="workspace-grid">
          <div className="main-view">{renderView(definition.mainView)}</div>
          <aside className="control-rail">
            <ParameterPanel parameters={definition.parameters} />
            <MeasurementPanel observables={definition.observables} />
            <GapMeter />
            <LinkedCursorController />
          </aside>
        </section>

        <section className="linked-view-grid" aria-label="linked views">
          {definition.linkedViews.map((view) => (
            <div className="linked-view" key={view.id}>
              {renderView(view)}
            </div>
          ))}
        </section>

        <section className="task-grid" aria-label="observation tasks">
          {definition.tasks.map((task) => (
            <ObservationTaskCard key={task.id} task={task} />
          ))}
        </section>

        <NumericalWarningBadge warnings={definition.warnings} />

        <section className="slot-grid" aria-label="content slots">
          {Object.values(definition.slots).map((slot) => (
            <FormulaCard key={slot.key} slot={slot} />
          ))}
        </section>

        <section className="extension-list" aria-label="extension declarations">
          <h2>Extensions</h2>
          {definition.extensions.map((extension) => (
            <article key={extension.id}>
              <strong>{extension.title}</strong>
              <p>{extension.description}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
