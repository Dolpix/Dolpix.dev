export const startLoop = (canvas, fps, draw) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const step = 1000 / fps;
  let visible = true;
  let last = 0;
  let stopped = false;

  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  seen.observe(canvas);

  const shown = () => visible && !document.hidden && (canvas.checkVisibility?.({ opacityProperty: true }) ?? true);

  const frame = t => {
    if (stopped) return;
    requestAnimationFrame(frame);
    if (!shown()) { last = t; return; }
    if (t - last < step - 1) return;
    const dt = Math.min(.1, (t - last) / 1000);
    last = t;
    draw(reduced ? 0 : dt, reduced);
  };
  requestAnimationFrame(frame);

  return () => {
    stopped = true;
    seen.disconnect();
  };
};
