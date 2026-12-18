import { DEFAULTS } from './settings.js';
import { onPhone } from '../perf/phone.js';
import { SHAPES } from './shapes.js';
import { createScene } from './scene.js';
import { createMesh, poseMesh } from './mesh.js';
import { createBodies } from './bodies.js';
import { createInput } from './input.js';
import { scatter } from './scatter.js';
import { wrapGlyph } from './glyph.js';
import { createDock } from './dock.js';
import { createOpal } from './opal.js';

const TORUS = SHAPES.findIndex(shape => shape.name === 'torus');

export const createFloaters = (stage, pour, options = {}) => {
  const s = { ...DEFAULTS, ...options, ...(onPhone() ? DEFAULTS.phone : {}) };
  const canvas = document.createElement('canvas');
  canvas.className = 'floaters';
  canvas.setAttribute('aria-hidden', 'true');
  stage.before(canvas);

  const scene = createScene(canvas, stage, s);
  const bodies = createBodies(s);
  const meshes = [];

  const spawn = (x, y) => {
    const shape = SHAPES[bodies.count()];
    if (!shape || !bodies.add(shape, x, y)) return;
    const mesh = createMesh(shape, s);
    meshes.push(mesh);
    scene.add(mesh);
  };

  const glyph = wrapGlyph(stage.querySelector('.wordmark > span:not(.hollow)'), 'O');
  const opal = glyph && createOpal(glyph, s);
  const dock = glyph && createDock(stage, glyph, s, opal.show);

  createInput(stage, bodies, s);
  scatter(SHAPES.length, stage.offsetWidth / stage.offsetHeight, s).forEach(([x, y], i) => {
    setTimeout(() => spawn(x, y), (s.introDelay + i * s.stagger) * 1000);
  });

  pour.attach({
    step: (dt, flow, aspect) => {
      const data = bodies.step(dt, flow, aspect);
      dock?.step(bodies.list[TORUS]);
      return data;
    },
    render: light => {
      if (!meshes.length) return;
      meshes.forEach((mesh, i) => poseMesh(mesh, bodies.list[i]));
      scene.render(light);
    },
  });

  return { count: bodies.count };
};
