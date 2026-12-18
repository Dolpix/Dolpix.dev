export const createInput = (stage, bodies, s) => {
  const root = document.documentElement;
  let held = null, grip = null;

  const read = e => {
    const rect = stage.getBoundingClientRect();
    return [
      (e.clientX - rect.left - rect.width / 2) / rect.height,
      (rect.top + rect.height / 2 - e.clientY) / rect.height,
    ];
  };

  const hitAt = (e, touch) => {
    if (e.target.closest('a, button')) return null;
    const [x, y] = read(e);
    return bodies.at(x, y, touch ? s.fingerReach : 1);
  };

  const release = () => {
    if (!held) return;
    held.hold = null;
    held = null;
    root.classList.remove('floater-grab');
  };

  stage.addEventListener('touchstart', e => {
    if (e.touches.length === 1 && hitAt(e.touches[0], true)) e.preventDefault();
  }, { passive: false });

  stage.addEventListener('pointerdown', e => {
    const touch = e.pointerType === 'touch';
    if ((!touch && e.button !== 0) || held) return;
    const hit = hitAt(e, touch);
    if (!hit) return;
    e.preventDefault();
    const [x, y] = read(e);
    held = hit;
    grip = [hit.x - x, hit.y - y];
    held.hold = { x: hit.x, y: hit.y };
    stage.setPointerCapture(e.pointerId);
    root.classList.add('floater-grab');
  });

  stage.addEventListener('pointermove', e => {
    const [x, y] = read(e);
    if (held) {
      held.hold.x = x + grip[0];
      held.hold.y = y + grip[1];
      return;
    }
    if (e.pointerType !== 'touch') root.classList.toggle('floater-hover', !!bodies.at(x, y));
  }, { passive: true });

  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  stage.addEventListener('pointerleave', () => root.classList.remove('floater-hover'));
};
