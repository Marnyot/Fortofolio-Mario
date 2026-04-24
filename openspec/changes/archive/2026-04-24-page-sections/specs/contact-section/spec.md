## ADDED Requirements

### Requirement: ContactSection renders heading, subtext, form, and social links
The system SHALL provide a `ContactSection` client component at `components/sections/ContactSection.tsx` with section ID `contact`. It SHALL render content from the `CONTACT` constant: a SectionHeading, subtext, a contact form, and social links.

#### Scenario: Contact section renders all elements
- **WHEN** the ContactSection renders
- **THEN** it displays the heading "LET'S BUILD SOMETHING TOGETHER", subtext, a form with name/email/message fields, and social links for GitHub, LinkedIn, and Email

### Requirement: Contact form POSTs to Formspree endpoint
The contact form SHALL have three fields (name, email, message) and submit via POST to a Formspree endpoint. The Formspree form ID SHALL be a placeholder constant (e.g., `YOUR_FORM_ID`) with a TODO comment for the user to replace.

#### Scenario: Form submission to Formspree
- **WHEN** the user fills out the form and clicks submit
- **THEN** the form POSTs JSON data `{ name, email, message }` to `https://formspree.io/f/YOUR_FORM_ID`

#### Scenario: Form shows success message
- **WHEN** the Formspree POST returns a successful response
- **THEN** the form displays a success message: "Message sent! I'll get back to you soon."

#### Scenario: Form shows error message
- **WHEN** the Formspree POST fails
- **THEN** the form displays an error message: "Something went wrong. Please email me directly."

### Requirement: Social links render with lucide-react icons
Each item in `CONTACT.socials` SHALL render as a link with an icon from lucide-react (`Github`, `Linkedin`, `Mail`) based on the `icon` field.

#### Scenario: Social links with icons
- **WHEN** the ContactSection renders social links
- **THEN** each link shows the corresponding lucide icon next to the label text

### Requirement: ContactSection uses optional CubesBackground
The ContactSection SHALL render a CubesBackground with `opacity={0.08}` behind the form content.

#### Scenario: Subtle cubes background
- **WHEN** the ContactSection renders
- **THEN** a CubesBackground at 8% opacity is visible behind the form and social links

### Requirement: ContactSection is a client component
The `ContactSection` SHALL be marked with the `'use client'` directive because it uses form state and client components.

#### Scenario: Client directive present
- **WHEN** `components/sections/ContactSection.tsx` is read
- **THEN** the first line is `'use client'`