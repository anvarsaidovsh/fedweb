import { computed, reactive, watch } from 'vue'
import { ACCENTS, WALLPAPERS } from '../data/themes'
import { prefersDark } from './useMedia'

const STORAGE_KEY = 'anvar-os'

const settings = reactive({
  theme: null as 'light' | 'dark' | null, // null follows the system
  accent: '#3584e4',
  wp: 0,
  night: false,
  dnd: false,
  air: false,
  volume: 70,
})

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {}
    if (saved.theme === 'light' || saved.theme === 'dark') settings.theme = saved.theme
    if (ACCENTS.some((a) => a.color === saved.accent)) settings.accent = saved.accent
    if (WALLPAPERS[saved.wp]) settings.wp = saved.wp
    if (typeof saved.volume === 'number') settings.volume = saved.volume
    for (const key of ['night', 'dnd', 'air'] as const) settings[key] = saved[key] === true
  } catch {
    // Storage is blocked or corrupt: keep the defaults.
  }
}

load()

watch(
  settings,
  () => {
    const root = document.documentElement
    if (settings.theme) root.dataset.theme = settings.theme
    root.style.setProperty('--accent', settings.accent)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Private mode: settings last for this visit only.
    }
  },
  { immediate: true },
)

const isDark = computed(() => (settings.theme ? settings.theme === 'dark' : prefersDark.value))
const wallpaper = computed(() => WALLPAPERS[settings.wp]!)

export function useSettings() {
  return {
    settings,
    isDark,
    wallpaper,
    toggleDark: () => (settings.theme = isDark.value ? 'light' : 'dark'),
    nextWallpaper: () => (settings.wp = (settings.wp + 1) % WALLPAPERS.length),
  }
}
