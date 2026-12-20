---
title: "AI Collaboration Rules Generator: Codex, Claude Code, Gemini Antigravity & Kimi Code"
description: "Generate ready-to-drop project rules and tool-specific configs in 30 seconds for OpenAI Codex (AGENTS.md), Claude Code (CLAUDE.md + Hooks), Gemini Antigravity (.agents/rules), and Kimi Code (config.toml)."
lastUpdated: 2026-12-20
---

# AI Collaboration Rules Generator (AGENTS.md / CLAUDE.md)

> Set clear engineering guardrails before an agent touches your repository—prevent architecture drift, unvetted packages, fake stubs, or infinite retry loops. Switch across **Codex, Claude Code, Gemini Antigravity, and Kimi Code**, then copy or download both the primary rules file and its companion tool config separately.

<ClientOnly>
<div class="generator-app">
<div class="rule-preferences">
  <span>{{ storageAvailable ? 'Settings and project name are saved in this browser.' : 'Browser storage unavailable. Changes last until you leave.' }}</span>
  <button type="button" @click="resetPreferences">Reset settings</button>
</div>
<div class="form-grid">
  <div class="form-group">
    <label class="label">0. Select Target AI Coding Agent (matches rules format & companion config):</label>
    <div class="agent-tabs">
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'codex' }]" @click="selectedAgent = 'codex'">Codex (AGENTS.md + config.toml)</button>
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'claude' }]" @click="selectedAgent = 'claude'">Claude Code (CLAUDE.md + Hooks)</button>
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'gemini' }]" @click="selectedAgent = 'gemini'">Gemini Antigravity (.agents/rules)</button>
      <button type="button" :class="['agent-tab', { active: selectedAgent === 'kimi' }]" @click="selectedAgent = 'kimi'">Kimi Code (AGENTS.md + config.toml)</button>
    </div>
  </div>
  <div class="form-group">
    <label class="label">1. Select Stack / Framework:</label>
    <select v-model="selectedStack" class="select-input">
      <option value="nextjs">Next.js 14/15 (Full-stack React)</option>
      <option value="vue3">Vue 3 + Vite + TypeScript</option>
      <option value="fastapi">FastAPI (Python Backend)</option>
      <option value="django">Django (Python Backend)</option>
      <option value="datascience">Python Data Science & Research (Jupyter / PyTorch)</option>
      <option value="spring">Spring Boot (Java 3.x)</option>
      <option value="expo">React Native (Expo Mobile)</option>
      <option value="go">Go (Gin / Fiber)</option>
      <option value="rust">Rust (Axum / Tokio)</option>
      <option value="svelte">SvelteKit (Svelte 5)</option>
      <option value="chrome">Chrome Extension (Manifest V3)</option>
      <option value="general">General Repository / Docs & Automation Scripts</option>
    </select>
  </div>
  <div class="form-group">
    <label class="label" for="project-name">2. Project Name:</label>
    <input id="project-name" required :aria-invalid="!validName" :aria-describedby="validName ? undefined : 'project-error'" type="text" v-model="projectName" class="text-input" placeholder="e.g.: my-awesome-saas" />
    <p v-if="!validName" id="project-error" role="alert">Enter a project name. Spaces alone are invalid.</p>
  </div>
  <div class="form-group">
    <label class="label">3. Execution Environment & Permissions:</label>
    <select v-model="sandboxLevel" class="select-input">
      <option value="standard">Standard Development Mode (Install, test, build allowed; no production writes or secret leakage)</option>
      <option value="strict">Strict Read-Only Protection (AI only proposes plans/diffs; terminal execution banned; human PR review required)</option>
      <option value="local">Local integration (request service access as needed, keep workspace restrictions)</option>
    </select>
  </div>
  <div class="form-group">
    <label class="label">4. Core Safety Guardrails:</label>
    <div class="checkbox-group">
      <label v-if="!strict" class="checkbox-item">
        <input type="checkbox" v-model="rules.antiLoop" />
        <span>Stop Infinite Loops (Prevent Loop): Abort on 2 consecutive test/build failures and emit diagnostic notes instead of blindly retrying</span>
      </label>
      <label v-if="!strict" class="checkbox-item">
        <input type="checkbox" v-model="rules.noPlaceholder" />
        <span>Ban Fake Stubs (No Placeholders): Strictly forbid TODOs, mock stubs, or empty functions; all delivered code must be runnable</span>
      </label>
      <label v-if="!strict" class="checkbox-item">
        <input type="checkbox" v-model="rules.noExternalDeps" />
        <span>Dependency Guard: Prefer standard libraries and built-in APIs; forbid unapproved heavy third-party packages</span>
      </label>
      <label class="checkbox-item">
        <input type="checkbox" v-model="rules.enforceValidation" />
        <span v-if="strict">Include a checklist for a human to run. The agent only proposes a plan.</span>
        <span v-else>Deliver with Tests (Verification Specs): Must run automated tests and production build checks with exit code 0 before delivery</span>
      </label>
    </div>
  </div>
</div>

<div class="output-section">
  <div class="output-header">
    <span class="output-title">Primary Project Rules: <code>{{ primaryFile.path }}</code></span>
    <div class="output-actions">
      <button type="button" class="btn-secondary" :disabled="!validName" @click="downloadFile(primaryFile.downloadName, primaryContent)">
        Download {{ primaryFile.downloadName }}
      </button>
      <button type="button" class="btn-copy" :disabled="!validName" @click="copyText(primaryContent, 'primary')">
        {{ copiedKey === 'primary' ? 'Copied to Clipboard' : 'Copy Rules' }}
      </button>
    </div>
  </div>
  <pre class="code-preview"><code>{{ primaryContent }}</code></pre>
</div>

<div class="output-section">
  <div class="output-header">
    <span class="output-title">Companion Tool Config: <code>{{ companionFile.path }}</code></span>
    <div class="output-actions">
      <button type="button" class="btn-secondary" :disabled="!validName" @click="downloadFile(companionFile.downloadName, companionContent)">
        Download {{ companionFile.downloadName }}
      </button>
      <button type="button" class="btn-copy" :disabled="!validName" @click="copyText(companionContent, 'companion')">
        {{ copiedKey === 'companion' ? 'Copied to Clipboard' : 'Copy Config' }}
      </button>
    </div>
  </div>
  <p class="companion-hint">{{ companionFile.hint }}</p>
  <p v-if="strict" class="companion-hint">A read-only sandbox or plan mode can still permit some commands. Disable terminal tools in the client to enforce a complete ban.</p>
  <pre class="code-preview"><code>{{ companionContent }}</code></pre>
</div>
</div>
</ClientOnly>

<script setup lang="ts">
import { computed } from 'vue'

import { useRulePreferences, toolConfig, useRuleExport, type AgentKey } from '../.vitepress/ruleExports'

const stackConfigs: Record<string, { name: string; buildCmd: string; testCmd: string; specificRules: string[] }> = {
  nextjs: {
    name: 'Next.js (App Router) + TypeScript',
    buildCmd: 'npm run build',
    testCmd: 'npm run lint && npm test',
    specificRules: [
      'Components default to React Server Components; only add "use client" when interaction is required',
      'Use Tailwind CSS; inline arbitrary style objects are prohibited',
      'Strictly separate server envs from client NEXT_PUBLIC_ variables'
    ]
  },
  vue3: {
    name: 'Vue 3 + Vite + Pinia',
    buildCmd: 'npm run build',
    testCmd: 'npm run lint && vue-tsc --noEmit',
    specificRules: [
      'Standardize on <script setup lang="ts"> Composition API',
      'Use Pinia for global state; legacy Vuex is banned',
      'Handle reactive destructuring with storeToRefs to avoid reactivity loss'
    ]
  },
  fastapi: {
    name: 'FastAPI + Pydantic v2',
    buildCmd: 'python -m compileall .',
    testCmd: 'pytest -v && ruff check .',
    specificRules: [
      'Use Pydantic v2 for payload validation and serialization',
      'Explicitly declare async def endpoints with AsyncSession dependency injection',
      'All endpoints must specify an explicit response_model'
    ]
  },
  django: {
    name: 'Django + DRF',
    buildCmd: 'python manage.py check',
    testCmd: 'python manage.py test && flake8',
    specificRules: [
      'Schema changes must run via makemigrations; raw SQL migrations are banned',
      'Avoid N+1 queries by using select_related / prefetch_related'
    ]
  },
  datascience: {
    name: 'Python Data Science & Research (Jupyter / PyTorch)',
    buildCmd: 'python -m compileall src/',
    testCmd: 'pytest -v && ruff check src/',
    specificRules: [
      'Pin random seeds (random / numpy / torch) and log hyperparameters plus dataset versions for reproducibility',
      'Mount raw datasets read-only; write derived features and checkpoints to dedicated output folders',
      'Keep reusable modeling code in src/ modules and reserve notebooks for experiments, charts, and findings'
    ]
  },
  spring: {
    name: 'Spring Boot 3 + Java 21',
    buildCmd: './gradlew build -x test',
    testCmd: './gradlew check',
    specificRules: [
      'Use Constructor Injection; field-level @Autowired is prohibited',
      'Strictly decouple entity models from API transfer DTOs'
    ]
  },
  expo: {
    name: 'React Native + Expo (SDK 57+)',
    buildCmd: 'npx expo export --platform web',
    testCmd: 'npx expo lint && npx --yes expo-doctor',
    specificRules: [
      'Never reference bare iOS/Android native modules without Expo config plugins',
      'Prefer NativeWind (Tailwind) for responsive layouts across mobile screens',
      'Wrap all views within SafeAreaProvider and SafeAreaView'
    ]
  },
  go: {
    name: 'Go 1.22+ (Gin / Fiber)',
    buildCmd: 'go build -v ./...',
    testCmd: 'go test -v ./... && golangci-lint run',
    specificRules: [
      'Wrap errors with context (if err != nil); never swallow errors silently',
      'Context must be passed as the first parameter; avoid unsynchronized Goroutines'
    ]
  },
  rust: {
    name: 'Rust (Axum + Tokio)',
    buildCmd: 'cargo check',
    testCmd: 'cargo test && cargo clippy -- -D warnings',
    specificRules: [
      'Ban unwrap() or expect() in production paths; propagate errors via Result and thiserror',
      'Honor ownership and lifetimes without superfluous clone() calls'
    ]
  },
  svelte: {
    name: 'SvelteKit + Svelte 5',
    buildCmd: 'npm run build',
    testCmd: 'npm run check',
    specificRules: [
      'Use Svelte 5 Runes ($state, $derived, $effect) instead of legacy reactive declarations',
      'Isolate server endpoints and client component logic'
    ]
  },
  chrome: {
    name: 'Chrome Extension (Manifest V3)',
    buildCmd: 'node scripts/validate.js',
    testCmd: 'npm test',
    specificRules: [
      'Strict MV3 CSP: eval() and inline <script> tags are banned',
      'Service Workers are ephemeral; state must persist in chrome.storage.local',
      'Adhere to least privilege; prefer activeTab over broad host permissions'
    ]
  },
  general: {
    name: 'General Repository / Docs & Automation Scripts',
    buildCmd: 'npm run build',
    testCmd: 'npm test',
    specificRules: [
      'Audit references, links, and CI entrypoints before moving or renaming files',
      'Never commit API keys, cookies, tokens, or local private paths into repository files'
    ]
  }
}

const { selectedAgent, selectedStack, projectName, sandboxLevel, rules, resetPreferences, storageAvailable } =
  useRulePreferences(Object.keys(stackConfigs))
const strict = computed(() => sandboxLevel.value === 'strict')

const sandboxText: Record<string, string> = {
  standard: '- Standard Development Mode: Package installation, testing, and building are allowed. Production writes and credential leakage are strictly forbidden.',
  strict: '- Strict Read-Only Protection: Agent operates read-only. Terminal commands are forbidden and all changes require human review via Pull Requests.',
  local: '- Local integration: Work within the project. Check the target and request access to local services, Docker or test APIs as needed. Get approval before deleting data, replacing configuration, pushing or deploying.'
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
      hint: 'Merge into your config to keep model settings. Local integration does not grant unrestricted network or file access.'
    },
    claude: {
      path: '.claude/settings.json',
      downloadName: 'settings.json',
      hint: 'Read-only mode denies shell and editing tools. Development modes use a Node.js PreToolUse hook for selected risky commands.'
    },
    gemini: {
      path: '.agents/rules/project.md',
      downloadName: 'project.md',
      hint: 'Save under .agents/rules/ alongside the root AGENTS.md.'
    },
    kimi: {
      path: '~/.kimi-code/config.toml',
      downloadName: 'config.toml',
      hint: 'Merge at the top level and keep your signed-in provider and model. Plan mode applies to new interactive sessions.'
    }
  }
  return map[selectedAgent.value]
})

const primaryContent = computed(() => {
  const stack = stackConfigs[selectedStack.value]
  const pName = projectName.value.trim()
  if (!pName) return ''

  let core = `## Project Signature\n`
  core += `- **Project Name**: ${pName}\n`
  core += `- **Target Stack**: ${stack.name}\n`
  if (strict.value) {
    core += `\n${sandboxText.strict}\n`
    core += "Inspect existing material and report findings, suggestions and unverified items. Do not edit files, run commands or delegate execution.\n"
    if (rules.value.enforceValidation) {
      core += `\n## Manual verification for the human reviewer only\n\n\`\`\`bash\n${stack.testCmd}\n${stack.buildCmd}\n\`\`\`\n`
    }
    return '# ' + primaryFile.value.path + '\n\n' + core
  }
  core += `- **Collaboration Principle**: Prefer small, verifiable edits; inspect existing code first and never fabricate unverified configs or test passes\n\n`

  core += `## Execution Boundaries\n`
  core += `${sandboxText[sandboxLevel.value]}\n\n`

  core += `## Core Engineering Guardrails\n`
  let idx = 1
  if (rules.value.antiLoop) {
    core += `${idx++}. **Stop Infinite Loops (Prevent Loop)**: If compilation or tests fail twice in a row, halt immediately, summarize the root cause, and wait for direction instead of guessing.\n`
  }
  if (rules.value.noPlaceholder) {
    core += `${idx++}. **Ban Fake Stubs (No Placeholders)**: No \`// TODO\`, \`pass\`, or fabricated mock stubs. All delivered code must be runnable.\n`
  }
  if (rules.value.noExternalDeps) {
    core += `${idx++}. **Dependency Guard**: Prefer standard libraries and existing packages; never add heavyweight third-party dependencies without approval.\n`
  }
  stack.specificRules.forEach((rule: string) => {
    core += `${idx++}. **Stack-Specific**: ${rule}\n`
  })
  core += `\n`

  if (rules.value.enforceValidation) {
    core += `## Deliver with Tests (Verification Specs)\n`
    core += `Before marking any task complete, run the following commands and verify exit code 0:\n\n`
    core += `\`\`\`bash\n# 1. Lint & Unit Tests\n${stack.testCmd}\n\n# 2. Build Verification\n${stack.buildCmd}\n\`\`\`\n`
  }

  if (selectedAgent.value === 'claude') {
    return `# CLAUDE.md (Claude Code Standing Project Rules)\n\n> If your team shares rules across multiple agents, keep common rules in root \`AGENTS.md\` and include \`@AGENTS.md\` at the top of this file.\n\n${core}`
  }

  return `# Project Collaboration Rules (AGENTS.md)\n\n${core}`
})

const companionContent = computed(() => {
  const name = projectName.value.trim()
  return name ? toolConfig(selectedAgent.value, sandboxLevel.value, name, true) : ''
})

const { validName, copiedKey, copyText, downloadFile } = useRuleExport(
  projectName, primaryContent, companionContent, true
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
