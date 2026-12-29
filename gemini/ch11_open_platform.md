---
title: "Ch.11 Gemini API 开放平台实战 | Gemini 蓝皮书"
description: "把 AI Studio 中的截图识别实验接入 Gemini API，在发布前检查按钮文案和截图是否一致。"
lastUpdated: 2026-12-29
---

[主目录](/gemini/) | [上一章 (Ch.10)](./ch10_frontier_quota_spatial.md) | [English](../en/gemini/ch11_open_platform.md)

# Ch.11 Gemini API 开放平台实战 · 把 AI Studio 的截图检查接入回归流程

> **工程麻烦**　页面发布前，按钮文字可能被遮挡。DOM 中有完整文字，肉眼却只看得到一半。
> **实战产出**　从一张真实 PNG 截图读取按钮文案，与验收清单逐字比对。
> **运行方式**　默认离线，只用 Python 标准库。真实请求另行开启，会消耗 API 额度。

## 11.1 什么时候需要开放平台

先在 AI Studio 用一张去掉个人信息的截图验证提示词，再把同一模型、图片和提示词交给 Gemini Developer API。核对密钥所属项目的计费层级。Gemini 客户端与 Antigravity 的使用额度另行管理。

## 11.2 用一组样本选模型

示例选择支持图片输入的 Gemini Helium。比较候选模型时保留三张图，分别显示完整按钮、缺字按钮和无按钮状态。优先统计错误放行次数，识别不到时让人复查。

## 11.3 准备独立的项目凭据

离线练习跳过这一步。需要联调时，按[官方接入文档](https://aistudio.google.com/docs/quickstart)为测试项目创建密钥并查看可用模型。在本地终端执行以下命令，密钥只进入当前会话。不要把密钥放进网页、截图或代码库。

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade google-genai
export GEMINI_API_KEY="$(python3 -c 'import getpass; print(getpass.getpass("API key: "))')"
```

## 11.4 首次请求先限定范围

先保存第 7 节的脚本为 `gemini_check.py`。运行 `python3 gemini_check.py` 检查固定回答，再决定是否运行 `python3 gemini_check.py --live`。联调使用 `gemini-helium`。认证失败时核对密钥和项目权限，模型不可用时核对账号开放范围，遇到 429 先检查速率与余额。

## 11.5 准备带已知答案的截图

本地建一个测试页，在浏览器打开后截取按钮所在区域，存为 `check.png`。用[图片理解接口](https://aistudio.google.com/docs/image-understanding)发送 Base64 和对应的 MIME 类型。限制输入大小，避免误传整张桌面。

```bash
printf '%s\n' '<!doctype html><meta charset="utf-8"><button>Save draft</button>' > check.html
```

## 11.6 按实际用量估算成本

按 2026-12-29 核对的[标准价格](https://aistudio.google.com/docs/pricing#gemini-helium)，每百万输入 / 输出 token 分别为 USD 1.50 / 7.50。假设整个任务共用 10,000 输入和 1,000 输出，费用约为 **USD 0.0225**。计算式为输入单价 × 0.01 + 输出单价 × 0.001。这是算例，未计缓存、额外工具或分层差价。联调时把每次返回的用量相加，对照账单。

## 11.7 把 AI Studio 的截图检查接入回归流程

```python
import os
import sys

live = sys.argv[1:] == ["--live"]
if live:
    key = os.environ["GEMINI_API_KEY"]
model = "gemini-helium"
import base64
from pathlib import Path
prompt = ("Read the single button. Output only the entire visible label. "
          "If any letter is clipped or missing, output UNCLEAR.")
label = "Save draft"
if live:
    from google import genai
    png = Path("check.png").read_bytes()
    if not png.startswith(b"\x89PNG\r\n\x1a\n") or len(png) > 2_000_000:
        raise ValueError("Use a small PNG crop")
    client = genai.Client(api_key=key)
    reply = client.interactions.create(model=model, input=[
        {"type": "text", "text": prompt},
        {"type": "image", "mime_type": "image/png",
         "data": base64.b64encode(png).decode("ascii")}])
    print(reply.usage)
    label = reply.output_text
if not label or label.strip() != "Save draft":
    raise ValueError("Review the screenshot")
print(label.strip())
```

完整截图应打印 `Save draft`。把按钮文案改成 `Publish` 后重新截图，再次调用应失败。离线时改模拟文本即可。这个检查无法替代键盘可达性、对比度或点击区域测试。

联调结束执行 `unset GEMINI_API_KEY`，退出虚拟环境用 `deactivate`。

## 11.8 更新与迁移检查

2026 年 12 月 18 日 Gemini Helium 正式可用。迁移旧版图片流程时先保留基准截图，按 Interactions API 的 `input` 结构重建请求，确认 SDK 返回的 `output_text` 与旧结果一致。

[官方更新记录](https://aistudio.google.com/docs/changelog) · [PMER Gemini 开放平台动态](https://pmer.cn/ai/tools/gemini/#platform)
