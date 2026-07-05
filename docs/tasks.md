# Task Log

## 2026-07-05 - Mainline B MVP

Branch: task/mainline-b-mvp
Commit: 92138b3

Completed:
- Read `AGENT.md`.
- Read requested sections of `solid_state_topology_lab_design.md`.
- Created Architecture Skeleton files for routes, schema, registry, providers, URL state, components, tests, and docs.
- Verified homepage and every `/b/<demoId>` placeholder route in dev server.

Changed files:
- Next.js App Router scaffold.
- Demo schema, registry, and B1-B8 placeholder modules.
- Shared layout, UI, and visualization component shells.
- Provider interface stubs, worker protocol types, URL state helper, and zustand store.
- Validation tests and static-first project configuration.

Documents updated:
- `README.md`
- `docs/architecture.md`
- `docs/tasks.md`
- `docs/decisions.md`

Validation:
- `pnpm install --config.confirm-modules-purge=false`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed, 2 files / 6 tests.
- `pnpm build`: passed, static routes generated.
- Dev route check: `/` and B1-B8 routes returned HTTP 200.

Open issues:
- Mainline B physics and visualization implementation starts only after skeleton commit.

Human review needed:
- None for M0 assumptions.

## 2026-07-05 - L1 QWZ numerics foundation

Branch: task/mainline-b-mvp
Commit: 00e92a5

Completed:
- Implemented `qwzD`, analytic energy, analytic gap, QWZ phase table, finite-difference Berry curvature, Riemann Chern, FHS Chern, solid-angle count, safe Chern gating, and warning id evaluation.
- Added table-driven tests for m = -3, -1, 1, 3 and critical points m = -2, 0, 2.
- Cross-checked Riemann, FHS, and solid-angle Chern away from gap closings.

Changed files:
- `src/lib/numerics/qwz.ts`
- `src/lib/numerics/index.ts`
- `tests/numerics/qwz.test.ts`

Documents updated:
- `docs/tasks.md`

Validation:
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed, 3 files / 20 tests.
- `pnpm build`: passed.

Open issues:
- No UI wiring yet; B1-B8 still render skeleton placeholders.

Human review needed:
- Check QWZ sign convention if external references with opposite convention are later added.

## 2026-07-05 - Shared visualization foundation

Branch: task/mainline-b-mvp
Commit: c9b4576

Completed:
- Upgraded shared UI controls to support controlled values and callbacks.
- Implemented Canvas2D `BZHeatmap`, SVG `BandPathPlot` and projected `BandSurfaceView`, working `ChernAccumulator`, Canvas2D `RibbonSpectrumView`, Canvas2D `LatticeWavefunctionView`, and lightweight three.js `BlochSphereView`.
- Added stable CSS for plot, canvas, accumulator, and three.js mount surfaces.

Changed files:
- `src/components/ui/*`
- `src/components/viz/*`
- `src/styles/tokens.css`

Documents updated:
- `docs/tasks.md`

Validation:
- `pnpm typecheck`: passed.
- `pnpm lint`: passed.
- `pnpm test`: passed, 3 files / 20 tests.
- `pnpm build`: passed.

Open issues:
- Shared components are not wired into B demo runtime yet.

Human review needed:
- Three.js sphere is intentionally lightweight; advanced camera controls remain future polish.

## 2026-07-05 - B1-B5 L1 demo implementation

Branch: task/mainline-b-mvp
Commit: 3b2bbbb

Completed:
- Added `QwzDemoRuntime` for B1-B5 with URL query synchronization, controlled parameters, linked cursor labels, QWZ readouts, and shared component wiring.
- Implemented derived L1 data helpers for d-norm grids, gap grids, band paths, surface samples, cumulative Chern, and readout bundles.
- Wired B1-B5 routes to real interactive QWZ views while leaving B6-B8 untouched for L2 phase.

Changed files:
- `src/demos/QwzDemoRuntime.tsx`
- `src/demos/b1-two-band/index.tsx`
- `src/demos/b2-gap-closing/index.tsx`
- `src/demos/b3-berry-curvature/index.tsx`
- `src/demos/b4-chern-accumulator/index.tsx`
- `src/demos/b5-bloch-wrapping/index.tsx`
- `src/lib/numerics/qwz-derived.ts`
- `src/lib/numerics/index.ts`
- `src/components/layout/DemoShell.tsx`

Documents updated:
- `docs/tasks.md`

Validation:
- `pnpm typecheck`: passed.
- `pnpm lint`: passed.
- `pnpm test`: passed, 3 files / 20 tests.
- `pnpm build`: passed.

Open issues:
- B6-B8 still use placeholder shells pending L2 worker/ribbon foundation.

Human review needed:
- Visual fidelity is MVP-level; physics calculations are real for B1-B5.

## 2026-07-05 - L2 ribbon worker foundation

Branch: task/mainline-b-mvp
Commit: 827676c

Completed:
- Implemented QWZ ribbon Hamiltonian construction, JS Jacobi symmetric eigensolver fallback, spectrum computation, edge tagging, selected eigenstate analysis, and xi/IPR/centroid extraction.
- Added `RibbonProvider` with browser Worker path and Node/test fallback path.
- Added `src/workers/ribbon.worker.ts` using the shared worker protocol style.
- Added deterministic small-system tests for matrix symmetry, eigensolver, spectrum shapes, eigenstate analysis, and provider contract.

Changed files:
- `src/lib/numerics/ribbon.ts`
- `src/lib/numerics/index.ts`
- `src/lib/providers/ribbon-provider.ts`
- `src/lib/providers/index.ts`
- `src/workers/ribbon.worker.ts`
- `tests/numerics/ribbon.test.ts`

Documents updated:
- `docs/tasks.md`

Validation:
- `pnpm typecheck`: passed.
- `pnpm lint`: passed.
- `pnpm test`: passed, 4 files / 25 tests.
- `pnpm build`: passed.

Open issues:
- B6-B8 UI wiring still pending; worker progress UI will be handled in M5.

Human review needed:
- JS Jacobi fallback is MVP-scale only; WASM eigensolver remains the planned upgrade path.

## 2026-07-05 - B6-B8 edge demo implementation

Branch: task/mainline-b-mvp
Commit: 45d8d41

Completed:
- Wired B6, B7, and B8 to `RibbonProvider` through debounced L2 compute calls.
- Added worker status, ghost previous result path, ribbon spectrum selection, bulk-edge split view, and edge-state wavefunction strip.
- Added selected-eigenstate analysis readouts for centroid, IPR, xi, and fit residual.

Changed files:
- `src/demos/QwzDemoRuntime.tsx`
- `src/demos/b6-ribbon-spectrum/index.tsx`
- `src/demos/b7-bulk-boundary/index.tsx`
- `src/demos/b8-edge-wavefunction/index.tsx`
- `src/styles/tokens.css`

Documents updated:
- `docs/tasks.md`

Validation:
- `pnpm typecheck`: passed.
- `pnpm lint`: passed.
- `pnpm test`: passed, 4 files / 25 tests.
- `pnpm build`: passed.

Open issues:
- L2 UI progress is coarse status-level progress, not per-k progress.

Human review needed:
- B6-B8 are real JS fallback computations but capped for MVP browser responsiveness.

## 2026-07-05 - Integration and release check

Branch: task/mainline-b-mvp
Commit: pending

Completed:
- Updated README, architecture, decisions, and task log for completed Mainline B MVP.
- Added architecture boundary test for demo-to-demo imports.
- Verified registry scope remains exactly B1-B8 P0.
- Verified dev server routes `/` and all B1-B8 pages return HTTP 200.

Changed files:
- `README.md`
- `docs/architecture.md`
- `docs/decisions.md`
- `docs/tasks.md`
- `tests/architecture-boundaries.test.ts`

Documents updated:
- `README.md`
- `docs/architecture.md`
- `docs/decisions.md`
- `docs/tasks.md`

Validation:
- `pnpm install --offline --config.confirm-modules-purge=false`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed, 5 files / 26 tests.
- `pnpm build`: passed.
- Dev route check: `/` and B1-B8 routes returned HTTP 200.

Open issues:
- Python Playwright was unavailable in this environment, so screenshot-level browser verification was not run.

Human review needed:
- Review visual polish and performance on a real laptop browser, especially B6-B8 worker compute caps.
