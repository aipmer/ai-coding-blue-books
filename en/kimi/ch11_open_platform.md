---
title: "Ch.11 Kimi API in practice | Kimi Blue Book"
description: "Extract every export deadline and verify each quotation against its source."
lastUpdated: 2026-12-29
---

[Index](/en/kimi/) | [Prev (Ch.10)](./ch10_four_agent_hybrid_frontier.md) | [中文版](../../kimi/ch11_open_platform.md)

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
