const EASE = 'cubic-bezier(.2, .8, .2, 1)';

export const swipe = (root, dir) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.animate(
    [{ transform: `translateX(${dir * 100}%)` }, { transform: 'translateX(0)' }],
    { duration: 420, easing: EASE },
  );
};
