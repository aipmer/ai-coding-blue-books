---
aside: false
pageClass: comparison-page
title: "2026 AI Coding Agents Comparison: Codex vs Claude Code vs Gemini Antigravity vs Kimi Code"
description: "Verified December 20, 2026: side-by-side comparison of OpenAI Codex (GPT-6.3 Astra / GPT-6.2 Sol), Claude Code (Claude 5.5), Google Antigravity (Gemini 4), and Kimi Code (K3.1 Pro) pricing, primitives, and fit."
lastUpdated: 2026-12-20
---

# 2026 AI Coding Agents Comparison: Codex vs Claude Code vs Gemini Antigravity vs Kimi Code

Start with the files and services a task needs, then compare costs. These public versions were checked on December 20, 2026. Your account, plan and workspace determine which models and context limits you can use.

---

## 1. Side-by-Side Matrix (December 2026)

| Dimension | OpenAI Codex | Claude Code | Google Antigravity (Gemini) | Kimi Code |
| :--- | :--- | :--- | :--- | :--- |
| **Latest Flagship Models** | GPT-6.3 Astra / GPT-6.2 Sol · GPT-6.1 Terra · GPT-6 Luna | Claude 5.5 (Opus / Sonnet / Haiku) · Fable 5.2 | Gemini Helium / Carbon / Neon / Hydrogen | Kimi K3.1 Pro / Highspeed |
| **Context Window** | 1.05M (922K input / 128K output) | 1M (128K output) | 1M unified | Up to 1M by plan |
| **Primary Surfaces** | CLI `0.179.0` · ChatGPT Desktop Code Mode | Claude Code v2.1.353 · Whiteboards · `/design` | Antigravity App 2.42.0 · `agy` CLI · AI Studio | `kimi` 2.10.1 · `kimi web` · `kimi acp` |
| **Project Rules Spec** | `AGENTS.md` + `~/.codex/config.toml` | `CLAUDE.md` + `.claude/settings.json` | `AGENTS.md` + `.agents/rules/` | `AGENTS.md` + `~/.kimi-code/config.toml` |
| **Multi-Agent Support** | Ultra UI subagents · Thread links | Isolated Subagents · Code Mode JS orchestration | Multi-agent collaboration (Git worktrees + adversarial verifiers) | `explore/plan/coder` subagents · parallel multi-agent collaboration |
| **Visual & Design Stack** | Desktop Computer Use + GPT-6.1 Terra | `/design` live HTML/JS artboards + Whiteboards | Built-in browser QA + native image gen + Live API | MoonViT-V2 video debugging + Figma MCP + 3D Make |
| **Signature Ecosystem Edge** | Feishu Assistant approvals · Sites preview · Bedrock | Deterministic Hooks · `/ship` PR Steward · MCP Skills | AI Studio context-preserving export · Workspace MCP · Google Colab agent extension | ACP for Zed/JetBrains · Open weights · Kimi Slides |
| **Blue Book Guide** | [Codex Blue Book](/en/codex/) | [Claude Blue Book](/en/claude/) | [Gemini Blue Book](/en/gemini/) | [Kimi Blue Book](/en/kimi/) |

### Upgrade checks for December

- [Codex CLI 0.179.0](https://learn.chatgpt.com/docs/changelog) lets you inspect individual commands in grouped output. Use `/model` to check access to [GPT-6.3 Astra](https://developers.openai.com/codex/models).
- [Claude Code 2.1.353](https://code.claude.com/docs/en/changelog) can return prior answers in `earlier_results` when background work starts another turn. Test parsers with both old and new JSON.
- [Antigravity App 2.42.0](https://antigravity.google/docs/changelog/) lets you add browser selections to chat. Helium joined Orchestrator on December 18. Check [Gemini API](https://ai.google.dev/gemini-api/docs/changelog) model IDs and billing separately.
- [Kimi Code CLI 2.10.1](https://www.kimi.com/code/docs/en/kimi-code-cli/changelog.html) applies MCP server updates automatically. Sending `/compact` during a reply queues compaction for the end of the turn.

---

## 2. Standard API Text Pricing Reference (Per 1M Tokens, Dec 20, 2026)

> Subscription plan quotas (ChatGPT Plus/Pro, Claude Pro/Max, Google AI Pro/Ultra) are billed separately from raw API token rates. Verify long-context and speed multipliers against each vendor's pricing page.

| Provider / Model | Input (/1M) | Cached Read (/1M) | Output (/1M) | Best Tier Fit |
| :--- | ---: | ---: | ---: | :--- |
| OpenAI `gpt-6.3-astra` | $8.00 | $0.40 | $40.00 | Hardest architecture & verification |
| OpenAI `gpt-6.2-sol` | $2.00 | $0.10 | $10.00 | Everyday complex coding |
| OpenAI `gpt-6.1-terra` | $1.00 | $0.05 | $5.00 | Visual reasoning & Computer Use |
| OpenAI `gpt-6-luna` | $0.10 | $0.01 | $0.50 | Fast routing & extraction |
| Anthropic `Claude Fable 5.2` | $8.00 | $0.20 | $40.00 | Frontier architecture & reasoning |
| Anthropic `Claude Opus 5.5` | $4.00 | $0.20 | $20.00 | Heavy engineering & long refactors |
| Anthropic `Claude Sonnet 5.5` | $2.00 | $0.10 | $10.00 | Fast everyday coding |
| Anthropic `Claude Haiku 5.5` | $0.10 | $0.01 | $0.50 | Lightweight subagents & batching |
| Moonshot `Kimi K3.1 Pro` | \$2.00 | \$0.20 (90% off) | \$10.00 | Full-stack / 3D / finance |
| Google `gemini-4-carbon` | $4.00 | $0.20 | $20.00 | Complex reasoning and debugging |
| Google `gemini-helium` | $1.50 | $0.075 | $7.50 | Frequent edits and parallel execution |
| Google `gemini-4-neon` | \$3.00 | \$0.15 | \$15.00 | Default Orchestrator & complex coding |
| Google `gemini-4-hydrogen` | \$1.50 | $0.075 | \$7.50 | Flat 1M rapid execution & parallel agent workers |

Standard short-context rates in USD per million tokens. Cache writes cost extra. Above 272K input tokens, long-context pricing applies to the entire GPT-6.3 Astra request. See [OpenAI](https://developers.openai.com/api/docs/pricing) · [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [Google](https://ai.google.dev/gemini-api/docs/pricing) · [Kimi](https://platform.kimi.ai/)

---

## 3. Decision Shortcuts by Workflow

1. **Deep reasoning, research computing, backend/DevOps debugging, and 0-to-1 builds**  
   → Start with **[Codex Blue Book](/en/codex/)**, paired with [Codex Switch](https://github.com/aipmer/codex-switch) to fail over to Kimi Code or DeepSeek without losing thread history.
2. **Requirements alignment, system architecture, high-craft frontend, and safe legacy refactors**  
   → Follow **[Claude Blue Book](/en/claude/)** (`CLAUDE.md` + `Hooks` + `/design` + `/ship`).
3. **Multimodal UI debugging, dual-review planning, data insights, and Google Workspace/Colab pipelines**  
   → Follow **[Gemini Blue Book](/en/gemini/)** (AI Studio → Antigravity multi-agent collaboration → Workspace MCP).
4. **1M-token finance/legal/medical document audits, cost-effective open-weight self-hosting, and ACP IDE workflows**  
   → Follow **[Kimi Blue Book](/en/kimi/)** (`K3.1 Pro` + `kimi acp`, plus Slides and 3D Make).

---

## 4. Frequently Asked Questions (FAQ)

### Q1: Do I need four separate rule files for the same repository?
No. Maintain shared boundaries once in root **`AGENTS.md`**: Codex, Antigravity, and Kimi Code read it natively, while Claude Code reuses it via a one-line `@AGENTS.md` inside `CLAUDE.md`. Add tool-specific Hooks or `config.toml` only where needed using the [Multi-Agent Rules Generator](/en/generator).

### Q2: How do I avoid hitting single-vendor rate limits during heavy refactors?
Identify the limit, reduce concurrency, reuse context and choose the model per task. Before moving work to a metered API, confirm data boundaries and set a budget.

### Q3: Which late-2026 retirements require immediate migration?
Since December 15, [Google](https://ai.google.dev/gemini-api/docs/changelog) has routed existing Argon projects to Carbon at Carbon rates and blocked Argon in new projects. [OpenAI](https://help.openai.com/en/articles/9624314-model-release-notes) targets December 23 for retiring GPT-5.6 Sol and Terra in Work and Codex. [Kimi Code Plan](https://www.kimi.com/code/docs/en/) is retiring `k3` and `k3-256k`. Separately, [Kimi API](https://platform.moonshot.ai/docs/pricing/chat) plans to retire K2 by the end of December.
