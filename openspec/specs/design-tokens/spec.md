## ADDED Requirements

### Requirement: Color tokens defined as CSS custom properties
The system SHALL define all color tokens in a `:root` block within `app/globals.css` using the following exact variable names and values:

| Variable | Value |
|---|---|
| `--color-bg` | `#E8EDD6` |
| `--color-bg-alt` | `#DFE6C8` |
| `--color-accent` | `#7C3AED` |
| `--color-accent-light` | `#A855F7` |
| `--color-heading` | `#0D0D0D` |
| `--color-body` | `#3D3D3D` |
| `--color-card-bg` | `#141414` |
| `--color-card-text` | `#FFFFFF` |
| `--color-glass` | `rgba(255, 255, 255, 0.4)` |
| `--color-glass-border` | `rgba(255, 255, 255, 0.15)` |

#### Scenario: CSS variables accessible in components
- **WHEN** a component uses `var(--color-accent)` in a Tailwind class or inline style
- **THEN** the rendered output applies the value `#7C3AED`

#### Scenario: All tokens present in globals.css
- **WHEN** `app/globals.css` is read
- **THEN** it contains a `:root` block with all 10 CSS custom properties listed above

### Requirement: Hero heading style classes available
The system SHALL provide CSS utility classes for the hero heading pattern: uppercase, weight 800, clamp-based font-size, line-height 0.95, letter-spacing -0.02em, using `var(--font-display)` and `var(--color-heading)`.

#### Scenario: Hero heading renders with correct styles
- **WHEN** an element uses the hero heading CSS class
- **THEN** it renders as uppercase, extra-bold, with the display font and heading color

### Requirement: Dark card and glass card CSS patterns available
The system SHALL provide CSS patterns for dark cards (`--color-card-bg` background, `--color-card-text` text, rounded-2xl) and glass cards (glass background, glass border, backdrop-blur 8px, rounded-2xl).

#### Scenario: Dark card renders with charcoal background
- **WHEN** an element uses the dark-card CSS pattern
- **THEN** it has background `#141414`, white text, 16px border-radius

#### Scenario: Glass card renders with backdrop blur
- **WHEN** an element uses the glass-card CSS pattern
- **THEN** it has semi-transparent white background, glass border, and 8px backdrop blur
