## 1. Project Configuration

- [x] 1.1 Fix `package.json` name field from `"Fortofolio"` to `"mario-portfolio"`
- [x] 1.2 Verify or create `lib/utils.ts` with `cn()` helper (clsx + tailwind-merge)
- [x] 1.3 Create `public/assets/images/.gitkeep` and `public/assets/projects/attendance/.gitkeep`
- [x] 1.4 Add SEO metadata export to `app/layout.tsx` (title, description, keywords, authors, openGraph)

## 2. Design Tokens & Typography

- [x] 2.1 Add `:root` block to `app/globals.css` with all 10 color CSS custom properties
- [x] 2.2 Add hero-heading, dark-card, and glass-card CSS pattern classes to `globals.css`
- [x] 2.3 Load Plus Jakarta Sans (800), DM Sans (400/500), JetBrains Mono (400) via `next/font/google` in `layout.tsx`
- [x] 2.4 Assign font families to `--font-display`, `--font-body`, `--font-mono` CSS variables on the `<html>` element

## 3. Static Content Data

- [x] 3.1 Create `lib/constants.ts` with `SITE_META` and `NAV_LINKS` exports
- [x] 3.2 Add `HERO` constant (heading array, accentWord, tagline, subTagline, cta, secondaryCta)
- [x] 3.3 Add `ABOUT` constant (heading, bio, focus array, closing)
- [x] 3.4 Add `SKILLS` constant (heading, 4 categories with title and skills arrays)
- [x] 3.5 Add `PROJECTS` constant (heading, items array with attendance system entry; unknown fields as empty strings)
- [x] 3.6 Add `EXPERIENCE` constant (heading, items array; year left as empty string)
- [x] 3.7 Add `CONTACT` constant (heading, subtext, email, socials array)

## 4. Verification

- [x] 4.1 Run `npm run build` and confirm no errors
- [x] 4.2 Run `npx tsc --noEmit` and confirm no TypeScript errors
- [x] 4.3 Verify CSS variables resolve correctly by checking rendered page source
