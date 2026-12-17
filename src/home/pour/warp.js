const PAD = 5;

export const createWarp = (gl, s) => {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  let step = 1, width = 0, height = 0;

  const resize = (pixelWidth, pixelHeight) => {
    step = pixelHeight >= s.warp * s.simHeight ? s.warp : 1;
    width = Math.ceil(pixelWidth / step) + PAD;
    height = Math.ceil(pixelHeight / step) + PAD;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, width, height, 0, gl.RG, gl.FLOAT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  };

  const write = box => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, width, height);
    if (!box) return;
    const left = Math.floor(box[0] / step), bottom = Math.floor(box[1] / step);
    gl.scissor(left, bottom, Math.ceil((box[0] + box[2]) / step) + PAD - left, Math.ceil((box[1] + box[3]) / step) + PAD - bottom);
  };

  const bind = unit => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
  };

  return { resize, write, bind, step: () => step };
};
