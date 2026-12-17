const bounceWall = (body, axis, speed, limit, bounce) => {
  if (Math.abs(body[axis]) <= limit) return;
  body[axis] = Math.sign(body[axis]) * limit;
  body[speed] *= -bounce;
};

export const keepInside = (body, aspect, bounce, spill) => {
  const inset = body.radius * (1 - spill);
  bounceWall(body, 'x', 'vx', aspect / 2 - inset, bounce);
  bounceWall(body, 'y', 'vy', .5 - inset, bounce);
};

export const separate = (a, b, bounce) => {
  const dx = b.x - a.x, dy = b.y - a.y;
  const gap = Math.hypot(dx, dy), reach = a.radius + b.radius;
  if (gap >= reach || gap < 1e-6) return;
  const nx = dx / gap, ny = dy / gap, push = (reach - gap) / 2;
  a.x -= nx * push;
  a.y -= ny * push;
  b.x += nx * push;
  b.y += ny * push;
  const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (closing >= 0) return;
  const kick = closing * (1 + bounce) / 2;
  a.vx += nx * kick;
  a.vy += ny * kick;
  b.vx -= nx * kick;
  b.vy -= ny * kick;
};
