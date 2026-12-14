import { DEFAULTS } from './settings.js';
import { SHAPES } from './shapes.js';
import { createScene } from './scene.js';
import { createMesh, poseMesh } from './mesh.js';
import { createBodies } from './bodies.js';
import { createInput } from './input.js';
import { scatter } from './scatter.js';

export const createFloaters = (stage, pour, options = {}) => {
  const s = { ...DEFAULTS, ...options };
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

  createInput(stage, bodies);
  scatter(SHAPES.length, stage.offsetWidth / stage.offsetHeight, s).forEach(([x, y], i) => {
    setTimeout(() => spawn(x, y), (s.introDelay + i * s.stagger) * 1000);
  });

  pour.attach({
    step: bodies.step,
    render: light => {
      if (!meshes.length) return;
      meshes.forEach((mesh, i) => poseMesh(mesh, bodies.list[i]));
      scene.render(light);
    },
  });

  return { count: bodies.count };
};
