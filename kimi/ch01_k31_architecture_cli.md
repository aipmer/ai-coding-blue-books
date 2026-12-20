---
title: "Ch.01 3 万亿参数开源新纪元：Kimi K3 / K3.1 Pro 架构与选型心智"
description: "深度解析 Kimi K3.1 Pro 2.8T MoE（104B 激活）、Gated DSA 百万稀疏注意力与 MoonViT-V2 视觉基座，对比 K3 与 K2.5 成本账本，快速部署 Kimi Code CLI 与 kimi web。"
lastUpdated: 2026-12-20
---

[返回 Kimi 专页](/kimi/) | [下一章：全协议互联、kimi acp 与多源容灾](/kimi/ch02_acp_config_failover)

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

[返回 Kimi 专页](/kimi/) | [下一章：全协议互联、kimi acp 与多源容灾](/kimi/ch02_acp_config_failover)
