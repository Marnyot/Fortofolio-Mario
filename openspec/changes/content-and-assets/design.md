## Context

The portfolio website (sections 1–4) is structurally complete — all components, animations, and page sections are built and passing typecheck. However, the site still contains placeholder content: empty strings for GitHub links, demo links, and project years; no profile photo; no project screenshots; only one project entry (attendance system) with missing assets. Section 5 of progress.md tracks all content and asset tasks that must be completed before launch.

The current `PROJECTS` constant in `lib/constants.ts` has a single project with `github: ''`, `demo: ''`, and `screenshot` pointing to a placeholder path. The `HERO` constant does not yet reference a profile photo. The `AboutSection` has no photo integration.

## Goals / Non-Goals

**Goals:**
- Add profile photo to the portfolio and render it in HeroSection and AboutSection via `next/image`
- Capture attendance system screenshots and integrate them into the ProjectsSection
- Add Loom demo link and GitHub repo link for the attendance project to constants.ts
- Add Project 2 (freelance-targeted) entry to the PROJECTS constant once the project exists
- Add Project 3 (best campus assignment) entry with screenshots and GitHub link
- Replace all TODO/empty-string placeholders in constants.ts with real content

**Non-Goals:**
- Building Project 2 from scratch — that is a separate project tracked outside this portfolio repo
- Recording the Loom video — that requires manual user action on localhost
- Taking the profile photo — requires Mario to provide the image
- Changing the component architecture or adding new animations

## Decisions

### D1: Profile photo handled via next/image with static import
Profile photo will be placed at `public/assets/images/mario-profile.jpg` and rendered using `next/image` with `priority` on the hero section for LCP optimization. The `HERO` constant will gain an `image` field pointing to the photo path. AboutSection will reuse the same image in a smaller size.

### D2: Project screenshots stored in public/assets/projects/<slug>/
Each project gets a `/public/assets/projects/<slug>/` directory with numbered screenshots. The `PROJECTS` constant `screenshot` field will reference the primary screenshot path. Additional screenshots can be added as an optional `screenshots` array.

### D3: Loom and GitHub links added directly to constants.ts
No new infrastructure needed — the existing `github` and `demo` string fields in the PROJECTS shape are already designed for this. Just fill in the actual URLs.

### D4: Project 2 and 3 entries added to PROJECTS constant
New project objects appended to the `items` array. If the project is not yet built (Project 2), it will be omitted until ready. Project 3 will be added once Mario selects the campus assignment.

### D5: Manual-action tasks tracked as prerequisites
Tasks requiring user action (photo, screenshots, Loom, repo link, building Project 2) are marked as prerequisites in tasks.md. The code changes (updating constants, adding image tags, wiring components) depend on the user providing assets first.

## Risks / Trade-offs

- **[Photo not provided]** → Hero and About sections can ship without the photo temporarily; layout must handle missing image gracefully with a fallback/placeholder div
- **[Attendance project is private]** → GitHub link cannot be shared until the repo is made public; `github` field stays empty string until resolved
- **[Project 2 not built]** → Cannot add to constants until the project exists; the site launches with 1–2 projects, which is acceptable per master.md
- **[Loom video not recorded]** → `demo` field stays empty; site still functions, just without walkthrough link
- **[Screenshot quality]** → Screenshots must be clean (no browser chrome, good resolution). A style guide note should specify 1280x800 minimum viewport for captures