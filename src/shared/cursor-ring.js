const CLICKABLE = 'a[href], button:not(:disabled), [role="button"], label, select, summary, input:not([type="hidden"]):not(:disabled)';
const RADIUS = 18;

export const initCursorRing = svg => {
  if (!svg || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  ring.setAttribute('class', 'cursor-ring');
  ring.setAttribute('r', RADIUS);
  svg.append(ring);

  addEventListener('pointerover', e => {
    const hot = e.target.closest?.(CLICKABLE);
    svg.classList.toggle('hot', !!hot && !hot.closest('[inert]'));
  }, { passive: true });

  addEventListener('pointerdown', () => svg.classList.add('down'), { passive: true });
  addEventListener('pointerup', () => svg.classList.remove('down'), { passive: true });
  addEventListener('pointercancel', () => svg.classList.remove('down'), { passive: true });
  addEventListener('blur', () => svg.classList.remove('down'));
};
