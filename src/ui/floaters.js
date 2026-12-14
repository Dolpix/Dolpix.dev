const DESKTOP = '(hover: hover) and (pointer: fine)';
const REDUCED = '(prefers-reduced-motion: reduce)';

export const initFloaters = (stage, pour) => {
  if (!stage || !pour || !matchMedia(DESKTOP).matches || matchMedia(REDUCED).matches) return;
  import('../floaters/index.js')
    .then(({ createFloaters }) => createFloaters(stage, pour))
    .catch(err => console.warn('Floaters failed', err));
};
