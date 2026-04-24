## ADDED Requirements

### Requirement: Profile photo asset exists in public directory
The system SHALL include a profile photo file at `public/assets/images/mario-profile.jpg`. The image SHALL be a professional-looking headshot, cropped to square aspect ratio, and optimized for web (file size under 200KB).

#### Scenario: Photo file is available
- **WHEN** the build process runs
- **THEN** `public/assets/images/mario-profile.jpg` exists and is a valid JPEG image

### Requirement: HeroSection renders profile photo via next/image
The HeroSection SHALL render the profile photo using `next/image` with `priority` attribute for LCP optimization. The `HERO` constant SHALL gain an `image` field with the path `/assets/images/mario-profile.jpg`.

#### Scenario: Hero displays profile photo
- **WHEN** the HeroSection renders and the HERO.image path resolves to an existing file
- **THEN** the photo is displayed with proper sizing, `priority` loading, and responsive breakpoints

#### Scenario: Photo missing fallback
- **WHEN** the HeroSection renders and the image file is missing or fails to load
- **THEN** a placeholder div with background color `var(--color-card-bg)` is shown instead, maintaining layout stability

### Requirement: AboutSection renders profile photo
The AboutSection SHALL render the same profile photo using `next/image` at a smaller size than the hero version.

#### Scenario: About displays profile photo
- **WHEN** the AboutSection renders
- **THEN** the photo appears beside the bio text with appropriate responsive sizing

## MODIFIED Requirements

### Requirement: HERO constant includes image field
The `HERO` object exported from `lib/constants.ts` SHALL include an `image` field of type `string` containing the path `/assets/images/mario-profile.jpg`. TypeScript types for HERO SHALL be updated to include `image`.

#### Scenario: Hero image path is importable
- **WHEN** HeroSection imports `HERO` from `@/lib/constants`
- **THEN** it accesses `HERO.image` as a string path to the profile photo