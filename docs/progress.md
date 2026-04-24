# Project Progress
## Mario Valentino Ardhana — Portfolio Website

> This file tracks all tasks derived from master.md and TDD.md.
> Update status manually or via OpenCode after every /opsx:archive.
> Last updated: 2026-04-24

---

## Summary

| Total Features | Done | In Progress | Blocked | Queue |
|---|---|---|---|---|
| 28 | 27 | 1 | 0 | 0 |

---

## Feature Progress

---

### 1.0 Project Setup

#### 1.1 Initialize Next.js project with full dependency stack
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Next.js 16.1.7, React 19, TypeScript, Tailwind v4, shadcn, GSAP, lucide-react, next-themes all installed via package.json
- **Blockers:** —
- **Next step:** —

#### 1.2 Confirm Dribbble design reference and extract color palette
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** PDF reviewed — light sage bg (#E8EDD6), purple accent (#7C3AED), dark cards (#141414). Documented in master.md v1.2
- **Blockers:** —
- **Next step:** —

#### 1.3 Install ReactBits dependencies (ScrollFloat, GlareHover, Cubes)
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** All three ReactBits components installed. Verify exact import paths from reactbits.dev docs before using.
- **Blockers:** —
- **Next step:** —

#### 1.4 Fix typo in package.json project name
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Package name changed from `"Fortofolio"` to `"mario-portfolio"` in package.json
- **Blockers:** —
- **Next step:** —

#### 1.5 Configure CSS variables in globals.css
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Added `:root` block with 10 color tokens, hero-heading CSS class, dark-card and glass-card pattern classes
- **Blockers:** —
- **Next step:** —

#### 1.6 Set up Google Fonts via next/font/google
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Plus Jakarta Sans (800), DM Sans (400/500), JetBrains Mono (400) loaded via next/font/google. CSS variables --font-display, --font-body, --font-mono assigned on <html>
- **Blockers:** —
- **Next step:** —

#### 1.7 Set up lib/constants.ts with all static content
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** All constants created: SITE_META, NAV_LINKS, HERO, ABOUT, SKILLS, PROJECTS, EXPERIENCE, CONTACT. Unknown values left as empty strings per spec.
- **Blockers:** —
- **Next step:** —

#### 1.8 Set up lib/utils.ts with cn() helper
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** cn() utility already existed from shadcn init — verified working with clsx + tailwind-merge
- **Blockers:** —
- **Next step:** —

#### 1.9 Configure next/image and public/assets folder structure
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created `public/assets/images/.gitkeep` and `public/assets/projects/attendance/.gitkeep` for Git tracking
- **Blockers:** —
- **Next step:** —

#### 1.10 Configure SEO metadata in app/layout.tsx
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Added export const metadata with title, description, keywords, authors, openGraph to layout.tsx via Next.js Metadata API
- **Blockers:** —
- **Next step:** —

---

### 2.0 Animation Infrastructure

#### 2.1 Create GSAPProvider component and register plugins
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created GSAPProvider.tsx — client component that registers ScrollTrigger on mount. Mounted in layout.tsx wrapping {children}.
- **Blockers:** —
- **Next step:** —

#### 2.2 Create reusable ScrollReveal wrapper component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created ScrollReveal.tsx — GSAP ScrollTrigger fade+slide with configurable y, delay, duration, start. Uses gsap.context() for cleanup.
- **Blockers:** —
- **Next step:** —

#### 2.3 Create CubesBackground component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created CubesBackground.tsx — dynamic import of ReactBits Cubes (ssr: false), absolute positioned, pointer-events-none, configurable opacity prop (default 0.1)
- **Blockers:** —
- **Next step:** —

---

### 3.0 UI Components

#### 3.1 Create Navbar component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Sticky top navbar with logo, NAV_LINKS, PillButton CTA. GSAP slide-in animation on mount. Semi-transparent bg with backdrop blur.
- **Blockers:** —
- **Next step:** —

#### 3.2 Create PillButton component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** CVA-based outline/filled variants, renders as <a> with href or <button> without. Uses --color-accent token.
- **Blockers:** —
- **Next step:** —

#### 3.3 Create ArrowLink component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Large uppercase text + ArrowUpRight icon from lucide-react. Display font, heading color, hover to accent color.
- **Blockers:** —
- **Next step:** —

#### 3.4 Create GlassCard component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Client component wrapping ReactBits GlareHover around dark-card div. Accepts children and className.
- **Blockers:** —
- **Next step:** —

#### 3.5 Create SectionHeading component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Client component wrapping ReactBits ScrollFloat with uppercase styling, display font, font-weight 800.
- **Blockers:** —
- **Next step:** —

#### 3.6 Create Badge component
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** CVA-based badge with skill (dark bg, purple text, mono font), tech (charcoal bg, white text), focus (purple bg, white text, bolder) variants.
- **Blockers:** —
- **Next step:** —

---

### 4.0 Page Sections

#### 4.1 Build HeroSection
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created `components/sections/HeroSection.tsx` — client component with CubesBackground, GSAP entrance timeline for tagline/CTA/secondaryCTA, 2-line heading with accent word, PillButton and ArrowLink CTAs.
- **Blockers:** —
- **Next step:** —

#### 4.2 Build AboutSection
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created `components/sections/AboutSection.tsx` — SectionHeading, bio inside ScrollReveal, focus badges, closing statement.
- **Blockers:** —
- **Next step:** —

#### 4.3 Build SkillsSection
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created `components/sections/SkillsSection.tsx` — 2-col grid of GlassCards, category titles, skill badges, ScrollReveal stagger (0.15s).
- **Blockers:** —
- **Next step:** —

#### 4.4 Build ProjectsSection
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created `components/sections/ProjectsSection.tsx` — GlassCards with project name, tagline, role Badge, stack badges, status label, ScrollReveal stagger (0.2s).
- **Blockers:** —
- **Next step:** —

#### 4.5 Build ExperienceSection
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created `components/sections/ExperienceSection.tsx` — Timeline layout with accent dot, date/role lines, description, ScrollReveal with y:30 stagger.
- **Blockers:** —
- **Next step:** —

#### 4.6 Build ContactSection
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Created `components/sections/ContactSection.tsx` — Formspree form with name/email/message, form state (idle/submitting/success/error), social links with inline SVG icons (Github, Linkedin, Mail), CubesBackground opacity 0.08.
- **Blockers:** Formspree form ID placeholder needs replacement (6.1)
- **Next step:** Replace YOUR_FORM_ID with real Formspree ID

#### 4.7 Assemble all sections in app/page.tsx
- **Status:** ✅ Done
- **Started:** 2026-04-24
- **Completed:** 2026-04-24
- **Notes:** Imported Navbar + all 6 section components. Rendered in order: Hero, About, Skills, Projects, Experience, Contact. Build and typecheck pass.
- **Blockers:** —
- **Next step:** —

---

### 5.0 Content & Assets

#### 5.1 Prepare and add profile photo
- **Status:** 🔄 In Progress
- **Started:** 2026-04-25
- **Completed:** —
- **Notes:** Code changes done: added `image` field to HERO constant, updated HeroSection with next/image + photo animation + fallback placeholder, updated AboutSection with photo beside bio. Photo file not yet provided.
- **Blockers:** Photo not yet taken/selected (manual action needed)
- **Next step:** Take or select photo, crop to square, compress, save to `public/assets/images/mario-profile.jpg`

#### 5.2 Take screenshots of attendance system (localhost)
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** Run attendance project locally. Take clean UI screenshots. Save to `/public/assets/projects/attendance/`. Aim for 2–3 screenshots showing different views.
- **Blockers:** Attendance project must run locally
- **Next step:** Run the project, take screenshots

#### 5.3 Record Loom demo of attendance system
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** 1–2 minute walkthrough of the attendance feature. Sign up at loom.com (free). Add Loom link to PROJECTS constants.
- **Blockers:** Screenshots should be done first (5.2)
- **Next step:** Record and publish Loom, copy link to constants.ts

#### 5.4 Add attendance system GitHub repo link
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** Add repo URL to PROJECTS constant in constants.ts. If repo is private, make it public or write a good README first.
- **Blockers:** —
- **Next step:** Get repo URL, add to constants.ts

#### 5.5 Build freelance-targeted Project 2
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** Options: landing page for fictional business / task manager with auth / data dashboard. Use Next.js + Tailwind + PostgreSQL. This is the highest priority pre-launch task.
- **Blockers:** —
- **Next step:** Decide on project type, start building

#### 5.6 Add Project 3 (best campus assignment)
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** Label as "Academic Project". Pick best existing campus work. Add screenshots and GitHub link.
- **Blockers:** Project 2 takes priority
- **Next step:** Review existing campus projects, pick the strongest one

---

### 6.0 Pre-Launch

#### 6.1 Register on Formspree and get form ID
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** Go to formspree.io, create account, create a new form, copy the form ID (format: `https://formspree.io/f/XXXXXXX`). Add ID to ContactSection.
- **Blockers:** —
- **Next step:** Register at formspree.io

#### 6.2 Push portfolio repo to GitHub
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** Create repo at github.com/Marnyot — name: `mario-portfolio`. Push from local. Write a basic README.
- **Blockers:** —
- **Next step:** `git init`, create GitHub repo, push

#### 6.3 Deploy to Vercel
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** Connect GitHub repo to Vercel. Build command: `npm run build`. Auto-deploy on push to main. See TDD Section 11.
- **Blockers:** GitHub repo must be set up (6.2)
- **Next step:** Go to vercel.com, import GitHub repo

#### 6.4 Run pre-deploy checks
- **Status:** ⏳ Queue
- **Started:** —
- **Completed:** —
- **Notes:** `npm run build` ✓, `npm run typecheck` ✓, `npm run lint` ✓. Test on mobile (375px) and desktop (1440px). Lighthouse Performance > 85.
- **Blockers:** All sections must be complete
- **Next step:** Run checks before deploying

---

## Status Legend

| Symbol | Meaning |
|---|---|
| ⏳ Queue | Not started yet |
| 🔄 In Progress | Currently being worked on |
| ✅ Done | Completed |
| 🚫 Blocked | Has a blocker — cannot proceed |
| ⏭️ Skipped | Skipped — will be done later |

---

## Blockers Log

> All blockers are recorded here, even after resolved.

| Date | Feature | Blocker | Resolution |
|---|---|---|---|
| — | — | — | — |

---

## Archive Log

> Completed features are logged here.

| Date | Feature | Notes |
|---|---|---|
| 2026-04-24 | 1.1 Initialize Next.js project | Full stack initialized — package.json confirmed |
| 2026-04-24 | 1.2 Confirm Dribbble design reference | PDF reviewed, colors extracted, documented in master.md v1.2 |
| 2026-04-24 | 1.3 Install ReactBits dependencies | ScrollFloat, GlareHover, Cubes installed |
| 2026-04-24 | 1.4 Fix package.json project name | Changed `"Fortofolio"` → `"mario-portfolio"` |
| 2026-04-24 | 1.5 Configure CSS variables | Added :root block with 10 color tokens + hero-heading, dark-card, glass-card classes |
| 2026-04-24 | 1.6 Set up Google Fonts | Plus Jakarta Sans (800), DM Sans (400/500), JetBrains Mono (400) via next/font/google |
| 2026-04-24 | 1.7 Set up constants.ts | SITE_META, NAV_LINKS, HERO, ABOUT, SKILLS, PROJECTS, EXPERIENCE, CONTACT |
| 2026-04-24 | 1.8 Set up utils.ts cn() helper | Verified existing from shadcn init — clsx + tailwind-merge |
| 2026-04-24 | 1.9 Configure public/assets folders | Created images/ and projects/attendance/ with .gitkeep files |
| 2026-04-24 | 1.10 Configure SEO metadata | Added Metadata export with title, description, keywords, authors, openGraph |
| 2026-04-24 | 2.1 Create GSAPProvider | Client component registers ScrollTrigger, mounted in layout.tsx |
| 2026-04-24 | 2.2 Create ScrollReveal | GSAP ScrollTrigger wrapper with configurable y/delay/duration/start, gsap.context cleanup |
| 2026-04-24 | 2.3 Create CubesBackground | Dynamic import ReactBits Cubes (ssr: false), absolute positioned, pointer-events-none, configurable opacity |
| 2026-04-24 | 3.1 Create Navbar | Sticky nav with logo, links, PillButton CTA, GSAP slide-in animation |
| 2026-04-24 | 3.2 Create PillButton | CVA outline/filled variants, href prop for link rendering |
| 2026-04-24 | 3.3 Create ArrowLink | Large text + ArrowUpRight icon, display font, hover to accent |
| 2026-04-24 | 3.4 Create GlassCard | GlareHover wrapper around dark-card div with className prop |
| 2026-04-24 | 3.5 Create SectionHeading | ScrollFloat wrapper with uppercase styling, display font |
| 2026-04-24 | 3.6 Create Badge | CVA skill/tech/focus variants with design token colors |
| 2026-04-24 | 4.1 Create HeroSection | CubesBackground, GSAP entrance timeline, PillButton + ArrowLink CTAs |
| 2026-04-24 | 4.2 Create AboutSection | SectionHeading, ScrollReveal bio, focus badges |
| 2026-04-24 | 4.3 Create SkillsSection | 2-col GlassCard grid, category titles, skill badges, stagger |
| 2026-04-24 | 4.4 Create ProjectsSection | GlassCard with role/stack badges, status label, stagger |
| 2026-04-24 | 4.5 Create ExperienceSection | Timeline layout with accent dot, ScrollReveal |
| 2026-04-24 | 4.6 Create ContactSection | Formspree form, state management, inline SVG social icons |
| 2026-04-24 | 4.7 Assemble page.tsx | Navbar + all 6 sections in order, build & typecheck pass |
