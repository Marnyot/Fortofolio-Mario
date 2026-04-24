## 1. GSAP Provider

- [x] 1.1 Create `components/animations/GSAPProvider.tsx` as a client component that registers `gsap.registerPlugin(ScrollTrigger)` on mount and renders `{children}` as a Fragment
- [x] 1.2 Import and wrap `{children}` with `<GSAPProvider>` inside `<body>` in `app/layout.tsx`

## 2. ScrollReveal Component

- [x] 2.1 Create `components/animations/ScrollReveal.tsx` as a client component with props: `children`, `y` (default 30), `delay` (default 0), `duration` (default 0.8), `start` (default 'top 85%')
- [x] 2.2 Implement ScrollReveal animation using `gsap.fromTo()` with ScrollTrigger, scoped via `gsap.context()` with cleanup on unmount

## 3. CubesBackground Component

- [x] 3.1 Create `components/animations/CubesBackground.tsx` as a client component that dynamically imports ReactBits `Cubes` with `ssr: false`
- [x] 3.2 Render Cubes in an absolutely positioned, pointer-events-none container with configurable `opacity` prop (default 0.1)

## 4. Verification

- [x] 4.1 Run `npm run build` and confirm no errors
- [x] 4.2 Run `npx tsc --noEmit` and confirm no TypeScript errors