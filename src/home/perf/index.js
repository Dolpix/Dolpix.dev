import { PERF } from './settings.js';
import { slowGpu } from './gpu.js';
import { forget } from './memory.js';
import { watchFrames } from './watchdog.js';

const forced = () => new URLSearchParams(location.search).get('still');

const reasonForStill = canvas => {
  forget();
  const flag = forced();
  if (flag === '0' || flag === 'watch') return '';
  if (flag !== null) return 'forced by ?still';
  return slowGpu(canvas);
};

export const checkPerf = canvas => {
  const reason = reasonForStill(canvas);
  if (reason) console.info(`Still mode: ${reason}`);

  const watch = (ready, onSlow, busy) => {
    if (reason || forced() === '0') return;
    ready.then(() => watchFrames(PERF, fps => {
      console.info(`Still mode: ran at ${fps.toFixed(1)} fps`);
      onSlow();
    }, busy));
  };

  return { still: !!reason, watch };
};
