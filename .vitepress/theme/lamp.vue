<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const canvas = ref<HTMLCanvasElement>()
const diameter = ref(18), angle = ref(45), yaw = ref(32), pitch = ref(22), zoom = ref(1)
const rad = Math.PI / 180
type Point = [number, number, number]
function reset() {
  diameter.value = 18
  angle.value = 45
  yaw.value = 32
  pitch.value = 22
  zoom.value = 1
}
function magnify(factor: number) {
  zoom.value = Math.min(2, Math.max(.65, zoom.value * factor))
}

// Orthographic projection. One scene unit is one centimetre. The base
// dimension never participates in camera framing or the arm transform.
function draw() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  const a = yaw.value * rad, b = pitch.value * rad, k = zoom.value * 22
  const co = Math.cos(a), si = Math.sin(a), up = Math.sin(b), front = Math.cos(b)
  function project([x,y,z]: Point): Point {
    const depth = x*si + z*co
    return [600 + k*(x*co-z*si), 390 - k*((y-14)*front - depth*up), depth*front + y*up]
  }
  ctx.fillStyle = '#eff3f5'
  ctx.fillRect(0,0,1200,780)
  for (let i=-80;i<=80;i+=2) {
    ctx.beginPath()
    for (const [x,z,u,v] of [[i,-80,i,80],[-80,i,80,i]]) {
      const p = project([x,0,z]), q = project([u,0,v])
      ctx.moveTo(p[0],p[1])
      ctx.lineTo(q[0],q[1])
    }
    ctx.strokeStyle = i%10 ? '#dbe3e8' : '#c4d1da'
    ctx.lineWidth = i%10 ? 1 : 2
    ctx.stroke()
  }
  const faces: {points: Point[], depth: number, color: string}[] = []
  function face(points: Point[], color: string) {
    const pixels = points.map(project)
    faces.push({points:pixels, depth:pixels.reduce((sum,p)=>sum+p[2],0)/points.length, color})
  }
  // Axis-aligned discs for the base, cable-free hinge and tapered shade.
  function drum(x:number,y:number,z:number,r:number,r2:number,h:number,color:string,side:string,axle=false) {
    function ring(radius:number,offset:number) {
      return Array.from({length:64},(_,i):Point => {
        const u=radius*Math.cos(i*Math.PI/32), v=radius*Math.sin(i*Math.PI/32)
        return axle ? [x+u,y+v,z+offset] : [x+u,y+offset,z+v]
      })
    }
    const lo=ring(r,0), hi=ring(r2,h)
    face(lo,color)
    face(hi,color)
    lo.forEach((p,i)=>{
      const j=(i+1)%lo.length
      face([p,lo[j],hi[j],hi[i]],side)
    })
  }
  function rod(x:number,y:number,endX:number,endY:number,w:number) {
    const length=Math.hypot(endX-x,endY-y), dx=(endY-y)*w/length, dy=(x-endX)*w/length
    const corners = (z:number):Point[] => [[x-dx,y-dy,z],[x+dx,y+dy,z],[endX+dx,endY+dy,z],[endX-dx,endY-dy,z]]
    const l=corners(-w), r=corners(w)
    face(l,'#264b69')
    face(r,'#264b69')
    l.forEach((p,i)=>{const j=(i+1)%4;face([p,l[j],r[j],r[i]],i===1?'#426781':'#15314e')})
  }
  const x = 14*Math.sin(angle.value*rad), y = 15+14*Math.cos(angle.value*rad)
  drum(0,0,0,diameter.value/2,diameter.value/2,1.2,'#426783','#193753')
  drum(0,1.2,0,1.7,1.3,1.1,'#738ea1','#284b67')
  rod(0,1.6,0,15,.63)
  rod(0,15,x,y,.54)
  drum(0,15,-1.05,1.35,1.35,2.1,'#f18a33','#d06b1d',true)
  drum(x,y,-.9,.9,.9,1.8,'#f18a33','#c36928',true)
  drum(x,y-3.7,0,3.6,1.35,3.2,'#fff4ca','#ead9ae')
  drum(x,y-4,0,3.65,3.65,.32,'#ffca6b','#e8a449')
  for (const {points,color} of faces.sort((a,b)=>a.depth-b.depth)) {
    ctx.beginPath()
    for (const [u,v] of points) ctx.lineTo(u,v)
    ctx.closePath()
    ctx.fillStyle = ctx.strokeStyle = color
    ctx.lineWidth = .8
    ctx.fill()
    ctx.stroke()
  }
}
onMounted(draw)
watch([diameter,angle,yaw,pitch,zoom],draw)
const pointers = new Map<number,number[]>()
function distance() {
  const [a,b]=[...pointers.values()]
  return Math.hypot(a[0]-b[0],a[1]-b[1])
}
function wheel(e: WheelEvent) {
  if (document.activeElement !== canvas.value || e.ctrlKey || e.metaKey) return
  e.preventDefault()
  magnify(Math.exp(-e.deltaY*.001))
}
function start(e:PointerEvent) {
  canvas.value!.focus({preventScroll:true})
  canvas.value!.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,[e.clientX,e.clientY])
}
function move(e:PointerEvent) {
  const last=pointers.get(e.pointerId)
  if (!last) return
  const previous=pointers.size===2 ? distance() : 0
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  if (previous) magnify(distance()/previous)
  else {
    yaw.value += (e.clientX-last[0])*.6
    pitch.value = Math.max(5,Math.min(90,pitch.value+(e.clientY-last[1])*.4))
  }
}
function save() {
  const a = document.createElement('a')
  a.download = 'lamp-' + diameter.value + 'cm.png'
  a.href = canvas.value!.toDataURL()
  a.click()
}
</script>

<template>
  <div id="lamp" class="lamp">
    <div class="row">
      <button v-for="d in [18,14]" :key="d" :aria-pressed="diameter===d" @click="diameter=d">{{ d===18?'A':'B' }} · Ø {{ d }} cm</button>
      <output aria-live="polite">{{ (Math.PI*diameter**2/4).toFixed(1) }} cm²</output>
    </div>
    <canvas ref="canvas" width="1200" height="780" role="img" tabindex="0"
      :aria-label="(en?'Desk lamp · base ':'台灯 · 底座直径 ')+diameter+' cm · '+angle+'°'"
      @pointerdown="start" @pointermove="move" @lostpointercapture="pointers.delete($event.pointerId)"
      @wheel="wheel"></canvas>
    <div class="hint">{{ en ? 'Drag to orbit · Pinch or click then scroll to zoom · Grid 2 cm' : '拖动旋转 · 双指缩放或点选后滚轮缩放 · 每格 2 厘米' }}</div>
    <label>{{ en?'Arm':'灯臂' }} <input v-model.number="angle" type="range" min="15" max="105"> {{ angle }}°</label>
    <div class="row">
      <button @click="pitch=90;yaw=0;zoom=1">{{ en?'Top view':'俯视' }}</button>
      <button @click="yaw+=30">{{ en?'Rotate':'旋转' }}</button>
      <button :aria-label="en?'Zoom out':'缩小'" @click="magnify(.8)">−</button>
      <button :aria-label="en?'Zoom in':'放大'" @click="magnify(1.25)">+</button>
      <button @click="reset">{{ en?'Reset':'复位' }}</button>
      <button @click="save">{{ en?'Save PNG':'保存 PNG' }}</button>
    </div>
  </div>
</template>

<style scoped>
.lamp { padding:1rem; margin:1.5rem 0; border-radius:14px; border:1px solid var(--vp-c-divider); background:var(--vp-c-bg-soft) }
canvas { display:block; width:100%; margin:1rem 0 .5rem; border-radius:10px; cursor:grab; touch-action:none }
canvas:active { cursor:grabbing }
.row, label { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem }
button { border:1px solid var(--vp-c-divider); background:var(--vp-c-bg); border-radius:8px; padding:.4em .75em; min-width:44px; min-height:44px }
button:hover { border-color:var(--vp-c-brand-1) }
button[aria-pressed=true] { background:var(--vp-c-brand-3); color:var(--vp-c-white) }
canvas:focus-visible, button:focus-visible, input:focus-visible { outline:2px solid var(--vp-c-brand-1); outline-offset:2px }
output { margin-inline-start:auto; font-variant-numeric:tabular-nums; font-weight:600 }
.hint { color:var(--vp-c-text-2) }
label { margin:.8em 0; font-variant-numeric:tabular-nums }
input { flex:1; min-width:4rem; height:44px; accent-color:var(--vp-c-brand-1) }
</style>
