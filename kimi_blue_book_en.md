# Kimi Practical Blue Book: K3.1 Swarms, Regulated Verticals & Slides/3D Workflows

**v1.0.0 · Updated December 29, 2026**

![Kimi Practical Blue Book Cover](./images/kimi_cover.jpg)


Author: [Hunk Wu](https://pmer.cn) (X: [@ai_pmer](https://x.com/ai_pmer))

[中文 PDF 版](./kimi_blue_book_zh.pdf) | [Online Hub](https://book.pmer.cn/en/kimi/)

## Table of Contents

### Part 1: K3.1 Foundation & Multi-Mode Cockpit
- Ch.01 The 2.8T Open-Weight Generation: Kimi K3.1 Pro & Kimi Code CLI
- Ch.02 Protocol-First Connectivity: `config.toml`, `kimi acp` & Multi-Provider Failover

### Part 2: Swarm Engineering & Video Debugging
- Ch.03 Tiered Subagents (`explore / plan / coder`) & Parallel Multi-Agent Refactors
- Ch.04 MoonViT-V2 Visual Engineering: Video-to-Fix & Figma MCP Fidelity

### Part 3: Regulated Vertical Workflows (Finance · Legal · Medical)
- Ch.05 Financial Research & Modeling: 1M-Context Audits & Formula Spreadsheets
- Ch.06 Legal Compliance & Biomedical Evidence: Zero-Hallucination Citation Gates

### Part 4 · Kimi Slides and 3D Make on the web
- [Ch.07 Kimi Slides · Turn 12 responses into a four-slide review](#ch07)
- [Ch.08 3D Make on the web · Build a folding desk lamp](#ch08)

### Part 5: Open-Weight Self-Hosting & Hybrid Series Finale
- Ch.09 Enterprise Self-Hosting with vLLM / SGLang & Vertical Agent SaaS
- Ch.10 2026 Frontier Finale: Four-Agent Hybrid Strategy & Official Tracking
- [Ch.11 Kimi API in practice · Which line in a long brief defines acceptance?](#ch11-kimi-api-in-practice-·-which-line-in-a-long-brief-defines-acceptance)

---

##  Companion Engineering Kit

*   **[Kimi K3.1 Starter Kit](https://github.com/aipmer/kimi-blue-book/tree/main/examples/kimi-k3-kit)**: Production `config.toml`, zero-hallucination `verify_citations.py` gate, and parametric `freecad_turbine_blade.py` CAD generator.

*   **[Multi-Agent Rules Generator](https://book.pmer.cn/en/generator)**: Export Kimi `AGENTS.md` + `config.toml`.

---

# Ch.01 The 2.8T Open-Weight Generation: Kimi K3.1 Pro & Kimi Code CLI

> **Engineering pain solved**: Treating Kimi as a consumer web chat tool misses its real engineering leverage—an open-weight ~2.8T MoE model priced at \$2/\$10 (\$0.20 cached) paired with a fast TypeScript **Kimi Code CLI** (`kimi` / `kimi web` / `kimi acp`).
>
> **What you ship**: A verified December 20, 2026 architecture and pricing ledger comparing `kimi-k3.1-pro`, `kimi-k3`, and `kimi-k2.5`, plus a working local `kimi` TUI and `kimi web` setup.
>
> **Bottom line**: Kimi pairs flagship open weights, 90%-discounted 1M-token caching, cross-IDE ACP, and native Slides/3D pipelines inside one cost-efficient stack.

---

## 1.1 Three Architectural Pillars of Kimi K3.1 Pro

1. **Sparse MoE capacity (~2.8T total / ~104B active)**: Holds deep coding, financial, legal, and 3D CAD priors while activating only ~104B parameters per pass.
2. **1,048,576 (1M) native context via Gated DSA**: Gated DeepSeek Sparse Attention keeps KV-cache overhead and attention decay under control when ingesting multi-year filings or medium-sized codebases whole.
3. **MoonViT-V2 native-resolution vision encoder**: Encodes high-density UI screenshots and video recordings directly into multimodal space without destructive downscaling.

---

## 1.2 Generation & Pricing Ledger (Verified December 20, 2026)

| Model / Tier | Architecture & Weights | Input (/1M) | Cached Read (/1M) | Output (/1M) | Best Engineering Fit |
| :--- | :--- | ---: | ---: | ---: | :--- |
| **`kimi-k3.1-pro`** | ~2.8T MoE (104B active), 1M context, **Open Weights** | **\$2.00** | **\$0.20** (90% off) | **\$10.00** | Default for coding, `/swarm`, finance/legal audits, and 3D spatial coding |
| `kimi-k3.1-pro-highspeed` | Low-latency tier | \$4.00 | \$0.20 | \$20.00 | Latency-critical interactive coding and live demos |
| `kimi-k3` (predecessor) | 1M context, Open Weights | \$3.00 | \$0.30 | \$15.00 | Legacy benchmark comparisons and narrow exact-recall pipelines |
| `kimi-k2.5` | Lighter open weights | Lower GPU floor | Supported | Self-hosted | Department-scale offline clusters and domain LoRA fine-tuning |

---

## 1.3 Install Kimi Code CLI and choose a model

[Kimi Code Plan](https://www.kimi.com/code/docs/en/) is retiring `k3` and `k3-256k`. Check `/model` for `k3.1-pro`. Thinking is required and the 1M context limit depends on your plan. The [international API](https://platform.kimi.ai/) uses `kimi-k3.1-pro` and bills in USD. Check [K2 API usage](https://platform.moonshot.ai/docs/pricing/chat) separately ahead of the planned end-of-December retirement.

[Kimi Code CLI 2.10.1](https://www.kimi.com/code/docs/en/kimi-code-cli/changelog.html) applies MCP server changes automatically. Sending `/compact` during a reply schedules compaction after the current turn. Sign in when prompted and start in Plan mode from a test repository.

```bash
npm install -g @moonshot-ai/kimi-code@2.10.1
kimi --version
kimi --plan
```

---

## 3-Step Quickstart

1. **Verify CLI & caching**: Run `kimi --version` and execute one read-only architecture summary in a test repo.
2. **Try `kimi web`**: Launch `kimi web` to inspect side-by-side diffs and tool timelines in your browser.
3. Merge the [permission settings](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/config-files.html) into the current file, keeping the login and model aliases intact.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| `kimi` throws Python traceback or lacks `acp` subcommand | Legacy Python `kimi-cli` precedes TypeScript CLI in `PATH` | Run `which -a kimi`, uninstall the legacy pip binary, and keep the npm/official TS binary |
| Multi-turn bill misses the \$0.20 cached read tier | Dynamic timestamps or random IDs injected at the top of system prompts bust prefix cache | Keep static `AGENTS.md` and reference docs at the prompt prefix; append dynamic queries at the end |
| `kimi web` unreachable from another device | Binds to `127.0.0.1` by default for safety | Never expose `0.0.0.0` directly; tunnel securely via `ssh -L 4310:127.0.0.1:4310` |

---

---

# Ch.02 Protocol-First Connectivity: `config.toml`, `kimi acp` & Multi-Provider Failover

> **Engineering pain solved**: Teams split across Zed, JetBrains, and terminal CLIs waste days maintaining incompatible editor plugins—and stall completely whenever a single model provider hits a late-night rate limit.
>
> **What you ship**: A clean `~/.kimi-code/config.toml` paired with root `AGENTS.md`, one-line **`kimi acp`** integration for Zed/JetBrains, and instant multi-provider failover using **Codex Switch** or OpenAI-compatible endpoints.
>
> **Bottom line**: Lock project rules in `AGENTS.md`, connect any IDE over open `ACP`, and keep a warm backup provider ready so quotas never block a release.

---

## 2.1 `~/.kimi-code/config.toml` & Shared `AGENTS.md`

Keep project instructions in `AGENTS.md`. Merge these top-level fields into `~/.kimi-code/config.toml` before any table headers. Preserve the provider and model aliases created when signing in.

```toml
default_permission_mode = "manual"
default_plan_mode = true
```

The [configuration reference](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/config-files.html) limits `default_plan_mode` to new interactive sessions. Use `kimi --plan` for one session. [Non-interactive calls](https://www.kimi.com/code/docs/en/kimi-code-cli/reference/kimi-command.html) with `kimi -p` ignore this default. For reviews that prohibit commands, add a Bash denial in `[[permission.rules]]` and check the other tool permissions.

---

## 2.2 `kimi acp`: Driving Zed & JetBrains Over JSON-RPC

**Agent Client Protocol (ACP)** acts like LSP for coding agents: your editor owns code navigation, inline diffs, and approvals while `kimi acp` runs planning, editing, and shell tools over stdio JSON-RPC.

```mermaid
flowchart LR
    Zed["Zed Editor"] -->|"stdio JSON-RPC (ACP)"| KACP["kimi acp"]
    JB["JetBrains AI Chat"] -->|"stdio JSON-RPC (ACP)"| KACP
    KACP --> Model["Kimi K3.1 Pro (1M Context)"]
    KACP --> MCP["MCP Servers (Figma / GitHub / DB)"]
```

Register Kimi Code in **Zed** (`settings.json`):

```json
{
  "agent_servers": {
    "Kimi Code": {
      "command": "kimi",
      "args": ["acp"],
      "env": {
        "KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY": "4"
      }
    }
  }
}
```

In **JetBrains IDEs**, add a Custom ACP Agent pointing to `kimi` with argument `acp`.

---

## 2.3 Zero-Downtime Failover: Codex Switch & Multi-Cloud Endpoints

1. **1-second terminal failover**: Pair with **[Codex Switch](https://github.com/aipmer/codex-switch)** to switch across OpenAI, DeepSeek, and Kimi Code mid-session while preserving conversation continuity.
2. **Multi-host K3.1 Pro endpoints**: Beyond `api.moonshot.ai`, K3.1 Pro is hosted on OpenRouter and DeepInfra—swapping `base_url` and `api_key_env` in `config.toml` changes providers with zero application code changes.

---

## 3-Step Quickstart

1. **Generate configs**: Open the [Multi-Agent Rules Generator](/en/generator), select **Kimi Code**, and export `AGENTS.md` + `config.toml`.
2. **Connect one IDE over ACP**: Wire `kimi acp` into Zed or JetBrains and run a read-only route audit.
3. **Test failover**: Configure a secondary OpenAI-compatible provider key and verify switching takes under 5 seconds.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| `kimi acp` exits immediately inside Zed/JetBrains | GUI app did not inherit `.zshrc` `PATH` or `MOONSHOT_API_KEY` | Set the absolute path from `which kimi` in editor ACP settings and pass env vars explicitly |
| Figma MCP hangs on startup | `FIGMA_API_KEY` missing or first `npx` fetch blocked by proxy | Pre-warm with `npx -y figma-developer-mcp --help` in terminal, then re-test via `/mcp-config` |
| Cross-provider session resume fails schema validation | Reasoning-field formatting differs slightly across providers | Use [Codex Switch](https://github.com/aipmer/codex-switch) normalization or run `/compact` to carry a clean summary |

---

---

# Ch.03 Tiered Subagents (`explore / plan / coder`) & Parallel Multi-Agent Refactors

> **Engineering pain solved**: Refactoring 40 files in a single chat fills context with stale stack traces and breaks earlier edits—while uncapped parallel agents immediately trigger `429` rate limits.
>
> **What you ship**: A disciplined `explore → plan → coder` workflow, rate-controlled `/swarm` execution (`KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY`), and a three-strike loop breaker.
>
> **Bottom line**: Isolate noisy exploration from code editing, freeze shared types before fanning out, and let 90%-discounted prefix caching multiply swarm ROI.

---

## 3.1 Separating `explore`, `plan`, and `coder`

| Subagent | Permission Scope | Primary Deliverable | Why Context Isolation Matters |
| :--- | :--- | :--- | :--- |
| **`explore`** | Read-only | Symbol map, dependency graph, blast radius | Absorbs raw search noise; returns a concise 1-page map |
| **`plan`** | Zero writes | Phased rollout plan, disjoint directory slices, test commands | Surfaces architectural conflicts before touching source files |
| **`coder`** | Scoped writes + shell tests | Atomic diff + passing test output | Executes cleanly against frozen specs without stale chatter |

```mermaid
flowchart LR
    Req["Large Refactor Goal"] --> Exp["explore (Read-only repo scan)"]
    Exp -->|"Compact dependency map"| Plan["plan (Disjoint slices + assertions)"]
    Plan -->|"Human sign-off"| Swarm["/swarm (MAX_CONCURRENCY=4)"]
    Swarm --> C1["coder-1: Module A"]
    Swarm --> C2["coder-2: Module B"]
    Swarm --> C3["coder-3: Tests & Types"]
    C1 --> Merge["Full Build & Regression Gate"]
    C2 --> Merge
    C3 --> Merge
```

---

## 3.2 Throttled `/swarm` Execution & Cached-Prefix Economics

The [environment variable reference](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/env-vars.html) limits this cap to the initial ramp. It does not enforce requests or tokens per minute. On a 429, reduce the batch size and wait for the rate limit to reset.

```bash
KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY=4 kimi
```

```markdown
/swarm Execute the approved design-token migration plan across disjoint slices:
- Shared contract `src/shared/tokens.ts` is frozen (read-only for all coders).
- Slice 1 (`src/features/auth/**`): Replace legacy hex values and add Vitest coverage.
- Slice 2 (`src/features/billing/**`): Migrate to typed SDK client and pass mock integration tests.
- Slice 3 (`src/features/dashboard/**`): Align chart tokens with zero TypeScript errors.
- Halt after 3 consecutive identical test failures and report root cause; never weaken assertions.
```

---

## 3.3 Three-Strike Loop Protection

Write these review rules in `AGENTS.md`. For a hard retry limit, also enforce the cap in CI.
1. State root-cause hypothesis before every retry;
2. Stop after three attempts at the same failure.
3. Forbid `@ts-ignore`, `.skip()`, or `|| true` workarounds to fake green CI.

---

## 3-Step Quickstart

1. **Practice the 3-step handoff**: Run `explore → plan → coder` sequentially on one medium PR.
2. **Launch a 2-slice swarm**: Run `KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY=2 kimi` on two non-overlapping directories and inspect `git diff --stat`.
3. **Run unified verification**: Finish with `npm run typecheck && npm test && npm run build`.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| Swarm workers flood `429 Too Many Requests` | Uncapped concurrency exceeds account RPM/TPM | Set `KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY=2` or `3` and batch slices |
| Worker deletes failing unit tests to pass | Test diff not audited and weakening assertions not explicitly forbidden | Audit `git diff -- '*.test.*' '*.spec.*'` and reject skipped assertions |
| Slices pass locally but fail combined build | Shared exports changed mid-swarm without freezing contracts | Freeze shared types on base branch first, then run repo-wide `tsc --noEmit` |

---

---

# Ch.04 MoonViT-V2 Visual Engineering: Video-to-Fix & Figma MCP Fidelity

> **Engineering pain solved**: Transient flicker and layout-shift bugs take paragraphs to explain in tickets, while slicing complex Figma mocks by eyeballing screenshots misses spacing tokens and accessibility labels.
>
> **What you ship**: A compact **Video-to-Fix** workflow leveraging **MoonViT-V2** native resolution, a structured **Figma MCP → CSS token** prompt pattern, and a runnable Playwright responsive + a11y gate.
>
> **Bottom line**: Native-resolution video input captures timing bugs static screenshots miss, and Figma MCP gives exact design tokens without guesswork.

---

## 4.1 Video-to-Fix Debugging with MoonViT-V2

Downscale high-bitrate Retina captures before handing them to Kimi Code so uploads stay fast while keeping UI text razor-sharp:

```bash
ffmpeg -i raw-repro.mov -vf "scale='min(1280,iw)':-2,fps=4" \
  -c:v libx264 -crf 24 -an bug-repro.mp4
```

Then pair the clip with the owning components:

```markdown
Inspect `./bug-repro.mp4` between 00:04 and 00:09 where the filter drawer jumps:
1. Log frame-by-frame layout shifts and scrollbar changes;
2. Cross-check `src/components/FilterDrawer.tsx` and `src/styles/drawer.css` for scroll-lock or portal timing bugs;
3. Apply the minimal CSS/JS fix and add a Playwright regression test.
```

---

## 4.2 Figma MCP + Design Tokens for Responsive Fidelity

Combine structured Figma node data (exact spacing, typography scale, Auto Layout) with rendered browser previews:

```markdown
Read Figma node `https://www.figma.com/design/FILE_KEY/App?node-id=123-456` via Figma MCP:
1. Map all colors, spacing, and typography to existing variables in `src/styles/tokens.css` (zero stray hex literals);
2. Use semantic HTML (`<nav>`, `<main>`, `<button>`) with `aria-label` and `:focus-visible` rings;
3. Guarantee zero horizontal overflow and `>= 12px` text across 390px, 768px, and 1440px.
```

---

## 4.3 Automated Responsive & Accessibility Gate (`scripts/check_ui_a11y.mjs`)

```javascript
import { chromium } from "playwright";

const URL = process.argv[2] || "http://127.0.0.1:4173/";
const VIEWPORTS = [{ name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 }];

const browser = await chromium.launch();
const page = await browser.newPage();
let failed = false;

for (const vp of VIEWPORTS) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.goto(URL, { waitUntil: "load" });
  const res = await page.evaluate(() => {
    const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const missingAlt = [...document.querySelectorAll("img")]
      .filter((img) => img.offsetParent !== null && !img.getAttribute("alt")).length;
    const unlabeledButtons = [...document.querySelectorAll("button")]
      .filter((b) => b.offsetParent !== null && !b.textContent?.trim() && !b.getAttribute("aria-label")).length;
    return { overflow, missingAlt, unlabeledButtons };
  });
  console.log(vp.name, res);
  if (res.overflow > 0 || res.missingAlt > 0 || res.unlabeledButtons > 0) failed = true;
}

await browser.close();
process.exit(failed ? 1 : 0);
```

---

## 3-Step Quickstart

1. **Test Video-to-Fix**: Compress one 15-second UI bug recording with `ffmpeg` and pass it to Kimi Code alongside the component file.
2. **Convert one Figma component**: Extract via Figma MCP into your existing CSS tokens rather than raw hex values.
3. **Wire `check_ui_a11y.mjs` into CI**: Block PRs that introduce mobile overflow, missing `alt`, or unlabeled icon buttons.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| 4K Retina `.mov` upload times out | Raw 60fps capture exceeds 50MB | Transcode to `1280px` wide, `4 fps`, `-an` with `ffmpeg` before uploading |
| Figma export looks crisp on desktop but breaks on 390px mobile | Fixed pixel widths copied literally from desktop frames | Replace rigid widths with `max-width`, `width: 100%`, and `minmax(0, 1fr)` grids |
| Icon buttons fail keyboard & screen-reader audits | Clickable `<div>` used instead of native `<button>` | Enforce `<button type="button" aria-label="...">` across interactive icons | ---

---

# Ch.05 Financial Research & Modeling: 1M-Context Audits & Formula Spreadsheets

> **Engineering pain solved**: Chunked RAG splits income-statement tables away from Footnote 14 goodwill impairments, while asking LLMs to do mental arithmetic silently corrupts gross margins and free cash flow.
>
> **What you ship**: A zero-arithmetic-hallucination financial pipeline combining **Kimi K3.1 Pro 1M cached context (\$0.20/1M)** for full-filing extraction with deterministic Python balance-sheet tie-outs and live-formula `.xlsx` models.
>
> **Bottom line**: Let K3.1 Pro read entire filings and surface footnote discrepancies; let deterministic Python execute every single sum, growth rate, and backtest.

---

## 5.1 Whole-Filing Context vs. Fragmented RAG

Three consecutive 10-K filings typically total **250K–600K tokens**—fitting comfortably inside K3.1 Pro's 1M window. Once loaded, every follow-up audit query hits the **\$0.20/1M cached read tier**, eliminating chunk-boundary blindness at a fraction of traditional multi-query RAG costs.

```mermaid
flowchart LR
    Filings["3-Year 10-K Filings Whole (350K Tokens)"] --> Cache["K3.1 Pro 1M Cached Prefix ($0.20/1M)"]
    Cache --> Extract["Step 1: Extract raw line items + unit + verbatim footnote quote"]
    Extract --> Verify["Step 2: verify_citations.py verbatim check"]
    Verify --> Py["Step 3: Python tie-out, ratios & anomaly alerts"]
    Py --> Out["Live-formula .xlsx + attribution memo"]
```

---

## 5.2 Deterministic Financial Tie-Out & Anomaly Scanner (`scripts/financial_audit.py`)

```python
#!/usr/bin/env python3
import json
from dataclasses import dataclass

@dataclass
class PeriodMetrics:
    period: str
    revenue: float
    cogs: float
    operating_cash_flow: float
    capex: float
    total_assets: float
    total_liabilities: float
    total_equity: float
    receivables: float

def analyze_periods(periods: list[PeriodMetrics]) -> dict:
    report, alerts = [], []
    for i, cur in enumerate(periods):
        gross_margin = (cur.revenue - cur.cogs) / cur.revenue if cur.revenue else 0.0
        fcf = cur.operating_cash_flow - cur.capex
        bs_gap = abs(cur.total_assets - (cur.total_liabilities + cur.total_equity))
        dso_ratio = cur.receivables / cur.revenue if cur.revenue else 0.0

        row = {
            "period": cur.period,
            "gross_margin_pct": round(gross_margin * 100, 2),
            "free_cash_flow": round(fcf, 2),
            "balance_sheet_gap": round(bs_gap, 4),
            "receivables_to_revenue_pct": round(dso_ratio * 100, 2),
        }
        if bs_gap > 1.0:
            alerts.append(f"[{cur.period}] Balance sheet does not tie: gap={bs_gap:.2f}")
        if i > 0:
            prev = periods[i - 1]
            rev_g = (cur.revenue - prev.revenue) / prev.revenue if prev.revenue else 0.0
            rec_g = (cur.receivables - prev.receivables) / prev.receivables if prev.receivables else 0.0
            row["revenue_yoy_pct"] = round(rev_g * 100, 2)
            row["receivables_yoy_pct"] = round(rec_g * 100, 2)
            if rec_g - rev_g > 0.15:
                alerts.append(
                    f"[{cur.period}] Receivables growth ({rec_g:.1%}) outpaced revenue growth ({rev_g:.1%}) by >15pp."
                )
        report.append(row)
    return {"metrics": report, "alerts": alerts}

if __name__ == "__main__":
    sample = [PeriodMetrics("FY2024", 1200.0, 540.0, 260.0, 75.0, 2100.0, 950.0, 1150.0, 180.0),
        PeriodMetrics("FY2025", 1380.0, 648.6, 215.0, 90.0, 2420.0, 1140.0, 1280.0, 255.0),]
    print(json.dumps(analyze_periods(sample), indent=2))
```

When Python flags an alert (such as receivables outgrowing revenue by 26.7 percentage points), query the already-cached K3.1 Pro session to pull exact MD&A credit-policy footnotes for pennies.

---

## 5.3 Live-Formula Excel Deliverables

Enforce two rules when generating spreadsheets with `openpyxl`:
1. Keep raw extracted inputs separate from formula cells—every subtotal, YoY growth rate, and DCF output must be a real Excel formula (`=SUM(...)`, `=(C10-B10)/B10`), never a hardcoded float;
2. Recalculate headlessly before delivery to confirm zero `#REF!`, `#DIV/0!`, or `#VALUE!` errors.

---

## 3-Step Quickstart

1. **Run `financial_audit.py`**: Confirm it flags the receivables-vs-revenue divergence automatically.
2. **Extract one real public 10-K**: Load the full text into `kimi-k3.1-pro` with caching enabled, extract raw JSON line items + verbatim quotes, and verify quotes via [verify_citations.py](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/verify_citations.py).
3. **Export live `.xlsx`**: Generate a formula-driven 3-year comparison workbook and verify zero formula errors.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| YoY numbers off by 1,000× | One filing reports `in thousands`, the next `in millions` | Require explicit `unit_multiplier` and `currency` in extraction JSON and normalize in Python |
| Non-GAAP adjustments mixed into GAAP operating profit | Prompt omitted GAAP vs. Non-GAAP separation | Extract `gaap_operating_income` and `non_gaap_adjustments[]` separately and verify reconciliation sums |
| PDF financial columns scrambled into one line | Plain-text PDF dump stripped table structure | Parse filings with table-preserving Markdown extractors or visually verify key tables with MoonViT-V2 | ---

---

# Ch.06 Legal Compliance & Biomedical Evidence: Zero-Hallucination Citation Gates

> **Engineering pain solved**: In 120-page M&A agreements or multi-trial clinical reviews, clause exceptions hide across separate appendices—and a single fabricated citation destroys legal or medical credibility.
>
> **What you ship**: A hybrid **K3 / K3.1 Pro** long-document audit pattern backed by the runnable zero-dependency script `verify_citations.py`, blocking any output whose quotes do not appear verbatim in source filings.
>
> **Bottom line**: In regulated law and biomedicine, unverified AI claims are worth zero; use K3.1 Pro to surface cross-document conflicts and deterministic code to enforce verbatim source grounding.

---

## 6.1 Cross-Contract Legal & Tax Diligence

High-impact legal risk rarely sits inside a single paragraph—it arises when Schedule B quietly carves an overseas subsidiary out of Section 8.2's liability cap. Loading the full transaction bundle (MSA + DPA + side letters) into K3.1 Pro's 1M context lets you pair:
- Exact-recall scanning of defined terms and statutory boilerplate;
- Cross-clause conflict reasoning with `kimi-k3.1-pro` (\$2/\$10, \$0.20 cached), requiring every finding to include a verbatim `quote` of at least 12 characters.

---

## 6.2 Biomedical & Clinical Evidence Chains

For drug-development literature reviews, pharmacovigilance, and trial protocol comparisons (where K3.1 Pro excels on benchmarks like *BioMysteryBench*):
1. Extract structured fields per paper: sample size (`n`), dosing regimen, primary endpoint, adverse events, and exact page/paragraph quote;
2. Cross-reference eligibility criteria and conflicting secondary endpoints inside one cached 1M session;
3. Route the verified evidence matrix and unresolved conflicts to clinical specialists for sign-off—never auto-issue medical conclusions.

---

## 6.3 Deterministic Verbatim Gate: `verify_citations.py`

Insert [examples/kimi-k3-kit/scripts/verify_citations.py](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/verify_citations.py) between model output and report rendering. Every `{claim, quote}` entry is whitespace-normalized and checked verbatim against the source filing; any hallucinated or paraphrased quote fails with exit code `2`:

```bash
# 1. Run built-in pass/fail self-test
python3 examples/kimi-k3-kit/scripts/verify_citations.py --self-test

# 2. Enforce verbatim grounding on a real contract audit
python3 examples/kimi-k3-kit/scripts/verify_citations.py \
  --source filings/acquisition_msa.txt \
  --report outputs/kimi_risk_findings.json
```

When exit code `2` triggers, feed only the failed items back to the cached K3.1 Pro session to locate the exact verbatim span—or delete the unsupported claim if none exists.

---

## 3-Step Quickstart

1. **Run the self-test**: Execute `python3 examples/kimi-k3-kit/scripts/verify_citations.py --self-test` and verify valid quotes pass while fabricated quotes fail.
2. **Audit one public Terms of Service**: Ask `kimi-k3.1-pro` for `[{"claim", "quote"}]` covering termination, liability caps, and data ownership, then run `verify_citations.py` to confirm 100% verbatim match.
3. **Add human-review tiers**: Tag findings `High (sign-off required)`, `Medium (spot-check)`, and `Unverified (quarantined)`.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| Valid finding rejected by `verify_citations.py` | Model spliced non-contiguous phrases with `...` or curved quotes | Forbid ellipses inside `quote` in your prompt and normalize punctuation before matching |
| Scanned contract PDFs produce garbled clauses | Low-grade OCR dropped columns or stamped regions | Re-run with layout-aware OCR or verify signature/table pages visually via MoonViT-V2 |
| Law firm or hospital forbids public cloud APIs | Strict NDA, data residency, or HIPAA rules | Deploy K3.1 Pro / K2.5 open weights on-prem inside the client's air-gapped VPC (Ch.09) | ---

---

# Ch.07 Kimi Slides · Turn 12 responses into a four-slide review

Your team can afford one prototype. Design wants a smaller desk lamp base. Engineering wants a looser hinge. At the end of a ten-minute review, the team needs to decide **which change to test first**.

Use the fictional survey below to make four slides. Start with slide 2, where a small counting error can change the story. Leave room on slide 3 for the comparison you will make in [Chapter 8](/en/kimi/ch08_3d_make_blender_freecad).

## 7.1 Check the numbers on slide 2

Each row represents one tester. A 1 records a complaint about the bulky base, stiff hinge or glare. A 0 means the tester did not mention it. Multiple selections were allowed. P12 selected none and still counts toward the sample.

```csv
id,base,hinge,glare
P01,1,1,0
P02,1,0,1
P03,1,1,0
P04,1,0,0
P05,1,1,0
P06,1,0,1
P07,1,0,0
P08,1,0,0
P09,0,1,0
P10,0,1,0
P11,0,0,1
P12,0,0,0
```

**Twelve people made 16 selections.** Eight flagged the base, five the hinge and three glare. Use a horizontal bar chart with a count axis starting at zero. A pie chart showing 8 of 16 selections could easily be misread as half the people.

Clear P08’s base response. The headline should change from 8 to 7, total selections from 16 to 15, and the sample should stay at 12. Restore the original data before proceeding.

[Try the chart and download the CSV](https://book.pmer.cn/en/kimi/ch07_kimi_slides_decks#chart)


## 7.2 Build a four-slide review from an outline

Open [Kimi Slides](https://www.kimi.com/slides) or select PPT below the prompt box on the homepage. Paste the CSV with the prompt below. If you have a company PPTX, upload it and specify which master and footer to reuse. Otherwise try a flexible layout for this chart-heavy review or a classic template for a text-heavy weekly report.

```text
Prepare a ten-minute review for product, design and hardware leads.
Use only the supplied fictional survey. Return a four-slide outline first.
Give one headline, evidence and a visual per slide. Wait for approval.
Each row is one tester. The fields mean bulky base, stiff hinge and glare.
Count unique testers and sum each flag. Include rows with no selections.
Slide 1 recommends a test. Slide 2 charts counts as horizontal bars.
Slide 3 compares a smaller base with a looser hinge. Leave space for a prototype.
Slide 4 lists evidence needed at the next review. Costs and dates are unknown.
```

Check whether the outline treats frequency alone as proof of priority. The survey does not measure severity, cost or safety. Compare the draft to these suggested slides.

| Slide | Suggested headline | Visual or speaker cue |
| --- | --- | --- |
| 1 | Test a smaller base first | Ask for a decision on test order. Reconsider if the stiff hinge prevents normal use. |
| 2 | 8 of 12 testers found the base bulky | Label the bars 8, 5 and 3. Note that 12 fictional testers could select multiple items. |
| 3 | Test stability for the base and drift for the hinge | Leave space for two top views on the left. On the right, flag the risk of the lamp head drooping. |
| 4 | Compare two prototypes before switching | Design supplies dimensions, engineering checks stability, and product asks testers about desk space. |

Once satisfied, ask “Create four 16:9 slides using the template. Keep one headline per slide, make the bar chart editable and leave the image space on slide 3. Present untested benefits as questions.” If the only template is a screenshot, try reconstructing one slide and editing its title and data first.

## 7.3 Revise one slide and check the exported PPTX

Save a first draft. Edit individual elements directly in the online editor. For coordinated changes to a title, chart and footnote, annotate the slide or continue the chat. Try this correction.

```text
Revise only slide 2. Change P08's base flag from 1 to 0. Keep the tester.
Use the headline “7 of 12 testers found the base bulky”.
Update the bars to 7, 5 and 3. Keep the axis at 0–12 and label counts.
Preserve the sample size and multiple-response note. List the changes.
Keep wording, layout and footers on slides 1, 3 and 4 unchanged.
```

1. **Check consistency.** Compare thumbnails with the original. The first bar should span 7/12 of the axis. If the headline and bar disagree, inspect the chart data.
2. **Test editability.** Open a copy of the exported PPTX in PowerPoint. Select the chart, try Edit Data and change 7 back to 8. The bar should grow. Restore the title separately. If only a picture is selectable, rebuild the chart from the counts. Editable titles alone tell you little about chart data.
3. **Rehearse on the target machine.** Check line breaks, notes and legends in slideshow mode. Continue with the original 8, 5 and 3 in Chapter 8. Keep a PDF for offline viewing.

## 7.4 Reuse the check for weekly reports

Save the CSV as `lamp.csv` and the script as `build_deck_brief.py`. Run `python3 build_deck_brief.py` in their directory. Paste the resulting `deck_brief.md` into Kimi. Keep the template and replace the data each week.

```python
import csv
from pathlib import Path

def build_deck_brief(source, output):
    labels = {"base": "Bulky base", "hinge": "Stiff hinge", "glare": "Glare"}
    with Path(source).open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    ids = [(row.get("id") or "").strip() for row in rows]
    if not ids or "" in ids or len(set(ids)) != len(ids):
        raise ValueError("Each tester needs a unique, nonempty ID")
    if any(r.get(k) not in ("0", "1") for r in rows for k in labels):
        raise ValueError("All three flags must be 0 or 1")
    counts = {k: sum(int(r[k]) for r in rows) for k in labels}
    lines = [f"Practice survey · {len(ids)} testers, {sum(counts.values())} selections",
             f"Horizontal bars, count axis from 0 to {len(ids)}."]
    for key in sorted(counts, key=counts.get, reverse=True):
        lines.append(f"- {labels[key]} · {counts[key]} testers")
    Path(output).write_text("\n".join(lines) + "\n", encoding="utf-8")

build_deck_brief("lamp.csv", "deck_brief.md")
```

**Try a failure case.** Rename P12 to P11. The script should reject the duplicate. Restore P12, set P08's `base` to 0 and rerun. Compare the counts to the revision in section 7.3. The script processes the file locally.

Further reading · [Kimi Slides guide](https://www.kimi.com/en/help/ppt/ppt-overview) · [PMER practice exercise](https://pmer.cn/en/ai/tools/kimi/#ppt)

---

# Ch.08 3D Make on the web · Build a folding desk lamp

In [Chapter 7](/en/kimi/ch07_kimi_slides_decks), 8 of 12 testers found the base bulky. A reviewer asks how much desk space a 14 cm base would save over an 18 cm one. Build **one web scene with two options**. Compare footprints from above, then rotate the view to inspect the folding motion.

## 8.1 Choose the web option and describe the motion

Open [Kimi 3D Make](https://www.kimi.com/make3d) directly or from the sidebar or prompt area on the Kimi website. Pick a creation type based on the next step.

| Option | Use it for | What to check |
| --- | --- | --- |
| 3D web | Switching bases, rotating the view and folding the arm | Controls work on desktop and mobile |
| 3D modeling | Refining the shade or hinge | Specify a format and check dimensions in the target software |
| 3D printing | Preparing a prototype file | Check units, wall thickness, connections and device compatibility in a slicer |

Choose 3D web. If you have a sketch, mark the base center, hinge and lamp head, then attach it with the plus button. Otherwise start with the prompt below. Creation and revisions consume credits. Get the comparison working before refining materials.

```text
Build an interactive folding lamp for a hardware review. Use a light gray desk
with a 2 cm grid. Add a navy support, an orange hinge 15 cm above the desk,
a 14 cm arm and a warm white shade. Use circular bases A (18 cm diameter)
and B (14 cm). Start with A and an arm angle of 45 degrees from vertical.
Switching changes only the diameter and area readout. Keep the base centered.
Preserve the grid, camera and arm angle. Drag to orbit, scroll or pinch to zoom.
Add a 15–105 degree slider rotating the arm about the hinge, an orthographic
top view and a reset to A, 45 degrees and the initial view. Put controls below
the scene on phones.
```

## 8.2 Try the reference model

The Blue Book team built this example so you can check your own Kimi result. Select Top view and switch between A and B. Reset and drag the slider. **Save PNG** captures the current view for the deck.


Reading the PDF? Open the [interactive model](https://book.pmer.cn/en/kimi/ch08_3d_make_blender_freecad#lamp) or draw two concentric circles on graph paper. Each square represents 2 cm. A spans nine squares and B spans seven. Each edge moves inward by one square.

| Action | Expected result | If it fails |
| --- | --- | --- |
| Switch A to B from above | Diameter drops from nine squares to seven. Grid spacing stays fixed. | Check auto-fit and radius versus diameter. |
| Set 75° and switch bases | The slider stays at 75° and the hinge stays put. | Check whether switching rebuilds the entire scene. |
| Sweep from 15° to 105° in side view | The head traces an arc around the fixed hinge. | Check for a pivot at the arm midpoint. |
| Zoom on a phone, move the slider and reset | Moving the slider leaves the camera still. Reset restores A at 45°. | Check for shared touch handlers on the canvas and slider. |

## 8.3 Fix one fault and return to the deck

If the bases look identical in the screenshots, count the grid squares. If both span nine squares, inspect the size parameter. If they span nine and seven but look equally wide, check the camera and image cropping. Ask for a targeted correction.

```text
Fix only the jump when switching bases. Keep the arm angle, palette and controls.
Use a single orthographic camera, a fixed viewport and a fixed grid.
Update the base without recentering or fitting the view to the model.
From above, A must span nine squares and B seven. Keep the same center
and pixel width per square in both states.
```

Measure only the circular footprint. The radii are 9 cm and 7 cm. Check the displayed values independently in Python.

```python
from math import pi
a, b = (pi * (d / 2) ** 2 for d in (18, 14))
print(f"A {a:.1f} cm² | B {b:.1f} cm²")
print(f"{a-b:.1f} cm² | {(1-b/a):.1%}")
```

Expect 254.5 and 153.9 cm². The difference is about 100.5 cm², a **39.5% reduction**. Compute the difference before rounding. Subtracting the displayed values gives 100.6 instead.

1. Reset and select Top view. Save A and B at equal widths. Keep the same margins around the images.
2. Attach both images to the Chapter 7 deck. Ask “Replace only the left image area on slide 3. Label A as 18 cm in diameter and B as 14 cm. Keep the hinge risk on the right and leave all other slides intact.”
3. Caption the pair “Base B occupies about 39.5% less area. Stability still needs a physical test.” The percentage refers to the base alone. It says nothing about the fraction of the whole desk saved or how easily the lamp tips. Keep the images for an offline demo.

## 8.4 Check the pivot and offline models

If you have Three.js source code, locate the hinge node. Only the arm and head should rotate with it. With Y up and an initially vertical arm, the pivot sits at (0, 15, 0) and the head starts at (0, 14, 0) relative to it. Rotation about Z must keep the head 14 cm from the hinge. Run this check independently in Node.js.

```js
for (const degrees of [15, 45, 75, 105]) {
  const theta = degrees * Math.PI / 180
  const x = 14 * Math.sin(theta)
  const y = 15 + 14 * Math.cos(theta)
  console.log(degrees, x.toFixed(2), y.toFixed(2), Math.hypot(x, y - 15).toFixed(2))
}
```

### Render previews in Blender

This separate terrain exercise checks your local rendering setup. Save it as `blender_scene_check.py` and run `blender --background --python blender_scene_check.py` in an empty directory. Once you have `preview_render.png`, substitute your own scene. Keep camera and resolution fixed across variants.

```python
# Run: blender --background --python blender_scene_check.py
from pathlib import Path
import bpy
import math

bpy.ops.wm.read_factory_settings(use_empty=True)

bpy.ops.mesh.primitive_grid_add(x_subdivisions=48, y_subdivisions=48, size=12.0, location=(0, 0, 0))
terrain = bpy.context.active_object
terrain.name = "CanyonTerrain"
for v in terrain.data.vertices:
    x, y = v.co.x, v.co.y
    v.co.z = max(-0.4, abs(x) * 0.45 + 0.25 * math.sin(x * 1.1) * math.cos(y * 0.9) - 1.2)

bpy.ops.mesh.primitive_plane_add(size=12.0, location=(0, 0, -0.25))
bpy.context.active_object.name = "StreamSurface"

bpy.ops.object.light_add(type="SUN", location=(6, -6, 10))
sun = bpy.context.active_object
sun.data.energy = 3.5
sun.rotation_euler = (math.radians(48), math.radians(15), math.radians(32))

bpy.ops.object.camera_add(location=(0, -9.5, 4.2), rotation=(math.radians(68), 0, 0))
bpy.context.scene.camera = bpy.context.active_object

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.render.resolution_x = 960
scene.render.resolution_y = 540
scene.render.filepath = str(Path.cwd() / "preview_render.png")
bpy.ops.render.render(write_still=True)
```

### Check parameters in FreeCAD

For a second exercise, use the [companion rotor script](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/freecad_turbine_blade.py) from the root of the example repository. Run the parameter check with standard Python. Twelve blades should be 30° apart. Changing the count to 16 should give 22.5°.

```bash
python3 examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --dry-run --blades 12 --hub-radius 28 --outer-radius 85 --pitch-deg 28

# Both exports require FreeCAD
freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.step

freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.stl
```

The `--dry-run` option only computes parameters. Export STEP or STL in an environment with the FreeCAD Python modules. Check solid closure, thickness and assembly clearance separately before slicing.

Further reading · [Official 3D Make guide](https://www.kimi.com/en/help/3d-make/3d-make-overview) · [PMER web prototype exercise](https://pmer.cn/en/ai/tools/kimi/#make3d)

---

# Ch.09 Enterprise Self-Hosting with vLLM / SGLang & Vertical Agent SaaS

> **Engineering pain solved**: Regulated enterprise deals die on day one when legal or security blocks public-cloud LLM APIs, while thin chat wrappers struggle to command premium pricing.
>
> **What you ship**: Realistic **vLLM / SGLang** open-weight deployment sizing for K3.1 Pro and K2.5, zero-code-change internal endpoint wiring for Kimi Code CLI, and a high-ticket vertical deliverable architecture.
>
> **Bottom line**: Open weights let one OpenAI-compatible codebase serve both high-margin cloud SaaS and air-gapped enterprise deployments.

---

## 9.1 Sizing Open-Weight Clusters (vLLM / SGLang)

| Organization Tier | Open-Weight Model | Typical Infrastructure | Target Workload |
| :--- | :--- | :--- | :--- |
| **Large bank / enterprise platform** | **Kimi K3.1 Pro** (~2.8T MoE FP8) | Multi-node H200 / B200 + **vLLM / SGLang** (TP + EP + Prefix Caching) | Firm-wide research, 1M compliance audits, internal coding hub |
| **Mid-size law firm / hospital / R&D lab** | **Kimi K2.5** (or fine-tuned domain variant) | Single-node 8×H100 / H20 + **SGLang / vLLM** | Contract review, clinical extraction, private knowledge base |
| **Project-based strict isolation** | Dedicated customer VPC endpoint | On-demand isolated cloud GPU instances | M&A diligence sprints and peak annual audit windows |

> **License check**: Always review the current **Open-Weights License** on Hugging Face `moonshotai/` for scale-based attribution terms prior to commercial rollout.

Launch an internal OpenAI-compatible gateway with prefix caching and tool parsing enabled (adjust `--tensor-parallel-size` and parser flags to match your cluster and vLLM version):

```bash
vllm serve /models/moonshotai/Kimi-K3.1-Pro \
  --served-model-name kimi-k3.1-pro \
  --host 127.0.0.1 \
  --port 8000 \
  --tensor-parallel-size 8 \
  --enable-expert-parallel \
  --enable-prefix-caching \
  --enable-auto-tool-choice \
  --tool-call-parser kimi_k2 \
  --max-model-len 262144 \
  --api-key "${INTERNAL_VLLM_KEY}"
```

This [provider and model configuration](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/providers.html) matches the local service above. Check the served model name, context limit and endpoint before switching to a remote gateway.

```toml
default_model = "local-kimi"

[providers.local]
type = "openai"
base_url = "http://127.0.0.1:8000/v1"
api_key_env = "INTERNAL_VLLM_KEY"

[models.local-kimi]
provider = "local"
model = "kimi-k3.1-pro"
max_context_size = 262144
```

---

## 9.2 Packaging High-Ticket Vertical Workspaces

```mermaid
flowchart LR
    In["30 Client PDFs / Filings / Contracts"] --> Step1["K3.1 Pro 1M Structured Extraction"]
    Step1 --> Step2["verify_citations.py Verbatim Grounding"]
    Step2 --> Step3["Python Live-Formula .xlsx Tie-Out"]
    Step3 --> Step4["Editable .pptx Executive Deliverable"]
```

Charge **per diligence case or per seat (\$299–\$2,000/mo or annual on-prem license)** for verified end-to-end packages—backed by immutable audit logs of source quotes and human sign-offs—rather than selling commodity chat tokens.

---

## 3-Step Quickstart

1. **Decouple provider config**: Read `LLM_BASE_URL`, `LLM_API_KEY`, and `LLM_MODEL` from env so cloud and private gateways swap cleanly.
2. **Benchmark prefix caching**: Run 5 sequential queries on one 200K-token filing and compare TTFT with and without `--enable-prefix-caching`.
3. **Ship one end-to-end demo bundle**: Chain JSON extraction → `verify_citations.py` → `financial_audit.py` → `deck_brief.md` to pitch pilot B2B buyers with tangible deliverables.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| Immediate GPU OOM when enabling 1M context | KV cache allocation exceeds VRAM under high concurrency | Start with `--max-model-len 262144`, enable FP8 KV cache + `--gpu-memory-utilization 0.90`, and scale with telemetry |
| Air-gapped security scanner flags outbound HTTPS calls | Container tried to fetch tokenizer files from Hugging Face Hub at boot | Pre-stage full weights and tokenizer locally and run with `HF_HUB_OFFLINE=1` |
| Tool calls return raw text instead of structured `tool_calls` | Missing `--enable-auto-tool-choice` or mismatched `--tool-call-parser` | Verify parser compatibility against the K3.1 Pro model card and smoke-test one tool call via `curl` |

---

---

# Ch.10 2026 Frontier Finale: Four-Agent Hybrid Strategy & Official Tracking

> **Engineering pain solved**: After mastering all four ecosystems, teams wonder whether to bet exclusively on one vendor or mix tools—and how to mix without creating conflicting rules, merge collisions, and runaway bills.
>
> **What you ship**: A pragmatic **Four-Agent Hybrid Playbook** unified by one root `AGENTS.md`, three anti-chaos team guardrails, and an official primary-source tracking table across all four vendors.
>
> **Bottom line**: Mature engineering teams avoid model tribalism—keep one source of truth in `AGENTS.md` and route each stage to the agent with the highest determinism and ROI.

---

## 10.1 Running All Four Agents Under One `AGENTS.md`

Maintain shared repository boundaries once in root **`AGENTS.md`** (native in Codex, Gemini Antigravity, and Kimi Code; imported by Claude Code via one-line `@AGENTS.md` inside `CLAUDE.md`), then route by engineering stage:

| Stage | Primary Agent | Why It Wins Here |
| :--- | :--- | :--- |
| **0→1 MVPs, local tunneling & mobile duty alerts** | **OpenAI Codex** (GPT-6.3 Astra + Feishu Assistant) | Fast full-stack shipping, mobile approvals, Codex Switch failover |
| **High-risk legacy refactors, deterministic CI & `/design`** | **Claude Code** (Claude 5.5 + Hooks + `/ship`) | Hard `PreToolUse` command gates, `/design` artboards, PR Steward |
| **Multimodal apps, Workspace/Colab & visual QA** | **Gemini Antigravity** (Gemini 4 + `/swarm`) | AI Studio context handoff, Orchestrator speed, Workspace MCP & Colab Agent Extension |
| **High-ROI IDE swarms, verticals, Slides, 3D CAD & on-prem** | **Kimi Code** (K3.1 Pro + `kimi acp` + open weights) | \$2/\$0.20/\$10 pricing, Zed/JetBrains ACP, finance/legal/medical, Slides/FreeCAD & self-hosting |

```mermaid
flowchart LR
    Spec["Single Root AGENTS.md (Source of Truth)"]
    Spec --> S1["Prototyping & Design: Gemini AI Studio / Claude /design"]
    Spec --> S2["Core Engineering: Codex / Claude Hooks / Kimi ACP"]
    Spec --> S3["1M Verticals, Slides & 3D CAD: Kimi K3.1 Pro + verify_citations"]
    Spec --> S4["Shipping & Ops: Claude /ship + Feishu Assistant + 3-Viewport QA"]
```

---

## 10.2 Three Guardrails That Keep Multi-Agent Teams Sane

1. **One writer per directory at any time**: Isolate concurrent agents via Git worktrees or mutually exclusive directory ownership.
2. **Vendor-neutral verification scripts**: Encode tests, lint, link checks, 3-viewport probes, and citation verifiers as standard repo commands (`npm run` / `python3`) so every agent clears the same bar.
3. **Check migrations monthly.** Existing [Argon requests](https://ai.google.dev/gemini-api/docs/changelog) have routed to Carbon since December 15. Audit K3 in [Kimi Code Plan](https://www.kimi.com/code/docs/en/) separately from K2 in the [Kimi API](https://platform.moonshot.ai/docs/pricing/chat). Record the replacement model, test cases and budget.

---

## 10.3 Official Primary-Source Tracking Ledger

| Ecosystem | Official X Accounts | Primary Docs & Model Cards |
| :--- | :--- | :--- |
| **Kimi / Moonshot** | `@Kimi_Moonshot` | `kimi.com` · `platform.moonshot.ai` · Hugging Face `moonshotai/` |
| **OpenAI Codex** | `@OpenAIDevs` · `@OpenAI` | `learn.chatgpt.com/docs/changelog` · `developers.openai.com/api/docs/deprecations` |
| **Anthropic Claude** | `@AnthropicAI` · `@claudeai` | `docs.anthropic.com` · `anthropic.com/news` |
| **Google Gemini / Antigravity** | `@GoogleAI` · `@GoogleDeepMind` | `antigravity.google/llms.txt` · `ai.google.dev` |

---

## Series Finale 3-Step Action Plan

1. **Standardize your root rules**: Generate a clean `AGENTS.md` plus tool-specific add-ons in the [Multi-Agent Rules Generator](/en/generator).
2. **Adopt one high-ROI bottleneck first**: Start with the single workflow that saves your team the most pain this week (citation verification, deterministic Hooks, ACP IDE swarms, or 3-viewport visual QA).
3. **Revisit the matrix as your stack grows**: Use the [2026 Four-Agent Comparison Matrix](/en/compare) and bilingual PDFs whenever your next project shifts requirements.

---

## Pitfall Recovery Table

| Failure Mode | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| Four tools drift into four incompatible code styles | Missing shared `AGENTS.md` and automated formatting gate | Commit one root `AGENTS.md`, import it via `@AGENTS.md` in `CLAUDE.md`, and enforce formatting in CI |
| Unattended agent triggers accidental production push or email | External side effects not separated from local sandbox work | Require explicit human confirmation before `git push`, production deploys, payments, or outbound messages |
| Production breaks months later from retired model IDs | Model slugs hardcoded across application files | Centralize model routing in config/env variables and audit vendor deprecation schedules monthly |

---

---

# Ch.11 Kimi API in practice · Which line in a long brief defines acceptance?

> **Problem**　A brief promises a same-day export. Its appendix says ten minutes. Which line should an engineer turn into a test?
> **Output**　Extract every export deadline and verify each quotation against its source.
> **Run mode**　Offline by default with the Python standard library. Live calls consume API credits.

## 11.1 When to use the API

Use Kimi Code CLI to inspect a repository interactively. For a pipeline that reviews many specifications, use Chat Completions. This example pairs a China-region key with `api.moonshot.cn`. Track membership, CLI allowances and API charges separately.

## 11.2 Choose a model with a test set

Start with K3.2 Flash for candidate passages. Evaluate K3.1 Pro on the same labeled conflicts if the task requires reasoning across sections. Measure missed deadlines. A large context window alone cannot guarantee accurate citations.

## 11.3 Set up project credentials

Skip this step offline. Use the [official guide](https://platform.kimi.com/docs/get-api-key) to provision a test project key and check model access. Run this in a local terminal. Keep the key out of web pages, screenshots and source control.

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade openai
export MOONSHOT_API_KEY="$(python3 -c 'import getpass; print(getpass.getpass("API key: "))')"
```

## 11.4 Bound the first request

Save the script in section 7 as `kimi_check.py`. Run `python3 kimi_check.py` with the fixture first. Use `python3 kimi_check.py --live` only when ready to call `kimi-k3.2-flash`. Check project credentials on auth errors, model access on availability errors, and rate limits and balance on HTTP 429.

## 11.5 Number the original lines

Keep revision IDs and line numbers, then ask for only the line numbers and exact quotes. The script builds 1,002 lines with the requirements far apart. Start this extraction trial with `reasoning_effort="low"`.

## 11.6 Estimate cost from usage

Using [standard rates](https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart) checked on 2026-12-29, input / output per million tokens cost CNY 2 / 8. For 10,000 input and 1,000 output tokens across the task, budget **CNY 0.028**. Multiply the input rate by 0.01 and the output rate by 0.001, then add them. This illustration excludes cache effects, extra tools and tier adjustments. Sum usage across all calls and reconcile with billing.

## 11.7 Which line in a long brief defines acceptance?

```python
import json
import os
import sys

live = sys.argv[1:] == ["--live"]
if live:
    key = os.environ["MOONSHOT_API_KEY"]
model = "kimi-k3.2-flash"
lines = ["Export deadline: same day."] + ["Layout unchanged."] * 1000
lines.append("Export deadline: 10 minutes.")
doc = "\n".join(f"{n}: {s}" for n, s in enumerate(lines, 1))
prompt = ("Find all export deadlines. Output only JSON mapping "
          "line numbers as strings to exact text without the number.\n" + doc)
fake = '{"1":"Export deadline: same day.","1002":"Export deadline: 10 minutes."}'
if live:
    from openai import OpenAI
    client = OpenAI(api_key=key, base_url="https://api.moonshot.cn/v1",
                    timeout=120, max_retries=0)
    reply = client.chat.completions.create(
        model=model, reasoning_effort="low",
        messages=[{"role": "user", "content": prompt}])
    print(reply.usage)
    raw = reply.choices[0].message.content
else:
    raw = fake
quotes = json.loads(raw)
expected = {str(i): s for i, s in enumerate(lines, 1)
            if s.startswith("Export deadline:")}
if quotes != expected:
    raise ValueError("Missing or altered citation")
print(quotes)
```

Expect lines 1 and 1002. Change 10 to 15 in the simulated answer to see it fail. If a passage is missing, process sections separately and deduplicate by original line number. Ask the owner which requirement prevails.

After testing, run `unset MOONSHOT_API_KEY` and `deactivate`.

## 11.8 Updates and migration

K3.2 Flash arrived in December 2026. For K2 workloads check the [retirement notice](https://platform.kimi.com/docs/pricing/chat), then compare exact citations and input usage on the same document. Check cache writes and hits for repeated queries.

[Official release notes](https://platform.kimi.com/docs/changelog) · [PMER Kimi API updates](https://pmer.cn/en/ai/tools/kimi/#platform)

---
