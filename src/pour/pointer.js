export const createPointer = canvas => {
  const target = canvas.parentElement;
  let current = null, previous = null;

  const read = e => {
    const rect = canvas.getBoundingClientRect();
    return [
      (e.clientX - rect.left - rect.width / 2) / rect.height,
      (rect.top + rect.height / 2 - e.clientY) / rect.height,
    ];
  };

  target.addEventListener('pointermove', e => { current = read(e); }, { passive: true });
  target.addEventListener('pointerleave', () => { current = previous = null; });

  const stroke = () => {
    const from = previous, to = current;
    previous = current;
    if (!from || !to || (from[0] === to[0] && from[1] === to[1])) return null;
    return [from[0], from[1], to[0], to[1]];
  };

  return { stroke };
};
