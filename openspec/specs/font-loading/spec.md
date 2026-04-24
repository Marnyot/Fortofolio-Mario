## ADDED Requirements

### Requirement: Plus Jakarta Sans loaded at weight 800
The system SHALL load the Plus Jakarta Sans font from Google Fonts via `next/font/google` at weight 800 only, and assign it to the CSS custom property `--font-display`.

#### Scenario: Display font renders headings
- **WHEN** a component uses `font-family: var(--font-display)`
- **THEN** text renders in Plus Jakarta Sans Bold/ExtraBold

#### Scenario: No layout shift on font load
- **WHEN** the page loads
- **THEN** headings display using the fallback sans-serif font until Plus Jakarta Sans loads, with font-display: swap behavior handled by next/font

### Requirement: DM Sans loaded at weights 400 and 500
The system SHALL load the DM Sans font from Google Fonts via `next/font/google` at weights 400 and 500, and assign it to the CSS custom property `--font-body`.

#### Scenario: Body font renders paragraphs
- **WHEN** a component uses `font-family: var(--font-body)`
- **THEN** text renders in DM Sans Regular or Medium

### Requirement: JetBrains Mono loaded at weight 400
The system SHALL load the JetBrains Mono font from Google Fonts via `next/font/google` at weight 400, and assign it to the CSS custom property `--font-mono`.

#### Scenario: Mono font renders code and badges
- **WHEN** a component uses `font-family: var(--font-mono)`
- **THEN** text renders in JetBrains Mono Regular

### Requirement: Font CSS variables assigned on html element
The system SHALL assign all three font families to their CSS custom properties on the `<html>` element via the `layout.tsx` root element's className, using Next.js font variable pattern.

#### Scenario: CSS variables available globally
- **WHEN** any component references `var(--font-display)`, `var(--font-body)`, or `var(--font-mono)`
- **THEN** the correct font family string resolves
