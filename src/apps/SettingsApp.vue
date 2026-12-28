<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SideBar from '../components/SideBar.vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import { useSettings } from '../composables/useSettings'
import type { Win } from '../composables/useWindows'
import type { LineIconName } from '../data/icons'
import { ME } from '../data/profile'
import { ACCENTS, WALLPAPERS } from '../data/themes'

const props = defineProps<{ win: Win }>()
const { settings, isDark, wallpaper } = useSettings()

const PANES: { id: string; label: string; icon: LineIconName }[] = [
  { id: 'appearance', label: 'Appearance', icon: 'palette' },
  { id: 'display', label: 'Displays', icon: 'display' },
  { id: 'about', label: 'About', icon: 'info' },
]
const pane = ref(props.win.arg ?? 'appearance')
watch(
  () => props.win.argSeq,
  () => (pane.value = props.win.arg ?? pane.value),
)
const title = computed(() => PANES.find((p) => p.id === pane.value)?.label ?? 'Settings')

const STYLES = [
  { theme: 'light', label: 'Default', color: '#fafafb' },
  { theme: 'dark', label: 'Dark', color: '#2e2e32' },
] as const

const screen = ref('')
const measure = () => (screen.value = `${innerWidth} × ${innerHeight}`)
onMounted(() => {
  measure()
  addEventListener('resize', measure)
})
onBeforeUnmount(() => removeEventListener('resize', measure))

const facts = computed(() => [
  ['Device Name', `${ME.user}-desktop`],
  ['Owner', ME.name],
  ['OS', 'Fedora Workstation look, in a browser'],
  ['Desktop', 'GNOME-style'],
  ['Built with', 'Vue 3, TypeScript, Vite'],
  ['Screen', screen.value],
])
</script>

<template>
  <WindowFrame :win="win" :title="title">
    <div class="flex h-full">
      <SideBar :items="PANES" :current="pane" @select="pane = $event" />
      <div :key="pane" class="flex-1 animate-fade overflow-auto px-7 py-6.5 max-sm:px-4">
        <div v-if="pane === 'appearance'" class="flex max-w-155 flex-col gap-7.5">
          <section>
            <h2 class="mb-3 font-bold">Style</h2>
            <div class="flex flex-wrap gap-4">
              <button
                v-for="s in STYLES"
                :key="s.theme"
                class="group text-sm font-semibold"
                :aria-pressed="isDark === (s.theme === 'dark')"
                @click="settings.theme = s.theme"
              >
                <span
                  class="mb-2 block h-23.5 w-37.5 overflow-hidden rounded-xl px-4.5 pt-4 ring-1 ring-line group-aria-pressed:ring-3 group-aria-pressed:ring-accent"
                  :style="{ background: wallpaper.background }"
                >
                  <span class="block h-full rounded-t-lg" :style="{ background: s.color }" />
                </span>
                {{ s.label }}
              </button>
            </div>
          </section>
          <section>
            <h2 class="mb-3 font-bold">Accent Color</h2>
            <div class="flex flex-wrap gap-3">
              <button
                v-for="a in ACCENTS"
                :key="a.name"
                class="size-8.5 rounded-full ring-ink ring-offset-2 ring-offset-window transition hover:scale-110 aria-pressed:ring-2"
                :style="{ background: a.color }"
                :aria-label="a.name"
                :aria-pressed="settings.accent === a.color"
                :title="a.name"
                @click="settings.accent = a.color"
              />
            </div>
          </section>
          <section>
            <h2 class="mb-3 font-bold">Background</h2>
            <div class="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3">
              <button
                v-for="(w, i) in WALLPAPERS"
                :key="w.name"
                class="flex aspect-16/10 items-end rounded-xl px-2 py-1.5 text-xs font-bold text-white ring-1 ring-line aria-pressed:ring-3 aria-pressed:ring-accent"
                :style="{ background: w.background }"
                :aria-pressed="settings.wp === i"
                @click="settings.wp = i"
              >
                <span class="rounded-md bg-black/50 px-1.5 py-0.5">{{ w.name }}</span>
              </button>
            </div>
          </section>
        </div>

        <div
          v-else-if="pane === 'display'"
          class="flex max-w-155 items-center justify-between gap-3 rounded-xl bg-card px-4 py-3.5 ring-1 ring-line"
        >
          <div>
            Night Light
            <div class="text-[13px] text-dim">Warmer colours, easier on the eyes at night</div>
          </div>
          <button
            class="group h-7 w-12 flex-none rounded-full bg-btnh p-0.75 transition-colors aria-checked:bg-accent"
            role="switch"
            :aria-checked="settings.night"
            aria-label="Night Light"
            @click="settings.night = !settings.night"
          >
            <span
              class="block size-5.5 rounded-full bg-white shadow transition group-aria-checked:translate-x-5"
            />
          </button>
        </div>

        <div v-else class="max-w-155">
          <div class="avatar mx-auto mt-2.5 mb-6">{{ ME.initials }}</div>
          <dl class="rows">
            <div v-for="[key, value] in facts" :key="key">
              <dt>{{ key }}</dt>
              <dd>{{ value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </WindowFrame>
</template>
