export interface VizFrameProps {
  title: string;
  subtitle?: string;
  mode?: "placeholder" | "computed";
}

export function VizFrame({ title, subtitle, mode = "placeholder" }: VizFrameProps) {
  return (
    <div className={`viz-frame viz-frame--${mode}`}>
      <div className="viz-frame__grid" aria-hidden="true" />
      <div className="viz-frame__label">
        <strong>{title}</strong>
        {subtitle ? <span>{subtitle}</span> : null}
      </div>
    </div>
  );
}
