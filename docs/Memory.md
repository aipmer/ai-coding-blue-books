# 蓝皮书维护记录

## 搜索和本地预览

- VitePress 1.6.4 会把 MiniSearch 的函数序列化到浏览器。回调不能引用模块外部变量。构建索引可使用分词，查询保留用户输入的完整词组。构建后运行 `node --test tests/*.test.mjs`，并在 Ego 中核实真实排序与回车跳转。
- `node tests/e2e/run_all.js` 会重建合订稿和静态站点。完成构建再启动 `npm run docs:preview`，避免预览进程持有旧资源清单，导致新哈希脚本 404。

## 双语小节与工具入口

- 章节标题保留 VitePress 原始 ID，额外的 `section-N-M` 依据渲染后的标题顺序生成。调整中英文小节顺序或拆合时，核对 [小节对应关系](file:///Users/hunkwu/Desktop/ai/book/.vitepress/sections.mjs)。Node 测试保证目标存在，仍需人工核对合并后的语义。
- 书籍入口使用 `?agent=` 指定工具。校验本地文件时仅解析 URL 路径，工具参数另由构建结果测试核对。

## 更新记录

- 读者可见的修订记录在根目录和 en 目录的 updates.md 中同步维护。新日期置顶，四个工具固定锚点 codex、claude、gemini、kimi 指向各工具最近一次修订，旧记录不要保留重复 ID。更新后重建 llms-full.txt 和站点，运行章节测试核对入口和对应语言。

## 合订稿和 PDF

- 表格最后一行和代码块之间保留空行。更新章节后依次执行 `python3 scripts/compile_collection.py`、`node scripts/compile_pdf.js`、`npm run docs:build`。PDF 依赖版本见 [CI 配置](file:///Users/hunkwu/Desktop/ai/book/.github/workflows/compile-pdf.yml)。
- md-to-pdf 使用临时本地地址加载文档。保留 document_title 和站内链接转换，使用 `pdfinfo` 与 `pdfinfo -url` 分别核对书名和链接，并对照 public/downloads 副本。
