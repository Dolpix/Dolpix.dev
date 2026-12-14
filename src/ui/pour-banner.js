import { createPour } from '../pour/index.js';

export const initPourBanner = (canvas, options) => {
  try {
    return createPour(canvas, options);
  } catch (err) {
    console.warn('Pour shader failed', err);
    return null;
  }
};
