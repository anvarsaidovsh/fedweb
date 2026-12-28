import { useSettings } from '../../composables/useSettings'
import { useShell } from '../../composables/useShell'
import { useWindows } from '../../composables/useWindows'
import { APPS } from '../../data/apps'
import { DOCS } from '../../data/docs'
import {
  EDUCATION,
  EXPERIENCE,
  LABS,
  ME,
  PROJECTS,
  SKILLS,
  STATUS_COLORS,
  type TimelineEntry,
} from '../../data/profile'

/* Commands return styled text segments, never HTML, so whatever the visitor
   types is always rendered as plain text. */
export interface Segment {
  text: string
  tone?: 'blue' | 'yellow' | 'green' | 'grey' | 'red' | 'prompt'
  color?: string
  /** Colour swatch, used by fastfetch. */
  swatch?: string
  href?: string
}
export type Output = string | (string | Segment)[]

interface Context {
  history: string[]
  clear: () => void
}
type Command = (args: string[], ctx: Context) => Output | void

const { openApp, closeApp } = useWindows()
const { settings, nextWallpaper, wallpaper } = useSettings()
const { lock } = useShell()

const paint = (tone: Segment['tone']) => (text: string): Segment => ({ text, tone })
const blue = paint('blue')
const yellow = paint('yellow')
const green = paint('green')
const grey = paint('grey')
const red = paint('red')
const url = (href: string): Segment => ({ text: href, href })

/** Join groups of segments with newlines. */
const lines = (rows: (string | Segment)[][]) =>
  rows.flatMap((row, i) => (i ? ['\n', ...row] : row))

const timeline = (entries: TimelineEntry[]) =>
  lines(
    entries.map((e) => [
      yellow(e.when),
      `\n  ${e.title} — ${e.org}`,
      ...(e.desc ? [grey(`\n  ${e.desc}`)] : []),
    ]),
  )

const cleanPath = (arg = '') => arg.replace(/\/$/, '').toLowerCase()
const FOLDERS = ['Projects', 'Labs', 'Experience', 'Education']

const HELP: [string, string][] = [
  ['about', 'who I am'],
  ['projects', 'what I am building'],
  ['skills', 'languages and tools'],
  ['experience', 'where I have worked'],
  ['education', 'where I studied'],
  ['contact', 'how to reach me'],
  ['resume', 'open resume.md'],
  ['fastfetch', 'system info'],
  ['ls, cat', 'browse files'],
  ['open <app>', 'files, web, editor, settings, sysmon…'],
  ['theme <light|dark>', 'switch style'],
  ['wallpaper', 'next background'],
  ['lock', 'lock the screen'],
  ['clear', 'clear the screen'],
]

const LOGO = [
  '      ______      ',
  '    /   __  \\    ',
  '   /   / _|  \\   ',
  '  |  _| |_    |  ',
  '  | |_   _|   |  ',
  '  |   |_|     |  ',
  '   \\         /   ',
  '    \\_______/    ',
  '                 ',
]

const ls: Command = ([arg]) => {
  const dir = cleanPath(arg)
  if (!dir || dir === '~' || dir === '.')
    return [blue(FOLDERS.map((f) => `${f}/`).join('  ')), '  ', Object.keys(DOCS).join('  ')]
  if (dir === 'projects') return [blue(PROJECTS.map((p) => `${p.name}/`).join('  '))]
  if (dir === 'labs') return [blue(LABS.map((p) => `${p.name.replace(/\s/g, '-')}/`).join('  '))]
  if (dir === 'experience') return timeline(EXPERIENCE)
  if (dir === 'education') return timeline(EDUCATION)
  return [red(`ls: cannot access '${arg}': No such file or directory`)]
}

const clear: Command = (_, ctx) => ctx.clear()

const fastfetch: Command = () => {
  const info: (string | Segment)[][] = [
    [{ text: ME.user, tone: 'prompt' }, '@', { text: 'fedora', tone: 'prompt' }],
    [grey('────────────────')],
    [blue('Name: '), ME.name],
    [blue('Role: '), ME.role],
    [blue('Location: '), ME.city],
    [blue('Shell: '), 'bash (in a browser)'],
    [blue('DE: '), 'GNOME-style'],
    [blue('Projects: '), PROJECTS.map((p) => p.name).join(', ')],
    [...Object.values(STATUS_COLORS), '#dc8add', '#f9f06b'].map((swatch) => ({ text: '', swatch })),
  ]
  return lines(LOGO.map((art, i) => [blue(art.padEnd(18)), '  ', ...(info[i] ?? [])]))
}

const COMMANDS: Record<string, Command> = {
  help: () => lines(HELP.map(([cmd, what]) => [yellow(`  ${cmd.padEnd(20)}`), grey(what)])),
  whoami: () => ME.user,
  about: () => [green(ME.name), ` — ${ME.role}, ${ME.city}\n${ME.bio}`],
  projects: () => [
    ...lines(PROJECTS.map((p) => [yellow(p.name.padEnd(8)), ` ${p.desc}`])),
    grey('\n\nRun '),
    'open files',
    grey(' to browse them.'),
  ],
  skills: () =>
    lines(
      SKILLS.map((s) => [
        { text: '  ●', color: STATUS_COLORS[s.status] },
        ` ${s.name.padEnd(12)}`,
        grey(s.status),
      ]),
    ),
  experience: () => timeline(EXPERIENCE),
  education: () => timeline(EDUCATION),
  contact: () =>
    lines([
      [blue('github    '), url(ME.github)],
      [blue('github2   '), url(ME.github2)],
      ...(ME.email ? [[blue('email     '), ME.email]] : []),
      ...(ME.linkedin ? [[blue('linkedin  '), url(ME.linkedin)]] : []),
      [blue('location  '), ME.city],
    ]),
  github: () => {
    openApp('web')
    return 'Opening Web…'
  },
  resume: () => {
    openApp('editor', 'resume.md')
    return 'Opening resume.md…'
  },
  ls,
  ll: ls,
  cat: ([arg = '']) => {
    const name = Object.keys(DOCS).find((k) => k.toLowerCase() === arg.toLowerCase())
    return name ? DOCS[name]! : [red(`cat: ${arg}: No such file or directory`)]
  },
  cd: ([arg]) => {
    const dir = cleanPath(arg)
    if (!dir || dir === '~') return
    if (!FOLDERS.some((f) => f.toLowerCase() === dir))
      return [red(`cd: ${arg}: No such file or directory`)]
    openApp('files', dir)
    return [grey(`Opened ${arg} in Files.`)]
  },
  open: (args) => {
    const q = args.join(' ').toLowerCase()
    const app = q && APPS.find((a) => a.id === q || a.name.toLowerCase().startsWith(q))
    if (!app) return ['usage: open ', yellow(APPS.map((a) => a.id).join('|'))]
    openApp(app.id)
    return `Opening ${app.name}…`
  },
  theme: ([name]) => {
    if (name !== 'light' && name !== 'dark') return 'usage: theme light|dark'
    settings.theme = name
    return `Style set to ${name}.`
  },
  wallpaper: () => {
    nextWallpaper()
    return `Background: ${wallpaper.value.name}`
  },
  lock: () => {
    setTimeout(lock, 200)
    return 'Locking…'
  },
  date: () => new Date().toString(),
  echo: (args) => args.join(' '),
  pwd: () => `/home/${ME.user}`,
  uname: () => 'Linux fedora 6.x GNOME-in-a-browser',
  history: (_, ctx) =>
    ctx.history.map((c, i) => `  ${String(i + 1).padStart(3)}  ${c}`).join('\n'),
  sudo: () => [red(`${ME.user} is not in the sudoers file. This incident will be reported.`)],
  dnf: () => [
    grey('Last metadata expiration check: just now.'),
    '\nNothing to do. You already have everything installed. Complete!',
  ],
  clear,
  cls: clear,
  exit: () => {
    setTimeout(() => closeApp('terminal'), 100)
    return 'logout'
  },
  fastfetch,
  neofetch: fastfetch,
}

export function runCommand(input: string, ctx: Context): Output | void {
  const [name = '', ...args] = input.split(/\s+/)
  const key = name.toLowerCase()
  // hasOwn, so that typing "constructor" is not a command.
  const command = Object.hasOwn(COMMANDS, key) ? COMMANDS[key] : undefined
  if (command) return command(args, ctx)
  return [red(`bash: ${name}: command not found`), '. Try ', yellow('help'), '.']
}

/** Tab completion: the completed input, or the candidates when ambiguous. */
export function complete(input: string): { value: string } | { options: string[] } {
  const parts = input.split(' ')
  const last = (parts.pop() ?? '').toLowerCase()
  const pool = !parts.length
    ? Object.keys(COMMANDS)
    : parts[0] === 'open'
      ? APPS.map((a) => a.id)
      : [...Object.keys(DOCS), ...FOLDERS]
  const options = pool.filter((x) => x.toLowerCase().startsWith(last))
  if (options.length !== 1) return { options }
  return { value: [...parts, options[0]].join(' ') + (parts.length ? '' : ' ') }
}
