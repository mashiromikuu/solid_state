import type { ObservableSpec } from "@/demos/schema";

export interface MeasurementValue {
  value: string | number | null;
  detail?: string;
}

export function MeasurementPanel({
  observables,
  values
}: {
  observables: ObservableSpec[];
  values?: Record<string, MeasurementValue>;
}) {
  return (
    <section className="panel" aria-label="measurements">
      <h2>Measurements</h2>
      <dl className="measurement-grid">
        {observables.map((observable) => (
          <div key={observable.key}>
            <dt>{observable.label.en}</dt>
            <dd>
              <span>{values?.[observable.key]?.value ?? "pending"}</span>
              {observable.unit ? <small>{observable.unit}</small> : null}
              {values?.[observable.key]?.detail ? <small>{values[observable.key].detail}</small> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
