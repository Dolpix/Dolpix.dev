const compile = (gl, type, src) => {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  return shader;
};

const report = (gl, { program, shaders }) =>
  [gl.getProgramInfoLog(program), ...shaders.map(shader => gl.getShaderInfoLog(shader))].filter(Boolean).join('\n');

export const createPrograms = (gl, vertSrc) => {
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const vert = compile(gl, gl.VERTEX_SHADER, vertSrc);
  const started = [];

  const add = fragSrc => {
    const program = gl.createProgram();
    const frag = compile(gl, gl.FRAGMENT_SHADER, fragSrc);
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    started.push({ program, shaders: [vert, frag] });
    return program;
  };

  const done = () => !parallel || started.every(({ program }) => gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR));

  const check = () => started.forEach(entry => {
    if (!gl.getProgramParameter(entry.program, gl.LINK_STATUS)) throw new Error(report(gl, entry));
  });

  return { add, done, check };
};
