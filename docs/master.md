# Portfolio Master Document
## Mario Valentino Ardhana — Portfolio Website Planning

---

## Changelog

| Version | Date | Changes |
|---|---|---|
| v1.0 | 2026-04-24 | Initial document — full portfolio plan, structure, skills, projects, roadmap |
| v1.1 | 2026-04-24 | Added Dribbble background reference, placeholder color palette, added 3 ReactBits animations with usage mapping |
| v1.2 | 2026-04-24 | Corrected color palette after reviewing actual Dribbble PDF — light sage + bold purple + dark cards. Marked TODO 1 and 2 as done |
| v1.3 | 2026-04-24 | Updated portfolio tech stack from actual package.json — framework is Next.js 16 (not CRA React), animation is GSAP + tw-animate-css (not ReactBits standalone), UI is shadcn/ui + Radix UI, added full dependency reference |
| v1.4 | 2026-04-24 | Removed Pre-Launch Roadmap and Open TODOs sections — task tracking moved to progress.md |

---

## 1. Personal Information

| Field | Detail |
|---|---|
| Full Name | Mario Valentino Ardhana |
| Study Program | Informatics |
| University | Universitas Sebelas Maret (UNS) |
| Focus | Fullstack Developer & Data Science |
| Email | marioardhana37@gmail.com |
| GitHub | https://github.com/Marnyot |
| LinkedIn | https://www.linkedin.com/in/mariovalentino010 |

---

## 2. Goals & Target Audience

- **Primary Goal:** Attract freelance clients
- **Target Audience:** Small to medium businesses needing web apps, landing pages, or data-driven tools
- **Portfolio Tone:** Professional but approachable — not academic, not overly formal
- **Language:** English (primary for portfolio content)

---

## 3. Design & Visual Direction

### Background Reference
- **Source:** Dribbble — "Portfolio Website Design in Figma" by Md Anik
- **Link:** https://dribbble.com/shots/25535332-Portfolio-Website-Design-in-Figma
- **Status:** ✅ Confirmed — PDF reviewed, colors extracted

### ⚠️ Design Note (from v1.2)
> The design is **not** dark navy glassmorphism. After reviewing the actual PDF:
> - **Light sage/olive green background** — not dark
> - **Bold black editorial typography** — large uppercase headings
> - **Dark charcoal cards** with white text — high contrast against light bg
> - **Purple/violet as the sole accent** — used sparingly for highlights and CTAs
> - **Glassmorphism is subtle** — only on floating overlays, not the dominant theme
>
> Option: You may shift the base to a slightly darker tone if preferred,
> but keep the system: **bold type + purple accent + dark cards**.

### Finalized Color Palette (extracted from Dribbble PDF)

| Role | Color | Hex |
|---|---|---|
| Page Background | Light sage / warm off-white green | `#E8EDD6` or `#DFE6C8` |
| Primary Accent | Bold purple / violet | `#6B21A8` or `#7C3AED` |
| Heading Text | Near black | `#0D0D0D` |
| Body Text | Dark gray | `#3D3D3D` |
| Dark Cards (bg) | Charcoal / near black | `#141414` or `#1A1A1A` |
| Dark Card Text | White | `#FFFFFF` |
| Dark Card Accent | Purple highlight on dark bg | `#A855F7` |
| CTA Button | Outlined pill — purple border + text | `border: #7C3AED`, `color: #7C3AED` |
| CTA Button Hover | Filled purple | `background: #7C3AED`, `color: #FFFFFF` |
| Subtle Glass (optional) | White low opacity | `rgba(255,255,255,0.4)` + `blur(8px)` |

### Typography

| Role | Font | Source |
|---|---|---|
| Display / Heading | Plus Jakarta Sans (Bold/ExtraBold) | Google Fonts |
| Body | DM Sans | Google Fonts |
| Code / Tech labels | JetBrains Mono | Google Fonts |

> Hero heading style: `font-weight: 800`, large clamp-based `font-size`,
> `text-transform: uppercase`, left-aligned.

### Layout Notes (from Dribbble reference)
- Navbar: Logo left | nav links center | CTA pill button right
- Hero: Large 2-line bold heading left, photo left, `GET IN TOUCH ↗` right
- Cards: Dark background cards for skills/projects — arranged in a row
- Spacing: Generous whitespace — the sage background breathes between sections
- Arrow icons in circles: Decorative CTAs throughout (↗ style)

---

## 4. Animation Plan

> **Update v1.3:** ReactBits is still used for ScrollFloat, GlareHover, and Cubes
> (installed separately). **GSAP** (bundled in package.json) handles more complex
> timeline animations, scroll triggers, and page transitions.
> **tw-animate-css** handles simple CSS-based utility animations via Tailwind classes.

### Tool Roles

| Tool | Role | Use For |
|---|---|---|
| **ReactBits** | Pre-built animated React components | ScrollFloat, GlareHover, Cubes |
| **GSAP 3.13** | Professional-grade JS animation engine | Page transitions, scroll-triggered reveals, complex timelines |
| **tw-animate-css** | CSS animation utility classes | Simple fade-in, slide-up, bounce on mount |

---

### Animation 1 — ScrollFloat (ReactBits)
- **URL:** https://reactbits.dev/text-animations/scroll-float
- **Status:** ✅ Installed
- **Where:** Hero heading, all section headings
- **GSAP note:** If more control is needed over the scroll trigger timing, replace or supplement with `gsap.ScrollTrigger`

### Animation 2 — GlareHover (ReactBits)
- **URL:** https://reactbits.dev/animations/glare-hover
- **Status:** ✅ Installed
- **Where:** Dark skill cards, project cards, contact social buttons

### Animation 3 — Cubes (ReactBits)
- **URL:** https://reactbits.dev/animations/cubes
- **Status:** ✅ Installed
- **Where:** Hero background (low opacity), Contact section background (optional)
- **Opacity:** Keep at `0.08–0.15` — must not compete with heading text

### GSAP Usage Plan
- **Page load intro:** GSAP timeline — navbar slides down, hero heading staggers in
- **Scroll reveals:** `gsap.ScrollTrigger` — sections animate in as user scrolls
- **Smooth scroll:** GSAP smooth scrolling for the whole page
- **Install note:** GSAP is already in `dependencies` — import via `import gsap from 'gsap'` and `import ScrollTrigger from 'gsap/ScrollTrigger'`

### Animation Usage Map

| Section | Tool | Animation | Intensity |
|---|---|---|---|
| Page load | GSAP | Navbar + hero stagger intro | Full |
| Hero | ReactBits Cubes | Background layer | Low `0.1` |
| Hero | ReactBits ScrollFloat | Main heading + tagline | Full |
| Hero | GSAP | Photo fade-in + CTA button entrance | Medium |
| About | ReactBits ScrollFloat | Section heading | Full |
| About | GSAP ScrollTrigger | Bio paragraph reveal | Medium |
| Skills | ReactBits ScrollFloat | Section heading | Full |
| Skills | ReactBits GlareHover | Dark skill cards | Medium |
| Projects | ReactBits ScrollFloat | Section heading | Full |
| Projects | ReactBits GlareHover | Dark project cards | Medium |
| Projects | GSAP ScrollTrigger | Cards stagger in on scroll | Medium |
| Contact | ReactBits ScrollFloat | Section heading | Full |
| Contact | ReactBits GlareHover | Social link buttons | Medium |
| Contact | ReactBits Cubes | Background (optional) | Low `0.08` |

---

## 5. Page Structure & Section Content

### Section 1 — Hero / Landing
**Goal:** Bold first impression, immediately tell clients what you do.

**Layout (based on Dribbble reference):**
- Navbar: `Mario` logo left | `Home Work About Contact` center | `Let's Talk ↗` pill right
- Left: Photo of Mario
- Center-left: 2-line bold uppercase heading + sub-tagline
- Right: `GET IN TOUCH ↗` large text

**Content:**
- Heading line 1: `FULLSTACK`
- Heading line 2: `DEVELOPER.` ← "DEVELOPER" in purple accent
- Sub-tagline: *"I build web apps and data-driven tools for businesses — Informatics student at Universitas Sebelas Maret."*
- CTA: `Let's Talk ↗` → `mailto:marioardhana37@gmail.com`
- Secondary CTA: `GET IN TOUCH ↗` right-aligned
- Animation: **ScrollFloat** heading, **Cubes** bg, **GSAP** load intro

---

### Section 2 — About Me
**Goal:** Build trust, show personality, make clear what you offer.

**Draft bio:**
> "I'm Mario, an Informatics student at Universitas Sebelas Maret with a passion for building useful, well-designed web applications. I focus on fullstack development and data science — from crafting clean user interfaces to designing databases that actually scale. I enjoy turning real problems into working digital solutions."

**Content:**
- Heading: `ABOUT ME` → ScrollFloat
- Bio paragraph → GSAP ScrollTrigger reveal
- Focus badges: `Fullstack Web Development` / `Data Science & Analytics`
- Closing: *"Currently open for freelance projects."*

---

### Section 3 — Skills
**Goal:** Honest, categorized tech stack. No proficiency bars.

**Layout:** Dark charcoal cards (shadcn `Card` component), each with **GlareHover**.

#### Frontend
- React.js
- Next.js *(you are building this portfolio with it — add it)*
- Tailwind CSS
- TypeScript *(in your devDependencies — add it)*
- JavaScript (ES6+)
- HTML5 & CSS3

#### Backend
- Node.js
- REST API (basic)
- Express.js *(learn soon — essential for freelance)*

#### Database
- MySQL
- PostgreSQL

#### Tools & Others
- Git & GitHub
- VS Code
- GSAP
- shadcn/ui
- Figma *(add if used)*
- Postman *(add if used)*

> **No proficiency bars.** A categorized list is more honest and professional.

> **v1.3 Note:** Next.js and TypeScript should now be listed in your skills —
> you are actively using both in this portfolio project.

---

### Section 4 — Projects
**Goal:** Prove you can ship real products.

**Layout:** Dark shadcn `Card` components with **GlareHover** — project name, short description, tech stack badges, GitHub + demo links.

**Template:**
```
Project Name     : [Name]
Tagline          : [1-sentence description]
Problem Solved   : [What real problem does this address?]
Role             : [Your specific role]
Tech Stack       : [Technologies used]
Screenshot/Demo  : [Loom link / local screenshot]
Links            : [GitHub] | [Live demo if available]
Status           : [Completed / In Progress / Academic Project]
```

---

#### Project 1 — Web-Based Attendance System
| Field | Detail |
|---|---|
| Project Name | Web-Based Attendance System |
| Tagline | A team-built web application for managing attendance digitally |
| Problem Solved | Replaced manual attendance tracking with a real-time digital system |
| Role | **Fullstack Developer** — owned the complete **Attendance Module** (frontend UI, backend API, database) |
| Tech Stack | React, Node.js, MySQL / PostgreSQL *(update with actual stack)* |
| Screenshot | *[TODO: screenshots from localhost → /assets/projects/attendance/]* |
| Demo | *[TODO: Loom video 1–2 min walkthrough]* |
| GitHub | *[TODO: add repo link]* |
| Status | Completed — University Grant Project |

> **Framing:** *"In a team project, I owned the complete attendance module — from UI design to API development and database schema."*

---

#### Project 2 — [TODO: Build a freelance-targeted project]
**Recommended options (1–2 weeks):**
- Landing page for a fictional business (cafe, agency, product)
- Task manager with auth (Next.js + PostgreSQL)
- Data dashboard with charts

| Field | Detail |
|---|---|
| Project Name | *[TBD]* |
| Tech Stack | Next.js, Tailwind CSS, TypeScript, PostgreSQL |
| Status | **NOT STARTED — Priority before launch** |

---

#### Project 3 — [TODO: Best campus assignment]
Label as **"Academic Project"**.

| Field | Detail |
|---|---|
| Project Name | *[TBD]* |
| Status | *[TBD]* |

---

### Section 5 — Experience & Activity

#### University Grant Project — Web-Based Attendance System
| Field | Detail |
|---|---|
| Type | Team Project (University-Funded Grant) |
| Role | Fullstack Developer — Attendance Module |
| Description | Developed the attendance section of a web-based attendance management system. Responsible for complete frontend UI, backend API, and database layer for the attendance feature. |
| Year | *[Fill in year]* |

---

### Section 6 — Contact
**Content:**
- Heading: `LET'S BUILD SOMETHING TOGETHER` → ScrollFloat
- Sub-text: *"Open for freelance projects, collaborations, or just a chat."*
- Email: `mailto:marioardhana37@gmail.com` → `Send me an email ↗`
- GitHub: https://github.com/Marnyot
- LinkedIn: https://www.linkedin.com/in/mariovalentino010
- Form: **Formspree** (free, no backend — works perfectly with Next.js static export)
- Optional bg: **Cubes** at low opacity

---

## 6. Portfolio Website Tech Stack

### Full Dependency Reference (from package.json)

#### Core Framework
| Package | Version | Role |
|---|---|---|
| `next` | 16.1.7 | Framework — App Router, SSR, file-based routing |
| `react` | ^19.2.4 | UI library |
| `react-dom` | ^19.2.4 | React DOM renderer |
| `typescript` | ^5.9.3 | Type safety across the project |

#### Styling
| Package | Version | Role |
|---|---|---|
| `tailwindcss` | ^4.2.1 | Utility-first CSS |
| `@tailwindcss/postcss` | ^4.2.1 | PostCSS integration for Tailwind v4 |
| `tw-animate-css` | ^1.4.0 | Tailwind animation utility classes |
| `tailwind-merge` | ^3.5.0 | Merge conflicting Tailwind classes safely |

#### UI Components
| Package | Version | Role |
|---|---|---|
| `shadcn` | ^4.4.0 | Component library CLI (Card, Button, Badge, etc.) |
| `radix-ui` | ^1.4.3 | Headless UI primitives (used under shadcn) |
| `class-variance-authority` | ^0.7.1 | Variant-based component styling |
| `clsx` | ^2.1.1 | Conditional className utility |
| `lucide-react` | ^1.9.0 | Icon library |

#### Animation
| Package | Version | Role |
|---|---|---|
| `gsap` | ^3.13.0 | Professional animation engine — timelines, ScrollTrigger |
| `tw-animate-css` | ^1.4.0 | CSS utility animations |
| ReactBits | (installed separately) | ScrollFloat, GlareHover, Cubes components |

#### Theme
| Package | Version | Role |
|---|---|---|
| `next-themes` | ^0.4.6 | Dark/light mode toggle — optional for this portfolio |

#### Dev Tools
| Package | Version | Role |
|---|---|---|
| `eslint` | ^9.39.4 | Linting |
| `prettier` | ^3.8.1 | Code formatting |
| `prettier-plugin-tailwindcss` | ^0.7.2 | Auto-sort Tailwind classes |
| `postcss` | ^8 | CSS processing |

### Deployment Stack
| Layer | Technology | Status |
|---|---|---|
| Hosting | Vercel (native Next.js support) | 🔲 Pending |
| Contact Form | Formspree | 🔲 Pending |
| Domain | Vercel subdomain for now | 🔲 Pending |

---

## 7. Copywriting Guidelines

### Avoid:
- "I am a student seeking opportunities..."
- "I am still learning but..."
- "React — 85% proficiency"

### Use instead:
- "I build [X] for [Y]"
- "In this project, I owned [module/feature]"
- "Currently available for freelance projects"

**Core rule:** Write from the client's perspective — what they get, not what you need.

---

---

*This is a living document. Update the changelog every time a meaningful change is made. Task tracking is in progress.md.*
