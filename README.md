# AI 编程实战蓝皮书系列（Codex · Claude · Gemini · Kimi）

![AI 编程实战蓝皮书系列封面](./images/series_cover_zh.jpg)

[在线阅读站 book.pmer.cn](https://book.pmer.cn/) | [AI 协作规则生成器](https://book.pmer.cn/generator) | [工具对比](https://book.pmer.cn/compare) | [更多 AI 发现](https://pmer.cn/ai/) | [English Version](#english-version)

> 面向独立开发者与工程团队的开源双语实战指南（资料更新于 **2026 年 12 月 20 日**），由 [pmer.cn](https://pmer.cn) 主理人 Hunk Wu（[@ai_pmer](https://x.com/ai_pmer)）独立编写维护。
>
> 本仓库（`aipmer/ai-coding-blue-books`）是 **https://book.pmer.cn** 的唯一源码事实源，汇总四本蓝皮书的全部 86 篇中英双语章节、8 份离线 PDF、交互式规则生成器与全站测试；各书的独立内容与配套套件同时自动分发至下方 4 个纯净公开书仓。

---

## 四大蓝皮书独立开源仓库

| 蓝皮书 | 在线阅读 | 独立 GitHub 仓库 | 离线双语 PDF | 核心定位 |
| :--- | :--- | :--- | :--- | :--- |
| **Codex 蓝皮书** (`v1.5.0`) | [book.pmer.cn/codex/](https://book.pmer.cn/codex/) | [aipmer/codex-blue-book](https://github.com/aipmer/codex-blue-book) | [中文](./codex_blue_book_zh.pdf) · [EN](./codex_blue_book_en.pdf) | 深度推理、科研计算、复杂后端与运维排错，终端自动测试跑通 0 到 1 交付（含[飞书助理](https://github.com/aipmer/plugins-codex-feishu)与 [Codex Switch](https://github.com/aipmer/codex-switch)） |
| **Claude 蓝皮书** (`v1.0.0`) | [book.pmer.cn/claude/](https://book.pmer.cn/claude/) | [aipmer/claude-blue-book](https://github.com/aipmer/claude-blue-book) | [中文](./claude_blue_book_zh.pdf) · [EN](./claude_blue_book_en.pdf) | 需求沟通、方案规划、系统架构与高质量前端，覆盖长程 Agent 编排、Hooks 门禁与大型老代码安全重构 |
| **Gemini 蓝皮书** (`v1.0.0`) | [book.pmer.cn/gemini/](https://book.pmer.cn/gemini/) | [aipmer/gemini-blue-book](https://github.com/aipmer/gemini-blue-book) | [中文](./gemini_blue_book_zh.pdf) · [EN](./gemini_blue_book_en.pdf) | 多模态视觉调试、方案双审与数据洞察，串联 Google 办公套件、AI Studio 与云端算力 |
| **Kimi 蓝皮书** (`v1.0.0`) | [book.pmer.cn/kimi/](https://book.pmer.cn/kimi/) | [aipmer/kimi-blue-book](https://github.com/aipmer/kimi-blue-book) | [中文](./kimi_blue_book_zh.pdf) · [EN](./kimi_blue_book_en.pdf) | 百万字中文与专业文档深读、高性价比开源私有化部署，打通主流编辑器与高并发 Agent 协作 |

---

## 本仓库目录结构

- `chapters/` & `en/ch*.md`：Codex 蓝皮书 13 章双语正文（如 [Ch.01](./chapters/ch01_mindset.md) – [Ch.13](./chapters/ch13_2026_frontier.md)）
- `claude/` & `en/claude/`：Claude 蓝皮书 10 章双语正文（[Ch.01](./claude/ch01_programmable_platform.md) – [Ch.10](./claude/ch10_frontier_cowork_critique.md)）
- `gemini/` & `en/gemini/`：Gemini 蓝皮书 10 章双语正文（[Ch.01](./gemini/ch01_antigravity_gemini4.md) – [Ch.10](./gemini/ch10_frontier_quota_spatial.md)）
- `kimi/` & `en/kimi/`：Kimi 蓝皮书 10 章双语正文（[Ch.01](./kimi/ch01_k31_architecture_cli.md) – [Ch.10](./kimi/ch10_four_agent_hybrid_frontier.md)）
- `examples/`：全系列可运行工程套件（[Claude Hooks](./examples/claude-hooks-kit)、[Gemini Antigravity](./examples/gemini-antigravity-kit)、[Kimi K3.1](./examples/kimi-k3-kit)、[Chrome MV3](./examples/ch06-chrome-extension)、[Next.js SaaS](./examples/ch10-saas-mvp)、[Expo App](./examples/ch11-expo-mobile)）
- `templates/`：主流技术栈项目协作规则模板（[Next.js](./templates/AGENTS-nextjs.md)、[Vue 3](./templates/AGENTS-vue3-vite.md)、[FastAPI](./templates/AGENTS-fastapi.md)、[Django](./templates/AGENTS-django.md)、[Spring Boot](./templates/AGENTS-spring-boot.md)、[React Native](./templates/AGENTS-react-native.md)、[Go](./templates/AGENTS-go-gin.md)、[Rust](./templates/AGENTS-rust-axum.md)、[Svelte](./templates/AGENTS-svelte.md)）
- `scripts/sync_book_repos.mjs`：将总站主仓内容按白名单增量同步分发至 4 个独立书仓

---

## 本地开发、验证与多仓分发

```bash
# 1. 安装依赖并启动本地阅读站
npm install
npm run docs:dev

# 2. 重新编译合订本、llms*.txt、8 份双语 PDF 与生产站点
python3 scripts/compile_collection.py
node scripts/compile_pdf.js
npm run docs:build

# 3. 运行全量 SEO/GEO 与 E2E 回归测试
npm run verify:seo
node --test tests/*.test.mjs
node tests/e2e/run_all.js

# 4. 预演或执行同步分发至 4 个独立书仓（零 force-push）
npm run sync:repos:dry
npm run sync:repos
```

---

## English Version

# AI Coding Blue Books (Codex · Claude · Gemini · Kimi)

![AI Coding Blue Books Series Cover](./images/series_cover_en.jpg)

[Read Online at book.pmer.cn](https://book.pmer.cn/en/) | [Rules Generator](https://book.pmer.cn/en/generator) | [Compare Tools](https://book.pmer.cn/en/compare) | [More AI Discovery](https://pmer.cn/ai/)

Independent bilingual engineering handbooks maintained by Hunk Wu ([pmer.cn](https://pmer.cn) / [@ai_pmer](https://x.com/ai_pmer)). This repository (`aipmer/ai-coding-blue-books`) is the single source of truth powering **https://book.pmer.cn** and automatically syncs each standalone volume to its dedicated GitHub repository:

- **Codex Blue Book**: [Online](https://book.pmer.cn/en/codex/) · [GitHub Repo](https://github.com/aipmer/codex-blue-book) · [English PDF](./codex_blue_book_en.pdf)
- **Claude Blue Book**: [Online](https://book.pmer.cn/en/claude/) · [GitHub Repo](https://github.com/aipmer/claude-blue-book) · [English PDF](./claude_blue_book_en.pdf)
- **Gemini Blue Book**: [Online](https://book.pmer.cn/en/gemini/) · [GitHub Repo](https://github.com/aipmer/gemini-blue-book) · [English PDF](./gemini_blue_book_en.pdf)
- **Kimi Blue Book**: [Online](https://book.pmer.cn/en/kimi/) · [GitHub Repo](https://github.com/aipmer/kimi-blue-book) · [English PDF](./kimi_blue_book_en.pdf)

## License

Code examples and templates are licensed under the MIT License; handbook text is released under Apache-2.0 / CC-BY-4.0 attribution terms. See [LICENSE](./LICENSE).
