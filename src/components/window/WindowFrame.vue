<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { isMobile } from '../../composables/useMedia'
import { TOP_BAR, useWindows, type Win } from '../../composables/useWindows'
import AppIcon from '../AppIcon.vue'

const props = defineProps<{ win: Win; title: string }>()
const { active, focusApp, closeApp, minimizeApp, moveWin } = useWindows()

const el = useTemplateRef<HTMLElement>('el')
const gliding = ref(false) // animates geometry while toggling maximize

const style = computed(() => {
  const { x, y, w, h, z, max } = props.win
  if (max) return { zIndex: z, left: '0px', top: '0px', width: '100%', height: '100%' }
  return { zIndex: z, left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }
})

let glideTimer: ReturnType<typeof setTimeout> | undefined
function toggleMax() {
  if (isMobile.value) return
  gliding.value = true
  clearTimeout(glideTimer)
  glideTimer = setTimeout(() => (gliding.value = false), 240)
  props.win.max = !props.win.max
}

/* ---- Dragging ---- */
const DRAG_THRESHOLD = 4
let drag: { px: number; py: number; x: number; y: number; moved: boolean } | null = null
const isControl = (e: Event) => (e.target as Element).closest('button, input, a') !== null

function onDragStart(e: PointerEvent) {
  if (e.button !== 0 || isMobile.value || isControl(e)) return
  drag = { px: e.clientX, py: e.clientY, x: props.win.x, y: props.win.y, moved: false }
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

function onDragMove(e: PointerEvent) {
  if (!drag) return
  const dx = e.clientX - drag.px
  const dy = e.clientY - drag.py
  if (!drag.moved) {
    // Without a threshold, a double-click would count as a tiny drag.
    if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
    drag.moved = true
    if (props.win.max) {
      // Pull a maximized window off the top, centred under the pointer.
      props.win.max = false
      drag.x = drag.px - props.win.w / 2
      drag.y = 0
    }
  }
  moveWin(props.win, drag.x + dx, drag.y + dy)
}

function onDragEnd(e: PointerEvent) {
  if (drag?.moved && drag.y > 10 && e.clientY < TOP_BAR + 6) {
    props.win.x = drag.x
    props.win.y = drag.y
    toggleMax()
  }
  drag = null
}

function onDoubleClick(e: MouseEvent) {
  if (!isControl(e)) toggleMax()
}

/* ---- Resizing ----
   The browser's native resize handle writes inline sizes. Copy them into state,
   or the next render would undo them. Reading the inline value rather than the
   measured one ignores the maximize animation and the mobile layout. */
let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(() => {
    if (props.win.max || !el.value) return
    const w = parseFloat(el.value.style.width)
    const h = parseFloat(el.value.style.height)
    if (el.value.style.width.endsWith('px') && w) props.win.w = w
    if (el.value.style.height.endsWith('px') && h) props.win.h = h
  })
  observer.observe(el.value!)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(glideTimer)
})
</script>

<template>
  <section
    ref="el"
    class="absolute flex min-h-55 min-w-75 animate-pop flex-col overflow-hidden bg-window text-ink ring-1 ring-black/15 duration-200 ease-out contain-layout contain-paint max-md:top-0! max-md:left-0! max-md:h-[calc(100%-76px)]! max-md:w-full! max-md:resize-none max-md:rounded-none"
    :class="[
      win.max ? 'resize-none' : 'resize rounded-[14px]',
      active === win.id ? 'shadow-[0_22px_60px_#0008]' : 'shadow-[0_6px_22px_#0005]',
      gliding
        ? 'transition-[left,top,width,height]'
        : 'transition-[opacity,scale,translate,visibility,box-shadow]',
      // Minimized windows stay mounted, so terminal history and edits survive.
      { 'invisible translate-y-15 scale-85 opacity-0': win.min },
      { 'pointer-events-none scale-95 opacity-0': win.closing },
    ]"
    :style="style"
    role="dialog"
    :aria-label="title"
    @pointerdown="focusApp(win.id)"
  >
    <header
      class="grid h-11.5 flex-none touch-none grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-line bg-header px-2"
      @dblclick="onDoubleClick"
      @pointerdown="onDragStart"
      @pointermove="onDragMove"
      @pointerup="onDragEnd"
      @pointercancel="drag = null"
    >
      <div class="flex items-center gap-1"><slot name="left" /></div>
      <div class="truncate text-center font-bold" :class="{ 'opacity-60': active !== win.id }">
        <slot name="title">{{ title }}</slot>
      </div>
      <div
        class="flex justify-end gap-2.5 *:grid *:size-6 *:place-items-center *:rounded-full *:bg-btn *:hover:bg-btnh"
      >
        <button aria-label="Minimize" @click="minimizeApp(win.id)">
          <AppIcon line="min" class="size-3" />
        </button>
        <button
          class="max-md:hidden!"
          :aria-label="win.max ? 'Restore' : 'Maximize'"
          @click="toggleMax"
        >
          <AppIcon line="max" class="size-3" />
        </button>
        <button
          class="hover:bg-red-600! hover:text-white"
          aria-label="Close"
          @click="closeApp(win.id)"
        >
          <AppIcon line="close" class="size-3" />
        </button>
      </div>
    </header>
    <div class="relative min-h-0 flex-1 overflow-auto overscroll-contain select-text">
      <slot />
    </div>
  </section>
</template>
