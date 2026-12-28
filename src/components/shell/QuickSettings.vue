<script setup lang="ts">
import { computed } from 'vue'
import { useSettings } from '../../composables/useSettings'
import { useShell } from '../../composables/useShell'
import { useWindows } from '../../composables/useWindows'
import type { LineIconName } from '../../data/icons'
import AppIcon from '../AppIcon.vue'

const { settings, isDark, toggleDark } = useSettings()
const { lock, notify } = useShell()
const { openApp } = useWindows()

function toggleAirplane() {
  settings.air = !settings.air
  if (settings.air) notify('Airplane Mode on', 'Links to GitHub still work. This is a website.')
}

const pills = computed<{ label: string; icon: LineIconName; on?: boolean; toggle: () => void }[]>(
  () => [
    { label: 'Wi-Fi', icon: 'wifi', on: !settings.air, toggle: toggleAirplane },
    { label: 'Dark Style', icon: 'moon', on: isDark.value, toggle: toggleDark },
    {
      label: 'Night Light',
      icon: 'sun',
      on: settings.night,
      toggle: () => (settings.night = !settings.night),
    },
    {
      label: 'Do Not Disturb',
      icon: 'bell',
      on: settings.dnd,
      toggle: () => (settings.dnd = !settings.dnd),
    },
    { label: 'Airplane Mode', icon: 'plane', on: settings.air, toggle: toggleAirplane },
    { label: 'Files', icon: 'folder', toggle: () => openApp('files') },
  ],
)
</script>

<template>
  <div
    class="panel right-2 w-90 max-w-[calc(100vw-16px)]"
    data-panel
    role="dialog"
    aria-label="Quick settings"
  >
    <div
      class="mb-3 flex items-center gap-2 *:[button]:grid *:[button]:size-10 *:[button]:place-items-center *:[button]:rounded-full *:[button]:bg-white/10 *:[button]:hover:bg-white/20"
    >
      <span class="flex flex-1 items-center gap-1.5 pl-1.5 text-[13px] font-semibold">
        <AppIcon line="bat" class="size-4" /> 100%
      </span>
      <button aria-label="Settings" @click="openApp('settings')">
        <AppIcon line="gear" class="size-4" />
      </button>
      <button aria-label="Lock" @click="lock"><AppIcon line="lock" class="size-4" /></button>
      <button aria-label="Power off" @click="lock"><AppIcon line="power" class="size-4" /></button>
    </div>
    <div class="flex items-center gap-3 px-2 pt-1.5 pb-3.5">
      <AppIcon line="vol" class="size-4" />
      <input
        v-model.number="settings.volume"
        class="flex-1 accent-accent"
        type="range"
        min="0"
        max="100"
        aria-label="Volume"
      />
    </div>
    <div class="grid grid-cols-2 gap-2.5">
      <button
        v-for="pill in pills"
        :key="pill.label"
        class="flex h-13 items-center gap-2.5 rounded-full px-4 text-left text-sm leading-tight font-semibold transition-colors"
        :class="pill.on ? 'bg-accent' : 'bg-white/10 hover:bg-white/20'"
        :aria-pressed="pill.on"
        @click="pill.toggle"
      >
        <AppIcon :line="pill.icon" class="size-4" />{{ pill.label }}
      </button>
    </div>
  </div>
</template>
