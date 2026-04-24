## ADDED Requirements

### Requirement: SkillsSection renders 4 skill category cards
The system SHALL provide a `SkillsSection` client component at `components/sections/SkillsSection.tsx` with section ID `skills`. It SHALL render content from the `SKILLS` constant: a SectionHeading and a grid of 4 GlassCards, one per category.

#### Scenario: Skills section renders all categories
- **WHEN** the SkillsSection scrolls into view
- **THEN** it displays 4 GlassCards with titles "Frontend", "Backend", "Database", and "Tools", each containing skill Badge items

### Requirement: Each skill card has GlareHover and stagger animation
Each GlassCard SHALL use the `.dark-card` pattern (via GlassCard component which wraps GlareHover). Cards SHALL animate in via ScrollReveal with staggered delays (0.15s between cards).

#### Scenario: Card stagger animation
- **WHEN** the user scrolls to the Skills section
- **THEN** the 4 cards fade in sequentially, each delayed by 0.15s from the previous

### Requirement: Skill badges use variant="skill"
Each skill string in a category's `skills` array SHALL be rendered as a `<Badge variant="skill">` component.

#### Scenario: Skill badges render correctly
- **WHEN** the Frontend card renders
- **THEN** it contains Badge components with variant="skill" for "React.js", "Next.js", "Tailwind CSS", etc.