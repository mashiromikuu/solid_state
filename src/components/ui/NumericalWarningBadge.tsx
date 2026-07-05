import type { NumericalWarningRule } from "@/demos/schema";

export function NumericalWarningBadge({ warnings }: { warnings: NumericalWarningRule[] }) {
  return (
    <section className="warning-panel" aria-label="numerical warning rules">
      <h3>NumericalWarning</h3>
      <div className="warning-list">
        {warnings.map((warning) => (
          <article className={`warning-item warning-item--${warning.level}`} key={warning.id}>
            <strong>{warning.title}</strong>
            <span>{warning.condition}</span>
            <p>{warning.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
