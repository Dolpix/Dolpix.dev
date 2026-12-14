import { launch } from './throw.js';

const spread = range => (Math.random() * 2 - 1) * range;
const nearest = (value, step) => value - Math.round(value / step) * step;

export const createBody = (kind, shape, x, y, s) => {
  const shot = launch(x, y, s);
  return {
    kind,
    flip: shape.flip,
    radius: shape.reach * s.size,
    x: shot.x, y: shot.y, z: shot.z,
    vx: shot.vx, vy: shot.vy, vz: shot.vz,
    roll: shot.roll,
    angle: spread(Math.PI), spin: shot.roll[2],
    leanX: spread(Math.PI), leanY: spread(Math.PI), float: 0,
    phase: spread(Math.PI),
    wet: 0, ripple: 9,
    hold: null,
  };
};

const land = (body, s) => {
  body.wet = 1;
  body.ripple = 0;
  body.vz *= .35;
  body.vx *= s.landDrag;
  body.vy *= s.landDrag;
  body.leanX = nearest(body.leanX, body.flip);
  body.leanY = nearest(body.leanY, body.flip);
};

const sink = (body, dt, s) => {
  if (!body.wet) {
    body.vz -= s.gravity * dt;
    body.z += body.vz * dt;
    body.leanX += body.roll[0] * dt;
    body.leanY += body.roll[1] * dt;
    if (body.z <= 0) land(body, s);
    return;
  }
  body.vz += (-s.buoyancy * body.z - s.bobDamp * body.vz) * dt;
  body.z += body.vz * dt;
  body.ripple += dt;
};

const steer = (body, dt, flow, at, s) => {
  if (body.hold) {
    body.vx += ((body.hold.x - body.x) * s.spring - body.vx * s.springDamp) * dt;
    body.vy += ((body.hold.y - body.y) * s.spring - body.vy * s.springDamp) * dt;
  } else if (body.wet) {
    const ease = 1 - Math.exp(-dt * s.follow);
    body.vx += (flow[at] - body.vx) * ease;
    body.vy += (flow[at + 1] - body.vy) * ease;
  }
  if (body.wet) {
    body.spin += (flow[at + 2] - body.spin) * (1 - Math.exp(-dt * s.spinFollow));
    const speed = Math.hypot(body.vx, body.vy);
    if (speed > s.maxSpeed) {
      body.vx *= s.maxSpeed / speed;
      body.vy *= s.maxSpeed / speed;
    }
  }
  body.x += body.vx * dt;
  body.y += body.vy * dt;
  body.angle += body.spin * dt;
};

const clampLean = (value, s) => Math.max(-s.maxLean, Math.min(s.maxLean, value));

const pose = (body, dt, time, s) => {
  if (!body.wet) return;
  const ease = 1 - Math.exp(-dt * (body.ripple < 1.5 ? s.rightEase : s.leanEase));
  const aimX = clampLean(-body.vy * s.lean, s) + s.bob * Math.sin(time * 1.3 + body.phase);
  const aimY = clampLean(body.vx * s.lean, s) + s.bob * Math.cos(time * 1.1 + body.phase);
  body.leanX += (aimX - body.leanX) * ease;
  body.leanY += (aimY - body.leanY) * ease;
  body.float = s.size * s.bob * Math.sin(time * 1.7 + body.phase);
};

export const stepBody = (body, dt, time, flow, at, s) => {
  sink(body, dt, s);
  steer(body, dt, flow, at, s);
  pose(body, dt, time, s);
};
