## ADDED Requirements

### Requirement: ScrollReveal wraps children with GSAP ScrollTrigger animation
The system SHALL provide a `ScrollReveal` client component at `components/animations/ScrollReveal.tsx` that wraps its children in a `<div>` with a GSAP ScrollTrigger fade-in and slide-up animation. The animation SHALL animate from `opacity: 0, y: {yOffset}` to `opacity: 1, y: 0`.

#### Scenario: Default animation triggers on scroll
- **WHEN** a ScrollReveal component scrolls into view (trigger reaches `top 85%` of viewport)
- **THEN** the wrapped children animate from transparent and offset to visible and in-place

#### Scenario: Configurable y offset
- **WHEN** `<ScrollReveal y={50}>` is rendered
- **THEN** the animation starts from `y: 50` pixels offset instead of the default `y: 30`

#### Scenario: Configurable delay
- **WHEN** `<ScrollReveal delay={0.3}>` is rendered
- **THEN** the animation starts 0.3 seconds after the scroll trigger fires, instead of the default 0

#### Scenario: Configurable duration
- **WHEN** `<ScrollReveal duration={1.2}>` is rendered
- **THEN** the animation runs over 1.2 seconds instead of the default 0.8

#### Scenario: Configurable start trigger
- **WHEN** `<ScrollReveal start="top 70%">` is rendered
- **THEN** the animation triggers when the element reaches `top 70%` of the viewport instead of the default `top 85%`

### Requirement: ScrollReveal uses gsap.context for cleanup
The ScrollReveal component SHALL use `gsap.context()` to scope all GSAP animations and ScrollTrigger instances, and SHALL call `ctx.revert()` on unmount to prevent memory leaks and stale triggers.

#### Scenario: Cleanup on unmount
- **WHEN** a ScrollReveal component unmounts
- **THEN** all associated GSAP ScrollTrigger instances are killed and animations are reverted

### Requirement: ScrollReveal is a client component
The `ScrollReveal` component SHALL be marked with the `'use client'` directive because it uses React hooks (`useEffect`, `useRef`) and browser-only APIs (`gsap`, `ScrollTrigger`).

#### Scenario: Client directive present
- **WHEN** `components/animations/ScrollReveal.tsx` is read
- **THEN** the first line is `'use client'`