# 主流 AI 编程与桌面客户端接入第三方中转 API 配置指南

> 选站前请先在 **[巨浪 AI 存活榜 (jvlangai.com/alive)](https://jvlangai.com/alive?utm_campaign=tutorial-share)** 确认站点近 30 天稳定在线，再对照 **[Claude](https://jvlangai.com/best/claude-api?utm_campaign=tutorial-share)** / **[Codex](https://jvlangai.com/best/codex-api?utm_campaign=tutorial-share)** / **[Gemini](https://jvlangai.com/best/gemini-api?utm_campaign=tutorial-share)** 稳定专区核对分组倍率。

## 1. Claude Code 接入第三方中转站

Claude Code 使用 Anthropic Messages 协议，请确认中转站支持 `/v1/messages` 且开启了 Prompt Caching 透传：

```bash
export ANTHROPIC_BASE_URL="https://你的稳定中转站域名"
export ANTHROPIC_AUTH_TOKEN="sk-你的密钥"
claude
```

> 避坑提示：部分中转站对 `ANTHROPIC_BASE_URL` 要求不带末尾 `/v1`，而部分兼容层要求带 `/v1`，若遇到 404 请切换测试。稳定支持 Claude Code 的站点列表见：[jvlangai.com/best/claude-api](https://jvlangai.com/best/claude-api?utm_campaign=tutorial-share)。

## 2. Codex CLI 接入第三方中转站

```bash
export OPENAI_BASE_URL="https://你的稳定中转站域名/v1"
export OPENAI_API_KEY="sk-你的密钥"
codex
```

- 查看 Codex 额度重置与稳定编程中转站：[jvlangai.com/best/codex-api](https://jvlangai.com/best/codex-api?utm_campaign=tutorial-share) · [jvlangai.com/codex-reset](https://jvlangai.com/codex-reset?utm_campaign=tutorial-share)

## 3. Cherry Studio / Cline / Roo Code / Cursor

| 客户端 | 接口类型 | Base URL 填写规范 | 常见报错排查 |
| :--- | :--- | :--- | :--- |
| **Cherry Studio** | OpenAI 兼容 / Anthropic | 通常填根域名（软件自动拼 `/v1`） | 404 时在末尾加 `#` 强制原路径 |
| **Cline / Roo Code** | OpenAI Compatible | `https://域名/v1` | 检查分组是否支持 tool_calls 与缓存 |
| **Cursor** | Override OpenAI Base URL | `https://域名/v1` | 需在 Model 列表手动添加完整模型 ID |
| **Dify / n8n** | OpenAI API Compatible | `https://域名/v1` | 批量任务请设置并发上限与 429 指数退避重试 |

## 4. 核对真实成本公式

很多中转站表面汇率低，但分组倍率高。实际人民币单价计算公式：

```text
实付人民币 / 百万 Token = 公开美元价 × 分组倍率 × 站内充值汇率（元/刀）
```

建议下单前直接在 [jvlangai.com](https://jvlangai.com/?utm_campaign=tutorial-share) 按具体模型（如 [Claude Sonnet 4.6](https://jvlangai.com/models/claude-sonnet-4-6?utm_campaign=tutorial-share)、[Gemini 3.1 Pro](https://jvlangai.com/models/gemini-3-1-pro?utm_campaign=tutorial-share)）查看各家原始分组与价格。
