## Context

The portfolio project has project configuration complete (1.0 done) — design tokens, fonts, constants, utility helpers, and SEO metadata are all in place. Now the animation layer must be built before any section component work can begin. Section components (Hero, About, Skills, Projects, Experience, Contact) all depend on GSAP ScrollTrigger for scroll reveals, GSAP timelines for page-load choreography, and ReactBits components (ScrollFloat, GlareHover, Cubes) for decorative effects.

Current state:
- `gsap` and `gsap/ScrollTrigger` are in `package.json` but not yet registered
- ReactBits components (ScrollFloat, GlareHover, Cubes) are installed but not yet wrapped in reusable components
- No animation infrastructure files exist in `components/animations/`
- `app/layout.tsx` has no animation provider wrapping

## Goals / Non-Goals

**Goals:**
- Provide a single `GSAPProvider` that registers GSAP + ScrollTrigger once at the app root, making them available to all descendant components
- Create a reusable `ScrollReveal` component that any section can use for fade-in/slide-up animations with configurable parameters
- Create a `CubesBackground` component that wraps ReactBits Cubes with dynamic import (no SSR) and configurable opacity for decorative backgrounds
- Ensure all animation components are client-only (`'use client'`) since GSAP and ReactBits require browser APIs

**Non-Goals:**
- Building any section components (that's future changes)
- Creating per-section animation timelines (those belong in section components)
- Implementing the Navbar slide-in animation (that's a section-level concern)
- Adding `next-themes` dark mode integration (not v1 priority)
- Performance optimization beyond basic dynamic imports (deferred to pre-launch)

## Decisions

1. **GSAPProvider as a wrapper component in layout.tsx** — Rather than registering GSAP in every component, a single provider at the root ensures `ScrollTrigger` is registered once before any animation runs. This avoids duplicate registration issues and provides a clean import point.

2. **ScrollReveal as a reusable wrapper rather than a hook** — A component wrapper (`<ScrollReveal>` around children) is more composable than a hook (`useScrollReveal(ref)`) for this project because sections vary in structure and the declarative JSX pattern matches how sections will be built. The component handles GSAP cleanup via `gsap.context()`.

3. **CubesBackground with `dynamic()` import (`ssr: false`)** — ReactBits Cubes uses a `<canvas>` element which requires browser APIs. Wrapping in Next.js `dynamic()` with `ssr: false` prevents hydration mismatches and reduces initial bundle weight. The `opacity` prop is passed through as a CSS style to keep the component flexible.

4. **`gsap.context()` for cleanup in ScrollReveal** — Using GSAP's built-in context pattern ensures all ScrollTrigger instances are properly cleaned up when the component unmounts, preventing memory leaks and stale triggers during route transitions.

5. **Animation parameter defaults** — ScrollReveal defaults to `y: 30`, `delay: 0`, `duration: 0.8`, and `start: 'top 85%'` which work well for most sections. These can be overridden via props. This reduces boilerplate in section components.

## Risks / Trade-offs

- **GSAP ScrollTrigger global registration** → If a section component imports `ScrollTrigger` before `GSAPProvider` mounts, animations won't trigger. Mitigation: `GSAPProvider` is at the layout root and runs on initial mount, so this is unlikely. If it occurs, the section component should check `gsap.isRegistered('ScrollTrigger')` or wrap in `useEffect`.

- **CubesBackground canvas performance** → The ReactBits Cubes animation renders on `<canvas>` and can be heavy on low-end devices. Mitigation: the `opacity` prop allows keeping it subtle (0.08–0.15 as per master.md), and `dynamic()` import defers loading. Future enhancement: add `prefers-reduced-motion` check to disable entirely.

- **ScrollReveal cleanup** → If a component using `<ScrollReveal>` unmounts while the ScrollTrigger is mid-animation, the `gsap.context()` pattern handles cleanup. However, React Strict Mode in development double-invokes effects, which could cause duplicate triggers. Mitigation: the `gsap.context()` revert pattern handles this correctly.