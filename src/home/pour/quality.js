const HELPED = .92;
const RECENT_MS = 500;
const CAP_FRAME = 1 / 15;

export const createQuality = s => {
  let scale = 1, average = 1 / 60, since = 0, cooldown = 0, calm = 0;
  let floor = s.minScale, undo = null, seen = 0, total = 0, frames = 0;

  const mean = () => (frames ? total / frames : 0);

  const change = next => {
    scale = next;
    since = calm = total = frames = 0;
    cooldown = s.settleTime;
    average = 1 / 60;
    return true;
  };

  const drop = () => {
    undo = { scale, mean: mean() };
    return change(Math.max(floor, scale * .8));
  };

  const judge = () => {
    const last = undo;
    undo = null;
    if (!last || last.mean > CAP_FRAME || mean() < last.mean * HELPED) return false;
    floor = last.scale;
    return change(last.scale);
  };

  const tick = dt => {
    if (dt <= 0) return false;
    seen = performance.now();
    total += Math.min(dt, .2);
    frames++;
    average += (Math.min(dt, .2) - average) * .06;
    cooldown = Math.max(0, cooldown - dt);
    if (cooldown > 0) return false;
    if (judge()) return true;

    if (average > s.slowFrame) {
      since += dt;
      calm = 0;
      if (since > .8 && scale > floor) return drop();
    } else {
      since = 0;
      calm = average < s.fastFrame ? calm + dt : 0;
      if (calm > s.regrowAfter && scale < 1) return change(Math.min(1, scale * 1.15));
    }
    return false;
  };

  return { tick, scale: () => scale, adapting: () => performance.now() - seen < RECENT_MS && (scale > floor || !!undo) };
};
