## 1. Navbar

- [x] 1.1 Create `components/ui/Navbar.tsx` as a client component with sticky positioning, semi-transparent bg with backdrop blur, logo left, nav links center from NAV_LINKS constant, PillButton CTA right
- [x] 1.2 Add GSAP slide-in animation to Navbar (y: -100 → 0, opacity: 0 → 1, duration 0.6s, ease power3.out) on mount

## 2. PillButton

- [x] 2.1 Create `components/ui/PillButton.tsx` with `outline` and `filled` variants using CVA, styling with `var(--color-accent)` and `var(--color-card-text)` design tokens
- [x] 2.2 Add `href` prop support — render as `<a>` when href is provided, `<button>` otherwise

## 3. ArrowLink

- [x] 3.1 Create `components/ui/ArrowLink.tsx` with large uppercase text + ArrowUpRight icon from lucide-react, using `var(--font-display)` font and `var(--color-heading)` color, hover to `var(--color-accent)`

## 4. GlassCard

- [x] 4.1 Create `components/ui/GlassCard.tsx` as a client component wrapping ReactBits GlareHover around a div with `.dark-card` CSS class, accepting `children` and optional `className` prop

## 5. SectionHeading

- [x] 5.1 Create `components/ui/SectionHeading.tsx` as a client component wrapping ReactBits ScrollFloat with uppercase styling, `var(--font-display)` font, font-weight 800, `var(--color-heading)` color

## 6. Badge

- [x] 6.1 Create `components/ui/Badge.tsx` with three CVA variants: `skill` (dark bg, purple text, mono font), `tech` (charcoal bg, white text), `focus` (purple bg, white text, bolder)

## 7. Verification

- [x] 7.1 Run `npm run build` and confirm no errors
- [x] 7.2 Run `npx tsc --noEmit` and confirm no TypeScript errors