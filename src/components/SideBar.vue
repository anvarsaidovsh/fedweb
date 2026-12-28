<script setup lang="ts">
import type { LineIconName } from '../data/icons'
import AppIcon from './AppIcon.vue'

defineProps<{ items: { id: string; label: string; icon: LineIconName }[]; current: string }>()
defineEmits<{ select: [id: string] }>()
</script>

<template>
  <nav class="w-52 flex-none overflow-auto border-r border-line bg-side p-2 max-sm:w-13 max-sm:p-1.5">
    <button
      v-for="item in items"
      :key="item.id"
      class="mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-btn aria-[current]:bg-btnh aria-[current]:font-bold max-sm:justify-center max-sm:px-2"
      :aria-current="item.id === current ? 'page' : undefined"
      :aria-label="item.label"
      @click="$emit('select', item.id)"
    >
      <AppIcon :line="item.icon" class="size-4" />
      <span class="max-sm:hidden">{{ item.label }}</span>
    </button>
  </nav>
</template>
