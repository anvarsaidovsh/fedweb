<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import type { Win } from '../composables/useWindows'
import { SKILLS, STATUS_COLORS } from '../data/profile'

defineProps<{ win: Win }>()

const awake = SKILLS.filter((s) => s.status !== 'sleeping').length
const learning = SKILLS.filter((s) => s.status === 'learning').length

// performance.now() counts from page load, so this is the real visit length.
const seconds = ref(Math.floor(performance.now() / 1000))
const timer = setInterval(() => (seconds.value = Math.floor(performance.now() / 1000)), 1000)
onBeforeUnmount(() => clearInterval(timer))

const uptime = computed(() => {
  const m = Math.floor(seconds.value / 60)
  return m ? `${m}m ${seconds.value % 60}s` : `${seconds.value}s`
})

const stats = computed(() => [
  ['Uptime (this visit)', uptime.value],
  ['Active processes', awake],
  ['Learning now', learning],
])
</script>

<template>
  <WindowFrame :win="win" title="Processes">
    <div class="p-4">
      <div class="mb-4 grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-2.5">
        <div
          v-for="[label, value] in stats"
          :key="label"
          class="rounded-xl bg-card px-3.5 py-3 ring-1 ring-line"
        >
          <b class="text-2xl leading-tight font-extrabold tabular-nums">{{ value }}</b>
          <div class="text-[13px] font-semibold text-dim">{{ label }}</div>
        </div>
      </div>
      <table
        class="w-full overflow-hidden rounded-xl bg-card text-sm ring-1 ring-line [&_td]:px-3.5 [&_td]:py-2 [&_th]:px-3.5 [&_th]:py-2.5"
      >
        <thead class="text-left text-[13px] text-dim">
          <tr>
            <th>Process</th>
            <th>Status</th>
            <th class="max-sm:hidden">Used for</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in SKILLS" :key="s.name" class="border-t border-line hover:bg-btn">
            <td class="font-mono font-bold">{{ s.name }}</td>
            <td class="text-[13px] font-semibold">
              <span
                class="mr-1.5 inline-block size-2 rounded-full"
                :style="{ background: STATUS_COLORS[s.status] }"
              />{{ s.status }}
            </td>
            <td class="text-dim max-sm:hidden">{{ s.usedFor }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </WindowFrame>
</template>
