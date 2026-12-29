---
title: "Ch.11 Claude API 开放平台实战 | Claude 蓝皮书"
description: "用 Messages API 完成一次受限查询，检查工具参数和回传结果。"
lastUpdated: 2026-12-29
---

[主目录](/claude/) | [上一章 (Ch.10)](./ch10_frontier_cowork_critique.md) | [English](../en/claude/ch11_open_platform.md)

# Ch.11 Claude API 开放平台实战 · 让模型读取本地测试结果

> **工程麻烦**　模型能解释测试失败，却不知道本机刚刚跑了哪次测试。如何只让它查一个结果？
> **实战产出**　用 Messages API 完成一次受限查询，检查工具参数和回传结果。
> **运行方式**　默认离线，只用 Python 标准库。真实请求另行开启，会消耗 API 额度。

## 11.1 什么时候需要开放平台

Claude Code 自带项目工具。使用 Claude API 时，应用要明确声明哪些函数可用，收到 `tool_use` 后自行决定是否执行，再把结果交还模型。登录 Claude 应用不代表拥有 API 额度。

## 11.2 用一组样本选模型

先用 Sonnet 5.6 测试单步查表。若计划串联多个工具，可用 Opus 5.6 对照测试，关注多余调用次数和最终结果。单个固定查询直接查表更便宜，这里借它验证工具协议。

## 11.3 准备独立的项目凭据

离线练习跳过这一步。需要联调时，按[官方接入文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)为测试项目创建密钥并查看可用模型。在本地终端执行以下命令，密钥只进入当前会话。不要把密钥放进网页、截图或代码库。

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade anthropic
export ANTHROPIC_API_KEY="$(python3 -c 'import getpass; print(getpass.getpass("API key: "))')"
```

## 11.4 首次请求先限定范围

先保存第 7 节的脚本为 `claude_check.py`。运行 `python3 claude_check.py` 检查固定回答，再决定是否运行 `python3 claude_check.py --live`。联调使用 `claude-sonnet-5-6`。认证失败时核对密钥和项目权限，模型不可用时核对账号开放范围，遇到 429 先检查速率与余额。

## 11.5 校验工具调用

限制工具名和构建编号，拒绝多余参数。下一轮必须带回上一轮完整的 assistant 消息，并用相同的 `tool_use_id` 关联结果。示例只允许一次查询，避免循环消耗额度。

## 11.6 按实际用量估算成本

按 2026-12-29 核对的[标准价格](https://platform.claude.com/docs/en/about-claude/models/overview)，每百万输入 / 输出 token 分别为 USD 2 / 10。假设整个任务共用 10,000 输入和 1,000 输出，费用约为 **USD 0.030**。计算式为输入单价 × 0.01 + 输出单价 × 0.001。这是算例，未计缓存、额外工具或分层差价。联调时把每次返回的用量相加，对照账单。

## 11.7 让模型读取本地测试结果

```python
import os
import sys

live = sys.argv[1:] == ["--live"]
if live:
    key = os.environ["ANTHROPIC_API_KEY"]
model = "claude-sonnet-5-6"
tools = [{"name": "test_status", "description": "Read build b17",
          "input_schema": {"type": "object",
              "properties": {"build": {"type": "string", "enum": ["b17"]}},
              "required": ["build"], "additionalProperties": False}}]
history = [{"role": "user", "content":
            "Call test_status for b17 once. Reply with its exact result only."}]
name, args = "test_status", {"build": "b17"}
if live:
    from anthropic import Anthropic
    api = Anthropic(api_key=key, timeout=90, max_retries=0)
    def send():
        return api.messages.create(model=model, max_tokens=2048,
                                   tools=tools, messages=history)
    first = send()
    print(first.usage)
    calls = [b for b in first.content if b.type == "tool_use"]
    if first.stop_reason != "tool_use" or len(calls) != 1:
        raise ValueError("Expected one tool request")
    call = calls[0]
    name, args = call.name, call.input
if name != "test_status" or args != {"build": "b17"}:
    raise ValueError("Unauthorized query")
result = {"b17": "FAIL: test_tax"}[args["build"]]
answer = "FAIL: test_tax"
if live:
    history.append({"role": "assistant", "content": first.content})
    history.append({"role": "user", "content": [
        {"type": "tool_result", "tool_use_id": call.id, "content": result}]})
    last = send()
    print(last.usage)
    if last.stop_reason != "end_turn":
        raise ValueError(last.stop_reason)
    answer = "".join(b.text for b in last.content if b.type == "text")
if answer.strip() != result:
    raise ValueError("Result mismatch")
print(result)
```

预期打印 `FAIL: test_tax`。将模拟请求中的 `b17` 改为 `b18`，程序应在查询前退出。如果首轮未提出工具请求或输出被截断，检查停止原因和预算，避免盲目重试。

联调结束执行 `unset ANTHROPIC_API_KEY`，退出虚拟环境用 `deactivate`。

## 11.8 更新与迁移检查

2026 年 12 月 22 日发布的可恢复消息功能仍属测试版。此例不依赖该功能。未来若启用续传，按调用 ID 保存已完成的结果，防止同一操作执行两次。

[官方更新记录](https://platform.claude.com/docs/en/release-notes/overview) · [PMER Claude 开放平台动态](https://pmer.cn/ai/tools/claude/#platform)
