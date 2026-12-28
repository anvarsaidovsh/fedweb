# Graph Report - portfolio  (2026-12-28)

## Corpus Check
- Corpus is ~5,057 words - fits in a single context window. You may not need a graph.

## Summary
- 137 nodes · 210 edges · 11 communities (9 shown, 2 thin omitted)
- Extraction: 93% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.83)
- Token cost: 285,503 input · 0 output

## Community Hubs (Navigation)
- Desktop Portfolio Apps & Content
- Package Dependencies & Tooling
- Node TypeScript Config
- App TypeScript Config
- Vue App Entry & Branding
- Dev Dependencies
- Settings, Theming & Commands
- Social Icon Sprite
- Window Manager
- Root TypeScript Config
- Hero Illustration

## God Nodes (most connected - your core abstractions)
1. `home.html: Anvar Saidov Portfolio (GNOME-style desktop)` - 26 edges
2. `compilerOptions` - 15 edges
3. `CMD terminal commands` - 15 edges
4. `APPS registry` - 12 edges
5. `Anvar Saidov (ME profile)` - 11 edges
6. `PROJECTS data` - 9 edges
7. `compilerOptions` - 8 edges
8. `DOCS (resume.md, README.txt)` - 8 edges
9. `Window manager` - 8 edges
10. `Files app` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Vue Logo (vue.svg)` --conceptually_related_to--> `vue`  [INFERRED]
  src/assets/vue.svg → package.json
- `Vite Logo (vite.svg)` --conceptually_related_to--> `vite`  [INFERRED]
  src/assets/vite.svg → package.json
- `index.html (Vite entry page)` --references--> `Favicon (purple lightning bolt)`  [EXTRACTED]
  index.html → public/favicon.svg
- `README: Vue 3 + TypeScript + Vite` --references--> `typescript`  [EXTRACTED]
  README.md → package.json
- `README: Vue 3 + TypeScript + Vite` --references--> `vue`  [EXTRACTED]
  README.md → package.json

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Single content data set rendered by every app** — home_anvar_saidov, home_projects, home_labs, home_exp, home_edu, home_skills, home_docs [EXTRACTED 1.00]
- **Desktop apps registered in APPS and opened by openApp** — home_app_about, home_app_files, home_app_editor, home_app_web, home_app_sysmon, home_app_settings, home_app_terminal [EXTRACTED 1.00]
- **Window lifecycle** — home_openapp, home_wire, home_focus, home_minapp, home_closeapp, home_dock [EXTRACTED 1.00]
- **Social Platform Brand Icons** — public_icons_bluesky_icon, public_icons_discord_icon, public_icons_github_icon, public_icons_x_icon [INFERRED 0.85]

## Communities (11 total, 2 thin omitted)

### Community 0 - "Desktop Portfolio Apps & Content"
Cohesion: 0.14
Nodes (31): CLAUDE.md: Portfolio Project Fedora, home.html: Anvar Saidov Portfolio (GNOME-style desktop), Anvar Saidov (ME profile), About Me app, Text Editor app, Files app, System Monitor app, Terminal app (+23 more)

### Community 1 - "Package Dependencies & Tooling"
Cohesion: 0.08
Nodes (28): dependencies, tailwindcss, @tailwindcss/vite, vue, name, private, scripts, build (+20 more)

### Community 2 - "Node TypeScript Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 3 - "App TypeScript Config"
Cohesion: 0.17
Nodes (11): @vue/tsconfig/tsconfig.dom.json, compilerOptions, allowArbitraryExtensions, erasableSyntaxOnly, noFallthroughCasesInSwitch, noUnusedLocals, noUnusedParameters, tsBuildInfoFile (+3 more)

### Community 4 - "Vue App Entry & Branding"
Cohesion: 0.22
Nodes (7): index.html (Vite entry page), #app mount point, Favicon (purple lightning bolt), Lightning Bolt Mark, Purple, Lavender and Sky Blue Glow Palette, Vite Default Branding, Vue <script setup> SFCs

### Community 5 - "Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, @types/node, typescript, vite, @vitejs/devtools, @vitejs/devtools-rolldown, @vitejs/devtools-vite, @vitejs/plugin-vue (+2 more)

### Community 6 - "Settings, Theming & Commands"
Cohesion: 0.52
Nodes (7): ACC accent colours, Settings app, apply(), CMD terminal commands, renderQS() quick settings, Settings state (S, localStorage anvar-os), WPS wallpapers

### Community 7 - "Social Icon Sprite"
Cohesion: 0.29
Nodes (7): icons.svg (SVG icon sprite), Bluesky Icon, Discord Icon, Documentation Icon, GitHub Icon, Social Icon (person with star), X (Twitter) Icon

### Community 8 - "Window Manager"
Cohesion: 0.80
Nodes (6): closeApp(), focus(), minApp(), openApp(), Window manager, wire()

## Ambiguous Edges - Review These
- `App.vue` → `home.html: Anvar Saidov Portfolio (GNOME-style desktop)`  [AMBIGUOUS]
  home.html · relation: conceptually_related_to

## Knowledge Gaps
- **26 isolated node(s):** `tailwindcss`, `@types/node`, `@vitejs/devtools`, `@vitejs/devtools-rolldown`, `@vitejs/devtools-vite` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 73 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `home.html: Anvar Saidov Portfolio (GNOME-style desktop)` connect `Desktop Portfolio Apps & Content` to `Window Manager`, `Vue App Entry & Branding`, `Settings, Theming & Commands`?**
  _High betweenness centrality (0.293) - this node is a cross-community bridge._
- **What connects `tailwindcss`, `@types/node`, `@vitejs/devtools` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desktop Portfolio Apps & Content` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._
- **Why does `vue` connect `Package Dependencies & Tooling` to `Vue App Entry & Branding`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **Should `Package Dependencies & Tooling` be split into smaller, more focused modules?**
  _Cohesion score 0.07586206896551724 - nodes in this community are weakly interconnected._
- **Why does `index.html (Vite entry page)` connect `Vue App Entry & Branding` to `Desktop Portfolio Apps & Content`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `App.vue` and `home.html: Anvar Saidov Portfolio (GNOME-style desktop)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._