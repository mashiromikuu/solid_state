"use client";

import { useEffect, useRef } from "react";
import { VizFrame } from "./types";

export interface LatticeWavefunctionViewProps {
  title?: string;
  amplitudes?: Float32Array;
  phases?: Float32Array;
  width?: number;
}

export function LatticeWavefunctionView({ title = "LatticeWavefunctionView", width = 40, amplitudes, phases }: LatticeWavefunctionViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !amplitudes) {
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    const height = canvas.height;
    const max = Math.max(1e-12, ...Array.from(amplitudes));
    context.clearRect(0, 0, canvas.width, height);
    context.fillStyle = "#111827";
    context.fillRect(0, 0, canvas.width, height);
    const cell = canvas.width / width;
    amplitudes.forEach((amp, index) => {
      const x = (index % width) * cell + cell / 2;
      const y = Math.floor(index / width) * cell + cell / 2;
      const radius = Math.max(1.5, Math.sqrt(amp / max) * cell * 0.42);
      const phase = phases?.[index] ?? 0;
      context.fillStyle = `hsl(${((phase / (2 * Math.PI)) * 360 + 360) % 360} 85% 58%)`;
      context.beginPath();
      context.arc(x, y, radius, 0, 2 * Math.PI);
      context.fill();
    });
  }, [amplitudes, phases, width]);

  if (!amplitudes) {
    return <VizFrame subtitle={`wavefunction strip shell · W=${width}`} title={title} />;
  }

  return (
    <div className="canvas-viz">
      <canvas aria-label={title} height={320} ref={canvasRef} width={640} />
      <div className="canvas-viz__label">
        <strong>{title}</strong>
        <span>area=|psi|^2 · hue=arg psi</span>
      </div>
    </div>
  );
}
