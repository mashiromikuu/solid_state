# Architecture

## Layers

1. Content layer: MDX-ready `slots` on every `DemoDefinition`.
2. Module layer: `src/demos/schema.ts` and `src/demos/registry.ts`.
3. View layer: shared shell components in `src/components/ui` and `src/components/viz`.
4. State layer: `zustand` store in `src/lib/state` plus URL serialization in `src/lib/url-state`.
5. Compute layer: `ComputeProvider<Req, Res>` in `src/lib/providers`; Phase 1 uses inline and worker modes, no backend.
6. Data layer: reserved for static datasets; no large arrays in React state.

## Demo Registry

Each demo package exports:

- `definition: DemoDefinition`
- default React component

The registry imports metadata for listing and exposes explicit lazy loaders for route-level loading.

Current registry scope is exactly:

- B1 `b1-two-band`
- B2 `b2-gap-closing`
- B3 `b3-berry-curvature`
- B4 `b4-chern-accumulator`
- B5 `b5-bloch-wrapping`
- B6 `b6-ribbon-spectrum`
- B7 `b7-bulk-boundary`
- B8 `b8-edge-wavefunction`

## ComputeProvider

```ts
interface ComputeProvider<Req, Res> {
  mode: "inline" | "worker" | "precomputed" | "remote";
  compute(req: Req, opts?: { signal?: AbortSignal }): Promise<Res>;
  estimateCost(req: Req): "instant" | "short" | "long";
}
```

`RemoteProvider` is intentionally disabled for Phase 1-5.

## Static-First Configuration

`next.config.mjs` uses:

```js
output: "export"
```

Dynamic demo routes are generated from the registry with `generateStaticParams`.

## MVP Runtime

`src/demos/QwzDemoRuntime.tsx` is the shared Mainline B client runtime:

- B1-B5: L1 inline QWZ calculations.
- B6-B8: debounced L2 ribbon provider calls with previous-result ghost state.
- All parameter changes flow through controlled `ParameterPanel` values and URL query synchronization.

Demo packages do not import each other. Shared code lives in `src/lib`, `src/components/ui`, and `src/components/viz`.
