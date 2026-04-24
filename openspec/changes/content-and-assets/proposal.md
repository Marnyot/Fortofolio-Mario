## Why

The portfolio site is structurally complete (sections 1–4 done), but all content placeholders remain empty — no profile photo, no project screenshots, no demo links, no GitHub links. The site cannot launch or attract clients without real content filling those gaps. This change fills the content and asset voids in section 5 of progress.md, turning a skeleton into a launch-ready portfolio.

## What Changes

- Add profile photo to `public/assets/images/mario-profile.jpg` and integrate via `next/image` in HeroSection and AboutSection
- Capture and add attendance system screenshots to `public/assets/projects/attendance/` and wire them into PROJECTS constants
- Record a Loom demo walkthrough of the attendance system and add the link to PROJECTS constants
- Add the attendance system GitHub repo URL to PROJECTS constants (make repo public or ensure README exists)
- Build a freelance-targeted Project 2 (Next.js + Tailwind + TypeScript + PostgreSQL) — options: landing page, task manager, or data dashboard
- Select and add Project 3 (best campus assignment) with screenshots and GitHub link

## Capabilities

### New Capabilities
- `profile-photo`: Profile image asset, optimized via next/image, integrated into Hero and About sections
- `project-assets`: Screenshots, demo links, and GitHub URLs for all portfolio projects in constants.ts and public/assets
- `project-2`: Freelance-targeted project built with Next.js + Tailwind + TypeScript + PostgreSQL to showcase fullstack capability

### Modified Capabilities
- `PROJECTS` constant in `lib/constants.ts`: Add screenshot paths, GitHub links, demo links, and new project entries for Project 2 and Project 3

## Impact

- `lib/constants.ts` — PROJECTS and HERO objects updated with real content replacing empty strings
- `public/assets/images/` — new profile photo file
- `public/assets/projects/` — new screenshot subfolders and images
- `components/sections/HeroSection.tsx` — profile photo integration
- `components/sections/AboutSection.tsx` — profile photo integration
- `components/sections/ProjectsSection.tsx` — screenshots rendering, updated project cards
- External — new Next.js project repo for Project 2 needs to be created