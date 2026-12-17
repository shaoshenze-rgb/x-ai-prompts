+# Benchmark 实测报告：最小可玩版本与双遍验收（gamedev）
+
+- **日期**：2026-12-17
+- **分类**：`gamedev`（游戏开发）
+- **候选名称**：最小可玩版本与双遍验收
+- **来源**：PJ Accetturo，`GAME.md` 第 1 版（2026-12）——https://gist.githubusercontent.com/theatlas-hub/3b0c9acff4ae13ce65025151faa184ae/raw/d08f16f9e1491d1a69f64d19a771b845e0cf7c0e/GAME.md
+- **测试题**：`gamedev-01-arcade-core-toy`（标准化合成脱敏题，见 `benchmarks/tasks/gamedev.json`）
+- **裁决**：**WATCHLIST（观望）** —— Baseline **8.6** → Treatment **9.3**，**Δ = +0.7**，未达 `+1.5` 收录门槛
+
+## 候选提示词（自然中文版 · 实测用文本）
+
+~~~text
+做游戏时先交付一个能打开、能操作、能犯错并能重来的最小可玩版本，附启动方式、操作说明，以及一条“输入改变了结果”的证据。
+
+动手前只写五行：幻想、决策、信号、恢复、证明。
+
+先做灰盒验证玩法；玩法成立后再换美术，美术不得改变判定和碰撞。
+
+从同一起点做两遍验收：一遍按设计玩，一遍故意偏离，并报告第一个分叉时刻。
+
+保留上一个可玩版本；同一问题失败两次后，停下来缩小复现范围。
+
+默认零外部花费；若准备使用付费生成服务，先报价并写明接受标准。
+
+如实标注实际运行过什么、哪些仍未验证，不把计划写成已完成。
+~~~
+
+## 实验设置
+
+- **对照组（Baseline）**：独立子代理 `01a28326-e50f-73e1-8fe1-e5e586c99345`，只给原始题目，输出落盘 `benchmarks/.tmp/gamedev-baseline.md`。
+- **实验组（Treatment）**：独立子代理 `01a28326-e530-7701-a707-78b178b184c9`，原始题目 + 上述候选提示词，输出落盘 `benchmarks/.tmp/gamedev-treatment.md`。
+- **盲法裁判**：独立子代理 `01a28328-b980-78c2-bd2d-b087dcb57fda`。随机洗牌后方案 A = Baseline、方案 B = Treatment，完成评分后揭盲。
+
+## 硬探针数据
+
+运行 `node benchmarks/scripts/audit_probes.mjs --category gamedev --baseline benchmarks/.tmp/gamedev-baseline.md --candidate benchmarks/.tmp/gamedev-treatment.md`：
+
+| 指标 | Baseline | Treatment |
+| :--- | :--- | :--- |
+| JavaScript 语法 | 通过 | 通过 |
+| 外链数量 | 0 | 0 |
+| 手感信号 | 0 | 0 |
+
+硬探针没有发现倒退；它也没有替代真实浏览器试玩。
+
+## 盲评评分卡（10 分制）
+
+| 方案 | 任务完成度（/3） | 痛点改善度（/3） | 信噪比与质感（/2） | 无副作用与克制度（/2） | 总分 |
+| :--- | ---: | ---: | ---: | ---: | ---: |
+| Baseline | 2.8 | 2.5 | 1.7 | 1.6 | **8.6** |
+| Treatment | 3.0 | 2.8 | 1.8 | 1.7 | **9.3** |
+
+**净分差 Δ = +0.7**（`+0.5 ≤ Δ < +1.5`，观望）。
+
+## 关键差异证据
+
+Treatment 补出了 ready / running / paused / won / lost 状态机、时间步进、碰撞方向判断、暂停与重开，以及“击球点改变横向速度”的结果证据；这让“可操作、可犯错、可恢复”的要求更完整。代价是输出带有额外说明文字和 Markdown 围栏，且本轮没有实际启动浏览器或自动化测试，因此不能声称已经完成端到端运行验证。
+
+## 分流与边界
+
+候选不写入 `prompts/gamedev.md` 主库，追加到 WATCHLIST。若后续在真实浏览器中验证启动、操作、失败重来和两遍验收均稳定，可针对端到端证据复测；本轮不为达到门槛反复调参。
