"use client";

import { useEffect, useRef } from "react";
import { VizFrame } from "./types";

export interface RibbonSpectrumViewProps {
  title?: string;
  energies?: Float32Array;
  edgeTags?: Int8Array;
  kCount?: number;
  stateCount?: number;
  ghostPrevious?: boolean;
  onSelectState?: (selection: { kIndex: number; bandIndex: number; energy: number }) => void;
}

export function RibbonSpectrumView({
  title = "RibbonSpectrumView",
  energies,
  edgeTags,
  kCount = 0,
  stateCount = 0,
  ghostPrevious = false,
  onSelectState
}: RibbonSpectrumViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !energies || kCount <= 0 || stateCount <= 0) {
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    const width = canvas.width;
    const height = canvas.height;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#111827";
    context.fillRect(0, 0, width, height);
    context.strokeStyle = "rgba(255,255,255,0.18)";
    context.beginPath();
    context.moveTo(0, height / 2);
    context.lineTo(width, height / 2);
    context.stroke();
    const maxAbs = Math.max(1, ...Array.from(energies, Math.abs));
    for (let k = 0; k < kCount; k += 1) {
      const x = (k / Math.max(1, kCount - 1)) * width;
      for (let band = 0; band < stateCount; band += 1) {
        const index = k * stateCount + band;
        const energy = energies[index];
        const y = height / 2 - (energy / maxAbs) * height * 0.42;
        const tag = edgeTags?.[index] ?? 0;
        context.fillStyle = tag > 0 ? "#f97316" : tag < 0 ? "#6366f1" : "rgba(170,180,195,0.45)";
        context.fillRect(x, y, tag === 0 ? 1.2 : 2.4, tag === 0 ? 1.2 : 2.4);
      }
    }
  }, [edgeTags, energies, kCount, stateCount]);

  if (!energies || kCount <= 0 || stateCount <= 0) {
    return <VizFrame subtitle={`Canvas2D spectrum shell · ghost=${ghostPrevious}`} title={title} />;
  }

  return (
    <div className="canvas-viz">
      <canvas
        aria-label={title}
        height={320}
        onPointerDown={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const kIndex = Math.max(0, Math.min(kCount - 1, Math.round(((event.clientX - rect.left) / rect.width) * (kCount - 1))));
          const yNorm = 1 - (event.clientY - rect.top) / rect.height;
          let bestBand = 0;
          let bestDistance = Infinity;
          for (let band = 0; band < stateCount; band += 1) {
            const energy = energies[kIndex * stateCount + band];
            const normalizedEnergy = 0.5 + energy / 6;
            const distance = Math.abs(normalizedEnergy - yNorm);
            if (distance < bestDistance) {
              bestDistance = distance;
              bestBand = band;
            }
          }
          onSelectState?.({ kIndex, bandIndex: bestBand, energy: energies[kIndex * stateCount + bestBand] });
        }}
        ref={canvasRef}
        width={640}
      />
      <div className="canvas-viz__label">
        <strong>{title}</strong>
        <span>{kCount} k points · {stateCount} states · ghost={String(ghostPrevious)}</span>
      </div>
    </div>
  );
}
