## ADDED Requirements

### Requirement: Badge renders three variants with distinct styling
The system SHALL provide a `Badge` component at `components/ui/Badge.tsx` with three variants:
- `skill`: dark background (`var(--color-card-bg)`), purple text (`var(--color-accent-light)`), monospace font (`var(--font-mono)`), small rounded pill
- `tech`: charcoal background (`var(--color-card-bg)`), white text (`var(--color-card-text)`), body font, small rounded pill
- `focus`: solid purple background (`var(--color-accent)`), white text, display font bold, slightly larger padding

#### Scenario: Skill variant renders
- **WHEN** `<Badge variant="skill">React.js</Badge>` is rendered
- **THEN** the badge displays "React.js" on a dark background with purple text in monospace font

#### Scenario: Tech variant renders
- **WHEN** `<Badge variant="tech">Node.js</Badge>` is rendered
- **THEN** the badge displays "Node.js" on a charcoal background with white text

#### Scenario: Focus variant renders
- **WHEN** `<Badge variant="focus">Fullstack Web Development</Badge>` is rendered
- **THEN** the badge displays the text on a purple background with white text and bolder weight

### Requirement: Badge uses class-variance-authority for variants
The Badge SHALL use `cva` from `class-variance-authority` to define variant styles, integrated with the `cn()` utility.

#### Scenario: CVA implementation
- **WHEN** `Badge.tsx` is inspected
- **THEN** it imports `cva` from `class-variance-authority` and defines variant styles for skill, tech, and focus