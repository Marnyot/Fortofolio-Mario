## ADDED Requirements

### Requirement: AboutSection renders bio, focus badges, and closing statement
The system SHALL provide an `AboutSection` client component at `components/sections/AboutSection.tsx` with section ID `about`. It SHALL render content from the `ABOUT` constant: a SectionHeading, bio paragraph, focus badges, and closing statement.

#### Scenario: About section renders all elements
- **WHEN** the AboutSection scrolls into view
- **THEN** it displays the "ABOUT ME" heading, bio text, focus badges with variant "focus", and the closing statement

### Requirement: AboutSection animates bio with ScrollReveal
The bio paragraph SHALL be wrapped in a `ScrollReveal` component so it fades in and slides up when the section enters the viewport.

#### Scenario: Bio scroll animation
- **WHEN** the user scrolls to the About section
- **THEN** the bio paragraph fades in from opacity 0 and slides up from y:30

### Requirement: AboutSection renders focus badges
Each item in `ABOUT.focus` SHALL be rendered as a `<Badge variant="focus">` component.

#### Scenario: Focus badges render
- **WHEN** the About section renders with focus items ["Fullstack Web Development", "Data Science & Analytics"]
- **THEN** two Badge components appear with variant="focus" displaying each focus area