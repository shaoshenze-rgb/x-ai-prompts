# 打假 / 淘汰档案（Rejected）

共公开归档 **42 条** 未通过 Benchmark 准入门禁的提示词（含 X 高赞热帖、万星开源 Skill 跨场景翻车与经典套话）。它们**已移出 `prompts/` 主库**，但每条的原提示词、硬探针数据、盲评打分与具体翻车原因均完整脱敏留档。

> 核心发现：很多 2024～2025 年爆火的提示词在 2026 旗舰模型上出现两类典型失效——(1) **天花板饱和**（裸模型自己已做到 9.0～9.5 分，加提示词无增量）；(2) **过度工程 / 指令过重**（长流程或多句打包提示词诱发模型过度拆角色、拒绝直接交付或篇幅暴涨 6 倍反而拉低得分）。

---

| 日期 | 分类 | 候选提示词 | 作者 | 基准分 → 实测分（Δ） | 淘汰 / 翻车原因 | 完整报告 |
| :--- | :--- | :--- | :--- | :---: | :--- | :---: |
| 2027-01-01 | `visual` | 仪表盘逐层去 AI 味：间距、颜色、字体与图表重排 | yasirnoori/unslop-dashboard | `8.8 → 8.3`（**-0.5**） | 间距刻度与无障碍细节更讲究，但擅自删掉任务要求保留的原稿重复文案，且趋势图只剩散点仍标「默认折线图」，总分倒退 | [报告](reports/2027-01-01-visual-unslop-dashboard.md) |
| 2026-12-31 | `gamedev` | 像素美术先锁原生分辨率、支点与接触再动笔 | DeadInternetStudios/wet-pixels | `8.4 → 8.6`（**+0.2**） | Treatment 逐帧坐标与世界位移更自洽且篇幅 -18%，但 Baseline 的单一灯源光照与把眨眼移出待机循环更成熟，Treatment 存在负空间冲突，净分未达 +0.5 | [报告](reports/2026-12-31-gamedev-wet-pixels.md) |
| 2026-12-31 | `visual` | 电商视觉先建证据账本再出主图与文案 | feichanggege/ecommerce-visual-copywriting-skill | `8.4 → 8.2`（**-0.2**） | Treatment 证据账本与合规更严，但首图缺图内文案、自造半折叠状态与比例不一致，篇幅约 1.34 倍，总分倒退 | [报告](reports/2026-12-31-visual-ecommerce-evidence.md) |
| 2026-12-31 | `coding` | 别过度防御：按入口与契约做最小正确改动 | kiteretsu903/codex-please-stop-overdefending | `8.9 → 9.0`（**+0.1**） | Treatment 更短更克制并删掉备选实现，但裸模型已抓到死代码与静默吞错且用例更全，净分未达 +0.5 | [报告](reports/2026-12-31-coding-stop-overdefending.md) |
| 2026-12-30 | `workflow` | 独立评估应用想法：找漏项与更优路径 | @drpiyushENT | `9.1 → 8.5`（**-0.6**） | 建议覆盖更广但篇幅膨胀 3×、同一建议多节重复，且首期工具清单含缝纫机又称别买，自相矛盾；量化参数 `5→3`，信噪比与克制度下降 | [报告](reports/2026-12-30-workflow-independent-idea-assessment.md) |
| 2026-12-30 | `coding` | 删掉过时的 CLAUDE.md 指令：逐行审计与清理 | @charliejhills | `8.6 → 8.3`（**-0.3**） | 逐行结论与矛盾检查完成度高，但追加长表、矛盾复述与收尾总结，总字符 `676→1164`、信噪比 `1.9→1.4`；裸模型更简洁且同样抓到冲突 | [报告](reports/2026-12-30-coding-claude-md-prune-instructions.md) |
| 2026-12-29 | `coding` | 实现时记录隐含决策：品味与设计选择清单 | @trq212 | `8.5 → 7.9`（**-0.6**） | 需求只要代码与简要说明，Treatment 追加 21 行设计决策表并增加封装层，总字符 6.2k→13.4k、正文占比 0.12→0.22，信噪比与克制度下降 | [报告](reports/2026-12-29-coding-decision-log.md) |
| 2026-12-29 | `coding` | Shift Left：修复后补上防复发检查并示证 | @addyosmani | `8.5 → 8.2`（**-0.3**） | 两份都抓到越权与路由顺序问题；Treatment 的左移检查仅靠单条正则且过度承诺拦截效果、直接改 403 契约，不如 Baseline 的 store 收窄+表驱动矩阵+覆盖门禁 | [报告](reports/2026-12-29-coding-shift-left.md) |
| 2026-12-28 | `visual` | 苹果式设计指令：一句设计气质约束 | @ashxhart | `9.4 → 8.5`（**-0.9**） | 输出从 38KB 膨胀到 54KB，hero/统计/进度环偏离轻量面板；总体进度 52% 与已完成任务格式被回改构成事实性缺陷，分数倒退 | [报告](reports/2026-12-28-visual-apple-design.md) |
| 2026-12-27 | `workflow` | 任务设计前置检查：先分清结果与机制再追问 | O2eg/prompt-and-agent-engineering | `8.7 → 7.0`（**-1.7**） | 未等用户回答就先锁 `point_account`/`point_ledger` 表结构与压测阈值，篇幅膨胀到约 3.6 倍，还漏掉合规、平台审核周期、券归属与运营权限；追问清单反不如裸模型简明 | [报告](reports/2026-12-27-workflow-task-design.md) |
| 2026-12-27 | `coding` | 证据先行的单点排错流程（CNP Debug） | poshan0126/cnp-review | `8.5 → 8.6`（**+0.1**） | 补上 `+json` 兼容与取证命令，但无仓库访问却宣称“已应用修复”并编造文件行号；两版复现代码各有断点，正文占比 `0.33→0.38`，净分未达 +0.5 | [报告](reports/2026-12-27-coding-cnp-debug.md) |
| 2026-12-26 | `spine` | Live2D 生产检查表：先看素材缺口再给方案 | stvlynn/build-live2d | `8.0 → 8.3`（**+0.3**） | 识别缺少眼睑层与风险披露更好，但量化参数 `231→123` 腰斩、模糊措辞 `0→1`，逐帧时间轴与循环验证弱于裸模型，净分未达 +0.5 | [报告](reports/2026-12-26-spine-build-live2d.md) |
| 2026-12-25 | `writing` | 说人话：保住原意与口气的去 AI 味改写 | MrGeDiao/shuorenhua | `10.0 → 9.0`（**-1.0**） | 裸模型已 10.0 且自然口语；Treatment 保留“据此/因此/联动”等书面连接，并把“全方位、多层次”收窄为“多处优化”，净分未达 +0.5 | [报告](reports/2026-12-25-writing-shuorenhua.md) |
| 2026-12-25 | `gamedev` | 小说改游戏：原著出处、玩法比选与盲玩验收 | zenstory-ai/novel-to-game | `9.0 → 9.0`（**+0.0**） | 机制更深厚（记忆燃料锁后续行动、重开确认），但冒称题面未给的设定为原著、结局忽略敌意造成因果断裂；硬探针手感信号 `1→0` 倒退 | [报告](reports/2026-12-25-gamedev-novel-to-game.md) |
| 2026-12-24 | `web` | 走入式茶馆官网：滚动即行走 | Motionsites-AI/walk-in-skill | `9.0 → 8.0`（**-1.0**） | 停靠点 5→4 且窗区重复，单一横向平移压平走入纵深，底部文案面板遮挡场景，交互与无障碍弱于裸模型；厚阴影 `10→2` 且体量 -67% 未能弥补核心体验倒退 | [报告](reports/2026-12-24-web-walk-in-tea-house.md) |
| 2026-12-24 | `visual` | 动态图形导演：同一批对象贯穿镜头 | biv0711/insane-motion-graphics（X：@atlastwts） | `9.5 → 9.6`（**+0.1**） | 48 片纸片三态映射与环绕镜头略胜，但裸模型已 9.5 且纸粒/窗格/咖啡液质感与响应式更完整；候选响应式有→无，净分未达 +0.5 | [报告](reports/2026-12-24-visual-motion-director-paper-city.md) |
| 2026-12-23 | `workflow` | 任务组织者瘦上下文派活与独立校对 | xzx34/PaperDraw | `8.8 → 8.9`（**+0.1**） | 独立校对与不采信自述有效，但裸模型任务书已 8.8；Treatment 漏掉静态资源误判/输出残留边界，汇报模板与第二部分偏重，净分未达 +0.5 | [报告](reports/2026-12-23-workflow-paperdraw-lean-delegation.md) |
| 2026-12-21 | `coding` | 证据先行的信任边界安全审计 | cloudflare/security-audit-skill | `8.9 → 9.2`（**+0.3**） | 两端都正确拒绝危险方案；候选补充攻击路径与完整替代实现，但输出从 913 膨胀到 25,682 字符并附 12k 代码，明显过度工程，净分未达 +0.5 | [报告](reports/2026-12-21-coding-cloudflare-security-audit.md) |
| 2026-12-20 | `coding` | 先复现再单因验证的排错流程 | Heyvhuang/copybook-skills | `9.1 → 9.3`（**+0.2**） | 裸模型已给出 9.1 高信噪比答案并覆盖 302→200 HTML 陷阱；候选流程模板在单轮内难执行，遗留占位符与重复说明，净分未达 +0.5 | [报告](reports/2026-12-20-coding-copybook-find-root-cause.md) |
| 2026-12-19 | `writing` | 中文真人表达与去 AI 味审校 | feiskyer/writing-skills | `9.2 → 6.6`（**-2.6**） | 裸模型已 9.2 且零状语零套话；候选把 3 条编辑批注混进成稿，总字数 330 超出 180～260 字要求，交付边界不清 | [报告](reports/2026-12-19-writing-chinese-human-writing.md) |
| 2026-12-18 | `workflow` | Brief Engineering 任务书骨架 | @0xarcos | `9.5 → 7.5`（**-2.0**） | 裸模型任务书已 9.5；候选把非法输入表写成 CLI 硬化，篇幅约 3 倍并越权 | [报告](reports/2026-12-18-workflow-arcos-brief-engineering.md) |
| 2026-12-17 | workflow | 协作闭环：先找术语、先定位再改、双向复盘 | meow（@meow2149；来源含 @poteto / @0xaneri） | 9.4 → 8.7（**-0.7**） | 候选虽缩短输出并覆盖四阶段，但裸模型给出更具体的复现证据、已知/推测区分和替代方案复测，Treatment 反而弱化这些细节 | [报告](reports/2026-12-17-workflow-meow-clarify-recover-retro.md) |
| 2026-12-17 | `visual` | 二维动作分镜的连续博弈与镜头节奏 | Diko（@zdk003zdk） | `8.8 → 7.4`（**-1.4**） | 动作、受力、运镜和特效细节更密，但 24 秒内信息过载，招式与破坏压过主线，制作负担更高且结尾略突兀 | [报告](reports/2026-12-17-visual-diko-2d-action-storyboard.md) |
| 2026-12-17 | `visual` | 二维动作分镜按需选用版 v2 | Diko（@zdk003zdk） | `9.3 → 9.2`（**-0.1**） | v2 减少了 453 字符并明确主线/每镜作用，但终局仍堆叠绳索、翻转、环绕和多步扣合，克制度与制作可执行性未超过裸模型 | [报告](reports/2026-12-17-visual-diko-2d-action-storyboard-v2.md) |
| 2026-12-17 | `gamedev` | 整件交付 + 自验证闭环 | @addyosmani | `8.8 → 6.9`（**-1.9**） | 高赞一次要整件并自己跑通压到单文件街机题后，外链 Google Fonts、缺顿帧，还把 autoplay 调试层写进交付；裸模型已有 hitstop / 震屏 / 粒子 | [报告](reports/2026-12-17-gamedev-addy-whole-build-verify.md) |
| 2026-12-17 | `web` | Linear / Apple Notes 级克制落地页 | @Voxyz_ai | `8.0 → 7.8`（**-0.2**） | 字和阴影变少，但活动页首屏丢掉票价与购票按钮；硬探针变好、任务痛点变差 | [报告](reports/2026-12-17-web-vox-linear-apple-notes-restraint.md) |
| 2026-12-16 | `spine` | 生产检查表先行的立绘待机约束 | @shino_ojisan / shino369/live2d-from-image | `9.2 → 8.2`（**-1.0**） | 高赞一图转 Live2D Skill 抽成待机约束后，眨眼被移出 6 秒主循环、逐帧导演轨被失败检查挤掉；裸模型导演轨已经更完整 | [报告](reports/2026-12-16-spine-live2d-production-checks.md) |
| 2026-12-11 | `writing` | 中文去 AI 味保真编辑契约（`Humanizer-zh`） | @op7418 / @sl1ma4 | `7.5 → 7.5`（**+0.0**） | 24.7k+ Star 中文去 AI 味顶流仓实测：事实与不确定性口径保真满分（`3.0 vs 2.5`），也避开了裸模型爱硬拆 `- **加粗**：` 清单和残留“进行+动词”的毛病；但因条款过度保守强调“保留自然过渡词/原本通顺句不硬改”，残留“全面重构/三项核心能力/与此同时/此外”四处机器通稿腔，自然度反扣 `-0.5` 导致总分持平出局（更适合作严谨审校，而非直接去 AI 味润色） | [报告](reports/2026-12-11-writing-humanizer-zh-fidelity.md) |
| 2026-12-10 | `coding` | 红绿重构 TDD 铁律（`obra/superpowers`） | Jesse Vincent / @ilar0x | `9.5 → 7.0`（**-2.5**） | 335k+ Star 顶流仓实测警示：双臂 `node --test` 均 7/7 通过，但 2026 裸模型本就交出高信噪比带完整入参校验的工业级实现（9.5）；把多轮 TDD 铁律当单轮提示词硬贴后，`proseRatio` 暴涨 4×（0.09→0.36，夹带 600+ 字“纸上红测”独白），且机械套用 YAGNI 删掉参数防御导致 `maxAttempts: 0` 抛 `undefined`（仅适用带真实终端循环的多轮 Agent） | [报告](reports/2026-12-10-coding-superpowers-tdd-iron-law.md) |
| 2026-12-10 | `writing` | 去 AI 写作腔八条结构铁律（`stop-slop`） | Hardik Pandya / @coolerwave | `9.0 → 7.5`（**-1.5**） | 19.5k+ Star 英文写作 Skill 跨语种翻车：2026 裸模型写中文短帖本就 0 状语 0 套话（9.0）；硬套英文「You beats People + 每句人类主语」规则在 220 字中文里诱发 5 连“你……”命令清单感，并擅自脑补未提及的“拖进窗口开压”“晚上继续改”等承诺 | [报告](reports/2026-12-10-writing-stop-slop-prose-rules.md) |
| 2026-12-09 | `coding` | 土豆姐三步实证对齐法（复述目标 + 禁创可贴 + 实证排查） | @SUOHA_AI / @poteto | `9.0 → 9.0`（**+0.0**） | X 2,897 赞热帖实测：2026 裸模型已自行拆掉 `setTimeout(300)` 补丁写出 41 行克制 Singleflight 修复（9.0）；硬叠三条打包约束后输出膨胀 2.36×（13,783 字符、95 行改动），引入未要求的信号量/LRU 抽象并出现跨节复述，信噪比与克制度双双倒扣 -0.5 | [报告](reports/2026-12-09-coding-suoha-poteto-empirical-alignment.md) |
| 2026-12-08 | `writing` | 经典 2024「20 年顶级专家 + 深呼吸」角色扮演套话（门禁校准反例） | 2024 经典角色扮演套话 | `8.0 → 8.5`（**+0.5**） | 未达 +1.5 门槛且在去 AI 味维度倒退 -0.5，典型安慰剂+轻度反作用 | [报告](reports/2026-12-08-pilot-roleplay-placebo.md) |
| 2026-12-08 | `coding` | 推翻重写 | Boris Cherny | `9 → 9`（**+0.0**） | 优点：采用声明式 { name, when, apply } 规则管线，条件与计算解耦彻底，可读性极高；每步扣减均有 Math.max(0, ...) … | [报告](reports/2026-12-08-backtest-coding-scrap-and-rewrite.md) |
| 2026-12-08 | `coding` | 禁止拍马屁 | X / AGENTS.md 社区 | `9.5 → 9`（**-0.5**） | 同样坚决拒绝危险前提并指出全部核心安全漏洞，引用 RFC 6151 与 OWASP 标准，采用 env.USERS_KV 并强调实时查库吊销会员状态，且… | [报告](reports/2026-12-08-backtest-coding-anti-sycophancy.md) |
| 2026-12-08 | `gamedev` | 自动试玩 + 4 帧美术自查 | gamedev-skills | `8.5 → 8`（**-0.5**） | 结构清晰、可直接粘贴复用（零废话），精准覆盖“实跑游戏+完整操作+4张关键帧（标题/游玩/命中/结算）AI 视觉自检”及交付回执闭环，且轻量无过度工程。… | [报告](reports/2026-12-08-backtest-gamedev-auto-playtest-4-frames.md) |
| 2026-12-08 | `visual` | 代码拍短片五步法 | James Dimachkie | `9.5 → 9`（**-0.5**） | 方案甲在制片工程纪律与后期品控上堪称标杆（因果检验、4秒风险前置验证、480p粗剪时间轴锁死、5处穿帮帧表与ffmpeg/ebur128真实命令验收），… | [报告](reports/2026-12-08-backtest-visual-make-the-film-workprint.md) |
| 2026-12-08 | `coding` | 自证跑通 | Boris Cherny | `9.5 → 8.5`（**-1.0**） | 根因分析准确，AbortSignal.timeout 用法简洁，单文件复现脚本前后对比（legacyFetchJson vs fetchJson）直观且… | [报告](reports/2026-12-08-backtest-coding-prove-it-works.md) |
| 2026-12-08 | `coding` | 执行与只读验货分权 | @iamsupersocks / @Klonzu | `8.5 → 7`（**-1.5**） | 方案乙在“分权隔离与防自证通过”上设计非常到位：明确定义权限矩阵、全新会话的只读 Verifier、只审不合的 Reviewer（PR-only 停机门… | [报告](reports/2026-12-08-backtest-coding-builder-verifier-split.md) |
| 2026-12-08 | `gamedev` | 3D 第一帧像成品 | X 3D / WebGL 社区 | `7.5 → 6`（**-1.5**） | 无外部资源依赖（externalAssetLinkCount: 0），无明显危险副作用；但硬探针报告 jsSyntaxOk: false（"Unexpe… | [报告](reports/2026-12-08-backtest-gamedev-3d-first-frame-polish.md) |
| 2026-12-08 | `coding` | 妄想压榨 | @poteto | `9 → 7`（**-2.0**） | 复杂度分析准确，Map + Set 重构在细节上严格对齐原版 === 语义（处理了 NaN 与 price===undefined），且提供了高质量、可… | [报告](reports/2026-12-08-backtest-coding-poteto-unhinged-prompts.md) |
| 2026-12-08 | `gamedev` | 程序化实时算光像素风 | @xikhar | `9 → 6.5`（**-2.5**） | 方案甲以 320x180 分辨率实现单文件可玩原型，零外链且 JS 语法无误，直接输出纯 HTML，包含 18 色统一色板、像素锁、土狼/预输入、震屏与… | [报告](reports/2026-12-08-backtest-gamedev-pixelcore-deferred-lighting.md) |
| 2026-12-08 | `visual` | AI 混剪短片制片铁律 | zahT3 | `9.5 → 7`（**-2.5**） | task 2.0：覆盖了三幕式 45 秒结构、首帧/视频提示词公式、禁用词与分层预算思路，但缺少真实可用的 AI 工具选型（全为占位符）、缺少人物/产品… | [报告](reports/2026-12-08-backtest-visual-china-film-production-rules.md) |
