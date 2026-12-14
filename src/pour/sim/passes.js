import { VERT, SIM } from '../shaders.js';
import { createProgram, locator } from '../program.js';

export const createPasses = gl => {
  const passes = {};
  Object.entries(SIM).forEach(([name, source]) => {
    const program = createProgram(gl, VERT, source);
    passes[name] = { program, u: locator(gl, program) };
  });

  const run = (name, target, inputs, width, height) => {
    const { program, u } = passes[name];
    gl.useProgram(program);
    Object.entries(inputs).forEach(([uniform, buffer], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, buffer.read());
      gl.uniform1i(u(uniform), unit);
    });
    gl.uniform2f(u('uSize'), width, height);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.write());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    target.swap();
    return u;
  };

  const prepare = name => {
    gl.useProgram(passes[name].program);
    return passes[name].u;
  };

  return { run, prepare };
};
