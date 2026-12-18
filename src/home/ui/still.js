import { checkPerf } from '../perf/index.js';

const goStill = () => document.documentElement.classList.add('still');

export const initStill = canvas => {
  const perf = checkPerf(canvas);
  if (perf.still) goStill();

  const watch = (ready, sims) => perf.watch(ready, () => {
    goStill();
    sims.forEach(sim => sim?.stop());
  }, () => sims.some(sim => sim?.adapting?.()));

  return { active: perf.still, watch, show: goStill };
};
