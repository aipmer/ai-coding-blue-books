---
title: "Ch.11 Claude API in practice | Claude Blue Book"
description: "Run one bounded lookup with the Messages API and validate both directions."
lastUpdated: 2026-12-29
---

[Index](/en/claude/) | [Prev (Ch.10)](./ch10_frontier_cowork_critique.md) | [中文版](../../claude/ch11_open_platform.md)

# Ch.11 Claude API in practice · Let Claude query a local test result

> **Problem**　Claude can explain a failure, but it cannot see the last test on your machine. How can you expose just one result?
> **Output**　Run one bounded lookup with the Messages API and validate both directions.
> **Run mode**　Offline by default with the Python standard library. Live calls consume API credits.

## 11.1 When to use the API

Claude Code ships with project tools. In your own API integration you declare functions, decide whether to honor a `tool_use` request and send the result back. Check your API balance separately from your Claude subscription.

## 11.2 Choose a model with a test set

Start with Sonnet 5.6 for one lookup. Compare Opus 5.6 on longer chains and count unnecessary calls as well as correct answers. A direct lookup costs less for a fixed query. Here it makes the protocol easy to test.

## 11.3 Set up project credentials

Skip this step offline. Use the [official guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) to provision a test project key and check model access. Run this in a local terminal. Keep the key out of web pages, screenshots and source control.

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade anthropic
export ANTHROPIC_API_KEY="$(python3 -c 'import getpass; print(getpass.getpass("API key: "))')"
```

## 11.4 Bound the first request

Save the script in section 7 as `claude_check.py`. Run `python3 claude_check.py` with the fixture first. Use `python3 claude_check.py --live` only when ready to call `claude-sonnet-5-6`. Check project credentials on auth errors, model access on availability errors, and rate limits and balance on HTTP 429.

## 11.5 Validate the tool call

Allow only the named tool and build ID. Reject extra arguments. Preserve the entire assistant turn and match the result to its `tool_use_id`. The demo permits one lookup to bound spending.

## 11.6 Estimate cost from usage

Using [standard rates](https://platform.claude.com/docs/en/about-claude/models/overview) checked on 2026-12-29, input / output per million tokens cost USD 2 / 10. For 10,000 input and 1,000 output tokens across the task, budget **USD 0.030**. Multiply the input rate by 0.01 and the output rate by 0.001, then add them. This illustration excludes cache effects, extra tools and tier adjustments. Sum usage across all calls and reconcile with billing.

## 11.7 Let Claude query a local test result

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

Expect `FAIL: test_tax`. Change the simulated ID from `b17` to `b18` and verify rejection before lookup. If the first turn skips the tool or truncates output, inspect the stop reason and budget before retrying.

After testing, run `unset ANTHROPIC_API_KEY` and `deactivate`.

## 11.8 Updates and migration

Resumable Messages launched in beta on December 22, 2026. This example does not require it. If you add resumption, persist completed results by call ID to avoid repeating an action.

[Official release notes](https://platform.claude.com/docs/en/release-notes/overview) · [PMER Claude API updates](https://pmer.cn/en/ai/tools/claude/#platform)
