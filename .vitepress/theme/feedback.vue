<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const selected = ref(true)
const csv = computed(() => [
  'id,base,hinge,glare',
  'P01,1,1,0','P02,1,0,1','P03,1,1,0','P04,1,0,0',
  'P05,1,1,0','P06,1,0,1','P07,1,0,0', 'P08,' + Number(selected.value) + ',0,0',
  'P09,0,1,0','P10,0,1,0','P11,0,0,1','P12,0,0,0'
])
const counts = computed(() => [1,2,3].map(i =>
  csv.value.slice(1).reduce((sum, row) => sum + Number(row.split(',')[i]), 0)))
const total = computed(() => counts.value.reduce((a, b) => a+b, 0))
</script>

<template>
  <div id="chart" class="survey">
    <div class="caption">02 / 04 · {{ en ? 'Practice survey · multiple responses' : '模拟试用 · 可多选' }}</div>
    <strong aria-live="polite">{{ en ? counts[0] + ' of 12 testers found the base bulky' : '12 人中有 ' + counts[0] + ' 人嫌底座占地方' }}</strong>
    <div class="bar" v-for="(n, i) in counts" :key="i">
      <span>{{ (en ? ['Base','Hinge','Glare'] : ['底座','转轴','眩光'])[i] }}</span>
      <div class="track"><div :style="{width: n/12*100 + '%'}"></div></div>
      <b>{{ n }}</b>
    </div>
    <div class="caption">{{ en ? '12 testers · ' + total + ' selections' : '12 人 · 共勾选 ' + total + ' 次' }}</div>
    <div class="controls">
      <label><input type="checkbox" v-model="selected"> {{ en ? 'P08 flagged the base' : 'P08 勾选了底座问题' }}</label>
      <a :href="'data:text/csv;charset=utf-8,' + encodeURIComponent(csv.join('\r\n')+'\r\n')" download="lamp.csv">{{ en ? 'Download current CSV' : '下载当前 CSV' }}</a>
    </div>
  </div>
</template>

<style scoped>
.survey { background:var(--vp-c-bg-soft); border:1px solid var(--vp-c-divider); border-radius:14px; padding:clamp(1rem,4vw,2rem); margin:1.5rem 0 }
.caption { color:var(--vp-c-text-2) }
strong { display:block; margin:.65rem 0 1.2rem }
.bar { display:grid; grid-template-columns: 4em 1fr 1.5em; align-items:center; gap:.6em; margin:.8em 0 }
.track { background:var(--vp-c-divider); border-radius:4px; overflow:hidden }
.track div { height:1em; background:var(--vp-c-brand-1); border-radius:4px }
.controls { border-top:1px solid var(--vp-c-divider); margin-top:1em; padding-top:1em; display:flex; align-items:center; gap:.6em; flex-wrap:wrap; justify-content:space-between }
label, a { display:inline-flex; min-height:44px; align-items:center; gap:.5em; cursor:pointer }
input { width:1.2em; height:1.2em; accent-color:var(--vp-c-brand-1) }
</style>
