// @ts-check (jop)
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  vite: {
    base: './tpw1a',
  },
  site: 'https://y2uko.github.io',
  base: '/tpw1a',
});
