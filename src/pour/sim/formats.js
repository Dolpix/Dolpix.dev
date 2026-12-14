export const pickFormats = gl => {
  if (!gl.getExtension('EXT_color_buffer_float')) return null;
  const smoothFloat = !!gl.getExtension('OES_texture_float_linear');
  return {
    velocity: { internal: gl.RG16F, format: gl.RG, type: gl.HALF_FLOAT },
    scalar: { internal: gl.R16F, format: gl.RED, type: gl.HALF_FLOAT },
    offset: smoothFloat
      ? { internal: gl.RG32F, format: gl.RG, type: gl.FLOAT }
      : { internal: gl.RG16F, format: gl.RG, type: gl.HALF_FLOAT },
  };
};
