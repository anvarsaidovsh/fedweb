<script setup lang="ts">
import { computed } from 'vue'
import { useClock } from '../../composables/useClock'
import { useShell } from '../../composables/useShell'
import AppIcon from '../AppIcon.vue'

const { shell, toggleOverview, togglePanel } = useShell()
const now = useClock()

const date = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })
const label = computed(() => `${date.format(now.value)}  ${time.format(now.value)}`)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-5000 flex h-8.5 items-center justify-between bg-black px-1 text-sm font-bold text-white *:flex *:h-6.5 *:items-center *:gap-2 *:rounded-full *:px-3 *:transition-colors *:hover:bg-white/20 *:aria-expanded:bg-white/20"
  >
    <button aria-label="Activities" :aria-expanded="shell.overview" @click="toggleOverview">
      <span
        v-for="i in 3"
        :key="i"
        class="-mr-0.5 h-2 rounded-full transition-all"
        :class="i === (shell.overview ? 2 : 1) ? 'w-7 bg-white' : 'w-2 bg-white/50'"
      />
    </button>
    <button
      class="absolute left-1/2 -translate-x-1/2 whitespace-pre tabular-nums"
      data-panel
      :aria-expanded="shell.panel === 'calendar'"
      @click="togglePanel('calendar')"
    >
      {{ label }}
    </button>
    <button
      data-panel
      aria-label="Quick settings"
      :aria-expanded="shell.panel === 'quick'"
      @click="togglePanel('quick')"
    >
      <AppIcon line="wifi" class="size-4" />
      <AppIcon line="vol" class="size-4" />
      <AppIcon line="bat" class="size-4" />
    </button>
  </header>
</template>
