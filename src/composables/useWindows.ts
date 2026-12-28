import { computed, reactive, ref } from 'vue'
import { APP_BY_ID, type AppId } from '../data/apps'
import { useShell } from './useShell'

export interface Win {
  key: number
  id: AppId
  x: number
  y: number
  w: number
  h: number
  z: number
  min: boolean
  max: boolean
  closing: boolean
  /** What the app should show, such as a folder or a document. */
  arg: string | null
  /** Bumped on every request with an argument, so asking twice still navigates. */
  argSeq: number
}

export const TOP_BAR = 34
const CLOSE_MS = 160

const wins = reactive<Win[]>([])
const active = ref<AppId | null>(null)
let topZ = 10
let nextKey = 0

const { closeOverlays } = useShell()
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(v, hi))
const desk = () => ({ w: innerWidth, h: innerHeight - TOP_BAR })

const openWins = computed(() => wins.filter((w) => !w.closing))
const find = (id: AppId) => openWins.value.find((w) => w.id === id)

function focusApp(id: AppId) {
  const win = find(id)
  if (!win) return
  win.min = false
  if (active.value !== id) win.z = ++topZ
  active.value = id
}

function focusTopmost() {
  const visible = openWins.value.filter((w) => !w.min)
  active.value = visible.length ? visible.reduce((a, b) => (b.z > a.z ? b : a)).id : null
}

function openApp(id: AppId, arg: string | null = null) {
  closeOverlays()
  const existing = find(id)
  if (existing) {
    if (arg !== null) {
      existing.arg = arg
      existing.argSeq++
    }
    return focusApp(id)
  }

  const meta = APP_BY_ID[id]
  const d = desk()
  const w = Math.min(meta.width, d.w - 24)
  const h = Math.min(meta.height, d.h - 100)
  const cascade = nextKey % 6
  wins.push({
    key: nextKey++,
    id,
    w,
    h,
    x: Math.max(12, Math.min((d.w - w) / 2 - 100 + cascade * 40, d.w - w - 12)),
    y: Math.max(10, Math.min(24 + cascade * 28, d.h - h - 92)),
    z: ++topZ,
    min: false,
    max: false,
    closing: false,
    arg,
    argSeq: 0,
  })
  active.value = id
}

function closeApp(id: AppId) {
  const win = find(id)
  if (!win) return
  win.closing = true
  focusTopmost()
  // Leave time for the closing animation before unmounting.
  setTimeout(() => {
    const i = wins.findIndex((w) => w.key === win.key)
    if (i >= 0) wins.splice(i, 1)
  }, CLOSE_MS)
}

function minimizeApp(id: AppId) {
  const win = find(id)
  if (!win) return
  win.min = true
  focusTopmost()
}

/** Dock behaviour: open, restore, focus, or minimize when already focused. */
function activateApp(id: AppId) {
  closeOverlays()
  if (!find(id)) openApp(id)
  else if (active.value === id) minimizeApp(id)
  else focusApp(id)
}

/** Move a window, always keeping part of its header reachable. */
function moveWin(win: Win, x: number, y: number) {
  const d = desk()
  win.x = clamp(x, 80 - win.w, d.w - 80)
  win.y = clamp(y, 0, d.h - 50)
}

function keepOnScreen() {
  for (const win of wins) moveWin(win, win.x, win.y)
}

export function useWindows() {
  return {
    wins,
    openWins,
    active,
    openApp,
    closeApp,
    focusApp,
    minimizeApp,
    activateApp,
    moveWin,
    keepOnScreen,
  }
}
