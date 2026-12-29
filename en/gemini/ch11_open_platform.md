---
title: "Ch.11 Gemini API in practice | Gemini Blue Book"
description: "Read the button label from a PNG and compare it with the expected copy."
lastUpdated: 2026-12-29
---

[Index](/en/gemini/) | [Prev (Ch.10)](./ch10_frontier_quota_spatial.md) | [中文版](../../gemini/ch11_open_platform.md)

# Ch.11 Gemini API in practice · Move a screenshot check from AI Studio into a test

> **Problem**　A label can exist in the DOM yet be clipped on the screen. How can you flag the mismatch before release?
> **Output**　Read the button label from a PNG and compare it with the expected copy.
> **Run mode**　Offline by default with the Python standard library. Live calls consume API credits.

## 11.1 When to use the API

Try a redacted screenshot in AI Studio, then reuse the model, input and prompt with the Gemini Developer API. Check the billing tier of the key’s project separately from Gemini app and Antigravity allowances.

## 11.2 Choose a model with a test set

Use Gemini Helium for image input. Keep three fixtures when comparing models: a full button, a clipped label and a missing button. Count false passes first and request review when evidence is unclear.

## 11.3 Set up project credentials

Skip this step offline. Use the [official guide](https://aistudio.google.com/docs/quickstart) to provision a test project key and check model access. Run this in a local terminal. Keep the key out of web pages, screenshots and source control.

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade google-genai
export GEMINI_API_KEY="$(python3 -c 'import getpass; print(getpass.getpass("API key: "))')"
```

## 11.4 Bound the first request

Save the script in section 7 as `gemini_check.py`. Run `python3 gemini_check.py` with the fixture first. Use `python3 gemini_check.py --live` only when ready to call `gemini-helium`. Check project credentials on auth errors, model access on availability errors, and rate limits and balance on HTTP 429.

## 11.5 Capture a known label

Create the test page below, open it and capture the button region as `check.png`. The [image API](https://aistudio.google.com/docs/image-understanding) accepts Base64 with a matching MIME type. Inspect the crop before sending and limit its size.

```bash
printf '%s\n' '<!doctype html><meta charset="utf-8"><button>Save draft</button>' > check.html
```

## 11.6 Estimate cost from usage

Using [standard rates](https://aistudio.google.com/docs/pricing#gemini-helium) checked on 2026-12-29, input / output per million tokens cost USD 1.50 / 7.50. For 10,000 input and 1,000 output tokens across the task, budget **USD 0.0225**. Multiply the input rate by 0.01 and the output rate by 0.001, then add them. This illustration excludes cache effects, extra tools and tier adjustments. Sum usage across all calls and reconcile with billing.

## 11.7 Move a screenshot check from AI Studio into a test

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

Expect `Save draft`. Change the button to `Publish` and capture it again. The check should fail. Offline, change the fixture text instead. Test keyboard access, contrast and hit targets separately.

After testing, run `unset GEMINI_API_KEY` and `deactivate`.

## 11.8 Updates and migration

Gemini Helium reached general availability on December 18, 2026. Keep the baseline crops when migrating. Rebuild requests around Interactions API `input` and compare the SDK’s `output_text` with the previous results.

[Official release notes](https://aistudio.google.com/docs/changelog) · [PMER Gemini API updates](https://pmer.cn/en/ai/tools/gemini/#platform)
