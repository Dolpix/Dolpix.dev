export const startAtTop = () => {
  history.scrollRestoration = 'manual';
  const reset = () => {
    if (location.hash) return;
    document.documentElement.style.scrollBehavior = 'auto';
    scrollTo(0, 0);
    requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = ''; });
  };
  reset();
  addEventListener('load', reset);
  addEventListener('pageshow', reset);
};
