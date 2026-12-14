import { MAX_BODIES, NO_FLOW } from '../bodies.js';
import { createSingle } from './buffers.js';

export const createProbe = (gl, passes, format) => {
  const target = createSingle(gl, format);
  target.resize(MAX_BODIES, 1);
  const flow = new Float32Array(NO_FLOW.length);
  let pending = null;

  const collect = () => {
    const status = gl.clientWaitSync(pending.sync, 0, 0);
    if (status === gl.TIMEOUT_EXPIRED) return;
    if (status !== gl.WAIT_FAILED) {
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pending.pack);
      gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, flow);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    }
    gl.deleteSync(pending.sync);
    gl.deleteBuffer(pending.pack);
    pending = null;
  };

  const request = () => {
    const pack = gl.createBuffer();
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pack);
    gl.bufferData(gl.PIXEL_PACK_BUFFER, flow.byteLength, gl.STREAM_READ);
    gl.readPixels(0, 0, MAX_BODIES, 1, gl.RGBA, gl.FLOAT, 0);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    pending = { pack, sync: gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) };
    gl.flush();
  };

  const sample = (velocity, bodies, width, height) => {
    if (pending) collect();
    if (!bodies.count || pending) return;
    gl.uniform4fv(passes.prepare('probe')('uBody[0]'), bodies.place);
    gl.viewport(0, 0, MAX_BODIES, 1);
    passes.run('probe', target, { uVel: velocity }, width, height);
    request();
  };

  return { sample, flow: () => flow };
};
