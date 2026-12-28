<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import { useWindows, type Win } from '../composables/useWindows'
import type { AppIconName } from '../data/icons'
import { bareUrl, handle, ME, PROJECTS } from '../data/profile'

defineProps<{ win: Win }>()
const { openApp } = useWindows()

const CARD =
  'flex items-start gap-3.5 rounded-[14px] bg-card p-4 text-left text-ink ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-2 hover:ring-accent'

const firstName = ME.name.split(' ')[0]
const links: { url: string; icon: AppIconName; title: string; note: string }[] = [
  { url: ME.github, icon: 'github', title: 'GitHub', note: `${handle(ME.github)} · main projects` },
  {
    url: ME.github2,
    icon: 'github',
    title: 'GitHub (lab)',
    note: `${handle(ME.github2)} · where projects start`,
  },
]
if (ME.linkedin) {
  links.push({ url: ME.linkedin, icon: 'web', title: 'LinkedIn', note: bareUrl(ME.linkedin) })
}
</script>

<template>
  <WindowFrame :win="win" title="Web">
    <template #left>
      <button class="hbtn" disabled aria-label="Back"><AppIcon line="back" class="size-4" /></button>
      <button class="hbtn" disabled aria-label="Forward">
        <AppIcon line="fwd" class="size-4" />
      </button>
    </template>
    <template #title>
      <div
        class="flex h-8.5 w-[min(420px,40vw)] items-center gap-2 rounded-lg bg-btn px-3 text-sm font-medium text-dim"
      >
        <AppIcon line="shield" class="size-3.5" />about:{{ ME.user }}
      </div>
    </template>

    <div class="mx-auto max-w-225 px-7 pt-11 pb-12">
      <h1 class="mb-3 text-[clamp(32px,5vw,48px)] leading-tight font-extrabold tracking-tight">
        Hi, I'm {{ firstName }}.<br />
        <span class="text-accent">I build frontends and compilers.</span>
      </h1>
      <p class="mb-7 max-w-[60ch] text-[17px] text-dim">{{ ME.bio }}</p>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
        <a v-for="l in links" :key="l.url" :class="CARD" :href="l.url" target="_blank" rel="noopener">
          <AppIcon :app="l.icon" class="size-10" />
          <div>
            <b>{{ l.title }}</b>
            <div class="text-sm text-dim">{{ l.note }}</div>
          </div>
        </a>
      </div>
      <h2 class="mt-8 mb-3 text-lg font-bold">Projects</h2>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
        <button
          v-for="p in PROJECTS"
          :key="p.id"
          :class="CARD"
          @click="openApp('files', `p:${p.id}`)"
        >
          <AppIcon app="files" class="size-10" />
          <div>
            <b>{{ p.name }}</b>
            <div class="text-sm text-dim">{{ p.tags.join(' · ') }}</div>
          </div>
        </button>
      </div>
    </div>
  </WindowFrame>
</template>
