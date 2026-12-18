import { createBodyData, MAX_BODIES } from '../pour/bodies.js';
import { createBody, stepBody } from './body.js';
import { keepInside, separate } from './collide.js';

const MAX_STEP = 1 / 30;

export const createBodies = s => {
  const list = [];
  const data = createBodyData();
  let time = 0;

  const pack = (body, at) => {
    data.place.set([body.x, body.y, body.radius, body.angle], at);
    data.move.set([body.vx, body.vy, body.spin, body.wet], at);
    data.state.set([body.kind, body.ripple, s.size, Math.max(0, body.z)], at);
  };

  const step = (frameDt, flow, aspect) => {
    const dt = Math.min(MAX_STEP, frameDt);
    time += dt;
    list.forEach((body, i) => stepBody(body, dt, time, flow, i * 4, s));
    list.forEach((a, i) => {
      for (let j = i + 1; j < list.length; j++) {
        if (a.wet && list[j].wet) separate(a, list[j], s.bounce);
      }
    });
    list.forEach((body, i) => {
      if (body.wet) keepInside(body, aspect, s.bounce, s.spill);
      pack(body, i * 4);
    });
    data.count = list.length;
    return data;
  };

  const add = (shape, x, y) => {
    if (list.length >= MAX_BODIES) return null;
    const body = createBody(list.length, shape, x, y, s);
    list.push(body);
    return body;
  };

  const at = (x, y, reach = 1) => list.findLast(body => body.wet && Math.hypot(body.x - x, body.y - y) < body.radius * reach) ?? null;

  return { step, add, at, list, count: () => list.length };
};
