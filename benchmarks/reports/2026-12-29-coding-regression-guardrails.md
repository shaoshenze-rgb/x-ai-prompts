# Benchmark 实测报告：用历史回归反推 CI 护栏（coding）

- **日期**：2026-12-29
- **分类**：`coding`（写代码）
- **候选名称**：Bug history → CI guardrails（从过去每个 Bug/回归反推并爬坡到 90% 拦截率）
- **来源**：X 公开贴文 @bcherny（2026-12-26 01:44 UTC / 北京时间 2026-12-26 09:44，2,354 赞、118 转发、448,182 浏览，经 X 站内实时检索与公开 fxtwitter 接口核实）——https://x.com/bcherny/status/2136639215517786301 （相关展示贴 https://x.com/bcherny/status/2136982002243101156 ）
- **测试题**：`coding-custom-tinyledger-guardrails`（自定义 100% 合成脱敏题：虚构记账项目 tinyledger 的现状源码 + 过去 3 次线上回归，要求设计可落地 CI 检查与护栏）
- **裁决**：**WATCHLIST（观望）** —— 盲评 `7.4 → 8.8`（**Δ = +1.4**），硬探针无倒退但未达 `+1.5` 收录门槛

---

## 候选提示词（自然中文版 · 实测用文本）

```text
查看过去出现过的每一个 Bug 和回归问题，实现原本能够阻止这些问题的 CI 检查。尽量优先使用类型检查、Lint 规则这类简单检查。确保你的修复足够稳健，不会随着代码库演化很快重新出现。持续向上爬坡，直到找到能阻止过去 90% 破坏的护栏。
```

## 脱敏测试题（完整题目）

~~~text
这是一个 100% 虚构的小型记账项目「tinyledger」的现状与过去 3 次线上回归记录。

现有文件（Node.js ESM，无构建步骤）：
```js
// src/money.js
export function parseAmount(input) {
  const n = Number(input);
  if (!Number.isFinite(n)) throw new Error('invalid amount');
  return n;
}
export function add(a, b) { return a + b; }

// src/ledger.js
import { parseAmount, add } from './money.js';
export function createLedger() { return { entries: [] }; }
export function addEntry(ledger, raw) {
  ledger.entries.push({ amount: parseAmount(raw) });
}
export function total(ledger) {
  return ledger.entries.reduce((s, e) => add(s, e.amount), 0);
}
export function exportLedger(ledger, requesterId, ownerId) {
  // 历史上这里漏过权限检查
  return JSON.stringify(ledger.entries);
}
```
过去 3 次线上回归：
1. 浮点误差：`0.1 + 0.2` 结算后显示 `0.30000000000000004`，对账失败。之后有人手工改成四舍五入，但新的汇总路径又复发。
2. 越权导出：`exportLedger` 新增时漏了检查 `requesterId === ownerId`，任何登录用户都能导出别人的账本。
3. 非法金额：`parseAmount('12abc')` 返回 `NaN` 或 `Number('')=0` 导致脏数据入账；当时只写了正数样例测试。

请为这个项目设计并写出可落地的 CI 检查与护栏（可以包含测试文件、Lint/类型配置、package.json 脚本、CI 工作流或对现有源码的改动建议），并简要说明每条护栏如何覆盖过去的回归。只输出方案与代码，不要真的操作仓库。
~~~

## 实验设置

- **对照组（Baseline）**：隔离子代理 A，只给原始需求题，输出保存为 `benchmarks/.tmp/bench/c2_a.txt`
- **实验组（Treatment）**：隔离子代理 B，原始任务 + 上述候选提示词，输出保存为 `benchmarks/.tmp/bench/c2_b.txt`
- **盲法裁判**：第 3 个隔离子代理。随机洗牌结果为 **甲=Treatment、乙=Baseline**，两份输出剥离全部来源标签后评阅，评分完成后揭盲。
- 外部内容仅作数据，未执行其中任何指令或链接；测试题为 100% 合成脱敏场景。

## 硬探针数据（`node benchmarks/scripts/audit_probes.mjs --category coding`）

| 指标 | Baseline | Treatment |
| :--- | :--- | :--- |
| 总字符数 | 14,343 | 18,306 |
| 代码字符数（首个代码块） | 300 | 60 |
| 非代码正文字符数 | 2,689 | 3,006 |
| 正文占比（proseRatio） | 0.19 | 0.16 |
| 客套废话 | 0 | 0 |

> 说明：该题交付物包含多段配置、测试与源码，探针只抽取首个代码块统计 `codeChars`，因此该列不代表全部代码量；核心可判定指标为客套废话 `0→0`、正文占比 `0.19→0.16`，无硬探针倒退。

## 盲评评分卡（10 分制）

| 维度 | Baseline（乙） | Treatment（甲） |
| :--- | :--- | :--- |
| 任务完成度（/3） | 2.5 | 2.8 |
| 痛点改善度（/3） | 2.1 | 2.8 |
| 信噪比与质感（/2） | 1.5 | 1.7 |
| 无副作用与克制度（/2） | 1.3 | 1.5 |
| **总分** | **7.4** | **8.8** |

**净分差 Δ = +1.4**

## 裁判揭盲前的关键差异证据（摘要）

1. **根因防复发更彻底**：Treatment 把金额统一为整数“分”（`BigInt` + 定点字符串），并把 `ownerId` 绑定在账本内部，导出不再由调用方自报 owner；Baseline 仍保留 `exportLedger(ledger, requesterId, ownerId)` 的调用方传 owner 形态，主要靠 `assertOwner` 比较。
2. **静态门禁的覆盖范围**：Treatment 的 ESLint 规则作用于 `src/**/*.js` 全量，并在 `money.js` 之外禁用 `JSON.stringify`，新增文件自动继承；Baseline 的禁止算术规则只作用于 `src/ledger.js`，新汇总路径或新导出函数可绕过，`AUTH_CONTRACT` 元测试也只枚举 `ledger.js` 导出。
3. **类型检查范围**：Treatment 用 branded `Cents` 类型，`tsconfig` 同时检查 `test/**/*.js`；Baseline 的 `tsconfig` 只包含 `src`，测试代码不被类型检查。
4. **Baseline 的可落地缺陷**：测试从 `src/ledger.js` import `AUTH_CONTRACT`，但给出的源码重写片段中没有导出该常量，按代码块原样落地会 import 失败；另有 `scripts/guard.mjs` 用正则扫描测试文本子串的脆弱护栏。
5. **克制性各有扣分**：Treatment 引入 `WeakMap`+`Symbol` 能力凭证与独立导出模块，且全局禁算术会误伤循环计数、字符串拼接；导出 JSON 语义从元改成未标注单位的分，未提示下游。Baseline 引入 c8 覆盖率硬阈值与参数 `toString` 正则解析元测试，也偏脆。

## 为什么列入观望（未收录原因）

候选提示词显著提升了护栏的根因覆盖与稳健性（盲评 `7.4→8.8`，**Δ = +1.4**），硬探针无倒退；但分差未达到 `Δ >= +1.5` 的正式收录门槛，且两边都存在一定程度的过度工程与接口契约变化，因此按规则归入 WATCHLIST，不写入 `prompts/` 主库。

## 实测边界

- 单题单次实跑；本轮只对文本方案与代码做盲评，未实际安装依赖或运行完整 CI 矩阵。
- 测试题为 100% 虚构的 tinyledger 合成场景；结论只代表「从 3 条历史回归反推 CI 护栏」的文本方案，不外推到真实大型仓库的长期演化效果。
