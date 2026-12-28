<script setup lang="ts">
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { onMounted, ref, useTemplateRef } from 'vue'
import cv from '../assets/lebenslauf.pdf'
import WindowFrame from '../components/window/WindowFrame.vue'
import type { Win } from '../composables/useWindows'

defineProps<{ win: Win }>()
GlobalWorkerOptions.workerSrc = workerUrl

const pages = useTemplateRef<HTMLElement>('pages')
const status = ref('Loading…')

onMounted(async () => {
  try {
    const pdf = await getDocument({ url: cv }).promise
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n)
      const viewport = page.getViewport({ scale: 3 }) // sharp on high-density screens
      const canvas = document.createElement('canvas')
      canvas.width = viewport.width
      canvas.height = viewport.height
      canvas.className = 'mx-auto w-full max-w-200 shadow-lg'
      await page.render({ canvas, viewport }).promise
      pages.value?.append(canvas)
    }
    status.value = ''
  } catch {
    status.value = 'Could not open lebenslauf.pdf'
  }
})
</script>

<template>
  <WindowFrame :win="win" title="lebenslauf.pdf">
    <p v-if="status" class="p-8 text-center text-dim">{{ status }}</p>
    <div ref="pages" class="flex flex-col gap-4 p-4" role="img" aria-label="CV of Anvar Saidov" />
  </WindowFrame>
</template>
