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
- CV: `/cv` is built from `src/data/site.ts`. After changing it, print that page to PDF (A4, no headers) over `public/mario-valentino-ardhana-cv.pdf`
- Link preview for the home page: `src/assets/card.png`
- Hero drawing: `src/scripts/landscape.js`

The scenery follows the time in Surakarta (WIB). Add `#pagi`, `#siang`, `#sore` or `#malam` to the URL and reload to preview each one.

Live at https://mariovalentino.vercel.app
