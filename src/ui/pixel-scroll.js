import { pixelIn } from './pixel-in.js';
import { transitionsOff } from './transitions.js';

const SHOW_AT = .15;
const STAGGER_MS = 80;

const watch = (el, delay) => {
  el.classList.add('px-wait');

  const seen = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < SHOW_AT) return;
    seen.disconnect();
    setTimeout(() => {
      el.classList.remove('px-wait');
      pixelIn(el, () => false);
    }, delay);
  }, { threshold: SHOW_AT });
  seen.observe(el);
};

export const initPixelScroll = groups => {
  if (transitionsOff()) return;
  groups.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => watch(el, i * STAGGER_MS));
  });
};
