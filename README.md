# Portfolio

Single-page portfolio built with Astro, Tailwind CSS and Lenis.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
```

- Content: `src/data/site.ts`
- Screenshots: `src/assets/projects/`
- Portrait for the About section: add `src/assets/portrait.jpg` (optional)
- Hero drawing: `src/scripts/landscape.js`

The scenery follows the time in Surakarta (WIB). Add `#pagi`, `#siang`, `#sore` or `#malam` to the URL and reload to preview each one.

If you deploy to Vercel, set the project's root directory to the repository root.
