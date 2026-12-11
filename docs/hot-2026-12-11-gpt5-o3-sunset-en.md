# OpenAI Dec 11, 2026 GPT-5 & o3 Shutdown: Timeline, Migration Cost Reality & 775-Relay Availability Audit

> **Key Finding (Dec 11, 2026):** OpenAI retired `gpt-5` and `o3` today; Jvlang AI's live audit of 775 API relays shows only 360 online (46.5%), with 166 stable Codex alternatives starting at $0.15/$1.2 per 1M tokens.

## 1. Live Migration & Alternative Model Pricing Table (2026-12-11 Batch)

Automated probe data from [Jvlang AI (jvlangai.com)](https://jvlangai.com/best/codex-api?utm_source=github&utm_medium=hot-post-en&utm_campaign=openai-dec11-sunset) (Unit: relay USD credit / 1M input & output tokens):

| Model / Role | Official Status | Active Relays Today | Observed Quote Range (In / Out) | Migration & Pricing Risk |
| :--- | :--- | :--- | :--- | :--- |
| **GPT-5 family** (`gpt-5`, mini, nano, pro) | **Shut down Dec 11, 2026** | 130 still listing | `$1.25/$10` – `$6.25/$50` | High 404 risk or silent rerouting to pricier models |
| **o3 / o3-pro** | **Shut down Dec 11, 2026** | 100 still listing | `$0.22/$0.88` – `$1.98/$7.92` | Up to 9x tier spread; migrate to `gpt-6.2-sol` |
| **Codex / GPT-5.3-codex** | Active coding tier | **166 stable relays** | `$0.15/$1.2` – `$1.25/$10` | 30-day stable + ≥5 quotes (e.g., Apilio/comfly `$0.25/$2`) |
| **GPT-5.5** | Active drop-in | 149 listing | `$1.21/$7.26` – `$5/$30` | 4.1x intra-provider group spread (`4Z API` Azure tiers) |
| **Claude Sonnet 4.6** | Cross-vendor coding alt | 312 listing / **241 stable** | `$2.4/$12` – `$13.2/$66` | 5.5x spread between 3rd-party vs official-key groups |
| **Gemini 3.1 Pro** | Value reasoning alt | 173 listing / **216 stable** | `$4/$24` – `$4/$48` | Watch out for long-context tiers jumping to `$10/$180` |

## 2. 4-Step Zero-Downtime Migration Playbook

1. **Audit and replace all hardcoded `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3`, and `o3-pro` model IDs immediately to stop post-cutoff 404 failures.** Official mappings point `gpt-5`/`o3` → `gpt-6.2-sol`, `gpt-5-mini` → `gpt-6.1-terra`, and `gpt-5-nano` → `gpt-6-luna`, while legacy fine-tuning closes Dec 15.
2. **Verify 30-day relay uptime before depositing funds, because 413 of 775 monitored API gateways are currently flagged offline for ≥3 consecutive days.** Two additional relays went dark this week (`清风阁API`, `LinkAPI`).
3. **Calculate effective spend as `Relay Listed Price × Group Multiplier × Top-up FX Rate` before switching production traffic.** Intra-relay group spreads reach 4.1x on GPT-5.5 and 5.5x on Claude Sonnet 4.6; pin explicit group tags and enable Prompt Caching in Cursor, Cline, or Claude Code.
4. **Configure dual-vendor fallback routing combining Codex/GPT-6 with Claude Sonnet 4.6 or Gemini 3.1 Pro to cap agentic loop bills.**

## 3. 5 Exclusive Probe Findings from Jvlang AI (2026-12-11)

1. **Sub-50% Ecosystem Survival:** Only **360 / 775** monitored New-API relays responded normally today (**46.5%**), with **413** in ≥3-day outage warning and **2** new outages this week.
2. **Stale Deprecated Listings:** **130** relays still advertise `gpt-5` and **100** advertise `o3` in today's 06:08 UTC+8 snapshot, creating a trap for automated agents.
3. **4.1x Intra-Relay Spread on GPT-5.5:** Across **149** providers, `4Z API` quotes `$1.21/$7.26` (`Azure-Gpt-3`) vs `$4.95/$29.7` (`Azure-Gpt-6`) on the exact same site.
4. **5.5x Group Spread on Claude Sonnet 4.6:** Among **312** quoting relays (**241** 30-day stable), `123Api` ranges from `$2.4/$12` (`Claude-kiro`) to `$13.2/$66` (`Claude-official-key`).
5. **166 Verified Stable Codex Relays:** Filtering for 30-day stability and ≥5 valid quotes yields **166** Codex/GPT coding relays, led by `KFC V50 API` (221 series quotes, `$0.875/$7`), `Apilio`/`comfly` (`$0.25/$2`), and `Happy API` (`$0.15/$1.2`).

## 4. Buyer FAQ

- **Q1: Will legacy `gpt-5` or `o3` calls keep working through third-party API relays after Dec 11?** Direct and official-key channels stop serving immediately; any temporary alias mapping on third-party gateways risks silent upcharging or sudden 404s.
- **Q2: Does migrating to GPT-6 automatically spike API bills?** Only if you route every prompt to flagship reasoning tiers. Splitting lightweight loops to `gpt-6-luna`/`gpt-6.1-terra` or Claude Sonnet 4.6 with caching keeps costs flat.
- **Q3: Why do two groups on the same relay differ by 4x–5.5x?** Upstream channels (official OpenAI/Anthropic keys vs Azure/Bedrock vs pooled accounts) carry vastly different multipliers and rate limits.
- **Q4: How can I avoid losing prepaid credits to dying relays?** Always check 30-day uptime on [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github&utm_medium=hot-post-en&utm_campaign=openai-dec11-sunset) and start with a $5–$10 burn-in test.
- **Q5: Is there a turnkey option without managing relay multipliers?** Yes — see [Jvlang AI Direct Recharge (/gpt-recharge)](https://jvlangai.com/gpt-recharge?utm_source=github&utm_medium=hot-post-en&utm_campaign=openai-dec11-sunset) for ready-to-use compliant accounts.

---

👉 **Live Tools:** [166 Stable Codex/GPT Relays](https://jvlangai.com/best/codex-api?utm_source=github&utm_medium=hot-post-en&utm_campaign=openai-dec11-sunset) | [775-Relay Uptime Board](https://jvlangai.com/alive?utm_source=github&utm_medium=hot-post-en&utm_campaign=openai-dec11-sunset) | [Turnkey Recharge /gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github&utm_medium=hot-post-en&utm_campaign=openai-dec11-sunset)
