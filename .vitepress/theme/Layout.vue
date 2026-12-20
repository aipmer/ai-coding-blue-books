<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import DefaultTheme, { useSidebar } from 'vitepress/theme'
import { useReading } from './reading'
import { useData, withBase } from 'vitepress'

const { Layout } = DefaultTheme
const { hasSidebar } = useSidebar()
const { lang, frontmatter } = useData()
const last = useReading()

const STORAGE_KEY = 'book-sidebar-collapsed'
const collapsed = ref(false)

const isEnglish = computed(() => lang.value.startsWith('en'))
const toggleLabel = computed(() => {
  if (collapsed.value) {
    return isEnglish.value ? 'Expand sidebar' : '展开目录'
  }
  return isEnglish.value ? 'Collapse sidebar' : '收起目录'
})

function syncHtmlClass() {
  if (typeof document === 'undefined') return
  const active = hasSidebar.value && collapsed.value
  document.documentElement.classList.toggle('sidebar-collapsed', active)
}

function toggleSidebar() {
  collapsed.value = !collapsed.value
  try {
    localStorage.setItem(STORAGE_KEY, collapsed.value ? '1' : '0')
  } catch {
    // ignore storage errors in restricted contexts
  }
  syncHtmlClass()
}

onMounted(() => {
  try {
    collapsed.value = localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    collapsed.value = false
  }
  syncHtmlClass()
})

watch([hasSidebar, collapsed], syncHtmlClass)

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('sidebar-collapsed')
  }
})
</script>

<template>
  <Layout>
    <template #home-hero-actions-after>
      <a v-if="last" class="book-link resume-reading"
        :href="withBase('/' + last.path.slice(0, -3)) + (last.hash ? '#' + last.hash : '')">
        {{ isEnglish ? 'Continue reading' : '继续阅读' }} · {{ last.label }}
      </a>
    </template>
    <template #home-features-before>
      <nav class="book-starts" :aria-label="isEnglish ? 'Reading shortcuts' : '阅读快捷入口'">
        <span>{{ isEnglish ? 'Start with chapter 1' : '从第一章开始' }}</span>
        <a v-for="book in frontmatter.starts" :key="book.name" class="book-link"
          :href="withBase(book.link)">{{ book.name }}</a>
        <a class="book-link latest-updates" :href="withBase(isEnglish ? '/en/updates' : '/updates')">
          {{ isEnglish ? 'Recent updates' : '最近更新' }}
        </a>
      </nav>
    </template>
    <template #doc-before>
      <p v-if="frontmatter.readingMinutes" class="reading-time">
        {{ isEnglish ? 'Estimated reading time · ' + frontmatter.readingMinutes + ' min' : '预计阅读 ' + frontmatter.readingMinutes + ' 分钟' }}
      </p>
    </template>
    <template #doc-footer-before>
      <div v-if="frontmatter.resource" class="vp-doc">
        {{ isEnglish ? 'Further resources' : '配套资源' }} ·
        <a class="book-link" :href="withBase(frontmatter.resource.link)"
          :target="frontmatter.resource.link.startsWith('https:') ? '_blank' : undefined"
          rel="noopener noreferrer">{{ frontmatter.resource.text }}</a>
      </div>
    </template>
    <template #nav-bar-content-before>
      <button
        v-if="hasSidebar"
        type="button"
        class="sidebar-fold-btn"
        :class="{ 'is-collapsed': collapsed }"
        :aria-expanded="!collapsed"
        :aria-label="toggleLabel"
        :title="toggleLabel"
        @click="toggleSidebar"
      >
        <svg
          v-if="!collapsed"
          class="sidebar-fold-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M11 6h10" />
          <path d="M11 12h10" />
          <path d="M11 18h10" />
          <path d="M7 9l-3 3 3 3" />
        </svg>
        <svg
          v-else
          class="sidebar-fold-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M3 6h10" />
          <path d="M3 12h10" />
          <path d="M3 18h10" />
          <path d="M17 9l3 3-3 3" />
        </svg>
      </button>
    </template>
  </Layout>
</template>
