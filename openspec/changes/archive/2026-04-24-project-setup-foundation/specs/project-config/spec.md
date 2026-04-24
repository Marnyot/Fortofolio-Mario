## ADDED Requirements

### Requirement: Package name corrected in package.json
The system SHALL set the `name` field in `package.json` to `"mario-portfolio"`, replacing the current typo `"Fortofolio"`.

#### Scenario: Package name is correct
- **WHEN** `package.json` is read
- **THEN** the `name` field equals `"mario-portfolio"`

### Requirement: cn() utility available in lib/utils.ts
The system SHALL provide a `cn()` function in `lib/utils.ts` that merges class names using `clsx` and `tailwind-merge`. If the file already exists from `shadcn init`, it SHALL be used as-is.

#### Scenario: cn() merges conflicting Tailwind classes
- **WHEN** `cn('px-4', 'px-6')` is called
- **THEN** the result is `'px-6'` (tailwind-merge resolves the conflict)

#### Scenario: cn() handles conditional classes
- **WHEN** `cn('text-base', condition && 'text-lg')` is called with condition false
- **THEN** the result is `'text-base'`

### Requirement: Public asset directory structure created
The system SHALL create the following directory structure under `public/assets/`: `images/` and `projects/attendance/`. Empty directories SHALL include a `.gitkeep` file so Git tracks them.

#### Scenario: Asset directories exist
- **WHEN** the project is checked out from Git
- **THEN** `public/assets/images/` and `public/assets/projects/attendance/` directories exist with `.gitkeep` files

### Requirement: SEO metadata configured in layout.tsx
The system SHALL export a `metadata` object from `app/layout.tsx` using the Next.js Metadata API with: `title`, `description`, `keywords`, `authors`, and `openGraph` fields matching the TDD Section 9 specification.

#### Scenario: Metadata is set on the page
- **WHEN** the page is rendered
- **THEN** the HTML `<head>` contains the correct title, meta description, Open Graph tags, and author meta tag

#### Scenario: Metadata uses typed Metadata export
- **WHEN** `app/layout.tsx` is type-checked
- **THEN** `export const metadata: Metadata` passes TypeScript validation with all required fields
