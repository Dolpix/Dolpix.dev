import { createPixelFilter } from './pixelate.js';
import { onPhone } from '../perf/phone.js';

const STEPS = 7;
const STEP_MS = 60;
const MAX_BLOCK = 48;
const MIN_BLOCK = 6;

const blocks = (el, start) => {
  const rect = el.getBoundingClientRect();
  const from = start ?? Math.max(MIN_BLOCK, Math.min(MAX_BLOCK, Math.min(rect.width, rect.height) / 3));
  const sizes = [];
  for (let i = 0; i < STEPS; i++) {
    const size = Math.max(2, 2 * Math.round(from * Math.pow(2 / from, i / (STEPS - 1)) / 2));
    if (sizes[sizes.length - 1] !== size) sizes.push(size);
  }
  return sizes;
};

export const pixelIn = (el, skipped, start) => new Promise(resolve => {
  if (onPhone()) {
    el.classList.add('entry-in');
    resolve();
    return;
  }
  const sizes = blocks(el, start);
  const filter = createPixelFilter();
  let i = 0;
  el.classList.add('entry-in');

  const end = () => {
    el.style.filter = '';
    el.style.opacity = '';
    filter.remove();
    resolve();
  };

  const tick = () => {
    if (skipped() || i >= sizes.length) return end();
    filter.size(sizes[i]);
    el.style.filter = filter.url;
    el.style.opacity = Math.min(1, .4 + i * .3);
    i++;
    setTimeout(tick, STEP_MS);
  };

  tick();
});
