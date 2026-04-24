# Technical Design Document (TDD)
## Mario Valentino Ardhana — Portfolio Website

---

## Changelog

| Version | Date | Changes |
|---|---|---|
| v1.0 | 2026-04-24 | Initial TDD — derived from master.md v1.3 |

---

## 1. Project Overview

| Field | Detail |
|---|---|
| Project Name | mario-portfolio |
| Type | Personal Portfolio Website |
| Purpose | Attract freelance clients — showcase skills, projects, and contact info |
| Owner | Mario Valentino Ardhana |
| Framework | Next.js 16.1.7 (App Router) |
| Language | TypeScript |
| Status | In Development |

---

## 2. System Architecture

### 2.1 Architecture Pattern

This is a **static single-page application (SPA)** built with Next.js App Router. All sections live on one page (`/`). No backend, no database, no authentication required.

```
Browser
  └── Next.js App Router (SSG)
        └── app/
              └── page.tsx          ← single page, all sections
              └── layout.tsx        ← root layout, fonts, theme
              └── globals.css       ← global styles, CSS variables
        └── components/
              └── sections/         ← one component per page section
              └── ui/               ← shadcn/ui + custom shared components
              └── animations/       ← GSAP + ReactBits wrappers
        └── lib/
              └── utils.ts          ← cn(), clsx, tailwind-merge helpers
              └── constants.ts      ← all static content data
        └── public/
              └── assets/
                    └── images/     ← profile photo, project screenshots
                    └── projects/   ← per-project screenshot folders
```

### 2.2 Rendering Strategy

| Page | Strategy | Reason |
|---|---|---|
| `/` (main page) | Static Site Generation (SSG) | No dynamic data — pure static content |
| `/` (contact form) | Client-side fetch to Formspree | No Next.js API route needed |

No `api/` routes are needed. The contact form POSTs directly to Formspree's endpoint from the client.

### 2.3 Data Flow

```
constants.ts (static data)
  └── Section components read data as props
        └── Rendered as static HTML at build time
              └── Animations applied client-side (GSAP, ReactBits)
                    └── Contact form POSTs to Formspree API
```

---

## 3. Folder & File Structure

```
mario-portfolio/
├── app/
│   ├── layout.tsx               ← Root layout — fonts, ThemeProvider, metadata
│   ├── page.tsx                 ← Main page — assembles all sections
│   └── globals.css              ← CSS variables, base styles, font imports
│
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx      ← Section 1
│   │   ├── AboutSection.tsx     ← Section 2
│   │   ├── SkillsSection.tsx    ← Section 3
│   │   ├── ProjectsSection.tsx  ← Section 4
│   │   ├── ExperienceSection.tsx← Section 5
│   │   └── ContactSection.tsx   ← Section 6
│   │
│   ├── ui/
│   │   ├── Navbar.tsx           ← Sticky top navbar
│   │   ├── GlassCard.tsx        ← Reusable dark glass card (GlareHover wrapped)
│   │   ├── PillButton.tsx       ← CTA pill button (outlined + filled variant)
│   │   ├── ArrowLink.tsx        ← "Label ↗" styled link component
│   │   ├── Badge.tsx            ← Tech stack / focus area badge
│   │   └── SectionHeading.tsx   ← ScrollFloat-wrapped uppercase heading
│   │
│   └── animations/
│       ├── GSAPProvider.tsx     ← Client component — registers GSAP plugins
│       ├── ScrollReveal.tsx     ← Reusable GSAP ScrollTrigger wrapper
│       └── CubesBackground.tsx  ← ReactBits Cubes at configurable opacity
│
├── lib/
│   ├── utils.ts                 ← cn() helper (clsx + tailwind-merge)
│   └── constants.ts             ← All page content as typed constants
│
├── public/
│   └── assets/
│       ├── images/
│       │   └── mario-profile.jpg
│       └── projects/
│           ├── attendance/
│           │   └── screenshot-1.png
│           ├── project-2/       ← TBD
│           └── project-3/       ← TBD
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── .prettierrc
```

---

## 4. Tech Stack Specification

### 4.1 Core

| Package | Version | Usage |
|---|---|---|
| `next` | 16.1.7 | App Router, SSG, routing, metadata API |
| `react` | ^19.2.4 | Component model |
| `react-dom` | ^19.2.4 | DOM rendering |
| `typescript` | ^5.9.3 | Type safety — strict mode enabled |

### 4.2 Styling

| Package | Version | Usage |
|---|---|---|
| `tailwindcss` | ^4.2.1 | Utility classes — Tailwind v4 syntax |
| `@tailwindcss/postcss` | ^4.2.1 | PostCSS integration |
| `tw-animate-css` | ^1.4.0 | CSS animation utilities (fade-in, slide-up) |
| `tailwind-merge` | ^3.5.0 | Safe class merging in cn() |

### 4.3 UI Components

| Package | Version | Usage |
|---|---|---|
| `shadcn` | ^4.4.0 | Card, Button, Badge, Input, Textarea |
| `radix-ui` | ^1.4.3 | Headless primitives under shadcn |
| `class-variance-authority` | ^0.7.1 | Component variant system |
| `clsx` | ^2.1.1 | Conditional classNames |
| `lucide-react` | ^1.9.0 | Icons — ArrowUpRight, Github, Linkedin, Mail |

### 4.4 Animation

| Package | Source | Usage |
|---|---|---|
| `gsap` ^3.13.0 | npm | Page load timeline, ScrollTrigger reveals, smooth scroll |
| `gsap/ScrollTrigger` | gsap plugin | Scroll-linked animations per section |
| ReactBits `ScrollFloat` | reactbits.dev | Scroll-triggered text float animation |
| ReactBits `GlareHover` | reactbits.dev | Glare sweep on dark cards on hover |
| ReactBits `Cubes` | reactbits.dev | Floating 3D cube background decoration |
| `tw-animate-css` | npm | Simple CSS utility animations |

### 4.5 Theme & Misc

| Package | Version | Usage |
|---|---|---|
| `next-themes` | ^0.4.6 | Optional dark/light mode — not a priority for v1 |

### 4.6 Dev Tools

| Package | Version | Usage |
|---|---|---|
| `eslint` | ^9.39.4 | Linting |
| `eslint-config-next` | 16.1.7 | Next.js ESLint rules |
| `prettier` | ^3.8.1 | Code formatting |
| `prettier-plugin-tailwindcss` | ^0.7.2 | Auto-sorts Tailwind class order |
| `postcss` | ^8 | CSS processing pipeline |

### 4.7 Deployment

| Layer | Service | Notes |
|---|---|---|
| Hosting | Vercel | Native Next.js support, auto-deploy from GitHub |
| Contact Form | Formspree | POST from client — free tier, no backend |
| Domain | Vercel subdomain | `mario-portfolio.vercel.app` until custom domain |

---

## 5. Design System

### 5.1 Color Tokens (CSS Variables in globals.css)

```css
:root {
  --color-bg:           #E8EDD6;   /* Light sage — page background */
  --color-bg-alt:       #DFE6C8;   /* Slightly deeper sage — alternate sections */
  --color-accent:       #7C3AED;   /* Purple — primary accent */
  --color-accent-light: #A855F7;   /* Purple light — accent on dark cards */
  --color-heading:      #0D0D0D;   /* Near black — main headings on light bg */
  --color-body:         #3D3D3D;   /* Dark gray — body text on light bg */
  --color-card-bg:      #141414;   /* Charcoal — dark card background */
  --color-card-text:    #FFFFFF;   /* White — text on dark cards */
  --color-glass:        rgba(255, 255, 255, 0.4);  /* Glass overlay */
  --color-glass-border: rgba(255, 255, 255, 0.15); /* Glass border */
}
```

### 5.2 Typography Tokens

```css
/* Import in app/layout.tsx via next/font/google */
--font-display: 'Plus Jakarta Sans', sans-serif;  /* Headings */
--font-body:    'DM Sans', sans-serif;             /* Body text */
--font-mono:    'JetBrains Mono', monospace;       /* Code, badges */
```

### 5.3 Hero Heading Style

```css
.hero-heading {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(3rem, 10vw, 8rem);
  text-transform: uppercase;
  line-height: 0.95;
  letter-spacing: -0.02em;
  color: var(--color-heading);
}

.hero-heading .accent {
  color: var(--color-accent);
}
```

### 5.4 Glass Card Pattern

```css
.glass-card {
  background: var(--color-glass);
  border: 1px solid var(--color-glass-border);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 16px;
}
```

### 5.5 Dark Card Pattern (Skills & Projects)

```css
.dark-card {
  background: var(--color-card-bg);
  color: var(--color-card-text);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}
```

### 5.6 Spacing Scale

| Token | Value | Usage |
|---|---|---|
| Section padding | `py-24 md:py-32` | Top/bottom spacing per section |
| Container | `max-w-6xl mx-auto px-6` | Content max-width and horizontal padding |
| Card gap | `gap-6` | Gap between cards in a row |
| Card padding | `p-6 md:p-8` | Internal card padding |

### 5.7 Reusable Components Spec

#### `PillButton`
```tsx
// Variants: "outline" | "filled"
// outline: purple border + purple text, hover → filled
// filled:  purple bg + white text
<PillButton variant="outline" href="mailto:marioardhana37@gmail.com">
  Let's Talk ↗
</PillButton>
```

#### `ArrowLink`
```tsx
// Large text + ↗ icon, right-aligned
// Used for: "GET IN TOUCH ↗", "Send me an email ↗"
<ArrowLink href="mailto:marioardhana37@gmail.com">
  GET IN TOUCH
</ArrowLink>
```

#### `GlassCard`
```tsx
// Wraps ReactBits GlareHover around dark-card styled div
// Used for: SkillCard, ProjectCard, social buttons in Contact
<GlassCard>
  {children}
</GlassCard>
```

#### `SectionHeading`
```tsx
// Wraps ReactBits ScrollFloat
// Always uppercase, Plus Jakarta Sans 800
<SectionHeading>ABOUT ME</SectionHeading>
```

#### `Badge`
```tsx
// Variants: "skill" | "tech" | "focus"
// skill: dark bg, purple text, mono font
// tech:  charcoal bg, white text
// focus: purple bg, white text
<Badge variant="skill">React.js</Badge>
```

---

## 6. Section Specifications

### 6.1 Navbar

**Component:** `components/ui/Navbar.tsx`

| Property | Value |
|---|---|
| Position | `sticky top-0 z-50` |
| Background | `bg-[var(--color-bg)]/80 backdrop-blur-md` |
| Height | `h-16` |
| Layout | Flexbox — logo left, nav center, CTA right |

**Elements:**
- Logo: `Mario` text — Plus Jakarta Sans Bold, links to `#hero`
- Nav links: `Home` `Work` `About` `Contact` — scroll to section anchors
- CTA: `<PillButton variant="outline">Let's Talk ↗</PillButton>` → `mailto:`

**Behavior:**
- GSAP load animation: slides down from `y: -100` on page load
- Hides/shows on scroll: hide on scroll down, show on scroll up (optional — implement post-launch)

---

### 6.2 Hero Section

**Component:** `components/sections/HeroSection.tsx`
**Section ID:** `#hero`

**Layout:**
```
[Navbar]
┌─────────────────────────────────────────────┐
│ [CubesBackground opacity=0.1]               │
│                                             │
│  [Photo]   FULLSTACK           GET IN       │
│            DEVELOPER.  ↗       TOUCH ↗      │
│                                             │
│  "I build web apps and data-driven tools…"  │
│                                             │
│  [Let's Talk ↗]  [scroll indicator]         │
└─────────────────────────────────────────────┘
```

**Animation sequence (GSAP timeline on mount):**
1. `t=0` — Navbar slides in from top
2. `t=0.2` — Photo fades in from left (`x: -30, opacity: 0`)
3. `t=0.3` — Heading line 1 "FULLSTACK" via ScrollFloat
4. `t=0.5` — Heading line 2 "DEVELOPER." via ScrollFloat
5. `t=0.6` — Sub-tagline slides up (`y: 20, opacity: 0`)
6. `t=0.8` — CTA button fades in
7. `t=0.9` — "GET IN TOUCH" ArrowLink fades in from right

**Content constants (from `lib/constants.ts`):**
```ts
export const HERO = {
  heading: ['FULLSTACK', 'DEVELOPER.'],
  accentWord: 'DEVELOPER.',
  tagline: 'I build web apps and data-driven tools for businesses.',
  subTagline: 'Informatics student at Universitas Sebelas Maret.',
  cta: { label: "Let's Talk ↗", href: 'mailto:marioardhana37@gmail.com' },
  secondaryCta: { label: 'GET IN TOUCH', href: 'mailto:marioardhana37@gmail.com' },
}
```

---

### 6.3 About Section

**Component:** `components/sections/AboutSection.tsx`
**Section ID:** `#about`

**Layout:**
```
┌─────────────────────────────────────────────┐
│  ABOUT ME                                   │
│  ─────────────────────────────────────────  │
│  [Photo]   Bio paragraph text               │
│            [Fullstack Web Dev] [Data Sci]   │
│            "Currently open for freelance…"  │
└─────────────────────────────────────────────┘
```

**Animation:**
- Heading: ReactBits `ScrollFloat`
- Bio paragraph: GSAP ScrollTrigger — `opacity: 0 → 1`, `y: 30 → 0`
- Badges: stagger fade-in via `tw-animate-css`

**Content constants:**
```ts
export const ABOUT = {
  heading: 'ABOUT ME',
  bio: `I'm Mario, an Informatics student at Universitas Sebelas Maret
    with a passion for building useful, well-designed web applications.
    I focus on fullstack development and data science — from crafting
    clean user interfaces to designing databases that actually scale.
    I enjoy turning real problems into working digital solutions.`,
  focus: ['Fullstack Web Development', 'Data Science & Analytics'],
  closing: 'Currently open for freelance projects.',
}
```

---

### 6.4 Skills Section

**Component:** `components/sections/SkillsSection.tsx`
**Section ID:** `#skills`

**Layout:**
```
┌─────────────────────────────────────────────┐
│  SKILLS                                     │
│                                             │
│  [Frontend Card] [Backend Card]             │
│  [Database Card] [Tools Card]               │
└─────────────────────────────────────────────┘
```

Each card = `<GlassCard>` (dark card + GlareHover) containing:
- Category title (e.g. "Frontend")
- List of skill badges

**Animation:**
- Heading: ReactBits `ScrollFloat`
- Cards: GSAP ScrollTrigger stagger — `opacity: 0 → 1`, `y: 40 → 0`, stagger `0.15s`
- Hover: ReactBits `GlareHover` on each card

**Content constants:**
```ts
export const SKILLS = {
  heading: 'SKILLS',
  categories: [
    {
      title: 'Frontend',
      skills: ['React.js', 'Next.js', 'Tailwind CSS', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 & CSS3'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'REST API', 'Express.js'],
    },
    {
      title: 'Database',
      skills: ['MySQL', 'PostgreSQL'],
    },
    {
      title: 'Tools',
      skills: ['Git & GitHub', 'VS Code', 'GSAP', 'shadcn/ui'],
    },
  ],
}
```

---

### 6.5 Projects Section

**Component:** `components/sections/ProjectsSection.tsx`
**Section ID:** `#work`

**Layout:**
```
┌─────────────────────────────────────────────┐
│  PROJECTS                                   │
│                                             │
│  [Project Card 1]  [Project Card 2]         │
│  [Project Card 3]                           │
└─────────────────────────────────────────────┘
```

Each project card contains:
- Project name
- Short tagline
- Problem solved (1 sentence)
- Role badge
- Tech stack badges
- Screenshot/thumbnail image
- GitHub link button + Live/Demo link button (if available)
- Status label (e.g. "University Grant Project")

**Animation:**
- Heading: ReactBits `ScrollFloat`
- Cards stagger in: GSAP ScrollTrigger, stagger `0.2s`
- Card hover: ReactBits `GlareHover`

**Content constants:**
```ts
export const PROJECTS = {
  heading: 'PROJECTS',
  items: [
    {
      name: 'Web-Based Attendance System',
      tagline: 'A team-built web app for managing attendance digitally.',
      problemSolved: 'Replaced manual attendance with a real-time digital system.',
      role: 'Fullstack Developer — Attendance Module',
      stack: ['React', 'Node.js', 'MySQL'],
      screenshot: '/assets/projects/attendance/screenshot-1.png',
      github: '',         // TODO: add repo link
      demo: '',           // TODO: add Loom or live link
      status: 'University Grant Project',
    },
    // Project 2 and 3 — TBD
  ],
}
```

---

### 6.6 Experience Section

**Component:** `components/sections/ExperienceSection.tsx`
**Section ID:** `#experience`

**Layout:**
```
┌─────────────────────────────────────────────┐
│  EXPERIENCE                                 │
│                                             │
│  [Timeline item]                            │
│   ● University Grant Project | Year         │
│     Fullstack Developer — Attendance Module │
│     Description...                          │
└─────────────────────────────────────────────┘
```

**Animation:**
- Heading: ReactBits `ScrollFloat`
- Timeline items: GSAP ScrollTrigger fade-in from left

**Content constants:**
```ts
export const EXPERIENCE = {
  heading: 'EXPERIENCE',
  items: [
    {
      title: 'Web-Based Attendance System',
      type: 'University-Funded Grant Project',
      role: 'Fullstack Developer — Attendance Module',
      year: '',  // TODO: fill in year
      description: `Developed the attendance section of a web-based attendance
        management system as part of a university-funded team project.
        Responsible for complete frontend UI, backend API, and database
        layer for the attendance feature.`,
    },
  ],
}
```

---

### 6.7 Contact Section

**Component:** `components/sections/ContactSection.tsx`
**Section ID:** `#contact`

**Layout:**
```
┌─────────────────────────────────────────────┐
│  [CubesBackground opacity=0.08]             │
│                                             │
│  LET'S BUILD SOMETHING TOGETHER             │
│  "Open for freelance projects…"             │
│                                             │
│  [Contact Form]   [Social Links]            │
│                   [Email ↗]                 │
│                   [GitHub ↗]                │
│                   [LinkedIn ↗]              │
└─────────────────────────────────────────────┘
```

**Contact Form:**
- Fields: `name` (text), `email` (email), `message` (textarea)
- Submit: POST to Formspree endpoint
- Success state: "Message sent! I'll get back to you soon."
- Error state: "Something went wrong. Please email me directly."
- shadcn components: `Input`, `Textarea`, `Button`

**Formspree integration:**
```ts
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message }),
  })
  // handle res.ok
}
```

**Content constants:**
```ts
export const CONTACT = {
  heading: 'LET\'S BUILD SOMETHING TOGETHER',
  subtext: 'Open for freelance projects, collaborations, or just a chat.',
  email: 'marioardhana37@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Marnyot', icon: 'Github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mariovalentino010', icon: 'Linkedin' },
    { label: 'Email', href: 'mailto:marioardhana37@gmail.com', icon: 'Mail' },
  ],
}
```

---

## 7. Animation Implementation Guide

### 7.1 GSAP Setup

```tsx
// components/animations/GSAPProvider.tsx
'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
  }, [])
  return <>{children}</>
}
```

Mount `<GSAPProvider>` in `app/layout.tsx` wrapping `{children}`.

### 7.2 ScrollReveal Wrapper

```tsx
// components/animations/ScrollReveal.tsx
'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

interface Props {
  children: React.ReactNode
  y?: number
  delay?: number
}

export function ScrollReveal({ children, y = 30, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        delay,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      }
    )
  }, [y, delay])
  return <div ref={ref}>{children}</div>
}
```

### 7.3 Hero Page Load Timeline

```tsx
// Inside HeroSection.tsx — runs on mount
useEffect(() => {
  const tl = gsap.timeline()
  tl.fromTo('.hero-photo',   { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 }, 0.2)
    .fromTo('.hero-tagline', { y: 20, opacity: 0 },  { y: 0, opacity: 1, duration: 0.6 }, 0.6)
    .fromTo('.hero-cta',     { opacity: 0 },         { opacity: 1, duration: 0.5 },       0.8)
    .fromTo('.hero-secondary-cta', { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.5 }, 0.9)
}, [])
```

### 7.4 ReactBits Usage Pattern

```tsx
// ScrollFloat — wrap SectionHeading
import { ScrollFloat } from '@/reactbits/text-animations/ScrollFloat'
<ScrollFloat>ABOUT ME</ScrollFloat>

// GlareHover — wrap GlassCard
import { GlareHover } from '@/reactbits/animations/GlareHover'
<GlareHover><div className="dark-card p-6">{content}</div></GlareHover>

// Cubes — positioned absolute in section
import { Cubes } from '@/reactbits/animations/Cubes'
<div className="relative">
  <div className="absolute inset-0 opacity-10 pointer-events-none">
    <Cubes />
  </div>
  {/* section content */}
</div>
```

---

## 8. Content Data Architecture

All static content lives in `lib/constants.ts` as typed exports. Components import and render from constants — no hardcoded strings inside components.

```ts
// lib/constants.ts

export const SITE_META = {
  name: 'Mario Valentino Ardhana',
  title: 'Mario Ardhana — Fullstack Developer',
  description: 'I build web apps and data-driven tools for businesses.',
  url: 'https://mario-portfolio.vercel.app',
  email: 'marioardhana37@gmail.com',
  github: 'https://github.com/Marnyot',
  linkedin: 'https://www.linkedin.com/in/mariovalentino010',
}

export const NAV_LINKS = [
  { label: 'Home',       href: '#hero' },
  { label: 'Work',       href: '#work' },
  { label: 'About',      href: '#about' },
  { label: 'Contact',    href: '#contact' },
]

// HERO, ABOUT, SKILLS, PROJECTS, EXPERIENCE, CONTACT
// — see each section spec above for full shape
```

---

## 9. SEO & Metadata

Configured in `app/layout.tsx` using Next.js Metadata API:

```ts
export const metadata: Metadata = {
  title: 'Mario Valentino Ardhana — Fullstack Developer',
  description: 'I build web apps and data-driven tools for businesses. Informatics student at Universitas Sebelas Maret.',
  keywords: ['fullstack developer', 'web developer', 'freelance', 'Next.js', 'React', 'Indonesia'],
  authors: [{ name: 'Mario Valentino Ardhana' }],
  openGraph: {
    title: 'Mario Valentino Ardhana — Fullstack Developer',
    description: 'I build web apps and data-driven tools for businesses.',
    url: 'https://mario-portfolio.vercel.app',
    type: 'website',
  },
}
```

---

## 10. Performance Considerations

| Concern | Solution |
|---|---|
| Font loading | `next/font/google` — self-hosted, no layout shift |
| Image optimization | `next/image` for all photos and project screenshots |
| GSAP bundle size | Import only used plugins — `gsap` + `gsap/ScrollTrigger` |
| Cubes animation | Wrap in `dynamic(() => import(...), { ssr: false })` — heavy canvas, client only |
| ReactBits components | Wrap in `'use client'` — all animation components are client-side |
| CSS variables | Defined in `:root` — no runtime JS needed for theming |

---

## 11. Deployment Checklist

### Pre-deploy
- [ ] All `TODO` content in `constants.ts` filled in (GitHub links, year, photos)
- [ ] Project screenshots placed in `/public/assets/projects/`
- [ ] Formspree form ID added to ContactSection
- [ ] `next build` runs without errors
- [ ] `tsc --noEmit` passes — no TypeScript errors
- [ ] `eslint` passes — no lint errors
- [ ] Test on mobile (375px) and desktop (1440px)
- [ ] Check Lighthouse score — aim for Performance > 85

### Deploy steps
1. Push to GitHub repo (`Marnyot/mario-portfolio`)
2. Connect repo to Vercel
3. Set build command: `npm run build`
4. Set output directory: `.next`
5. Deploy → get Vercel URL
6. Test live URL on multiple devices

### Post-deploy
- [ ] Add Vercel URL to GitHub repo description
- [ ] Add Vercel URL to LinkedIn profile
- [ ] Share on GitHub profile README

---

## 12. Known Limitations & Future Improvements

| Item | Note |
|---|---|
| Project 2 & 3 | Not built yet — placeholder cards until completed |
| Attendance project GitHub link | Repo link pending |
| Loom demo | Not recorded yet |
| Profile photo | Not yet prepared |
| Express.js | Not yet learned — listed as "learn soon" in skills |
| Dark mode | `next-themes` installed but not a priority for v1 launch |
| Blog | Not planned for v1 — consider for v2 if needed for SEO |
| Custom domain | After first freelance client |

---

*This TDD is derived from master.md v1.3. Update both documents together when significant changes occur.*
