// @ts-check (jop)
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  vite: {
    base: './',
  },
  site: 'https://y2uko.github.io/tpw1a',
});