---
title: 最近更新 | AI 编程实战蓝皮书
description: 查看四本蓝皮书的章节修订、工具版本核对和阅读功能变化，直接进入需要复查的章节与示例。
lastUpdated: 2026-12-20
---

# 最近更新

日期记录蓝皮书的修订时间。工具版本以对应章节核对时的资料为准。

## 2026 年 12 月 20 日

### Codex {#codex}

使用 CLI 0.179.0 的读者可以先按[第 2 章核对安装与登录](/chapters/ch02_setup)，再按[第 13 章检查模型迁移](/chapters/ch13_2026_frontier)。升级前用 `/model` 查看当前账号可选的模型，尤其是团队脚本中写死了模型名的项目。

### Claude Code {#claude}

[第 1 章补充了 2.1.353 的 JSON 输出示例](/claude/ch01_programmable_platform)。如果脚本只汇总最终答复，请读取 `result`，避免把后台任务的 `earlier_results` 重复写入报告。

### Gemini 与 Antigravity {#gemini}

[第 1 章更新了 Antigravity 2.42.0 的浏览器操作](/gemini/ch01_antigravity_gemini4)。按量调用 Gemini API 的项目，可在[第 10 章](/gemini/ch10_frontier_quota_spatial)核对模型名称和预算示例，分别计算订阅配额与 API 费用。英文版第 4 章也修复了代码块后的正文显示。

### Kimi Code {#kimi}

[第 1 章更新了 CLI 2.10.1 的 MCP 配置与上下文压缩说明](/kimi/ch01_k31_architecture_cli)。修复了[第 3 章的子代理示例](/kimi/ch03_subagents_swarm)和[第 10 章的协作流程](/kimi/ch10_four_agent_hybrid_frontier)中代码块吞掉后续小节的问题。

### 阅读与工具

- [规则生成器](/generator)会在当前浏览器记住项目设置。严格只读模式改为提供人工验收步骤，空白项目名无法导出。
- 首页可以继续上次阅读，切换语言时会定位到对应小节。章节时长只估算阅读正文和浏览代码所需的时间，实际操作另计。
- [工具对比表](/compare)在小屏横向滚动时保留左侧维度，方便逐项比较。

## 2026 年 11 月 27 日

四本书都有了独立的 GitHub 仓库。可从 [Codex](/codex/)、[Claude](/claude/)、[Gemini](/gemini/) 和 [Kimi](/kimi/) 的书籍首页查找目录与配套资源。
