## ADDED Requirements

### Requirement: SectionHeading wraps ScrollFloat with uppercase display font
The system SHALL provide a `SectionHeading` client component at `components/ui/SectionHeading.tsx` that wraps ReactBits `ScrollFloat` around the provided text. The component SHALL apply `text-transform: uppercase`, `font-family: var(--font-display)`, `font-weight: 800`, and `color: var(--color-heading)`.

#### Scenario: SectionHeading renders with correct styling
- **WHEN** `<SectionHeading>ABOUT ME</SectionHeading>` is rendered
- **THEN** the text "ABOUT ME" appears in uppercase, Plus Jakarta Sans 800, near-black color, with a scroll-float animation

#### Scenario: ScrollFloat animation plays on scroll
- **WHEN** the section scrolls into view
- **THEN** the heading animates with the ReactBits ScrollFloat effect

### Requirement: SectionHeading is a client component
The `SectionHeading` component SHALL be marked with the `'use client'` directive because it wraps ReactBits ScrollFloat which requires browser APIs.

#### Scenario: Client directive present
- **WHEN** `components/ui/SectionHeading.tsx` is read
- **THEN** the first line is `'use client'`