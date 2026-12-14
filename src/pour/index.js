import { VERT, FIELD, SHADE } from './shaders.js';
import { DEFAULTS } from './settings.js';
import { paletteData } from './palettes.js';
import { createProgram, bindFullscreenTriangle, locator } from './program.js';
import { createTargets } from './targets.js';
import { setFieldLook, setShadeLook, OFFSET_UNIT } from './uniforms.js';
import { startLoop } from './loop.js';
import { createPointer } from './pointer.js';
import { createSim } from './sim/index.js';
import { createScroll } from './scroll.js';
import { createTilt } from './tilt.js';
import { createGyro } from './gyro.js';
import { createQuality } from './quality.js';
import { createBlank } from './sim/blank.js';

export { PALETTES } from './palettes.js';

export function createPour(canvas, options = {}) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const s = { ...DEFAULTS, ...options };
  bindFullscreenTriangle(gl);
  const field = createProgram(gl, VERT, FIELD);
  const shade = createProgram(gl, VERT, SHADE);
  const fieldU = locator(gl, field);
  const shadeU = locator(gl, shade);
  const targets = createTargets(gl);
  const pointer = createPointer(canvas);
  const scroll = createScroll(s);
  const tilt = createTilt(canvas, s);
  const gyro = createGyro(s);
  const quality = createQuality(s);
  const sim = createSim(gl, s) ?? createBlank(gl);

  gl.useProgram(field);
  setFieldLook(gl, fieldU, s);
  gl.useProgram(shade);
  setShadeLook(gl, shadeU, s);

  let dirty = true;
  const setPalette = name => {
    gl.useProgram(field);
    gl.uniform3fv(fieldU('uPal[0]'), paletteData(name));
    dirty = true;
  };
  setPalette(s.palette);

  let width = 2, height = 2;
  const slack = matchMedia('(pointer: coarse)').matches ? s.resizeSlack : 0;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, s.maxDpr) * quality.scale();
    const nextWidth = Math.max(2, Math.round(rect.width * dpr));
    const nextHeight = Math.max(2, Math.round(rect.height * dpr));
    if (nextWidth === width && Math.abs(nextHeight - height) <= nextHeight * slack) return;
    width = canvas.width = nextWidth;
    height = canvas.height = nextHeight;
    targets.resize(width, height);
    sim.resize(width / height);
    dirty = true;
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  let flow = 0, light = 0;
  startLoop(canvas, s.fps, (dt, reduced) => {
    if (reduced && !dirty) return;
    if (quality.tick(dt)) resize();
    const motion = gyro.update(dt);
    sim.step(dt, pointer.stroke(), scroll.update(dt), motion);
    sim.bind(OFFSET_UNIT);
    flow += dt * s.speed;
    light += dt;
    gl.viewport(0, 0, width, height);

    targets.write();
    gl.useProgram(field);
    gl.uniform2f(fieldU('uRes'), width, height);
    gl.uniform1f(fieldU('uT'), flow);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    targets.read();
    gl.useProgram(shade);
    gl.uniform2f(shadeU('uRes'), width, height);
    gl.uniform1f(shadeU('uT'), light);
    gl.uniform2fv(shadeU('uTilt'), tilt.update(dt, motion.aim));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    dirty = false;
  });

  return { setPalette, time: () => flow };
}
