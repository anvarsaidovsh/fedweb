<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import { useWindows, type Win } from '../composables/useWindows'
import { bareUrl, EXPERIENCE, ME } from '../data/profile'

defineProps<{ win: Win }>()
const { openApp } = useWindows()
const job = EXPERIENCE[0]
</script>

<template>
  <WindowFrame :win="win" title="About Me">
    <div class="flex flex-col items-center px-4 py-3 text-center sm:px-6 sm:py-4">
      <div class="avatar mb-2 size-16 text-2xl sm:size-24 sm:text-4xl">{{ ME.initials }}</div>
      <h1 class="text-3xl leading-tight font-extrabold">{{ ME.name }}</h1>
      <div class="text-sm font-medium text-dim">{{ ME.role }} · {{ ME.city }}</div>
      <div class="mt-3 flex flex-wrap justify-center gap-2">
        <button class="btn primary max-sm:px-3" @click="openApp('files', 'projects')">
          <AppIcon line="folder" class="size-4" /> Projects
        </button>
        <button class="btn max-sm:px-3" @click="openApp('editor', 'resume.md')">Resume</button>
        <a class="btn max-sm:px-3" :href="ME.github" target="_blank" rel="noopener">
          GitHub <AppIcon line="ext" class="size-4" />
        </a>
      </div>

      <div class="mt-3 grid w-full gap-x-4 gap-y-3 text-left sm:grid-cols-2">
        <section>
          <h2 class="mb-1.5 font-bold">Now</h2>
          <dl class="rows *:py-2">
            <div v-if="job">
              <dt>Work</dt>
              <dd>{{ job.title }}, {{ job.org }}</dd>
            </div>
            <div>
              <dt>Building</dt>
              <dd>{{ ME.building }}</dd>
            </div>
            <div>
              <dt>Learning</dt>
              <dd>{{ ME.learning }}</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 class="mb-1.5 font-bold">Contact</h2>
          <dl class="rows *:py-2">
            <div>
              <dt>GitHub</dt>
              <dd>
                <a :href="ME.github" target="_blank" rel="noopener">{{ bareUrl(ME.github) }}</a>
              </dd>
            </div>
            <div v-if="ME.email">
              <dt>Email</dt>
              <dd>
                <a :href="`mailto:${ME.email}`">{{ ME.email }}</a>
              </dd>
            </div>
            <div v-if="ME.linkedin">
              <dt>LinkedIn</dt>
              <dd>
                <a :href="ME.linkedin" target="_blank" rel="noopener">{{ bareUrl(ME.linkedin) }}</a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{{ ME.city }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  </WindowFrame>
</template>
