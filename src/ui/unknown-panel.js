import { initPourBanner } from './pour-banner.js';
import { createPixelFilter } from './pixelate.js';
import { initGlitch } from './glitch.js';
import { createMosh } from './mosh.js';
import { LOOK } from './spine-pour.js';
import { liquidShades } from './liquid-shades.js';

const SLIDE_MS = 550;
const MOSH_GAP = 3500;
const MOSH_CHANCE = .45;

const PEARL = '#ecebe6';

const pixel = (name, block) => {
  const filter = createPixelFilter();
  filter.size(block);
  document.documentElement.style.setProperty(name, filter.url);
};

export const initUnknownPanel = (deck, live) => {
  const mosaic = deck?.querySelector('.classified > .mosaic');
  if (!mosaic) return;
  pixel('--px-coarse', 8);
  pixel('--px-fine', 4);
  const canvas = document.createElement('canvas');
  canvas.className = 'unknown-pour';
  canvas.setAttribute('aria-hidden', 'true');
  const mosh = createMosh(canvas);
  mosaic.prepend(canvas, mosh.canvas);
  const panel = mosaic.parentElement;
  const show = on => { canvas.hidden = mosh.canvas.hidden = !on; };
  let timer = 0;
  const sync = () => {
    clearTimeout(timer);
    if (panel.classList.contains('open')) show(true);
    else timer = setTimeout(() => show(panel.classList.contains('open')), SLIDE_MS);
  };
  show(panel.classList.contains('open'));
  let last = 0, pour = null;
  panel.addEventListener('glitch-burst', () => {
    const now = performance.now();
    if (!pour?.ready() || now - last < MOSH_GAP || Math.random() > MOSH_CHANCE) return;
    last = now;
    mosh.hit();
  });
  new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
  if (live) pour = initPourBanner(canvas, { ...LOOK, simHeight: 256, warp: 2, keepFrame: true, palette: liquidShades(PEARL) });
  initGlitch(panel);
  return pour?.warm;
};
