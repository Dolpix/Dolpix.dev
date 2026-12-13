import { createMarble } from '../marble/index.js';

const PALETTE_KEYS = { Digit1: 'warden', Digit2: 'sumi', Digit3: 'tide' };

export const initMarbleBanner = canvas => {
  let marble = null;
  try {
    marble = createMarble(canvas);
  } catch (err) {
    console.warn('Marble shader failed', err);
  }
  if (!marble) return;

  window.addEventListener('keydown', e => {
    if (e.target !== document.body) return;
    const palette = PALETTE_KEYS[e.code];
    if (palette) marble.setPalette(palette);
  });
};
