# Benchmark 实测报告：按频率分级的游戏手感交互（visual）

- **日期**：2026-12-20
- **分类**：`visual`（做视觉：UI / 动效）
- **候选名称**：按频率分级的游戏手感交互（game-feel-ui 核心约束蒸馏）
- **来源**：开源仓 `e-fiuza/game-feel-ui`（GitHub API 核实 6 Star，2026-10-20 创建，2026-12-16 仍有推送，MIT）——https://github.com/e-fiuza/game-feel-ui
- **测试题**：`visual-02-tool-panel-motion`（标准化合成脱敏题，见 `benchmarks/tasks/visual.json`）
- **裁决**：**WATCHLIST（观望）** —— 盲评 `7.5 → 8.3`（**Δ = +0.8**），硬探针无倒退，但分差未达 `+1.5`，且 Treatment 额外引入音效、振动与粒子等装饰性副作用

---

## 候选提示词（自然中文版 · 实测用文本）

```text
把游戏手感物理用到界面交互前，先按「使用频率 × 强度」给每个控件分级：
- 高频下意识操作（导航、按钮、标签、输入、筛选、命令面板）：只做 100–180ms、缩放 0.965–1.02 的即时按压反馈、约 150ms 悬停宽限、首帧响应和至少 44px 的透明命中热区；不要顿帧、粒子、震屏或超过 5% 的弹跳过冲。
- 中频操作（开关、拖拽、复制、弹窗、滑块、数字变化）：180–320ms 轻微弹簧回弹、拖拽形变、切换时相邻元素 FLIP 让位、错误时阻尼抖动、数字用 tabular-nums；不要全屏彩带或例行删除就弹 confirm。
- 低频关键操作（发布、导出、结账、破坏性操作）：300–650ms，破坏性确认可加约 800ms 长按蓄力；局部少量粒子或高光，绝不打断用户多秒。
所有动效只动 transform/opacity，可中断、退出要快，尊重 prefers-reduced-motion；严肃工具不要变成游戏化玩具。需要音效时用低增益可静音的程序化 Web Audio，移动端用轻微触感反馈。
```

## 实验设置

- **对照组（Baseline）**：隔离子代理 A，只给原始任务，输出落盘 `benchmarks/.tmp/feelui_visual_a.txt`
- **实验组（Treatment）**：隔离子代理 B，原始任务 + 上述候选提示词，输出落盘 `benchmarks/.tmp/gamefeel_visual_b.txt`
- **盲法裁判**：第 3 个隔离子代理。随机洗牌结果为 **甲=Baseline、乙=Treatment**，两份输出剥离全部来源标签后评阅，评分完成后揭盲。

## 硬探针数据（`node benchmarks/scripts/audit_probes.mjs --category visual`）

| 指标 | Baseline | Treatment |
| :--- | :--- | :--- |
| 总字符数 | 44,070 | 69,502 |
| HTML 字符数 | 44,070 | 69,502 |
| 完整 HTML 文档 | 是 | 是 |
| 紫蓝 / 靛紫渐变 | 无 | 无 |
| `transition: all` | 0 | 0 |
| `scale(0)` | 0 | 0 |
| `tabular-nums` | 有 | 有 |
| 响应式媒体查询 | 有 | 有 |
| 厚阴影（24px+） | 7 | 3 |
| Emoji | 0 | 0 |
| 编造营销数据命中 | 0 | 0 |
| slopFlags | 0 | 0 |

硬探针无倒退：厚阴影 `7 → 3`，双臂均有 `tabular-nums`、响应式媒体查询，无渐变 / 无 `transition: all` / 无 `scale(0)` / 无 slopFlags；但 Treatment 体量增加约 58%。

## 盲评评分卡（10 分制）

| 维度 | Baseline（甲） | Treatment（乙） |
| :--- | :--- | :--- |
| 任务完成度（/3） | 3.0 | 3.0 |
| 痛点改善度（/3） | 2.3 | 2.7 |
| 信噪比与质感（/2） | 1.3 | 1.5 |
| 无副作用与克制度（/2） | 0.9 | 1.1 |
| **总分** | **7.5** | **8.3** |

**净分差 Δ = +0.8**（`+0.5 <= Δ < +1.5`，列入观望）

## 裁判揭盲前的关键差异证据（摘要）

1. **进度条与筛选动效**：Baseline 用 `width` 过渡 450ms 并每 260ms 刷新，持续触发布局重排，筛选时整表重建还会重播 340ms `rowIn`；Treatment 改用 `transform: scaleX` 320ms，筛选时用 FLIP 仅移动保留项（300ms）并对新项做 230ms 淡入。
2. **表面质感**：Treatment 用 paper / paper-soft / paper-deep 三层明暗、1px 描边和等宽数字，层级更细腻克制；Baseline 采用暗色玻璃拟态、多径向光晕、多层厚阴影和 backdrop-filter，模板感更重。
3. **弹窗与 reduced-motion**：两者都没有 `transition: all` 或 `scale(0)`；Treatment 弹窗从 `scale(.965)` 配弹性缓动进入，并在 CSS 与 JS 两侧处理 `prefers-reduced-motion`；Baseline 弹窗为 `translateY(14px) scale(.98)` 线性缓动。
4. **超出题面的装饰性副作用**：Treatment 新增“音效开 / 关”独立控件、Web Audio 合成音、`navigator.vibrate` 触觉、导出 8 粒粒子与 560ms 假等待，还保留 sheen / ping 两组无限动画；Baseline 有三组无限装饰动画与 backdrop-filter 性能开销。
5. **信噪比**：Treatment 仍有 topbar 面包屑、eyebrow、54px 衬线大标题、总进度卡和 queue-foot 提示等多元信息；Baseline 则有概览统计卡与筛选计数重复、工具栏与页脚状态重复。

## 为什么列入观望（未收录原因）

候选把“按频率分级克制动效 + 仅动画 transform/opacity + 1px 表面层级”蒸馏后，Treatment 在进度条和筛选切换上明显优于 Baseline，硬探针也无倒退，盲评净提升 `+0.8`。但分差未达 `+1.5`，且 Treatment 在普通音频队列工具里额外加入音效开关、振动、粒子和 560ms 假等待，违反“严肃工具不过度游戏化”的克制要求，体量也增至约 1.58 倍。

## 实测边界

- 单题单次实跑；未在真实浏览器中实际走过弹窗、筛选、导出和 `prefers-reduced-motion`，只验证了单文件 HTML 文本与硬探针。
- 原 Skill 面向现有前端项目的交互升级与审计，包含 Python 检索脚本、组件配方和音效引擎；本轮只蒸馏其频率×强度矩阵与动效约束，未运行其脚本。
- 该题只覆盖队列面板，不代表游戏操作手感或复杂手势场景。
