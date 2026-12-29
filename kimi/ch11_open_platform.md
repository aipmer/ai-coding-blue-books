---
title: "Ch.11 Kimi API 开放平台实战 | Kimi 蓝皮书"
description: "用 Kimi API 给长文档添加行号，提取互相冲突的导出时限，逐字核对引用并估算成本。"
lastUpdated: 2026-12-29
---

[主目录](/kimi/) | [上一章 (Ch.10)](./ch10_four_agent_hybrid_frontier.md) | [English](../en/kimi/ch11_open_platform.md)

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
