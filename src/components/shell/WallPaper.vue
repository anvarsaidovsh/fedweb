<script setup lang="ts">
import { useSettings } from '../../composables/useSettings'

const { settings, wallpaper } = useSettings()
</script>

<template>
  <!-- The old wallpaper stays opaque underneath while the new one fades in. -->
  <Transition
    enter-active-class="transition-opacity duration-500"
    enter-from-class="opacity-0"
    leave-active-class="transition-opacity duration-500 ease-[step-end]"
    leave-to-class="opacity-0"
  >
    <div
      :key="settings.wp"
      class="fixed inset-0"
      :style="{ background: wallpaper.background }"
    />
  </Transition>
</template>
