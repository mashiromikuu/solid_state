# Topology Lab · Mainline B MVP

静态优先的 Next.js + TypeScript 应用，用 registry 驱动主线 B：二维能带拓扑 B1-B8。

## Scope

- Included: B1-B8 Mainline B demos.
- Excluded: B9/B10/B11, mainlines A/C/D/E/F, backend services, arbitrary N-band support, unrestricted Hamiltonian code execution.
- MVP model baseline: QWZ two-band Chern insulator.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

The app is configured with `output: "export"` for Phase 1-5 static hosting.

## Architecture Skeleton Gate

The first milestone is an architecture skeleton only:

- App Router routes: `/` and `/b/[demoId]`.
- Registry contains exactly B1-B8.
- Demo pages render placeholder shells from shared schema metadata.
- Compute providers are interface stubs only.
- URL state serialization has round-trip tests.

No B1-B8 physics computation is implemented before the skeleton gate commit.
