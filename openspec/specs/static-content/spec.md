## ADDED Requirements

### Requirement: SITE_META constant exported
The system SHALL export a `SITE_META` object from `lib/constants.ts` containing: `name`, `title`, `description`, `url`, `email`, `github`, `linkedin` — all as string fields with values matching the master document personal information section.

#### Scenario: Site metadata is importable
- **WHEN** a component imports `SITE_META` from `@/lib/constants`
- **THEN** it accesses `name`, `title`, `description`, `url`, `email`, `github`, `linkedin` as string properties

### Requirement: NAV_LINKS constant exported
The system SHALL export a `NAV_LINKS` array from `lib/constants.ts` with objects containing `label` and `href` for: Home (#hero), Work (#work), About (#about), Contact (#contact).

#### Scenario: Navigation links are importable
- **WHEN** the Navbar imports `NAV_LINKS` from `@/lib/constants`
- **THEN** it receives an array of 4 objects with `label` and `href` fields

### Requirement: HERO constant exported
The system SHALL export a `HERO` object from `lib/constants.ts` containing: `heading` (string array of 2 lines), `accentWord` (string), `tagline` (string), `subTagline` (string), `cta` (object with `label` and `href`), `secondaryCta` (object with `label` and `href`).

#### Scenario: Hero section data is importable
- **WHEN** HeroSection imports `HERO` from `@/lib/constants`
- **THEN** it accesses heading lines, accent word, taglines, and CTA data

### Requirement: ABOUT constant exported
The system SHALL export an `ABOUT` object from `lib/constants.ts` containing: `heading` (string), `bio` (string), `focus` (string array of 2 items), `closing` (string).

#### Scenario: About section data is importable
- **WHEN** AboutSection imports `ABOUT` from `@/lib/constants`
- **THEN** it accesses heading, bio text, focus areas, and closing statement

### Requirement: SKILLS constant exported
The system SHALL export a `SKILLS` object from `lib/constants.ts` containing: `heading` (string), `categories` (array of objects with `title` and `skills` string array). Categories: Frontend (6 skills), Backend (3 skills), Database (2 skills), Tools (4 skills).

#### Scenario: Skills section data is importable
- **WHEN** SkillsSection imports `SKILLS` from `@/lib/constants`
- **THEN** it accesses heading and 4 category objects, each with title and skills array

### Requirement: PROJECTS constant exported
The system SHALL export a `PROJECTS` object from `lib/constants.ts` containing: `heading` (string), `items` (array of project objects). Each project object contains: `name`, `tagline`, `problemSolved`, `role`, `stack` (string array), `screenshot`, `github`, `demo`, `status`. At minimum, the attendance system project MUST be populated.

#### Scenario: Projects section data is importable
- **WHEN** ProjectsSection imports `PROJECTS` from `@/lib/constants`
- **THEN** it accesses heading and at least 1 project item with all required fields

### Requirement: EXPERIENCE constant exported
The system SHALL export an `EXPERIENCE` object from `lib/constants.ts` containing: `heading` (string), `items` (array of objects with `title`, `type`, `role`, `year`, `description`).

#### Scenario: Experience section data is importable
- **WHEN** ExperienceSection imports `EXPERIENCE` from `@/lib/constants`
- **THEN** it accesses heading and at least 1 experience item

### Requirement: CONTACT constant exported
The system SHALL export a `CONTACT` object from `lib/constants.ts` containing: `heading` (string), `subtext` (string), `email` (string), `socials` (array of objects with `label`, `href`, `icon`).

#### Scenario: Contact section data is importable
- **WHEN** ContactSection imports `CONTACT` from `@/lib/constants`
- **THEN** it accesses heading, subtext, email, and social links array

### Requirement: Unknown values represented as empty strings
The system SHALL represent unknown content values (GitHub links, project year, demo links) as empty strings (`''`) rather than undefined or placeholder text. TypeScript types MUST allow empty strings.

#### Scenario: Unknown fields compile without error
- **WHEN** `lib/constants.ts` is type-checked
- **THEN** empty string values for `github`, `demo`, `year` fields pass without TypeScript errors
