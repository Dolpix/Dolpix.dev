const HEAD = 8;
const TAIL = .55;
const FOLLOW = 16;
const MAX_LAG = 30;
const f = value => value.toFixed(2);

const STEP = 1.5;

const dot = (x, y, r) => `M${f(x + r)} ${f(y)}A${f(r)} ${f(r)} 0 1 1 ${f(x - r)} ${f(y)}A${f(r)} ${f(r)} 0 1 1 ${f(x + r)} ${f(y)}Z`;

const along = (points, length) => {
  const out = [[0, 0]];
  let walked = 0, next = STEP;
  for (let i = 1; i < points.length && walked < length; i++) {
    const [ax, ay] = points[i - 1], [bx, by] = points[i];
    const seg = Math.hypot(bx - ax, by - ay);
    while (seg > 0 && next <= walked + seg && next <= length) {
      const t = (next - walked) / seg;
      out.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
      next += STEP;
    }
    walked += seg;
  }
  return out;
};

const trail = (points, length) => {
  const end = HEAD * (1 - (1 - TAIL) * Math.min(1, length / MAX_LAG));
  const steps = along(points, length);
  const last = Math.max(1, steps.length - 1);
  return steps.map(([x, y], i) => dot(x, y, HEAD + (end - HEAD) * i / last)).join('');
};

export const initCursor = svg => {
  if (!svg || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const path = svg.querySelector('path');
  const mouse = { x: 0, y: 0 }, tail = { x: 0, y: 0 };
  const history = [];
  let running = false, placed = false, last = 0;

  const remember = () => {
    history.unshift([mouse.x, mouse.y]);
    let total = 0;
    for (let i = 1; i < history.length; i++) {
      total += Math.hypot(history[i][0] - history[i - 1][0], history[i][1] - history[i - 1][1]);
      if (total > MAX_LAG * 2) { history.length = i + 1; break; }
    }
  };

  const draw = () => {
    const d = Math.hypot(tail.x - mouse.x, tail.y - mouse.y);
    const points = [[0, 0], ...history.map(([x, y]) => [x - mouse.x, y - mouse.y])];
    svg.style.transform = `translate(${f(mouse.x)}px, ${f(mouse.y)}px)`;
    path.setAttribute('d', trail(points, d));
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
    remember();
    svg.classList.add('on');
    draw();
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => svg.classList.remove('on'));
};
