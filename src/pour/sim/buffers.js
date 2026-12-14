const createBuffer = (gl, spec) => {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const resize = (width, height) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, spec.internal, width, height, 0, spec.format, spec.type, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  };

  return { texture, framebuffer, resize };
};

export const createSingle = (gl, spec) => {
  const buffer = createBuffer(gl, spec);
  return { resize: buffer.resize, read: () => buffer.texture, write: () => buffer.framebuffer, swap: () => {} };
};

export const createSwap = (gl, spec) => {
  let front = createBuffer(gl, spec), back = createBuffer(gl, spec);
  return {
    resize: (width, height) => { front.resize(width, height); back.resize(width, height); },
    read: () => front.texture,
    write: () => back.framebuffer,
    swap: () => { [front, back] = [back, front]; },
  };
};
