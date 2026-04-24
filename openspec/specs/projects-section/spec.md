## ADDED Requirements

### Requirement: ProjectsSection renders project cards from PROJECTS constant
The system SHALL provide a `ProjectsSection` client component at `components/sections/ProjectsSection.tsx` with section ID `work`. It SHALL render content from the `PROJECTS` constant: a SectionHeading and a grid of project cards.

#### Scenario: Projects section renders attendance project
- **WHEN** the ProjectsSection renders with the current PROJECTS constant
- **THEN** it displays a project card for "Web-Based Attendance System" with tagline, role, stack badges, and status label

### Requirement: Each project card is wrapped in GlassCard with stagger animation
Each project card SHALL be wrapped in a GlassCard component and animated via ScrollReveal with staggered delays (0.2s between cards).

#### Scenario: Card stagger animation
- **WHEN** the user scrolls to the Projects section
- **THEN** project cards fade in sequentially with 0.2s stagger

### Requirement: Project cards display role as Badge and stack as badges
Each project SHALL display its `role` as a Badge with variant="focus", and each `stack` item as a Badge with variant="tech".

#### Scenario: Badges render in project card
- **WHEN** a project card renders for the attendance system
- **THEN** it shows a focus Badge for the role and tech Badges for "React", "Node.js", "MySQL"

### Requirement: ProjectsSection is a client component
The `ProjectsSection` SHALL be marked with the `'use client'` directive because it uses ScrollReveal and GlassCard (client components).

#### Scenario: Client directive present
- **WHEN** `components/sections/ProjectsSection.tsx` is read
- **THEN** the first line is `'use client'`