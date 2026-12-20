---
title: "Ch.01 Beyond Single-Loop CLIs: Google Antigravity & Gemini 4 Model Matrix"
description: "Break down Google Antigravity 2.x and agy CLI vs. GCP enterprise gemini CLI, compare Gemini 4 Carbon, Argon, Neon, and Hydrogen pricing, and configure Orchestrator routing."
lastUpdated: 2026-12-20
---

[Back to Gemini Hub](/en/gemini/) | [Next: Multimodal Rules & Custom Skills](/en/gemini/ch02_multimodal_rules_skills)

# Ch.01 Beyond Single-Loop CLIs: Google Antigravity & Gemini 4 Model Matrix

> Separate the development subscription from API usage in your application. Compare Helium and Carbon on the same workload and reject over-budget batches locally.

[Antigravity App 2.42.0](https://antigravity.google/docs/changelog/) lets you add a browser selection to chat. Select the affected component, describe the action, observed behavior and expected result, then ask the agent to trace the code. Helium became available as an Orchestrator executor on December 18.

---

## 1.1 Choosing the Right Surface: Antigravity (`agy`) vs. GCP `gemini` CLI

GCP's `gemini` CLI and Code Assist target strict cloud-compliance environments centered on IAM auditing, VPC Service Controls, and centralized Vertex billing. **Google Antigravity (Desktop App + IDE + `agy` CLI)** is built for high-output product teams and solo builders shipping multimodal software.

| Dimension | Google Antigravity 2.x + `agy` CLI | GCP `gemini` CLI / Gemini Code Assist |
| :--- | :--- | :--- |
| **Primary Audience** | Indie builders, product engineering teams, multimodal apps | Strict GCP IAM-governed enterprises |
| **Multi-Model Routing** | Native **Orchestrator** (Neon/Carbon plans + Hydrogen executes) | Fixed endpoint bindings |
| **Concurrency** | Native **`/swarm`** (Coordinator + Git Worktrees + Adversarial Verifier) | Single-session or external CI scripting |
| **Multimodal & Preview** | Built-in browser subagent, native image gen, AI Studio export | Code completion and Cloud Shell workflows |
| **Auth & Identity** | Google AI Pro / Ultra subscription, or `AGY_ADC_AUTH` for enterprise gateways | GCP project IAM + Vertex AI billing |

If your company mandates traffic through an internal Vertex AI gateway, you still do not have to abandon Antigravity: set `AGY_ADC_AUTH=1` to authenticate via Application Default Credentials while keeping local plugins and `/swarm`.

---

## 1.2 Model selection and budget checks

The [Gemini API release notes](https://ai.google.dev/gemini-api/docs/changelog) confirm introductory Carbon and Argon pricing ended December 1. Since December 15, new projects cannot use `gemini-4-argon`. Existing requests route to `gemini-4-carbon` at Carbon rates. Update the model ID and retest latency, output length and cost.

[Standard API rates](https://ai.google.dev/gemini-api/docs/pricing) are in USD per million tokens. Charge cached input only at the cache-read rate.

| Model | Input | Cached read | Output | Example |
| --- | ---: | ---: | ---: | --- |
| `gemini-helium` | $1.50 | $0.075 | $7.50 | Frequent edits and parallel work |
| `gemini-4-hydrogen` | $1.50 | $0.075 | $7.50 | Existing batch workflows |
| `gemini-4-neon` | $3.00 | $0.15 | $15.00 | Multi-step coding |
| `gemini-4-carbon` | $4.00 | $0.20 | $20.00 | Cross-module debugging |

Helium supports up to 1M context with a 64K per-request default. PDF processing uses page images by default. Include `page_text` when you need extracted text, and budget for the additional tokens.

Run the [budget check](https://github.com/aipmer/gemini-blue-book/blob/main/examples/gemini-antigravity-kit/scripts/check_gemini_quota.mjs) from the repository root with 900K input tokens, including 300K cache hits, and 150K output tokens.

```bash
node examples/gemini-antigravity-kit/scripts/check_gemini_quota.mjs \
  --model gemini-helium --date 2026-12-20 \
  --input-tokens 900000 --cached-tokens 300000 --output-tokens 150000 --budget 5

node examples/gemini-antigravity-kit/scripts/check_gemini_quota.mjs \
  --model gemini-4-carbon --date 2026-12-20 \
  --input-tokens 900000 --cached-tokens 300000 --output-tokens 150000 --budget 5
```

Helium passes at $2.0475. Carbon costs $5.46, exceeds the $5 budget and returns `BLOCKED_OVER_BUDGET` with exit code `2`.

---

## 1.3 Orchestrator Routing & Everyday `agy` CLI Commands

Let the planner define file ownership and acceptance criteria. Compare runtime, success rate and quota use on the same tasks before adopting Orchestrator.

```mermaid
flowchart LR
    Task["Feature Spec / Bug Video"] --> Orch["Orchestrator (Neon / Carbon)"]
    Orch -->|"Plan & boundaries"| W1["Worker 1 (Hydrogen): Edit code"]
    Orch -->|"Parallel execution"| W2["Worker 2 (Hydrogen): Write tests"]
    W1 --> Verify["Verifier (Neon): Build & visual QA"]
    W2 --> Verify
    Verify --> Done["Clean diff + proof"]
```

Six `agy` commands cover almost all daily terminal work:

```bash
# 1. Start the interactive Antigravity CLI TUI
agy

# 2. Headless single-shot print mode for scripts and CI
agy -p "Audit src/api/ routes for missing Zod validation and output a Markdown checklist"

# 3. Resume a prior conversation by ID without re-explaining context
agy -r 20f45382-2685-415c-a5a1-9b844d5893c7

# 4. Inspect cached release notes inside the TUI
# Inside agy, run: /changelog

# 5. List available Gemini 4 models for your current account
agy models

# 6. Authenticate against an enterprise GCP gateway via ADC
AGY_ADC_AUTH=1 agy -p "Audit terraform/iam.tf for overly broad wildcard roles"
```

Store persistent CLI defaults in `~/.gemini/antigravity-cli/settings.json`:

```json
{
  "defaultModel": "gemini-4-neon",
  "thinkingEffort": "medium",
  "orchestrator": {
    "enabled": true,
    "workerModel": "gemini-4-hydrogen"
  },
  "sandbox": {
    "autoApproveVersionControlled": true
  }
}
```

---

## 1.4 5-Minute Migration from Cursor, Claude Code, or Codex

Do not hand-port `.cursor/rules`, `.claude/commands`, or MCP server JSON by copy-pasting. Antigravity ships a built-in `migrate-agent-settings` flow that packages existing rules, skills, subagents, and MCP servers into one self-contained plugin without touching your original dotfiles:

```bash
agy -p "Run migrate-agent-settings on this repository to bundle .claude/, .cursor/, and AGENTS.md into a local Antigravity plugin without deleting source files"
```

Teammates staying on Codex or Claude Code continue reading their existing configs untouched.

---

## 3-Step Quickstart

1. **Verify CLI & models**: Run `agy --version && agy models` and confirm `gemini-4-hydrogen` and `gemini-4-neon` appear.
2. **Enable Orchestrator**: Write the `settings.json` snippet above to `~/.gemini/antigravity-cli/settings.json` so routine work offloads to Hydrogen.
3. **Run one headless audit**: Inside any Git repo, run `agy -p "Summarize build commands, test entrypoints, and top 3 technical risks"` and watch the split `Thinking...` and `Running command...` timers.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| Pro quota drains in 30 minutes | Default pinned to `gemini-4-carbon` with `XHigh` effort on trivial edits | Switch default to `gemini-4-neon` (`medium`) with Orchestrator offloading execution to `gemini-4-hydrogen` |
| Higher bills on an old project | Argon now routes to Carbon | Use an explicit model ID and rerun the budget check |
| Migrated rules contradict each other | Duplicate legacy prompts coexist with newly generated `.agents/rules/` | Run `/plugin` to inspect loaded bundles and keep one source of truth (`AGENTS.md` + scoped `.agents/rules/`) |

---

[Back to Gemini Hub](/en/gemini/) | [Next: Multimodal Rules & Custom Skills](/en/gemini/ch02_multimodal_rules_skills)
