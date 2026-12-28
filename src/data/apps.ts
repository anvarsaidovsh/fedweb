/* Metadata only. Components are mapped in src/apps/registry.ts, so anything can
   import this file without creating an import cycle through the apps. */

export type AppId = 'about' | 'files' | 'terminal' | 'editor' | 'evince' | 'web' | 'sysmon' | 'settings'

export interface AppMeta {
  id: AppId
  name: string
  width: number
  height: number
}

export const APPS: AppMeta[] = [
  { id: 'about', name: 'About Me', width: 720, height: 480 },
  { id: 'files', name: 'Files', width: 860, height: 560 },
  { id: 'terminal', name: 'Terminal', width: 740, height: 460 },
  { id: 'editor', name: 'Text Editor', width: 720, height: 580 },
  { id: 'evince', name: 'Evince', width: 720, height: 640 },
  { id: 'web', name: 'Firefox', width: 940, height: 620 },
  { id: 'sysmon', name: 'System Monitor', width: 740, height: 540 },
  { id: 'settings', name: 'Settings', width: 820, height: 580 },
]

export const APP_BY_ID = Object.fromEntries(APPS.map((a) => [a.id, a])) as Record<AppId, AppMeta>

export const DOCK: AppId[] = ['files', 'terminal', 'web', 'evince', 'editor', 'sysmon', 'settings', 'about']
