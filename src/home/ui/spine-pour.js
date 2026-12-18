import { initPourBanner } from './pour-banner.js';
import { liquidShades } from './liquid-shades.js';

export const LOOK = {
  maxDpr: 2,
  fps: 40,
  cells: .9,
  cellSize: .7,
  lace: .6,
  rings: .5,
  swirl: .7,
  speed: .3,
  glare: .45,
  irid: .25,
  glitter: 0,
  minScale: 1,
  simHeight: 900,
  warp: 1,
  tilt: 0,
  phone: { simHeight: 64, warp: 2 },
};

const colorOf = spine => {
  const style = getComputedStyle(spine);
  return (style.getPropertyValue('--fill') || style.getPropertyValue('--c')).trim();
};

export const initSpinePour = deck => {
  const panels = [...(deck?.querySelectorAll('.panel') ?? [])];
  const first = panels.find(p => p.classList.contains('open')) ?? panels[0];
  if (!first) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'spine-pour';
  canvas.setAttribute('aria-hidden', 'true');
  first.querySelector('.spine').prepend(canvas);
  const pour = initPourBanner(canvas, { ...LOOK, palette: liquidShades(colorOf(first.querySelector('.spine'))), onFail: () => stop() });
  if (!pour) { canvas.remove(); return; }
  deck.classList.add('liquid');

  const move = panel => {
    const spine = panel.querySelector('.spine');
    if (canvas.parentElement === spine) return;
    pour.setPalette(liquidShades(colorOf(spine)));
    spine.prepend(canvas);
    canvas.classList.remove('in');
    void canvas.offsetWidth;
    canvas.classList.add('in');
  };

  const watch = new MutationObserver(() => {
    const open = panels.find(p => p.classList.contains('open'));
    if (open) move(open);
  });
  panels.forEach(p => watch.observe(p, { attributes: true, attributeFilter: ['class'] }));

  const stop = () => {
    watch.disconnect();
    pour.stop();
    canvas.remove();
    deck.classList.remove('liquid');
  };

  return { stop, warm: pour.warm, adapting: pour.adapting };
};
