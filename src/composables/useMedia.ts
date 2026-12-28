import { readonly, ref } from 'vue'

function media(query: string) {
  const list = matchMedia(query)
  const matches = ref(list.matches)
  list.addEventListener('change', (e) => (matches.value = e.matches))
  return readonly(matches)
}

export const isMobile = media('(width < 48rem)') // Tailwind's max-md
export const prefersDark = media('(prefers-color-scheme: dark)')
