---
title: "Ch.07 Kimi Slides · Turn 12 responses into a four-slide review"
description: "Build a product review deck in Kimi PPT from a multiple-response survey. Reuse a template, revise one chart and check the exported PPTX in PowerPoint."
lastUpdated: 2026-12-29
---

[Back to Kimi Hub](/en/kimi/) | [Prev · Citation checks](/en/kimi/ch06_legal_medical_citations) | [Next · 3D Make on the web](/en/kimi/ch08_3d_make_blender_freecad)

# Ch.07 Kimi Slides · Turn 12 responses into a four-slide review

Your team can afford one prototype. Design wants a smaller desk lamp base. Engineering wants a looser hinge. At the end of a ten-minute review, the team needs to decide **which change to test first**.

Use the fictional survey below to make four slides. Start with slide 2, where a small counting error can change the story. Leave room on slide 3 for the comparison you will make in [Chapter 8](/en/kimi/ch08_3d_make_blender_freecad).

## 7.1 Check the numbers on slide 2

Each row represents one tester. A 1 records a complaint about the bulky base, stiff hinge or glare. A 0 means the tester did not mention it. Multiple selections were allowed. P12 selected none and still counts toward the sample.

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

**Twelve people made 16 selections.** Eight flagged the base, five the hinge and three glare. Use a horizontal bar chart with a count axis starting at zero. A pie chart showing 8 of 16 selections could easily be misread as half the people.

Clear P08’s base response. The headline should change from 8 to 7, total selections from 16 to 15, and the sample should stay at 12. Restore the original data before proceeding.

[Try the chart and download the CSV](https://book.pmer.cn/en/kimi/ch07_kimi_slides_decks#chart)

<!--@include: @/.vitepress/labs/feedback.md-->

## 7.2 Build a four-slide review from an outline

Open [Kimi Slides](https://www.kimi.com/slides) or select PPT below the prompt box on the homepage. Paste the CSV with the prompt below. If you have a company PPTX, upload it and specify which master and footer to reuse. Otherwise try a flexible layout for this chart-heavy review or a classic template for a text-heavy weekly report.

```text
Prepare a ten-minute review for product, design and hardware leads.
Use only the supplied fictional survey. Return a four-slide outline first.
Give one headline, evidence and a visual per slide. Wait for approval.
Each row is one tester. The fields mean bulky base, stiff hinge and glare.
Count unique testers and sum each flag. Include rows with no selections.
Slide 1 recommends a test. Slide 2 charts counts as horizontal bars.
Slide 3 compares a smaller base with a looser hinge. Leave space for a prototype.
Slide 4 lists evidence needed at the next review. Costs and dates are unknown.
```

Check whether the outline treats frequency alone as proof of priority. The survey does not measure severity, cost or safety. Compare the draft to these suggested slides.

| Slide | Suggested headline | Visual or speaker cue |
| --- | --- | --- |
| 1 | Test a smaller base first | Ask for a decision on test order. Reconsider if the stiff hinge prevents normal use. |
| 2 | 8 of 12 testers found the base bulky | Label the bars 8, 5 and 3. Note that 12 fictional testers could select multiple items. |
| 3 | Test stability for the base and drift for the hinge | Leave space for two top views on the left. On the right, flag the risk of the lamp head drooping. |
| 4 | Compare two prototypes before switching | Design supplies dimensions, engineering checks stability, and product asks testers about desk space. |

Once satisfied, ask “Create four 16:9 slides using the template. Keep one headline per slide, make the bar chart editable and leave the image space on slide 3. Present untested benefits as questions.” If the only template is a screenshot, try reconstructing one slide and editing its title and data first.

## 7.3 Revise one slide and check the exported PPTX

Save a first draft. Edit individual elements directly in the online editor. For coordinated changes to a title, chart and footnote, annotate the slide or continue the chat. Try this correction.

```text
Revise only slide 2. Change P08's base flag from 1 to 0. Keep the tester.
Use the headline “7 of 12 testers found the base bulky”.
Update the bars to 7, 5 and 3. Keep the axis at 0–12 and label counts.
Preserve the sample size and multiple-response note. List the changes.
Keep wording, layout and footers on slides 1, 3 and 4 unchanged.
```

1. **Check consistency.** Compare thumbnails with the original. The first bar should span 7/12 of the axis. If the headline and bar disagree, inspect the chart data.
2. **Test editability.** Open a copy of the exported PPTX in PowerPoint. Select the chart, try Edit Data and change 7 back to 8. The bar should grow. Restore the title separately. If only a picture is selectable, rebuild the chart from the counts. Editable titles alone tell you little about chart data.
3. **Rehearse on the target machine.** Check line breaks, notes and legends in slideshow mode. Continue with the original 8, 5 and 3 in Chapter 8. Keep a PDF for offline viewing.

## 7.4 Reuse the check for weekly reports

Save the CSV as `lamp.csv` and the script as `build_deck_brief.py`. Run `python3 build_deck_brief.py` in their directory. Paste the resulting `deck_brief.md` into Kimi. Keep the template and replace the data each week.

```python
import csv
from pathlib import Path

def build_deck_brief(source, output):
    labels = {"base": "Bulky base", "hinge": "Stiff hinge", "glare": "Glare"}
    with Path(source).open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    ids = [(row.get("id") or "").strip() for row in rows]
    if not ids or "" in ids or len(set(ids)) != len(ids):
        raise ValueError("Each tester needs a unique, nonempty ID")
    if any(r.get(k) not in ("0", "1") for r in rows for k in labels):
        raise ValueError("All three flags must be 0 or 1")
    counts = {k: sum(int(r[k]) for r in rows) for k in labels}
    lines = [f"Practice survey · {len(ids)} testers, {sum(counts.values())} selections",
             f"Horizontal bars, count axis from 0 to {len(ids)}."]
    for key in sorted(counts, key=counts.get, reverse=True):
        lines.append(f"- {labels[key]} · {counts[key]} testers")
    Path(output).write_text("\n".join(lines) + "\n", encoding="utf-8")

build_deck_brief("lamp.csv", "deck_brief.md")
```

**Try a failure case.** Rename P12 to P11. The script should reject the duplicate. Restore P12, set P08's `base` to 0 and rerun. Compare the counts to the revision in section 7.3. The script processes the file locally.

Further reading · [Kimi Slides guide](https://www.kimi.com/en/help/ppt/ppt-overview) · [PMER practice exercise](https://pmer.cn/en/ai/tools/kimi/#ppt)

[Back to Kimi Hub](/en/kimi/) | [Prev · Citation checks](/en/kimi/ch06_legal_medical_citations) | [Next · 3D Make on the web](/en/kimi/ch08_3d_make_blender_freecad)
