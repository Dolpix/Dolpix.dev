import { pixelIn } from './pixel-in.js';
import { transitionsOff } from './transitions.js';

const BLOCK = 40;

export const initPixelTabs = deck => {
  if (!deck || transitionsOff()) return;
  deck.querySelectorAll('.panel').forEach(panel => {
    const mosaic = panel.querySelector('.mosaic');
    let open = panel.classList.contains('open');
    let run = 0;
    new MutationObserver(() => {
      const now = panel.classList.contains('open');
      if (now === open) return;
      open = now;
      const id = ++run;
      if (now && !panel.classList.contains('px-wait')) pixelIn(mosaic, () => id !== run, BLOCK);
    }).observe(panel, { attributes: true, attributeFilter: ['class'] });
  });
};
