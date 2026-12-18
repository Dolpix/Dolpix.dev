import { VERT, SHADE, fieldSource, warpedFieldSource, warpSource } from './shaders.js';
import { DEFAULTS, PHONE } from './settings.js';
import { onPhone } from '../perf/phone.js';
import { paletteData } from './palettes.js';
import { bindFullscreenTriangle, locator } from './program.js';
import { createPrograms } from './programs.js';
import { openContext } from './context.js';
import { createTargets } from './targets.js';
import { createWarp } from './warp.js';
import { spreadBox } from './clip.js';
import { setFlowLook, setFieldLook, setShadeLook, OFFSET_UNIT, WARP_UNIT } from './uniforms.js';
import { startLoop } from './loop.js';
import { createPointer } from './pointer.js';
import { createSim } from './sim/index.js';
import { createScroll } from './scroll.js';
import { createTilt } from './tilt.js';
import { createGyro } from './gyro.js';
import { createQuality } from './quality.js';
import { createBlank } from './sim/blank.js';
import { createLight } from './light.js';
import { createSpread } from './spread.js';
import { IDLE_FLOATERS, setBodies } from './bodies.js';

export { PALETTES } from './palettes.js';

const BACKDROP = [.039, .039, .047];

export function createPour(canvas, options = {}) {
  const s = { ...DEFAULTS, ...options, ...(onPhone() ? { ...PHONE, ...options.phone } : {}) };
  const gl = openContext(canvas, s.keepFrame);
  if (!gl) return null;

  bindFullscreenTriangle(gl);
  const programs = createPrograms(gl, VERT);
  const warp = s.warp > 1 && gl.getExtension('EXT_color_buffer_float') ? createWarp(gl, s) : null;
  const field = programs.add(warp ? warpedFieldSource() : fieldSource(s.steps));
  const flow = warp ? programs.add(warpSource(s.steps)) : field;
  const shade = programs.add(SHADE);
  const fieldU = locator(gl, field);
  const flowU = locator(gl, flow);
  const shadeU = locator(gl, shade);
  const targets = createTargets(gl);
  const pointer = createPointer(canvas);
  const scroll = createScroll(s);
  const tilt = createTilt(canvas, s);
  const gyro = createGyro(s);
  const quality = createQuality(s);
  const sim = createSim(gl, s, programs) ?? createBlank(gl);
  const light = createLight(s);
  const spread = createSpread(s, s.held);
  let floaters = IDLE_FLOATERS;
  let live = false, dirty = true, palette = s.palette;
  canvas.style.visibility = 'hidden';

  const paint = () => {
    gl.useProgram(field);
    gl.uniform3fv(fieldU('uPal[0]'), paletteData(palette));
  };

  const setPalette = name => {
    palette = name;
    dirty = true;
    if (live) paint();
  };

  const setUp = () => {
    programs.check();
    gl.useProgram(flow);
    setFlowLook(gl, flowU, s);
    gl.useProgram(field);
    setFieldLook(gl, fieldU, s);
    gl.useProgram(shade);
    setShadeLook(gl, shadeU, s);
    paint();
    live = true;
  };

  let width = 0, height = 0;
  const slack = onPhone() ? s.resizeSlack : 0;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, s.maxDpr) * quality.scale();
    const nextWidth = Math.max(2, Math.round(rect.width * dpr));
    const nextHeight = Math.max(2, Math.round(rect.height * dpr));
    if (nextWidth === width && Math.abs(nextHeight - height) <= nextHeight * slack) return;
    width = canvas.width = nextWidth;
    height = canvas.height = nextHeight;
    targets.resize(width, height);
    warp?.resize(width, height);
    sim.resize(width, height);
    dirty = true;
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  let time = 0, glow = 0;
  const draw = (dt, reduced) => {
    if (reduced && !dirty) return;
    if (quality.tick(dt)) resize();
    const motion = gyro.update(dt);
    const bodies = floaters.step(dt, sim.flow(), width / height);
    sim.step(dt, pointer.stroke(), scroll.update(dt), motion, bodies);
    sim.bind(OFFSET_UNIT);
    const fill = spread.update(dt);
    const box = spreadBox(fill.reach, width, height);
    time += dt * s.speed;
    glow += dt;
    if (box) gl.enable(gl.SCISSOR_TEST);

    gl.useProgram(flow);
    gl.uniform2f(flowU('uRes'), width, height);
    gl.uniform1f(flowU('uT'), time);
    gl.uniform1f(flowU('uZoom'), fill.zoom);
    gl.uniform1f(flowU('uTwist'), fill.twist);
    if (warp) {
      warp.write(box);
      gl.uniform1f(flowU('uWarpStep'), warp.step());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      warp.bind(WARP_UNIT);
      gl.useProgram(field);
      gl.uniform1f(fieldU('uWarpStep'), warp.step());
    }

    targets.write();
    gl.viewport(0, 0, width, height);
    if (box) gl.scissor(...box);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    targets.read();
    if (box) {
      gl.disable(gl.SCISSOR_TEST);
      gl.clearColor(...BACKDROP, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.SCISSOR_TEST);
    }
    gl.useProgram(shade);
    gl.uniform2f(shadeU('uRes'), width, height);
    const lean = tilt.update(dt, motion.aim);
    gl.uniform1f(shadeU('uT'), glow);
    gl.uniform1f(shadeU('uSpread'), fill.reach);
    gl.uniform2fv(shadeU('uTilt'), lean);
    setBodies(gl, shadeU, bodies);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (box) gl.disable(gl.SCISSOR_TEST);
    floaters.render(light.update(glow, lean));
    dirty = false;
  };

  let stopLoop = () => {};
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    warmed?.(false);
    stopLoop();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };

  const fail = err => {
    console.warn('Pour shader failed', err);
    stop();
    spread.finish();
    spread.update(0);
    s.onFail?.();
  };

  const wake = () => {
    if (!programs.done()) return false;
    try {
      setUp();
    } catch (err) {
      fail(err);
    }
    return live;
  };

  let warmed;
  const warm = new Promise(resolve => { warmed = resolve; });

  const firstDraw = (dt, reduced) => {
    draw(dt, reduced);
    canvas.style.visibility = '';
    warmed(true);
  };

  stopLoop = startLoop(canvas, s.fps, (dt, reduced) => {
    const first = !live;
    if (first && !wake()) return;
    if (first) firstDraw(dt, reduced);
    else draw(dt, reduced);
  });

  const prime = () => {
    if (stopped) return warmed(false);
    if (live) return;
    if (!wake()) return requestAnimationFrame(prime);
    firstDraw(0, true);
  };
  requestAnimationFrame(prime);

  const attach = source => {
    floaters = source;
    dirty = true;
  };

  return { setPalette, attach, stop, ready: () => live, adapting: quality.adapting, warm, time: () => time, reveal: spread.start, retract: spread.retract, revealAt: spread.at, skip: spread.finish };
}
