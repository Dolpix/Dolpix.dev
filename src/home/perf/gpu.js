import { openContext } from '../pour/context.js';

const SOFTWARE = /swiftshader|llvmpipe|softpipe|lavapipe|software|basic render|mesa offscreen/i;

const rendererName = gl => {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? '');
};

const release = gl => gl?.getExtension('WEBGL_lose_context')?.loseContext();

export const slowGpu = canvas => {
  const strict = openContext(canvas ?? document.createElement('canvas'), false, true);
  if (!strict) {
    const loose = document.createElement('canvas').getContext('webgl2');
    release(loose);
    return loose ? 'performance caveat' : 'no webgl2';
  }
  const name = rendererName(strict);
  if (!SOFTWARE.test(name)) return '';
  release(strict);
  return `software renderer: ${name}`;
};
