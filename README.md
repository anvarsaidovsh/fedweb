# Portfolio

A personal portfolio that looks and behaves like a Fedora Workstation (GNOME) desktop: draggable windows, a dock, an Activities overview, quick settings, a lock screen and a working terminal.

Built with Vue 3, TypeScript, Vite and Tailwind CSS.

## Commands

| Command           | What it does                      |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the dev server              |
| `npm run build`   | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build        |

## Editing the content

Name, bio, projects, experience, education and skills all live in `src/data/profile.ts`. The page title and description are in `index.html`.

## Structure

```
src/
  data/          content, app list, icons, accent colours, wallpapers
  composables/   shared state: windows, settings, shell, clock
  components/
    shell/       top bar, dock, overview, panels, lock screen, toast
    window/      window frame (drag, resize, maximize) and window layer
  apps/          one component per app, plus terminal/commands.ts
```

## Adding an app

1. Add an entry to `src/data/apps.ts`, and an icon with the same id to `src/data/icons.ts`.
2. Create the component in `src/apps/`, with `WindowFrame` as its root.
3. Register it in `src/apps/registry.ts`.

`home.html` is the original single-file version, kept for reference. It is not part of the build.
