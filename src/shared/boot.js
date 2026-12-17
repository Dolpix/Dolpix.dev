const HOLD = 160;
const CLOSE = 320;
const MAX_WAIT = 4500;

const capped = warm => Promise.race([
  Promise.allSettled(warm),
  new Promise(resolve => setTimeout(resolve, MAX_WAIT)),
]);

export const endBoot = (warm = []) => new Promise(resolve => {
  const boot = document.getElementById('boot');
  if (!boot) {
    resolve();
    return;
  }
  const done = () => {
    boot.remove();
    resolve();
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    done();
    return;
  }
  const held = new Promise(wake => setTimeout(wake, HOLD));
  Promise.all([held, capped(warm)]).then(() => {
    boot.classList.add('out');
    setTimeout(done, CLOSE);
  });
});
