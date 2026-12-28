<script setup lang="ts">
import { appIcons, lineIcons, type AppIconName, type LineIconName } from '../data/icons'

defineProps<{ app?: AppIconName; line?: LineIconName }>()
</script>

<template>
  <!-- v-html only ever receives the static markup from data/icons.ts -->
  <svg v-if="app" viewBox="0 0 48 48" aria-hidden="true" v-html="appIcons[app]" />
  <svg
    v-else-if="line"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="lineIcons[line]"
  />
</template>
