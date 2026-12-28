/* Edit your details here. Every app reads from this file. */

export interface Project {
  id: string
  name: string
  tags: string[]
  desc: string
  status?: string
  /** Link for the button: YouTube if the project has a video, otherwise GitHub. Projects without one show as private. */
  url?: string
  /** YouTube video id. Shown on the browser start page. */
  video?: string
}

export interface TimelineEntry {
  title: string
  org: string
  when: string
  desc?: string
}

export type SkillStatus = 'running' | 'compiling' | 'learning' | 'sleeping'

export interface Skill {
  name: string
  status: SkillStatus
  usedFor: string
}

export const ME = {
  name: 'Anvar Saidov',
  user: 'cnitro', // also the only valid lock screen login
  initials: 'AS',
  role: 'Middle Software Engineer',
  city: 'Tashkent, Uzbekistan',
  bio: 'Software engineer in Tashkent. At work I build frontends in React and TypeScript. Outside work I go low-level: compilers, AI systems, local LLMs and robotics.',
  building: 'cnitro, Karl',
  learning: 'Zig, German',
  github: 'https://github.com/anvarsaidovsh',
  github2: 'https://github.com/cnitroc',
  email: '' as string, // add your email to show it
  linkedin: '' as string, // add your LinkedIn URL to show it
}

export const PROJECTS: Project[] = [
  {
    id: 'cnitro',
    name: 'cnitro',
    tags: ['C', 'C++', 'Cyclone', 'Assembly', 'Compilers'],
    desc: 'A C/C++ compiler built from scratch in C, C++ and Assembly. The cnitro toolchain aims for memory-safe C and C++, so I am currently learning Cyclone, a memory-safe dialect of C.',
    status: 'Active research',
    url: 'https://github.com/TokTok/cyclone',
  },
  {
    id: 'karl',
    name: 'Karl',
    tags: ['Python', 'Rust', 'Go', 'AI', 'Englisch', 'Deutsch'],
    desc: 'An AI assistant that starts with text and reasoning. Next it gets a voice, and later it will connect to robotics to automate daily tasks.',
    status: 'Coming soon',
  },
  {
    id: 'hannah',
    name: 'Hannah',
    tags: ['Python', 'Rust', 'Go', 'AI', 'Englisch', 'Deutsch'],
    desc: 'An AI project that works in English and German, built with Python, Rust and Go.',
    status: 'Coming soon',
  },
]

export const LABS: Project[] = [
  {
    id: 'llm',
    name: 'Local LLMs',
    tags: ['GGUF', 'Mistral', 'Qwen'],
    desc: 'Running and experimenting with GGUF language models such as Mistral and Qwen on local hardware.',
    url: ME.github,
  },
  {
    id: 'ros',
    name: 'ROS Noetic',
    tags: ['ROS', 'TurtleBot', 'catkin'],
    desc: 'Capstone project: a TurtleBot3 Burger that drives the Autorace track with ROS Noetic, using SLAM and autonomous navigation. Built in catkin workspaces on Ubuntu.',
    url: 'https://youtu.be/I1AJt8BBWA4',
    video: 'I1AJt8BBWA4',
  },
]

export const EXPERIENCE: TimelineEntry[] = [
  {
    title: 'Middle Software Developer',
    org: 'SQB',
    when: '2026 – present',
    desc: 'Building a frontend framework as the company moves its applications from JSP to React with TypeScript.',
  },
  { title: 'Junior Full-Stack Developer', org: 'First Coder Group', when: '2025 – 2026' },
  { title: 'Ferienjob summer work program', org: 'Germany', when: 'Summers 2024 and 2025' },
]

export const EDUCATION: TimelineEntry[] = [
  {
    title: 'Bachelor of Computer and Information Engineering',
    org: 'Inha University in Tashkent',
    when: '2022 – 2026',
  },
]

export const SKILLS: Skill[] = [
  { name: 'typescript', status: 'running', usedFor: 'Daily work' },
  { name: 'react', status: 'running', usedFor: 'Daily work' },
  { name: 'javascript', status: 'running', usedFor: '' },
  { name: 'python', status: 'running', usedFor: 'Karl, scripting' },
  { name: 'c', status: 'compiling', usedFor: 'cnitro' },
  { name: 'c++', status: 'compiling', usedFor: 'cnitro' },
  { name: 'assembly', status: 'compiling', usedFor: 'cnitro' },
  { name: 'linux', status: 'running', usedFor: 'Fedora, Ubuntu, VMs' },
  { name: 'local-llm', status: 'running', usedFor: 'GGUF models' },
  { name: 'ros', status: 'sleeping', usedFor: 'TurtleBot, catkin' },
  { name: 'zig', status: 'learning', usedFor: 'Hobby language' },
  { name: 'german', status: 'learning', usedFor: 'Beginner, in class' },
  { name: 'uzbek', status: 'running', usedFor: 'Native' },
  { name: 'english', status: 'running', usedFor: '' },
]

export const STATUS_COLORS: Record<SkillStatus, string> = {
  running: '#33d17a',
  compiling: '#ff9f3d',
  learning: '#62a0ea',
  sleeping: '#9a9996',
}

/** "https://github.com/x" -> "github.com/x" */
export const bareUrl = (url: string) => url.replace(/^https?:\/\//, '')
/** "https://github.com/x" -> "@x" */
export const handle = (url: string) => '@' + url.split('/').pop()
