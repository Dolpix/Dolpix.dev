export const entryOver = () => new Promise(resolve => {
  const root = document.documentElement;
  if (!root.classList.contains('entry')) return resolve();
  const watch = new MutationObserver(() => {
    if (root.classList.contains('entry')) return;
    watch.disconnect();
    resolve();
  });
  watch.observe(root, { attributes: true, attributeFilter: ['class'] });
});
