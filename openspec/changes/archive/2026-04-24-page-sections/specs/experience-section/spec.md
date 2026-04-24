## ADDED Requirements

### Requirement: ExperienceSection renders timeline entries from EXPERIENCE constant
The system SHALL provide an `ExperienceSection` client component at `components/sections/ExperienceSection.tsx` with section ID `experience`. It SHALL render content from the `EXPERIENCE` constant: a SectionHeading and a timeline of entries.

#### Scenario: Experience section renders entries
- **WHEN** the ExperienceSection scrolls into view
- **THEN** it displays the "EXPERIENCE" heading and a timeline entry showing the attendance system project with title, type, role, year, and description

### Requirement: Timeline entries animate via ScrollReveal
Each timeline entry SHALL be wrapped in ScrollReveal with animation from the left (`x: -30` instead of `y: 30`).

#### Scenario: Timeline fade-in from left
- **WHEN** the user scrolls to the Experience section
- **THEN** the timeline entry fades in and slides from the left side

### Requirement: ExperienceSection is a client component
The `ExperienceSection` SHALL be marked with the `'use client'` directive.

#### Scenario: Client directive present
- **WHEN** `components/sections/ExperienceSection.tsx` is read
- **THEN** the first line is `'use client'`