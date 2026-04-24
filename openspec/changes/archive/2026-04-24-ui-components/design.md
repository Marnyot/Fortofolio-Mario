## Context

Project setup (1.0) and animation infrastructure (2.0) are complete. Design tokens, fonts, constants, and animation wrappers (GSAPProvider, ScrollReveal, CubesBackground) are all in place. The next layer is shared UI components — these are the building blocks that every section component will import. The TDD Section 5.7 and Section 6.1 define the exact component specs.

Current state:
- CSS custom properties (`--color-accent`, `--color-card-bg`, etc.) and patterns (`.dark-card`, `.glass-card`, `.hero-heading`) are defined in `globals.css`
- ReactBits components (`ScrollFloat`, `GlareHover`, `Cubes`) are installed in `components/` as standalone files
- `NAV_LINKS`, `HERO`, `CONTACT` constants are available in `lib/constants.ts`
- `lucide-react` icons (`ArrowUpRight`, `Github`, `Linkedin`, `Mail`) are installed

## Goals / Non-Goals

**Goals:**
- Create all 6 reusable UI components needed by section components
- Each component uses design tokens (CSS variables) for colors and typography
- Wrap ReactBits components (ScrollFloat, GlareHover) in purpose-built wrappers that enforce consistent styling
- Ensure all components are client components where needed (ReactBits wraps require `'use client'`)
- Navbar uses GSAP for entrance animation (composition with existing GSAPProvider)

**Non-Goals:**
- Building any section components (Hero, About, etc.) — that's a separate change
- Adding dark mode support (not v1 priority)
- Implementing navbar scroll-hide/show behavior (post-launch enhancement)
- Adding contact form functionality (formspree integration is separate)

## Decisions

1. **PillButton uses `class-variance-authority` (cva)** — Already installed as a dependency from shadcn. Cva provides type-safe variant definitions and integrates cleanly with Tailwind. Alternative: manual className merging — rejected because it's error-prone and doesn't scale.

2. **GlassCard wraps GlareHover around dark-card div** — Rather than making GlassCard two separate things (the card pattern + the hover effect), combining them ensures consistent card behavior. Every dark card in the portfolio should have the glare effect. The component accepts `children` and optional `className` for layout flexibility.

3. **SectionHeading wraps ReactBits ScrollFloat** — The TDD specifies all section headings use ScrollFloat with uppercase styling. Wrapping it once in a component ensures consistent font-family (var(--font-display)), text-transform (uppercase), and weight (800) across all sections.

4. **Badge variants via cva** — Three variants (skill, tech, focus) each have distinct color schemes derived from design tokens. Using cva keeps the variant definitions type-safe and co-located.

5. **Navbar is a client component** — It needs GSAP for the slide-in animation and `useState`/`useEffect` for potential mobile menu toggle in the future. Marking it `'use client'` upfront avoids issues.

6. **ArrowLink uses lucide-react ArrowUpRight** — The TDD explicitly specifies the ↗ icon from lucide-react. No alternative icon library is used in this project.

## Risks / Trade-offs

- **ReactBits imports are non-standard** → The installed ReactBits components are in `components/ScrollFloat.tsx` and `components/GlareHover.tsx`, not from an npm package. If these files are moved or renamed, GlassCard and SectionHeading imports break. Mitigation: direct imports from `@/components/GlareHover` and `@/components/ScrollFloat` with TypeScript will catch errors at build time.

- **GlareHover SSR compatibility** → ReactBits GlareHover uses mouse event handlers that need browser APIs. Since it's already installed as a client-side component, and Section components will be `'use client'`, this should work. Mitigation: GlassCard is marked `'use client'`.

- **Navbar animation depends on GSAPProvider** → If GSAPProvider is removed or not mounted, the Navbar slide-in animation will silently fail. Mitigation: GSAPProvider is mounted in root layout — this is set in stone from change 2.1.