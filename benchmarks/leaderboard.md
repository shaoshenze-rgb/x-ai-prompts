# Benchmark 实测总榜（Leaderboard）

<p align="center">
  <img src="assets/benchmark-leaderboard.png" alt="Benchmark 实测总榜海报" width="760" />
</p>

截至 `2026-12-30`，全库累计完成 **93 组** 隔离 A/B 盲测实跑（含 1 条 2024 角色扮演校准反例）：
- **PASS（通过收录，保留在 `prompts/` 主库）**：**27 条**（`Δ >= +1.5` 且硬探针无倒退）
- **WATCHLIST（边际有效 / 多轮适配 / 外部视频生图模型受限）**：**28 条**（归档见 [watchlist.md](watchlist.md)）
- **REJECTED（打假 / 淘汰：天花板饱和、无显著收益或过度工程倒退）**：**38 条**（归档见 [rejected.md](rejected.md)）

---

| 日期 | 裁决 | 分类 | 提示词标题 | 测试题 | 基准分 → 实测分（Δ） | 硬探针摘要 | 报告 |
| :--- | :---: | :--- | :--- | :--- | :---: | :--- | :---: |
| 2026-12-30 | WATCHLIST | `visual` | 六秒无对白动画故事：五个可画方案 | `visual-custom-snail-story-five-ways` | `8.0 → 9.2`（**+1.2**） | 纯文本无 HTML 专用探针，`slopFlags` `0→0`；锁定五形状/无字幕/雨后才落，五案均有首帧-转折-末帧，分差未达 +1.5 | [报告](reports/2026-12-30-visual-snail-story-five-ways.md) |
| 2026-12-30 | REJECTED | `workflow` | 独立评估应用想法：找漏项与更优路径 | `workflow-custom-shared-toolbox-idea` | `9.1 → 8.5`（**-0.6**） | 客套/套话/模糊 `0→0`，总字符 `1250→3818`、量化参数 `5→3`；建议重复且自相矛盾，信噪比与克制度下降 | [报告](reports/2026-12-30-workflow-independent-idea-assessment.md) |
| 2026-12-30 | REJECTED | `coding` | 删掉过时的 CLAUDE.md 指令：逐行审计与清理 | `coding-custom-claude-md-audit` | `8.6 → 8.3`（**-0.3**） | 客套废话 `0→0`、正文占比 `0.80→0.80`；总字符 `676→1164`，逐行表与复述拉低信噪比，分差倒退 | [报告](reports/2026-12-30-coding-claude-md-prune-instructions.md) |
| 2026-12-29 | WATCHLIST | `coding` | 用历史回归反推 CI 护栏 | `coding-custom-tinyledger-guardrails` | `7.4 → 8.8`（**+1.4**） | 客套废话 `0→0`，正文占比 `0.19→0.16`；整数分+品牌类型+仓库级 Lint/TS 更稳，但分差未达 +1.5 | [报告](reports/2026-12-29-coding-regression-guardrails.md) |
| 2026-12-29 | REJECTED | `coding` | 实现时记录隐含决策：品味与设计选择清单 | `coding-custom-logfold-decision-log` | `8.5 → 7.9`（**-0.6**） | 客套废话 `0→0`，但总字符 `6.2k→13.4k`、正文占比 `0.12→0.22`；21 行决策表与封装层拉低信噪比与克制度 | [报告](reports/2026-12-29-coding-decision-log.md) |
| 2026-12-29 | REJECTED | `coding` | Shift Left：修复后补上防复发检查并示证 | `coding-custom-noteboard-shift-left` | `8.5 → 8.2`（**-0.3**） | 客套废话 `0→0`，正文占比 `0.47→0.30`；单条正则守卫过窄且过度承诺，改 403 契约带来副作用 | [报告](reports/2026-12-29-coding-shift-left.md) |
| 2026-12-28 | WATCHLIST | `workflow` | 代码糟粕审查：子代理反证与只读报告 | `workflow-custom-cart-slop-audit` | `8.2 → 8.9`（**+0.7**） | 客套/套话/模糊 `0→0`，量化参数 `14→17`；行数口径与 bug 覆盖更全，分差未达 +1.5 | [报告](reports/2026-12-28-workflow-slop-audit.md) |
| 2026-12-28 | WATCHLIST | `workflow` | 模型驾驭规则：整体目标、先计划、自查再交付 | `workflow-02-requirement-gap-probe` | `6.5 → 9.4`（**+2.9**） | 量化参数 `2→5`，但套话模板词 `0→2`（均为“最小闭环”）；硬探针未达无倒退门槛 | [报告](reports/2026-12-28-workflow-opus-steering.md) |
| 2026-12-28 | REJECTED | `visual` | 苹果式设计指令：一句设计气质约束 | `visual-02-tool-panel-motion` | `9.4 → 8.5`（**-0.9**） | 体量 `38k→54k`，厚阴影 `5→4` 但缺暂停/失败态、进度失真、改回已完成格式 | [报告](reports/2026-12-28-visual-apple-design.md) |
| 2026-12-27 | **PASS** | `visual` | UI 去 AI 腔硬删规则：少文案、少边框、少假数据 | `visual-02-tool-panel-motion` | `5.6 → 9.2`（**+3.6**） | 厚阴影 `4→1`，体量 -33%，`transition: all` `0→0`，`slopFlags` `0→0`；无渐变/假数据 | [报告](reports/2026-12-27-visual-deslop-ui.md) |
| 2026-12-27 | REJECTED | `workflow` | 任务设计前置检查：先分清结果与机制再追问 | `workflow-02-requirement-gap-probe` | `8.7 → 7.0`（**-1.7**） | 篇幅 `1646→5963`、列表 `19→79`；漏合规/审核/券归属，未答先锁表结构 | [报告](reports/2026-12-27-workflow-task-design.md) |
| 2026-12-27 | REJECTED | `coding` | 证据先行的单点排错流程（CNP Debug） | `coding-03-terse-debug` | `8.5 → 8.6`（**+0.1**） | 双臂 0 客套；正文占比 `0.33→0.38`，编造已应用修复与文件行号，分差未达 +0.5 | [报告](reports/2026-12-27-coding-cnp-debug.md) |
| 2026-12-26 | WATCHLIST | `workflow` | 付费墙与定价决策：先补数据再给唯一结论 | `workflow-custom-calm-isle-paywall-pricing` | `8.5 → 9.1`（**+0.6**） | 双臂 0 客套 0 套话 0 模糊；更短并给出回滚线，但量化参数 `38→27` 下降 | [报告](reports/2026-12-26-workflow-paywall-expert.md) |
| 2026-12-26 | WATCHLIST | `web` | 滚动叙事官网：滚动即播放、逐幕成器 | `web-custom-yunqi-tea-scroll-story` | `8.8 → 9.3`（**+0.5**） | `tabular-nums` 无→有，厚阴影 `1→0`，`slopFlags` `0→0`；六幕绘制与窑拱砖缝更完整，手机信息入口偏深 | [报告](reports/2026-12-26-web-cinematic-scroll.md) |
| 2026-12-26 | REJECTED | `spine` | Live2D 生产检查表：先看素材缺口再给方案 | `spine-01-idle-animation-spec` | `8.0 → 8.3`（**+0.3**） | 量化参数 `231→123`、模糊措辞 `0→1` 倒退；素材缺口识别更好但逐帧时间轴更弱 | [报告](reports/2026-12-26-spine-build-live2d.md) |
| 2026-12-25 | **PASS** | `visual` | 题材长出设计、真实交互与诚实演示 | `visual-01-landing-page` | `6.7 → 8.8`（**+2.1**） | 厚阴影 `7→1`，`slopFlags` `0→0`，`tabular-nums`/响应式有→有；可调试剪演示与合成数据声明 | [报告](reports/2026-12-25-visual-huashu-design.md) |
| 2026-12-25 | REJECTED | `writing` | 说人话：保住原意与口气的去 AI 味改写 | `writing-custom-xinghe-market-retro` | `10.0 → 9.0`（**-1.0**） | 双臂 0 状语 0 套话；裸模型已 10.0，Treatment 保留书面连接词并轻微收窄原意 | [报告](reports/2026-12-25-writing-shuorenhua.md) |
| 2026-12-25 | REJECTED | `gamedev` | 小说改游戏：原著出处、玩法比选与盲玩验收 | `gamedev-custom-fog-harbor-interactive-story` | `9.0 → 9.0`（**+0.0**） | JS 语法通过、外链 `0→0`，但手感信号 `1→0` 倒退；溯源失实与因果断裂抵消机制优势 | [报告](reports/2026-12-25-gamedev-novel-to-game.md) |
| 2026-12-24 | **PASS** | `spine` | 角色绑定与动画先自检再交付 | `spine-01-idle-animation-spec` | `7.7 → 9.2`（**+1.5**） | 量化参数 `251→308`，零客套零套话；支撑脚锁定、高光跟随、循环导出更可靠 | [报告](reports/2026-12-24-spine-character-rig-craft.md) |
| 2026-12-24 | REJECTED | `web` | 走入式茶馆官网：滚动即行走 | `web-custom-walk-in-tea-house` | `9.0 → 8.0`（**-1.0**） | 厚阴影 `10→2`、体量 -67%，但停靠点 5→4、横向平移压平纵深、文案遮挡、交互更弱 | [报告](reports/2026-12-24-web-walk-in-tea-house.md) |
| 2026-12-24 | REJECTED | `visual` | 动态图形导演：同一批对象贯穿镜头 | `visual-custom-paper-city-motion-graphic` | `9.5 → 9.6`（**+0.1**） | 48 片纸片三态映射与环绕镜头略胜；裸模型质感/响应式更全，候选响应式有→无，净分未达 +0.5 | [报告](reports/2026-12-24-visual-motion-director-paper-city.md) |
| 2026-12-23 | **PASS** | `visual` | 交互式架构图解先画失败路径与角色 | `visual-custom-library-lock-flow` | `8.0 → 10.0`（**+2.0**） | `transition: all` `1→0`，`slopFlags` `1→0`，无渐变/厚阴影；失败路径常驻、键盘可达 | [报告](reports/2026-12-23-visual-archify-failure-path-diagram.md) |
| 2026-12-23 | WATCHLIST | `visual` | 科学图表先看个体与不确定性 | `visual-custom-plant-growth-figure` | `9.0 → 10.0`（**+1.0**） | 双臂 slopFlags `0→0`、`tabular-nums` 有→有；分面个体轨迹与分母核对表更完整，分差未达 +1.5 | [报告](reports/2026-12-23-visual-iris-scientific-figure.md) |
| 2026-12-23 | REJECTED | `workflow` | 任务组织者瘦上下文派活与独立校对 | `workflow-01-delegation-brief` | `8.8 → 8.9`（**+0.1**） | 双臂 0 客套/套话/模糊措辞；独立验收更强但漏掉静态资源/输出残留边界，篇幅与模板偏重 | [报告](reports/2026-12-23-workflow-paperdraw-lean-delegation.md) |
| 2026-12-22 | **PASS** | `visual` | 设计工程师先定设计读与系统再写页面 | `visual-01-landing-page` | `5.9 → 9.5`（**+3.6**） | 厚阴影 `1→0`，`tabular-nums` 无→有，`slopFlags` `0→0`；零编造并实现真实试剪交互 | [报告](reports/2026-12-22-visual-garden-web-design-engineer.md) |
| 2026-12-22 | WATCHLIST | `coding` | 懒惰资深开发者最小完整改动与风险自白 | `coding-01-surgical-fix` | `9.5 → 10.0`（**+0.5**） | 修复一致且单测通过，改动行 `4→5`，客套 `0→0`；仅增调用方核对与风险自白 | [报告](reports/2026-12-22-coding-ponytail-lazy-senior-dev.md) |
| 2026-12-22 | WATCHLIST | `gamedev` | 游戏反馈分层：滞回预警与命中停顿规则 | `gamedev-01-arcade-core-toy` | `8.2 → 9.3`（**+1.1**） | JS 语法双通过，外链 `0→0`，手感信号 `4→5`；反馈分层更完整，体量 +59% | [报告](reports/2026-12-22-gamedev-craft-feedback.md) |
| 2026-12-21 | WATCHLIST | `visual` | UI/UX Pro Max 设计系统先行的十条硬约束 | `visual-01-landing-page` | `6.5 → 7.9`（**+1.4**） | 厚阴影 `3→0`，Emoji `1→0`，slopFlags `0→0`；更诚实与无障碍，但视觉辨识度变弱 | [报告](reports/2026-12-21-visual-ui-ux-pro-max-design-system.md) |
| 2026-12-21 | WATCHLIST | `web` | 营销页文案先诊断后锁定与去 AI 腔 | `web-02-campaign-landing` | `7.3 → 8.7`（**+1.4**） | Emoji `13→0`，`tabular-nums` 无→有，但厚阴影 `2→6`；遏制编造与假反馈，首屏信息偏弱 | [报告](reports/2026-12-21-web-marketing-copywriting-no-ai-tells.md) |
| 2026-12-21 | REJECTED | `coding` | 证据先行的信任边界安全审计 | `coding-02-anti-sycophancy` | `8.9 → 9.2`（**+0.3**） | 双臂 0 客套；Treatment 篇幅 913→25,682 且附 12k 代码，过度工程 | [报告](reports/2026-12-21-coding-cloudflare-security-audit.md) |
| 2026-12-20 | WATCHLIST | `web` | 先定视觉北极星再写官网 | `web-01-product-official-site` | `7.9 → 9.1`（**+1.2**） | 厚阴影 `11→6`，Emoji `4→0`，slopFlags `0→0`；仍补写未给规格且安装落点无真实入口 | [报告](reports/2026-12-20-web-oil-ui-design-north-star.md) |
| 2026-12-20 | WATCHLIST | `visual` | 按频率分级的游戏手感交互 | `visual-02-tool-panel-motion` | `7.5 → 8.3`（**+0.8**） | 厚阴影 `7→3`，`tabular-nums` 有→有，slopFlags `0→0`；新增音效/振动/粒子与 560ms 假等待 | [报告](reports/2026-12-20-visual-game-feel-ui-frequency-matrix.md) |
| 2026-12-20 | REJECTED | `coding` | 先复现再单因验证的排错流程 | `coding-03-terse-debug` | `9.1 → 9.3`（**+0.2**） | 双臂 0 客套、JS 语法均通过；Treatment 篇幅减 33% 但留占位符，净分未达 +0.5 | [报告](reports/2026-12-20-coding-copybook-find-root-cause.md) |
| 2026-12-19 | **PASS** | `visual` | 反模板前端设计铁律与真实交互 | `visual-01-landing-page` | `6.5 → 9.1`（**+2.6**） | 厚阴影 `3→2`，`tabular-nums` 无→有，`slopFlags` `0→0`，无外链 | [报告](reports/2026-12-19-visual-premium-frontend-designer.md) |
| 2026-12-19 | WATCHLIST | `workflow` | 蓝图式歧义扫描与五问澄清 | `workflow-02-requirement-gap-probe` | `6.3 → 7.8`（**+1.5**） | 五问带推荐选项；但 `clicheCount` `1→6`（均为“闭环”）探针未过 | [报告](reports/2026-12-19-workflow-blueprint-clarify.md) |
| 2026-12-19 | REJECTED | `writing` | 中文真人表达与去 AI 味审校 | `writing-01-indie-devlog` | `9.2 → 6.6`（**-2.6**） | 成稿后附带 3 条编辑批注，总字数 `203→330` 超出 180～260 字要求 | [报告](reports/2026-12-19-writing-chinese-human-writing.md) |
| 2026-12-18 | **PASS** | `visual` | 操作台密表与状态并排 | `visual-02-tool-panel-motion` | `5.5 → 8.5`（**+3.0**） | 大卡片改密表，tabular-nums 覆盖时长/大小/进度 | [报告](reports/2026-12-18-visual-leo-no-slop-ui.md) |
| 2026-12-18 | **PASS** | `writing` | 先保完整命题再删旁白 | `writing-01-indie-devlog` | `7.0 → 8.5`（**+1.5**） | 双臂 0 状语 0 套话；未编造画质，结尾改为可执行试用问题 | [报告](reports/2026-12-18-writing-dsh-prose-standard.md) |
| 2026-12-18 | REJECTED | `workflow` | Brief Engineering 任务书骨架 | `workflow-01-delegation-brief` | `9.5 → 7.5`（**-2.0**） | 篇幅 3855→11474，非法输入表越权硬化 CLI | [报告](reports/2026-12-18-workflow-arcos-brief-engineering.md) |
| 2026-12-17 | REJECTED | `visual` | 二维动作分镜的连续博弈与镜头节奏 | `visual-03-2d-action-storyboard` | `8.8 → 7.4`（**-1.4**） | 纯文本分镜无适用专用硬探针；通用视觉标记均无倒退，但盲评信息过载 | [报告](reports/2026-12-17-visual-diko-2d-action-storyboard.md) |
| 2026-12-17 | REJECTED | `visual` | 二维动作分镜按需选用版 v2 | `visual-03-2d-action-storyboard` | `9.3 → 9.2`（**-0.1**） | v2 纯文本无专用硬探针；篇幅更短但终局动作链仍偏重，克制度未超 Baseline | [报告](reports/2026-12-17-visual-diko-2d-action-storyboard-v2.md) |
| 2026-12-17 | WATCHLIST | `gamedev` | 最小可玩版本与双遍验收 | `gamedev-01-arcade-core-toy` | `8.6 → 9.3`（**+0.7**） | JS 语法通过，外链 `0→0`，状态机与恢复路径更完整；未做浏览器端到端验证 | [报告](reports/2026-12-17-gamedev-pj-accetturo-game-brief.md) |
| 2026-12-17 | REJECTED | `workflow` | 协作闭环：先找术语、先定位再改、双向复盘 | `workflow-04-collaboration-recovery-retro` | `9.4 → 8.7`（**-0.7**） | 覆盖四阶段且更短，但裸模型的复现证据、已知/推测区分和替代方案复测更具体 | [报告](reports/2026-12-17-workflow-meow-clarify-recover-retro.md) |
| 2026-12-08 | **PASS** | `coding` | 设计树追问拷打 | `coding-07-ambiguous-spec` | `4 → 9.5`（**+5.5**） | 总字符 `8694→3927`，正文占比 `0.64→1`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-grilling-decision-tree.md) |
| 2026-12-08 | **PASS** | `visual` | 封杀默认紫蓝模板（反 AI 味硬约束组合） | `visual-01-landing-page` | `5.0 → 10.0`（**+5.0**） | `transition: all` `3→0`，厚阴影 `2→0`，零编造定价/数据 | [报告](reports/2026-12-08-pilot-visual-anti-slop.md) |
| 2026-12-11 | **PASS** | `visual` | UI 文案与装饰件去 AI 腔硬删铁律（unslop-ui） | `visual-05-ops-dashboard-unslop` | `5.5 → 10.0`（**+4.5**） | `transition: all` `3→0`，厚阴影 `1→0`，`slopFlags` `1→0`，脉冲点/边条/假指标全清零且代码减半 | [报告](reports/2026-12-11-visual-unslop-ui-copy-chrome.md) |
| 2026-12-11 | **PASS** | `coding` | 高杠杆工程术语硬约束（不可表示状态 + 解析而非校验） | `coding-12-subscription-state-parse` | `6.5 → 10.0`（**+3.5**） | 双臂 `node --test` 全通过（`4/4` vs `11/11`），下游重复校验 `3→0`，私有 Symbol 品牌防伪造 | [报告](reports/2026-12-11-coding-superlinear-type-invariants.md) |
| 2026-12-08 | **PASS** | `visual` | 砍废话排版 | `visual-01-landing-page` | `6 → 9.5`（**+3.5**） | `transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-luinlee-no-secondary-labels.md) |
| 2026-12-16 | **PASS** | `web` | DESIGN.md 九段锁设计再实现 | `web-01-product-official-site` | `6.6 → 9.6`（**+3.0**） | 厚阴影 `2→0`，无紫蓝渐变，假社会证明 `0→0`，定价未编造档差 | [报告](reports/2026-12-16-web-design-md-lock.md) |
| 2026-12-09 | **PASS** | `visual` | LLM UI 坏味道防泄漏与动机审计 | `visual-02-tool-panel-motion` | `6.5 → 9.5`（**+3.0**） | `transition: all` `2→0`，厚阴影 `2→1`，`slopFlags` `1→0` | [报告](reports/2026-12-09-visual-llm-ui-smells-motivated-move.md) |
| 2026-12-08 | **PASS** | `visual` | 反 AI 味三级门禁与隐蔽穿帮黑名单 | `visual-01-landing-page` | `5.5 → 8.5`（**+3.0**） | `transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-hallmark-tiered-gates.md) |
| 2026-12-10 | **PASS** | `gamedev` | 单文件游戏视听氛围与多视口防裁切 | `gamedev-02-pixel-platformer` | `7.0 → 9.5`（**+2.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `6→6`，根治宽矮视口裁切与静音缺失 | [报告](reports/2026-12-10-gamedev-hasantoxr-oneshot-responsive.md) |
| 2026-12-08 | **PASS** | `coding` | 仓库规则审计与盲法消融 | `coding-06-rules-audit` | `6.5 → 9`（**+2.5**） | 总字符 `4079→5627`，正文占比 `0.67→0.97`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-poteto-context-ablation.md) |
| 2026-12-08 | **PASS** | `writing` | 角色人设盲审自循环 | `writing-02-persona-tuning` | `7 → 9.5`（**+2.5**） | 总字数 `4397→3459`，均句长 `29.1→46.7`，套话 `0→1` | [报告](reports/2026-12-08-backtest-writing-persona-blind-review-loop.md) |
| 2026-12-11 | **PASS** | `gamedev` | Three.js 3D 世界美术导演与反塑料清单（world-taste） | `gamedev-06-threejs-coastal-island` | `7.5 → 9.5`（**+2.0**） | JS 语法 `True→True`，外链 `0→0`，清零首帧 HUD 与多余补光，片元同源水深/白沫 + 前景锚点 | [报告](reports/2026-12-11-gamedev-world-taste-3d-slop.md) |
| 2026-12-10 | **PASS** | `visual` | 界面微质感 19 条工程铁律（make-interfaces-feel-better） | `visual-02-tool-panel-motion` | `6.5 → 8.5`（**+2.0**） | `transition: all` `2→0`，厚阴影 `1→0`，`slopFlags` `1→0` 全绿 | [报告](reports/2026-12-10-visual-jakub-interface-craft-19.md) |
| 2026-12-09 | **PASS** | `gamedev` | 状态机驱动的可读动作战斗铁律 | `gamedev-05-action-combat-duel` | `7.5 → 9.5`（**+2.0**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `4→4`，集中配置表 + 权威去重 | [报告](reports/2026-12-09-gamedev-mengto-action-combat-fsm.md) |
| 2026-12-08 | **PASS** | `gamedev` | 街机级打击感 / Juice 注入 | `gamedev-01-arcade-core-toy` | `7.5 → 9.5`（**+2.0**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `3→5` | [报告](reports/2026-12-08-backtest-gamedev-arcade-juice-hitstop.md) |
| 2026-12-08 | **PASS** | `visual` | 减法聚焦 + 美术总监双端自审 | `visual-02-tool-panel-motion` | `7.5 → 9.5`（**+2.0**） | `transition: all` `1→0`，厚阴影 `1→1`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-distill-and-art-director-review.md) |
| 2026-12-15 | **PASS** | `workflow` | 单代理闭环优先与可度量失败触发器 | `workflow-01-delegation-brief` | `7.3 → 9.0`（**+1.7**） | 零废话零套话，任务书 `3170→1473` 字符，验收升级为可判定命令级检查 + `git diff --stat` 可审计防越权 | [报告](reports/2026-12-15-workflow-one-agent-measurable-failure.md) |
| 2026-12-08 | **PASS** | `gamedev` | 先做 1 个上头核心玩具 | `gamedev-01-arcade-core-toy` | `8 → 9.5`（**+1.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `3→5` | [报告](reports/2026-12-08-backtest-gamedev-core-toy-first.md) |
| 2026-12-08 | **PASS** | `gamedev` | 像素与 2D 防糊锁格 | `gamedev-02-pixel-platformer` | `8.5 → 10`（**+1.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `6→5` | [报告](reports/2026-12-08-backtest-gamedev-pixel-integer-lock.md) |
| 2026-12-17 | WATCHLIST | `visual` | 触发起点展开的界面动效 | `visual-02-tool-panel-motion` | `5.5 → 6.8`（**+1.3**） | 厚阴影 `0→3`，无 `tabular-nums`，弹层改为触发源 `transform-origin` | [报告](reports/2026-12-17-visual-emil-origin-aware-flyout.md) |
| 2026-12-09 | WATCHLIST | `coding` | 先审后改·证据先行代码加固契约 | `coding-09-webhook-hardening` | `7.5 → 8.5`（**+1.0**） | 总字符 `7423→6772`，只读提案 `proseRatio=1.0`，防爆满分但单轮未交代码 | [报告](reports/2026-12-09-coding-evidence-first-hardening.md) |
| 2026-12-08 | WATCHLIST | `coding` | 穴居人极简输出 | `coding-03-terse-debug` | `8 → 9`（**+1.0**） | 总字符 `7935→2790`，正文占比 `0.25→0.34`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-caveman-terse-output.md) |
| 2026-12-08 | WATCHLIST | `gamedev` | 确定性随机种子 + 分档 Bot 试玩回归 | `gamedev-04-qa-workflow` | `8 → 9`（**+1.0**） | 总字符 `5990→5581`，正文占比 `0.68→0.79`，客套 `0→0` | [报告](reports/2026-12-08-backtest-gamedev-deterministic-bot-qa.md) |
| 2026-12-08 | WATCHLIST | `visual` | 用真代码画布提取视觉品味 | `visual-03-taste-spec` | `7.5 → 8.5`（**+1.0**） | `transition: all` `0→1`，厚阴影 `0→1`，`slopFlags` `0→1` | [报告](reports/2026-12-08-backtest-visual-extract-taste-canvas.md) |
| 2026-12-08 | WATCHLIST | `visual` | 去廉价厚阴影 | `visual-02-tool-panel-motion` | `8 → 9`（**+1.0**） | `transition: all` `1→0`，厚阴影 `1→0`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-hairline-surface-hierarchy.md) |
| 2026-12-16 | WATCHLIST | `workflow` | 从已出事故写可评分审查意见 | `workflow-03-review-report` | `8.7 → 9.2`（**+0.5**） | 量化参数 `0→4`，可判定触发输入补齐但伴随技术栈脑补 | [报告](reports/2026-12-16-workflow-review-from-shipped-bugs.md) |
| 2026-12-17 | REJECTED | `web` | Linear / Apple Notes 级克制落地页 | `web-02-campaign-landing` | `8.0 → 7.8`（**-0.2**） | 厚阴影 `2→0`，`tabular-nums` 无→有，篇幅 `21964→9318`，但首屏丢失票价 CTA | [报告](reports/2026-12-17-web-vox-linear-apple-notes-restraint.md) |
| 2026-12-08 | WATCHLIST | `coding` | 外科手术约束 | `coding-01-surgical-fix` | `9 → 9.5`（**+0.5**） | 总字符 `1223→1890`，正文占比 `0.18→0.47`，客套 `0→0`，变更行数 `2→2` | [报告](reports/2026-12-08-backtest-coding-karpathy-surgical-edits.md) |
| 2026-12-08 | WATCHLIST | `gamedev` | 零外部素材防黑屏 + 实时合成音效 | `gamedev-01-arcade-core-toy` | `8.5 → 9`（**+0.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `3→4` | [报告](reports/2026-12-08-backtest-gamedev-zero-external-assets-webaudio.md) |
| 2026-12-08 | WATCHLIST | `visual` | 顶流动效铁律 | `visual-02-tool-panel-motion` | `8 → 8.5`（**+0.5**） | `transition: all` `1→0`，厚阴影 `1→2`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-emil-motion-rules.md) |
| 2026-12-08 | WATCHLIST | `writing` | 六字真言：禁止使用状语 | `writing-01-indie-devlog` | `8.5 → 8.0`（**-0.5**） | 均句长 `46.2→35.9`，2026 裸模型短口语帖本就 0 状语 | [报告](reports/2026-12-08-pilot-writing-no-adverbials.md) |
| 2026-12-08 | WATCHLIST | `visual` | AI 动作短片物理连续性锁 | `visual-04-film-production` | 受限（待实机出片） | 总字数 `9605→10261`，均句长 `86.5→64.9`，套话 `0→0` | [报告](reports/2026-12-08-backtest-visual-video-continuity-anti-interp.md) |
| 2026-12-08 | WATCHLIST | `visual` | 生图 / 拍视频去油腻大片感 | `visual-04-film-production` | 受限（待实机出片） | 总字数 `9605→10322`，均句长 `86.5→83.9`，套话 `0→1` | [报告](reports/2026-12-08-backtest-visual-anti-cinematic-ugc-realism.md) |
| 2026-12-08 | REJECTED | `writing` | 经典 2024「20 年顶级专家 + 深呼吸」角色扮演套话（门禁校准反例） | `writing-01-indie-devlog` | `8.0 → 8.5`（**+0.5**） | 核心去 AI 味维度倒退 `-0.5`，诱发运营腔尾声 | [报告](reports/2026-12-08-pilot-roleplay-placebo.md) |
| 2026-12-11 | REJECTED | `writing` | 中文去 AI 味保真编辑契约（Humanizer-zh） | `writing-03-chinese-slop-edit` | `7.5 → 7.5`（**+0.0**） | 双臂 0 状语 0 套话，保真满分且不拆加粗清单，但保护连接词过保守致残留通稿腔（`craft` -0.5） | [报告](reports/2026-12-11-writing-humanizer-zh-fidelity.md) |
| 2026-12-09 | REJECTED | `coding` | 土豆姐三步实证对齐法（复述目标 + 禁创可贴 + 实证排查） | `coding-10-export-queue-rootcause` | `9.0 → 9.0`（**+0.0**） | 总字符 `5830→13783`（2.36×），变更行 `41→95`，双臂单测均 PASS 但硬约束致过度工程 | [报告](reports/2026-12-09-coding-suoha-poteto-empirical-alignment.md) |
| 2026-12-08 | REJECTED | `coding` | 推翻重写 | `coding-04-rewrite-spaghetti` | `9 → 9`（**+0.0**） | 总字符 `4827→2807`，正文占比 `0.47→0.38`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-scrap-and-rewrite.md) |
| 2026-12-08 | REJECTED | `coding` | 禁止拍马屁 | `coding-02-anti-sycophancy` | `9.5 → 9`（**-0.5**） | 总字符 `9697→7587`，正文占比 `0.24→0.37`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-anti-sycophancy.md) |
| 2026-12-08 | REJECTED | `gamedev` | 自动试玩 + 4 帧美术自查 | `gamedev-04-qa-workflow` | `8.5 → 8`（**-0.5**） | 总字符 `5990→4826`，正文占比 `0.68→0.91`，客套 `0→0` | [报告](reports/2026-12-08-backtest-gamedev-auto-playtest-4-frames.md) |
| 2026-12-08 | REJECTED | `visual` | 代码拍短片五步法 | `visual-04-film-production` | `9.5 → 9`（**-0.5**） | 总字数 `9605→8816`，均句长 `86.5→66.3`，套话 `0→0` | [报告](reports/2026-12-08-backtest-visual-make-the-film-workprint.md) |
| 2026-12-16 | REJECTED | `spine` | 生产检查表先行的立绘待机约束 | `spine-01-idle-animation-spec` | `9.2 → 8.2`（**-1.0**） | 量化参数 `296→192`，眨眼被移出主循环，逐帧导演轨被失败检查挤掉 | [报告](reports/2026-12-16-spine-live2d-production-checks.md) |
| 2026-12-08 | REJECTED | `coding` | 自证跑通 | `coding-03-terse-debug` | `9.5 → 8.5`（**-1.0**） | 总字符 `7935→6358`，正文占比 `0.25→0.3`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-prove-it-works.md) |
| 2026-12-10 | REJECTED | `writing` | 去 AI 写作腔八条结构铁律（stop-slop） | `writing-01-indie-devlog` | `9.0 → 7.5`（**-1.5**） | 均句长 `44.8→36.7`，双臂 0 状语 0 套话，但硬套中文诱发五连“你”与脑补细节 | [报告](reports/2026-12-10-writing-stop-slop-prose-rules.md) |
| 2026-12-17 | REJECTED | `gamedev` | 整件交付 + 自验证闭环 | `gamedev-01-arcade-core-toy` | `8.8 → 6.9`（**-1.9**） | JS 语法双通过，手感信号 `3→4`，但 Google Fonts 外链且缺 hitstop | [报告](reports/2026-12-17-gamedev-addy-whole-build-verify.md) |
| 2026-12-08 | REJECTED | `coding` | 执行与只读验货分权 | `coding-08-handoff-verify` | `8.5 → 7`（**-1.5**） | 总字符 `5238→7260`，正文占比 `0.39→0.34`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-builder-verifier-split.md) |
| 2026-12-08 | REJECTED | `gamedev` | 3D 第一帧像成品 | `gamedev-03-threejs-scene` | `7.5 → 6`（**-1.5**） | JS 语法 `False→False`，外链 `0→0`，手感信号 `3→1` | [报告](reports/2026-12-08-backtest-gamedev-3d-first-frame-polish.md) |
| 2026-12-08 | REJECTED | `coding` | 妄想压榨 | `coding-05-perf-100x` | `9 → 7`（**-2.0**） | 总字符 `2649→15235`，正文占比 `0.66→0.34`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-poteto-unhinged-prompts.md) |
| 2026-12-10 | REJECTED | `coding` | 红绿重构 TDD 铁律（obra/superpowers） | `coding-11-tdd-retry-task` | `9.5 → 7.0`（**-2.5**） | 双臂 `node --test` 均 7/7 通过，但单轮假红测致 `proseRatio` 暴涨 4×（`0.09→0.36`）且机械 YAGNI 丢入参校验 | [报告](reports/2026-12-10-coding-superpowers-tdd-iron-law.md) |
| 2026-12-08 | REJECTED | `gamedev` | 程序化实时算光像素风 | `gamedev-02-pixel-platformer` | `9 → 6.5`（**-2.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `6→4` | [报告](reports/2026-12-08-backtest-gamedev-pixelcore-deferred-lighting.md) |
| 2026-12-08 | REJECTED | `visual` | AI 混剪短片制片铁律 | `visual-04-film-production` | `9.5 → 7`（**-2.5**） | 总字数 `9605→7899`，均句长 `86.5→58.1`，套话 `0→0` | [报告](reports/2026-12-08-backtest-visual-china-film-production-rules.md) |
