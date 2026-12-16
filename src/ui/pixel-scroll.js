import { pixelIn } from './pixel-in.js';
import { transitionsOff } from './transitions.js';

const SHOW_AT = .15;
const STAGGER_MS = 80;

const watch = (el, delay) => {
  let run = 0, shown = false, timer = 0;
  el.classList.add('px-wait');

  const show = () => {
    shown = true;
    const id = ++run;
    timer = setTimeout(() => {
      el.classList.remove('px-wait');
      pixelIn(el, () => id !== run);
    }, delay);
  };

  const hide = () => {
    shown = false;
    run++;
    clearTimeout(timer);
    el.classList.add('px-wait');
  };

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) { if (shown) hide(); return; }
    if (!shown && entry.intersectionRatio >= SHOW_AT) show();
  }, { threshold: [0, SHOW_AT] }).observe(el);
};

export const initPixelScroll = groups => {
  if (transitionsOff()) return;
  groups.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => watch(el, i * STAGGER_MS));
  });
};
