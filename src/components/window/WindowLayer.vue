<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { registry } from '../../apps/registry'
import { useWindows } from '../../composables/useWindows'

const { wins, keepOnScreen } = useWindows()

onMounted(() => addEventListener('resize', keepOnScreen))
onBeforeUnmount(() => removeEventListener('resize', keepOnScreen))
</script>

<template>
  <main class="fixed inset-x-0 top-8.5 bottom-0 z-1">
    <component :is="registry[win.id]" v-for="win in wins" :key="win.key" :win="win" />
  </main>
</template>
