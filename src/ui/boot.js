const HOLD = 160;
const CLOSE = 320;

export const endBoot = () => new Promise(resolve => {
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
  setTimeout(() => {
    boot.classList.add('out');
    setTimeout(done, CLOSE);
  }, HOLD);
});
