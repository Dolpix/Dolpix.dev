import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { version } from './package.json';
import { buildNumber } from './build/build-number.js';

const [major, minor] = version.split('.');

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(`v${major}.${minor}.${buildNumber()}`),
  },
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        blog: resolve(import.meta.dirname, 'blog/index.html'),
        cv: resolve(import.meta.dirname, 'cv/index.html'),
      },
    },
  },
});
