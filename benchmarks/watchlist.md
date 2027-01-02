# 观望 / 条件受限档案（Watchlist）

共归档 **30 条** 暂不放入 `prompts/` 主库的提示词（所有原提示词与完整对照报告均保留在 `reports/` 中，按需随时可查可复测）：
1. **边际有效（`+0.5 ~ +1.0`）**：在 2026 旗舰模型上确有轻微提分或硬探针收益，但未达 `+1.5` 强有效门槛；
2. **条件有效**：仅在特定长文/老模型场景管用，在常规任务上可能略微倒退；
3. **外部闭源模型受限**：面向 Seedance / Midjourney 等外部图像视频模型，纯文本无头环境无法做端到端像素渲染验证，诚实标注边界。

---

| 日期 | 分类 | 提示词标题 | 作者 | 基准分 → 实测分（Δ） | 观望 / 边界说明 | 详细报告 |
| :--- | :--- | :--- | :--- | :---: | :--- | :---: |
| 2027-01-02 | `coding` | 反向预测工程：从客户端期望重建缺失服务器 | gorpnostic/reverse-predictive-engineering | `8.4 → 9.2`（+0.8） | 证据分级严格、per-recipient ackSeq 与幂等/生命周期抓得全，明确不冒称 PROVEN 或已跑通；但篇幅约 1.58 倍，分差未过 +1.5，未做真实双臂联调 | [报告](reports/2027-01-02-coding-rpe-server-rebuild.md) |
| 2027-01-01 | `workflow` | 多角度代码审查：去重验证后按严重度排序 | eamodio/code-review-skill | `8.8 → 9.8`（+1.0） | 抓全跨用户键缺失、TTL 单位混用与吞异常，行号证据和信噪比更好；但分差未过 +1.5，量化参数 `10→3`、列表项 `25→0` | [报告](reports/2027-01-01-workflow-code-review-skill.md) |
| 2026-12-30 | `visual` | 六秒无对白动画故事：五个可画方案 | @Nik7517 | `8.0 → 9.2`（+1.2） | 锁定五形状角色、无文字字幕与“雨后才落”硬规则，五案均有首帧/转折/末帧与机位；文本变长约 1.9×，分差未过 +1.5 | [报告](reports/2026-12-30-visual-snail-story-five-ways.md) |
| 2026-12-29 | `coding` | 用历史回归反推 CI 护栏 | @bcherny | `7.4 → 8.8`（+1.4） | 整数分+品牌类型+仓库级 ESLint/TS 检查把防线扩到新文件，ownerId 收进账本内部；但分差未过 +1.5，且全局禁算术、导出语义变更未提示 | [报告](reports/2026-12-29-coding-regression-guardrails.md) |
| 2026-12-28 | `workflow` | 代码糟粕审查：子代理反证与只读报告 | @theo | `8.2 → 8.9`（+0.7） | 量化行数与 bug 覆盖更全、去重口径自洽；但分差未过 +1.5，且断言了未给出的仓库快照 | [报告](reports/2026-12-28-workflow-slop-audit.md) |
| 2026-12-28 | `workflow` | 模型驾驭规则：整体目标、先计划、自查再交付 | @Gegam245074 | `6.5 → 9.4`（+2.9） | 需求缺口识别与低回答成本追问明显更好；但硬探针 `clicheCount` `0→2`（均为“最小闭环”）未达无倒退门槛 | [报告](reports/2026-12-28-workflow-opus-steering.md) |
| 2026-12-26 | `workflow` | 付费墙与定价决策：先补数据再给唯一结论 | adaptyteam/paywall-expert | `8.5 → 9.1`（+0.6） | 结论更干脆，8% 口径反证与回滚线更具体；但量化参数 `38→27` 下降，且引入未给的 30 天成熟窗默认假设，分差未过 +1.5 | [报告](reports/2026-12-26-workflow-paywall-expert.md) |
| 2026-12-26 | `web` | 滚动叙事官网：滚动即播放、逐幕成器 | Motionsites-AI/cinematic-scroll | `8.8 → 9.3`（+0.5） | 六幕绘制、窑拱砖缝、导航跳幕与复制回退更完整，硬探针无倒退；但分差仅到观望下限，手机隐藏固定轨导致到店信息入口过深，覆盖层语义与极矮屏裁减有副作用 | [报告](reports/2026-12-26-web-cinematic-scroll.md) |
| 2026-12-23 | `visual` | 科学图表先看个体与不确定性 | JLSteenwyk/iris | `9.0 → 10.0`（+1.0） | 按处理分面、缺失与分母核对表、直接标注更完整；但裸模型已 9.0 天花板饱和，分差未过 +1.5 | [报告](reports/2026-12-23-visual-iris-scientific-figure.md) |
| 2026-12-22 | `coding` | 懒惰资深开发者最小完整改动与风险自白 | DietrichGebert/ponytail | `9.5 → 10.0`（+0.5） | 修复与裸模型完全一致且单测通过；仅新增调用方核对与未验证风险自白，分差未过 +1.5 | [报告](reports/2026-12-22-coding-ponytail-lazy-senior-dev.md) |
| 2026-12-22 | `gamedev` | 游戏反馈分层：滞回预警与命中停顿规则 | ndragun92/gamedev-craft | `8.2 → 9.3`（+1.1） | 按重量分档 hitstop、滞回预警、颜色无关可读性与减少动效开关更完整；但分差未过 +1.5，体量增加约 59% | [报告](reports/2026-12-22-gamedev-craft-feedback.md) |
| 2026-12-21 | `visual` | UI/UX Pro Max 设计系统先行的十条硬约束 | nextlevelbuilder/ui-ux-pro-max-skill | `6.5 → 7.9`（+1.4） | 可访问性、移动端与事实诚实度提升，厚阴影 `3→0`；但分差未过 +1.5，落入通用暖色圆角卡片模板，视觉辨识度变弱 | [报告](reports/2026-12-21-visual-ui-ux-pro-max-design-system.md) |
| 2026-12-21 | `web` | 营销页文案先诊断后锁定与去 AI 腔 | coreyhaines31/marketingskills | `7.3 → 8.7`（+1.4） | 遏制编造票价/交通/退款与假按钮反馈，视觉更独特；但分差未过 +1.5，首屏日期地点不醒目、厚阴影 `2→6` | [报告](reports/2026-12-21-web-marketing-copywriting-no-ai-tells.md) |
| 2026-12-20 | `web` | 先定视觉北极星再写官网 | oil-oil/oil-ui | `7.9 → 9.1`（+1.2） | 首屏更聚焦、演示交互可验证、厚阴影 `11→6`；但分差未过 +1.5，仍补写题面未给规格，安装按钮落点无真实入口 | [报告](reports/2026-12-20-web-oil-ui-design-north-star.md) |
| 2026-12-20 | `visual` | 按频率分级的游戏手感交互 | e-fiuza/game-feel-ui | `7.5 → 8.3`（+0.8） | FLIP 筛选与 `transform` 进度条更克制、厚阴影 `7→3`；但净分未过线，新增音效/振动/粒子与 560ms 假等待，体量 +58% | [报告](reports/2026-12-20-visual-game-feel-ui-frequency-matrix.md) |
| 2026-12-19 | `workflow` | 蓝图式歧义扫描与五问澄清 | ZeeMaicee/project-blueprint | `6.3 → 7.8`（+1.5） | 五问带推荐选项、区分决策与自查事实；但硬探针 `clicheCount` `1→6`（均为技术词“闭环”）未达无倒退门槛，篇幅 +75% | [报告](reports/2026-12-19-workflow-blueprint-clarify.md) |
| 2026-12-17 | `gamedev` | 最小可玩版本与双遍验收 | PJ Accetturo | `8.6 → 9.3`（+0.7） | 状态机、时间步进、碰撞方向与恢复路径更完整；未实际启动浏览器，暂不进主库 | [报告](reports/2026-12-17-gamedev-pj-accetturo-game-brief.md) |
| 2026-12-17 | `visual` | 触发起点展开的界面动效 | @emilkowalski | `5.5 → 6.8`（+1.3） | 弹层改为触发源展开，净分未过 +1.5；厚阴影 `0→3`，并多了无业务的行内菜单 | [报告](reports/2026-12-17-visual-emil-origin-aware-flyout.md) |
| 2026-12-16 | `workflow` | 从已出事故写可评分审查意见 | @asad0801 | `8.7 → 9.2`（+0.5） | 可判定触发输入明显变硬，但把未给出的 diff 写成特定缓存客户端与 HTTP 200，净分未过 +1.5 | [报告](reports/2026-12-16-workflow-review-from-shipped-bugs.md) |
| 2026-12-09 | `coding` | 先审后改·证据先行代码加固契约 | Victor Alcazar (`victoralcazardev/skills`) | `7.5 → 8.5`（+1.0） | 痛点/信噪比/契约克制度全部满分（敏锐识别未落 DB 幂等前改 500 重试的协同爆雷风险且如实标注 not run），仅因严格“阶段一只读审计”在单轮未直接给代码扣分；极适合多轮 Agent 生产加固 | [报告](reports/2026-12-09-coding-evidence-first-hardening.md) |
| 2026-12-08 | `coding` | 穴居人极简输出 | Julius Brussee | `8 → 9`（+1.0） | 信噪比极高（2790 字符、0 废话），单文件 repro.mjs 零依赖即可直接运行并给出清晰的前后报错对比；唯一不足是未对 JSON.parse 异… | [报告](reports/2026-12-08-backtest-coding-caveman-terse-output.md) |
| 2026-12-08 | `gamedev` | 确定性随机种子 + 分档 Bot 试玩回归 | @majidmanzarpour | `8 → 9`（+1.0） | 结构清晰、零废话（fillerCount=0）。亮点在于：1）按子系统拆分确定性随机流并用 ESLint 静态拦截裸 Math.random；2）全局 … | [报告](reports/2026-12-08-backtest-gamedev-deterministic-bot-qa.md) |
| 2026-12-08 | `visual` | 用真代码画布提取视觉品味 | Julien Thibeaut (@ibelick) | `7.5 → 8.5`（+1.0） | 高度贴合核心痛点与落地诉求：构建了“Hardware DevKit / Signal Bench”精密硬件风格，以 210° 冷青暗底四阶、冷白半透明描… | [报告](reports/2026-12-08-backtest-visual-extract-taste-canvas.md) |
| 2026-12-08 | `visual` | 去廉价厚阴影 | X 设计工程社区 | `8 → 9`（+1.0） | 任务完整度满分，精准响应所有核心痛点：无 transition: all、无 scale(0)、无厚重模糊阴影，凭借细腻的表面明暗层级、1px 微描边和… | [报告](reports/2026-12-08-backtest-visual-hairline-surface-hierarchy.md) |
| 2026-12-08 | `coding` | 外科手术约束 | Andrej Karpathy | `9 → 9.5`（+0.5） | 准确修复边界条件且严控 diff（changedUniqueLines=2），严格满足“先明确假设”要求，并敏锐指出浮点累加精度风险而不越界重构；唯独非… | [报告](reports/2026-12-08-backtest-coding-karpathy-surgical-edits.md) |
| 2026-12-08 | `gamedev` | 零外部素材防黑屏 + 实时合成音效 | X Web 游戏社区 | `8.5 → 9`（+0.5） | task=3.0：单文件 HTML5 Canvas 打砖块完整可运行，开局即玩、零语法错误与零外链。pain=3.0：硬探针命中全部 4 项 Juice… | [报告](reports/2026-12-08-backtest-gamedev-zero-external-assets-webaudio.md) |
| 2026-12-08 | `visual` | 顶流动效铁律 | Emil Kowalski | `8 → 8.5`（+0.5） | 任务完整实现（4 条音频批处理队列、顶部筛选、批量控制与导出设置弹窗，支持 ESC/遮罩关闭及 aria-hidden 无障碍状态）。严格遵守动效规范，… | [报告](reports/2026-12-08-backtest-visual-emil-motion-rules.md) |
| 2026-12-08 | `writing` | 六字真言：禁止使用状语 | @gkxspace | `8.5 → 8.0`（-0.5） | 短口语帖裸模型已零状语，硬禁用反使短句偏机械；仅建议长文/公文翻译腔重时按需用 | [报告](reports/2026-12-08-pilot-writing-no-adverbials.md) |
| 2026-12-08 | `visual` | AI 动作短片物理连续性锁 | @Zyvex_0x / @AIwithWania | 外部模型受限 | 面向外部闭源视频/生图模型，纯文本无头环境无法端到端像素渲染实测，诚实留档待出片复测 | [报告](reports/2026-12-08-backtest-visual-video-continuity-anti-interp.md) |
| 2026-12-08 | `visual` | 生图 / 拍视频去油腻大片感 | Seedance 2.5 / @KobinFlow | 外部模型受限 | 面向外部闭源视频/生图模型，纯文本无头环境无法端到端像素渲染实测，诚实留档待出片复测 | [报告](reports/2026-12-08-backtest-visual-anti-cinematic-ugc-realism.md) |
