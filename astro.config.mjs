import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://migotour.com',
  // Local + Cloudflare: "/"; GitHub Pages preview: "/<repo>/"
  base: BASE_PATH,
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
