---
title: "Ch.01 告别单线程 CLI：Google Antigravity 架构与 Gemini 4 模型矩阵"
description: "拆解 Google Antigravity 2.x 与 agy CLI 架构，厘清个人与企业 GCP gemini CLI 边界，详解 Gemini 4 Carbon、Argon、Neon、Hydrogen 选型定价与 Orchestrator 混排提速。"
lastUpdated: 2026-12-20
---

[返回 Gemini 专页](/gemini/) | [下一章：多模态规约与自定义 Skills](/gemini/ch02_multimodal_rules_skills)

# Ch.01 告别单线程 CLI：Google Antigravity 架构与 Gemini 4 模型矩阵

> 先分清开发工具的订阅额度与应用调用 API 的费用。下文以同一批请求比较 Helium 和 Carbon，并给出预算超限时退出的本地脚本。

[Antigravity App 2.42.0](https://antigravity.google/docs/changelog/) 支持将浏览器选区加入对话。复现界面问题时，选中出错的组件，说明触发动作、实际结果和预期结果，再让智能体检查对应代码。12 月 18 日起，Helium 也能作为 Orchestrator 的执行模型。

---

## 1.1 工具链选型边界：Antigravity (`agy`) vs 企业 GCP `gemini` CLI

打个比方：GCP 的 `gemini` CLI 和 Code Assist 像大型工厂里的合规流水线，核心诉求是 IAM 审计、VPC Service Controls 内网隔离和企业计费结算；而 **Google Antigravity（桌面端 + IDE + `agy` CLI）** 是给高产出工程团队和独立开发者造的多兵种作战指挥舱。

| 维度 | Google Antigravity 2.x + `agy` CLI | GCP `gemini` CLI / Gemini Code Assist |
| :--- | :--- | :--- |
| **适用人群** | 独立开发者、产品型工程团队、多模态全栈研发 | 强合规大企业、纯 GCP IAM 管控内网 |
| **多模型混排** | 原生 **Orchestrator**（Neon/Carbon 规划 + Hydrogen 执行） | 偏固定模型端点绑定 |
| **并发架构** | 原生 **`/swarm`**（Coordinator + Git Worktrees + 对抗性 Verifier） | 单会话或外部 CI 编排 |
| **多模态与预览** | 内置浏览器子代理、原生生图、AI Studio 带上下文一键导出 | 侧重代码补全与 Cloud Shell 集成 |
| **身份与认证** | Google AI Pro / Ultra 个人订阅，或设置 `AGY_ADC_AUTH` 走企业网关 | GCP 项目账号与 Vertex AI IAM 绑定 |

日常写业务、做多模态应用、需要一边改代码一边让代理打开浏览器测响应式排版，直接装 **Antigravity + `agy` CLI**。如果公司要求所有流量必须经由内部 Vertex AI 网关审计，依然可以用 `agy`，只需开启 `AGY_ADC_AUTH` 走 Application Default Credentials，不用放弃 `/swarm` 和本地定制插件。

---

## 1.2 模型选型与预算

[Gemini API 更新记录](https://ai.google.dev/gemini-api/docs/changelog)显示，12 月 1 日 Carbon 和 Argon 结束首发价。自 12 月 15 日起，新项目无法调用 `gemini-4-argon`，存量项目自动路由到 `gemini-4-carbon` 并按 Carbon 计费。建议显式替换模型 ID，复测延迟、输出长度和预算。

[标准 API 价格](https://ai.google.dev/gemini-api/docs/pricing)按每百万 Token 计，单位为美元。输入总量中命中缓存的部分只按缓存读取单价计算。

| 模型 | 输入 | 缓存读取 | 输出 | 示例任务 |
| --- | ---: | ---: | ---: | --- |
| `gemini-helium` | $1.50 | $0.075 | $7.50 | 高频编码、并行子任务 |
| `gemini-4-hydrogen` | $1.50 | $0.075 | $7.50 | 已上线的批处理任务 |
| `gemini-4-neon` | $3.00 | $0.15 | $15.00 | 多步编码 |
| `gemini-4-carbon` | $4.00 | $0.20 | $20.00 | 跨模块排障 |

Helium 支持最高 1M 上下文，单次请求默认 64K。分析 PDF 时默认使用页面图像，需要原文再显式加入 `page_text`，并计入新增文本费用。

从仓库根目录运行[预算脚本](https://github.com/aipmer/gemini-blue-book/blob/main/examples/gemini-antigravity-kit/scripts/check_gemini_quota.mjs)。下例输入 90 万，其中缓存命中 30 万，输出 15 万。

```bash
node examples/gemini-antigravity-kit/scripts/check_gemini_quota.mjs \
  --model gemini-helium --date 2026-12-20 \
  --input-tokens 900000 --cached-tokens 300000 --output-tokens 150000 --budget 5

node examples/gemini-antigravity-kit/scripts/check_gemini_quota.mjs \
  --model gemini-4-carbon --date 2026-12-20 \
  --input-tokens 900000 --cached-tokens 300000 --output-tokens 150000 --budget 5
```

Helium 估算 $2.0475，通过检查。Carbon 估算 $5.46，超出 $5 预算，返回 `BLOCKED_OVER_BUDGET` 并以状态码 `2` 退出。

---

## 1.3 开启 Orchestrator 智能混排与 `agy` CLI 高频命令

很多团队抱怨“Gemini 4 强是很强，但改个小按钮也要思考十几秒”。根本原因是把旗舰推理模型当成了流水线打字机。

让规划模型拆解需求并标注验收条件，执行模型按文件分工。对同一批任务记录耗时、通过率和额度消耗，再决定是否启用 Orchestrator。

```mermaid
flowchart LR
    Task["用户需求 / 报错录屏"] --> Orch["Orchestrator (Neon / Carbon)"]
    Orch -->|"拆解计划 & 架构边界"| W1["Worker 1 (Hydrogen): 改源码"]
    Orch -->|"并行执行"| W2["Worker 2 (Hydrogen): 写测试"]
    W1 --> Verify["Verifier (Neon): 跑构建与视觉验收"]
    W2 --> Verify
    Verify --> Done["输出 diff 与验收证据"]
```

在终端中管理 `agy` CLI，记住下面 6 条核心命令就能覆盖 90% 的日常研发：

```bash
# 1. 启动交互式 Antigravity CLI 指挥舱
agy

# 2. 无头模式单次执行（适合脚本与 CI 流水线）
agy -p "检查 src/api/ 下所有路由是否缺少 zod 入参校验，仅输出 Markdown 报告"

# 3. 按会话 ID 续接上次中断的长任务（不用重新喂上下文）
agy -r 20f45382-2685-415c-a5a1-9b844d5893c7

# 4. 在 TUI 内查看最新本地缓存版本变更（支持直接核对新特性）
# 进入 agy 后输入: /changelog

# 5. 查看所有可用模型与当前账号配额档位
agy models

# 6. 企业 GCP 网关走 ADC 凭据认证
AGY_ADC_AUTH=1 agy -p "审计 terraform/iam.tf 中的过宽权限"
```

CLI 配置文件统一位于 `~/.gemini/antigravity-cli/settings.json`，常用配置如下：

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

## 1.4 5 分钟无缝搬家：从 Cursor / Claude / Codex 迁移配置

如果你已经在旧项目里攒了一堆 `.cursor/rules`、`.claude/commands`、MCP 服务器配置和自定义 Skill，**千万不要手动一条条重写**。

Antigravity 内置了 `migrate-agent-settings` 迁移流，可以把现有工具的规则、斜杠命令、子代理定义和 MCP 打包成单个独立 Plugin，随时一键启用或关闭，不会污染原始配置目录：

```bash
# 在目标仓库根目录启动 agy，直接调用内置迁移指令
agy -p "运行 migrate-agent-settings，扫描当前项目的 .claude/、.cursor/ 与 AGENTS.md，打包为本地 Antigravity plugin，不要删除原文件"
```

迁移完成后，老仓库里原本给 Codex 或 Claude 用的团队规范依然保持原样，团队里用不同工具的同事互不干扰。

---

## 新手极速上手 3 步走

1. **安装并核验身份**：安装 Antigravity 桌面端与 `agy` CLI 后，在终端执行 `agy --version && agy models`，确认账号已看到 `gemini-4-hydrogen` 与 `gemini-4-neon`。
2. **启用混排配置**：在 `~/.gemini/antigravity-cli/settings.json` 写入上文 `orchestrator` 配置，把日常 worker 下沉给 Hydrogen。
3. **跑通第一次无头诊断**：在任意现有 Git 仓库执行 `agy -p "梳理本仓库启动命令、测试入口与三个最高风险技术债"`，观察终端分离显示的 `Thinking...` 与 `Running command...` 计时器。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| Pro 订阅配额半小时见底，频繁触发冷却 | 全局默认锁死了 `gemini-4-carbon` + `XHigh` 思考档位，连改文案都在烧旗舰额度 | 切换默认模型为 `gemini-4-neon`（`medium`）并开启 Orchestrator 下放给 `gemini-4-hydrogen`；仅在复杂排障时临时点名 Carbon |
| 旧项目账单变高 | Argon 已按 Carbon 路由和计费 | 改用明确的模型 ID，重新运行预算脚本 |
| 迁移 Cursor / Claude 配置后规则互相打架 | 同时保留了旧全局提示词与重复的 `.agents/rules/`，导致模型指令冲突 | 执行 `/plugin` 查看已加载插件清单，只保留一份唯一真相源（根目录 `AGENTS.md` + 路径级 `.agents/rules/`） |

---

[返回 Gemini 专页](/gemini/) | [下一章：多模态规约与自定义 Skills](/gemini/ch02_multimodal_rules_skills)
