import { counterpart } from '../sections.mjs'
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'

const key = 'book-reading-v1'
const chapter = /^(?:chapters\/|en\/|(?:en\/)?(?:claude|gemini|kimi)\/)ch\d+_[\w-]+\.md$/
export const translatedSection = ref('')

type Progress = { path: string, hash: string, label: string }

export function useReading() {
  const { page } = useData()
  const last = ref<Progress>()
  let headings: HTMLElement[] = []
  let languageLinks: HTMLAnchorElement[] = []
  let frame = 0

  function update() {
    const { relativePath: path, title } = page.value
    if (path === 'updates.md' || path === 'en/updates.md') {
      translatedSection.value = /^#(codex|claude|gemini|kimi)$/.test(location.hash) ? location.hash : ''
      return
    }
    if (!chapter.test(path)) return
    let active: HTMLElement | undefined
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 1
    // Font loading and the mobile toolbar can move a freshly targeted heading.
    // Prefer the explicit anchor while it remains near the top of the viewport.
    const targetNode = document.getElementById(location.hash.slice(1)) || document.querySelector(':target')
    const linked = targetNode && headings.find(h => h === targetNode || h.parentElement === targetNode)
    const top = linked?.getBoundingClientRect().top
    if (linked && top != null && top >= 48 && top < innerHeight / 2) {
      active = linked
    } else {
      for (const heading of headings) {
        if (!atEnd && heading.getBoundingClientRect().top > 150) break
        active = heading
      }
    }
    const hash = active?.id || ''
    const target = counterpart(path, hash)
    if (target !== translatedSection.value) {
      translatedSection.value = target
      for (const link of languageLinks) link.hash = target
    }
    if (last.value?.path === path && last.value.hash === hash) return
    const section = active?.parentElement?.textContent?.replace(/\u200b/g, '').trim()
    const chapterTitle = title.split(' | ')[0]
    last.value = { path, hash, label: section ? chapterTitle + ' · ' + section : chapterTitle }
    try { localStorage.setItem(key, JSON.stringify(last.value)) } catch { /* Session only. */ }
  }

  function schedule() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
  }

  function refresh() {
    translatedSection.value = ''
    const file = page.value.relativePath.split('/').pop()!.replace(/\.md$/, '')
    // The Markdown chapter controls are independent of the VitePress language menu.
    languageLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.vp-doc a[href]'))
      .filter(a => a.origin === location.origin && a.pathname.endsWith('/' + file) && a.pathname !== location.pathname)
    headings = Array.from(document.querySelectorAll<HTMLElement>('.vp-doc :is(h2,h3) > span[id^="section-"]'))
    schedule()
  }

  onMounted(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null')
      if (typeof saved?.path === 'string' && chapter.test(saved.path) && typeof saved.hash === 'string' && typeof saved.label === 'string' &&
          /^(section-\d+(-\d+)?)?$/.test(saved.hash)) last.value = saved
    } catch { /* No previous chapter. */ }
    watch(() => page.value.relativePath, refresh, { flush: 'post' })
    refresh()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
  })
  onUnmounted(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    window.removeEventListener('hashchange', schedule)
  })
  return last
}
