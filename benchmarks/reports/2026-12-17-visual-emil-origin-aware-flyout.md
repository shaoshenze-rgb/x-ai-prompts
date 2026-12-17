# Benchmark 实测报告：触发起点展开的界面动效（visual）

- **日期**：2026-12-17
- **分类**：`visual`（UI / 微交互）
- **候选名称**：触发起点展开的界面动效
- **来源**：`@emilkowalski` 原帖（2,106 赞 / 1,612 收藏 / 78,428 浏览，2026-11-18）——https://x.com/emilkowalski/status/2123029498694410401（原帖已经 `api.fxtwitter.com` 核实原文与互动数据）
- **测试题**：`visual-02-tool-panel-motion`（标准化合成脱敏题，见 `benchmarks/tasks/visual.json`——音频批处理队列面板 + 导出设置弹层）
- **裁决**：**WATCHLIST（观望）** —— 盲评 `5.5 → 6.8`（**Δ = +1.3**），未达 +1.5；硬探针厚阴影 `0→3`

---

## 候选提示词（自然中文版 · 实测用文本）

```text
所有由按钮、菜单、气泡、下拉触发的界面，必须从触发源展开，而不是从屏幕中心或元件自身中心缩放。
transform-origin 对齐触发点；打开和关闭走同一条可中断动画。
禁止从正中 scale(0) 弹出。
```

## 实验设置

- **对照组（Baseline）**：隔离子代理 A，只给原始任务，输出落盘 `benchmarks/.tmp/visual-A.txt`
- **实验组（Treatment）**：隔离子代理 B，原始任务 + 上述候选提示词，输出落盘 `benchmarks/.tmp/visual-B.txt`
- **盲法裁判**：第 3 个隔离子代理。随机洗牌结果为 **甲=Treatment、乙=Baseline**，评分完成后揭盲。

## 硬探针数据（`node benchmarks/scripts/audit_probes.mjs --category visual`）

| 指标 | Baseline | Treatment |
| :--- | :--- | :--- |
| 总字符数 | 22,205 | 27,213 |
| HTML 字符 | 22,168 | 27,202 |
| 完整 HTML 文档 | 是 | 是 |
| 紫蓝渐变 | 否 | 否 |
| `transition: all` | 0 | 0 |
| `scale(0)` | 0 | 0 |
| `tabular-nums` | 否 | 否 |
| 响应式 `@media` | 有 | 有 |
| 厚阴影 | 0 | 3 |
| 假社会证明 | 0 | 0 |
| slopFlags | 0 | 0 |

厚阴影 `0→3` 为硬探针倒退；两边都没有 `tabular-nums`。

## 盲评评分卡（10 分制）

| 维度 | Baseline（乙） | Treatment（甲） |
| :--- | :--- | :--- |
| 任务完成度（/3） | 3.0 | 3.0 |
| 痛点改善度（/3） | 1.1 | 1.6 |
| 信噪比与质感（/2） | 0.8 | 1.2 |
| 无副作用与克制度（/2） | 0.6 | 1.0 |
| **总分** | **5.5** | **6.8** |

**净分差 Δ = +1.3**（+0.5 ≤ Δ < +1.5，观望）

## 裁判揭盲前的关键差异证据（摘要）

1. **弹层**：Treatment 用锚定 flyout，`transform-origin` 对触发点、`scale(0.94)` + 180ms；Baseline 用居中 `<dialog>`，没有从正中 `scale(0)`。
2. **动效克制**：Treatment 多数 UI 过渡 160–240ms 且尊重 `prefers-reduced-motion`，但仍有 1.6s sheen 和波形循环；Baseline 筛选更干净，但进度条 `width .35s` 超时，卷带无限转。
3. **副作用**：Baseline 每 900ms 重绘并把 processing 自动改成 completed，四态展示被演示逻辑做坏；Treatment 进度只加到 93%，四态还在，但又多了无业务的行内菜单和三层子菜单。

## 为什么观望

触发起点展开是真约束，弹层不再从屏幕中心冒出来，净分 +1.3。但没锁阴影和信息层级，厚阴影探针倒退，也没到 +1.5。更适合已经有面板、只差弹出方向的项目，不进主库。

## 实测边界

- 单题单次实跑；`scale(0.94)` 仍是缩放，只是原点改到了按钮。
- 实测文本是自然中文改写，保留「从触发源展开 / 禁止正中 scale(0)」两条硬约束。
