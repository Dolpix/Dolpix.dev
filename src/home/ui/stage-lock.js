export const lockStageHeight = stage => {
  if (!stage || !matchMedia('(pointer: coarse)').matches) return;
  let width = 0;

  const lock = () => {
    if (innerWidth === width) return;
    width = innerWidth;
    stage.style.height = '';
    stage.style.height = `${Math.round(stage.getBoundingClientRect().height)}px`;
  };

  lock();
  addEventListener('resize', lock, { passive: true });
};
