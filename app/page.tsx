import Link from "next/link";
import { DemoNav } from "@/components/layout/DemoNav";
import { ComputeModeBadge } from "@/components/ui/ComputeModeBadge";
import { demoRegistry } from "@/demos/registry";

export default function HomePage() {
  return (
    <div className="app-shell">
      <DemoNav />
      <main className="home-workbench">
        <header className="home-header">
          <div>
            <p className="eyebrow">Topology Lab · Mainline B MVP</p>
            <h1>Two-dimensional band topology workbench</h1>
            <p>
              Registry-driven path from two-band Hamiltonians to Berry curvature, Chern number,
              ribbon spectra, and edge-state wavefunctions.
            </p>
          </div>
          <div className="phase-summary">
            <strong>B1-B8 only</strong>
            <span>No backend · No arbitrary N-band · Static export</span>
          </div>
        </header>

        <section className="path-grid" aria-label="Mainline B learning path">
          {demoRegistry.map((demo, index) => (
            <Link className="demo-tile" href={`/b/${demo.id}`} key={demo.id}>
              <span className="demo-tile__index">B{index + 1}</span>
              <h2>{demo.definition.meta.title.en}</h2>
              <p>{demo.definition.meta.oneSentenceIntuition}</p>
              <ComputeModeBadge modes={demo.definition.meta.computeMode} />
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
