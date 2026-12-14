export const pickFormats = gl => {
  if (!gl.getExtension('EXT_color_buffer_float')) return null;
  return {
    velocity: { internal: gl.RG16F, format: gl.RG, type: gl.HALF_FLOAT },
    scalar: { internal: gl.R16F, format: gl.RED, type: gl.HALF_FLOAT },
    offset: { internal: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT },
  };
};
