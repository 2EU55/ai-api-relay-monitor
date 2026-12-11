# OpenAI 12月11日正式下线 GPT-5 与 o3：完整时间线、国内 166 家稳定替代中转站实测价格与迁移避坑

> **核心实测结论（2026-12-11）**：2026年12月11日 OpenAI 正式下线 GPT-5 与 o3；巨浪 AI 实测 775 家中转站仅 360 家在线（46.5%），166 家稳定 Codex 替代站最低标价 $0.15/$1.2。

## 一、2026-12-11 OpenAI 停服波及与主流替代模型实测对比表

数据来源：[巨浪 AI（jvlangai.com）](https://jvlangai.com/alive?utm_source=github&utm_medium=hot-post&utm_campaign=openai-dec11-sunset) 2026-12-11 06:08 / 14:12 自动化探测批次（标价单位：站内美元余额 / 百万 Token）：

| 模型 / 迁移定位 | 官方状态 | 本站今日报价站数 | 实测标价区间（输入/输出） | 避坑提示 |
| :--- | :--- | :--- | :--- | :--- |
| **GPT-5** (`gpt-5` / mini / nano / pro) | **2026-12-11 官方停服** | 130 家仍挂报价 | `$1.25/$10` ～ `$6.25/$50` | 上游停服后易 404 或被静默路由加价 |
| **o3 / o3-pro** | **2026-12-11 官方停服** | 100 家仍挂报价 | `$0.22/$0.88` ～ `$1.98/$7.92` | 不同分组价差 9 倍，官方建议迁至 `gpt-6.2-sol` |
| **Codex / GPT-5.3-codex 编程专区** | 现役主力替代 | **166 家稳定站** | `$0.15/$1.2` ～ `$1.25/$10` | Happy API `$0.15/$1.2`、Apilio/comfly `$0.25/$2` |
| **GPT-5.5（现役平滑替代）** | 现役可用 | 149 家公开报价 | `$1.21/$7.26` ～ `$5/$30` | 同站分组差价 4.1 倍（4Z Azure-Gpt-3 vs 6） |
| **Claude Sonnet 4.6（跨厂平替）** | 现役高稳定性 | 312 家 / **241 家稳定** | `$2.4/$12` ～ `$13.2/$66` | 第三方分组与官 Key 分组差价达 5.5 倍 |
| **Gemini 3.1 Pro（性价比平替）** | 现役可用（683 条） | 173 家 / **216 家稳定** | `$4/$24` ～ `$4/$48` | 长上下文分组可能跳升至 `$10/$180` |

## 二、4 步零报错迁移实操步骤

1. **立即全局检索代码与配置文件中的 `gpt-5`、`gpt-5-mini`、`gpt-5-nano`、`gpt-5-pro`、`o3` 与 `o3-pro` 模型 ID，避免 12 月 11 日截断后业务大面积报错。** 同步排查 12 月 15 日关闭旧模型自助微调前的遗留任务，官方推荐映射为 `gpt-5`/`o3` → `gpt-6.2-sol`、`gpt-5-mini` → `gpt-6.1-terra`、`gpt-5-nano` → `gpt-6-luna`。
2. **切换中转站或新模型前，必须先查 30 天存活记录并剔除已连续失联站点，不要在仅靠低价引流的小站预充大额余额。** 今日监测 775 家站点中已有 413 家连续 ≥3 天失联预警，首充建议 10~30 元压测 48 小时。
3. **用「实际单价 = 站内美元标价 × 分组倍率 × 人民币充值汇率」核算真实迁移成本，防止新代际模型与默认分组叠加导致账单翻倍。** 在 Cursor、Claude Code、Cline 或 Dify 中务必手动指定低倍率分组并开启 Prompt Caching。
4. **采用「主力模型 + 跨厂兜底」双路由架构，将高消耗代码补全分流至 Codex 稳定专区或 Claude Sonnet 4.6 / Gemini 3.1 Pro。**

## 三、巨浪 AI 探测库独家 5 个真实异动细节（2026-12-11）

1. **全网存活率跌破五成**：775 家 New-API 中转站中今日正常在线仅 **360 家（46.5%）**，**413 家**连续 ≥3 天失联预警，本周新增失联 **2 家**（`清风阁API`、`LinkAPI`）。
2. **130 家仍挂停服模型风险**：今日 06:08 批次仍有 **130 家**挂着 `gpt-5`、**100 家**挂着 `o3` 报价，直接调用极易 404 或被静默切到高价路由。
3. **GPT-5.5 同站分组差价 4.1 倍**：`4Z API` 的 `Azure-Gpt-3` 为 `$1.21/$7.26`，同站 `Azure-Gpt-6` 为 `$4.95/$29.7`；`123Api` `gpt` 分组（`$1.5/$9`）与 `default` 分组（`$5/$30`）差价 3.3 倍。
4. **Claude Sonnet 4.6 第三方 vs 官 Key 差价 5.5 倍**：`123Api` `Claude-kiro`（`$2.4/$12`）与 `Claude-官key`（`$13.2/$66`）价差高达 5.5 倍。
5. **166 家 Codex 稳定专区供给分化**：满足近 30 天稳且公开报价 ≥5 条的 166 家站中，`KFC V50 API` 覆盖 221 条系列报价（`$0.875/$7`），`Happy API` 最低标价 `$0.15/$1.2`。

## 四、开发者高频 FAQ（5 问）

- **Q1：12月11日 OpenAI 下线 GPT-5 和 o3 后，中转站还能继续调用旧模型名吗？** 官方直连与纯官转立即停止响应；少数 Azure/代理映射可能短暂兼容但随时会 404 或暗加价，建议今天内完成迁移。
- **Q2：迁到 GPT-6 系列后 API 费用一定会大涨吗？** 全部硬切旗舰推理档位会涨价，但按任务分层路由（`gpt-6-luna` / `gpt-6.1-terra` / 跨厂 Claude Sonnet 4.6）并选低倍率分组可将成本压回原水平。
- **Q3：为什么同一家中转站的同一模型标价会差 4~5 倍？** 源于上游渠道分组（官 Key、Azure、AWS Bedrock、第三方）倍率不同，且站内美元标价还需乘以 RMB 充值汇率。
- **Q4：如何避免充值后遇到中转站跑路？** 充值前在 [巨浪 AI 存活榜](https://jvlangai.com/alive?utm_source=github&utm_medium=hot-post&utm_campaign=openai-dec11-sunset) 核查 30 天稳定记录，避开 413 家失联预警站，小额分批充值。
- **Q5：不想折腾中转站迁移和分组倍率怎么办？** 可通过 [巨浪 AI 直购号店（/gpt-recharge）](https://jvlangai.com/gpt-recharge?utm_source=github&utm_medium=hot-post&utm_campaign=openai-dec11-sunset) 获取稳定合规的 ChatGPT / Claude 账号与代充方案。

---

👉 **立即核价与避坑**：[查看 166 家 Codex / GPT 稳定替代站实时报价 ↗](https://jvlangai.com/best/codex-api?utm_source=github&utm_medium=hot-post&utm_campaign=openai-dec11-sunset) | [775 家防跑路存活榜](https://jvlangai.com/alive?utm_source=github&utm_medium=hot-post&utm_campaign=openai-dec11-sunset) | [免折腾直购号店 /gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github&utm_medium=hot-post&utm_campaign=openai-dec11-sunset)
