## Why

Section components (Hero, About, Skills, Projects, Experience, Contact) cannot be built until the shared UI components they depend on exist. The Navbar, PillButton, ArrowLink, GlassCard, SectionHeading, and Badge are reused across multiple sections and must be created first. Animation infrastructure (GSAPProvider, ScrollReveal, CubesBackground) is already in place — these UI components compose on top of it.

## What Changes

- Create `Navbar` component — sticky top bar with Logo + nav links + CTA pill button, GSAP slide-in animation on page load
- Create `PillButton` component — two variants (outline/filled) using design token colors, reusable CTA button
- Create `ArrowLink` component — large text + ArrowUpRight icon from lucide-react, used for "GET IN TOUCH ↗" style links
- Create `GlassCard` component — wraps ReactBits `GlareHover` around the `.dark-card` CSS pattern, used for skill/project/contact cards
- Create `SectionHeading` component — wraps ReactBits `ScrollFloat` with uppercase styling and display font
- Create `Badge` component — three variants (skill, tech, focus) with different color schemes per TDD

## Capabilities

### New Capabilities
- `navbar`: Sticky navigation bar with logo, nav links from NAV_LINKS constant, and PillButton CTA; GSAP slide-in animation on mount
- `pill-button`: CTA button with outline and filled variants, using --color-accent and --color-card-text tokens
- `arrow-link`: Large text link with ArrowUpRight icon from lucide-react, used for prominent CTAs
- `glass-card`: Dark card wrapper combining dark-card CSS pattern with ReactBits GlareHover effect
- `section-heading`: Uppercase heading component wrapping ReactBits ScrollFloat with display font styling
- `badge`: Compact label component with skill/tech/focus variants using design token colors and mono font

### Modified Capabilities
<!-- No existing specs require requirement changes — these are all new components -->

## Impact

- `components/ui/Navbar.tsx` — new file
- `components/ui/PillButton.tsx` — new file
- `components/ui/ArrowLink.tsx` — new file
- `components/ui/GlassCard.tsx` — new file
- `components/ui/SectionHeading.tsx` — new file
- `components/ui/Badge.tsx` — new file
- `app/layout.tsx` — no changes needed (GSAPProvider already mounted)
- No new dependencies required (lucide-react, ReactBits already installed)