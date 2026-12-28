<script setup lang="ts">
import { nextTick, onMounted, ref, shallowReactive, useTemplateRef, watch } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import { isMobile } from '../composables/useMedia'
import { useWindows, type Win } from '../composables/useWindows'
import { ME } from '../data/profile'
import { complete, runCommand, type Output, type Segment } from './terminal/commands'

const props = defineProps<{ win: Win }>()
const { active } = useWindows()

const TONES: Record<NonNullable<Segment['tone']>, string> = {
  blue: 'text-[#99c1f1]',
  yellow: 'text-[#f9f06b]',
  green: 'text-[#8ff0a4]',
  grey: 'text-[#9a9996]',
  red: 'text-[#f66151]',
  prompt: 'font-bold text-[#8ff0a4]',
}
const PROMPT: Segment[] = [
  { text: `${ME.user}@fedora`, tone: 'prompt' },
  { text: ':' },
  { text: '~', tone: 'blue' },
  { text: '$ ' },
]

const output = shallowReactive<{ id: number; segments: Segment[] }[]>([])
const history = shallowReactive<string[]>([])
const line = ref('')
let cursor = 0
let nextId = 0

const screen = useTemplateRef<HTMLElement>('screen')
const input = useTemplateRef<HTMLInputElement>('input')

function print(out: Output) {
  const list = typeof out === 'string' ? [out] : out
  output.push({
    id: nextId++,
    segments: list.map((s) => (typeof s === 'string' ? { text: s } : s)),
  })
}
function clear() {
  output.length = 0
}
async function scrollToEnd() {
  await nextTick()
  if (screen.value) screen.value.scrollTop = screen.value.scrollHeight
}

function submit() {
  const text = line.value
  const command = text.trim()
  line.value = ''
  print([...PROMPT, text])
  if (command) {
    history.push(text)
    const result = runCommand(command, { history, clear })
    if (result !== undefined) print(result)
  }
  cursor = history.length
  scrollToEnd()
}
function recall(step: number) {
  cursor = Math.max(0, Math.min(cursor + step, history.length))
  line.value = history[cursor] ?? ''
}
function onTab() {
  const result = complete(line.value)
  if ('value' in result) line.value = result.value
  else if (result.options.length) {
    print([{ text: result.options.join('  '), tone: 'grey' }])
    scrollToEnd()
  }
}
function clearAndFocus() {
  clear()
  input.value?.focus()
}
function focusUnlessSelecting(e: MouseEvent) {
  if (!getSelection()?.toString() && !(e.target as Element).closest('a')) input.value?.focus()
}

print([
  { text: 'Welcome! Type ', tone: 'grey' },
  { text: 'help', tone: 'yellow' },
  { text: ' to see what you can do.', tone: 'grey' },
])

const focusInput = () => {
  if (!isMobile.value) input.value?.focus()
}
onMounted(focusInput)
watch(
  () => active.value === props.win.id,
  (isActive) => isActive && focusInput(),
  { flush: 'post' },
)
</script>

<template>
  <WindowFrame :win="win" :title="`${ME.user}@fedora:~`">
    <template #left>
      <button class="hbtn" aria-label="Clear" @click="clearAndFocus">
        <AppIcon line="bin" class="size-4" />
      </button>
    </template>

    <div
      ref="screen"
      class="h-full cursor-text overflow-auto bg-[#1c1c1f] px-3.5 pt-2.5 pb-4 font-mono text-sm/normal text-[#f2f2f2]"
      @click="focusUnlessSelecting"
    >
      <div role="log" class="wrap-anywhere whitespace-pre-wrap">
        <!-- Keep each line's markup tight: whitespace is preserved. -->
        <div v-for="entry in output" :key="entry.id"><template v-for="(s, i) in entry.segments" :key="i"><a v-if="s.href" class="text-[#99c1f1]" :href="s.href" target="_blank" rel="noopener">{{ s.text }}</a><span v-else-if="s.swatch" class="inline-block h-3.5 w-5.5 align-[-2px]" :style="{ background: s.swatch }" /><span v-else :class="s.tone && TONES[s.tone]" :style="s.color ? { color: s.color } : undefined">{{ s.text }}</span></template></div>
      </div>
      <form class="flex whitespace-pre" @submit.prevent="submit">
        <span v-for="(s, i) in PROMPT" :key="i" class="flex-none" :class="s.tone && TONES[s.tone]">{{
          s.text
        }}</span>
        <input
          ref="input"
          v-model="line"
          class="flex-1 outline-none"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          aria-label="Terminal input"
          @keydown.up.prevent="recall(-1)"
          @keydown.down.prevent="recall(1)"
          @keydown.tab.exact.prevent="onTab"
          @keydown.ctrl.l.prevent="clear"
        />
      </form>
    </div>
  </WindowFrame>
</template>
