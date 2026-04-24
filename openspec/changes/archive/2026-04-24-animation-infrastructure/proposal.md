## Why

The portfolio needs animation infrastructure before any section components can be built. Without GSAP setup, ScrollTrigger registration, and ReactBits wrappers, all downstream sections (Hero, About, Skills, Projects, Experience, Contact) are blocked from implementing their scroll reveals, page-load timelines, glare effects, and floating backgrounds. This is a prerequisite change — no section component can ship without it.

## What Changes

- Create `GSAPProvider` client component that registers GSAP and `ScrollTrigger` plugin on mount, wraps `{children}` in `layout.tsx`
- Create `ScrollReveal` reusable client component wrapping GSAP ScrollTrigger fade+slide animation (configurable `y` offset and `delay`)
- Create `CubesBackground` client component that wraps ReactBits `Cubes` with `dynamic()` import (`ssr: false`) and configurable `opacity` prop
- Mount `GSAPProvider` in root layout so all descendant components can use `gsap` and `ScrollTrigger` without re-registering

## Capabilities

### New Capabilities
- `gsap-provider`: Client component that registers GSAP and ScrollTrigger plugin once on app mount, making them available globally to all section components
- `scroll-reveal`: Reusable GSAP ScrollTrigger wrapper component with configurable animation parameters (y offset, delay, duration) for section-level fade-in/slide-up reveals
- `cubes-background`: Client component wrapping ReactBits Cubes animation with dynamic import (no SSR), configurable opacity, and absolute positioning for use as a decorative background layer

### Modified Capabilities
<!-- No existing specs require requirement changes — this is all new infrastructure -->

## Impact

- `components/animations/GSAPProvider.tsx` — new file
- `components/animations/ScrollReveal.tsx` — new file
- `components/animations/CubesBackground.tsx` — new file
- `app/layout.tsx` — modified to wrap `{children}` with `<GSAPProvider>`
- `package.json` — no new dependencies (GSAP and ReactBits already installed)