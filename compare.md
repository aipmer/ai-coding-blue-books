---
aside: false
pageClass: comparison-page
title: "AI 编程工具对比：Codex vs Claude Code vs Gemini Antigravity vs Kimi Code"
description: "核对至 2026 年 12 月 20 日：全面对比 OpenAI Codex (GPT-6.3 Astra / GPT-6.2 Sol)、Claude Code (Claude 5.5)、Google Antigravity (Gemini 4) 与 Kimi Code (K3.1 Pro) 的定价、上下文、工程原语与选型场景。"
lastUpdated: 2026-12-20
---

# AI 编程工具对比：Codex vs Claude Code vs Gemini Antigravity vs Kimi Code

选工具时，先看任务需要读写哪些文件、调用哪些服务，再比较成本。下表按 2026 年 12 月 20 日查到的公开版本整理。客户端能选的模型和上下文上限取决于账号、套餐与工作区设置。

---

## 一、核心能力与 2026 年 12 月版本

| 对比维度 | OpenAI Codex | Claude Code | Google Antigravity (Gemini) | Kimi Code |
| :--- | :--- | :--- | :--- | :--- |
| **最新主力模型** | GPT-6.3 Astra / GPT-6.2 Sol · GPT-6.1 Terra · GPT-6 Luna | Claude 5.5 (Opus / Sonnet / Haiku) · Fable 5.2 | Gemini Helium / Carbon / Neon / Hydrogen | Kimi K3.1 Pro / Highspeed |
| **上下文窗口** | 1.05M（922K 输入 / 128K 输出） | 1M（128K 输出） | 1M 统一窗口 | 最高 1M，按套餐开放 |
| **主力研发载体** | CLI `0.179.0` · ChatGPT Desktop Code Mode | Claude Code v2.1.353 · Whiteboards · `/design` | Antigravity App 2.42.0 · `agy` CLI · AI Studio | `kimi` 2.10.1 · `kimi web` · `kimi acp` |
| **项目规则文件** | `AGENTS.md` + `~/.codex/config.toml` | `CLAUDE.md` + `.claude/settings.json` | `AGENTS.md` + `.agents/rules/` | `AGENTS.md` + `~/.kimi-code/config.toml` |
| **多代理与并发** | Ultra 界面子代理 · 线程深链跳转 | 独立上下文 Subagents · Code Mode JS 编排 | 多智能体协作（Git worktree + 对抗验证） | `explore/plan/coder` 子代理 · 多智能体并行协作 |
| **视觉与设计能力** | Desktop Computer Use + GPT-6.1 Terra | `/design` 可交互 HTML/JS 画板 + Whiteboards | 内置浏览器巡检 + 原生生图 + Live API | MoonViT-V2 录屏排障 + Figma MCP + 3D Make |
| **生态独家杀手锏** | 飞书助理远程审批 · Sites 原位预览 · Bedrock 接入 | Hooks 确定性门禁 · `/ship` PR Steward · MCP Skills | AI Studio 带上下文一键导出 · Workspace MCP · Google Colab 代理扩展 | ACP 直连 Zed/JetBrains · 开源权重私有化 · Kimi Slides |
| **配套蓝皮书** | [Codex 蓝皮书](/codex/) | [Claude 蓝皮书](/claude/) | [Gemini 蓝皮书](/gemini/) | [Kimi 蓝皮书](/kimi/) |

### 本月升级前先检查什么

- [Codex CLI 0.179.0](https://learn.chatgpt.com/docs/changelog) 可展开合并显示的命令，适合逐条复核执行记录。用 `/model` 确认 [GPT-6.3 Astra](https://developers.openai.com/codex/models) 是否开放。
- [Claude Code 2.1.353](https://code.claude.com/docs/en/changelog) 在后台任务引出后续轮次时，可通过 `earlier_results` 读取先前答复。升级后用旧版和新版 JSON 各跑一次解析测试。
- [Antigravity App 2.42.0](https://antigravity.google/docs/changelog/) 新增浏览器选区加入对话。12 月 18 日起 Helium 可用于 Orchestrator 执行任务。[Gemini API](https://ai.google.dev/gemini-api/docs/changelog) 另有独立的模型名与计费规则。
- [Kimi Code CLI 2.10.1](https://www.kimi.com/code/docs/en/kimi-code-cli/changelog.html) 自动应用 MCP 服务配置更新。回复过程中发送 `/compact` 会在当前轮结束后压缩上下文。

---

## 二、标准 API 文本定价速查（每百万 Token，2026-12-20 核对）

> 注意：以下为公开标准档 API 价格参考，**不等同于各家客户端月费订阅配额**；超长上下文与极速倍率以各家官网定价页为准。

| 供应商 / 模型 | 输入（/1M） | 缓存读取（/1M） | 输出（/1M） | 适用层级 |
| :--- | ---: | ---: | ---: | :--- |
| OpenAI `gpt-6.3-astra` | $8.00 | $0.40 | $40.00 | 复杂架构与深度验证 |
| OpenAI `gpt-6.2-sol` | $2.00 | $0.10 | $10.00 | 日常复杂编码主力 |
| OpenAI `gpt-6.1-terra` | $1.00 | $0.05 | $5.00 | 视觉推理与 Computer Use |
| OpenAI `gpt-6-luna` | $0.10 | $0.01 | $0.50 | 轻量路由与高频提取 |
| Anthropic `Claude Fable 5.2` | $8.00 | $0.20 | $40.00 | 极限架构与科研推理 |
| Anthropic `Claude Opus 5.5` | $4.00 | $0.20 | $20.00 | 重度工程与长时重构 |
| Anthropic `Claude Sonnet 5.5` | $2.00 | $0.10 | $10.00 | 高速主力编码 |
| Anthropic `Claude Haiku 5.5` | $0.10 | $0.01 | $0.50 | 轻量子代理与批处理 |
| Moonshot `Kimi K3.1 Pro` | \$2.00 | \$0.20（90% 折扣） | \$10.00 | 全栈/3D/金融研究 |
| Google `gemini-4-carbon` | $4.00 | $0.20 | $20.00 | 复杂推理、跨模块排障 |
| Google `gemini-helium` | $1.50 | $0.075 | $7.50 | 高频编码、并行执行 |
| Google `gemini-4-neon` | \$3.00 | \$0.15 | \$15.00 | Orchestrator 默认协调器与复杂编码 |
| Google `gemini-4-hydrogen` | \$1.50 | $0.075 | \$7.50 | 1M 窗口一口价极速执行与并行执行代理 |

标准短上下文，美元/百万 Token。缓存写入另计。GPT-6.3 Astra 输入超过 272K 时，整次请求改用长上下文费率。定价来源见 [OpenAI](https://developers.openai.com/api/docs/pricing) · [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [Google](https://ai.google.dev/gemini-api/docs/pricing) · [Kimi](https://platform.kimi.ai/)

---

## 三、按场景快速拍板

1. **科研计算、复杂后端/运维排错，以及独立开发者从 0 到 1 交付产品**  
   → 首选 **[《Codex 蓝皮书》](/codex/)**，配合 [Codex Switch](https://github.com/aipmer/codex-switch) 在触达限流时 1 秒切至 Kimi Code 或 DeepSeek 续聊。
2. **需求沟通、方案规划、系统架构、高质量前端与大型存量代码安全重构**  
   → 首选 **[《Claude 蓝皮书》](/claude/)**，用 `CLAUDE.md` + `Hooks` + `/design` + `/ship` 锁死架构红线。
3. **多模态界面调试、方案双审、数据洞察与 Google 办公套件 / Colab 联动**  
   → 首选 **[《Gemini 蓝皮书》](/gemini/)**，吃透 AI Studio → Antigravity 多智能体协作 → Workspace MCP 的零摩擦闭环。
4. **百万字中文与专业文档深读（金融/法律/医药）、开源私有化部署与高并发跨 IDE 协作**  
   → 首选 **[《Kimi 蓝皮书》](/kimi/)**，发挥 K3.1 Pro 开源基座与 `kimi acp` 跨编辑器优势（同时支持 Slides 与 3D Make）。

---

## 四、常见问题（FAQ）

### Q1：同一个项目需要为四款工具分别写四份项目规则文件吗？
不需要。核心项目边界建议统一维护在根目录 **`AGENTS.md`** 中：Codex、Antigravity 与 Kimi Code 原生直接读取 `AGENTS.md`，Claude Code 只需在根目录放置一行 `@AGENTS.md` 的 `CLAUDE.md` 即可复用，再按需补充各工具独有的 Hooks 或 `config.toml`。你可以直接用 [AI 协作规则生成器](/generator) 一键导出。

### Q2：单靠订阅套餐容易触发限流怎么办？
先看限额类型，降低并发、复用上下文，按任务选择模型。切到按量计费的 API 前，确认数据范围并设置预算。

### Q3：2026 年底有哪些必须立刻处理的模型退役风险？
[Google](https://ai.google.dev/gemini-api/docs/changelog) 自 12 月 15 日起将旧项目的 Argon 请求转到 Carbon 并按 Carbon 计费，新项目不能再用 Argon。[OpenAI](https://help.openai.com/en/articles/9624314-model-release-notes) 计划于 12 月 23 日从 Work 和 Codex 移除 GPT-5.6 Sol 与 Terra。[Kimi Code Plan](https://www.kimi.com/code/docs/) 已预告下线 `k3` 与 `k3-256k`，而 [Kimi API](https://platform.moonshot.ai/docs/pricing/chat) 计划在月底下线 K2 系列。两者分开检查。
