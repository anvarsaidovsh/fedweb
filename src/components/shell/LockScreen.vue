<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import { useClock } from '../../composables/useClock'
import { useSettings } from '../../composables/useSettings'
import { useShell } from '../../composables/useShell'
import { ME } from '../../data/profile'

const { shell } = useShell()
const { wallpaper } = useSettings()
const now = useClock()

const time = computed(() =>
  now.value.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
)
const date = computed(() =>
  now.value.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
)

const user = ref(ME.user)
const invalid = ref(false)
const input = useTemplateRef<HTMLInputElement>('input')
onMounted(() => input.value?.focus())

function login() {
  if (user.value.trim() === ME.user) shell.locked = false
  else invalid.value = true
}
</script>

<template>
  <div
    class="fixed inset-0 z-9000 flex flex-col items-center justify-center gap-10 overflow-auto p-4 text-center text-white"
    :style="{ background: `linear-gradient(#0007, #0007), ${wallpaper.background}` }"
    role="dialog"
    aria-label="Lock screen"
  >
    <div>
      <div class="text-8xl leading-none font-extrabold tracking-tight">{{ time }}</div>
      <div class="mt-2 text-xl font-semibold">{{ date }}</div>
    </div>

    <form class="flex w-72 max-w-full flex-col items-center gap-3" @submit.prevent="login">
      <div class="avatar size-24 text-4xl ring-4 ring-white/20">{{ ME.initials }}</div>
      <input
        ref="input"
        v-model="user"
        class="h-11 w-full rounded-xl bg-black/35 px-4 text-center text-base font-semibold outline-none focus:ring-2 focus:ring-white/70"
        aria-label="User"
        :aria-invalid="invalid"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        @input="invalid = false"
      />
      <button class="h-11 w-full rounded-xl bg-white/20 font-bold hover:bg-white/30">Enter</button>
      <p class="h-6 font-semibold" role="alert">{{ invalid ? 'Invalid user' : '' }}</p>
    </form>
  </div>
</template>
