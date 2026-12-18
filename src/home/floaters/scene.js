import { onPhone } from '../perf/phone.js';
import { WebGLRenderer, Scene, PerspectiveCamera, DirectionalLight, AmbientLight } from 'three';

export const createScene = (canvas, stage, s) => {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.localClippingEnabled = true;
  const scene = new Scene();
  const distance = .5 / Math.tan(s.fov * Math.PI / 360);
  const camera = new PerspectiveCamera(s.fov, 1, .05, distance + 2);
  camera.position.z = distance;
  const key = new DirectionalLight('#ffffff', s.key);
  const fill = new DirectionalLight(s.fillColor, s.fill);
  scene.add(key, fill, new AmbientLight('#ffffff', s.ambient));

  const resize = () => {
    const height = stage.offsetHeight, width = stage.offsetWidth;
    if (!width || !height) return;
    const margin = Math.round(height * s.overhang);
    const fullWidth = width + margin * 2, fullHeight = height + margin * 2;
    Object.assign(canvas.style, {
      left: `${stage.offsetLeft - margin}px`,
      top: `${stage.offsetTop - margin}px`,
      width: `${fullWidth}px`,
      height: `${fullHeight}px`,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, onPhone() ? s.phoneDpr : s.maxDpr));
    renderer.setSize(fullWidth, fullHeight, false);
    camera.aspect = fullWidth / fullHeight;
    camera.fov = Math.atan(fullHeight / height / 2 / distance) * 360 / Math.PI;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  const render = light => {
    key.position.set(light[0], light[1], light[2]);
    fill.position.set(-light[0], -light[1], light[2] * .6);
    renderer.render(scene, camera);
  };

  return { add: mesh => scene.add(mesh), render };
};
