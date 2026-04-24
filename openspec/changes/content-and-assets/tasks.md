## 1. Profile Photo

- [ ] 1.1 Provide and add profile photo to `public/assets/images/mario-profile.jpg` — square crop, professional look, under 200KB (MANUAL: user provides photo)
- [x] 1.2 Add `image` field to `HERO` constant in `lib/constants.ts` pointing to `/assets/images/mario-profile.jpg`
- [x] 1.3 Update `HeroSection.tsx` to render profile photo via `next/image` with `priority` and responsive sizing, with fallback placeholder div
- [x] 1.4 Update `AboutSection.tsx` to render profile photo via `next/image` beside bio text with responsive sizing

## 2. Attendance Project Assets & Links

- [ ] 2.1 Run attendance project locally and capture 2–3 clean screenshots (1280x800+ viewport, no browser chrome) saving to `public/assets/projects/attendance/` (MANUAL: user runs project and takes screenshots)
- [ ] 2.2 Record 1–2 minute Loom walkthrough of attendance system and add link to `PROJECTS.items[0].demo` in constants.ts (MANUAL: user records video)
- [ ] 2.3 Make attendance GitHub repo public and add URL to `PROJECTS.items[0].github` in constants.ts (MANUAL: user sets repo visibility)
- [x] 2.4 Update `PROJECTS.items[0].screenshot` in `lib/constants.ts` to point to `/assets/projects/attendance/screenshot-1.png`
- [x] 2.5 Update `PROJECTS.items[0].stack` in constants.ts with the actual tech stack used
- [x] 2.6 Add `screenshots` array field (optional) to `PROJECTS.items[0]` and render additional screenshots in ProjectCard if present
- [x] 2.7 Update `EXPERIENCE.items[0].year` with the actual year value

## 3. Project 2 — Freelance-Targeted Project

- [ ] 3.1 Decide on Project 2 type from master.md options: landing page, task manager with auth, or data dashboard (MANUAL: user decides)
- [ ] 3.2 Build Project 2 using Next.js + Tailwind + TypeScript + PostgreSQL (MANUAL: separate project, outside this repo)
- [ ] 3.3 Push Project 2 to a public GitHub repository with a README (MANUAL: user creates repo)
- [ ] 3.4 Capture Project 2 screenshots and save to `public/assets/projects/project-2/` (MANUAL: user takes screenshots)
- [ ] 3.5 Add Project 2 entry to `PROJECTS.items` in constants.ts with name, tagline, problemSolved, role, stack, screenshot, github, demo (if available), status
- [ ] 3.6 Verify Project 2 card renders correctly in ProjectsSection using GlassCard and ScrollReveal

## 4. Project 3 — Campus Assignment

- [ ] 4.1 Review existing campus projects and select the strongest one (MANUAL: user selects)
- [ ] 4.2 Capture Project 3 screenshots and save to `public/assets/projects/project-3/` (MANUAL: user takes screenshots)
- [ ] 4.3 Add Project 3 GitHub repo link or make repo public (MANUAL: user provides)
- [ ] 4.4 Add Project 3 entry to `PROJECTS.items` in constants.ts with `status: 'Academic Project'`
- [ ] 4.5 Verify Project 3 card renders correctly in ProjectsSection

## 5. Integration Verification

- [ ] 5.1 Verify `npm run build` passes with all updated constants and new images
- [ ] 5.2 Verify `npm run typecheck` passes
- [ ] 5.3 Test all project cards render with screenshots, links, and badges at mobile (375px) and desktop (1440px)
- [ ] 5.4 Update `docs/progress.md` — mark completed tasks in section 5.0