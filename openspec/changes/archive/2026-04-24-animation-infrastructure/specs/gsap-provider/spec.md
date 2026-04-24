## ADDED Requirements

### Requirement: GSAPProvider registers ScrollTrigger globally on mount
The system SHALL provide a `GSAPProvider` client component at `components/animations/GSAPProvider.tsx` that calls `gsap.registerPlugin(ScrollTrigger)` in a `useEffect` on initial mount, and renders `{children}` without any wrapper DOM element.

#### Scenario: ScrollTrigger available to descendant components
- **WHEN** `GSAPProvider` is mounted in `app/layout.tsx` wrapping `{children}`
- **THEN** all descendant components can use `gsap` and `ScrollTrigger` without importing or registering the plugin themselves

#### Scenario: No DOM wrapper added
- **WHEN** `GSAPProvider` renders its children
- **THEN** the output is a React Fragment (`<>{children}</>`) with no extra DOM element

### Requirement: GSAPProvider mounted in root layout
The system SHALL import and render `<GSAPProvider>` in `app/layout.tsx` wrapping `{children}` inside `<ThemeProvider>`, so it is available for the entire application.

#### Scenario: Layout includes GSAPProvider
- **WHEN** `app/layout.tsx` is inspected
- **THEN** it imports `GSAPProvider` from `@/components/animations/GSAPProvider` and wraps `{children}` with `<GSAPProvider>` inside `<body>`

### Requirement: GSAPProvider is a client component
The `GSAPProvider` component SHALL be marked with the `'use client'` directive because it uses React hooks (`useEffect`) and browser-only APIs (`gsap`).

#### Scenario: Client directive present
- **WHEN** `components/animations/GSAPProvider.tsx` is read
- **THEN** the first line is `'use client'`