import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { version } from './package.json';
import { buildNumber } from './build/build-number.js';

const [major, minor] = version.split('.');
const here = path => resolve(import.meta.dirname, path);

export default defineConfig({
  root: 'pages',
  publicDir: '../assets',
  resolve: {
    alias: { '/src': here('src') },
  },
  define: {
    __APP_VERSION__: JSON.stringify(`v${major}.${minor}.${buildNumber()}`),
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        main: here('pages/index.html'),
        blog: here('pages/blog/index.html'),
        cv: here('pages/cv/index.html'),
      },
    },
  },
});
