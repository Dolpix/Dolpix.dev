const NS = 'http://www.w3.org/2000/svg';
let defs = null;
let count = 0;

const node = (tag, attrs = {}) => {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
};

const holder = () => {
  if (defs) return defs;
  const svg = node('svg', { 'aria-hidden': 'true', width: 0, height: 0 });
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  defs = node('defs');
  svg.append(defs);
  document.body.append(svg);
  return defs;
};

export const createPixelFilter = () => {
  const id = `pixelate-${count++}`;
  const filter = node('filter', { id, x: 0, y: 0, width: 1, height: 1, 'color-interpolation-filters': 'sRGB' });
  const dot = node('feFlood', { width: 1, height: 1 });
  const cell = node('feComposite', { x: 0, y: 0 });
  const grid = node('feTile', { result: 'grid' });
  const pick = node('feComposite', { in: 'SourceGraphic', in2: 'grid', operator: 'in' });
  const grow = node('feMorphology', { operator: 'dilate' });
  filter.append(dot, cell, grid, pick, grow);
  holder().append(filter);

  const size = block => {
    const half = block / 2;
    dot.setAttribute('x', half);
    dot.setAttribute('y', half);
    cell.setAttribute('width', block);
    cell.setAttribute('height', block);
    grow.setAttribute('radius', half);
  };

  return { url: `url(#${id})`, size, remove: () => filter.remove() };
};
