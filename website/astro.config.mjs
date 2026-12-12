import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://0xhonour.dev',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory'
  }
});
