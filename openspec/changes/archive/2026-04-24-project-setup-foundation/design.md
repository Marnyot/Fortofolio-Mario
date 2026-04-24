## Context

The portfolio project is a Next.js 16 static single-page site. Dependencies are installed (1.1–1.3), but no foundational config exists yet — no CSS variables, no font loading, no content data file, no utility helpers, no asset structure, no SEO metadata. All downstream component and section work is blocked without these.

## Goals / Non-Goals

**Goals:**
- Establish the design token system via CSS custom properties so all components share a single color/font source
- Load the 3 required Google Fonts via `next/font/google` with zero layout shift
- Centralize all page content in a typed constants file, decoupling data from components
- Set up utility helpers, asset directories, and SEO metadata so the project is ready for UI implementation

**Non-Goals:**
- Building any visual components or page sections (that's a later change)
- Setting up GSAP or ReactBits animation wrappers (that's 2.0)
- Creating the contact form or Formspree integration (that's 6.0)
- Dark mode / next-themes configuration (not a v1 priority)
- Filling in TODO content (GitHub links, year, profile photo — requires external assets)

## Decisions

1. **CSS custom properties over Tailwind config extension** — Using `:root` CSS variables lets us reference colors in both Tailwind classes (`bg-[var(--color-accent)]`) and raw CSS (glassmorphism, canvas overlays). Tailwind v4 uses CSS-first config, making this the idiomatic approach.

2. **next/font/google over CDN link tags** — Self-hosted fonts eliminate external network requests, prevent layout shift (font-display: swap built in), and work with static export. This is the Next.js recommended pattern.

3. **Single constants.ts file over per-section files** — All content is static and ~80 lines total. One file is simpler to import from and easier for Mario to edit later. If it grows past ~200 lines, split then.

4. **cn() utility via shadcn pattern** — If `lib/utils.ts` already exists from `shadcn init`, use it as-is. If not, create the standard `cn() = clsx + tailwind-merge` pattern matching the shadcn convention.

5. **CSS variables for font families** — Assign loaded font families to `--font-display`, `--font-body`, `--font-mono` CSS custom properties on `:root` via `layout.tsx`. Components reference these variables, not the Next.js font objects directly.

6. **Placeholder directories with .gitkeep** — Create the asset folder structure with `.gitkeep` files so Git tracks empty directories. Actual images are external assets that Mario will add later.

7. **Next.js Metadata API over hardcoded `<head>`** — The `export const metadata` pattern in `layout.tsx` is the canonical Next.js 16 approach for SEO, Open Graph, and author metadata.

## Risks / Trade-offs

- **Tailwind v4 CSS-first config** → The project uses Tailwind v4 which changed how theme customization works. If the CSS variable approach doesn't integrate smoothly with Tailwind's `@theme` directive, we may need to also register tokens in `globals.css` via `@theme`. Mitigation: verify after setup that `bg-[var(--color-accent)]` works correctly.
- **Font weight loading** → Loading Plus Jakarta Sans at weight 800 only (no 400/500) keeps the bundle small but means we can't use that font for body text. This is intentional — DM Sans handles body. Mitigation: only load the weights specified in the TDD.
- **Constants file TODOs** → Some content values are unknown (GitHub links, project year). These will be left as empty strings or `// TODO` comments. Mitigation: TypeScript will still type-check; the site renders with blank fields.
