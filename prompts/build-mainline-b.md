# Build Mainline B Project Prompt

将下面整段 prompt 复制给 coding agent 执行。它的目标是从当前仓库的 `AGENT.md` 与 `solid_state_topology_lab_design.md` 出发，生成可运行的 Topology Lab 主线 B 项目。

````text
你是本仓库的 coding agent。请全程遵守 `AGENT.md`，并以 `solid_state_topology_lab_design.md` 为产品与技术设计基线。默认中文沟通；代码、API、组件名、物理术语、技术栈使用 English。

任务目标：
构建一个可运行、可验证、可静态导出的 Next.js + TypeScript 应用，实现 Topology Lab 的主线 B：二维能带拓扑 MVP。MVP 范围只包含 B1-B8：

- B1 Two-band Hamiltonian Explorer
- B2 Gap Closing and Topological Phase Transition
- B3 Berry Curvature Heatmap
- B4 Chern Number Accumulator
- B5 Bloch Sphere Wrapping
- B6 Chern Insulator Ribbon Spectrum
- B7 Bulk-Boundary Correspondence
- B8 Edge State Wavefunction Viewer

不要实现 B9/B10/B11，不要实现主线 A/C/D/E/F，不要引入后端服务，不要支持 arbitrary N-band，不要执行无限制 Hamiltonian code execution。

成功标准：
1. `pnpm install` 后可运行 `pnpm dev` 打开主线 B 应用。
2. `pnpm build` 成功，Next.js 使用静态优先配置，Phase 1-5 不依赖后端。
3. 首页不是 landing page，而是可操作的主线 B 学习路径/工作台，能进入 B1-B8。
4. B1-B8 每个 demo 都有真实交互、参数控制、测量面板、ComputeModeBadge、NumericalWarning 接入点、URL state round-trip。
5. L1 两带 QWZ 数值库完整实现并有单元测试：energy、gap、phase table、Berry curvature、Riemann Chern、FHS Chern、solid-angle count。
6. B6/B7/B8 的 L2 ribbon 计算不阻塞 UI；MVP 可先用 Web Worker + JS Jacobi/QR fallback，WASM 只预留接口，不强行完成。
7. 全部代码通过 lint、type-check、test、build。
8. 任务完成后 commit 并 push 当前任务分支到 GitHub。

先做这些准备：
1. 查看 Git 状态：`git status --short`。
2. 如当前分支不是专用任务分支，创建 `task/mainline-b-mvp`。
3. 阅读 `AGENT.md`。
4. 阅读 `solid_state_topology_lab_design.md` 的 Part 1、Part 2、Part 3、Part 4、Part 7、Part 8 中 B1-B8、Part 9、Part 10、Part 11、Part 12。
5. 明确报告你的实现假设和阶段计划。

硬性架构：
- Framework: Next.js App Router + TypeScript.
- State: zustand per-demo store + URL query sync.
- Content: MDX-ready slots; MVP 可先用 typed content objects，但结构必须保留 `slots`.
- Formula: KaTeX.
- 3D: three.js.
- 2D numeric plots: Canvas2D + D3 scales.
- Heatmap: WebGL fragment shader if feasible;若首轮时间不足，可用 Canvas2D fallback，但必须保留 `BZHeatmap` 抽象与 shader-ready API。
- Code editor: CodeMirror 6 接口可预留；B1/B3/B5 MVP 可先不开启完整 editor，但 registry meta 要标记 codeEditor capability。
- No backend for MVP.
- No large numeric arrays in React state; use TypedArray, refs, worker cache, and lightweight derived state.

建议目录结构：
- `app/layout.tsx`
- `app/page.tsx`
- `app/b/[demoId]/page.tsx`
- `src/demos/registry.ts`
- `src/demos/schema.ts`
- `src/demos/b1-two-band/`
- `src/demos/b2-gap-closing/`
- `src/demos/b3-berry-curvature/`
- `src/demos/b4-chern-accumulator/`
- `src/demos/b5-bloch-wrapping/`
- `src/demos/b6-ribbon-spectrum/`
- `src/demos/b7-bulk-boundary/`
- `src/demos/b8-edge-wavefunction/`
- `src/components/viz/`
- `src/components/ui/`
- `src/components/layout/`
- `src/lib/numerics/`
- `src/lib/providers/`
- `src/lib/state/`
- `src/lib/url-state/`
- `src/workers/`
- `src/styles/tokens.css`
- `tests/numerics/`
- `docs/tasks.md`
- `docs/architecture.md`
- `docs/decisions.md`

Demo schema 必须包含：
```ts
interface DemoMeta {
  id: string;
  storyline: 'B';
  title: LocalizedString;
  oneSentenceIntuition: string;
  physicalQuestion: string;
  model: ModelRef[];
  computeMode: ('inline'|'worker'|'precomputed'|'remote')[];
  authenticity: 'concept'|'model'|'precomputed-model';
  difficulty: { math: 1|2|3|4|5; compute: 1|2|3|4|5 };
  value: { visualization: 1|2|3|4|5; interactivity: 1|2|3|4|5 };
  mvpPriority: 'P0'|'P1'|'P2';
  webgl: boolean;
  codeEditor: boolean;
  phase: 1;
  prerequisites: string[];
}

interface DemoDefinition {
  meta: DemoMeta;
  parameters: ParameterSpec[];
  mainView: ViewSpec;
  linkedViews: ViewSpec[];
  observables: ObservableSpec[];
  topologyIndicators: IndicatorSpec[];
  tasks: LearningTask[];
  misconceptions: Misconception[];
  warnings: NumericalWarningRule[];
  slots: ContentSlots;
  extensions: ExtensionSlot[];
}
```

QWZ 固定模型：
```ts
H(k) = sin(kx) sigma_x + sin(ky) sigma_y + (m + cos(kx) + cos(ky)) sigma_z
E_pm = +/- |d|
C = 0 for |m| > 2
C = -1 for 0 < m < 2
C = +1 for -2 < m < 0
critical m = -2 at Gamma, 0 at X/Y, +2 at M
default grid = 129 x 129, adjustable 33-257
```

Numerics requirements：
- Implement `qwzD(kx, ky, m)` or equivalent without typo in exported API naming.
- Implement energy and gap analytically.
- Implement Berry curvature using normalized d-vector and finite differences.
- Implement Riemann Chern integral.
- Implement FHS Chern for gapped states.
- Implement solid-angle count for B5.
- Gate invalid Chern output near gap closing; do not emit fake integers.
- Table-driven tests must cover m = -3, -1, 1, 3 and critical neighborhoods.
- Cross-check Riemann, FHS, solid-angle for gap > 0.1.

ComputeProvider abstraction：
```ts
interface ComputeProvider<Req, Res> {
  mode: 'inline' | 'worker' | 'precomputed' | 'remote';
  compute(req: Req, opts?: { signal?: AbortSignal }): Promise<Res>;
  estimateCost(req: Req): 'instant' | 'short' | 'long';
}
```

Required shared components：
- `DemoShell`
- `DemoNav`
- `ParameterPanel`
- `MeasurementPanel`
- `ComputeModeBadge`
- `NumericalWarningBadge`
- `TopologyBadge`
- `GapMeter`
- `PhaseAxisSlider`
- `LinkedCursorController`
- `ObservationTaskCard`
- `FormulaCard`
- `BZHeatmap`
- `BlochSphereView`
- `BandPathPlot`
- `BandSurfaceView`
- `ChernAccumulator`
- `RibbonSpectrumView`
- `LatticeWavefunctionView`

Visual tokens：
- `topo-teal #14b8a6`
- `trivial-gray #6b7280`
- `critical-amber #f59e0b`
- positive chirality / positive curvature: orange-red
- negative chirality / negative curvature: indigo-blue
- phase quantities use cyclic colormap
- signed quantities use zero-centered diverging colormap
- UI 默认深色底，提供 light mode token hook 但不必完整 polish。

Global interaction requirements：
- 默认参数必须落在现象最明显处，不落在 trivial phase 或临界点。
- 所有 slider 支持键盘方向键。
- hover 必须有 touch/tap 等价。
- Linked cursor across related views.
- URL must preserve parameters, selected demo, selected state, and expanded slot state where implemented.
- L1 slider to view update target <= 50 ms for 129 x 129 on normal laptop.
- L2 worker computations use debounce and show progress/ghost previous result.

B1 requirements：
- Route: `/b/b1-two-band`.
- Views: d-vector field, Bloch sphere, band path plot.
- Controls: m, t, model QWZ/trivial reference; custom model UI may be placeholder.
- Measurements: min gap, argmin k, local d, local E.
- Tasks: find gap closing point; compare QWZ and trivial reference; show t changes scale but not topology.
- MVP can skip full CodeMirror editor but must keep extension slot.

B2 requirements：
- Route: `/b/b2-gap-closing`.
- Views: 3D band surface, 1D phase axis, GapMeter.
- Controls: m, scan play, surface grid.
- Show critical lines at m=-2,0,+2 and correct gap closing k points.
- Crossing critical point triggers pulse and Chern badge update.

B3 requirements：
- Route: `/b/b3-berry-curvature`.
- Views: BZ Berry curvature heatmap, mini Bloch sphere, mini gap map.
- Controls: m, grid N, band lower/upper, colormap mode.
- Measurements: peak value, peak location, Riemann integral, FHS Chern.
- Warning: gap too small, grid too coarse.

B4 requirements：
- Route: `/b/b4-chern-accumulator`.
- Views: heatmap with scan line, accumulator tube/bar, phase axis.
- Controls: m, grid N, play/scrub.
- Show Riemann and FHS readouts.
- FHS must refuse near gap closing.

B5 requirements：
- Route: `/b/b5-bloch-wrapping`.
- Views: three.js sphere wrapping mesh, BZ thumbnail, winding counter.
- Controls: m, deformation slider, grid.
- Solid-angle count is real computation; deformation interpolation is marked as visual/concept.

B6 requirements：
- Route: `/b/b6-ribbon-spectrum`.
- Views: ribbon spectrum with edge-state coloring.
- Controls: m, W, boundary condition open/periodic, k sampling.
- L2 provider computes QWZ ribbon spectrum in worker. MVP may limit W for performance.
- Show worker status, previous result ghost, edge mode counter.

B7 requirements：
- Route: `/b/b7-bulk-boundary`.
- Views: split B3-like bulk Chern panel and B6-like edge spectrum panel.
- Controls: m, N, W, optional edge perturbation.
- Use independent compute chains for bulk Chern and edge mode count.
- Show lock indicator when C and edge mode count match.

B8 requirements：
- Route: `/b/b8-edge-wavefunction`.
- Views: ribbon spectrum selector and real-space wavefunction strip.
- Controls: selected state, m, W, boundary disorder optional, phase playback optional.
- Worker returns selected eigenvector on demand.
- Analyze centroid, IPR, xi by fitting log |psi(y)|^2 tail; show fit residual.

MVP implementation strategy：
1. Scaffold project and core architecture first.
2. Implement tokens, layout, registry, schema, URL state, common UI.
3. Implement L1 QWZ numerics with tests before visual demos.
4. Implement B1-B5 using L1 components and shared linked cursor.
5. Implement worker infrastructure and B6 provider with performance caps.
6. Implement B7 by composing B3/B6 components.
7. Implement B8 using B6 provider and selected eigenstate analysis.
8. Add docs and tests.
9. Run verification and commit/push.

Validation commands:
- `pnpm lint`
- `pnpm typecheck` or project-defined equivalent
- `pnpm test`
- `pnpm build`
- If a command is missing, add the script or report why not applicable.

Tests required:
- QWZ phase table.
- Gap closing parameter and k-point tests.
- Berry curvature/FHS/Solid-angle cross-check away from criticality.
- Warning rule trigger tests.
- URL state round-trip tests.
- Registry has exactly B1-B8 P0 demos for MVP.
- Worker provider basic compute contract for B6.

Docs required:
- `README.md`: setup, commands, project overview.
- `docs/architecture.md`: layers, directories, data flow, ComputeProvider, demo registry.
- `docs/tasks.md`: append current task log.
- `docs/decisions.md`: record key choices, especially JS eigensolver fallback, no backend, L1 2x2 analytic path.

Stop conditions:
- Need backend in Phase 1.
- Need arbitrary N-band.
- Need unrestricted code execution.
- Need new dependency that cannot be installed or justified.
- Numerical method unclear enough to risk wrong physics.
- Demo would mislabel concept as real computation.
- Performance budget clearly impossible.

Final report format:
Summary:
- ...

Changed files:
- ...

Documents updated:
- ...

Validation:
- command: result

Git:
- Branch:
- Commit:
- Pushed:

Risks:
- ...

Next suggested task:
- ...
````
