## 1. HeroSection

- [x] 1.1 Create `components/sections/HeroSection.tsx` as a client component with section ID `hero`, rendering HERO heading (2 lines with accent word), tagline, sub-tagline, PillButton CTA, and ArrowLink secondary CTA from `lib/constants.ts`
- [x] 1.2 Add CubesBackground with `opacity={0.1}` as a decorative background layer behind the hero content
- [x] 1.3 Implement GSAP entrance timeline on mount: tagline slides up (y:20 → 0), CTA fades in (t=0.8), secondary CTA fades in from right (x:20 → 0, t=0.9)

## 2. AboutSection

- [x] 2.1 Create `components/sections/AboutSection.tsx` as a client component with section ID `about`, rendering SectionHeading, bio paragraph wrapped in ScrollReveal, focus Badge items (variant="focus"), and closing statement from `ABOUT` constant

## 3. SkillsSection

- [x] 3.1 Create `components/sections/SkillsSection.tsx` as a client component with section ID `skills`, rendering SectionHeading and a grid of 4 GlassCards, each with category title and skill Badge items (variant="skill"), using ScrollReveal with stagger delay (0.15s between cards)

## 4. ProjectsSection

- [x] 4.1 Create `components/sections/ProjectsSection.tsx` as a client component with section ID `work`, rendering SectionHeading and project cards wrapped in GlassCard with role Badge (variant="focus"), stack Badge items (variant="tech"), status label, and ScrollReveal stagger (0.2s)

## 5. ExperienceSection

- [x] 5.1 Create `components/sections/ExperienceSection.tsx` as a client component with section ID `experience`, rendering SectionHeading and a timeline layout with entries from `EXPERIENCE` constant, each wrapped in ScrollReveal with x-direction animation (x:-30)

## 6. ContactSection

- [x] 6.1 Create `components/sections/ContactSection.tsx` as a client component with section ID `contact`, rendering SectionHeading, subtext, contact form (name/email/message fields → Formspree POST placeholder), and social links with lucide-react icons
- [x] 6.2 Add CubesBackground with `opacity={0.08}` behind the contact form content
- [x] 6.3 Implement form state management (submitting, success, error) with Formspree endpoint using placeholder form ID

## 7. Page Assembly

- [x] 7.1 Modify `app/page.tsx` to import and render Navbar + all 6 section components with correct section IDs (`hero`, `about`, `skills`, `work`, `experience`, `contact`), each wrapped in a `max-w-6xl mx-auto px-6` container

## 8. Verification

- [x] 8.1 Run `npm run build` and confirm no errors
- [x] 8.2 Run `npx tsc --noEmit` and confirm no TypeScript errors