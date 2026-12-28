<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import SideBar from '../components/SideBar.vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import { useShell } from '../composables/useShell'
import { useWindows, type Win } from '../composables/useWindows'
import type { AppIconName, LineIconName } from '../data/icons'
import { EDUCATION, EXPERIENCE, LABS, PROJECTS } from '../data/profile'

const props = defineProps<{ win: Win }>()
const { openApp } = useWindows()
const { notify } = useShell()

const PLACES: { id: string; label: string; icon: LineIconName }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'projects', label: 'Projects', icon: 'star' },
  { id: 'labs', label: 'Labs', icon: 'folder' },
  { id: 'experience', label: 'Experience', icon: 'brief' },
  { id: 'education', label: 'Education', icon: 'cap' },
  { id: 'trash', label: 'Trash', icon: 'bin' },
]

/* Paths are a place id, or "p:<project id>" for a single project. */
const history = ref([props.win.arg ?? 'home'])
const index = ref(0)
const path = computed(() => history.value[index.value] ?? 'home')

function go(to: string) {
  if (to === path.value) return
  history.value = [...history.value.slice(0, index.value + 1), to]
  index.value++
}
watch(
  () => props.win.argSeq,
  () => props.win.arg && go(props.win.arg),
)

const project = computed(() => [...PROJECTS, ...LABS].find((p) => `p:${p.id}` === path.value))
const place = computed(() => {
  if (!project.value) return path.value
  return PROJECTS.includes(project.value) ? 'projects' : 'labs'
})
const title = computed(() => {
  const label = PLACES.find((p) => p.id === place.value)?.label ?? 'Home'
  return project.value ? `${label} / ${project.value.name}` : label
})

const folder = (id: string, label: string) => ({
  label,
  icon: 'files' as AppIconName,
  open: () => go(id),
})
const items = computed(() => {
  switch (path.value) {
    case 'home':
      return [
        ...PLACES.slice(1, 5).map((p) => folder(p.id, p.label)),
        { label: 'resume.md', icon: 'md' as const, open: () => openApp('editor', 'resume.md') },
        { label: 'README.txt', icon: 'doc' as const, open: () => openApp('editor', 'README.txt') },
      ]
    case 'projects':
      return PROJECTS.map((p) => folder(`p:${p.id}`, p.name))
    case 'labs':
      return LABS.map((p) => folder(`p:${p.id}`, p.name))
    case 'trash':
      return [
        {
          label: 'jsp_templates.old',
          icon: 'doc' as const,
          open: () =>
            notify('jsp_templates.old', 'Already migrated to React. Nothing to restore.', 'trash'),
        },
      ]
    default:
      return []
  }
})
const timeline = computed(() => {
  if (path.value === 'experience') return EXPERIENCE
  return path.value === 'education' ? EDUCATION : null
})
</script>

<template>
  <WindowFrame :win="win" :title="title">
    <template #left>
      <button class="hbtn" aria-label="Back" :disabled="index === 0" @click="index--">
        <AppIcon line="back" class="size-4" />
      </button>
      <button
        class="hbtn"
        aria-label="Forward"
        :disabled="index === history.length - 1"
        @click="index++"
      >
        <AppIcon line="fwd" class="size-4" />
      </button>
    </template>

    <div class="flex h-full">
      <SideBar :items="PLACES" :current="place" @select="go" />
      <div :key="path" class="flex-1 animate-fade overflow-auto p-4">
        <article v-if="project" class="max-w-160 p-2">
          <div class="mb-4 flex items-center gap-4.5">
            <AppIcon app="files" class="size-20" />
            <div>
              <h2 class="text-[28px] leading-tight font-extrabold">{{ project.name }}</h2>
              <div class="mt-2 flex flex-wrap gap-1.5">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="rounded-full bg-btn px-2.5 py-0.5 text-[13px] font-semibold"
                  >{{ tag }}</span
                >
              </div>
            </div>
          </div>
          <p class="mb-4.5">{{ project.desc }}</p>
          <a class="btn primary" :href="project.url" target="_blank" rel="noopener">
            Open on GitHub <AppIcon line="ext" class="size-4" />
          </a>
        </article>

        <div v-else-if="timeline" class="flex max-w-170 flex-col gap-2.5">
          <article
            v-for="entry in timeline"
            :key="entry.title"
            class="rounded-xl border-l-4 border-accent bg-card px-4 py-3.5 ring-1 ring-line"
          >
            <b class="text-base">{{ entry.title }}</b>
            <div class="text-[13.5px] font-semibold text-dim">{{ entry.org }} · {{ entry.when }}</div>
            <p v-if="entry.desc" class="mt-1.5">{{ entry.desc }}</p>
          </article>
        </div>

        <div v-else class="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-1.5">
          <button
            v-for="item in items"
            :key="item.label"
            class="flex flex-col items-center gap-1.5 rounded-[10px] px-1 py-2.5 text-[13.5px] wrap-anywhere hover:bg-btn"
            @click="item.open"
          >
            <AppIcon :app="item.icon" class="size-16" />{{ item.label }}
          </button>
        </div>
      </div>
    </div>
  </WindowFrame>
</template>
