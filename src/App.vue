<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue'
import { preloadApps } from './apps/registry'
import ActivitiesOverview from './components/shell/ActivitiesOverview.vue'
import AppDock from './components/shell/AppDock.vue'
import CalendarPanel from './components/shell/CalendarPanel.vue'
import LockScreen from './components/shell/LockScreen.vue'
import QuickSettings from './components/shell/QuickSettings.vue'
import ToastMessage from './components/shell/ToastMessage.vue'
import TopBar from './components/shell/TopBar.vue'
import WallPaper from './components/shell/WallPaper.vue'
import WindowLayer from './components/window/WindowLayer.vue'
import { useSettings } from './composables/useSettings'
import { useShell } from './composables/useShell'
import { useWindows } from './composables/useWindows'
import { ME } from './data/profile'

const { settings } = useSettings()
const { shell, closeOverlays, toggleOverview, notify, dismissToast } = useShell()
const { openApp } = useWindows()

// The Super key opens the overview, but only when pressed on its own.
let superAlone = false
function onKeydown(e: KeyboardEvent) {
  superAlone = e.key === 'Meta'
  if (e.key === 'Escape') closeOverlays()
}
function onKeyup(e: KeyboardEvent) {
  if (e.key === 'Meta' && superAlone && !shell.locked) toggleOverview()
  superAlone = false
}
function onPointerdown(e: PointerEvent) {
  const target = e.target as Element
  if (shell.panel && !target.closest('[data-panel]')) shell.panel = null
  if (!target.closest('[data-toast]')) dismissToast()
}

// First login of the visit.
watch(
  () => shell.locked,
  () => {
    openApp('about')
    notify(
      `Welcome to ${ME.name}'s desktop`,
      'Open apps from the dock or Activities. In the Terminal, type help.',
      'about',
      () => openApp('terminal'),
    )
  },
  { once: true },
)

onMounted(() => {
  addEventListener('keydown', onKeydown)
  addEventListener('keyup', onKeyup)
  addEventListener('pointerdown', onPointerdown)
  preloadApps()
})
onBeforeUnmount(() => {
  removeEventListener('keydown', onKeydown)
  removeEventListener('keyup', onKeyup)
  removeEventListener('pointerdown', onPointerdown)
})
</script>

<template>
  <div :inert="shell.locked">
    <WallPaper />
    <TopBar />
    <WindowLayer />
    <AppDock />
    <Transition name="fade"><ActivitiesOverview v-if="shell.overview" /></Transition>
    <Transition name="fade">
      <QuickSettings v-if="shell.panel === 'quick'" />
      <CalendarPanel v-else-if="shell.panel === 'calendar'" />
    </Transition>
    <ToastMessage />
  </div>
  <Transition name="fade"><LockScreen v-if="shell.locked" /></Transition>
  <div
    v-if="settings.night"
    class="pointer-events-none fixed inset-0 z-9999 bg-[#ff9a3c] opacity-20 mix-blend-multiply"
  />
</template>
