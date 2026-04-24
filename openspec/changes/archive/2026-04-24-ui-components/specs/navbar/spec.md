## ADDED Requirements

### Requirement: Navbar displays logo, nav links, and CTA
The system SHALL provide a `Navbar` client component at `components/ui/Navbar.tsx` that renders a sticky top navigation bar with: logo text "Mario" on the left linking to `#hero`, navigation links from `NAV_LINKS` constant in the center, and a `PillButton` CTA on the right linking to `mailto:`.

#### Scenario: Navbar renders all elements
- **WHEN** the page loads
- **THEN** the Navbar displays the "Mario" logo, 4 nav links (Home, Work, About, Contact), and a CTA pill button with text "Let's Talk ↗"

#### Scenario: Logo links to hero section
- **WHEN** the "Mario" logo text is clicked
- **THEN** the page scrolls to the `#hero` section

### Requirement: Navbar has sticky position with backdrop blur
The Navbar SHALL have `position: sticky`, `top: 0`, `z-index: 50`, a semi-transparent background using `var(--color-bg)` at 80% opacity, and `backdrop-filter: blur(12px)`. It SHALL have a bottom border using `var(--color-glass-border)`.

#### Scenario: Navbar stays visible on scroll
- **WHEN** the user scrolls down the page
- **THEN** the Navbar remains fixed at the top of the viewport with a blurred background

### Requirement: Navbar uses GSAP slide-in animation
The Navbar SHALL animate into view on page load using GSAP — sliding down from `y: -100` to `y: 0` with `opacity: 0` to `opacity: 1`, duration 0.6s, ease `power3.out`.

#### Scenario: Navbar entrance animation
- **WHEN** the page first loads
- **THEN** the Navbar slides down from above the viewport and fades in over 0.6 seconds

### Requirement: Navbar is a client component
The Navbar component SHALL be marked with the `'use client'` directive because it uses GSAP animations and React hooks.

#### Scenario: Client directive present
- **WHEN** `components/ui/Navbar.tsx` is read
- **THEN** the first line is `'use client'`