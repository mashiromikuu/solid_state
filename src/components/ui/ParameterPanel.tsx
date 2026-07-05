import type { ParameterSpec } from "@/demos/schema";

export type ParameterValue = number | string | boolean;

function formatDefault(parameter: ParameterSpec) {
  if (parameter.kind === "button") {
    return "action";
  }
  return String(parameter.default);
}

export function ParameterPanel({
  parameters,
  values,
  onChange
}: {
  parameters: ParameterSpec[];
  values?: Record<string, ParameterValue>;
  onChange?: (key: string, value: ParameterValue) => void;
}) {
  return (
    <section className="panel" aria-label="parameters">
      <h2>Parameters</h2>
      <div className="parameter-list">
        {parameters.map((parameter) => (
          <label className="parameter-row" key={parameter.key}>
            <span>
              <strong>{parameter.label.en}</strong>
              <small>{parameter.physicalMeaning}</small>
            </span>
            <span className="parameter-control-shell">
              {parameter.kind === "number" ? (
                <input
                  aria-label={parameter.label.en}
                  onChange={(event) => onChange?.(parameter.key, Number(event.currentTarget.value))}
                  value={Number(values?.[parameter.key] ?? parameter.default)}
                  max={parameter.range[1]}
                  min={parameter.range[0]}
                  step={parameter.step ?? 1}
                  type="range"
                />
              ) : parameter.kind === "select" ? (
                <select
                  aria-label={parameter.label.en}
                  onChange={(event) => onChange?.(parameter.key, event.currentTarget.value)}
                  value={String(values?.[parameter.key] ?? parameter.default)}
                >
                  {parameter.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label.en}
                    </option>
                  ))}
                </select>
              ) : parameter.kind === "toggle" ? (
                <input
                  aria-label={parameter.label.en}
                  checked={Boolean(values?.[parameter.key] ?? parameter.default)}
                  onChange={(event) => onChange?.(parameter.key, event.currentTarget.checked)}
                  type="checkbox"
                />
              ) : (
                <span className="placeholder-control">{formatDefault(parameter)}</span>
              )}
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}
