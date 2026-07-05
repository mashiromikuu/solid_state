# Decisions

## ADR-0001: Static-first Mainline B

Decision: configure Next.js with `output: "export"` and keep Phase 1-5 backend-free.

Reason: Mainline B MVP is a client-side teaching lab with L1 inline TypeScript and L2 Web Worker computation. Static export keeps the deployment model simple and matches the product baseline.

## ADR-0002: Registry-driven demos

Decision: B1-B8 are self-described modules registered in `src/demos/registry.ts`.

Reason: The homepage, routes, navigation, and future filters should derive from metadata rather than hand-coded page lists.

## ADR-0003: Placeholder skeleton before physics

Decision: M0 implements component shells and provider interfaces only.

Reason: The task requires Architecture Skeleton Gate validation and commit before any concrete B demo physics or complex visualization implementation.

## ADR-0004: JS eigensolver fallback reserved

Decision: L2 ribbon spectrum will start from Web Worker + JS fallback in the Mainline B implementation phase; WASM remains an interface upgrade path.

Reason: B6-B8 must not block the UI, but the MVP does not require a completed WASM eigensolver before the skeleton gate.

## ADR-0005: One shared Mainline B runtime

Decision: B1-B8 use one shared `QwzDemoRuntime` rather than per-demo local view code.

Reason: The MVP must prove registry-driven reuse and avoid demo-to-demo imports. The runtime switches by `demoId` while keeping calculations in `@/lib/numerics` and reusable views in `@/components/viz`.
