## ADDED Requirements

### Requirement: Project 2 entry added to PROJECTS constant
Once Project 2 (freelance-targeted) is built and deployed, the system SHALL include it as `items[1]` in the `PROJECTS` constant exported from `lib/constants.ts`. The project object SHALL contain: `name`, `tagline`, `problemSolved`, `role`, `stack` (string array), `screenshot`, `github`, `demo`, `status`.

#### Scenario: Project 2 renders in ProjectsSection
- **WHEN** Project 2 data is added to the PROJECTS constant
- **THEN** the ProjectsSection displays a second GlassCard with the project name, tagline, role badge, stack badges, screenshot, and links

### Requirement: Project 2 is a freelance-targeted Next.js application
Project 2 SHALL be built with Next.js, Tailwind CSS, TypeScript, and PostgreSQL. Recommended options from master.md: landing page for a fictional business, task manager with auth, or data dashboard with charts.

#### Scenario: Project 2 tech stack
- **WHEN** Project 2 is listed in the PROJECTS constant
- **THEN** its `stack` array includes Next.js, Tailwind CSS, TypeScript, and at least one other relevant technology

### Requirement: Project 2 has a public GitHub repository
The `github` field for Project 2 SHALL point to a publicly accessible GitHub repository with a README describing the project.

#### Scenario: Project 2 GitHub link is accessible
- **WHEN** a visitor clicks the GitHub link on the Project 2 card
- **THEN** they are taken to a public repository page with project documentation

### Requirement: Project 3 entry added to PROJECTS constant
Once selected, the best campus assignment SHALL be added as `items[2]` in the `PROJECTS` constant, labeled with `status: 'Academic Project'`. The project object SHALL contain: `name`, `tagline`, `problemSolved`, `role`, `stack`, `screenshot`, `github`, `demo`, `status`.

#### Scenario: Project 3 renders in ProjectsSection
- **WHEN** Project 3 data is added to the PROJECTS constant
- **THEN** the ProjectsSection displays a third GlassCard labeled "Academic Project"