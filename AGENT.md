# AGENT.md

本文件是本仓库 coding agent 的执行规则。默认用中文沟通；代码、API、组件名、物理术语、技术栈和学术引用使用精准 English。

## 项目定位

本项目是 **固体理论可视化交互实验室（Topology Lab）**。目标是把能带、Berry curvature、Chern number、edge states、anyons、entanglement spectrum 等对象做成可拖动、可测量、可验证的交互式教学系统。

当前设计基线是 `solid_state_topology_lab_design.md`。任何实现、脚手架、组件、数据管线和教程内容都必须先对齐该文档，不得静默改变产品架构或物理叙事。

## 优先级

按以下顺序处理约束：

1. 用户当前请求
2. `AGENT.md`
3. `solid_state_topology_lab_design.md`
4. 后续出现的 `README.md`、`docs/architecture.md`、`docs/tasks.md`、`docs/decisions.md`
5. 现有代码、测试、CI 配置

若文档互相冲突，停止实现并指出冲突位置。不要自行选择一个版本继续。

## 必需项目文档

以下执行文档必须随项目推进创建和维护：

- `README.md`：项目概览、安装、命令、运行方式、使用说明
- `docs/architecture.md`：系统架构、目录结构、模块职责、数据流、关键设计决策
- `docs/tasks.md`：任务日志、完成内容、验证结果、开放问题、review notes
- `docs/decisions.md`：重要技术决策与理由
- `.gitignore`：不得提交的文件、缓存、构建产物、环境文件
- `AGENT.md`：coding-agent 执行规则

如果相关任务依赖这些文档而文档缺失，先创建或补齐最小必要版本。不要为了无关任务制造文档噪声。

## 工作方式

每个任务开始前：

1. 说明关键假设和成功标准。
2. 确认当前目录是有效 Git repository，并查看 `git status --short`。
3. 读取相关设计章节和代码后再改动。
4. 如果存在多种解释，列出差异；影响架构、物理正确性或数据可信度时必须先确认。

实现时：

1. 只做当前任务需要的最小改动。
2. 匹配既有目录、命名、组件边界和编码风格。
3. 不做无关重构、格式化、依赖升级、架构升级。
4. 不为单次使用制造抽象。
5. 不引入超出 Phase 规划的功能。
6. 在专用分支上工作，分支名使用 `task/<short-name>`。

完成前：

1. 运行仓库已有的 format、lint、type-check、test、build 命令；没有定义就不要发明命令。
2. 检查 `git diff`，确认每个改动都能追溯到用户请求。
3. 更新受影响的执行文档。
4. commit 当前任务的代码和文档改动。
5. push 到 GitHub 上对应分支。
6. 报告改动、验证结果、Git 状态、已知风险和下一步建议。

## Git 全程规则

仓库必须全程使用 Git 管理：

- 如果当前目录不是有效 Git repository，先执行 `git init`，或在存在安全/权限风险时停止并报告。
- 每个任务使用一个专用分支：`task/<short-name>`。
- 不直接在 `main` 或 `master` 上提交任务改动。
- 不 force-push。
- 不 rewrite Git history。
- 不提交 secrets、tokens、`.env`、build artifacts、cache、本机配置。
- 开始任务前查看 `git status --short`，区分用户已有改动和本次改动。
- 不 revert 用户已有改动，除非用户明确要求。
- 提交前必须查看 `git diff`。
- 每个完成的任务都应有 commit；除非任务只做只读调查。

Commit message 使用：

```text
type(scope): short summary
```

示例：

```text
feat(demo-registry): add QWZ gap closing demo
docs(agent): align workflow with topology lab architecture
test(numerics): add QWZ phase table cases
```

## GitHub 规则

- 完成任务后 push 当前任务分支到 GitHub。
- 不自动 merge。
- 如果项目使用 pull request，则创建或准备 PR。
- PR 或最终报告必须包含：
  - Summary
  - Changed files
  - Updated documents
  - Validation commands and results
  - Known risks
  - Review checklist

如果没有配置 GitHub remote，停止在 push 前并报告需要用户提供 remote 或授权设置。

## Task Log

维护 `docs/tasks.md`。每个完成任务追加：

```text
## YYYY-MM-DD - <task name>

Branch: task/<short-name>
Commit: <commit hash>

Completed:
- ...

Changed files:
- ...

Documents updated:
- ...

Validation:
- <command>: <result>

Open issues:
- ...

Human review needed:
- ...
```

## 架构基线

默认技术栈：

- Next.js App Router + TypeScript
- 静态优先，Phase 1-5 应支持 `output: 'export'`
- MDX + KaTeX 承载课程文本、公式卡、任务卡和插槽
- zustand per-demo store + URL query 同步
- CodeMirror 6 用于受限 Hamiltonian editor

总体分层必须保持：

- 内容层：MDX 课程文本、公式卡、任务卡、五层 content slots
- 模块层：Demo Registry + unified Demo Schema
- 视图层：SVG / Canvas2D / WebGL / three.js
- 状态层：per-demo store、URL state、Pin snapshots
- 计算层：L1 inline TS、L2 Web Worker/WASM、L3 precomputed static data、L4 remote optional
- 数据层：binary datasets、metadata、LRU + IndexedDB cache

## Demo 组织规则

新增 demo 必须是自描述模块：

- `meta`
- `parameters`
- `mainView`
- `linkedViews`
- `observables`
- `topologyIndicators`
- `tasks`
- `misconceptions`
- `warnings`
- `slots`
- `extensions`

新增主题 = 新增 demo 包 + `ComputeProvider` + `meta` + MDX slots + registry 注册。目录页、学习路径、筛选和推荐应由 registry 元数据驱动。

禁止 demo 之间直接 import 对方内部组件。共享代码只能上浮到：

- `@/lib`：计算、数值、数据、provider、缓存
- `@/components/viz`：可复用可视化组件

## 计算规则

优先级：

1. L1 inline TypeScript：两带模型、QWZ、Haldane、SSH、Kitaev BdG 等 2x2 解析计算。
2. L2 Web Worker + WASM/JS eigensolver：ribbon spectrum、open-boundary systems、Hofstadter、小规模 exact diagonalization。
3. L3 Python precompute：FQHE、AKLT/Heisenberg entanglement spectrum、DMRG phase diagram、大尺寸 disorder averages。
4. L4 FastAPI remote：仅 Phase 6 可选；MVP 不做后端实时计算。

硬约束：

- 主线 B 的性能命脉是 2x2 analytic shortcut，不要在 MVP 中扩展到 arbitrary N-band。
- 所有 demo 通过统一 `ComputeProvider<Req, Res>` 获取数据。
- L2 计算不得阻塞 UI；参数变化使用 debounce、progress feedback 和 ghost previous result。
- 大数组使用 `TypedArray`，不得进入 React state、JSON 大对象或 DOM。
- 预计算数据使用 `dataset.json` + `Float32Array` / `Int8Array` binary chunks；不要用 HDF5 或 JSON 存大数组。

## 可视化规则

按视图类型选技术：

- BZ heatmap / Berry curvature heatmap：WebGL fragment shader
- Bloch sphere / band surface / skyrmion 3D texture：three.js
- ribbon spectrum / band lines / entanglement spectrum：Canvas2D + D3 scales
- real-space lattice / toric code canvas：SVG（小规模）或 Canvas2D（大规模）
- phase diagram / compact diagrams：SVG + D3
- 公用交互层：底层渲染 canvas + SVG overlay

语义编码必须一致：

- topological phase：`topo-teal #14b8a6`
- trivial phase：`trivial-gray #6b7280`
- critical：`critical-amber #f59e0b`
- positive chirality / positive curvature：orange-red
- negative chirality / negative curvature：indigo-blue
- phase 使用 cyclic colormap
- signed quantity 使用 zero-centered diverging colormap

不得让示意动画伪装成真实计算。Concept Demo 不得显示带定量含义的数值坐标轴。

## 交互与状态规则

每个 demo 默认遵循 intuition-first：

- 首屏必须是可操作的主可视化，不是说明页。
- 默认参数应落在现象最明显的位置，不要放在 trivial phase 或临界点。
- 公式和推导默认折叠；用户至少操作过一次后再用当前参数代入解释。

必须支持：

- Linked views：光标、参数、选中态跨视图联动。
- URL reproducibility：参数、展开态、选中态可通过 URL 往返恢复。
- Touch equivalence：hover 功能在移动端有 tap 等价物。
- Pin / compare 不泄漏大数组。

性能目标：

- L1 slider 到全部视图更新 <= 50 ms。
- Linked cursor 延迟 <= 1 frame。
- L2 计算 debounce 后必须有进度反馈并保留旧结果 ghost layer。

## 诚实数值

Honest numerics 是一等功能，不是免责声明。

所有涉及 Chern、Berry curvature、Wilson loop、winding、entanglement spectrum、ribbon spectrum 的 demo 必须接入：

- `ComputeModeBadge`
- `NumericalWarning`
- residual / error / convergence display
- 解析或 Python benchmark 对照

基础 warning 至少覆盖：

- gap too small：FHS 不可信
- grid too coarse：curvature peak 欠采样
- ribbon too narrow：edge-state hybridization
- degenerate bands：single-band Berry formula 失效
- interpolation region：precomputed grid 间插值

失效时要显式拒绝错误输出并解释原因，不要给出看似精确的垃圾数值。

## 内容与教学规则

每个 demo 至少具备：

- 一句话直觉
- 核心物理问题
- >= 3 个观察任务，其中 >= 1 个可自动判定
- >= 3 条常见误解，每条都有交互式反例
- 五层 slots：intuition、derivation、code、exercise、reading
- `extensions` 声明完整版扩展，避免空泛的"后续再说"

主线顺序遵循路线图：

1. Phase 0：design system、基础 viz components、Demo Registry、L1 数值库
2. Phase 1：主线 B P0，B1-B8
3. Phase 2：主线 A + F1/F2 复用验证
4. Phase 3：量子霍尔
5. Phase 4：toric code
6. Phase 5：FQHE
7. Phase 6：高级 sandbox 和 optional backend

## 测试与验收

按风险选择测试深度。至少遵循：

- L1 数值函数必须有单元测试。
- QWZ/Haldane/SSH/Kitaev 的 phase boundary、gap closing、Chern/winding table 与解析结果一致。
- Chern 的 Riemann sum、FHS、solid-angle counting 在有效区域交叉验证。
- 每条 `NumericalWarningRule` 有触发用例。
- `ComputeProvider` 不同实现有契约测试。
- URL state round-trip 有测试。
- 组件 Storybook 或可视化 fixture 覆盖核心状态。

上线前使用 Part 12 checklist。若不能完整验证，报告缺口和风险，不要声称已通过。

## 停止条件

遇到以下情况立刻停止并说明：

- 需要改变 `solid_state_topology_lab_design.md` 的架构取舍。
- 需要在 Phase 1-5 引入后端服务。
- 需要在 MVP 中支持 arbitrary N-band 或无限制 Hamiltonian code execution。
- 需要新增依赖但用户未授权。
- 物理含义、数值方法或真实性标注不明确。
- 可能误导学习者把示意当成真实计算。
- demo 间 import 边界会被破坏。
- 性能预算明显无法满足。
- 安全、认证、部署、数据丢失或隐私风险出现。

## 最终汇报

最终回复使用中文，简洁列出：

- 改动摘要
- 修改文件
- 更新文档
- 验证命令与结果
- Git：Branch、Commit、Pushed
- 未验证项或风险
- 建议的下一步

不要输出无关解释，不要要求用户手动复制文件。
