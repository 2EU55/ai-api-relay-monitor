# 主流 AI 编程与工作流客户端接入排错指南（401 / 404 / 倍率换算）

> **边界声明**：本指南仅提供客户端接入路径与费用换算方法。接入第三方中转站前，建议先在 **[巨浪 AI 存活榜 (`/alive`)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)** 核实官网近期探测状态（官网可达不代表 API 调用通过或资金安全），并坚持小额测试。

## 1. Claude Code 接入与常见 401 / 404 排障

Claude Code 使用 Anthropic Messages 协议（`/v1/messages`）。最常见的 **401 鉴权冲突** 是终端残留了旧的 `ANTHROPIC_API_KEY`，建议先 `unset` 再注入中转配置：

```bash
unset ANTHROPIC_API_KEY
export ANTHROPIC_BASE_URL="https://你的中转站域名"
export ANTHROPIC_AUTH_TOKEN="sk-你的密钥"
claude
```

- **404 排查**：多数中转站对 `ANTHROPIC_BASE_URL` 要求**不带**末尾 `/v1`（避免拼成 `/v1/v1/messages`），少数兼容层要求带 `/v1`，遇到 404 时优先检查是否重复拼接 `/v1`。
- 查看 Claude 稳定专区与自然榜：[jvlangai.com/best/claude-api](https://jvlangai.com/best/claude-api?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)

## 2. Codex CLI 接入与 `/responses` 路径排查

```bash
export OPENAI_BASE_URL="https://你的中转站域名/v1"
export OPENAI_API_KEY="sk-你的密钥"
codex
```

- 若报 `404`（例如 `/responses/responses` 或不支持 Responses API），需核对 `config.toml` 中的 `base_url` 与 `wire_api` 设置，确认目标中转站分组是否支持对应协议。
- 查看 Codex 专区与重置时间参考：[jvlangai.com/best/codex-api](https://jvlangai.com/best/codex-api?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) · [jvlangai.com/codex-reset](https://jvlangai.com/codex-reset?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)

## 3. n8n / Dify / Open WebUI / Cursor Base URL 404 对照表

| 客户端 / 工作流 | 典型 Base URL 规范 | 高频 404 / 报错原因 | 在线自动纠偏工具 |
| :--- | :--- | :--- | :--- |
| **n8n (OpenAI 节点)** | `https://域名/v1` | 误填 `/v1/chat/completions` 导致拼成 `/v1/chat/completions/chat/completions` | [工作流排错器 →](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **Dify (OpenAI-API-compatible)** | `https://域名/v1` | 末尾多带斜杠或把 `/chat/completions` 填进 API Endpoint Base | [工作流排错器 →](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **Open WebUI** | `https://域名/v1` | 模型列表刷新 404 或长输出 SSE 断流 | [工作流排错器 →](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **Cherry Studio** | 通常填根域名（软件自动拼 `/v1`） | 404 时在末尾加 `#` 强制原路径 | [双线路配置生成器 →](https://jvlangai.com/tools/config-generator?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **Cline / Roo Code / Cursor** | `https://域名/v1` | 未手动添加完整模型 ID 或分组不支持 `tool_calls` | [双线路配置生成器 →](https://jvlangai.com/tools/config-generator?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |

## 4. 充值前核对真实成本（公式 + 在线计算）

不要只看「1 元 = 1 美元」充值比例，请同时核对**余额换算**与**模型分组倍率**：

```text
单次扣减实付人民币 = 本次扣减余额单位 × 充值实付人民币 ÷ 实际到账余额单位
百万 Token 实付人民币 = 官方基准美元价 × 站点分组倍率 × 站内充值汇率（元/站内美元）
```

- 算清账单扣减摊多少人民币：[余额换算器 (`/guides/api-cost#calculator`)](https://jvlangai.com/guides/api-cost?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#calculator)
- 核对分组倍率与汇率陷阱：[汇率倍率照妖镜 (`/tools/relay-rate-auditor`)](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- 查看全部模型公开比价：[模型公开比价 (`/models`)](https://jvlangai.com/models?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
