#!/usr/bin/env node
/**
 * Sync standalone book repositories from the single-source hub (aipmer/ai-coding-blue-books).
 *
 * Usage:
 *   node scripts/sync_book_repos.mjs --dry-run
 *   node scripts/sync_book_repos.mjs --only=claude,gemini,kimi --push
 *   node scripts/sync_book_repos.mjs --push
 *
 * Safety:
 * - Never force-pushes; always creates an incremental commit on top of remote main.
 * - Preserves existing git history (critical for codex-blue-book's stars & links).
 * - Skips pushing when a target repo has no effective changes.
 */

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const ORG = 'aipmer'
const HUB_REPO = `https://github.com/${ORG}/ai-coding-blue-books`
const SITE_ORIGIN = 'https://book.pmer.cn'

const args = process.argv.slice(2)
const shouldPush = args.includes('--push') && !args.includes('--dry-run')
const onlyArg = args.find((a) => a.startsWith('--only='))
const requestedKeys = onlyArg
  ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)
  : ['codex', 'claude', 'gemini', 'kimi']

function git(cwd, gitArgs, { allowFail = false } = {}) {
  try {
    return execFileSync('git', gitArgs, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe']
    }).trim()
  } catch (err) {
    if (allowFail) return null
    const stderr = err.stderr ? String(err.stderr).trim() : err.message
    throw new Error(`git ${gitArgs.join(' ')} failed in ${cwd}: ${stderr}`)
  }
}

const sourceSha = git(ROOT, ['rev-parse', '--short', 'HEAD'], { allowFail: true }) || 'local'

function extractH1(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8')
  const match = raw.match(/^#\s+(.+)$/m)
  return match ? match[1].trim() : path.basename(filePath, '.md')
}

function listChapterLinks(dirRel, prefixRegex = /^ch\d+.*\.md$/) {
  const absDir = path.join(ROOT, dirRel)
  if (!fs.existsSync(absDir)) return []
  return fs
    .readdirSync(absDir)
    .filter((f) => prefixRegex.test(f))
    .sort()
    .map((f) => ({
      rel: `${dirRel}/${f}`,
      title: extractH1(path.join(absDir, f))
    }))
}

function seriesMatrixZh(currentKey) {
  const rows = [
    ['codex', 'Codex 蓝皮书', `${SITE_ORIGIN}/codex/`, `https://github.com/${ORG}/codex-blue-book`, '深度推理、科研计算、后端与运维排错、0 到 1 工程交付'],
    ['claude', 'Claude 蓝皮书', `${SITE_ORIGIN}/claude/`, `https://github.com/${ORG}/claude-blue-book`, '需求沟通、方案规划、系统架构、高质量前端与大型代码库安全重构'],
    ['gemini', 'Gemini 蓝皮书', `${SITE_ORIGIN}/gemini/`, `https://github.com/${ORG}/gemini-blue-book`, '多模态视觉调试、方案双审、数据洞察与 Google 办公/云端算力'],
    ['kimi', 'Kimi 蓝皮书', `${SITE_ORIGIN}/kimi/`, `https://github.com/${ORG}/kimi-blue-book`, '百万字中文与专业文档深读、开源私有化部署、跨 IDE 与高并发协作']
  ]
  return [
    '## AI 编程实战蓝皮书系列',
    '',
    `本仓库属于 **[AI 编程实战蓝皮书系列](${SITE_ORIGIN}/)**（总站源码仓：[${ORG}/ai-coding-blue-books](${HUB_REPO})），配套 [AI 协作规则生成器](${SITE_ORIGIN}/generator) 与 [工具对比总表](${SITE_ORIGIN}/compare)：`,
    '',
    '| 蓝皮书 | 在线阅读 | GitHub 仓库 | 核心聚焦 |',
    '| :--- | :--- | :--- | :--- |',
    ...rows.map(([k, name, siteUrl, repoUrl, desc]) => {
      const label = k === currentKey ? `**${name}（本仓）**` : name
      return `| ${label} | [在线阅读](${siteUrl}) | [${repoUrl.split('/').slice(-2).join('/')}](${repoUrl}) | ${desc} |`
    })
  ].join('\n')
}

function seriesMatrixEn(currentKey) {
  const rows = [
    ['codex', 'Codex Blue Book', `${SITE_ORIGIN}/en/codex/`, `https://github.com/${ORG}/codex-blue-book`, 'Deep reasoning, research computing, backend/DevOps debugging, 0-to-1 delivery'],
    ['claude', 'Claude Blue Book', `${SITE_ORIGIN}/en/claude/`, `https://github.com/${ORG}/claude-blue-book`, 'Requirements alignment, architecture, high-craft frontend, Hooks & safe legacy refactors'],
    ['gemini', 'Gemini Blue Book', `${SITE_ORIGIN}/en/gemini/`, `https://github.com/${ORG}/gemini-blue-book`, 'Multimodal UI debugging, dual-review planning, data insights, Workspace & Colab'],
    ['kimi', 'Kimi Blue Book', `${SITE_ORIGIN}/en/kimi/`, `https://github.com/${ORG}/kimi-blue-book`, '1M-token document audits, open-weight self-hosting, ACP IDE workflows, Slides & 3D']
  ]
  return [
    '## AI Coding Blue Books Series',
    '',
    `Part of the **[AI Coding Blue Books](${SITE_ORIGIN}/en/)** series (hub repo: [${ORG}/ai-coding-blue-books](${HUB_REPO})), with the interactive [Rules Generator](${SITE_ORIGIN}/en/generator) and [Tool Comparison](${SITE_ORIGIN}/en/compare):`,
    '',
    '| Blue Book | Online Reading | GitHub Repo | Core Focus |',
    '| :--- | :--- | :--- | :--- |',
    ...rows.map(([k, name, siteUrl, repoUrl, desc]) => {
      const label = k === currentKey ? `**${name} (this repo)**` : name
      return `| ${label} | [Read Online](${siteUrl}) | [${repoUrl.split('/').slice(-2).join('/')}](${repoUrl}) | ${desc} |`
    })
  ].join('\n')
}

function buildBookReadme(spec) {
  const index = fs.readFileSync(path.join(ROOT, spec.key, 'index.md'), 'utf8')
  const date = index.match(/^lastUpdated: (\d{4}-\d{2}-\d{2})$/m)?.[1]
  if (!date) throw new Error('Missing update date for ' + spec.key)
  const updated = new Date(date + 'T00:00:00Z')
  const format = locale => updated.toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' })
  const zhChapters = listChapterLinks(spec.zhChapterDir)
  const enChapters = listChapterLinks(spec.enChapterDir)
  const zhToc = zhChapters.map((c) => `- [${c.title}](./${c.rel})`).join('\n')
  const enToc = enChapters.map((c) => `- [${c.title}](./${c.rel})`).join('\n')

  return `# ${spec.zhTitle}

![${spec.zhName}](./${spec.coverPath})

[在线沉浸阅读 (${SITE_ORIGIN.replace('https://', '')}/${spec.key}/)](${SITE_ORIGIN}/${spec.key}/) | [下载中文版 PDF](./${spec.zhPdf}) | [Download English PDF](./${spec.enPdf}) | [AI 协作规则生成器](${SITE_ORIGIN}/generator) | [English Version](#english-version)

> **版本 ${spec.version} · 更新于 ${format('zh-CN')}**
> ${spec.zhSummary}
>
> 本指南为 [pmer.cn](https://pmer.cn) 主理人 Hunk Wu（[@ai_pmer](https://x.com/ai_pmer)）独立编写的开源工程实战手册，非官方出版物。

---

## 全书章节目录（中文）

${zhToc}

---

## 配套可运行工程与工具

${spec.zhKits}

---

${seriesMatrixZh(spec.key)}

---

## English Version

# ${spec.enTitle}

[Read Online (${SITE_ORIGIN.replace('https://', '')}/en/${spec.key}/)](${SITE_ORIGIN}/en/${spec.key}/) | [Download English PDF](./${spec.enPdf}) | [Download Chinese PDF](./${spec.zhPdf}) | [Rules Generator](${SITE_ORIGIN}/en/generator)

> **Version ${spec.version} · Updated ${format('en-US')}**
> ${spec.enSummary}
>
> Independently authored by Hunk Wu ([pmer.cn](https://pmer.cn) / [@ai_pmer](https://x.com/ai_pmer)). Not affiliated with or endorsed by the model vendor.

## Chapters (English)

${enToc}

## Companion Kits & Resources

${spec.enKits}

${seriesMatrixEn(spec.key)}

## Contributing & License

- Issues, errata, and topic requests are welcome in this repository's Issues tab.
- Full-site source and cross-book PRs live in [${ORG}/ai-coding-blue-books](${HUB_REPO}) (see [CONTRIBUTING.md](./CONTRIBUTING.md)).
- Licensed under MIT & Apache-2.0. See [LICENSE](./LICENSE).
`
}

function buildContributing(spec) {
  return `# Contributing to ${spec.enName}

Thank you for helping improve **${spec.enName}**!

- **Found a typo, outdated CLI flag, or model pricing change?** Open an Issue directly in this repository, or submit a Pull Request to the single-source hub repository: **${HUB_REPO}**.
- **How publishing works:** All chapters, bilingual PDFs, and companion kits are authored, tested, and built in \`${ORG}/ai-coding-blue-books\`, then synced automatically to this standalone repository.
- **Online reading:** ${SITE_ORIGIN}/${spec.key}/ (中文) · ${SITE_ORIGIN}/en/${spec.key}/ (English)
`
}

const BOOK_SPECS = {
  codex: {
    key: 'codex',
    repo: 'codex-blue-book',
    version: 'v1.5.0',
    zhName: 'Codex 蓝皮书',
    enName: 'Codex Blue Book',
    zhTitle: '《Codex 蓝皮书：从入门到架构大师》',
    enTitle: 'Codex Blue Book: From Zero to Production Architecture',
    zhSummary: '聚焦深度推理、科研计算、复杂后端与运维排错，涵盖 GPT-6.3 Astra / GPT-6.2 Sol、GPT-6.1 Terra、Codex CLI 0.179.0 与从 0 到 1 的端到端工程交付。',
    enSummary: 'Focuses on deep reasoning, research computing, complex backend and DevOps debugging, covering GPT-6.3 Astra / GPT-6.2 Sol, GPT-6.1 Terra, Codex CLI 0.179.0, and 0-to-1 delivery.',
    coverPath: 'images/cover.jpg',
    zhChapterDir: 'chapters',
    enChapterDir: 'en',
    zhPdf: 'codex_blue_book_zh.pdf',
    enPdf: 'codex_blue_book_en.pdf',
    zhKits: [
      '- **[examples/ch06-chrome-extension](./examples/ch06-chrome-extension)**：Ch.06 Chrome MV3 扩展实战样例',
      '- **[examples/ch10-saas-mvp](./examples/ch10-saas-mvp)**：Ch.10 Next.js 15 + Supabase + Stripe 商业 SaaS 样例',
      '- **[examples/ch11-expo-mobile](./examples/ch11-expo-mobile)**：Ch.11 Expo SDK 57 跨端原生 App 样例',
      '- **[templates/](./templates)**：主流前后端技术栈 `AGENTS.md` 项目规则模板',
      '- **[case-studies/](./case-studies)** & **[scripts/codex-watchdog/](./scripts/codex-watchdog)**：Ch.08 飞书助理与实战复盘参考',
      '- 配套独立开源项目：[飞书助理 (plugins-codex-feishu)](https://github.com/aipmer/plugins-codex-feishu) · [Codex Switch](https://github.com/aipmer/codex-switch)'
    ].join('\n'),
    enKits: [
      '- **[examples/ch06-chrome-extension](./examples/ch06-chrome-extension)**: Ch.06 Chrome MV3 extension sample',
      '- **[examples/ch10-saas-mvp](./examples/ch10-saas-mvp)**: Ch.10 Next.js 15 + Supabase + Stripe SaaS starter',
      '- **[examples/ch11-expo-mobile](./examples/ch11-expo-mobile)**: Ch.11 Expo SDK 57 cross-platform mobile sample',
      '- **[templates/](./templates)**: Ready-to-drop `AGENTS.md` templates across major frameworks',
      '- **[case-studies/](./case-studies)** & **[scripts/codex-watchdog/](./scripts/codex-watchdog)**: Ch.08 Feishu Assistant & field case studies',
      '- Companion projects: [Feishu Assistant](https://github.com/aipmer/plugins-codex-feishu) · [Codex Switch](https://github.com/aipmer/codex-switch)'
    ].join('\n'),
    copyEntries: [
      { src: 'chapters', dst: 'chapters' },
      { src: 'en', dst: 'en', filter: (name) => /^ch\d+.*\.md$/.test(name) },
      { src: 'codex_blue_book_zh.pdf', dst: 'codex_blue_book_zh.pdf' },
      { src: 'codex_blue_book_en.pdf', dst: 'codex_blue_book_en.pdf' },
      { src: 'images/cover.jpg', dst: 'images/cover.jpg' },
      { src: 'images/cover_en.jpg', dst: 'images/cover_en.jpg' },
      { src: 'examples/ch06-chrome-extension', dst: 'examples/ch06-chrome-extension' },
      { src: 'examples/ch10-saas-mvp', dst: 'examples/ch10-saas-mvp' },
      { src: 'examples/ch11-expo-mobile', dst: 'examples/ch11-expo-mobile' },
      { src: 'templates', dst: 'templates' },
      { src: 'case-studies', dst: 'case-studies' },
      { src: 'scripts/codex-watchdog', dst: 'scripts/codex-watchdog' },
      { src: 'LICENSE', dst: 'LICENSE' }
    ]
  },
  claude: {
    key: 'claude',
    repo: 'claude-blue-book',
    version: 'v1.0.0',
    zhName: 'Claude 蓝皮书',
    enName: 'Claude Blue Book',
    zhTitle: '《Claude 实战蓝皮书：可编程工程原语、画布协同与复杂系统重构指南》',
    enTitle: 'Claude Practical Blue Book: Programmable Primitives, Design Canvases & Legacy Refactoring',
    zhSummary: '聚焦需求沟通、方案规划、系统架构与高质量前端，深入 Claude 5.5 / Fable 5.2 与 Claude Code 五大原语（CLAUDE.md、Skills、Hooks、Subagents、MCP）、Whiteboards、/design 画板与 /ship 自动合并。',
    enSummary: 'Focuses on requirements alignment, system architecture, high-craft frontend, long-horizon agent workflows, and safe legacy refactors with Claude 5.5, Hooks, Whiteboards, /design, and /ship.',
    coverPath: 'images/claude_cover.jpg',
    zhChapterDir: 'claude',
    enChapterDir: 'en/claude',
    zhPdf: 'claude_blue_book_zh.pdf',
    enPdf: 'claude_blue_book_en.pdf',
    zhKits: '- **[examples/claude-hooks-kit](./examples/claude-hooks-kit)**：包含可运行的 `PreToolUse` Bash 危险命令拦截器、敏感文件写保护与只读架构评审子代理配置。',
    enKits: '- **[examples/claude-hooks-kit](./examples/claude-hooks-kit)**: Runnable `PreToolUse` Bash blocker, secret-file write guard, and read-only architecture reviewer subagent.',
    copyEntries: [
      { src: 'claude', dst: 'claude', filter: (name) => /^ch\d+.*\.md$/.test(name) },
      { src: 'en/claude', dst: 'en/claude', filter: (name) => /^ch\d+.*\.md$/.test(name) },
      { src: 'claude_blue_book_zh.pdf', dst: 'claude_blue_book_zh.pdf' },
      { src: 'claude_blue_book_en.pdf', dst: 'claude_blue_book_en.pdf' },
      { src: 'images/claude_cover.jpg', dst: 'images/claude_cover.jpg' },
      { src: 'examples/claude-hooks-kit', dst: 'examples/claude-hooks-kit' },
      { src: 'LICENSE', dst: 'LICENSE' }
    ]
  },
  gemini: {
    key: 'gemini',
    repo: 'gemini-blue-book',
    version: 'v1.0.0',
    zhName: 'Gemini 蓝皮书',
    enName: 'Gemini Blue Book',
    zhTitle: '《Gemini 实战蓝皮书：Google 全域多模态编排与跨端交付指南》',
    enTitle: 'Gemini Practical Blue Book: Multimodal Orchestration & Cross-Platform Delivery with Antigravity',
    zhSummary: '聚焦多模态视觉调试、方案双审与数据洞察，串联 Google Antigravity 2.x、Gemini 4、AI Studio Build Mode、Google Workspace MCP 与 Google Colab 代理扩展。',
    enSummary: 'Focuses on multimodal UI debugging, dual-review planning, and data insights across Google Antigravity 2.x, Gemini 4, AI Studio, Google Workspace MCP, and Google Colab.',
    coverPath: 'images/gemini_cover.jpg',
    zhChapterDir: 'gemini',
    enChapterDir: 'en/gemini',
    zhPdf: 'gemini_blue_book_zh.pdf',
    enPdf: 'gemini_blue_book_en.pdf',
    zhKits: '- **[examples/gemini-antigravity-kit](./examples/gemini-antigravity-kit)**：包含 `AGENTS.md`、路径级 `.agents/rules/ui-multimodal.md`、三视口 `visual-audit` Skill 与零依赖 Gemini 4 配额预算门禁脚本 `check_gemini_quota.mjs`。',
    enKits: '- **[examples/gemini-antigravity-kit](./examples/gemini-antigravity-kit)**: Runnable `AGENTS.md`, glob-scoped `.agents/rules/ui-multimodal.md`, `visual-audit` Skill, and zero-dependency `check_gemini_quota.mjs` budget gate.',
    copyEntries: [
      { src: 'gemini', dst: 'gemini', filter: (name) => /^ch\d+.*\.md$/.test(name) },
      { src: 'en/gemini', dst: 'en/gemini', filter: (name) => /^ch\d+.*\.md$/.test(name) },
      { src: 'gemini_blue_book_zh.pdf', dst: 'gemini_blue_book_zh.pdf' },
      { src: 'gemini_blue_book_en.pdf', dst: 'gemini_blue_book_en.pdf' },
      { src: 'images/gemini_cover.jpg', dst: 'images/gemini_cover.jpg' },
      { src: 'examples/gemini-antigravity-kit', dst: 'examples/gemini-antigravity-kit' },
      { src: 'LICENSE', dst: 'LICENSE' }
    ]
  },
  kimi: {
    key: 'kimi',
    repo: 'kimi-blue-book',
    version: 'v1.0.0',
    zhName: 'Kimi 蓝皮书',
    enName: 'Kimi Blue Book',
    zhTitle: '《Kimi 实战蓝皮书：K3.1 多智能体协作、垂直行业与 PPT/3D 指南》',
    enTitle: 'Kimi Practical Blue Book: K3.1 Multi-Agent Collaboration, Regulated Verticals & Slides/3D',
    zhSummary: '聚焦百万字中文与专业文档深读、高性价比开源私有化部署，涵盖 Kimi K3.1 Pro、Kimi Code（CLI/Web/ACP 跨 IDE）、金融/法律/医药零幻觉审计、Kimi PPT、网页版 3D Make 折叠台灯实战与开放平台 API。',
    enSummary: 'Focuses on 1M-token deep document analysis, cost-effective open-weight self-hosting, Kimi Code CLI/Web/ACP IDE integration, finance/legal/medical citation checks, a folding lamp review in Kimi Slides and 3D Make, and the Kimi API.',
    coverPath: 'images/kimi_cover.jpg',
    zhChapterDir: 'kimi',
    enChapterDir: 'en/kimi',
    zhPdf: 'kimi_blue_book_zh.pdf',
    enPdf: 'kimi_blue_book_en.pdf',
    zhKits: '- **[examples/kimi-k3-kit](./examples/kimi-k3-kit)**：包含 `~/.kimi-code/config.toml` 基线配置、零依赖原文引用核验器 `verify_citations.py` 与参数化 FreeCAD 叶轮脚本 `freecad_turbine_blade.py`。',
    enKits: '- **[examples/kimi-k3-kit](./examples/kimi-k3-kit)**: Production `config.toml`, zero-dependency `verify_citations.py` citation gate, and parametric `freecad_turbine_blade.py` CAD script.',
    copyEntries: [
      { src: 'kimi', dst: 'kimi', filter: (name) => /^ch\d+.*\.md$/.test(name) },
      { src: 'en/kimi', dst: 'en/kimi', filter: (name) => /^ch\d+.*\.md$/.test(name) },
      { src: 'kimi_blue_book_zh.pdf', dst: 'kimi_blue_book_zh.pdf' },
      { src: 'kimi_blue_book_en.pdf', dst: 'kimi_blue_book_en.pdf' },
      { src: 'images/kimi_cover.jpg', dst: 'images/kimi_cover.jpg' },
      { src: 'examples/kimi-k3-kit', dst: 'examples/kimi-k3-kit' },
      { src: 'LICENSE', dst: 'LICENSE' }
    ]
  }
}

const SKIP_DIRS = new Set(['node_modules', '.next', '.expo', 'dist', '.git', '__pycache__'])

function copyRecursive(srcAbs, dstAbs, topFilter) {
  if (!fs.existsSync(srcAbs)) {
    throw new Error(`Missing source path: ${srcAbs}`)
  }
  const st = fs.statSync(srcAbs)
  if (st.isFile()) {
    fs.mkdirSync(path.dirname(dstAbs), { recursive: true })
    fs.copyFileSync(srcAbs, dstAbs)
    return
  }
  fs.mkdirSync(dstAbs, { recursive: true })
  for (const entry of fs.readdirSync(srcAbs, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name) || entry.name === '.DS_Store') continue
    if (topFilter && !topFilter(entry.name)) continue
    const childSrc = path.join(srcAbs, entry.name)
    const childDst = path.join(dstAbs, entry.name)
    if (entry.isDirectory()) {
      copyRecursive(childSrc, childDst, null)
    } else if (entry.isFile()) {
      fs.copyFileSync(childSrc, childDst)
    }
  }
}

function emptyWorktree(repoDir) {
  for (const entry of fs.readdirSync(repoDir)) {
    if (entry === '.git') continue
    fs.rmSync(path.join(repoDir, entry), { recursive: true, force: true })
  }
}

function getRemoteUrl(repoName) {
  const token = process.env.BOOKS_SYNC_TOKEN
  if (token) {
    return `https://x-access-token:${token}@github.com/${ORG}/${repoName}.git`
  }
  return `https://github.com/${ORG}/${repoName}.git`
}

function syncOne(spec) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `sync-${spec.repo}-`))
  const remoteUrl = getRemoteUrl(spec.repo)
  console.log(`\n=== Syncing ${ORG}/${spec.repo} (${shouldPush ? 'PUSH' : 'DRY-RUN'}) ===`)

  try {
    const cloned = git(tmpDir, ['clone', '--depth', '1', '--branch', 'main', remoteUrl, '.'], { allowFail: true })
    if (cloned === null) {
      // Fresh empty repository: initialize main branch cleanly
      git(tmpDir, ['init', '-b', 'main'])
      git(tmpDir, ['remote', 'add', 'origin', remoteUrl])
      console.log(`  Initialized new main branch for empty repo ${ORG}/${spec.repo}`)
    }

    emptyWorktree(tmpDir)

    for (const item of spec.copyEntries) {
      copyRecursive(path.join(ROOT, item.src), path.join(tmpDir, item.dst), item.filter || null)
    }

    fs.writeFileSync(path.join(tmpDir, 'README.md'), buildBookReadme(spec), 'utf8')
    fs.writeFileSync(path.join(tmpDir, 'CONTRIBUTING.md'), buildContributing(spec), 'utf8')

    git(tmpDir, ['add', '-A'])
    const status = git(tmpDir, ['status', '--porcelain'])
    if (!status) {
      console.log(`  No changes for ${ORG}/${spec.repo}; skipped.`)
      return { repo: spec.repo, status: 'unchanged' }
    }

    const lines = status.split('\n').filter(Boolean)
    console.log(`  Staged ${lines.length} changed paths in ${ORG}/${spec.repo}`)

    if (!shouldPush) {
      console.log(lines.slice(0, 20).map((l) => `    ${l}`).join('\n'))
      if (lines.length > 20) console.log(`    ... (+${lines.length - 20} more)`)
      return { repo: spec.repo, status: 'dry-run', changedCount: lines.length }
    }

    if (!git(tmpDir, ['config', 'user.name'], { allowFail: true })) {
      git(tmpDir, ['config', 'user.name', 'aipmer'])
      git(tmpDir, ['config', 'user.email', 'aipmer@users.noreply.github.com'])
    }

    const msg = `sync(${spec.key}): update standalone ${spec.enName} (${spec.version}) from hub ${sourceSha}`
    git(tmpDir, ['commit', '-m', msg])
    git(tmpDir, ['push', '-u', 'origin', 'main'])
    const newSha = git(tmpDir, ['rev-parse', '--short', 'HEAD'])
    console.log(`  Pushed ${ORG}/${spec.repo}@${newSha}`)
    return { repo: spec.repo, status: 'pushed', sha: newSha, changedCount: lines.length }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
}

const invalid = requestedKeys.filter((k) => !BOOK_SPECS[k])
if (invalid.length > 0) {
  console.error(`Unknown book key(s): ${invalid.join(', ')}. Valid keys: ${Object.keys(BOOK_SPECS).join(', ')}`)
  process.exit(1)
}

const summary = requestedKeys.map((k) => syncOne(BOOK_SPECS[k]))
console.log('\n=== Sync Summary ===')
for (const row of summary) {
  console.log(`  - ${ORG}/${row.repo}: ${row.status}${row.sha ? ` (${row.sha})` : ''}${row.changedCount ? ` [${row.changedCount} files]` : ''}`)
}
