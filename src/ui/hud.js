const pad = (value, width) => String(value).padStart(width, '0');
const unit = value => pad(Math.round(Math.min(1, Math.max(0, value)) * 1000), 4);

export const initHud = (stage, pour) => {
  const field = name => stage.querySelector(`[data-hud="${name}"]`);
  const flow = field('flow'), ptr = field('ptr'), pal = field('pal');
  let x = 0, y = 0, inside = false;

  stage.addEventListener('pointermove', e => {
    const rect = stage.getBoundingClientRect();
    x = (e.clientX - rect.left) / rect.width;
    y = (e.clientY - rect.top) / rect.height;
    inside = true;
  }, { passive: true });

  stage.addEventListener('pointerleave', () => { inside = false; });

  let seen = true;
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }).observe(stage);

  const write = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  setInterval(() => {
    if (!seen || document.hidden) return;
    write(flow, `T+${pad((pour?.time() ?? 0).toFixed(1), 6)}`);
    write(ptr, inside ? `X${unit(x)} Y${unit(y)}` : 'X---- Y----');
  }, 100);

  const showPalette = (index, name) => { pal.textContent = `${pad(index + 1, 2)} ${name}`; };

  return { showPalette };
};
