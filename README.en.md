# AI API Relay Uptime Monitor, Cost Calculator & Workflow Troubleshooting (2026-12-12)

> **[中文版 README](./README.md)** · **[Client Setup & 401/404 Guide (ZH)](./docs/client-setup-guide.md)** · **[Live Uptime `/alive`](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)** · **[Balance Calculator](https://jvlangai.com/guides/api-cost?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#calculator)** · **[Rate & Multiplier Auditor](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)** · **[Workflow `/v1` Fixer](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)**

[![Monitored](https://img.shields.io/badge/Monitored-776%20Providers-blue?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Stable Online](https://img.shields.io/badge/Stable%20Online-356%20(45.9%25)-brightgreen?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Recent Down](https://img.shields.io/badge/Recent%20Down-7-yellow?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Continuous Offline](https://img.shields.io/badge/Continuous%20Offline-410-red?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
[![Insufficient Evidence](https://img.shields.io/badge/Insufficient%20Evidence-3-lightgrey?style=flat-square)](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)

> **Scope & Safety Boundary**: Automated daily checks powered by **[jvlangai.com](https://jvlangai.com/?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)** only verify public website reachability and public `/api/pricing` feeds. **Website reachability does NOT guarantee live API call success, model authenticity, or fund safety.** A single probe failure does not prove a provider has shut down. In-site USD credit quotes (`USD_CREDIT`) without verified top-up FX rates are not directly comparable to official USD discounts. Sponsored slots are physically separated from organic listings and explicitly labeled.

## 1. 2026-12-12 Live 4-Bucket Uptime Breakdown (`alive.json`)

Source: [`https://jvlangai.com/assets/v2/data/alive.json`](https://jvlangai.com/assets/v2/data/alive.json) (`day: 2026-12-12`, `776` tracked relays):

| Bucket | Count | Share | Meaning | Live Lookup |
| :--- | :---: | :---: | :--- | :--- |
| **Stable Online (`s`)** | **356** | **45.9%** | Public homepage reachable in recent probe window (not an API inference test) | [Browse Stable →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **Recent Down (`r`)** | **7** | **0.9%** | 1–2 failed probe days in recent window; pause large top-ups and re-check | [Browse Recent Down →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **Continuous Offline (`w`)** | **410** | **52.8%** | Repeatedly unreachable; hidden from price comparison tables | [Browse Offline Warnings →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) |
| **Insufficient Evidence (`u`)** | **3** | **0.4%** | Not yet probed (`obs = 0`); neither online nor offline | [Browse Insufficient →](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#alive-insufficient) |

### Zero-Dependency CLI Check

Run [`scripts/check-alive.mjs`](./scripts/check-alive.mjs) (Node.js 18+, no install, no API key required):

```bash
node scripts/check-alive.mjs
node scripts/check-alive.mjs kfcv50.link
```

## 2. Direct Browser Tools (No Login · Local Calculation)

- **Pre-Top-Up Status Check**: [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- **Effective Balance Calculator** (e.g., paying 80 for 100 credit units = 4.00 per 5 units vs paying 100 for 160 units = 3.125 per 5 units, virtual example): [jvlangai.com/guides/api-cost#calculator](https://jvlangai.com/guides/api-cost?utm_source=github&utm_medium=readme&utm_campaign=g1030-20#calculator)
- **FX & Group Multiplier Auditor**: [jvlangai.com/tools/relay-rate-auditor](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- **n8n / Dify / Open WebUI `/v1/v1` 404 Fixer**: [jvlangai.com/tools/workflow-relay-config](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- **All 633 Tracked Models & Official Reference Prices**: [jvlangai.com/models](https://jvlangai.com/models?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) (incl. `gemini-4-argon` 2026-12-15 deprecation notice and `gemini-3-8-flash` 2026-12-31 intro-pricing notice)

## 3. Open Ecosystem & Contact

- **Read-Only Remote MCP**: `https://jvlangai.com/mcp` · Manifest: `https://jvlangai.com/.well-known/mcp/server.json`
- **Open-Source CLI**: [github.com/2EU55/jvlang-relay-cli](https://github.com/2EU55/jvlang-relay-cli)
- **Submit / Correct a Relay (Free)**: [jvlangai.com/submit](https://jvlangai.com/submit?utm_source=github&utm_medium=readme&utm_campaign=g1030-20)
- **Turnkey Accounts / Direct Contact**: [jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github&utm_medium=readme&utm_campaign=g1030-20) · WeChat ID: `Fi1oveafs` (3rd char is digit `1`, nickname `2EU5`)
- **Attribution Note**: Links use allowlisted `utm_campaign=g1030-20` (non-exclusive) for aggregate visit metrics only; no personal data or API keys are collected.
