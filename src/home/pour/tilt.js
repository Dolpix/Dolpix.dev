export const createTilt = (canvas, s) => {
  const target = canvas.parentElement;
  const aim = [0, 0], tilt = new Float32Array(2);

  target.addEventListener('pointermove', e => {
    const rect = canvas.getBoundingClientRect();
    aim[0] = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    aim[1] = 1 - ((e.clientY - rect.top) / rect.height) * 2;
  }, { passive: true });

  target.addEventListener('pointerleave', () => { aim[0] = aim[1] = 0; });

  const update = (dt, aimOverride) => {
    if (aimOverride) {
      aim[0] = Math.max(-1, Math.min(1, aimOverride[0]));
      aim[1] = Math.max(-1, Math.min(1, aimOverride[1]));
    }
    const ease = 1 - Math.exp(-dt * s.tiltEase);
    tilt[0] += (aim[0] - tilt[0]) * ease;
    tilt[1] += (aim[1] - tilt[1]) * ease;
    return tilt;
  };

  return { update };
};
