## ADDED Requirements

### Requirement: PillButton renders outline and filled variants
The system SHALL provide a `PillButton` component at `components/ui/PillButton.tsx` with two variants: `outline` (purple border + purple text, hover transitions to filled purple) and `filled` (solid purple background + white text). Both variants SHALL use `var(--color-accent)` (#7C3AED) as the primary color.

#### Scenario: Outline variant renders correctly
- **WHEN** `<PillButton variant="outline">Let's Talk ↗</PillButton>` is rendered
- **THEN** the button displays with a purple border, purple text, rounded pill shape, and transparent background

#### Scenario: Filled variant renders correctly
- **WHEN** `<PillButton variant="filled">Let's Talk ↗</PillButton>` is rendered
- **THEN** the button displays with a solid purple background, white text, and rounded pill shape

#### Scenario: Outline hover transition
- **WHEN** the user hovers over an outline PillButton
- **THEN** the background transitions to solid purple and text transitions to white

### Requirement: PillButton accepts href for link rendering
The PillButton SHALL accept an `href` prop. When `href` is provided, it SHALL render as an `<a>` tag; otherwise it SHALL render as a `<button>` element.

#### Scenario: Link rendering
- **WHEN** `<PillButton href="mailto:test@example.com">Contact</PillButton>` is rendered
- **THEN** the button renders as an anchor element with the correct href

#### Scenario: Button rendering
- **WHEN** `<PillButton onClick={handler}>Submit</PillButton>` is rendered without href
- **THEN** the button renders as a `<button>` element

### Requirement: PillButton uses class-variance-authority for variants
The PillButton SHALL use `cva` from `class-variance-authority` to define variant styles, integrated with the `cn()` utility from `@/lib/utils`.

#### Scenario: CVA implementation
- **WHEN** `PillButton.tsx` is inspected
- **THEN** it imports `cva` from `class-variance-authority` and `cn` from `@/lib/utils`, with variant definitions for outline and filled