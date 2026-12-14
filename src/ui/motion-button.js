import { motionNeedsPermission, requestMotion } from '../pour/gyro.js';

export const initMotionButton = button => {
  if (!button || !matchMedia('(pointer: coarse)').matches || !motionNeedsPermission()) return;
  button.hidden = false;

  button.addEventListener('click', async () => {
    const granted = await requestMotion();
    if (granted) {
      button.hidden = true;
      return;
    }
    button.textContent = 'Motion blocked';
    button.disabled = true;
  });
};
