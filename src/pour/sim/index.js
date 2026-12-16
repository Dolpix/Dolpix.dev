import { pickFormats } from './formats.js';
import { createSingle, createSwap } from './buffers.js';
import { createPasses } from './passes.js';
import { createProbe } from './probe.js';
import { setBodies } from '../bodies.js';

const MAX_STEP = 1 / 30;

export const createSim = (gl, s, programs) => {
  const formats = pickFormats(gl);
  if (!formats) return null;

  const passes = createPasses(gl, programs);
  const velocity = createSwap(gl, formats.velocity);
  const pressure = createSwap(gl, formats.scalar);
  const divergence = createSingle(gl, formats.scalar);
  const offset = createSwap(gl, formats.offset);
  const probe = createProbe(gl, passes, formats.offset);
  let width = 0, height = 0;

  const resize = (pixelWidth, pixelHeight) => {
    const nextHeight = Math.max(2, Math.min(s.simHeight, pixelHeight));
    const nextWidth = Math.max(2, Math.round(nextHeight * pixelWidth / pixelHeight));
    if (nextWidth === width && nextHeight === height) return;
    width = nextWidth;
    height = nextHeight;
    [velocity, pressure, divergence, offset].forEach(buffer => buffer.resize(width, height));
  };

  const stir = (dt, frameDt, stroke, slosh, grav, bodies) => {
    const u = passes.prepare('velocity');
    setBodies(gl, u, bodies);
    gl.uniform3f(u('uGrav'), grav.force[0], grav.force[1], grav.spin);
    gl.uniform2f(u('uSlosh'), slosh[0], slosh[1]);
    gl.uniform1f(u('uDt'), dt);
    gl.uniform1f(u('uDamp'), Math.exp(-dt * s.drag));
    gl.uniform1f(u('uRadius'), s.stirRadius);
    gl.uniform1f(u('uPull'), stroke ? 1 - Math.exp(-dt * s.stirGrip) : 0);
    if (!stroke) return;
    const dx = (stroke[2] - stroke[0]) / frameDt, dy = (stroke[3] - stroke[1]) / frameDt;
    const limit = Math.min(1, s.stirMax / Math.max(1e-6, Math.hypot(dx, dy))) * s.stirGain;
    gl.uniform4fv(u('uStroke'), stroke);
    gl.uniform2f(u('uForce'), dx * limit, dy * limit);
  };

  const step = (frameDt, stroke, slosh, grav, bodies) => {
    const dt = Math.min(MAX_STEP, frameDt);
    if (dt <= 0) return;
    gl.viewport(0, 0, width, height);

    stir(dt, frameDt, stroke, slosh, grav, bodies);
    passes.run('velocity', velocity, { uVel: velocity }, width, height);
    passes.run('divergence', divergence, { uVel: velocity }, width, height);
    for (let i = 0; i < s.simIterations; i++) {
      passes.run('pressure', pressure, { uPressure: pressure, uDiv: divergence }, width, height);
    }
    passes.run('project', velocity, { uVel: velocity, uPressure: pressure }, width, height);

    const u = passes.prepare('offset');
    gl.uniform1f(u('uDt'), dt);
    gl.uniform1f(u('uRelax'), Math.exp(-dt / s.memory));
    gl.uniform1f(u('uSmooth'), 1 - Math.exp(-dt * s.smooth));
    passes.run('offset', offset, { uVel: velocity, uOffset: offset }, width, height);
    probe.sample(velocity, bodies, width, height);
  };

  const bind = unit => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, offset.read());
  };

  return { resize, step, bind, flow: probe.flow };
};
