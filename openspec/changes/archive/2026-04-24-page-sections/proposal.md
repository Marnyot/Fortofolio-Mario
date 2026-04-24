## Why

Project setup (1.0), animation infrastructure (2.0), and UI components (3.0) are all complete. The portfolio now has design tokens, fonts, static content data, GSAP animation wrappers, and 6 reusable UI components (Navbar, PillButton, ArrowLink, GlassCard, SectionHeading, Badge). However, the actual page sections — where all these pieces come together to form the visible portfolio — don't exist yet. Without the 6 section components and the assembled page, the portfolio is a blank page. Every section in progress.md 4.0 is blocked on this change.

## What Changes

- Create `HeroSection` — 2-line uppercase heading with ScrollFloat, CubesBackground, GSAP entrance timeline, photo placeholder, CTA buttons
- Create `AboutSection` — SectionHeading, bio paragraph with ScrollReveal, focus badges, closing statement
- Create `SkillsSection` — 4 GlassCards with skill badges, GSAP stagger animation on scroll
- Create `ProjectsSection` — Project cards with GlassCard, role/stack badges, status label, screenshot placeholder, stagger animation
- Create `ExperienceSection` — Timeline layout with university grant project entry, GSAP fade from left
- Create `ContactSection` — SectionHeading, contact form (Formspree POST), social links with icons, optional CubesBackground
- Assemble all sections in `app/page.tsx` with section IDs for anchor navigation

## Capabilities

### New Capabilities
- `hero-section`: Full hero section with ScrollFloat heading lines, CubesBackground, GSAP entrance timeline, photo placeholder area, CTA (PillButton + ArrowLink), tagline with ScrollReveal
- `about-section`: About section with SectionHeading, bio text animated via ScrollReveal, focus badges (Badge variant="focus"), closing statement
- `skills-section`: Skills section with SectionHeading and 4 GlassCards (one per category: Frontend, Backend, Database, Tools), each containing category title and skill Badge items, with GSAP stagger scroll animation
- `projects-section`: Projects section with SectionHeading and GlassCard-wrapped project entries showing name, tagline, role badge, stack badges, status, and links, with GSAP stagger
- `experience-section`: Experience section with SectionHeading and timeline entries showing title, type, role, year, and description, with GSAP scroll fade animation
- `contact-section`: Contact section with SectionHeading, contact form (name/email/message → Formspree), social links with lucide icons, optional CubesBackground
- `page-assembly`: Assemble all 6 sections plus Navbar in `app/page.tsx` with correct section IDs and scroll anchors

### Modified Capabilities
<!-- No existing specs require requirement changes -->

## Impact

- `components/sections/HeroSection.tsx` — new file
- `components/sections/AboutSection.tsx` — new file
- `components/sections/SkillsSection.tsx` — new file
- `components/sections/ProjectsSection.tsx` — new file
- `components/sections/ExperienceSection.tsx` — new file
- `components/sections/ContactSection.tsx` — new file
- `app/page.tsx` — modified to import and render all sections with Navbar
- No new dependencies — all UI components and animation wrappers are already created