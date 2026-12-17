export const OFFSET_UNIT = 3;
export const WARP_UNIT = 4;

export const setFlowLook = (gl, u, s) => {
  gl.uniform1f(u('uSeed'), s.seed);
  gl.uniform1f(u('uScale'), s.scale);
  gl.uniform1f(u('uSteps'), s.steps);
  gl.uniform1f(u('uShear'), s.shear);
  gl.uniform1f(u('uSwirl'), s.swirl);
  gl.uniform1i(u('uOffset'), OFFSET_UNIT);
};

export const setFieldLook = (gl, u, s) => {
  gl.uniform1f(u('uSeed'), s.seed);
  gl.uniform1f(u('uLayers'), s.layers);
  gl.uniform1f(u('uRings'), s.rings);
  gl.uniform1f(u('uCells'), s.cells);
  gl.uniform1f(u('uCellSize'), s.cellSize);
  gl.uniform1f(u('uLace'), s.lace);
  gl.uniform1i(u('uWarp'), WARP_UNIT);
};

export const setShadeLook = (gl, u, s) => {
  gl.uniform1i(u('uCol'), 0);
  gl.uniform1i(u('uAux'), 1);
  gl.uniform1i(u('uGlitTex'), 2);
  gl.uniform1f(u('uRelief'), s.relief);
  gl.uniform1f(u('uGloss'), s.gloss);
  gl.uniform1f(u('uRough'), s.rough);
  gl.uniform1f(u('uGlare'), s.glare);
  gl.uniform1f(u('uIrid'), s.irid);
  gl.uniform1f(u('uGlitter'), s.glitter);
  gl.uniform1f(u('uDrift'), s.drift);
  gl.uniform1f(u('uTiltK'), s.tilt);
  gl.uniform1f(u('uRim'), s.rim);
  gl.uniform1f(u('uRimGlint'), s.rimGlint);
  gl.uniform1f(u('uShadow'), s.shadow);
  gl.uniform1f(u('uShadowReach'), s.shadowReach);
  gl.uniform1f(u('uRipple'), s.ripple);
};
