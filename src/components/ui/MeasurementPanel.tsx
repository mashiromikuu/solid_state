import type { ObservableSpec } from "@/demos/schema";

export function MeasurementPanel({ observables }: { observables: ObservableSpec[] }) {
  return (
    <section className="panel" aria-label="measurements">
      <h2>Measurements</h2>
      <dl className="measurement-grid">
        {observables.map((observable) => (
          <div key={observable.key}>
            <dt>{observable.label.en}</dt>
            <dd>
              <span>pending</span>
              {observable.unit ? <small>{observable.unit}</small> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
