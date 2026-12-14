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

  setInterval(() => {
    flow.textContent = `T+${pad((pour?.time() ?? 0).toFixed(1), 6)}`;
    ptr.textContent = inside ? `X${unit(x)} Y${unit(y)}` : 'X---- Y----';
  }, 100);

  const showPalette = (index, name) => { pal.textContent = `${pad(index + 1, 2)} ${name}`; };

  return { showPalette };
};
