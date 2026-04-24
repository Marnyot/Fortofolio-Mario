## ADDED Requirements

### Requirement: ArrowLink renders large text with arrow icon
The system SHALL provide an `ArrowLink` component at `components/ui/ArrowLink.tsx` that renders large uppercase text followed by the `ArrowUpRight` icon from lucide-react. The component SHALL accept `href` (required) and `children` (text content) as props.

#### Scenario: ArrowLink renders with text and icon
- **WHEN** `<ArrowLink href="mailto:test@example.com">GET IN TOUCH</ArrowLink>` is rendered
- **THEN** it displays "GET IN TOUCH" in large uppercase text followed by the ↗ arrow icon

#### Scenario: ArrowLink is an anchor element
- **WHEN** the ArrowLink is rendered
- **THEN** it renders as an `<a>` element with the provided `href`

### Requirement: ArrowLink uses display font and accent color
The ArrowLink SHALL use `var(--font-display)` for font-family, `var(--color-heading)` for text color, and `var(--color-accent)` for hover color. Text SHALL be uppercase with `font-weight: 800`.

#### Scenario: Default styling
- **WHEN** the ArrowLink renders
- **THEN** text is displayed in Plus Jakarta Sans 800, uppercase, near-black color

#### Scenario: Hover color transition
- **WHEN** the user hovers over an ArrowLink
- **THEN** the text and icon color transitions to the purple accent color