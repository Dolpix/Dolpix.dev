const BLOCKS_ACROSS = 22;
const COVER = .55;
const FLASHES = [[70, 50], [40, 90], [110, 40], [50, 0]];
const SPEED_MIN = 60;
const SPEED_SPAN = 140;
const JITTER = 50;

const clamp = (v, max) => Math.min(Math.max(0, v), max);

export const createMosh = source => {
  const canvas = document.createElement('canvas');
  canvas.className = 'unknown-mosh';
  canvas.setAttribute('aria-hidden', 'true');
  const held = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const heldCtx = held.getContext('2d');
  let blocks = [], size = 1, timer = 0;

  const clear = () => ctx.clearRect(0, 0, canvas.width, canvas.height);

  const paint = k => {
    clear();
    const maxX = held.width - size, maxY = held.height - size;
    blocks.forEach(b => ctx.drawImage(held, clamp(b.x - b.dx * k, maxX), clamp(b.y - b.dy * k, maxY), size, size, b.x, b.y, size, size));
  };

  const flash = (i, flashes) => {
    if (i >= flashes.length) { clear(); timer = 0; return; }
    const [on, off] = flashes[i];
    paint((i % 2 ? .35 : 1) * (.15 + Math.random() * .25));
    timer = setTimeout(() => {
      clear();
      timer = setTimeout(() => flash(i + 1, flashes), off);
    }, on);
  };

  const capture = flashes => {
    const w = source.width, h = source.height;
    if (w < 4 || h < 4) return;
    canvas.width = held.width = w;
    canvas.height = held.height = h;
    heldCtx.drawImage(source, 0, 0);
    size = Math.max(8, Math.round(w / BLOCKS_ACROSS));
    const angle = Math.random() * Math.PI * 2;
    const speed = (SPEED_MIN + Math.random() * SPEED_SPAN) * w / 500;
    const vx = Math.cos(angle) * speed, vy = Math.sin(angle) * speed;
    blocks = [];
    for (let y = 0; y < h; y += size) {
      for (let x = 0; x < w; x += size) {
        if (Math.random() < COVER) blocks.push({ x, y, dx: vx + (Math.random() - .5) * JITTER, dy: vy + (Math.random() - .5) * JITTER });
      }
    }
    clearTimeout(timer);
    flash(0, flashes);
  };

  const hit = () => requestAnimationFrame(() => capture(FLASHES.slice(0, 2 + Math.floor(Math.random() * 3))));

  return { canvas, hit };
};
