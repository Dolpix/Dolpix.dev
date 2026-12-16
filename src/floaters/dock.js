import { measureGlyph } from './glyph.js';

export const createDock = (stage, glyph, s, onLight) => {
  const spot = { x: 0, y: 0 };
  let size = 0, lit = false, grabbed = false;

  const locate = () => {
    const rect = stage.getBoundingClientRect();
    if (!rect.height) return;
    const ink = measureGlyph(glyph);
    spot.x = (ink.x - rect.left - rect.width / 2) / rect.height;
    spot.y = (rect.top + rect.height / 2 - ink.y) / rect.height;
    size = ink.size / rect.height;
  };

  const watch = new ResizeObserver(locate);
  watch.observe(stage);
  watch.observe(glyph);
  document.fonts?.ready.then(locate);
  locate();

  const light = on => {
    if (on === lit) return;
    lit = on;
    onLight(on);
  };

  const step = body => {
    if (!body?.wet || !size) return light(false);
    const gap = Math.hypot(body.x - spot.x, body.y - spot.y) / size;
    const dropped = grabbed && !body.hold;
    grabbed = !!body.hold && body.hold !== spot;
    if (dropped && gap < s.dockReach) body.hold = spot;
    light(!!body.hold && gap < s.dockLit);
  };

  return { step };
};
