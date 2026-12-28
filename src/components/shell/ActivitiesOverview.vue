<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'
import { isMobile } from '../../composables/useMedia'
import { useShell } from '../../composables/useShell'
import { useWindows } from '../../composables/useWindows'
import { APP_BY_ID, APPS, type AppId } from '../../data/apps'
import AppIcon from '../AppIcon.vue'

const { closeOverlays } = useShell()
const { openWins, openApp, focusApp } = useWindows()

const query = ref('')
const selected = ref(0)
const input = useTemplateRef<HTMLInputElement>('input')

const term = computed(() => query.value.trim().toLowerCase())
const results = computed(() =>
  APPS.filter((a) => a.name.toLowerCase().includes(term.value) || a.id.includes(term.value)),
)
watch(term, () => (selected.value = 0))

function step(by: number) {
  const n = results.value.length
  if (n) selected.value = (selected.value + by + n) % n
}
function openSelected() {
  const app = results.value[selected.value]
  if (app) openApp(app.id)
}
function show(id: AppId) {
  closeOverlays()
  focusApp(id)
}

// On phones, focusing would pop up the keyboard over the app grid.
onMounted(() => {
  if (!isMobile.value) input.value?.focus()
})
</script>

<template>
  <div
    class="fixed inset-x-0 top-8.5 bottom-0 z-3500 flex flex-col items-center overflow-auto bg-black/70 px-4 pt-7.5 pb-30 text-white backdrop-blur-xl"
    role="dialog"
    aria-label="Activities overview"
    @click.self="closeOverlays"
  >
    <div class="relative w-90 max-w-full flex-none">
      <AppIcon line="search" class="absolute top-3.25 left-3.5 size-4 opacity-80" />
      <input
        ref="input"
        v-model="query"
        class="h-10.5 w-full rounded-full bg-white/15 pr-4 pl-10 text-base outline-none placeholder:text-white/60 focus:ring-2 focus:ring-accent"
        type="search"
        placeholder="Type to search"
        autocomplete="off"
        aria-label="Search apps"
        @keydown.enter="openSelected"
        @keydown.right.prevent="step(1)"
        @keydown.down.prevent="step(1)"
        @keydown.left.prevent="step(-1)"
        @keydown.up.prevent="step(-1)"
      />
    </div>

    <div v-if="!term && openWins.length" class="mt-7 flex flex-wrap justify-center gap-2.5">
      <button
        v-for="w in openWins"
        :key="w.key"
        class="flex items-center gap-2.5 rounded-[14px] bg-white/10 py-2 pr-3.5 pl-2 text-sm font-semibold hover:bg-white/20"
        @click="show(w.id)"
      >
        <AppIcon :app="w.id" class="size-8" />{{ APP_BY_ID[w.id].name }}
      </button>
    </div>

    <div class="mt-6.5 text-[13px] font-semibold opacity-70">
      {{ term ? 'Results' : 'Applications' }}
    </div>
    <div
      class="mt-2.5 grid w-210 max-w-full grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-2.5"
      @click.self="closeOverlays"
    >
      <button
        v-for="(app, i) in results"
        :key="app.id"
        class="group flex flex-col items-center gap-2 rounded-[18px] px-1.5 pt-4 pb-3 text-sm font-medium transition-colors hover:bg-white/10"
        :class="{ 'bg-white/10': i === selected }"
        @click="openApp(app.id)"
      >
        <AppIcon :app="app.id" class="size-18 transition group-hover:scale-105" />{{ app.name }}
      </button>
      <p v-if="!results.length" class="col-span-full p-7.5 text-center opacity-70">No apps found</p>
    </div>
  </div>
</template>
