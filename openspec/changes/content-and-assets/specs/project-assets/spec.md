## ADDED Requirements

### Requirement: Attendance project screenshots stored in public directory
The system SHALL include at least 2 screenshots of the attendance system at `public/assets/projects/attendance/`. Screenshots SHALL be named `screenshot-1.png`, `screenshot-2.png`, etc. Minimum viewport for capture: 1280x800. No browser chrome visible.

#### Scenario: Screenshot files are available
- **WHEN** the build process runs
- **THEN** at least 2 PNG screenshot files exist in `public/assets/projects/attendance/`

### Requirement: PROJECTS constant updated with real screenshot path
The `PROJECTS.items[0].screenshot` value SHALL point to `/assets/projects/attendance/screenshot-1.png` (the primary screenshot), replacing any placeholder path.

#### Scenario: Attendance project renders with screenshot
- **WHEN** the ProjectsSection renders
- **THEN** the attendance project card displays the actual screenshot image via `next/image`

### Requirement: Attendance project GitHub link populated
The `PROJECTS.items[0].github` field SHALL contain the real GitHub repository URL for the attendance project. The repo MUST be publicly accessible.

#### Scenario: GitHub link is clickable
- **WHEN** a visitor clicks the GitHub link on the attendance project card
- **THEN** they are taken to the public repository

### Requirement: Attendance project demo link populated
The `PROJECTS.items[0].demo` field SHALL contain a Loom video URL providing a 1–2 minute walkthrough of the attendance system.

#### Scenario: Demo link is clickable
- **WHEN** a visitor clicks the demo link on the attendance project card
- **THEN** they are taken to the Loom video walkthrough

### Requirement: Project screenshots directory structure follows convention
Each project in `public/assets/projects/` SHALL have its own directory named by slug. The `PROJECTS` constant `screenshot` field SHALL reference the primary screenshot in that directory.

#### Scenario: New project assets follow convention
- **WHEN** a new project is added to the portfolio
- **THEN** its screenshots are stored in `public/assets/projects/<project-slug>/`

## MODIFIED Requirements

### Requirement: PROJECTS constant updated with real content
The `PROJECTS` object exported from `lib/constants.ts` SHALL have all `github`, `demo`, and `screenshot` fields populated with real URLs and paths instead of empty strings, for the attendance project. The Experience `year` field SHALL also be populated.

#### Scenario: No empty strings in populated fields
- **WHEN** ProjectsSection imports `PROJECTS` from `@/lib/constants`
- **THEN** `items[0].github`, `items[0].demo`, and `items[0].screenshot` contain non-empty string values