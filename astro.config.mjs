// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  fonts: [
    {
      provider: fontProviders.fontshare(),
      name: 'Gambetta',
      cssVariable: '--font-gambetta',
      weights: [400],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
