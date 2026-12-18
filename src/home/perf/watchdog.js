export const watchFrames = (s, onSlow, busy = () => false) => {
  let last = 0, average = 1 / 60, slowFor = 0, warm = 0, done = false;

  const frame = t => {
    if (done) return;
    requestAnimationFrame(frame);
    const dt = last ? (t - last) / 1000 : 0;
    last = t;
    if (!dt || dt > s.hitch || document.hidden || !document.hasFocus()) return;
    warm += dt;
    average += (dt - average) * .1;
    if (warm < s.warmup) return;
    slowFor = average > 1 / s.minFps && !busy() ? slowFor + dt : 0;
    if (slowFor < s.patience) return;
    done = true;
    onSlow(1 / average);
  };
  requestAnimationFrame(frame);

  return () => { done = true; };
};
