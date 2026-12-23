# X AI 提示词库（经 Benchmark 盲测验证 · 自用版）

我的个人提示词库：只收录经**隔离 A/B 盲测 + 硬指标探针**验证、相对裸模型净提升 `Δ >= +1.5` 且无副作用的实战提示词。每条都可以直接复制使用。目前共 24 条 PASS 收录（累计 72 组盲测）。

> **AI 查找提示词时请先看本目录表**定位到条目，再去对应的 `prompts/*.md` 文件里复制完整正文；未通过实测的提示词不会出现在 `prompts/` 主库，但翻车原因公开留档在 [打假档案](benchmarks/rejected.md) 与 [观望档案](benchmarks/watchlist.md)。

基于 [MagicLizi/x-ai-prompts](https://github.com/MagicLizi/x-ai-prompts)。

<p align="center">
  <img src="benchmarks/assets/benchmark-leaderboard.png" alt="Benchmark 自动盲测总榜" width="820" />
</p>

---

## 总目录：每条提示词什么场景用

### 写代码 — [prompts/coding.md](prompts/coding.md)

| 提示词 | 什么场景用 | 实测 Δ |
| :--- | :--- | :---: |
| [设计树追问拷打](prompts/coding.md#1-设计树追问拷打动手前穷尽决策绝不瞎猜) | 新功能立项、复杂重构或提 PR 前，防止 AI 带着一堆未确认假设直接开写 | +5.5 |
| [高杠杆工程术语硬约束](prompts/coding.md#3-高杠杆工程术语硬约束不可表示状态--解析而非校验--禁废话单测) | 写订单、订阅、支付、审批等复杂状态机与边界解析，防止松散布尔拼出矛盾状态和假测试 | +3.5 |
| [仓库规则审计与盲法消融](prompts/coding.md#2-仓库规则审计与盲法消融清理失效的-agentsmd--claudemd) | 仓库里 AGENTS.md / CLAUDE.md 越积越多，想瘦身并把软规则升级成确定性门禁 | +2.5 |

### 做视觉（UI / 动效）— [prompts/visual.md](prompts/visual.md)

| 提示词 | 什么场景用 | 实测 Δ |
| :--- | :--- | :---: |
| [封杀默认紫蓝模板](prompts/visual.md#1-封杀默认紫蓝模板先定美术方向再写代码) | 做任何落地页 / 官网 / Web UI，杜绝居中大标题 + 紫蓝渐变 + 三张相同卡片的 AI 模板味 | +5.0 |
| [UI 文案与装饰件去 AI 腔硬删铁律](prompts/visual.md#7-ui-文案与装饰件去-ai-腔硬删铁律专治-dashboard-脉冲点彩色边条与多重数据编码) | 做 Dashboard、数据看板，清除脉冲点、彩色边条、假指标与机器人解说腔 | +4.5 |
| [砍废话排版](prompts/visual.md#2-砍废话排版瞬间去掉一半-ai-塑料味) | 页面文案冗长空洞、到处是废话副标题时，一键去塑料味 | +3.5 |
| [反 AI 味三级门禁与穿帮黑名单](prompts/visual.md#3-反-ai-味三级门禁与隐蔽穿帮黑名单专治新一代精致模板腔) | 视觉已经不错但仍有说不清的"精致模板腔"，需要逐条排查隐蔽穿帮 | +3.0 |
| [LLM UI 坏味道防泄漏与动机审计](prompts/visual.md#5-llm-ui-坏味道防泄漏与动机审计专治上下文泄漏伪遥测与第二代文艺模板) | 防止 AI 在 UI 里塞伪遥测数据、无用徽章卡片和上下文泄漏文案 | +3.0 |
| [操作台密表与状态并排](prompts/visual.md#8-操作台密表与状态并排专治大卡片队列与假仪表盘) | 做后台队列、审核列表、批处理面板时，用密表替代大卡片仪表盘，状态和数字一行对齐 | +3.0 |
| [反模板前端设计铁律与真实交互](prompts/visual.md#9-反模板前端设计铁律与真实交互先定视觉方向再写代码) | 做产品首页或 Web UI 时，避开常见字体、紫蓝渐变、模板首屏与假数据，并把主交互做成真实可运行实现 | +2.6 |
| [设计工程师先定设计读与系统再写页面](prompts/visual.md#10-设计工程师先定设计读与系统再写页面防模板视觉与诚实占位) | 做产品首页或 Web UI 时，先定设计阅读与设计系统，避开模板腔、编造数据与空转按钮，补齐诚实占位与可访问性 | +3.6 |
| [交互式架构图解先画失败路径与角色](prompts/visual.md#11-交互式架构图解先画失败路径与角色archify) | 做流程/架构交互图解时，把关键防护与失败分支常驻画布，按动作组织阅读顺序，避免堆成卡片仪表盘 | +2.0 |
| [减法聚焦 + 美术总监双端自审](prompts/visual.md#4-减法聚焦--美术总监双端自审) | 页面元素越加越多、失焦时，砍掉装饰并强制双端自审 | +2.0 |
| [界面微质感工程铁律](prompts/visual.md#6-界面微质感工程铁律同心圆角--可中断动效--外扩热区) | 打磨界面细节：同心圆角、动效可中断、触控热区等 19 条工程级质感规则 | +2.0 |

### 做游戏 — [prompts/gamedev.md](prompts/gamedev.md)

| 提示词 | 什么场景用 | 实测 Δ |
| :--- | :--- | :---: |
| [单文件游戏视听氛围与多视口防裁切](prompts/gamedev.md#5-单文件游戏视听氛围与多视口防裁切) | 单文件 HTML 游戏在宽屏/窄屏下被裁切、没有音效氛围时 | +2.5 |
| [街机级打击感 / Juice 注入](prompts/gamedev.md#1-街机级打击感--juice-注入) | 游戏手感发飘发干，需要顿帧、震屏、粒子、音效一套打击感 | +2.0 |
| [状态机驱动的可读动作战斗铁律](prompts/gamedev.md#4-状态机驱动的可读动作战斗铁律消除判绘脱节与无脑复读) | 动作游戏战斗判定与动画脱节、敌人无脑复读攻击时 | +2.0 |
| [Three.js 3D 世界美术导演清单](prompts/gamedev.md#6-threejs-3d-世界美术导演与反塑料清单world-taste) | Three.js 3D 场景一股塑料味、光线构图假时 | +2.0 |
| [先做 1 个上头核心玩具](prompts/gamedev.md#2-先做-1-个上头核心玩具拒绝菜单地狱) | 新项目一上来就堆菜单/系统，核心玩法迟迟不好玩 | +1.5 |
| [像素与 2D 防糊锁格](prompts/gamedev.md#3-像素与-2d-防糊锁格) | 像素游戏画面发糊、抖动、亚像素错位 | +1.5 |

### 写作与人设 — [prompts/writing.md](prompts/writing.md)

| 提示词 | 什么场景用 | 实测 Δ |
| :--- | :--- | :---: |
| [角色人设盲审自循环](prompts/writing.md#1-角色人设盲审自循环批量跑样本--独立盲审--反推删改专治客服味和油腻腔) | 调教 AI 角色 / 客服 / 品牌人设时，批量跑样本独立盲审，根治客服味和油腻腔 | +2.5 |
| [先保完整命题再删旁白](prompts/writing.md#2-先保完整命题再删旁白专治加码推理旁白和升华结尾) | 写技术短帖或更新日志时，去 AI 味但不能砍事实、也不能为了像人去编细节 | +1.5 |

### 做网页（官网 / 活动页）— [prompts/web.md](prompts/web.md)

| 提示词 | 什么场景用 | 实测 Δ |
| :--- | :--- | :---: |
| [DESIGN.md 九段锁设计再实现](prompts/web.md#1-designmd-九段锁设计再实现先锁视觉宪法再写官网) | 做产品官网或活动页时，先锁色板、字体、禁令，再写页面，防止假档差和海报腔 | +3.0 |

### Spine / 立绘动画 — [prompts/spine.md](prompts/spine.md)

暂无通过 Benchmark 的条目（题库已就绪，每日巡检实测后更新）。

### AI 工作流（派活 / 审查 / 需求追问）— [prompts/workflow.md](prompts/workflow.md)

| 提示词 | 什么场景用 | 实测 Δ |
| :--- | :--- | :---: |
| [单代理闭环优先与可度量失败触发器](prompts/workflow.md#1-单代理闭环优先与可度量失败触发器派活任务书防过度设计) | 给 AI / 同事写派活任务书、验收标准时，防止越写越厚而验收只剩空话 | +1.7 |

## 参考笔记（未收录）

这些笔记记录了有启发但未通过正式 Benchmark 收录门槛的材料，与 `prompts/` 正式库分开；使用前先看其中的实测边界。

- [2D 打戏分镜技巧](references/2d-action-storyboard-techniques.md)（Diko 第 04 节；未收录；**按需挑一两招，别全用**）

---

## 评测档案

| 内容 | 入口 |
| :--- | :--- |
| Benchmark 总榜（全部实测跑分） | [benchmarks/leaderboard.md](benchmarks/leaderboard.md) |
| 打假 / 淘汰档案（实测无效或翻车，公开留档） | [benchmarks/rejected.md](benchmarks/rejected.md) |
| 观望 / 边际有效档案 | [benchmarks/watchlist.md](benchmarks/watchlist.md) |
| 高星开源 Skill 仓库清单 | [skills-and-repos.md](skills-and-repos.md) |
| 评测规则与脚本说明 | [benchmarks/README.md](benchmarks/README.md) |
| 每日巡检日志 | [daily-log/](daily-log/) |

## 收录标准（先跑 Benchmark，宁缺毋滥）

1. **必须过 Benchmark 门禁**：所有候选提示词在标准化脱敏合成题上跑隔离 A/B 对照 + 硬指标探针 + 随机盲法裁判；净提升 `Δ >= +1.5`（10 分制）且无副作用才收录。
2. **淘汰与翻车也公开留档**：无效、安慰剂或产生副作用的提示词全部脱敏归档，不删历史。
3. **中文优先 & 零隐私泄漏**：全部提供可直接复制的中文版，提交前强制通过 `node benchmarks/scripts/sanitize_check.mjs` 脱敏门禁。
4. **每日巡检**：每天自动追踪 X / GitHub 上新冒头的高信号提示词（7 大分类：写代码 / 做视觉 / 做游戏 / 写作人设 / 做网页 / Spine 动画 / AI 工作流），有真干货才更新推送。
