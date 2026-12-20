---
title: "AI 协作规则生成器：一键导出 Codex / Claude / Gemini / Kimi 项目规则"
description: "30 秒生成适配 OpenAI Codex (AGENTS.md)、Claude Code (CLAUDE.md + Hooks)、Gemini Antigravity (.agents/rules) 与 Kimi Code (config.toml) 的项目协作规则与配套配置，支持一键复制与下载。"
lastUpdated: 2026-12-20
---

# AI 协作规则生成器（AGENTS.md / CLAUDE.md）

> 给项目立好清晰的协作边界，防止 AI 破坏既有架构、私自安装冗余依赖、陷入死循环盲猜或提交未完成的假代码。支持 **Codex、Claude Code、Gemini Antigravity 与 Kimi Code** 四款工具，主规则文件与工具专属配置分开生成，直接复制或一键下载落盘。

<ClientOnly>
<div class="generator-app">
<div class="rule-preferences">
  <span>{{ storageAvailable ? '工具、项目名和规则设置会保存在此浏览器。' : '浏览器存储不可用，离开页面后设置将丢失。' }}</span>
  <button type="button" @click="resetPreferences">恢复默认设置</button>
</div>
<div class="form-grid">
  <div class="form-group">
    <label class="label">0. 选择目标 AI 编程工具（自动匹配规则格式与配套配置文件）：</label>
    <div class="agent-tabs">
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'codex' }]" @click="selectedAgent = 'codex'">Codex (AGENTS.md + config.toml)</button>
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'claude' }]" @click="selectedAgent = 'claude'">Claude Code (CLAUDE.md + Hooks)</button>
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'gemini' }]" @click="selectedAgent = 'gemini'">Gemini Antigravity (.agents/rules)</button>
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'kimi' }]" @click="selectedAgent = 'kimi'">Kimi Code (AGENTS.md + config.toml)</button>
    </div>
  </div>
  <div class="form-group">
    <label class="label">1. 选择项目技术栈（自动注入对应构建、测试命令与避坑约束）：</label>
    <select v-model="selectedStack" class="select-input">
      <option value="nextjs">Next.js 14/15 (React 全栈)</option>
      <option value="vue3">Vue 3 + Vite + TypeScript</option>
      <option value="fastapi">FastAPI (Python 现代后端)</option>
      <option value="django">Django (Python 经典后端)</option>
      <option value="datascience">Python 数据科学与科研 (Jupyter / PyTorch)</option>
      <option value="spring">Spring Boot (Java 3.x)</option>
      <option value="expo">React Native (Expo 移动端)</option>
      <option value="go">Go (Gin / Fiber)</option>
      <option value="rust">Rust (Axum / Tokio)</option>
      <option value="svelte">SvelteKit (Svelte 5)</option>
      <option value="chrome">Chrome 扩展 (Manifest V3)</option>
      <option value="general">通用项目 / 文档站与自动化脚本</option>
    </select>
  </div>
  <div class="form-group">
    <label class="label" for="project-name">2. 项目名称：</label>
    <input id="project-name" required :aria-invalid="!validName" :aria-describedby="validName ? undefined : 'project-error'" type="text" v-model="projectName" class="text-input" placeholder="例如: my-awesome-saas" />
    <p v-if="!validName" id="project-error" role="alert">请输入项目名称，不能只填空格。</p>
  </div>
  <div class="form-group">
    <label class="label">3. 运行环境与权限边界（防危险操作与数据泄漏）：</label>
    <select v-model="sandboxLevel" class="select-input">
      <option value="standard">标准开发模式（允许安装依赖、跑测试与编译构建；禁止越权访问生产密钥与外部部署）</option>
      <option value="strict">严格只读保护（AI 仅分析代码与输出修改方案，禁止执行终端命令，全部变更走人工 PR 审查）</option>
      <option value="local">本地联调模式（按需申请本地服务访问权限，保留工作区限制）</option>
    </select>
  </div>
  <div class="form-group">
    <label class="label">4. 激活核心安全护栏（防御常见失控场景）：</label>
    <div class="checkbox-group">
      <label v-if="!strict" class="checkbox-item">
        <input type="checkbox" v-model="rules.antiLoop" />
        <span>防自旋死循环：同一编译或测试报错连续修复 2 次不通过立即暂停，输出排错思路，严禁无脑烧 Token 乱试</span>
      </label>
      <label v-if="!strict" class="checkbox-item">
        <input type="checkbox" v-model="rules.noPlaceholder" />
        <span>防虚假伪造：严禁提交含有 // TODO、假 mock 数据或未实现的空函数，所有交付代码必须真实可编译</span>
      </label>
      <label v-if="!strict" class="checkbox-item">
        <input type="checkbox" v-model="rules.noExternalDeps" />
        <span>防滥装依赖：常规逻辑优先使用原生标准库与内置 API，严禁未经确认私自安装体积庞大的非必要外部包</span>
      </label>
      <label class="checkbox-item">
        <input type="checkbox" v-model="rules.enforceValidation" />
        <span v-if="strict">附上供人工执行的验收命令，AI 仅提供方案。</span>
        <span v-else>交付必带测试：阶段性修改完成后必须自动跑通测试与生产构建，退出码为 0 才算完成交付</span>
      </label>
    </div>
  </div>
</div>

<div class="output-section">
  <div class="output-header">
    <span class="output-title">主项目规则文件：<code>{{ primaryFile.path }}</code></span>
    <div class="output-actions">
      <button type="button" class="btn-secondary" :disabled="!validName" @click="downloadFile(primaryFile.downloadName, primaryContent)">
        下载 {{ primaryFile.downloadName }}
      </button>
      <button type="button" class="btn-copy" :disabled="!validName" @click="copyText(primaryContent, 'primary')">
        {{ copiedKey === 'primary' ? '已复制到剪贴板' : '一键复制规则' }}
      </button>
    </div>
  </div>
  <pre class="code-preview"><code>{{ primaryContent }}</code></pre>
</div>

<div class="output-section">
  <div class="output-header">
    <span class="output-title">工具专属配套配置：<code>{{ companionFile.path }}</code></span>
    <div class="output-actions">
      <button type="button" class="btn-secondary" :disabled="!validName" @click="downloadFile(companionFile.downloadName, companionContent)">
        下载 {{ companionFile.downloadName }}
      </button>
      <button type="button" class="btn-copy" :disabled="!validName" @click="copyText(companionContent, 'companion')">
        {{ copiedKey === 'companion' ? '已复制到剪贴板' : '复制配套配置' }}
      </button>
    </div>
  </div>
  <p class="companion-hint">{{ companionFile.hint }}</p>
  <p v-if="strict" class="companion-hint">只读规则约束协作方式。只读沙盒或计划模式仍可能允许部分命令，需要完全禁用终端时，请同时关闭客户端的命令工具。</p>
  <pre class="code-preview"><code>{{ companionContent }}</code></pre>
</div>
</div>
</ClientOnly>

<script setup lang="ts">
import { computed } from 'vue'

import { useRulePreferences, toolConfig, useRuleExport, type AgentKey } from './.vitepress/ruleExports'

const stackConfigs: Record<string, { name: string; buildCmd: string; testCmd: string; specificRules: string[] }> = {
  nextjs: {
    name: 'Next.js (App Router) + TypeScript',
    buildCmd: 'npm run build',
    testCmd: 'npm run lint && npm test',
    specificRules: [
      '所有组件默认优先为 React Server Component，仅在需要客户端交互时添加 "use client"',
      '样式使用 Tailwind CSS，不得在组件中混入纯内联全局 style',
      '环境变量严格区分 NEXT_PUBLIC_ 前缀，服务端敏感密钥严禁泄漏至客户端'
    ]
  },
  vue3: {
    name: 'Vue 3 + Vite + Pinia',
    buildCmd: 'npm run build',
    testCmd: 'npm run lint && vue-tsc --noEmit',
    specificRules: [
      '一律采用 <script setup lang="ts"> Composition API 编写',
      '状态管理使用 Pinia，禁止使用遗留 Vuex',
      '严格处理响应式解构，使用 storeToRefs 避免响应式丢失'
    ]
  },
  fastapi: {
    name: 'FastAPI + Pydantic v2',
    buildCmd: 'python -m compileall .',
    testCmd: 'pytest -v && ruff check .',
    specificRules: [
      '全面使用 Pydantic v2 模型进行入参校验与序列化',
      '异步函数显式标明 async def，数据库会话必须采用 AsyncSession 依赖注入',
      '所有路由 endpoint 必须附带清晰的 response_model 定义'
    ]
  },
  django: {
    name: 'Django + DRF',
    buildCmd: 'python manage.py check',
    testCmd: 'python manage.py test && flake8',
    specificRules: [
      '涉及数据表修改必须自动生成与执行 makemigrations，禁止手写裸 SQL 迁移',
      '严禁在视图层编写 N+1 查询，显式使用 select_related / prefetch_related'
    ]
  },
  datascience: {
    name: 'Python 数据科学与科研 (Jupyter / PyTorch)',
    buildCmd: 'python -m compileall src/',
    testCmd: 'pytest -v && ruff check src/',
    specificRules: [
      '所有实验脚本固定随机种子（random / numpy / torch），并将超参数与数据版本写入日志确保可复现',
      '原始数据集只读挂载，清洗与中间特征写入独立输出目录，严禁覆盖原始数据',
      '将核心建模逻辑沉淀在 src/ 模块中，Notebook 仅保留实验调用、图表输出与结论记录'
    ]
  },
  spring: {
    name: 'Spring Boot 3 + Java 21',
    buildCmd: './gradlew build -x test',
    testCmd: './gradlew check',
    specificRules: [
      '统一使用构造器注入 (Constructor Injection)，禁止使用 @Autowired 字段注入',
      '实体类与 DTO 严格解耦，不得将 JPA 实体直接作为 API 返回体'
    ]
  },
  expo: {
    name: 'React Native + Expo (SDK 57+)',
    buildCmd: 'npx expo export --platform web',
    testCmd: 'npx expo lint && npx --yes expo-doctor',
    specificRules: [
      '严禁直接引用未经 Expo 兼容验证的底层 iOS/Android 裸原生模块',
      '优先使用 NativeWind (Tailwind) 进行多端自适应排版',
      '安全区域必须包裹 SafeAreaProvider 与 SafeAreaView'
    ]
  },
  go: {
    name: 'Go 1.22+ (Gin / Fiber)',
    buildCmd: 'go build -v ./...',
    testCmd: 'go test -v ./... && golangci-lint run',
    specificRules: [
      '错误处理遵循 if err != nil 显式包装，严禁直接忽略 error 返回值',
      'Context 必须作为第一个参数透传，禁止跨 Goroutine 共享未同步状态'
    ]
  },
  rust: {
    name: 'Rust (Axum + Tokio)',
    buildCmd: 'cargo check',
    testCmd: 'cargo test && cargo clippy -- -D warnings',
    specificRules: [
      '严禁滥用 unwrap() 或 expect()，生产链路使用 Result 与 thiserror 向上抛出',
      '严格遵循所有权与生命周期机制，避免无意义的 clone()'
    ]
  },
  svelte: {
    name: 'SvelteKit + Svelte 5',
    buildCmd: 'npm run build',
    testCmd: 'npm run check',
    specificRules: [
      '使用 Svelte 5 Runes ($state, $derived, $effect) 替代旧式响应式声明',
      'Server 路由与 Client 组件严格物理隔离'
    ]
  },
  chrome: {
    name: 'Chrome Extension (Manifest V3)',
    buildCmd: 'node scripts/validate.js',
    testCmd: 'npm test',
    specificRules: [
      '严格遵循 MV3 CSP：严禁使用 eval() 与任何 HTML 内联脚本',
      'Service Worker 具备短暂休眠特性，状态持久化必须写入 chrome.storage.local',
      '申请权限遵循最小特权原则，默认优先使用 activeTab'
    ]
  },
  general: {
    name: '通用项目 / 文档站与自动化脚本',
    buildCmd: 'npm run build',
    testCmd: 'npm test',
    specificRules: [
      '修改文档或脚本前先盘点关联引用与构建入口，避免遗留死链或破坏现有自动化任务',
      '严禁将 API Key、Cookie、Token 或本机私密路径写入仓库代码与文档'
    ]
  }
}

const { selectedAgent, selectedStack, projectName, sandboxLevel, rules, resetPreferences, storageAvailable } =
  useRulePreferences(Object.keys(stackConfigs))
const strict = computed(() => sandboxLevel.value === 'strict')

const sandboxText: Record<string, string> = {
  standard: '- 标准开发模式：允许在项目内执行依赖安装、测试与代码构建；严禁任何生产部署、外部密钥读取或越权写操作。',
  strict: '- 严格只读保护：智能体仅具备文件阅读与方案输出权限，禁止执行终端命令；所有变更必须由人工审查后合并。',
  local: '- 本地联调模式：仅在项目内开发和验证。访问本地端口、Docker 或测试 API 前核对目标并按需申请权限。删库、覆盖配置、推送或部署须事先人工确认。'
}

const primaryFile = computed(() => {
  if (selectedAgent.value === 'claude') {
    return { path: 'CLAUDE.md', downloadName: 'CLAUDE.md' }
  }
  return { path: 'AGENTS.md', downloadName: 'AGENTS.md' }
})

const companionFile = computed(() => {
  const map: Record<AgentKey, { path: string; downloadName: string; hint: string }> = {
    codex: {
      path: '~/.codex/config.toml',
      downloadName: 'config.toml',
      hint: '合并到已有配置，保留账号的模型选择。本地联调不自动开放网络或工作区外写入。'
    },
    claude: {
      path: '.claude/settings.json',
      downloadName: 'settings.json',
      hint: '只读时使用计划模式并拒绝命令和编辑工具。开发时用 Node.js 的 PreToolUse 示例检查常见危险命令。'
    },
    gemini: {
      path: '.agents/rules/project.md',
      downloadName: 'project.md',
      hint: '将此文件放入 .agents/rules/，与项目 AGENTS.md 配合使用。'
    },
    kimi: {
      path: '~/.kimi-code/config.toml',
      downloadName: 'config.toml',
      hint: '合并到配置顶层，保留已登录的模型与服务设置。计划模式适用于新建交互会话。'
    }
  }
  return map[selectedAgent.value]
})

const primaryContent = computed(() => {
  const stack = stackConfigs[selectedStack.value]
  const pName = projectName.value.trim()
  if (!pName) return ''

  let core = `## 项目指纹\n`
  core += `- **项目名称**：${pName}\n`
  core += `- **目标技术栈**：${stack.name}\n`
  if (strict.value) {
    core += `\n${sandboxText.strict}\n`
    core += "只分析已有材料，列出问题、建议与未验证项。不得修改文件、调用命令或委派执行。\n"
    if (rules.value.enforceValidation) {
      core += `\n## 仅供人工执行的验收清单\n\n\`\`\`bash\n${stack.testCmd}\n${stack.buildCmd}\n\`\`\`\n`
    }
    return '# ' + primaryFile.value.path + '\n\n' + core
  }
  core += `- **协作原则**：小改优于大改，先读清上下文再动代码，禁止编造未核实的配置或测试结果\n\n`

  core += `## 运行环境与权限边界\n`
  core += `${sandboxText[sandboxLevel.value]}\n\n`

  core += `## 核心安全护栏\n`
  let idx = 1
  if (rules.value.antiLoop) {
    core += `${idx++}. **防自旋死循环**：如果同一编译或测试报错连续修复 2 次仍未通过，必须立即暂停，输出完整排查思路并等待确认，严禁盲目重试。\n`
  }
  if (rules.value.noPlaceholder) {
    core += `${idx++}. **防虚假伪造**：严禁提交含有 \`// TODO\`、\`pass\`、占位函数或虚构假数据的半成品，所有交付代码必须真实可运行。\n`
  }
  if (rules.value.noExternalDeps) {
    core += `${idx++}. **防滥装依赖**：常规逻辑优先使用原生标准库与现有依赖，严禁未经确认私自引入重量级外部包。\n`
  }
  stack.specificRules.forEach((rule: string) => {
    core += `${idx++}. **技术栈约束**：${rule}\n`
  })
  core += `\n`

  if (rules.value.enforceValidation) {
    core += `## 交付验收命令\n`
    core += `阶段性修改完成后，必须按顺序跑通以下命令并确认退出码为 0：\n\n`
    core += `\`\`\`bash\n# 1. 运行静态检查与单元测试\n${stack.testCmd}\n\n# 2. 验证构建产物\n${stack.buildCmd}\n\`\`\`\n`
  }

  if (selectedAgent.value === 'claude') {
    return `# CLAUDE.md（Claude Code 常驻项目规则）\n\n> 若团队同时使用多款工具，可把通用边界维护在根目录 \`AGENTS.md\`，在本文开头写一行 \`@AGENTS.md\` 直接复用。\n\n${core}`
  }

  return `# 项目协作规则 (AGENTS.md)\n\n${core}`
})

const companionContent = computed(() => {
  const name = projectName.value.trim()
  return name ? toolConfig(selectedAgent.value, sandboxLevel.value, name, false) : ''
})

const { validName, copiedKey, copyText, downloadFile } = useRuleExport(
  projectName, primaryContent, companionContent, false
)
</script>

<style scoped>
#project-error {
  color: var(--vp-c-danger-1);
  font-size: 14px;
  margin: 4px 0 0;
}
.output-actions button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.generator-app {
  margin-top: 24px;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}
.agent-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.agent-tab {
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}
.agent-tab.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}
.form-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: var(--vp-c-bg-soft);
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
}
.label {
  font-weight: 600;
  font-size: 14px;
  color: var(--vp-c-text-1);
}
.select-input, .text-input {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.checkbox-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  line-height: 1.5;
  cursor: pointer;
  color: var(--vp-c-text-2);
}
.checkbox-item input {
  margin-top: 3px;
}
.checkbox-item:hover {
  color: var(--vp-c-text-1);
}
.output-section {
  margin-top: 24px;
  max-width: 100%;
  min-width: 0;
}
.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.output-title {
  font-weight: 600;
  font-size: 14px;
}
.output-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.companion-hint {
  margin: 0 0 8px 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.btn-copy,
.btn-secondary {
  padding: 7px 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s, border-color 0.2s;
}
.btn-copy {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  border: 1px solid var(--vp-c-brand-1);
}
.btn-secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}
.btn-copy:hover {
  opacity: 0.9;
}
.btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.code-preview {
  max-width: 100%;
  box-sizing: border-box;
  background: var(--vp-c-bg-alt);
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.5;
  border: 1px solid var(--vp-c-divider);
}
.code-preview code {
  font-size: 13px;
}
</style>
