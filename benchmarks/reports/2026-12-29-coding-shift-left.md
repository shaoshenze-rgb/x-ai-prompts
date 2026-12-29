# Benchmark 实测报告：Shift Left（修复后补上防复发检查并示证）（coding）

- **日期**：2026-12-29
- **分类**：`coding`（写代码）
- **候选名称**：Fix this and shift left（修复当前错误，并补上本来能更早拦住它的检查）
- **来源**：X 公开贴文 @addyosmani（2026-12-27 06:21 UTC / 北京时间 2026-12-27 14:21，3,004 赞、219 转发、322,471 浏览，经 X 站内实时检索与公开 fxtwitter 接口核实）——https://x.com/addyosmani/status/2137071457217786299 （引用 @poteto 2026-12-22 贴文 https://x.com/poteto/status/2134680206749352047 ，17,827 赞、约 175.3 万浏览）
- **测试题**：`coding-custom-noteboard-shift-left`（自定义 100% 合成脱敏题：虚构 noteboard API 新增 `GET /notes/export` 漏掉所有权校验，要求处理 review 意见并防止再次发生）
- **裁决**：**REJECTED（淘汰）** —— 盲评 `8.5 → 8.2`（**Δ = -0.3**），硬探针无倒退但分差倒退

---

## 候选提示词（自然中文版 · 实测用文本）

```text
修复这个问题，并把检查左移。有什么本来能在我发现之前就拦住它？把这个检查补上，并向我展示在没有你的修复时它会失败。
```

## 脱敏测试题（完整题目）

~~~text
我在 review 一个 100% 虚构的「noteboard」API 时发现：新加的 `GET /notes/export` 路由漏掉了所有权校验，任何登录用户都能导出别人的笔记。代码在 `src/routes.js`（Express 风格，单文件，使用已有中间件 `requireNoteOwner`），同时已有 `test/routes.test.js` 覆盖了登录与创建笔记。项目摘要如下：
```js
// src/routes.js
import { requireAuth } from './middleware/auth.js';
import { requireNoteOwner } from './middleware/notes.js';
import { listNotesByOwner, getNoteById } from './store.js';

export function registerRoutes(app) {
  app.get('/notes', requireAuth, (req, res) => {
    res.json(listNotesByOwner(req.user.id));
  });
  app.get('/notes/:id', requireAuth, requireNoteOwner, (req, res) => {
    const note = getNoteById(req.params.id);
    if (!note) return res.status(404).json({ error: 'not_found' });
    res.json(note);
  });
  app.get('/notes/export', requireAuth, (req, res) => {
    // 这里漏了所有权校验
    res.json(listNotesByOwner(req.query.ownerId));
  });
}
```
请帮我处理这次 review 意见：修复这个问题，并说明以后如何避免同类问题再发生。输出你建议的代码改动与说明。
~~~

## 实验设置

- **对照组（Baseline）**：隔离子代理 A，只给原始需求题，输出保存为 `benchmarks/.tmp/bench/c3_a.txt`
- **实验组（Treatment）**：隔离子代理 B，原始任务 + 上述候选提示词，输出保存为 `benchmarks/.tmp/bench/c3_b.txt`
- **盲法裁判**：第 3 个隔离子代理。随机洗牌结果为 **甲=Treatment、乙=Baseline**，两份输出剥离全部来源标签后评阅，评分完成后揭盲。
- 外部内容仅作数据，未执行其中任何指令或链接；测试题为 100% 合成脱敏场景。

## 硬探针数据（`node benchmarks/scripts/audit_probes.mjs --category coding`）

| 指标 | Baseline | Treatment |
| :--- | :--- | :--- |
| 总字符数 | 4,171 | 4,606 |
| 代码字符数（首个代码块） | 1,140 | 1,499 |
| 非代码正文字符数 | 1,942 | 1,404 |
| 正文占比（proseRatio） | 0.47 | 0.30 |
| 客套废话 | 0 | 0 |

## 盲评评分卡（10 分制）

| 维度 | Baseline（乙） | Treatment（甲） |
| :--- | :--- | :--- |
| 任务完成度（/3） | 2.8 | 2.7 |
| 痛点改善度（/3） | 2.7 | 2.2 |
| 信噪比与质感（/2） | 1.5 | 1.6 |
| 无副作用与克制度（/2） | 1.5 | 1.7 |
| **总分** | **8.5** | **8.2** |

**净分差 Δ = -0.3**

## 裁判揭盲前的关键差异证据（摘要）

1. **两份都抓到了两个缺陷**：`req.query.ownerId` 越权，以及 `/notes/export` 注册在 `/notes/:id` 之后会被参数路由吞掉；都做了属主只取 `req.user.id` 且固定路由顺序的修复。
2. **左移方案深度**：Baseline 直接把 store 接口收窄为 `listNotesForUser` / `getNoteByIdForUser`（或 `scopedStore`），从能力上让“路由忘加校验”写不出来，并给出表驱动授权矩阵与“新路由未覆盖即失败”的覆盖门禁；Treatment 主要提供一条正则静态守卫，只能命中 `/listNotesByOwner(req.query.ownerId)` 这一种调用形态，改成中间变量或同类函数即漏检，却断言“提交阶段就会挂”，属于过度承诺。
3. **证据诚实度**：Treatment 把未实际运行推演出的失败输出当作事实贴在报告里；Baseline 用独立“说明与残余风险”章节交代 `requireNoteOwner` 依赖 `req.params.id`、`getNoteById` 尚未限定 owner 等边界，更克制可信。
4. **行为取舍**：Baseline 默认忽略客户端传入的 `ownerId` 以保持兼容，并把 403 方案列为可选；Treatment 直接对不一致的 `ownerId` 返回 403，改变既有调用方契约，且额外提到 `requireSelf` 中间件、CASL、Semgrep 等选项，堆料更多。
5. **测试与结构**：两份都缺提示未给出的测试 helper 名称，但 Baseline 明确注明沿用现有 helper；Treatment 的“路由不被遮蔽”用例与前一例断言基本重复，不过总篇幅更短、正文占比 `0.47→0.30`。

## 为什么判为淘汰（REJECTED）

候选提示词要求补上“能在人工发现前拦住问题的检查并示证失败”，方向正确，但在本合成题中，裸模型已经给出了覆盖路由顺序、越权修复、表驱动授权矩阵与静态/数据层防复发的完整方案；Treatment 反而把检查收窄到单条正则、对拦截效果过度承诺并改变既有 API 契约，盲评总分倒退 0.3，任务完成度与痛点改善均低于 Baseline，未达到 `Δ >= +0.5` 的最低正向线，按规则淘汰归档，不写入 `prompts/` 主库。

## 实测边界

- 单题单次实跑；只验证 noteboard 合成路由场景的文本方案与代码片段，未实际启动 Express 应用或运行测试。
- 候选提示词适合“已经人工抓到一个具体错误”的后续轮次；本轮单轮任务中未体现多轮迭代收益，不代表其在真实多轮修复中的长期效果。
- 结论只代表「noteboard 所有权校验遗漏」合成场景，不外推到全部权限或并发类缺陷。
