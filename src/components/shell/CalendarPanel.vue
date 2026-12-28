<script setup lang="ts">
import { computed } from 'vue'
import { useClock } from '../../composables/useClock'
import { ME } from '../../data/profile'
import AppIcon from '../AppIcon.vue'

const now = useClock()

const weekday = computed(() => now.value.toLocaleDateString('en-US', { weekday: 'long' }))
const date = computed(() =>
  now.value.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
)

/** Whole weeks, Monday first, padded with days from the neighbouring months. */
const days = computed(() => {
  const today = now.value
  const y = today.getFullYear()
  const m = today.getMonth()
  const lead = (new Date(y, m, 1).getDay() + 6) % 7
  const total = Math.ceil((lead + new Date(y, m + 1, 0).getDate()) / 7) * 7
  return Array.from({ length: total }, (_, i) => {
    const d = new Date(y, m, 1 - lead + i)
    const inMonth = d.getMonth() === m
    return { n: d.getDate(), inMonth, today: inMonth && d.getDate() === today.getDate() }
  })
})
</script>

<template>
  <div
    class="panel left-1/2 w-95 max-w-[calc(100vw-16px)] -translate-x-1/2"
    data-panel
    role="dialog"
    aria-label="Calendar"
  >
    <div class="mb-3.5 flex gap-3 rounded-2xl bg-white/10 p-3 text-[13px]">
      <AppIcon app="about" class="size-9" />
      <div>
        <b class="text-sm">Welcome to {{ ME.name }}'s desktop</b>
        <div class="opacity-80">Try the Terminal and type help, or open Files to see projects.</div>
      </div>
    </div>
    <div class="text-[13px] font-semibold opacity-80">{{ weekday }}</div>
    <div class="mb-2 text-[22px] font-extrabold">{{ date }}</div>
    <div class="grid grid-cols-7 place-items-center gap-0.5 text-[13px]">
      <span v-for="(d, i) in 'MTWTFSS'" :key="`h${i}`" class="py-1 font-bold opacity-55">{{
        d
      }}</span>
      <span
        v-for="(d, i) in days"
        :key="i"
        class="grid size-9 place-items-center rounded-full"
        :class="{ 'opacity-30': !d.inMonth, 'bg-accent font-extrabold': d.today }"
        >{{ d.n }}</span
      >
    </div>
  </div>
</template>
