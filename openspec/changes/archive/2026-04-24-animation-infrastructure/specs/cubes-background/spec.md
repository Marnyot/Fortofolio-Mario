## ADDED Requirements

### Requirement: CubesBackground wraps ReactBits Cubes with dynamic import
The system SHALL provide a `CubesBackground` client component at `components/animations/CubesBackground.tsx` that imports the ReactBits `Cubes` component using Next.js `dynamic()` with `ssr: false`, and renders it inside an absolutely positioned container with configurable opacity.

#### Scenario: Cubes render on client only
- **WHEN** the page is server-side rendered
- **THEN** the Cubes component is NOT rendered (dynamic import with `ssr: false` prevents hydration)

#### Scenario: Cubes render in the browser
- **WHEN** the component hydrates in the browser
- **THEN** the Cubes animation is visible behind section content at the configured opacity

### Requirement: CubesBackground accepts opacity prop
The CubesBackground component SHALL accept an `opacity` prop (type: `number`, default: `0.1`) that controls the transparency of the Cubes animation layer via CSS `opacity`.

#### Scenario: Default opacity
- **WHEN** `<CubesBackground />` is rendered without an opacity prop
- **THEN** the Cubes layer renders at `opacity: 0.1`

#### Scenario: Custom opacity
- **WHEN** `<CubesBackground opacity={0.15} />` is rendered
- **THEN** the Cubes layer renders at `opacity: 0.15`

### Requirement: CubesBackground is positioned as a decorative background
The CubesBackground component SHALL render the Cubes layer with `position: absolute`, `inset: 0`, and `pointer-events: none` so it sits behind section content without intercepting clicks or scrolls.

#### Scenario: No interaction interference
- **WHEN** a section uses `<CubesBackground>` behind its content
- **THEN** clicks and scrolls pass through the Cubes layer to the section content beneath

### Requirement: CubesBackground is a client component
The `CubesBackground` component SHALL be marked with the `'use client'` directive because it uses dynamic imports and renders browser-only content.

#### Scenario: Client directive present
- **WHEN** `components/animations/CubesBackground.tsx` is read
- **THEN** the first line is `'use client'`