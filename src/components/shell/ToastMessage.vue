<script setup lang="ts">
import { useShell } from '../../composables/useShell'
import AppIcon from '../AppIcon.vue'

const { toast, dismissToast } = useShell()

function open() {
  const action = toast.value?.action
  dismissToast()
  action?.()
}
</script>

<template>
  <div data-toast role="status">
    <Transition
      enter-active-class="duration-300"
      leave-active-class="duration-300"
      enter-from-class="-translate-y-3.5 opacity-0"
      leave-to-class="-translate-y-3.5 opacity-0"
    >
      <button
        v-if="toast"
        :key="toast.key"
        class="fixed top-11 left-1/2 z-6000 flex w-105 max-w-[calc(100vw-16px)] -translate-x-1/2 gap-3 rounded-[18px] bg-shell p-3.5 text-left text-white shadow-2xl ring-1 ring-white/10 transition ease-out"
        @click="open"
      >
        <AppIcon :app="toast.icon" class="size-10" />
        <span>
          <b class="block">{{ toast.title }}</b>
          <span class="text-sm opacity-85">{{ toast.body }}</span>
        </span>
      </button>
    </Transition>
  </div>
</template>
