import { computed, onMounted, onUnmounted, reactive, toRefs, ref, watch, type Ref } from 'vue'

export type AgentKey = 'codex' | 'claude' | 'gemini' | 'kimi'
type FileKey = 'primary' | 'companion'

export function toolConfig(agent: AgentKey, mode: string, name: string, english: boolean) {
  const strict = mode === 'strict'
  if (agent === 'codex') {
    const note = mode !== 'local' ? '' : english
      ? '# Request access to the specific local service when needed.\n'
      : '# 需要连接本地服务时，按目标申请授权。\n'
    return note + 'approval_policy = "' + (strict ? 'never' : 'on-request') + '"\n' +
      'sandbox_mode = "' + (strict ? 'read-only' : 'workspace-write') + '"\n'
  }
  if (agent === 'claude') {
    if (strict) {
      return JSON.stringify({
        permissions: { defaultMode: 'plan', deny: ['Bash', 'PowerShell', 'Edit', 'Write', 'NotebookEdit', 'Agent'] }
      }, null, 2)
    }
    const guard = `node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));const cmd=d.tool_input?.command||'';const blocked=[/rm\\s+-rf\\s+(\\/|~|\\.)/,/git\\s+push\\s+.*--force/,/\\.env\\b/];if(blocked.some(r=>r.test(cmd))){console.error('Command blocked by project rule');process.exit(2);}"`
    return JSON.stringify({
      permissions: { defaultMode: 'default' },
      hooks: { PreToolUse: [{ matcher: 'Bash', hooks: [{ type: 'command', command: guard }] }] }
    }, null, 2)
  }
  if (agent === 'gemini') {
    const description = JSON.stringify(name + (english ? ' project rules' : ' 项目规则'))
    const header = `---\ntrigger: always_on\ndescription: ${description}\n---\n\n`
    if (strict) return header + (english
      ? 'Review existing files only. Report findings and suggest manual checks. Do not run commands, edit files, use a browser or delegate work.\n'
      : '仅读取现有文件，说明发现并列出人工检查步骤。禁止执行命令、修改文件、操作浏览器或委派任务。\n')
    return header + (english
      ? 'Follow AGENTS.md. Review major design changes before coding. Test UI changes at 390, 768 and 1440 px. Check for clipping, overflow, text below 12 px and broken interactions.\n'
      : '遵循 AGENTS.md，重大方案先评审再实施。界面变更需在 390、768、1440px 下实测，检查文字截断、横向溢出、小于 12px 的文字及交互异常。\n')
  }
  // Keep the signed-in user's model alias and provider registry intact.
  const settings = 'default_permission_mode = "manual"\n'
  if (!strict) return settings
  return settings + 'default_plan_mode = true\n' +
    ['Bash', 'Write', 'Edit', 'Agent'].map(tool =>
      `\n[[permission.rules]]\ndecision = "deny"\npattern = "${tool}"\n`
    ).join('')
}

export function useRuleExport(projectName: Ref<string>, primary: Ref<string>, companion: Ref<string>, english: boolean) {
  const copiedKey = ref<FileKey | ''>('')
  const validName = computed(() => projectName.value.trim().length > 0)
  let revision = 0
  let timer: ReturnType<typeof setTimeout>
  function resetCopy() {
    ++revision
    clearTimeout(timer)
    copiedKey.value = ''
  }
  watch([projectName, primary, companion], resetCopy, { flush: 'sync' })
  onUnmounted(resetCopy)

  async function copyText(text: string, key: FileKey) {
    if (!validName.value) return
    resetCopy()
    const current = revision
    try {
      await navigator.clipboard.writeText(text)
      if (current !== revision) return
      copiedKey.value = key
      timer = setTimeout(resetCopy, 2500)
    } catch {
      if (current === revision) alert(english ? 'Copy failed. Select and copy the preview manually.' : '复制失败，请手动选中预览内容复制。')
    }
  }
  function downloadFile(filename: string, content: string) {
    if (!validName.value) return
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return { copiedKey, validName, copyText, downloadFile }
}

export function useRulePreferences(stacks: string[]) {
  const key = 'book-rule-preferences-v1'
  const defaults = () => ({
    selectedAgent: 'codex' as AgentKey, selectedStack: 'nextjs',
    projectName: 'my-saas-mvp', sandboxLevel: 'standard',
    rules: { antiLoop: true, noPlaceholder: true, noExternalDeps: true, enforceValidation: true }
  })
  const state = reactive(defaults())
  const storageAvailable = ref(true)
  const isAgent = (value: unknown): value is AgentKey =>
    typeof value === 'string' && ['codex', 'claude', 'gemini', 'kimi'].includes(value)

  function clearAgentQuery() {
    const url = new URL(location.href)
    if (!url.searchParams.has('agent')) return
    url.searchParams.delete('agent')
    history.replaceState(history.state, '', url)
  }

  onMounted(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '{}')
      if (isAgent(saved?.selectedAgent)) state.selectedAgent = saved.selectedAgent
      if (stacks.includes(saved?.selectedStack)) state.selectedStack = saved.selectedStack
      if (typeof saved?.projectName === 'string') state.projectName = saved.projectName
      if (['standard', 'strict', 'local'].includes(saved?.sandboxLevel)) state.sandboxLevel = saved.sandboxLevel
      for (const name of Object.keys(state.rules) as (keyof typeof state.rules)[]) {
        if (typeof saved?.rules?.[name] === 'boolean') state.rules[name] = saved.rules[name]
      }
    } catch { /* Ignore corrupt or inaccessible preferences. */ }

    const agent = new URLSearchParams(location.search).get('agent')
    if (isAgent(agent)) state.selectedAgent = agent
    watch(() => state.selectedAgent, clearAgentQuery)
    watch(state, () => {
      try {
        const value = JSON.stringify(state)
        if (value === JSON.stringify(defaults())) localStorage.removeItem(key)
        else localStorage.setItem(key, value)
      } catch { storageAvailable.value = false }
    }, { immediate: true })
  })

  function resetPreferences() {
    clearAgentQuery()
    Object.assign(state, defaults())
  }
  return { ...toRefs(state), resetPreferences, storageAvailable }
}
