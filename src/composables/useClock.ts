import { readonly, ref } from 'vue'

/* One shared timer for the top bar, calendar and lock screen. It fires on the
   minute boundary, because nothing on screen shows seconds. */
const now = ref(new Date())

function tick() {
  now.value = new Date()
  setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20)
}
tick()

// Background tabs throttle timers, so catch up when the page is shown again.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) now.value = new Date()
})

export const useClock = () => readonly(now)
