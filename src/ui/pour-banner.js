import { createPour } from '../pour/index.js';

export const initPourBanner = canvas => {
  try {
    return createPour(canvas);
  } catch (err) {
    console.warn('Pour shader failed', err);
    return null;
  }
};
