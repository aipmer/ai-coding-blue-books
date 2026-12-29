---
title: "Ch.07 Kimi PPT 实战 · 把 12 份试用反馈做成四页评审稿"
description: "用折叠台灯案例练习 Kimi Slides。从多选反馈核对人数，复用 PPTX 模板、生成大纲、局部改图，再用 PowerPoint 验证图表和版式。"
lastUpdated: 2026-12-29
---

[返回 Kimi 专页](/kimi/) | [上一章 · 原文引用核验](/kimi/ch06_legal_medical_citations) | [下一章 · 网页版 3D Make](/kimi/ch08_3d_make_blender_freecad)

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

<!--@include: @/.vitepress/labs/feedback.md-->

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

[返回 Kimi 专页](/kimi/) | [上一章 · 原文引用核验](/kimi/ch06_legal_medical_citations) | [下一章 · 网页版 3D Make](/kimi/ch08_3d_make_blender_freecad)
