const DESKTOP = '(hover: hover) and (pointer: fine)';
const REDUCED = '(prefers-reduced-motion: reduce)';

export const initFloaters = (stage, pour, ready = Promise.resolve()) => {
  if (!stage || !pour || !matchMedia(DESKTOP).matches || matchMedia(REDUCED).matches) return;
  Promise.all([import('../floaters/index.js'), ready])
    .then(([{ createFloaters }]) => createFloaters(stage, pour))
    .catch(err => console.warn('Floaters failed', err));
};
