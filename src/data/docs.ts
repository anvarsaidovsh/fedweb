import { bareUrl, EDUCATION, EXPERIENCE, ME, PROJECTS } from './profile'

const RESUME = `# ${ME.name}
${ME.role} · ${ME.city}
GitHub: ${bareUrl(ME.github)}

## Summary
${ME.bio}

## Experience
${EXPERIENCE.map((e) => `- ${e.org} — ${e.title} (${e.when})${e.desc ? '\n  ' + e.desc : ''}`).join('\n')}

## Education
${EDUCATION.map((e) => `- ${e.org} — ${e.title} (${e.when})`).join('\n')}

## Projects
${PROJECTS.map((p) => `- ${p.name} — ${p.desc.split('. ')[0]?.replace(/\.$/, '')}.`).join('\n')}

## Skills
TypeScript, JavaScript, React, Python, C, C++, Assembly, Linux, ROS
Learning: ${ME.learning}

## Interests
Compilers, AI systems, local LLMs, robotics, low-level programming
`

const README = `Welcome to ${ME.name}'s desktop.

This portfolio looks like Fedora Workstation with GNOME.
Everything runs in your browser.

  Files           projects, labs, documents
  Terminal        type "help" to see the commands
  Text Editor     resume.md lives here
  Evince          my CV as a PDF
  Firefox         search the web, links to GitHub
  System Monitor  skills, shown as processes
  Settings        dark style, accent colour, wallpaper

Tips
  - Drag windows by their header, double-click it to maximize
  - Resize from the bottom-right corner
  - Activities (top left) or the Super key opens the overview
`

export const DOCS: Record<string, string> = {
  'resume.md': RESUME,
  'README.txt': README,
}
