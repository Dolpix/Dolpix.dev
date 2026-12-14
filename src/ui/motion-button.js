import { motionNeedsPermission, requestMotion } from '../pour/gyro.js';

export const initMotionButton = button => {
  if (!button || !matchMedia('(pointer: coarse)').matches || !motionNeedsPermission()) return;

  const hide = () => {
    button.hidden = true;
    removeEventListener('deviceorientation', onData);
  };

  const onData = e => { if (e.beta != null) hide(); };
  addEventListener('deviceorientation', onData);
  setTimeout(() => { if (!button.disabled) button.hidden = false; }, 700);

  button.addEventListener('click', async () => {
    if (await requestMotion()) {
      hide();
      return;
    }
    button.textContent = 'Motion blocked';
    button.disabled = true;
  });
};
