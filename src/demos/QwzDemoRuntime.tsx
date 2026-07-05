"use client";

import { useEffect, useMemo, useState } from "react";
import { DemoShell } from "@/components/layout/DemoShell";
import type { MeasurementValue, ParameterValue } from "@/components/ui";
import {
  BandPathPlot,
  BandSurfaceView,
  BlochSphereView,
  BZHeatmap,
  ChernAccumulator,
  VizFrame
} from "@/components/viz";
import type { DemoComponentProps, ViewSpec } from "@/demos/schema";
import {
  bandPathData,
  berryCurvatureGrid,
  cumulativeChern,
  dAt,
  dHatAtProbe,
  dNormGrid,
  fhsChern,
  gapGrid,
  normalizedGridN,
  qwzGap,
  qwzPhase,
  qwzReadouts,
  solidAngleChern,
  surfaceEnergySamples,
  type Band
} from "@/lib/numerics";
import { parseUrlState, serializeUrlState } from "@/lib/url-state";

type Params = Record<string, ParameterValue>;

const L1_DEMOS = new Set(["b1-two-band", "b2-gap-closing", "b3-berry-curvature", "b4-chern-accumulator", "b5-bloch-wrapping"]);

function defaultsFromDefinition({ definition }: DemoComponentProps): Params {
  const defaults: Params = {};
  for (const parameter of definition.parameters) {
    if (parameter.kind !== "button") {
      defaults[parameter.key] = parameter.default;
    }
  }
  return defaults;
}

function urlParamsFromLocation(): Params {
  if (typeof window === "undefined") {
    return {};
  }
  const parsed = parseUrlState(window.location.search);
  return Object.fromEntries(
    Object.entries(parsed).filter(([, value]) => typeof value === "string" || typeof value === "number" || typeof value === "boolean")
  ) as Params;
}

function numberParam(params: Params, key: string, fallback: number) {
  const value = params[key];
  return typeof value === "number" ? value : fallback;
}

function stringParam(params: Params, key: string, fallback: string) {
  const value = params[key];
  return typeof value === "string" ? value : fallback;
}

function boolParam(params: Params, key: string, fallback = false) {
  const value = params[key];
  return typeof value === "boolean" ? value : fallback;
}

function round(value: number | null | undefined, digits = 3) {
  return value == null || !Number.isFinite(value) ? "gated" : value.toFixed(digits);
}

function phaseTopology(m: number) {
  const phase = qwzPhase(m, 0.05);
  return {
    value: phase.chern,
    state: phase.label,
    detail: phase.label === "critical" ? "gap gated" : `nearest ${phase.nearestCritical}`
  } as const;
}

function cursorLabel(probe: { kx: number; ky: number; value?: number } | null) {
  if (!probe) {
    return undefined;
  }
  return `kx=${probe.kx.toFixed(2)}, ky=${probe.ky.toFixed(2)}${probe.value == null ? "" : `, value=${probe.value.toFixed(3)}`}`;
}

export default function QwzDemoRuntime({ definition }: DemoComponentProps) {
  const [params, setParams] = useState<Params>(() => ({ ...defaultsFromDefinition({ definition }), ...urlParamsFromLocation() }));
  const [probe, setProbe] = useState<{ kx: number; ky: number; value?: number } | null>(null);

  useEffect(() => {
    const query = serializeUrlState({ demo: definition.meta.id, ...params });
    window.history.replaceState(null, "", `${window.location.pathname}?${query}`);
  }, [definition.meta.id, params]);

  useEffect(() => {
    if (!boolParam(params, "scanPlay")) {
      return;
    }
    const id = window.setInterval(() => {
      setParams((current) => {
        const next = numberParam(current, "m", 1) + 0.03;
        return { ...current, m: next > 4 ? -4 : next };
      });
    }, 40);
    return () => window.clearInterval(id);
  }, [params]);

  const m = numberParam(params, "m", 1);
  const t = numberParam(params, "t", 1);
  const model = stringParam(params, "model", "qwz");
  const gridN = normalizedGridN(numberParam(params, "gridN", 129));
  const scrub = numberParam(params, "scrub", 1);
  const band = stringParam(params, "band", "lower") as Band;
  const deformation = numberParam(params, "deformation", 1);
  const readouts = useMemo(() => qwzReadouts(m, Math.min(gridN, 129)), [gridN, m]);

  const measurements = useMemo<Record<string, MeasurementValue>>(() => {
    const gap = readouts.gap;
    const local = probe ? dAt(probe.kx, probe.ky, m, t, model) : null;
    return {
      minGap: { value: round(gap.gap), detail: gap.argmin.map((point) => point.label).join("/") },
      argminK: { value: gap.argmin.map((point) => point.label).join("/") },
      localD: { value: local ? `(${local.map((value) => value.toFixed(2)).join(", ")})` : "tap BZ" },
      gap: { value: round(gap.gap), detail: gap.argmin.map((point) => point.label).join("/") },
      criticalPoint: { value: readouts.phase.nearestCritical },
      chern: { value: readouts.phase.chern },
      peak: { value: "see heatmap" },
      riemann: { value: round(readouts.riemann) },
      fhs: { value: readouts.fhs },
      residual: { value: readouts.riemann == null ? "gated" : Math.abs(readouts.riemann - Math.round(readouts.riemann)).toExponential(2) },
      solidAngle: { value: round(readouts.solid) },
      coverage: { value: deformation < 1 ? "concept interpolation" : "endpoint map" }
    };
  }, [deformation, m, model, probe, readouts, t]);

  const renderView = (view: ViewSpec) => {
    if (!L1_DEMOS.has(definition.meta.id)) {
      return undefined;
    }

    if (definition.meta.id === "b1-two-band") {
      if (view.id === "d-vector-field") {
        const grid = dNormGrid(m, 65, t, model);
        return <BZHeatmap colorMap="sequential" gridSize={grid.gridN} onProbe={setProbe} title={view.title.en} values={grid.values} />;
      }
      if (view.id === "bloch-sphere") {
        const vector = probe ? dHatAtProbe(probe.kx, probe.ky, m) : dHatAtProbe(0.6, 0.8, m);
        return <BlochSphereView title={view.title.en} vector={vector} />;
      }
      if (view.id === "band-path") {
        const path = bandPathData(m, t, model);
        return <BandPathPlot energies={path.energies} pathLabels={path.labels} title={view.title.en} />;
      }
    }

    if (definition.meta.id === "b2-gap-closing") {
      if (view.id === "band-surface") {
        return <BandSurfaceView energies={surfaceEnergySamples(m, 48)} gapPoint={{ x: 320, y: 160, label: qwzGap(m).argmin.map((point) => point.label).join("/") }} title={view.title.en} />;
      }
      if (view.id === "phase-axis") {
        return <VizFrame subtitle={`m=${m.toFixed(2)} · critical lines -2, 0, +2`} title={view.title.en} />;
      }
    }

    if (definition.meta.id === "b3-berry-curvature") {
      if (view.id === "berry-heatmap") {
        const grid = berryCurvatureGrid(m, gridN, band);
        return <BZHeatmap colorMap="diverging" gridSize={grid.gridN} onProbe={setProbe} title={view.title.en} values={grid.values} />;
      }
      if (view.id === "mini-bloch") {
        const vector = probe ? dHatAtProbe(probe.kx, probe.ky, m) : dHatAtProbe(Math.PI, Math.PI, m);
        return <BlochSphereView title={view.title.en} vector={vector} />;
      }
      if (view.id === "gap-map") {
        const grid = gapGrid(m, Math.min(gridN, 129));
        return <BZHeatmap colorMap="sequential" gridSize={grid.gridN} onProbe={setProbe} title={view.title.en} values={grid.values} />;
      }
    }

    if (definition.meta.id === "b4-chern-accumulator") {
      if (view.id === "chern-accumulator") {
        const data = cumulativeChern(m, Math.min(gridN, 129), "lower");
        return <ChernAccumulator cumulative={data.cumulative} finalValue={fhsChern(m, Math.min(gridN, 129), "lower", 0.05)} progress={scrub} title={view.title.en} />;
      }
      if (view.id === "curvature-map") {
        const grid = berryCurvatureGrid(m, Math.min(gridN, 129), "lower");
        return <BZHeatmap colorMap="diverging" gridSize={grid.gridN} onProbe={setProbe} title={view.title.en} values={grid.values} />;
      }
    }

    if (definition.meta.id === "b5-bloch-wrapping") {
      if (view.id === "bloch-wrapping") {
        const vector = probe ? dHatAtProbe(probe.kx, probe.ky, m) : dHatAtProbe(0.8, 0.6, m);
        return <BlochSphereView title={view.title.en} vector={vector} />;
      }
      if (view.id === "bz-thumbnail") {
        const grid = dNormGrid(m, Math.min(gridN, 97));
        return <BZHeatmap colorMap="cyclic" gridSize={grid.gridN} onProbe={setProbe} title={view.title.en} values={grid.values} />;
      }
      if (view.id === "winding-counter") {
        const solid = solidAngleChern(m, Math.min(gridN, 65), 0.05);
        return <VizFrame subtitle={`solid-angle count ${round(solid)} · deformation=${deformation.toFixed(2)}`} title={view.title.en} />;
      }
    }

    return undefined;
  };

  return (
    <DemoShell
      definition={definition}
      gapValue={readouts.gap.gap}
      linkedCursorLabel={cursorLabel(probe)}
      measurementValues={measurements}
      onParameterChange={(key, value) => setParams((current) => ({ ...current, [key]: value }))}
      parameterValues={params}
      renderView={renderView}
      topology={phaseTopology(m)}
      variant={L1_DEMOS.has(definition.meta.id) ? "demo" : "placeholder"}
    />
  );
}
