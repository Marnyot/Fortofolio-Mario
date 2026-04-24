## ADDED Requirements

### Requirement: HeroSection renders the hero content with animation sequence
The system SHALL provide a `HeroSection` client component at `components/sections/HeroSection.tsx` with section ID `hero`. It SHALL render content from the `HERO` constant in `lib/constants.ts`: a 2-line uppercase heading, tagline, sub-tagline, CTA PillButton, and secondary CTA ArrowLink.

#### Scenario: Hero section renders all elements
- **WHEN** the page loads and HeroSection is visible
- **THEN** it displays "FULLSTACK" and "DEVELOPER." heading lines, the tagline text, sub-tagline text, a PillButton CTA, and an ArrowLink secondary CTA

#### Scenario: Heading accent word is styled
- **WHEN** the HERO `accentWord` matches a heading line
- **THEN** that line is rendered with the accent color (`var(--color-accent)`)

### Requirement: HeroSection uses CubesBackground as decorative layer
The HeroSection SHALL render the `CubesBackground` component with `opacity={0.1}` behind the hero content, positioned absolutely.

#### Scenario: Cubes background visible
- **WHEN** the HeroSection renders
- **THEN** a CubesBackground layer at 10% opacity is visible behind the heading and CTAs

### Requirement: HeroSection has GSAP entrance animation timeline
The HeroSection SHALL play a GSAP timeline on mount that animates elements in sequence: tagline slides up, CTA button fades in, and secondary CTA fades in from right.

#### Scenario: GSAP timeline plays on mount
- **WHEN** the HeroSection first renders
- **THEN** the tagline animates from y:20 opacity:0, the CTA fades in at t=0.8, and the secondary CTA fades in from x:20 at t=0.9

### Requirement: HeroSection is a client component
The HeroSection SHALL be marked with the `'use client'` directive because it uses GSAP and React hooks.

#### Scenario: Client directive present
- **WHEN** `components/sections/HeroSection.tsx` is read
- **THEN** the first line is `'use client'`