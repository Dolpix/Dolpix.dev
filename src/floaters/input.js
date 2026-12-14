export const createInput = (stage, bodies) => {
  const root = document.documentElement;
  let held = null, grip = null;

  const read = e => {
    const rect = stage.getBoundingClientRect();
    return [
      (e.clientX - rect.left - rect.width / 2) / rect.height,
      (rect.top + rect.height / 2 - e.clientY) / rect.height,
    ];
  };

  const release = () => {
    if (!held) return;
    held.hold = null;
    held = null;
    root.classList.remove('floater-grab');
  };

  stage.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.pointerType === 'touch' || e.target.closest('a, button')) return;
    const [x, y] = read(e);
    const hit = bodies.at(x, y);
    if (!hit) return;
    e.preventDefault();
    held = hit;
    grip = [hit.x - x, hit.y - y];
    held.hold = { x: hit.x, y: hit.y };
    stage.setPointerCapture(e.pointerId);
    root.classList.add('floater-grab');
  });

  stage.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const [x, y] = read(e);
    if (held) {
      held.hold.x = x + grip[0];
      held.hold.y = y + grip[1];
      return;
    }
    root.classList.toggle('floater-hover', !!bodies.at(x, y));
  }, { passive: true });

  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  stage.addEventListener('pointerleave', () => root.classList.remove('floater-hover'));
};
