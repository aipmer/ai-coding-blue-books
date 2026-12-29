# 《Kimi 实战蓝皮书：K3.1 全栈多智能体协作、垂直行业深水区与 PPT/3D 跃迁指南》

**v1.0.0 · 资料更新于 2026 年 12 月 29 日**

![Kimi 实战蓝皮书封面](./images/kimi_cover.jpg)


主理人: [Hunk Wu](https://pmer.cn) (X: [@ai_pmer](https://x.com/ai_pmer))

[English PDF Version](./kimi_blue_book_en.pdf) | [在线阅读站](https://book.pmer.cn/kimi/)

## 目录 (Table of Contents)

### 第一部分：K3.1 基座全景与 Kimi Code 三态指挥舱
- Ch.01 3 万亿参数开源新纪元：Kimi K3 / K3.1 Pro 架构与选型心智
- Ch.02 全协议互联：`config.toml`、`kimi acp` 跨 IDE 直连与多源容灾矩阵

### 第二部分：多智能体并行研发与视觉录屏排障
- Ch.03 分层子代理（`explore / plan / coder`）与 多智能体并行全栈实战
- Ch.04 MoonViT-V2 视觉工程流：录屏诊断、Figma 还原与前端精修

### 第三部分：高壁垒垂直行业深水区（金融 · 法律 · 医药）
- Ch.05 金融投研与量化工程实战：百万 Token 财报审计与自动建模
- Ch.06 法律合规与生物医药实战：超长文献交叉推理与零幻觉引用校验

### 第四部分 · Kimi PPT 与网页版 3D Make
- [Ch.07 Kimi PPT 实战 · 把 12 份试用反馈做成四页评审稿](#ch07)
- [Ch.08 网页版 3D Make 实战 · 做一盏能折叠的台灯](#ch08)

### 第五部分：开源私有化与全球商业闭环
- Ch.09 政企合规与商业化落地：vLLM / SGLang 私有化部署与垂直 Agent 产品化
- Ch.10 2026 前沿瞭望：四模型混合军团协同策略与官方情报追踪
- [Ch.11 Kimi API 开放平台实战 · 长文档里，哪一句才是验收标准？](#ch11-kimi-api-开放平台实战-·-长文档里，哪一句才是验收标准？)

---

##  配套开源套件

*   **[Kimi K3.1 Starter Kit](https://github.com/aipmer/kimi-blue-book/tree/main/examples/kimi-k3-kit)**：包含 `~/.kimi-code/config.toml` 基线配置、零幻觉原文引用核验器 `verify_citations.py` 及 FreeCAD 参数化叶轮脚本 `freecad_turbine_blade.py`。

*   **[AI 协作规则生成器](https://book.pmer.cn/generator)**：一键导出 Kimi `AGENTS.md` + `config.toml`。

---

# Ch.01 3 万亿参数开源新纪元：Kimi K3 / K3.1 Pro 架构与选型心智

> **本章解决的工程麻烦**：很多人把 Kimi 当成单纯的“网页长文档问答工具”，既没意识到 **Kimi K3.1 Pro** 已经开源权重且 API 成本只有同类旗舰的几分之一，也没用上 TypeScript 重写后的 **Kimi Code CLI** 与本地可视化会话台 `kimi web`。
>
> **实战落地收益**：读懂 K3.1 Pro（~2.8T MoE / 104B 激活 / 1M 上下文 / MoonViT-V2）的真实工程长板，掌握截至 2026 年 12 月 20 日的 API 成本账本（\$2 输入 / \$0.20 缓存 / \$10 输出），并 5 分钟跑通 `kimi` 终端与 `kimi web` 双形态。
>
> **一句话结论**：Kimi 最大的护城河在于把 2.8T 级开源权重、90% 缓存折扣的百万上下文、跨 IDE 协议（ACP）和原生 PPT/3D 交付压进了同一套低成本工程栈。

选编程智能体不能只看榜单总分，更要看**单位美元能撬动多少真实工程吞吐**，以及**数据能不能留在自己机房**。

在四大蓝皮书里，OpenAI Codex 强在 0 到 1 交付节奏，Claude Code 强在确定性 Hooks 与存量重构，Gemini Antigravity 强在 Google 全家桶多模态编排；而 **Kimi K3.1 Pro + Kimi Code** 切中了另外一块巨大的工程刚需：**高性价比百万上下文并发、严格合规的开源私有化，以及金融/法律/医药/PPT/3D 垂直交付。**

---

## 1.1 读懂 Kimi K3.1 Pro 的三项底层硬实力

把 K3.1 Pro 的架构拆成工程师能直接感知的三个指标：

1. **稀疏 MoE 效率（~2.8T 总参数 / ~104B 单步激活）**：总容量足够塞进极深的代码、金融、法律与 3D 几何先验知识，但每次前向传播只激活约 104B 参数，把推理延迟与算力账单压到可用区间。
2. **1,048,576（1M）原生上下文 + Gated DSA 稀疏注意力**：普通稠密注意力在上下文超过 200K 后，KV Cache 暴涨、注意力稀释严重；Gated DSA（Gated DeepSeek Sparse Attention）让 K3.1 Pro 在吞吐几十份年报或整个中等代码库时依然保持低退化与高缓存命中。
3. **MoonViT-V2 原生分辨率视觉编码器**：图像与视频帧直接进入统一多模态空间，不强行压缩失真，这是后面第 4 章“录屏直接定位 UI Bug”和第 8 章“草图生成 3D 场景”的底层支撑。

---

## 1.2 代际与成本账本：K3.1 Pro vs K3 vs K2.5（2026-12-20 核对）

| 模型 / 档位 | 架构与授权状态 | 标准输入（/1M） | 缓存读取（/1M） | 输出（/1M） | 最佳适用场景 |
| :--- | :--- | ---: | ---: | ---: | :--- |
| **`kimi-k3.1-pro`** | ~2.8T MoE（104B 激活），1M 窗口，**开源权重** | **\$2.00** | **\$0.20**（90% 折扣） | **\$10.00** | 全栈编码、多智能体协作、金融建模、3D 空间编码默认主力 |
| `kimi-k3.1-pro-highspeed` | 低延迟加速档 | \$4.00 | \$0.20 | \$20.00 | 交互延迟极度敏感的实时开发与高并发演示 |
| `kimi-k3`（前代基准） | 1M 窗口，开源权重 | \$3.00 | \$0.30 | \$15.00 | 特定法条精确召回与既有评测基线对照（注意 K3.1 Pro 反而更便宜且更强） |
| `kimi-k2.5` | 轻量开源权重 | 更低自托管门槛 | 支持 | 私有部署 | 显存预算有限的中小团队内网离线推理与领域 LoRA 微调 |

---

## 1.3 Kimi Code CLI 的安装与模型选择

[Kimi Code Plan](https://www.kimi.com/code/docs/) 即将下线 `k3` 和 `k3-256k`。进入 `/model` 检查当前账号能否选择 `k3.1-pro`。该型号要求开启思考，最高 1M 上下文取决于套餐。连接[国际版 API](https://platform.kimi.ai/) 时模型 ID 为 `kimi-k3.1-pro`，价格按美元计。另请排查 [K2 系列 API 迁移](https://platform.moonshot.ai/docs/pricing/chat)，官方计划在 12 月底下线该系列。

[Kimi Code CLI 2.10.1](https://www.kimi.com/code/docs/en/kimi-code-cli/changelog.html) 会自动应用新增或更新的 MCP 服务配置。长任务中输入 `/compact` 会在本轮结束后压缩上下文。首次运行按提示登录，从测试项目目录启动计划模式。

```bash
npm install -g @moonshot-ai/kimi-code@2.10.1
kimi --version
kimi --plan
```

---

## 新手极速上手 3 步走

1. **装好 CLI 并测通密钥**：运行 `kimi --version`，在任意测试仓库执行一次只读诊断，确认 API 响应与缓存命中正常。
2. **体验 `kimi web` 可视化面板**：运行 `kimi web`，在浏览器中对比多个会话分支的 Diff 视图与工具调用轨迹，感受它与纯黑框终端的差异。
3. 参考[权限配置](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/config-files.html)，将所需字段合并到已有文件，保留登录信息与模型别名。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| 终端运行 `kimi` 报缺少 Python 依赖或版本过旧 | 机器上残留了早期 Python 版 `kimi-cli`，PATH 优先级盖过了新版 TypeScript CLI | 执行 `which -a kimi` 排查冲突路径，卸载旧 pip 包后保留新版 `npm` / 官方二进制安装路径 |
| 多轮长仓库对话费用高于预期，没有享受到 \$0.20 缓存价 | 每次提问都在系统提示词开头插入了动态时间戳或随机 UUID，导致前缀缓存全部失效 | 保持 `AGENTS.md` 与静态参考文档位于提示词最前方且内容稳定，仅把变化问题放在末尾 |
| `kimi web` 打开后提示跨域或拒绝外部访问 | 安全默认值仅监听 `127.0.0.1`，防止局域网裸奔 | 切勿直接绑定 `0.0.0.0` 暴露公网；如需远程访问，务必通过 SSH 端口转发（`ssh -L 4310:127.0.0.1:4310`） |

---

---

# Ch.02 全协议互联：`config.toml`、`kimi acp` 跨 IDE 直连与多源容灾矩阵

> **本章解决的工程麻烦**：团队里有人死守 JetBrains（IntelliJ / WebStorm），有人迷恋 Zed，有人习惯终端 CLI——每次换工具就要重新适配一套插件；更头疼的是，单一厂商半夜触发限流或接口抖动，正在重构到一半的长会话直接卡死。
>
> **实战落地收益**：落盘标准 `~/.kimi-code/config.toml` 与 `AGENTS.md` 共享规约，用一行 **`kimi acp`** 把 Kimi Code 变成 Zed / JetBrains 原生智能体后端，并通过 **Codex Switch** 与 Bedrock / OpenRouter 建好 1 秒容灾切换防线。
>
> **一句话结论**：不要把研发流绑死在某一个封闭 IDE 里；用 `AGENTS.md` 统一项目纪律，用 `ACP` 统一编辑器入口，用多供应商切换兜底可用性。

过去两年，AI 编程工具最大的割裂来自“一家一个封闭壳”。你在终端调顺了工具链，回到 JetBrains 又得用另一套残血补全插件。

Kimi Code 选择了一条更开放的协议路线：**`AGENTS.md` 承接项目规范 + `MCP` 承接外部数据与设计工具 + `ACP`（Agent Client Protocol）承接任何支持协议的编辑器。**

---

## 2.1 零摩擦配置：`~/.kimi-code/config.toml` 与 `AGENTS.md` 继承

根目录 `AGENTS.md` 写项目约定，`~/.kimi-code/config.toml` 管理运行设置。已登录的用户只需把以下字段合并到配置顶层，置于所有表头之前。保留原有供应商和模型别名，避免覆盖登录配置。

```toml
default_permission_mode = "manual"
default_plan_mode = true
```

[配置参考](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/config-files.html)中，`default_plan_mode` 控制新建交互会话。用 `kimi --plan` 可以临时进入计划模式。[非交互调用](https://www.kimi.com/code/docs/en/kimi-code-cli/reference/kimi-command.html) `kimi -p` 不应用该默认值。若评审不允许命令执行，再用 `[[permission.rules]]` 拒绝 Bash，并核对其他工具权限。

---

## 2.2 `kimi acp` 实战：一行接管 Zed 与 JetBrains 编辑器

**ACP（Agent Client Protocol）** 好比智能体世界的 LSP（Language Server Protocol）：编辑器负责展示代码树、Diff 面板、光标选区和内联接受按钮，后端智能体通过标准输入输出（stdio JSON-RPC）接管规划、读文件与跑测试。

```mermaid
flowchart LR
    Zed["Zed Editor"] -->|"stdio JSON-RPC (ACP)"| KACP["kimi acp"]
    JB["JetBrains AI Chat"] -->|"stdio JSON-RPC (ACP)"| KACP
    KACP --> Model["Kimi K3.1 Pro (1M Context)"]
    KACP --> MCP["MCP Servers (Figma / GitHub / DB)"]
```

在 **Zed** 的 `settings.json` 中注册 Kimi Code 只需几行配置：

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

在 **JetBrains（IntelliJ IDEA / PyCharm / WebStorm）** 的 AI Agent 设置中添加 Custom ACP Agent，填入可执行命令 `kimi` 与参数 `acp`。配置完后，无需切出 IDE 就能直接在侧边栏下发任务、逐行审核 Diff 并运行项目单测。

---

## 2.3 永不断粮防线：联动 Codex Switch 与多云兼容路由

重度写代码最怕深夜赶版本时遇到单一 API 限流或 5xx 抖动。Kimi K3.1 Pro 的 OpenAI 兼容接口天然适合作为全栈团队的“主力或热备引擎”：

1. **终端 1 秒无损切源（Codex Switch）**：配合主理人开源工具 **[Codex Switch](https://github.com/aipmer/codex-switch)**，在 OpenAI 官方、DeepSeek 与 Kimi Code 之间秒级切换配置，并自动处理推理字段差异与会话续聊，避免长上下文从零重来。
2. **多云托管备援**：Kimi K3.1 Pro 除了 Moonshot 官方接口（`api.moonshot.ai` / `api.moonshot.cn`），也已登陆 OpenRouter、DeepInfra 等主流推理平台；对有合规账单要求的海外企业，只需在 `config.toml` 中切换 `base_url` 与 `api_key_env`，业务代码一行不改。

---

## 新手极速上手 3 步走

1. **生成并落盘配置**：前往本站 [AI 协作规则生成器](/generator) 切换到 **Kimi Code** 标签页，导出 `AGENTS.md` 与 `config.toml` 至本地。
2. **打通一个编辑器 ACP**：在 Zed 或 JetBrains 中配置 `kimi acp`，打开当前项目让它只读梳理核心路由并提出 1 处测试补充。
3. **演练一次容灾切换**：在配置中备好备用供应商环境变量（例如 OpenRouter 或 DeepInfra 托管的 K3.1 Pro），验证切源后 `kimi` 仍能正常响应。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| Zed / JetBrains 启动 `kimi acp` 立即断开报错 | GUI 编辑器未继承终端 `.zshrc` 的 `PATH` 或 `MOONSHOT_API_KEY` | 在编辑器 ACP 配置中填写 `kimi` 的绝对路径（`which kimi`），并显式声明密钥读取方式 |
| 挂载 Figma MCP 后一直卡在初始化超时 | `FIGMA_API_KEY` 未导出或 `npx` 首次冷下载被网络代理阻塞 | 先在终端手动跑一次 `npx -y figma-developer-mcp --help` 预热缓存，再用 `/mcp-config` 复测连通性 |
| 跨供应商切换后历史对话报参数不合法 | 不同厂商对 `reasoning_content` 或工具调用 ID 格式校验存在细微差异 | 使用 [Codex Switch](https://github.com/aipmer/codex-switch) 自动清洗字段差异，或用 `/compact` 压缩为纯文本交接摘要后切源 |

---

---

# Ch.03 分层子代理（`explore / plan / coder`）与 多智能体并行全栈实战

> **本章解决的工程麻烦**：面对 40 个文件需要统一升级设计 Token、迁移 API 客户端或补齐测试的重构任务，单会话干到第 15 个文件就开始丢上下文、反复改坏前面刚修好的导入路径；一开全并发又立刻撞上 API 速率上限（429）全盘报错。
>
> **实战落地收益**：掌握 Kimi Code 内置 **`explore` / `plan` / `coder`** 三剑客的分层隔离协作，用 `KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY` 稳控 **`/swarm`** 并发节奏，并套用编译错误栈追踪与“3 次重试熔断”防死循环护栏。
>
> **一句话结论**：先把“只读查图、零副作用定方案、隔离写代码”三步拆清，再用限流蜂群并行推进，百万上下文才能变成稳定的工程生产力。

很多开发者把 1M 上下文当成“垃圾桶”——查日志、翻 80 个源码文件、试错 10 轮报错全塞进同一个对话里。哪怕底层有 Gated DSA，满屏废弃的报错堆栈一样会干扰后续判断。

Kimi Code 把高频研发动作拆成了三个职责清晰的子代理，再往上叠加 `/swarm` 并发调度层。

---

## 3.1 内置三剑客：`explore`、`plan` 与 `coder` 的隔离分工

| 子代理角色 | 权限边界 | 核心产出 | 为什么必须独立上下文 |
| :--- | :--- | :--- | :--- |
| **`explore`** | 严格只读（读文件、grep、查依赖） | 精炼的符号地图、调用链与影响面清单 | 吞掉几十个大文件搜索噪音，只把 1 页纸结论交回主会话 |
| **`plan`** | 零代码修改 | 分阶段改造方案、互斥目录切分与验收命令 | 在动手前把设计分歧暴露出来，避免写一半返工 |
| **`coder`** | 受控读写 + Shell 自测 | 原子化代码提交、单元测试与通过日志 | 拿到干净方案后专心实现与跑测，不被无关历史记录带偏 |

```mermaid
flowchart LR
    Req["大型重构需求"] --> Exp["explore (只读扫描全仓依赖)"]
    Exp -->|"输出精炼模块地图"| Plan["plan (划分互斥切片 + 验收断言)"]
    Plan -->|"人工确认方案"| Swarm["/swarm 并发调度 (MAX_CONCURRENCY=4)"]
    Swarm --> C1["coder-1: 模块 A"]
    Swarm --> C2["coder-2: 模块 B"]
    Swarm --> C3["coder-3: 测试与类型校验"]
    C1 --> Merge["全量构建 & 回归验收"]
    C2 --> Merge
    C3 --> Merge
```

---

## 3.2 启动 多智能体并行协作与 429 速率平滑控制

按[官方环境变量说明](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/env-vars.html)，以下设置只限制启动阶段同时运行的子代理数量，不能保证全程不超过每分钟请求或 Token 配额。遇到 429 时，还要减少批量任务并等待限流窗口恢复。

```bash
KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY=4 kimi
```

进入交互会话后，先跑 `explore` + `plan`，确认切片完全互斥后再下发 `/swarm` 指令：

```markdown
/swarm 按 plan 阶段冻结的清单并行迁移前端模块，严格遵守以下边界：
- 公共类型 `src/shared/tokens.ts` 已冻结，所有 coder 只读不改。
- Slice 1 (`src/features/auth/**`)：替换旧颜色变量并补齐 Vitest 单元测试。
- Slice 2 (`src/features/billing/**`)：替换为新 Typed SDK 并跑通 mock 集成测试。
- Slice 3 (`src/features/dashboard/**`)：迁移图表主题色并验证构建零 TypeScript 报错。
- 任意切片连续 3 次测试失败立即停止并上报根因，禁止盲目改写测试断言绕过报错。
```

### 为什么 \$0.20 缓存读取在蜂群里威力翻倍？
当 4 个并行的 `coder` 共享同一份稳定前缀（`AGENTS.md` + 冻结的 `tokens.ts` + 项目接口定义）时，后续每个并行 Worker 的重复输入都能吃满 **\$0.20/1M（90% 折扣）** 的 Prompt Caching 价格——整轮 40 个文件并行重构下来，总成本往往只相当于一顿工作餐。

---

## 3.3 终端异常自愈与防死循环硬护栏

并发开发最怕某个 `coder` 碰到棘手报错后陷入“改一行 → 报错 → 改回去 → 又报错”的死循环。把以下三条重试规则写入 `AGENTS.md`，需要强制限制时在 CI 中单独设置重试上限。

1. **错误栈三步归因**：连续出错时，必须先输出“报错根因假设 + 本次验证变量”，不得无解释直接重跑同一命令；
2. **三次失败后停止**：同一个编译或单测错误修满 3 轮仍未消失，强制挂起向人工请求决策；
3. **禁止篡改断言逃避失败**：严禁通过删测试、`@ts-ignore` 或 `|| true` 让 CI 假绿。

---

## 新手极速上手 3 步走

1. **先走三步串行闭环**：在一个真实需求上刻意按 `explore → plan → coder` 三阶段推进，体会只读探索如何让主上下文保持清爽。
2. **设置并发上限演练双切片 `/swarm`**：用 `KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY=2 kimi` 同时改造两个互不交叉的组件目录，观察合并后的 `git diff --stat`。
3. **跑全量验收**：蜂群收工后执行仓库原生全量检查（如 `npm run typecheck && npm test && npm run build`），确认零跨模块回归。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| `/swarm` 跑了一半大片 Worker 报 `429 Too Many Requests` | 并发数开太大撞上账号 RPM/TPM 上限 | 立刻收敛 `KIMI_CODE_AGENT_SWARM_MAX_CONCURRENCY=2` 或 `3`，分批推进切片 |
| 单个 Worker 把单元测试改成空跑来强行通过验收 | 未在 `AGENTS.md` 中明令禁止削弱断言，也未审阅测试 diff | 执行 `git diff -- '*.test.*' '*.spec.*'` 专审测试文件改动，打回任何删除断言或 `skip` 的提交 |
| 多个切片分别单测通过，合在一起构建报错 | 切片间隐含共享状态未在 `plan` 阶段冻结 | 由主会话先固定公共类型与导出口，再统一执行全仓 `tsc --noEmit` 定位剩余接口不匹配 |

---

---

# Ch.04 MoonViT-V2 视觉工程流：录屏诊断、Figma 还原与前端精修

> **本章解决的工程麻烦**：前端遇到“快速切换 Tab 时弹窗闪一下错位”“滚动吸顶把正文遮掉 12 像素”这类动态 Bug，写 500 字工单开发半天复现不出来；还原设计师给的复杂 Figma 稿时，光靠截图量间距、抄字号和补无障碍标签耗时一整天。
>
> **实战落地收益**：用 **Kimi K3.1 Pro（MoonViT-V2）** 跑通 **操作录屏直出修复补丁（Video-to-Fix）**，并把 **Figma MCP** 接进 Kimi Code，一次性输出高保真响应式组件与可访问性（a11y）检查清单。
>
> **一句话结论**：原生分辨率视觉编码器配合设计稿结构化 MCP，让前端交付从“肉眼对照像素猜样式”变成“看录屏定根因、读节点树生成代码”。

传统多模态模型把高清界面截图强行切成固定小图块缩放，经常把 `12px` 小字、细边框和 1 像素对齐偏差糊掉。**MoonViT-V2** 采用原生分辨率编码策略，保留高密度 UI 细节与连续视频帧时序——这在前端排障与高审美还原上优势非常直接。

---

## 4.1 录屏排障（Video-to-Fix）：告别 500 字口头描述

遇到动态交互故障，直接用系统录屏录一段 **10–30 秒** 的复现视频（建议先压到 720p/1080p、体积控制在 10MB 以内），直接交给 Kimi Code 或 OpenAI 兼容 API 进行时序定位：

```bash
# 先用 ffmpeg 压缩原始 Retina 高码率录屏，加快上传并保留清晰文字
ffmpeg -i raw-repro.mov -vf "scale='min(1280,iw)':-2,fps=4" \
  -c:v libx264 -crf 24 -an bug-repro.mp4
```

接着在 Kimi Code 终端里把录屏路径和对应组件目录一起扔给它：

```markdown
请分析 `./bug-repro.mp4` 中第 00:04 到 00:09 秒筛选抽屉闪烁跳动的原因：
1. 逐秒记录画面中 DOM 位置和滚动条状态变化；
2. 结合 `src/components/FilterDrawer.tsx` 与 `src/styles/drawer.css` 定位具体根因（重点排查过渡动画、Portal 挂载时机与滚动锁冲突）；
3. 给出最小范围修复补丁，并补一条 Playwright 回归测试防止复发。
```

通过先看真实画面、再读真实源码的两段核对，Kimi 能直接指出诸如“打开抽屉时 `body` 切 `overflow: hidden` 导致右侧 15px 滚动条突然消失，触发整页向右抖动”这类纯看代码极易漏掉的体感 Bug。

---

## 4.2 Figma MCP + 高审美前端直出：结构化节点优先于纯截图

把设计稿还原成高质量代码，**纯截图**容易丢精确字重、圆角、响应式约束和 Design Token 命名；**纯 Figma JSON** 又容易丢视觉层次感。最优解法是把两者合一：**Figma MCP 读精确节点树 + MoonViT-V2 看渲染预览图**。

确保 `~/.kimi-code/config.toml` 已挂载 Figma MCP 后，给 Kimi Code 下发结构化还原指令：

```markdown
通过 Figma MCP 读取节点 `https://www.figma.com/design/FILE_KEY/App?node-id=123-456`：
1. 先映射设计稿中的颜色、间距与字号到仓库现有的 `src/styles/tokens.css`，禁止硬编码零散 hex；
2. 用语义化 HTML（`<header>` / `<nav>` / `<main>` / `<button>`）实现组件，所有交互控件补齐 `aria-label` 与键盘焦点样式（`:focus-visible`）；
3. 保证窄屏（390px）、平板（768px）、桌面（1440px）下零横向溢出，且所有可见文本计算字号 `>= 12px`；
4. 实现完成后用本地浏览器验收并输出三视口检查结果。
```

---

## 4.3 用脚本守住前端视觉与无障碍底线

为了防止后续迭代把刚还原好的页面改回“小字模糊、对比度不足、移动端撑爆”，在仓库 `package.json` 中固化一条轻量 Playwright 验收脚本（`scripts/check_ui_a11y.mjs`）：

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
      .filter((img) => img.offsetParent !== null && !img.getAttribute("alt"))
      .length;
    const unlabeledButtons = [...document.querySelectorAll("button")]
      .filter((b) => b.offsetParent !== null && !b.textContent?.trim() && !b.getAttribute("aria-label"))
      .length;
    return { overflow, missingAlt, unlabeledButtons };
  });
  console.log(vp.name, res);
  if (res.overflow > 0 || res.missingAlt > 0 || res.unlabeledButtons > 0) failed = true;
}

await browser.close();
process.exit(failed ? 1 : 0);
```

---

## 新手极速上手 3 步走

1. **跑一次 Video-to-Fix**：把你项目里一个偶发样式跳动录 15 秒压缩成 MP4，喂给 Kimi Code 定位根因并验证修复补丁。
2. **用 Figma MCP 还原一个复杂卡片**：先要求映射现有 CSS Token，再生成组件代码，核对是否消灭了多余的魔法数字。
3. **接入 CI 门禁**：把 `check_ui_a11y.mjs` 挂入 PR 检查，自动拦截移动端溢出、缺失 `alt` 和无标签图标按钮。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| 投喂 4K Retina 录屏后响应极慢或超出单请求体积 | 原始 `.mov` 码率高达 50MB+ 且帧率 60fps | 先用 `ffmpeg` 降到 `1280px` 宽 + `4 fps` + `-an` 去音轨，文件瞬间缩小 20 倍且文字清晰 |
| Figma 还原出来桌面端一模一样，手机端全挤在一起 | 只按桌面端固定像素 `width: 480px` 写死，未把 Figma Auto Layout 转成弹性 Grid/Flex | 规则中要求所有容器使用 `max-width` + `width: 100%` + `minmax(0, 1fr)`，并在 `390px` 视口强制验收 |
| 生成的纯图标按钮被无障碍审计报严重错误 | 用了 `<div onClick>` 代替 `<button>`，且未加 `aria-label` | 强制使用原生 `<button type="button" aria-label="...">`，保留键盘 `Tab` 与 `Enter` 聚焦可用性 | ---

---

# Ch.05 金融投研与量化工程实战：百万 Token 财报审计与自动建模

> **本章解决的工程麻烦**：传统 RAG 把一份 200 页上市公司 10-K 年报切成几百段碎片塞进向量库，结果“利润表主数据”和“附注 14 里的商誉减值说明”被切散，模型要么漏掉关键口径变更，要么直接心算加减把毛利率算错 3 个百分点。
>
> **实战落地收益**：利用 **Kimi K3.1 Pro 1M 原生窗口 + Prompt Caching（\$0.20/1M）** 整本吞吐多期财报与行业研报，建立 **“模型负责提取带页码结构化科目 → Python 沙盒负责全部计算与 Excel 公式输出”** 的零算术幻觉金融工程管线。
>
> **一句话结论**：严肃金融投研绝不让大模型心算数字；让 K3.1 Pro 在百万上下文里做全量口径对齐与异常线索发现，把所有加减乘除和回测交给确定性 Python 代码。

金融投研之所以长期是 AI 应用的深水区，原因就两个字：**容错率为零**。写周报差个形容词没人追究，但投资备忘录里把自由现金流（FCF）算错一位小数、把 Non-GAAP 调整项和 GAAP 净利混在一起，整份报告的公信力当场归零。

Kimi K3.1 Pro 的 1M 窗口配合 **90% 缓存读取折扣**，让“整本装入多期完整财报 + 多轮追问验证”在经济上第一次打平了切片 RAG，从根本上消除了跨页附注丢失问题。

---

## 5.1 百万上下文整本财报审计：告别碎片化 RAG 漏检

当你需要横向对比一家公司连续 3 年的 10-K 年报（或 3 家同业竞争对手的同期季报）时，总文本量通常在 **250K–600K Token** 之间——正好轻松装进 K3.1 Pro 的 1M 窗口，且第一轮装载建立缓存后，后续 10 轮多维追问的输入成本全部按 **\$0.20 / 1M Token** 结算。

```mermaid
flowchart LR
    Filings["3 年 10-K / 年报完整全文 (350K Tokens)"] --> Cache["K3.1 Pro 1M 窗口 (前缀缓存 $0.20/1M)"]
    Cache --> Extract["步骤 1: 结构化抽取科目 + 原文页码/附注锚点"]
    Extract --> Verify["步骤 2: verify_citations.py 原文核验"]
    Verify --> Py["步骤 3: Python 沙盒执行比率计算、三表勾稽与回测"]
    Py --> Out["输出带公式 .xlsx 与风险归因简报"]
```

关键工程原则：**把抽取和计算拆成两阶段**。第一步只让 K3.1 Pro 输出严格的 JSON 原始科目（附带货币单位、口径标注与原文出处句），绝对不在这一步让它直接报出“同比增速”或“ROIC”。

---

## 5.2 确定性三表勾稽与异动归因引擎（Python 实战）

拿到 K3.1 Pro 抽取并经过原文引用校验的 JSON 后，立刻交给确定性 Python 脚本做勾稽检查（资产 = 负债 + 所有者权益）、毛利率/净利率/自由现金流计算以及同比异动报警。

下面是一段零外部复杂依赖、可直接运行的财务勾稽与异动扫描脚本（`scripts/financial_audit.py`）：

```python
#!/usr/bin/env python3
import json
import sys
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
    report = []
    alerts = []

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
            rev_growth = (cur.revenue - prev.revenue) / prev.revenue if prev.revenue else 0.0
            rec_growth = (cur.receivables - prev.receivables) / prev.receivables if prev.receivables else 0.0
            row["revenue_yoy_pct"] = round(rev_growth * 100, 2)
            row["receivables_yoy_pct"] = round(rec_growth * 100, 2)
            if rec_growth - rev_growth > 0.15:
                alerts.append(
                    f"[{cur.period}] Receivables growth ({rec_growth:.1%}) outpaced revenue growth ({rev_growth:.1%}) by >15pp — inspect credit policy / channel stuffing."
                )
        report.append(row)

    return {"metrics": report, "alerts": alerts}

if __name__ == "__main__":
    sample = [PeriodMetrics("FY2024", 1200.0, 540.0, 260.0, 75.0, 2100.0, 950.0, 1150.0, 180.0),
        PeriodMetrics("FY2025", 1380.0, 648.6, 215.0, 90.0, 2420.0, 1140.0, 1280.0, 255.0),]
    print(json.dumps(analyze_periods(sample), indent=2, ensure_ascii=False))
```

当脚本抓出 `Receivables growth (+41.7%) outpaced revenue growth (+15.0%)` 这类硬警报后，再带着这个精确问题回到已经缓存好全文的 K3.1 Pro 会话里追问管理层讨论与分析（MD&A）和应收账款账龄附注——**只花几分钱缓存费，就能拿到分析师级别的深度归因。**

---

## 5.3 带动态公式的 Excel 模型交付

金融客户最反感“只给死数字的表格”。让 Kimi Code 用 `openpyxl` 生成财务模型时，在 `AGENTS.md` 里写死两条红线：
1. **原始假设区与计算区物理分离**：原始抽取数字标蓝字写死，所有合计、增长率、折现现金流（DCF）单元格必须写入真实 Excel 公式（如 `=SUM(B4:B8)`、`=(C10-B10)/B10`），严禁写入算好的静态浮点数；
2. **输出前执行公式重算核验**：用 LibreOffice headless 或脚本校验零 `#REF!`、`#DIV/0!`、`#VALUE!` 错误后再交付客户。

---

## 新手极速上手 3 步走

1. **跑通勾稽演示**：直接运行 `python3 financial_audit.py`，观察它如何自动捕捉应收账款增速远超营收增速的风险警报。
2. **整本装载一次真实年报**：挑一家上市公司的公开 10-K 文本，通过 `kimi-k3.1-pro`（开启 `prompt_caching`）只抽取原始科目 JSON 与附注原文句，再用 [verify_citations.py](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/verify_citations.py) 核验引用真实性。
3. **联调公式导出**：让 Kimi Code 基于核验后的 JSON 用 `openpyxl` 生成带真实公式的 3 年对比模型，并核查打开后零报错。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| 同比数据差了整整 1000 倍 | 一份报表单位是 `in thousands`，另一份是 `in millions`，抽取时漏提单位字段 | 在抽取 Schema 中强制加入 `unit_multiplier`（`1` / `1000` / `1000000`）与 `currency`，由 Python 统一归一化后再对比 |
| 模型把非经常性收益算进了核心经营利润 | 未在提示词中要求区分 GAAP 与 Non-GAAP 口径，也未抽取附注调节表 | 显式声明分别抽取 `gaap_operating_income` 与 `non_gaap_adjustments[]`，并在 Python 端核对加总是否相等 |
| PDF 转文本后财报数字列全错位串行 | 用了劣质纯文本 PDF 提取器丢失了表格列对齐 | 改用保留表格结构的 Markdown/HTML 解析器（如 MinerU / Docling）或直接配合 MoonViT-V2 对关键财务页做视觉校对 | ---

---

# Ch.06 法律合规与生物医药实战：超长文献交叉推理与零幻觉引用校验

> **本章解决的工程麻烦**：法务审查一份 120 页并购主协议加 6 份附件时，第 3 条赔偿上限和附件四的例外条款互相打架，人工翻漏一条就是百万级敞口；临床科研交叉比对几十篇试验方案和不良反应报告时，大模型偶尔编造一段“听起来很像真的”参考文献，直接毁掉整份综述。
>
> **实战落地收益**：建立 **法律合规（条款冲突扫描）+ 生物医药（跨文献证据链）** 的长上下文工程架构，掌握 K3 与 K3.1 Pro 混合路由技巧，并落盘配套零依赖脚本 `verify_citations.py` 对每一条模型结论做**原文逐字引用核验**。
>
> **一句话结论**：在法律与医药领域，没有原文逐字锚点支撑的 AI 结论等于零；把大模型当“高通量线索发现引擎”，把确定性字符串/索引脚本做成发版前的零幻觉拦截闸。

法律与生物医药有两个共同工程特征：**文档极长、跨文件隐蔽矛盾极多、对编造事实的容忍度绝对为零。**

靠“请在提示词里写上‘不要编造’”解决不了合规风险。真正能交付给律所合伙人或药企临床团队的系统，必须在程序层把每一条发现锁死到原文字符。

---

## 6.1 法律与税务尽调：跨合同冲突扫描与混合路由

企业并购或跨境合规审查时，风险很少孤立藏在某一句话里，而是藏在“主合同第 8.2 条定义了广义关联方，但补充协议附件 B 悄悄把某境外子公司排除在外”这种跨页联动里。

Kimi K3.1 Pro 1M 窗口允许一次性装载全套交易文件（MSA + DPA + 补充协议 + 历史往来函），配合 **K3 与 K3.1 Pro 混合路由** 效果更稳：
- **精确法条 / 定义词全量召回**：对强依赖逐字条文比对的既有合规模板，可先用精确正则/索引加 `kimi-k3` 扫描全部定义项；
- **复杂跨条款逻辑推演与风险评级**：交给 `kimi-k3.1-pro`（\$2/\$10，缓存读 \$0.20）分析条款互相覆盖关系，并强制输出结构化 JSON（每条结论必须附带至少 12 个字符的 `quote` 原文逐字摘录）。

---

## 6.2 生物医药与临床文献交叉证据链

医药研发团队在立项调研、药物警戒（Pharmacovigilance）和临床方案设计阶段，往往要同时交叉比对数十篇 PDF 论文、FDA 审评报告与试验入排标准。

借助 K3.1 Pro 在长上下文科研交叉推理（如 *BioMysteryBench* 基准）上的高召回表现，可以搭建三步证据链管线：
1. **结构化文献入库**：统一抽取每篇文献的样本量（`n`）、给药剂量、终点指标（Primary Endpoint）、不良事件（AE）及对应页码/段落原文；
2. **跨文献矛盾扫描**：在 1M 窗口中横向比对不同试验的入排标准差异与相互矛盾的次要终点结果；
3. **人工专家仲裁队列**：系统绝不直接下临床结论，只输出带原文高亮锚点的“证据矩阵 + 冲突清单”，供医学事务专家快速复核签字。

---

## 6.3 零幻觉硬门禁：`verify_citations.py` 原文逐字拦截

只要你的工作流涉及金融、法律或医药，务必在模型输出和最终报告渲染之间插一道**确定性原文核验脚本**。

配套套件中的 [examples/kimi-k3-kit/scripts/verify_citations.py](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/verify_citations.py) 不依赖任何第三方库，自动对 JSON 报告里每一条 `{claim, quote}` 做空白归一化逐字匹配——只要出现哪怕一条编造或改写过字眼的引用，脚本立刻输出失败清单并以退出码 `2` 阻断下游导出：

```bash
# 1. 运行内置正反例自测（验证真引用放行、编造引用拦截）
python3 examples/kimi-k3-kit/scripts/verify_citations.py --self-test

# 2. 在真实尽调/文献流水线中作为发版前门禁运行
python3 examples/kimi-k3-kit/scripts/verify_citations.py \
  --source filings/acquisition_msa.txt \
  --report outputs/kimi_risk_findings.json
```

如果脚本返回退出码 `2`，程序自动把失败条目列表退回给已经缓存了全文的 K3.1 Pro 会话要求“重新定位原文逐字片段，若原文确无此表述则删除该条结论”，最多重试 2 轮后仍不通过则标记为 `UNVERIFIED_NEEDS_HUMAN` 交由人工仲裁。

---

## 新手极速上手 3 步走

1. **跑通零幻觉核验自测**：执行 `python3 examples/kimi-k3-kit/scripts/verify_citations.py --self-test`，确认输出中 `pass_case.status === "PASS"` 且 `fail_case.status === "BLOCKED_UNVERIFIED_CITATIONS"`。
2. **用一份脱敏合同实战**：把一份公开 SaaS 服务条款（ToS）喂给 `kimi-k3.1-pro`，要求仅按 `[{"claim": "...", "quote": "..."}]` 格式提取解约、责任上限与数据归属条款，再跑 `verify_citations.py` 验证 100% 逐字命中。
3. **建立人工复核分级**：把风险分为 `High（强制人工签字）`、`Medium（抽检）` 与 `Unverified（自动隔离）`，永远不让未校验文本直出给终端客户。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| 模型明明看对了条款，却被 `verify_citations.py` 判失败 | 模型习惯用省略号 `...` 拼接不连续的两句话，或把英文直引号改成了弯引号 | 在 Prompt 中明确规定 `quote` 必须是原文中连续无删节的子串（禁用 `...`），并在归一化函数里统一标点编码 |
| 扫描 PDF 合同里的数字和条款大面积乱码 | 扫描件未经高质量 OCR，直接抽文本丢失了印章盖住或分栏文字 | 先经高精度表格/文档 OCR 管线转结构化 Markdown，或把关键签署页直接用 MoonViT-V2 视觉核验 |
| 律所或医院法务拒绝把真实合同上传至公有云 API | 客户受数据出境、保密协议或 HIPAA/等保约束 | 直接切至第 9 章的 **K3.1 Pro / K2.5 开源权重内网离线部署方案**，数据全程不出客户机房 | ---

---

# Ch.07 Kimi PPT 实战 · 把 12 份试用反馈做成四页评审稿

团队只有一次打样机会。设计师想缩小台灯底座，工程师想调松转轴。十分钟评审结束时，大家要回答一个问题，**下一轮先验证哪个改动？**

本章用一组模拟数据做一份四页 PPT。先看最容易出错的第 2 页，再写整份稿。第 3 页先留出样机位置，到[第 8 章](/kimi/ch08_3d_make_blender_freecad)补一张同视角对比图。

## 7.1 先核对第 2 页的数字

每行代表一名试用者。后三列依次表示底座占地方、转轴偏紧、灯光刺眼。1 表示提到，0 表示未提到。可以多选，P12 三项都没选，也要计入样本。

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

**12 人共勾选 16 次**。其中 8 人提到底座，5 人提到转轴，3 人提到眩光。横向条形图从 0 起，横轴表示人数。若按 8 ÷ 16 画饼图，读者很容易把「占全部勾选的一半」读成「一半的人嫌底座大」。

试着去掉 P08 对底座的勾选。标题里的 8 应变成 7，总勾选数从 16 变成 15，样本仍是 12 人。练习后恢复原始数据。

[在书中练习并下载 CSV](https://book.pmer.cn/kimi/ch07_kimi_slides_decks#chart)


## 7.2 从大纲到四页评审稿

打开 [Kimi PPT](https://www.kimi.com/slides)，或在 Kimi 首页输入框下方选择「PPT」。把上面的 CSV 连同下方要求粘贴到输入框。已有团队模板时上传 PPTX，说明要沿用的母版和页脚。没有模板时，这份含图表的稿件可以先用「智能布局」。文字为主的周报可以试「经典模板」。

```text
给产品、设计和硬件负责人准备十分钟评审。只用随附的模拟数据。
先返回四页大纲，逐页写一个结论式标题、证据和呈现方式，等我确认。
每行一个人，base 指底座占地方，hinge 指转轴偏紧，glare 指灯光刺眼。
先算唯一样本数和各列人数。每人可以多选，全零行也计入样本。
第 1 页提出打样建议，第 2 页按人数画横向条形图。
第 3 页比较缩小底座和调松转轴两条路线，留出样机图位置。
第 4 页写明下一次评审要带回什么证据。成本、排期未知，写待估。
```

拿到大纲，先检查有没有把「提到次数最多」写成「一定最值得做」。这组数据没有严重程度、改造成本和安全测试结果。下面是一份可以拿来比对的参考稿。

| 页 | 可以直接用的标题 | 画面与讲法 |
| --- | --- | --- |
| 1 | 建议先试小底座，今天只决定打样顺序 | 展示一个决策问题。若转轴已影响正常使用，优先级要重排。 |
| 2 | 12 人中有 8 人嫌底座占地方 | 三条横条标 8、5、3。脚注写「模拟试用，多选，12 人」。 |
| 3 | 缩底座要测稳定性，松转轴要测能否停住 | 左侧预留 A、B 底座俯视图，右侧列转轴调松后灯头下垂的风险。 |
| 4 | 先做一组对照样机，再决定是否替换 | 设计提供尺寸图，工程记录稳定性测试，产品复测桌面占用感受。 |

确认后发送「按这四页生成 16∶9 演示稿。沿用模板，每页保留一个标题。第 2 页用可编辑图表，第 3 页保留图位。所有未经验证的效果都写成待验证问题」。如果手头只有旧汇报截图，可以先让 Kimi 重建一页，试改标题和数据后再决定是否沿用。

## 7.3 只改一页，再验收导出的 PPTX

先保存初稿。选中第 2 页的文字或图表可直接编辑，涉及标题、图表、脚注多处联动时，在该页加批注或继续对话。下面模拟一次临时纠错。

```text
只改第 2 页。P08 的 base 从 1 纠正为 0，保留该试用者。
标题改成「12 人中有 7 人嫌底座占地方」。条形图改为 7、5、3。
横轴保持 0 到 12，标人数。脚注保留样本数和多选说明。
列出修改项。第 1、3、4 页的文案、版式、页脚都不要动。
```

1. **查联动**。对照初稿看缩略图，检查其他三页是否被改。改动后的第一条应占横轴的 7/12。若导出的图与标题不一致，先检查图表数据表。
2. **查可编辑性**。导出 PPTX，用 PowerPoint 打开副本。选中图表试用「编辑数据」，把 7 改回 8，观察横条是否跟着变长，再手动把标题改回 8。若只能选中一张图片，用原始计数重建条形图。标题能改，不能证明图表也能改。
3. **查现场效果**。在会场电脑上放映，确认中文标题、脚注和图例没有挤出边界。用恢复到 8、5、3 的版本继续做第 8 章，留一份 PDF 供离线放映。

## 7.4 每周复用同一套核对方法

把原始数据保存为 `lamp.csv`，将下面的脚本保存为 `build_deck_brief.py`。在同一目录执行 `python3 build_deck_brief.py`。它会生成一份可粘贴到 Kimi 的 `deck_brief.md`。保留上周主题和版式，每周用新文件替换输入即可。

```python
import csv
from pathlib import Path

def build_deck_brief(source, output):
    labels = {"base": "底座占地方", "hinge": "转轴偏紧", "glare": "灯光刺眼"}
    with Path(source).open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    ids = [(row.get("id") or "").strip() for row in rows]
    if not ids or "" in ids or len(set(ids)) != len(ids):
        raise ValueError("需要非空且唯一的试用者编号")
    if any(r.get(k) not in ("0", "1") for r in rows for k in labels):
        raise ValueError("三项反馈只能填 0 或 1")
    counts = {k: sum(int(r[k]) for r in rows) for k in labels}
    lines = [f"模拟试用 · {len(ids)} 人，多选，共 {sum(counts.values())} 次勾选",
             f"横向条形图，人数轴固定为 0 到 {len(ids)}。"]
    for key in sorted(counts, key=counts.get, reverse=True):
        lines.append(f"- {labels[key]} · {counts[key]} 人")
    Path(output).write_text("\n".join(lines) + "\n", encoding="utf-8")

build_deck_brief("lamp.csv", "deck_brief.md")
```

**再试一次**。把 P12 的编号改成 P11，脚本应拒绝重复编号。修复后将 P08 的 `base` 改为 0，重新运行，确认输出的三个数字与第 7.3 节的改稿要求一致。脚本只整理数据，不会上传文件。

进一步阅读 [Kimi PPT 用户指南](https://www.kimi.com/academy/slides-intro) · [创作模式选择](https://www.kimi.com/help/ppt/ppt-creation-mode) · [PMER 的 Kimi PPT 快速练习](https://pmer.cn/ai/tools/kimi/#ppt)

---

# Ch.08 网页版 3D Make 实战 · 做一盏能折叠的台灯

[第 7 章](/kimi/ch07_kimi_slides_decks)的评审稿里，12 人中有 8 人嫌底座占地方。会上有人问「直径从 18 厘米缩到 14 厘米，桌上到底能空出多少地方？」这次做一个**能切换方案的网页**。先用俯视图比较占地，再转到侧面检查折叠动作。

## 8.1 先选「3D 网页」，再描述动作

打开 [Kimi 网页版 3D Make](https://www.kimi.com/make3d)，也可以从首页侧栏或输入框下方进入。点「选择类型」，按用途决定交付形式。

| 选择 | 适合用来做什么 | 先检查什么 |
| --- | --- | --- |
| 3D 网页 | 给评审人切换底座、旋转视角、拖动灯臂 | 交互是否有效，手机上能否操作 |
| 3D 建模 | 继续修改灯罩比例或转轴结构 | 说明需要的格式，在目标软件里试开并核对尺寸 |
| 3D 打印 | 准备样件文件 | 在切片软件检查单位、壁厚、连接与设备兼容性 |

本例选「3D 网页」。若有草图，点「+」上传，把底座圆心、转轴和灯头标出来。没有草图可直接粘贴以下要求。生成和修改会消耗额度，先做能比较的简模，再决定是否细化材质。

```text
为硬件评审做一个折叠台灯交互网页。用浅灰桌面，每格 2 厘米。
深蓝支柱，橙色转轴离桌面 15 厘米。灯臂长 14 厘米，末端为暖白灯罩。
圆形底座 A 直径 18 厘米，B 直径 14 厘米。默认 A，灯臂相对竖直方向为 45°。
切换 A/B 只改底座直径和面积读数。保持圆心、标尺、相机和灯臂角度。
拖动旋转视角，滚轮或双指缩放。滑块从 15° 到 105°，灯臂绕转轴转动。
提供正交俯视和复位。复位恢复 A、45° 和初始视角。手机控件放在画面下方。
```

## 8.2 先在书里试一遍

下面是蓝皮书自制的交互参照，方便对照 Kimi 的生成结果。先点「俯视」，切换 A、B，再点「复位」并拖动滑块。**保存 PNG** 可以把当前视角带回评审稿。


如果在读 PDF，可以打开[在线样机](https://book.pmer.cn/kimi/ch08_3d_make_blender_freecad#lamp)，也可以在方格纸上画两个同心圆。每格代表 2 厘米，A 的直径跨 9 格，B 跨 7 格。两侧各收进 1 格。

| 操作 | 通过条件 | 出错时先查 |
| --- | --- | --- |
| 切俯视，A 换成 B | 直径从 9 格变成 7 格，格子本身一样大 | 相机是否自动缩放，半径是否误用了直径 |
| 先拖到 75° 再切换底座 | 仍显示 75°，灯臂和转轴都留在原位 | 切换时是否重建了整个场景 |
| 侧面拖到 15° 和 105° | 转轴固定，灯头沿圆弧移动 | 旋转中心是否放在灯臂中点 |
| 手机缩放、拖滑块再复位 | 操作滑块时相机不动，复位恢复 A 和 45° | 触摸事件是否同时交给画布和滑块 |

## 8.3 修好一次错误，把图放回 PPT

假设两张截图里的底座看起来一样大，先数格子。如果都占 9 格，查尺寸参数。如果分别是 9 格和 7 格，但截图中两个圆几乎一样大，检查相机和截图裁剪。给 Kimi 的下一条要求可以写得很具体。

```text
只修复切换底座时画面跳动的问题。保留灯臂角度、颜色和所有控件。
使用同一台正交相机、固定的视口和网格。只更新底座，不要重新居中或自动适配。
俯视时 A 应跨 9 格、B 跨 7 格。切换前后中心点和每格的像素宽度都应相同。
```

只比较圆形底座的投影。A 的半径是 9 厘米，B 是 7 厘米。可以用 Python 独立核算页面上的数字。

```python
from math import pi
a, b = (pi * (d / 2) ** 2 for d in (18, 14))
print(f"A {a:.1f} cm² | B {b:.1f} cm²")
print(f"{a-b:.1f} cm² | {(1-b/a):.1%}")
```

输出应为 254.5 和 153.9 平方厘米，相差约 100.5 平方厘米，减少约 **39.5%**。用未四舍五入的面积相减。若先把两项保留一位小数再相减，得到的会是 100.6。

1. 复位后点「俯视」，分别保存 A 和 B。两张图保持等宽，别单独裁去留白。
2. 回到第 7 章的第 3 页，上传两图，要求「仅替换左侧图位。标明 A 直径 18 厘米、B 直径 14 厘米。保留右侧转轴风险和其他页面」。
3. 推荐图注为「B 的圆形底座占地约少 39.5%，抗倾倒表现待实测」。这个比例不代表整张桌面节省了 39.5%，也不能推出灯具稳定性。现场网页打不开时，仍可用这两张图完成讲解。

## 8.4 进阶练习 · 检查转轴与离线模型

如果拿到了 Three.js 源码，先找转轴节点。只让灯臂和灯头跟随转轴旋转。以 Y 轴向上、灯臂初始竖直为例，转轴在 (0, 15, 0)，灯头相对转轴的局部坐标是 (0, 14, 0)。绕 Z 轴转动时，灯头到转轴的距离应恒为 14。下面的代码可以独立用 Node.js 运行，核对关键帧坐标。

```js
for (const degrees of [15, 45, 75, 105]) {
  const theta = degrees * Math.PI / 180
  const x = 14 * Math.sin(theta)
  const y = 15 + 14 * Math.cos(theta)
  console.log(degrees, x.toFixed(2), y.toFixed(2), Math.hypot(x, y - 15).toFixed(2))
}
```

### 用 Blender 批量出预览图

要在同一相机下渲染静态图，可以先用下面的独立地形示例验证本机渲染环境。保存为 `blender_scene_check.py`，在空目录执行 `blender --background --python blender_scene_check.py`。确认生成 `preview_render.png` 后，再用自己的场景替换地形。比较不同版本时保留同一机位和分辨率。

```python
# blender_scene_check.py — 无头构建基础地形+水体+太阳光并输出渲染预览
# 运行命令: blender --background --python blender_scene_check.py
from pathlib import Path
import bpy
import math

bpy.ops.wm.read_factory_settings(use_empty=True)

# 1. 创建程序化微地形平面
bpy.ops.mesh.primitive_grid_add(x_subdivisions=48, y_subdivisions=48, size=12.0, location=(0, 0, 0))
terrain = bpy.context.active_object
terrain.name = "CanyonTerrain"
for v in terrain.data.vertices:
    x, y = v.co.x, v.co.y
    canyon = abs(x) * 0.45
    ripple = 0.25 * math.sin(x * 1.1) * math.cos(y * 0.9)
    v.co.z = max(-0.4, canyon + ripple - 1.2)

# 2. 创建水面平面
bpy.ops.mesh.primitive_plane_add(size=12.0, location=(0, 0, -0.25))
water = bpy.context.active_object
water.name = "StreamSurface"

# 3. 布置主光与相机
bpy.ops.object.light_add(type="SUN", location=(6, -6, 10))
sun = bpy.context.active_object
sun.data.energy = 3.5
sun.rotation_euler = (math.radians(48), math.radians(15), math.radians(32))

bpy.ops.object.camera_add(location=(0, -9.5, 4.2), rotation=(math.radians(68), 0, 0))
bpy.context.scene.camera = bpy.context.active_object

# 4. 渲染低采样快速审图 PNG 供 MoonViT-V2 视觉核验
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.render.resolution_x = 960
scene.render.resolution_y = 540
scene.render.filepath = str(Path.cwd() / "preview_render.png")
bpy.ops.render.render(write_still=True)
```

### 用 FreeCAD 预检参数

另一个练习来自[配套叶轮脚本](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/freecad_turbine_blade.py)。进入示例仓库根目录，使用普通 Python 先检查参数。12 片叶片的角度间隔应为 30°，改成 16 片后应为 22.5°。

```bash
python3 examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --dry-run --blades 12 --hub-radius 28 --outer-radius 85 --pitch-deg 28

# 以下两项需要 FreeCAD 环境
freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.step

freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.stl
```

`--dry-run` 只计算参数。需要实体文件时再在支持 FreeCAD Python 模块的环境中导出 STEP 或 STL。切片前另查实体闭合、厚度和装配间隙。

进一步阅读 [3D Make 官方教程](https://www.kimi.com/academy/3d-tutorial-no-cta) · [PMER 的网页样机练习](https://pmer.cn/ai/tools/kimi/#make3d)

---

# Ch.09 政企合规与商业化落地：vLLM / SGLang 私有化部署与垂直 Agent 产品化

> **本章解决的工程麻烦**：拿到银行、律所、三甲医院或大型制造业的高客单价大单，客户一句话就能把闭源公有云方案否决——“核心合同、病历和 CAD 图纸绝对不能出内网”；或者自己上线了垂直 SaaS，却被客户质疑只是随时可能断供的公有云套壳。
>
> **实战落地收益**：掌握基于 Hugging Face 开源权重的 **vLLM / SGLang 私有化部署拓扑**（区分中小团队 K2.5 轻量集群与大型机构 K3.1 Pro 多机 MoE 集群），并给出一套“**百万字审计 + 自动建表 + 原生 `.pptx` 交付**”的高毛利垂直工作台变现架构。
>
> **一句话结论**：开源权重给你的不仅是低推理成本，更是打进政企与强监管行业的一张入场门票——同一个 OpenAI 兼容代码库，公有云卖 SaaS，内网卖私有化部署授权。

在四大主流编程智能体家族里，OpenAI、Anthropic 和 Google 的旗舰模型均为纯闭源 API；**Kimi K3 / K3.1 Pro 是唯一同步开放旗舰 MoE 权重且原生带 1M 上下文与视觉能力的选手**。

这带来一条极具杀伤力的商业路径：**“一套代码，两种卖法”**——中小客户走云端多租户 SaaS（调用 Moonshot API，享受 \$2/\$10 与 \$0.20 缓存高毛利），大客户走内网私有化交付（部署到客户自有 GPU 集群，按年收软件授权与实施服务费）。

---

## 9.1 开源权重私有化选型：vLLM / SGLang 部署架构

在规划内网 GPU 集群前，先按客户预算与实际模型体量实事求是地分级（切勿拿消费级单卡硬扛 2.8T MoE）：

| 客户规模与算力预算 | 推荐开源基座 | 典型部署形态 | 适用业务场景 |
| :--- | :--- | :--- | :--- |
| **大型金融机构 / 央国企 / 云厂商专有区** | **Kimi K3.1 Pro**（~2.8T MoE / FP8 量化权重） | 多节点 H200 / B200 集群 + **vLLM / SGLang**（TP + EP 专家并行 + Prefix Caching） | 全行级投研审计、百万字合规与跨仓库内部编程中台 |
| **中型律所 / 研发中心 / 区域医院** | **Kimi K2.5** 或领域微调版 | 单机 8×H100 / H20 + **SGLang / vLLM** | 部门级合同审查、病历结构化与内部知识库问答 |
| **无自建 GPU 但要求数据不入公网** | 专属 VPC 托管端点（云上隔离实例） | 客户云账号内按小时拉起专用推理实例 | 阶段性并购尽调项目、年度审计高峰期弹性扩容 |

> **授权合规提醒**：上线商业产品前，务必核对 Hugging Face 上 `moonshotai/` 对应仓库当日的 **Open-Weights License 条款**（重点核查高营收/大月活场景的署名与商用边界），保留完整合规备案记录。

以下是使用 **vLLM** 启动兼容 OpenAI `/v1/chat/completions` 接口、并开启前缀缓存与工具调用解析的标准内网启动模板（以实际拉取的本地权重路径与集群并行度为准）：

```bash
# 私有化内网推理网关启动示例（按集群实际 GPU 数量调整 --tensor-parallel-size / --data-parallel-size）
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

以下[供应商与模型配置](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/providers.html)对应上面本机 8000 端口的服务。先检查模型名和服务端长度上限，内网部署时按实际地址调整。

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

## 9.2 封装高客单价垂直工作台：三件套组合拳

单卖一个“长文档聊天框”在 2026 年已经卖不出溢价。把本书第 5、6、7 章的能力拧成一条**端到端结果交付流水线**，客单价可以直接从 \$20/月跃升到 \$299–\$2,000/月（或私有化年费）：

```mermaid
flowchart LR
    In["客户丢入 30 份 PDF / 合同 / 财报"] --> Step1["K3.1 Pro 1M 窗口抽取结构化 JSON"]
    Step1 --> Step2["verify_citations.py 逐字引用零幻觉校验"]
    Step2 --> Step3["Python 沙盒生成带公式 .xlsx 勾稽表"]
    Step3 --> Step4["编译输出原生可编辑 .pptx 汇报稿"]
```

三个定价与留存支点：
1. **按交付案件 / 席位收费，不按 Token 暴露底层价**：向客户交付的是“一份经过逐字引用核验的并购尽调包（含 Excel + PPT）”，客户愿意按案件付 \$500–\$2,000，而非计较底层花了 \$0.80 的算力；
2. **审计留痕即壁垒**：把每次抽取的原文锚点、校验日志、人工签字记录全部存入不可篡改审计表，满足金融/医疗内审刚需；
3. **云端试用 → 私有化升单**：先用公开脱敏样本在云端 SaaS 让客户 10 分钟看到效果，谈妥后无缝交付 Docker / Helm 镜像接入客户内网推理集群。

---

## 新手极速上手 3 步走

1. **验证 OpenAI 兼容层零耦合**：把你的垂直工作台后端改造成只读取 `LLM_BASE_URL`、`LLM_API_KEY`、`LLM_MODEL` 三个环境变量，确认无需改代码即可在 Moonshot 官方 API 与本地测试网关之间秒切。
2. **压测前缀缓存收益**：对同一批 200K Token 合同反复发起 5 个不同维度的审计请求，记录开/关 `--enable-prefix-caching` 前后的首字延迟（TTFT）与吞吐对比。
3. **打包最小可交付 Demo**：串联 `抽取 JSON → verify_citations.py → financial_audit.py → deck_brief.md` 跑通一条全链路样本，直接拿着成套产物（JSON + 审计表 + PPT）去见第一批种子 B 端客户。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| 私有化集群拉起 1M 上下文后显存瞬间 OOM 崩溃 | `--max-model-len` 直接拉满 1M 但 KV Cache 显存与并发槽位估算不足 | 先按实际业务分布设 `--max-model-len 262144` 并启用 FP8 KV Cache 与 `--gpu-memory-utilization 0.90`，再按实测并发逐步上调 |
| 客户内网安全扫描报出出网外连告警 | 容器启动时试图从 Hugging Face Hub 在线下载 tokenizer 或依赖脚本 | 提前在内网制品库完整落盘模型权重、tokenizer 与离线容器镜像，运行时设置 `HF_HUB_OFFLINE=1` 彻底断网验证 |
| 工具调用在私有化 vLLM 上返回纯文本而非 `tool_calls` | 启动参数漏加 `--enable-auto-tool-choice` 或 `--tool-call-parser` 与模型版本不匹配 | 核对所用 vLLM/SGLang 版本与 K3.1 Pro 官方模型卡推荐的 parser 名称，并用单条函数调用 curl 验收后再接入 Kimi Code |

---

---

# Ch.10 2026 前沿瞭望：四模型混合军团协同策略与官方情报追踪

> **本章解决的工程麻烦**：把四本蓝皮书全读完之后，反而容易陷入选择困难——同一个真实业务项目里，到底应该押注一家全家桶，还是混用多款智能体？混用时又怎么防止规范打架、成本失控、团队认知分裂？
>
> **实战落地收益**：拿走一套面向 2026–2027 年的**「四模型混合军团」实战分工蓝图**，用一份根目录 `AGENTS.md` 统管四套工具，并附带 `@Kimi_Moonshot` 及四大厂商官方一手核对清单。
>
> **一句话结论**：成熟工程团队不搞模型宗教信仰；用统一 `AGENTS.md` 锁死项目边界，在每个环节调用单位性价比和工程确定性最高的那一款智能体。

走到这里，《AI 编程实战蓝皮书》四部曲——**Codex · Claude · Gemini · Kimi**——全部拼图已经合拢。

回看这四本书，每一家工具在 2026 年底都进化出了清晰不可替代的护城河。真正高产出的一人公司或精锐研发团队，早已不再争论“谁是世界第一模型”，而是像调度不同专业工程师一样，把四者按阶段拼成一条混合流水线。

---

## 10.1 终局打法：用一份 `AGENTS.md` 指挥四模型混合军团

记住这条最省心的跨工具底座约定：**把所有项目硬边界统一写在仓库根目录 `AGENTS.md`**（Codex、Gemini Antigravity、Kimi Code 原生读取，Claude Code 只需在根目录放一行 `@AGENTS.md` 的 `CLAUDE.md` 即可同步继承）。然后按阶段精准派兵：

| 研发 / 交付阶段 | 首选主力智能体 | 为什么这一步交给它最值 |
| :--- | :--- | :--- |
| **0→1 快速验证、全栈 SaaS 起盘与手机远程值班** | **OpenAI Codex**（GPT-6.3 Astra + 飞书助理） | 沙盒穿透丝滑，手机飞书随时审批、收日报，配合 Codex Switch 永不断粮 |
| **高风险存量重构、CI 安全门禁与 `/design` 画板** | **Claude Code**（Claude 5.5 + Hooks + `/ship`） | 确定性 `PreToolUse` Hooks 零妥协挡危命，`/design` 到源码与 `/ship` 自动合并最稳 |
| **多模态富交互、Workspace/Colab 联动与 3D 预览** | **Gemini Antigravity**（Gemini 4 + `/swarm`） | AI Studio 一键带上下文导出、Orchestrator 混排提速、Workspace MCP 与 Colab 代理扩展 全家桶闭环 |
| **高性价比跨 IDE 并发、垂直长文档、PPT、3D CAD 与私有化** | **Kimi Code**（K3.1 Pro + `kimi acp` + 开源权重） | `\$2 / \$0.20 缓存 / \$10` 超高性价比、Zed/JetBrains 原生 ACP、金融法务医药 + Slides/FreeCAD 与内网离线部署 |

```mermaid
flowchart LR
    Spec["共享根目录 AGENTS.md (唯一真相源)"]
    Spec --> S1["需求与多模态原型: Gemini AI Studio / Claude /design"]
    Spec --> S2["主力编码与蜂群重构: Codex / Claude Hooks / Kimi ACP"]
    Spec --> S3["长文档审计 / PPT / 3D CAD: Kimi K3.1 Pro + verify_citations"]
    Spec --> S4["合并、值班与上线: Claude /ship + Codex 飞书助理 + 视觉三视口 QA"]
```

---

## 10.2 避免混用失控的三条团队纪律

混用多款智能体最容易踩三个坑：配置文件满天飞、同一分支并发撞车、四份账单失控。用三条简单纪律就能压住：

1. **同一时间、同一目录只有一个写者**：无论是 Antigravity `/swarm`、Claude Subagents 还是 Kimi `coder`，并行开发必须用 Git Worktree 或互斥目录物理隔离，合入前统一跑仓库同一套构建与测试命令。
2. **用统一脚本收口质量门禁**：不要依赖某一家厂商私有的检查口令；把单测、类型检查、死链扫描、三视口浏览器探针和引用校验全写成仓库内的 `npm run` / `python3` 脚本，四款工具全部运行同一套验收门禁。
3. **核对迁移时间**。12 月 15 日起，旧项目的 [Argon 请求](https://ai.google.dev/gemini-api/docs/changelog)转到 Carbon。分别检查 [Kimi Code Plan](https://www.kimi.com/code/docs/) 的 K3 型号与 [Kimi API](https://platform.moonshot.ai/docs/pricing/chat) 的 K2 依赖，记录替代型号、回归样例和预算。

---

## 10.3 `@Kimi_Moonshot` 与四大生态一手核对清单

想让自己的工程实践始终领先半步而不被营销号带节奏，每周只核对以下四组一手源就够了：

| 生态 | 官方 X 账号 | 一手文档 / 模型卡与 Changelog |
| :--- | :--- | :--- |
| **Kimi / Moonshot** | `@Kimi_Moonshot` | `kimi.com` · `platform.moonshot.ai` · Hugging Face `moonshotai/` |
| **OpenAI Codex** | `@OpenAIDevs` · `@OpenAI` | `learn.chatgpt.com/docs/changelog` · `developers.openai.com/api/docs/deprecations` |
| **Anthropic Claude** | `@AnthropicAI` · `@claudeai` | `docs.anthropic.com` · `anthropic.com/news` |
| **Google Gemini / Antigravity** | `@GoogleAI` · `@GoogleDeepMind` | `antigravity.google/llms.txt` · `ai.google.dev` |

---

## 全系列收官 3 步落地清单

1. **先给主力仓库立好统一规则**：打开本站 [AI 协作规则生成器](/generator)，导出根目录 `AGENTS.md` 及你正在使用的工具配套文件（`Hooks` / `.agents/rules` / `config.toml`）。
2. **挑一个最痛的瓶颈试点落地**：不要试图一天把四本书全搬进团队——先选一个最高 ROI 的点（例如用 Kimi `verify_citations.py` 堵住长文档幻觉，或用 Claude Hooks 挡住误删命令，或用 Codex 飞书助理解放下班盯 CI）。
3. **横向回查与版本迭代**：随时回到 [2026 四大 AI 编程智能体横向选型总表](/compare) 或下载四本最新双语 PDF，对照你当下的业务阶段升级工具链。

---

## 翻车自救与避坑速查表

| 故障现象 | 致命根因 | 即刻自救方案 |
| :--- | :--- | :--- |
| 团队同时引入四款工具后，大家各写各的提示词导致代码风格撕裂 | 缺少共享仓库级 `AGENTS.md` 与统一 CI 格式化/Lint 门禁 | 立即收敛唯一 `AGENTS.md` 进 Git 主干，所有工具通过 `CLAUDE.md (@AGENTS.md)` 或原生读取共享规则，风格交给 Biome/ESLint/Prettier 强制执行 |
| 盲目追求“全自动无人值守”导致线上误发布或误发客户消息 | 混淆了本地沙盒自动化与外部副作用操作（生产部署、推送、外发邮件、付款） | 在四款工具的规则中统一立下红线：任何提交推送、生产发布、外部发送与配置覆盖必须显式人工确认 |
| 半年后脚本突然报错模型 ID 不存在或价格飙升 | 业务代码硬编码了旧模型 ID，从未追踪官方退役与调价公告 | 所有项目运行时模型 ID 统一收口到配置层/环境变量，每月按 10.3 节一手清单核对一次模型生命周期 |

---

---

# Ch.11 Kimi API 开放平台实战 · 长文档里，哪一句才是验收标准？

> **工程麻烦**　一份需求说明先写“导出当天完成”，附录又写“10 分钟内完成”。如果摘要只保留一个数字，工程师怎么知道改哪一项？
> **实战产出**　从带行号的规格书提取所有导出时限，逐字核对来源。
> **运行方式**　默认离线，只用 Python 标准库。真实请求另行开启，会消耗 API 额度。

## 11.1 什么时候需要开放平台

Kimi Code CLI 适合在仓库里交互查看文件。后台批处理多份规格书时，改用 Kimi API 的 Chat Completions。下面使用中国站密钥和 `api.moonshot.cn`，同一服务的会员权益、CLI 配额与 API 账单要分开看。

## 11.2 用一组样本选模型

先用 K3.2 Flash 找候选段落。若要跨章节解释优先级，可用 K3.1 Pro 在同一组带标注的冲突上复核，比较漏掉的时限数量。长窗口能容纳材料，无法证明答案引用正确。

## 11.3 准备独立的项目凭据

离线练习跳过这一步。需要联调时，按[官方接入文档](https://platform.kimi.com/docs/get-api-key)为测试项目创建密钥并查看可用模型。在本地终端执行以下命令，密钥只进入当前会话。不要把密钥放进网页、截图或代码库。

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade openai
export MOONSHOT_API_KEY="$(python3 -c 'import getpass; print(getpass.getpass("API key: "))')"
```

## 11.4 首次请求先限定范围

先保存第 7 节的脚本为 `kimi_check.py`。运行 `python3 kimi_check.py` 检查固定回答，再决定是否运行 `python3 kimi_check.py --live`。联调使用 `kimi-k3.2-flash`。认证失败时核对密钥和项目权限，模型不可用时核对账号开放范围，遇到 429 先检查速率与余额。

## 11.5 给原文加行号

第一步保留版本和行号，第二步要求模型只返回行号与原句。实战脚本默认生成 1,002 行文本，故意把两条要求分开放。`reasoning_effort="low"` 适合先做一次提取试验。

## 11.6 按实际用量估算成本

按 2026-12-29 核对的[标准价格](https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart)，每百万输入 / 输出 token 分别为 CNY 2 / 8。假设整个任务共用 10,000 输入和 1,000 输出，费用约为 **CNY 0.028**。计算式为输入单价 × 0.01 + 输出单价 × 0.001。这是算例，未计缓存、额外工具或分层差价。联调时把每次返回的用量相加，对照账单。

## 11.7 长文档里，哪一句才是验收标准？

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

固定样本应命中第 1 和 1002 行。把模拟答案的 10 改为 15，脚本应拒绝。若漏掉任一行，按章节分批提取后用原始行号去重，再把冲突交给需求负责人。

联调结束执行 `unset MOONSHOT_API_KEY`，退出虚拟环境用 `deactivate`。

## 11.8 更新与迁移检查

2026 年 12 月新增 K3.2 Flash。旧 K2 项目先查[退役提示](https://platform.kimi.com/docs/pricing/chat)，用同一文档并排比较引用准确率与输入用量。长文档重复查询时检查缓存写入和命中费用。

[官方更新记录](https://platform.kimi.com/docs/changelog) · [PMER Kimi 开放平台动态](https://pmer.cn/ai/tools/kimi/#platform)

---
