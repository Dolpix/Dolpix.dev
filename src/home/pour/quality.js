export const createQuality = s => {
  let scale = 1, average = 1 / 60, since = 0, cooldown = 0, calm = 0;

  const tick = dt => {
    if (dt <= 0) return false;
    average += (Math.min(dt, .2) - average) * .06;
    cooldown = Math.max(0, cooldown - dt);
    if (cooldown > 0) return false;

    if (average > s.slowFrame) {
      since += dt;
      calm = 0;
      if (since > .8 && scale > s.minScale) return change(Math.max(s.minScale, scale * .8));
    } else {
      since = 0;
      calm = average < s.fastFrame ? calm + dt : 0;
      if (calm > 6 && scale < 1) return change(Math.min(1, scale * 1.15));
    }
    return false;
  };

  const change = next => {
    scale = next;
    since = calm = 0;
    cooldown = 2.5;
    average = 1 / 60;
    return true;
  };

  return { tick, scale: () => scale };
};
