## Context

Sections 1.0–3.0 of progress.md are complete: project config, design tokens, fonts, static content, animation infrastructure (GSAPProvider, ScrollReveal, CubesBackground), and UI components (Navbar, PillButton, ArrowLink, GlassCard, SectionHeading, Badge) are all in place. The portfolio currently renders a single hero heading text on an empty page — no section components exist yet.

All content data is centralized in `lib/constants.ts` (HERO, ABOUT, SKILLS, PROJECTS, EXPERIENCE, CONTACT). All reusable components are ready. What's missing is the section-level compositions that wire data + components + animations together.

## Goals / Non-Goals

**Goals:**
- Build all 6 section components as defined in TDD Sections 6.2–6.7
- Assemble them in `app/page.tsx` with the Navbar and correct section IDs
- Each section uses the appropriate animation wrapper (SectionHeading for scroll-triggered headings, ScrollReveal for content, GSAP stagger for card groups)
- Use existing UI components (GlassCard, Badge, PillButton, ArrowLink) and animation utilities (CubesBackground, ScrollReveal)
- Use content from `lib/constants.ts` — no hardcoded strings in components

**Non-Goals:**
- Adding profile photo (requires external asset — 5.1)
- Adding project screenshots (requires external asset — 5.2)
- Registering Formspree form ID (requires external action — 6.1)
- Dark mode toggle implementation
- Building any additional projects beyond the attendance system
- Performance optimization beyond basic dynamic imports

## Decisions

1. **All sections are client components** — They need GSAP, ScrollTrigger, ReactBits, or React state (ContactForm). Marking each with `'use client'` avoids hydration mismatches and keeps things simple.

2. **Contact form uses a placeholder Formspree ID** — The actual Formspree endpoint requires user action (6.1). The form will POST to a placeholder URL that can be swapped later. A TODO comment marks where the real ID goes.

3. **Projects section shows only the attendance system** — PROJECTS constant currently has only one item. The component renders whatever items exist in the array, so adding project 2 and 3 later requires only updating `constants.ts`.

4. **Experience section renders a single timeline entry** — EXPERIENCE constant has one item. The timeline component supports rendering multiple items from the array.

5. **Hero photo is a placeholder** — A gray square with "Photo" text serves as the photo placeholder until 5.1 provides the actual image. This avoids blocking the entire section on an external asset.

6. **Section IDs match NAV_LINKS** — Each section uses the exact `id` from NAV_LINKS (`#hero`, `#work`, `#about`, `#contact`) so the Navbar links scroll correctly.

7. **GSAP stagger animations use ScrollReveal wrapper** — Rather than writing custom GSAP ScrollTrigger code in each section, card groups use the existing `<ScrollReveal>` component with staggered `delay` props. This keeps sections clean and consistent.

## Risks / Trade-offs

- **Contact form without Formspree ID** → The form will be non-functional until the user registers on Formspree and provides the form ID. Mitigation: clear TODO comment, form still renders and validates client-side; only the POST endpoint is placeholder.

- **No real images yet** → Project screenshots and profile photo are placeholders. Mitigation: sections render with placeholder divs/images that look intentional, not broken.

- **All sections are `'use client'`** → SSG benefits are reduced since each section ships JS. Mitigation: Next.js still statically generates the HTML shell; animations only enhance on the client. This is the standard pattern for animated portfolio sites.