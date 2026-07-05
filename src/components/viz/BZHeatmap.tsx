"use client";

import { useEffect, useRef } from "react";
import { VizFrame } from "./types";

export interface BZHeatmapProps {
  title?: string;
  values?: Float32Array;
  gridSize?: number;
  colorMap?: "diverging" | "cyclic" | "sequential";
  shaderReady?: boolean;
  onProbe?: (probe: { ix: number; iy: number; value: number; kx: number; ky: number }) => void;
}

function color(value: number, maxAbs: number, colorMap: BZHeatmapProps["colorMap"]) {
  const scaled = maxAbs > 0 ? Math.max(-1, Math.min(1, value / maxAbs)) : 0;
  if (colorMap === "sequential") {
    const t = Math.max(0, Math.min(1, scaled));
    return [20 + 80 * t, 184 * t, 166 + 50 * (1 - t), 255];
  }
  if (colorMap === "cyclic") {
    const angle = (scaled + 1) * Math.PI;
    return [
      130 + 100 * Math.cos(angle),
      130 + 100 * Math.cos(angle - (2 * Math.PI) / 3),
      130 + 100 * Math.cos(angle + (2 * Math.PI) / 3),
      255
    ];
  }
  return scaled >= 0
    ? [40 + 210 * scaled, 70 + 70 * (1 - scaled), 110 * (1 - scaled), 255]
    : [70 * (1 + scaled), 90 * (1 + scaled), 230 + 20 * -scaled, 255];
}

export function BZHeatmap({
  title = "BZHeatmap",
  values,
  gridSize = 0,
  colorMap = "diverging",
  shaderReady = true,
  onProbe
}: BZHeatmapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !values || gridSize <= 0) {
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    const image = context.createImageData(gridSize, gridSize);
    const maxAbs = values.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
    for (let index = 0; index < values.length; index += 1) {
      const rgba = color(values[index], maxAbs, colorMap);
      image.data[index * 4] = rgba[0];
      image.data[index * 4 + 1] = rgba[1];
      image.data[index * 4 + 2] = rgba[2];
      image.data[index * 4 + 3] = rgba[3];
    }
    context.putImageData(image, 0, 0);
  }, [colorMap, gridSize, values]);

  if (!values || gridSize <= 0) {
    return <VizFrame subtitle={`${gridSize || "N"} x ${gridSize || "N"} · ${colorMap} · shaderReady=${shaderReady}`} title={title} />;
  }

  return (
    <div className="canvas-viz">
      <canvas
        aria-label={title}
        height={gridSize}
        onPointerDown={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const ix = Math.max(0, Math.min(gridSize - 1, Math.floor(((event.clientX - rect.left) / rect.width) * gridSize)));
          const iy = Math.max(0, Math.min(gridSize - 1, Math.floor(((event.clientY - rect.top) / rect.height) * gridSize)));
          const kx = -Math.PI + (2 * Math.PI * (ix + 0.5)) / gridSize;
          const ky = -Math.PI + (2 * Math.PI * (iy + 0.5)) / gridSize;
          onProbe?.({ ix, iy, value: values[ix * gridSize + iy], kx, ky });
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") {
            const rect = event.currentTarget.getBoundingClientRect();
            const ix = Math.max(0, Math.min(gridSize - 1, Math.floor(((event.clientX - rect.left) / rect.width) * gridSize)));
            const iy = Math.max(0, Math.min(gridSize - 1, Math.floor(((event.clientY - rect.top) / rect.height) * gridSize)));
            const kx = -Math.PI + (2 * Math.PI * (ix + 0.5)) / gridSize;
            const ky = -Math.PI + (2 * Math.PI * (iy + 0.5)) / gridSize;
            onProbe?.({ ix, iy, value: values[ix * gridSize + iy], kx, ky });
          }
        }}
        ref={canvasRef}
        width={gridSize}
      />
      <div className="canvas-viz__label">
        <strong>{title}</strong>
        <span>{gridSize} x {gridSize} · {colorMap}</span>
      </div>
    </div>
  );
}
