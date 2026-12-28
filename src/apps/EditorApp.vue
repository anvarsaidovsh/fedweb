<script setup lang="ts">
import { computed, reactive, ref, useTemplateRef, watch } from 'vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import type { Win } from '../composables/useWindows'
import { DOCS } from '../data/docs'

const props = defineProps<{ win: Win }>()

const names = Object.keys(DOCS)
const texts = reactive({ ...DOCS }) // edits live here and vanish with the window
const doc = ref(props.win.arg ?? 'resume.md')
watch(
  () => props.win.argSeq,
  () => (doc.value = props.win.arg ?? doc.value),
)

const lineNumbers = computed(() =>
  Array.from({ length: (texts[doc.value] ?? '').split('\n').length }, (_, i) => i + 1).join('\n'),
)

const gutter = useTemplateRef<HTMLElement>('gutter')
function syncScroll(e: Event) {
  if (gutter.value) gutter.value.scrollTop = (e.target as HTMLElement).scrollTop
}
</script>

<template>
  <WindowFrame :win="win" :title="doc">
    <template #left>
      <button
        v-for="name in names"
        :key="name"
        class="hbtn"
        :aria-pressed="name === doc"
        @click="doc = name"
      >
        {{ name }}
      </button>
    </template>

    <div class="flex h-full font-mono text-sm/relaxed">
      <div
        ref="gutter"
        class="flex-none overflow-hidden border-r border-line bg-side pt-3.5 pr-2.5 pb-7.5 pl-3 text-right whitespace-pre text-dim select-none"
        aria-hidden="true"
        >{{ lineNumbers }}</div
      >
      <textarea
        :key="doc"
        v-model="texts[doc]"
        class="flex-1 resize-none overflow-auto px-4 py-3.5 whitespace-pre outline-none"
        spellcheck="false"
        :aria-label="doc"
        @scroll.passive="syncScroll"
      />
    </div>
    <div
      class="pointer-events-none absolute right-4.5 bottom-4 rounded-md bg-header px-2 py-0.5 text-xs text-dim ring-1 ring-line"
    >
      Edits stay in this tab only
    </div>
  </WindowFrame>
</template>
