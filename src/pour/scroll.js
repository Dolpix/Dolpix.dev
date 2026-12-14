export const createScroll = s => {
  let last = window.scrollY, speed = 0, phase = 0;

  const update = dt => {
    if (dt <= 0) return [0, phase];
    const now = window.scrollY;
    const raw = (now - last) / dt / window.innerHeight;
    last = now;
    speed += (raw - speed) * (1 - Math.exp(-dt * 18));
    const push = Math.max(-s.sloshMax, Math.min(s.sloshMax, speed * s.sloshGain));
    phase += dt * (1.5 + Math.abs(push) * 4);
    return [push, phase];
  };

  return { update };
};
