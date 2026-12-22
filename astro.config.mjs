import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://runchengxie.github.io',
  base: '/personal-style',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
