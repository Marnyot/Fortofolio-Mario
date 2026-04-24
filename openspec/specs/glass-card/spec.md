## ADDED Requirements

### Requirement: GlassCard wraps GlareHover around dark-card content
The system SHALL provide a `GlassCard` client component at `components/ui/GlassCard.tsx` that wraps ReactBits `GlareHover` around a `<div>` with the `.dark-card` CSS class. It SHALL accept `children` and an optional `className` prop for layout customization.

#### Scenario: GlassCard renders with glare effect
- **WHEN** `<GlassCard><p>Content</p></GlassCard>` is rendered
- **THEN** the content appears inside a dark charcoal card with a glare hover effect that follows the mouse cursor

#### Scenario: Dark card styling applied
- **WHEN** the GlassCard renders
- **THEN** the inner div has background `var(--color-card-bg)`, color `var(--color-card-text)`, border-radius 16px, and a subtle border

### Requirement: GlassCard is a client component
The `GlassCard` component SHALL be marked with the `'use client'` directive because it wraps ReactBits GlareHover which requires browser APIs.

#### Scenario: Client directive present
- **WHEN** `components/ui/GlassCard.tsx` is read
- **THEN** the first line is `'use client'`

### Requirement: GlassCard accepts optional className prop
The GlassCard SHALL forward an optional `className` prop to the outermost wrapper element, merged with the default classes using the `cn()` utility.

#### Scenario: Custom className merged
- **WHEN** `<GlassCard className="p-6">content</GlassCard>` is rendered
- **THEN** the component renders with both the default padding and the additional `p-6` class