# 蓝皮书维护记录

## 搜索和本地预览

- 事实：VitePress 1.6.4 会将 MiniSearch 回调序列化到浏览器。`node tests/e2e/run_all.js` 会重建合订稿和静态站点。
- Why：序列化后回调无法访问模块外部变量。预览进程持有旧清单时，重建后的哈希脚本可能返回 404。
- How to apply：回调保持自包含，索引可分词，查询保留完整词组。构建后运行 `node --test tests/*.test.mjs`，再启动 `npm run docs:preview`，用 Ego 核实排序和回车跳转。
- 核验：2026-12-31，对照 `.vitepress/search.mjs`、`tests/book-reading.test.mjs` 与 `tests/e2e/run_all.js`。

## 双语小节与工具入口

- 事实：保留 VitePress 原始标题 ID，按渲染顺序另生成 `section-N-M`，用 `?agent=` 指定工具。
- Why：目标存在不代表中英文语义仍对应，查询参数也不属于文件路径。
- How to apply：调整顺序或拆合后人工核对[小节对应关系](file:///Users/hunkwu/Desktop/ai/book/.vitepress/sections.mjs)。本地文件检查只解析 URL 路径，构建结果另验参数。
- 核验：2026-12-31，对照 `.vitepress/sections.mjs` 和 `tests/book-reading.test.mjs`。

## 更新记录

- 事实：`updates.md` 与 `en/updates.md` 同步维护，`codex`、`claude`、`gemini`、`kimi` 四个固定锚点指向各工具最新一次修订。
- Why：旧记录保留相同 ID 会让入口落到错误版本。
- How to apply：新日期置顶，将对应 ID 从旧条目移到新条目。重建 `llms-full.txt` 和站点，运行章节测试核对工具入口及语言。
- 核验：2026-12-31，对照双语更新页与 `tests/book-reading.test.mjs`。

## 合订稿和 PDF

- 事实：md-to-pdf 使用临时本地地址加载文档，生成文件另有 `public/downloads` 副本。
- Why：临时链接不能作为读者的访问地址，合订稿中表格结尾与代码块也需要明确分隔。
- How to apply：表格末行后留空行再写代码块。章节更新后依次运行 `python3 scripts/compile_collection.py`、`node scripts/compile_pdf.js`、`npm run docs:build`。保留 `document_title` 和站内链接转换，分别用 `pdfinfo` 与 `pdfinfo -url` 核对书名和链接，并对照下载副本。
- 核验：2026-12-31，检查 `scripts/compile_pdf.js` 与[CI 配置](file:///Users/hunkwu/Desktop/ai/book/.github/workflows/compile-pdf.yml)中的依赖配置，未重建 PDF。
