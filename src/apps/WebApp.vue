<script setup lang="ts">
import { computed, reactive, ref, useTemplateRef, watch } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import WindowFrame from '../components/window/WindowFrame.vue'
import { useSettings } from '../composables/useSettings'
import { useWindows, type Win } from '../composables/useWindows'
import type { AppIconName } from '../data/icons'
import { bareUrl, handle, LABS, ME, PROJECTS } from '../data/profile'

defineProps<{ win: Win }>()
const { active, openApp, closeApp } = useWindows()

const CARD =
  'flex items-start gap-3.5 rounded-[14px] bg-card p-4 text-left text-ink ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-2 hover:ring-accent'

const firstName = ME.name.split(' ')[0]
const links: { url: string; icon: AppIconName; title: string; note: string }[] = [
  { url: ME.github, icon: 'github', title: 'GitHub', note: `${handle(ME.github)} · main projects` },
  {
    url: ME.github2,
    icon: 'github',
    title: 'GitHub (lab)',
    note: `${handle(ME.github2)} · where projects start`,
  },
]
if (ME.linkedin) {
  links.push({ url: ME.linkedin, icon: 'web', title: 'LinkedIn', note: bareUrl(ME.linkedin) })
}

/* ---- Tabs ----
   Firefox opens on my page, and new tabs on the browser's own home page. Sites on other domains hide where they
   navigate, so back and forward only cover addresses entered in the bar. */
interface Tab {
  id: number
  history: string[]
  index: number
  reloads: number
}
const { isDark } = useSettings()
const videos = [...PROJECTS, ...LABS].filter((p) => p.video)

const START = `about:${ME.user}`
const HOME = 'about:home'
// Bing, because Google and DuckDuckGo refuse to run inside a frame.
// Bing has no dark mode we can ask for, so dark style recolours its frame
const SEARCH = 'https://www.bing.com/search?q='

let nextId = 0
const newTab = (url: string): Tab => ({ id: nextId++, history: [url], index: 0, reloads: 0 })
const tabs = reactive([newTab(START)])
const currentId = ref(0)
const current = computed(() => tabs.find((t) => t.id === currentId.value) ?? tabs[0]!)
const urlOf = (tab: Tab) => tab.history[tab.index] ?? HOME
const isSite = (tab: Tab) => urlOf(tab).startsWith('http')

function titleOf(tab: Tab) {
  const url = urlOf(tab)
  if (url === START) return ME.name
  if (url === HOME) return 'New Tab'
  const { hostname, searchParams } = new URL(url)
  return (url.startsWith(SEARCH) && searchParams.get('q')) || hostname
}
function addTab() {
  const tab = newTab(HOME)
  tabs.push(tab)
  currentId.value = tab.id
  bar.value?.focus()
}
function closeTab(tab: Tab) {
  if (tabs.length === 1) return closeApp('web')
  const i = tabs.indexOf(tab)
  tabs.splice(i, 1)
  if (tab.id === currentId.value) currentId.value = tabs[Math.min(i, tabs.length - 1)]!.id
}

const bar = useTemplateRef<HTMLInputElement>('bar')
const address = ref('')
const query = ref('') // search box on the home page
function showAddress() {
  const url = urlOf(current.value)
  address.value = url === HOME ? '' : url
}
watch(() => [currentId.value, urlOf(current.value)], showAddress, { immediate: true })

function toUrl(text: string) {
  if (text === START || text === HOME) return text
  const url = /^https?:\/\//i.test(text) ? text : `https://${text}`
  const looksLikeUrl = url === text || /^[\w-]+(\.[\w-]+)+([:/?#]\S*)?$/.test(text)
  return looksLikeUrl && URL.canParse(url) ? url : SEARCH + encodeURIComponent(text)
}
function go(text: string) {
  if (!text.trim()) return
  const tab = current.value
  tab.history = [...tab.history.slice(0, tab.index + 1), toUrl(text.trim())]
  tab.index++
  query.value = ''
  showAddress()
}
</script>

<template>
  <WindowFrame :win="win" title="Firefox">
    <template #left>
      <div
        v-for="tab in tabs"
        :key="tab.id"
        class="flex h-9 max-w-50 flex-1 items-center rounded-lg text-sm font-medium"
        :class="tab.id === currentId ? 'bg-btnh' : 'hover:bg-btn'"
      >
        <button
          class="flex h-full flex-1 items-center gap-2 pl-2.5"
          :aria-pressed="tab.id === currentId"
          @click="currentId = tab.id"
        >
          <AppIcon app="web" class="size-4" /><span class="truncate">{{ titleOf(tab) }}</span>
        </button>
        <button
          class="mx-1 flex-none rounded p-1 hover:bg-btnh"
          aria-label="Close tab"
          @click="closeTab(tab)"
        >
          <AppIcon line="close" class="size-3" />
        </button>
      </div>
      <button class="hbtn flex-none" aria-label="New tab" @click="addTab">
        <AppIcon line="plus" class="size-4" />
      </button>
    </template>
    <template #title><span /></template>

    <div class="flex h-full flex-col">
      <form
        class="flex items-center gap-1 border-b border-line bg-header px-2 py-1.5"
        @submit.prevent="go(address)"
      >
        <button
          type="button"
          class="hbtn"
          aria-label="Back"
          :disabled="current.index === 0"
          @click="current.index--"
        >
          <AppIcon line="back" class="size-4" />
        </button>
        <button
          type="button"
          class="hbtn"
          aria-label="Forward"
          :disabled="current.index === current.history.length - 1"
          @click="current.index++"
        >
          <AppIcon line="fwd" class="size-4" />
        </button>
        <button type="button" class="hbtn" aria-label="Reload" @click="current.reloads++">
          <AppIcon line="reload" class="size-4" />
        </button>
        <input
          ref="bar"
          v-model="address"
          class="h-8.5 flex-1 rounded-lg bg-btn px-3 text-sm outline-none focus:ring-2 focus:ring-accent"
          aria-label="Search or enter address"
          placeholder="Search with Bing or enter address"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          @focus="($event.target as HTMLInputElement).select()"
        />
        <!-- Many sites refuse to load inside another page, so offer a way out. -->
        <a
          v-if="isSite(current)"
          class="hbtn text-ink"
          :href="urlOf(current)"
          target="_blank"
          rel="noopener"
          title="Page not loading? Open it in your own browser"
          aria-label="Open in your own browser"
        >
          <AppIcon line="ext" class="size-4" />
        </a>
      </form>

      <div class="relative min-h-0 flex-1">
        <div v-show="urlOf(current) === START" class="h-full overflow-auto">
        <div class="mx-auto max-w-225 px-7 pt-11 pb-12">
          <h1 class="mb-3 text-[clamp(32px,5vw,48px)] leading-tight font-extrabold tracking-tight">
            Hi, I'm {{ firstName }}.<br />
            <span class="text-accent">I build frontends and compilers.</span>
          </h1>
          <p class="mb-7 max-w-[60ch] text-[17px] text-dim">{{ ME.bio }}</p>
          <div class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
            <a v-for="l in links" :key="l.url" :class="CARD" :href="l.url" target="_blank" rel="noopener">
              <AppIcon :app="l.icon" class="size-10" />
              <div>
                <b>{{ l.title }}</b>
                <div class="text-sm text-dim">{{ l.note }}</div>
              </div>
            </a>
          </div>
          <h2 class="mt-8 mb-3 text-lg font-bold">Projects</h2>
          <div class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
            <button
              v-for="p in PROJECTS"
              :key="p.id"
              :class="CARD"
              @click="openApp('files', `p:${p.id}`)"
            >
              <AppIcon app="files" class="size-10" />
              <div>
                <b>{{ p.name }}</b>
                <div class="text-sm text-dim">{{ p.tags.join(' · ') }}</div>
              </div>
            </button>
          </div>
          <template v-for="p in videos" :key="p.id">
            <h2 class="mt-8 mb-1 text-lg font-bold">
              <button class="hover:text-accent" @click="openApp('files', `p:${p.id}`)">{{ p.name }}</button>
            </h2>
            <p class="mb-3 text-sm text-dim">{{ p.desc }}</p>
            <iframe
              class="aspect-video w-full rounded-[14px] ring-1 ring-line"
              :class="{ 'pointer-events-none': active !== win.id }"
              :src="`https://www.youtube-nocookie.com/embed/${p.video}`"
              :title="`${p.name} video`"
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen"
            />
          </template>
        </div>
        </div>
        <form
          v-if="urlOf(current) === HOME"
          class="flex h-full flex-col items-center gap-7 overflow-auto px-6 pt-[12%]"
          @submit.prevent="go(query)"
        >
          <div class="flex items-center gap-3 text-4xl font-bold">
            <AppIcon app="web" class="size-16" />Firefox
          </div>
          <div class="relative w-full max-w-140">
            <AppIcon line="search" class="absolute top-4 left-4 size-4 text-dim" />
            <input
              v-model="query"
              class="h-12 w-full rounded-xl bg-card pr-4 pl-11 text-base shadow-md ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
              placeholder="Search with Bing or enter address"
              aria-label="Search the web"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
            />
          </div>
        </form>
        <template v-for="tab in tabs" :key="tab.id">
          <!-- Frames swallow clicks, so they stay inert until the window is focused.
               The sandbox stops a site from replacing the whole portfolio. -->
          <iframe
            v-if="isSite(tab)"
            v-show="tab.id === currentId"
            :key="`${tab.index}-${tab.reloads}`"
            class="absolute inset-0 size-full bg-white"
            :class="{
              'pointer-events-none': active !== win.id,
              'hue-rotate-180 invert-88': isDark && urlOf(tab).startsWith(SEARCH),
            }"
            :src="urlOf(tab)"
            :title="titleOf(tab)"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        </template>
      </div>
    </div>
  </WindowFrame>
</template>
