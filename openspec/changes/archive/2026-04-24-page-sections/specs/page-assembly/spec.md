## ADDED Requirements

### Requirement: page.tsx assembles all sections with Navbar
The system SHALL modify `app/page.tsx` to import and render the Navbar and all 6 section components in order: HeroSection, AboutSection, SkillsSection, ProjectsSection, ExperienceSection, ContactSection. Each section SHALL have the correct `id` attribute matching the NAV_LINKS anchors.

#### Scenario: Page renders all sections in order
- **WHEN** the page loads
- **THEN** the Navbar appears at the top, followed by sections with ids `hero`, `about`, `skills`, `work`, `experience`, `contact` in that order

#### Scenario: Navbar links scroll to correct sections
- **WHEN** the user clicks "Work" in the Navbar
- **THEN** the page scrolls to the section with `id="work"` (ProjectsSection)

### Requirement: Page uses max-width container
Each section SHALL be wrapped in a container with `max-w-6xl mx-auto px-6` for consistent content width, as defined in TDD Section 5.6.

#### Scenario: Sections are properly contained
- **WHEN** the page renders on a wide screen
- **THEN** section content does not exceed the max-width and is centered