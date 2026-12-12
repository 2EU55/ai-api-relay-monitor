# AI API 中转站每日存活监测、费用换算与接入排错（2026-12-12）

> **[English Version](./README.en.md)** · **[客户端接入与 401/404 排错指南](./docs/client-setup-guide.md)** · **[实时存活榜 /alive](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)** · **[余额换算器](https://jvlangai.com/guides/api-cost?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#calculator)** · **[汇率倍率照妖镜](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)** · **[工作流协议排错器](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)**

[![Daily Monitor](https://img.shields.io/badge/Monitored-776%20Providers-blue?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Stable Online](https://img.shields.io/badge/Stable%20Online-356%20(45.9%25)-brightgreen?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Recent Down](https://img.shields.io/badge/Recent%20Down-7-yellow?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Continuous Offline](https://img.shields.io/badge/Continuous%20Offline-410-red?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Insufficient Evidence](https://img.shields.io/badge/Insufficient%20Evidence-3-lightgrey?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)

> **口径与安全边界声明**：本仓库数据由 **[巨浪 AI (jvlangai.com)](https://jvlangai.com/?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)** 每日定时自动探测公开官网连通性与公开报价接口（`/api/pricing`）生成。**官网可达不代表 API 真实调用通过、模型未降智或资金安全**；单次探测失败不等于跑路；站内美元余额（`USD_CREDIT`）在充值汇率未核验前不直接等价于官方美元折扣。本站不卖排名、不做无依据排名，广告/赞助位与自然榜物理分区并明确标注「广告 / 赞助」。

---

## 1. 按当前问题直接进入对应工具（免费 · 无需注册 · 不上传密钥）

| 你现在遇到的问题 | 直接打开已上线工具 | 说明 |
| :--- | :--- | :--- |
| 准备给某个中转站充值，想先查官网近期是否连续失联 | [充值前核实官网状态 (`/alive`)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) | 按域名搜索 776 家站点四分类探测记录与观察天数 |
| 账单扣了几个「余额单位」，想算清到底摊了多少人民币 | [余额换算器 (`/guides/api-cost#calculator`)](https://jvlangai.com/guides/api-cost?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#calculator) | 输入充值实付、到账额度与本次扣减，浏览器本地计算 |
| 宣传「1 元 = 1 美元」但模型分组倍率高，想算真实倍率成本 | [计费倍率照妖镜 (`/tools/relay-rate-auditor`)](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) | 拆解「充值汇率 × 分组倍率 × 官方基准价」真实单价 |
| n8n / Dify / Open WebUI / Claude Code 报 404 或 `/v1/v1` 重复拼接 | [工作流接入排错器 (`/tools/workflow-relay-config`)](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) | 自动纠偏 Base URL 路径与多节点 Failover 模板 |

---

## 2. 2026-12-12 全网监测四分类总览（`alive.json` 实测批次）

数据来源：[`https://jvlangai.com/assets/v2/data/alive.json`](https://jvlangai.com/assets/v2/data/alive.json)（批次日期 `2026-12-12`，全站 `776` 家站点，严格区分四类状态）：

| 分类 | 站点数量 | 占比 | 判定说明 | 在线查询入口 |
| :--- | :---: | :---: | :--- | :--- |
| **稳定在线（`s`）** | **356 家** | **45.9%** | 近期探测窗口内官网连通正常（不代表 API 调用实测通过） | [查看稳定在线列表 →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **近期新失联 / 波动（`r`）** | **7 家** | **0.9%** | 近期窗口内出现 1–2 天探测失败（如 `xinsuanai.com`、`linkapi.ai` 等），单次失联不等于跑路，建议暂停大额充值继续观察 | [查看近期波动名单 →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **连续失联预警（`w`）** | **410 家** | **52.8%** | 探测窗口内连续多日不可达，前台比价自动隐藏 | [排查连续失联名单 →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **证据不足 / 未探测（`u`）** | **3 家** | **0.4%** | 尚未完成有效探测（观察天数 `obs = 0`），不归类为稳定亦不归类为失联 | [查看证据不足分组 →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#alive-insufficient) |

### 命令行一键自查（零依赖 · 实时拉取最新 `alive.json`）

本仓库内置只读核验脚本 [`scripts/check-alive.mjs`](./scripts/check-alive.mjs)（Node.js 18+，无需安装依赖、不读本地密钥）：

```bash
# 查看今日全网四分类汇总与近期波动站点
node scripts/check-alive.mjs

# 按域名或站点名称查询单站状态、观察天数与最近失败日
node scripts/check-alive.mjs kfcv50.link
node scripts/check-alive.mjs xinsuanai.com
```

也可直接通过只读 Remote MCP（`https://jvlangai.com/mcp`）或开源 CLI [`2EU55/jvlang-relay-cli`](https://github.com/2EU55/jvlang-relay-cli) 在终端 / IDE 中查询。

---

## 3. 公开报价条数靠前的稳定在线样本（2026-12-12 `s` 组实测）

以下仅按公开报价接口返回条数客观抽样展示 `alive.json` `s` 组（`ok = 4 / obs = 4`）中的部分站点，**不构成推荐排名或资金安全担保**，充值前请点击详情页核对具体分组倍率与最新探测时间：

| 站点名称 | 域名 | 公开报价条数 | 探测通过 / 观察天数 | 最近采集（北京时间） | 实时详情 |
| :--- | :--- | :---: | :---: | :---: | :--- |
| KFC V50 API | `kfcv50.link` | 7,352 | `4 / 4` | `2026/12/12 06:13` | [查看详情 →](https://jvlangai.com/station/kfcv50-link?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| 数标标 API | `api.ai-gaochao.cn` | 3,998 | `4 / 4` | `2026/12/12 06:16` | [查看详情 →](https://jvlangai.com/station/api-ai-gaochao-cn?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| Apilio | `api.apilio.ai` | 3,006 | `4 / 4` | `2026/12/12 06:12` | [查看详情 →](https://jvlangai.com/station/api-apilio-ai?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| comfly | `ai.comfly.org` | 2,960 | `4 / 4` | `2026/12/12 06:15` | [查看详情 →](https://jvlangai.com/station/ai-comfly-org?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| Zhenzhen's WorkShop | `ai.t8star.org` | 2,960 | `4 / 4` | `2026/12/12 06:15` | [查看详情 →](https://jvlangai.com/station/ai-t8star-org?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| Yun API | `api.zyai.online` | 2,484 | `4 / 4` | `2026/12/12 06:15` | [查看详情 →](https://jvlangai.com/station/api-zyai-online?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |

---

## 4. 余额换算示例（虚拟数值 · 防止被「充值汇率」误导）

> **账单上同样扣了 5 个余额单位，实际花的钱一样吗？**
>
> 用两组虚拟数字演示：
> - **甲账户**：实付 `80` 元到账 `100` 余额单位 → 每扣 `5` 单位摊掉 `5 × 80 ÷ 100 = 4.00` 元；
> - **乙账户**：实付 `100` 元到账 `160` 余额单位 → 每扣 `5` 单位摊掉 `5 × 100 ÷ 160 = 3.125` 元；
> - 两笔差额 `0.875` 元。注意：到账与扣减必须使用同一余额单位，且不同站点对同一模型/分组的扣减倍率可能不同，不能只看充值比例。
>
> 👉 直接把你的数字填进 **[余额换算器 (`/guides/api-cost#calculator`)](https://jvlangai.com/guides/api-cost?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#calculator)** 或 **[汇率倍率照妖镜 (`/tools/relay-rate-auditor`)](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)**。

---

## 5. 近期已核实模型变动与常用专区

- **`gemini-4-argon` 退役提示**：官方计划 `2026-12-15` 下线，建议提前排查替代模型 → [查看 `gemini-4-argon` 实时报价与替代选项](https://jvlangai.com/models/gemini-4-argon?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- **`gemini-3-8-flash` 首发价截止提示**：首发优惠期将于 `2026-12-31` 到期，注意核对厂商直售与中转聚合两套报价口径 → [查看全部 633 款模型公开比价](https://jvlangai.com/models?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- **分模型稳定专区**（商业推荐区与自然榜物理分区）：[Claude API 专区](https://jvlangai.com/best/claude-api?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) · [Codex / GPT 专区](https://jvlangai.com/best/codex-api?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) · [Gemini API 专区](https://jvlangai.com/best/gemini-api?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- **客户端接入与排错**：见 [`docs/client-setup-guide.md`](./docs/client-setup-guide.md)（含 Claude Code `unset ANTHROPIC_API_KEY` 401 排查与 n8n/Dify `/v1/v1` 404 对照表）

---

## 6. 数据透明、收录与联系说明

- **数据更新状态**：每日北京时间 `06:00` 自动执行探活与公开报价采集，实时批次状态见 [`jvlangai.com/status`](https://jvlangai.com/status?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) 与 RSS 异动源 [`/feed.xml`](https://jvlangai.com/feed.xml)。
- **免费收录 / 纠错**：中转站维护者可通过 [`jvlangai.com/submit`](https://jvlangai.com/submit?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) 免费提交收录或纠错（支持标准 New-API / One-API `/api/pricing` 自动采集）。
- **成品号 / 商务联系**：若需查看成品号/官方直充信息可见 [`jvlangai.com/gpt-recharge`](https://jvlangai.com/gpt-recharge?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)；站长送测、广告合作或纠错联系微信号 `Fi1oveafs`（第三位为数字 `1`，昵称 `2EU5`）。
- **统计与披露**：本页链接统一携带白名单活动码 `utm_campaign=g1030-20`（用于聚合访问统计，非独占码，不收集个人标识或 API 密钥）；站内含商业赞助位与部分推广链接，均明确标注且不影响自然榜排序。
