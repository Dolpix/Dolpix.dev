const HEAD = 8;
const TAIL = .55;
const FOLLOW = 16;
const MAX_LAG = 30;
const f = value => value.toFixed(2);

const circle = r => `M${f(r)} 0A${f(r)} ${f(r)} 0 1 1 ${f(-r)} 0A${f(r)} ${f(r)} 0 1 1 ${f(r)} 0Z`;

const trail = (R, r, bx, by, d) => {
  const ux = bx / d, uy = by / d;
  const c = (R - r) / d, n = Math.sqrt(1 - c * c);
  const side = (radius, ox, oy, sign) => [
    ox + radius * (c * ux - sign * n * uy),
    oy + radius * (c * uy + sign * n * ux),
  ];
  const p1 = side(R, 0, 0, 1), p2 = side(R, 0, 0, -1);
  const q1 = side(r, bx, by, 1), q2 = side(r, bx, by, -1);
  return `M${f(p1[0])} ${f(p1[1])}L${f(q1[0])} ${f(q1[1])}A${f(r)} ${f(r)} 0 0 0 ${f(q2[0])} ${f(q2[1])}L${f(p2[0])} ${f(p2[1])}A${f(R)} ${f(R)} 0 1 0 ${f(p1[0])} ${f(p1[1])}Z`;
};

export const initCursor = svg => {
  if (!svg || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const path = svg.querySelector('path');
  const mouse = { x: 0, y: 0 }, tail = { x: 0, y: 0 };
  let running = false, placed = false, last = 0;

  const draw = () => {
    const bx = tail.x - mouse.x, by = tail.y - mouse.y;
    const d = Math.hypot(bx, by);
    const r = HEAD * (1 - (1 - TAIL) * Math.min(1, d / MAX_LAG));
    svg.style.transform = `translate(${f(mouse.x)}px, ${f(mouse.y)}px)`;
    path.setAttribute('d', d > HEAD - r + .5 ? trail(HEAD, r, bx, by, d) : circle(HEAD));
    return d;
  };

  const frame = t => {
    const dt = Math.min(.05, (t - last) / 1000);
    last = t;
    const ease = 1 - Math.exp(-dt * FOLLOW);
    tail.x += (mouse.x - tail.x) * ease;
    tail.y += (mouse.y - tail.y) * ease;
    const lag = Math.hypot(tail.x - mouse.x, tail.y - mouse.y);
    if (lag > MAX_LAG) {
      tail.x = mouse.x + (tail.x - mouse.x) * MAX_LAG / lag;
      tail.y = mouse.y + (tail.y - mouse.y) * MAX_LAG / lag;
    }
    running = draw() > .1;
    if (running) requestAnimationFrame(frame);
  };

  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!placed) {
      placed = true;
      tail.x = mouse.x;
      tail.y = mouse.y;
      document.documentElement.classList.add('liquid-cursor');
    }
    svg.classList.add('on');
    draw();
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => svg.classList.remove('on'));
};
