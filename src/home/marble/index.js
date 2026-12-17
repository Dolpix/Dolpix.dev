import vert from './shaders/fullscreen.vert?raw';
import marbleFrag from './shaders/marble.frag?raw';
import noise from './shaders/noise.glsl?raw';
import { DEFAULTS } from './settings.js';
import { paletteData } from './palettes.js';
import { createProgram, bindFullscreenTriangle } from './program.js';
import { setLook } from './uniforms.js';
import { startLoop } from './loop.js';

const frag = marbleFrag.replace('#include "noise"', noise);

export { PALETTES } from './palettes.js';

export function createMarble(canvas, options = {}) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const s = { ...DEFAULTS, ...options };
  const program = createProgram(gl, vert, frag);
  bindFullscreenTriangle(gl, program);
  const u = name => gl.getUniformLocation(program, name);

  setLook(gl, u, s);
  const setPalette = name => { gl.uniform3fv(u('uPal[0]'), paletteData(name)); dirty = true; };
  let dirty = true;
  setPalette(s.palette);

  let width = 1, height = 1, dpr = 1;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, s.maxDpr);
    width = canvas.width = Math.max(2, Math.round(rect.width * dpr));
    height = canvas.height = Math.max(2, Math.round(rect.height * dpr));
    dirty = true;
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  const uRes = u('uRes'), uFlow = u('uFlow'), uDpr = u('uDpr');
  let flow = 0;
  startLoop(canvas, s.fps, (dt, reduced) => {
    if (reduced && !dirty) return;
    flow += dt * s.flow;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uRes, width, height);
    gl.uniform1f(uFlow, flow);
    gl.uniform1f(uDpr, dpr);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    dirty = false;
  });

  return { setPalette };
}
