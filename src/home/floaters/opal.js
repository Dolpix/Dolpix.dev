import { initPourBanner } from '../ui/pour-banner.js';
import { LOOK } from '../ui/spine-pour.js';
import { liquidShades } from '../ui/liquid-shades.js';
import { measureGlyph } from './glyph.js';

const PEARL = '#ecebe6';
const SVG = 'http://www.w3.org/2000/svg';
const CLIP = 'opal-o-clip';

const makeClip = letter => {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'opal-clip');
  svg.setAttribute('aria-hidden', 'true');
  const clip = document.createElementNS(SVG, 'clipPath');
  clip.id = CLIP;
  const text = document.createElementNS(SVG, 'text');
  text.textContent = letter;
  clip.append(text);
  svg.append(clip);
  document.body.append(svg);
  return text;
};

export const createOpal = (glyph, s) => {
  const letter = glyph.textContent;
  let pour = null, text = null, rest = 0, tried = false;

  const fit = () => {
    const style = getComputedStyle(glyph);
    Object.assign(text.style, {
      fontFamily: style.fontFamily,
      fontWeight: style.fontWeight,
      fontSize: style.fontSize,
      fontStretch: style.fontStretch,
      fontVariationSettings: style.fontVariationSettings,
    });
    text.setAttribute('y', measureGlyph(glyph).ascent);
  };

  const build = () => {
    tried = true;
    const canvas = document.createElement('canvas');
    canvas.className = 'opal-pour';
    canvas.setAttribute('aria-hidden', 'true');
    glyph.append(canvas);
    text = makeClip(letter);
    fit();
    new ResizeObserver(fit).observe(glyph);
    pour = initPourBanner(canvas, {
      ...LOOK,
      simHeight: 256,
      warp: 2,
      held: true,
      spreadTime: s.opalTime,
      palette: liquidShades(PEARL),
    });
    if (!pour) canvas.remove();
  };

  const show = on => {
    if (on && !tried) build();
    if (!pour) return;
    clearTimeout(rest);
    if (on) {
      glyph.classList.add('lit');
      pour.reveal();
      return;
    }
    pour.retract();
    rest = setTimeout(() => glyph.classList.remove('lit'), s.opalTime * 1000);
  };

  return { show };
};
