import { defineAsyncComponent, type Component } from 'vue'
import type { AppId } from '../data/apps'
import AboutApp from './AboutApp.vue'

/* About opens at boot, so it ships in the main bundle. The rest are split into
   their own chunks. */
const loaders = {
  files: () => import('./FilesApp.vue'),
  terminal: () => import('./TerminalApp.vue'),
  editor: () => import('./EditorApp.vue'),
  web: () => import('./WebApp.vue'),
  sysmon: () => import('./SysmonApp.vue'),
  settings: () => import('./SettingsApp.vue'),
}

export const registry: Record<AppId, Component> = {
  about: AboutApp,
  files: defineAsyncComponent(loaders.files),
  terminal: defineAsyncComponent(loaders.terminal),
  editor: defineAsyncComponent(loaders.editor),
  // Not preloaded: the PDF engine is large.
  evince: defineAsyncComponent(() => import('./EvinceApp.vue')),
  web: defineAsyncComponent(loaders.web),
  sysmon: defineAsyncComponent(loaders.sysmon),
  settings: defineAsyncComponent(loaders.settings),
}

/** Fetch the remaining apps once the page is idle, so they open instantly. */
export function preloadApps() {
  const load = () => {
    // A failed preload is harmless: opening the app imports it again.
    for (const loader of Object.values(loaders)) loader().catch(() => {})
  }
  // Safari has no requestIdleCallback.
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 3000 })
  else setTimeout(load, 1500)
}
