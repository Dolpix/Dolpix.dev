import { glyph } from '../sections/cipher.js';

const HOLD_MIN = 300;
const HOLD_SPAN = 600;
const RAPID_MS = 70;
const MAX_HITS = 3;
const SHARE = .45;

const any = list => list[Math.floor(Math.random() * list.length)];

export const initGlitch = panel => {
  const chars = [...panel.querySelectorAll('.mosaic em.g')];
  const groups = [...new Set(chars.map(el => el.parentElement))].map(parent => [...parent.querySelectorAll(':scope > em.g')]);
  if (!chars.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let seed = 1, timer = 0, visible = false;

  const swap = el => {
    const { ch, look } = glyph(seed++ * 3.7 + Math.random());
    el.textContent = ch;
    el.className = `g ${look}`;
    void el.offsetWidth;
    el.classList.add('g-in');
  };

  const hit = () => {
    const group = any(groups);
    const share = group.length > 3 ? group.filter(() => Math.random() < SHARE) : group;
    (share.length ? share : group).forEach(swap);
  };

  const burst = () => {
    const hits = 1 + Math.floor(Math.random() * MAX_HITS);
    panel.dispatchEvent(new Event('glitch-burst'));
    for (let i = 0; i < hits; i++) setTimeout(hit, i * RAPID_MS);
    timer = setTimeout(burst, hits * RAPID_MS + HOLD_MIN + Math.random() * HOLD_SPAN);
  };

  const start = () => { if (!timer) timer = setTimeout(burst, HOLD_MIN); };
  const stop = () => { clearTimeout(timer); timer = 0; };
  const sync = () => (visible && panel.classList.contains('open') && !document.hidden ? start() : stop());

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio > 0; sync(); }, { threshold: [0, .05] }).observe(panel);
  new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', sync);
};
