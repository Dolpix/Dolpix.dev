const TEXTURE_COUNT = 3;

const createTexture = gl => {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return texture;
};

export const createTargets = gl => {
  const framebuffer = gl.createFramebuffer();
  const textures = Array.from({ length: TEXTURE_COUNT }, () => createTexture(gl));
  const attachments = textures.map((_, i) => gl.COLOR_ATTACHMENT0 + i);

  const resize = (width, height) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    textures.forEach((texture, i) => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, attachments[i], gl.TEXTURE_2D, texture, 0);
    });
    gl.drawBuffers(attachments);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  const write = () => gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);

  const read = () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    textures.forEach((texture, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, texture);
    });
  };

  return { resize, write, read };
};
