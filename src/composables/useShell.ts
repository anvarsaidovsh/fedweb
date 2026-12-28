import { reactive, shallowRef } from 'vue'
import type { AppIconName } from '../data/icons'
import { useSettings } from './useSettings'

export type Panel = 'quick' | 'calendar'

interface Toast {
  key: number
  title: string
  body: string
  icon: AppIconName
  /** Runs when the toast is clicked, after it closes. */
  action?: () => void
}

const shell = reactive({
  overview: false,
  panel: null as Panel | null,
  locked: true, // every visit starts on the lock screen
})

const toast = shallowRef<Toast | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | undefined
let toastKey = 0

function closeOverlays() {
  shell.overview = false
  shell.panel = null
}

function toggleOverview() {
  shell.panel = null
  shell.overview = !shell.overview
}

function togglePanel(panel: Panel) {
  shell.overview = false
  shell.panel = shell.panel === panel ? null : panel
}

function lock() {
  closeOverlays()
  shell.locked = true
}

function dismissToast() {
  clearTimeout(toastTimer)
  toast.value = null
}

function notify(title: string, body: string, icon: AppIconName = 'about', action?: () => void) {
  if (useSettings().settings.dnd) return
  dismissToast()
  toast.value = { key: ++toastKey, title, body, icon, action }
  toastTimer = setTimeout(dismissToast, 6500)
}

export function useShell() {
  return { shell, toast, closeOverlays, toggleOverview, togglePanel, lock, notify, dismissToast }
}
