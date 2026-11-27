// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://example.com', // dominio provisional
  vite: { plugins: [tailwindcss()] },
});
