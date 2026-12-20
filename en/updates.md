---
title: Recent updates | AI Coding Blue Books
description: Find revised chapters, tool versions covered by each guide, and changes to reading and rule generation across all four Blue Books.
lastUpdated: 2026-12-20
---

# Recent updates

Dates refer to revisions of the guides. Tool versions reflect the documentation reviewed for each revision.

## December 20, 2026

### Codex {#codex}

For CLI 0.179.0, [check installation and sign-in in Chapter 2](/en/ch02_setup), then [review model migrations in Chapter 13](/en/ch13_2026_frontier). If your scripts pin a model, check availability with `/model` before upgrading.

### Claude Code {#claude}

[Chapter 1 covers JSON output in 2.1.353](/en/claude/ch01_programmable_platform). Scripts that need only the final reply should read `result` to avoid counting background task responses in `earlier_results` twice.

### Gemini and Antigravity {#gemini}

[Chapter 1 covers browser interactions in Antigravity 2.42.0](/en/gemini/ch01_antigravity_gemini4). For metered Gemini API calls, [review the model names and budget examples in Chapter 10](/en/gemini/ch10_frontier_quota_spatial) and track subscription quotas separately. Chapter 4 now renders the text following its code example correctly.

### Kimi Code {#kimi}

[Chapter 1 covers MCP configuration and context compaction in CLI 2.10.1](/en/kimi/ch01_k31_architecture_cli). Fixed code fences that hid later sections in the [Chapter 3 subagent example](/en/kimi/ch03_subagents_swarm) and [Chapter 10 workflow](/en/kimi/ch10_four_agent_hybrid_frontier).

### Reading and tools

- The [rules generator](/en/generator) remembers settings in this browser. Strict read-only mode provides manual checks. Exports require a project name.
- Resume reading from the homepage or switch languages at the corresponding section. Reading estimates include scanning code and exclude hands-on work.
- The [comparison table](/en/compare) keeps row labels visible as you scroll sideways on small screens.

## November 27, 2026

Each book now has a dedicated GitHub repository. Find chapters and resources on the [Codex](/en/codex/), [Claude](/en/claude/), [Gemini](/en/gemini/), and [Kimi](/en/kimi/) homepages.
