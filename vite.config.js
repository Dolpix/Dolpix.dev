import { defineConfig } from 'vite';
import { version } from './package.json';
import { buildNumber } from './build/build-number.js';

const [major, minor] = version.split('.');

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(`v${major}.${minor}.${buildNumber()}`),
  },
});
