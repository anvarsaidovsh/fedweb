<script setup lang="ts">
import { computed, ref } from 'vue'
import { useShell } from '../../composables/useShell'
import { useWindows } from '../../composables/useWindows'
import { APP_BY_ID, DOCK, type AppId } from '../../data/apps'
import AppIcon from '../AppIcon.vue'

const { shell, toggleOverview } = useShell()
const { openWins, active, activateApp } = useWindows()

const items = [
  ...DOCK.map((id) => ({ id, name: APP_BY_ID[id].name, open: () => activateApp(id) })),
  { id: 'apps' as const, name: 'Show Apps', open: toggleOverview },
]
const running = computed(() => new Set<AppId | 'apps'>(openWins.value.map((w) => w.id)))

// Slide away under a maximized window; touching the bottom edge brings it back.
const revealed = ref(false)
const covered = computed(() => openWins.value.some((w) => w.max && w.id === active.value))
const hidden = computed(() => covered.value && !revealed.value && !shell.overview)
</script>

<template>
  <div v-if="covered" class="fixed inset-x-0 bottom-0 z-3999 h-1.5" @pointerenter="revealed = true" />
  <nav
    class="fixed bottom-2.5 left-1/2 z-4000 flex max-w-[calc(100vw-12px)] -translate-x-1/2 gap-1 rounded-[22px] bg-[#26262bd9] p-2 shadow-xl ring-1 ring-white/10 backdrop-blur-lg transition-[translate] duration-300 ease-out max-md:bottom-1.5 max-md:gap-0 max-md:p-1.5"
    :class="{ 'translate-y-[calc(100%+14px)]': hidden }"
    aria-label="Dock"
    @pointerleave="revealed = false"
    @focusin="revealed = true"
    @focusout="revealed = false"
  >
    <template v-for="item in items" :key="item.id">
      <span v-if="item.id === 'apps'" class="mx-1 my-2 w-px flex-none bg-white/20" />
      <button
        class="group relative grid size-14 place-items-center rounded-[14px] transition-colors hover:bg-white/10 max-md:h-13 max-md:w-11"
        :aria-label="item.name"
        @click="item.open"
      >
        <AppIcon
          :app="item.id"
          class="size-11 transition group-hover:-translate-y-1 group-active:scale-90 max-md:size-8.5"
        />
        <span
          class="pointer-events-none absolute bottom-17 rounded-lg bg-shell px-3 py-1 text-[13px] font-semibold whitespace-nowrap text-white opacity-0 ring-1 ring-white/10 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-md:hidden"
          aria-hidden="true"
          >{{ item.name }}</span
        >
        <span
          v-if="running.has(item.id)"
          class="absolute bottom-0.5 h-1.25 rounded-full bg-white transition-all"
          :class="active === item.id ? 'w-3.5' : 'w-1.25'"
        />
      </button>
    </template>
  </nav>
</template>
