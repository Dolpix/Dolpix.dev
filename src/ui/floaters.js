const DESKTOP = '(hover: hover) and (pointer: fine)';
const REDUCED = '(prefers-reduced-motion: reduce)';

export const loadFloaters = pour => {
  if (!pour || !matchMedia(DESKTOP).matches || matchMedia(REDUCED).matches) return null;
  return import('../floaters/index.js');
};

export const initFloaters = (stage, code, pour, ready = Promise.resolve()) => {
  if (!stage || !code) return;
  Promise.all([code, ready])
    .then(([{ createFloaters }]) => createFloaters(stage, pour))
    .catch(err => console.warn('Floaters failed', err));
};
