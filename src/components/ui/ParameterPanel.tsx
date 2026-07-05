import type { ParameterSpec } from "@/demos/schema";

function formatDefault(parameter: ParameterSpec) {
  if (parameter.kind === "button") {
    return "action";
  }
  return String(parameter.default);
}

export function ParameterPanel({ parameters }: { parameters: ParameterSpec[] }) {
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
                  defaultValue={parameter.default}
                  max={parameter.range[1]}
                  min={parameter.range[0]}
                  step={parameter.step ?? 1}
                  type="range"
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
