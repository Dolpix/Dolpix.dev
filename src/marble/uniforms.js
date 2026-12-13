const lightDir = (angle, elevation) => {
  const az = angle * Math.PI / 180;
  const el = elevation * Math.PI / 180;
  return [Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), Math.sin(el)];
};

export const setLook = (gl, u, s) => {
  gl.uniform1f(u('uSeed'), s.seed);
  gl.uniform1f(u('uScale'), s.scale);
  gl.uniform1f(u('uWarp'), s.warp);
  gl.uniform1f(u('uBal'), s.bal);
  gl.uniform1f(u('uMix1'), s.mix1);
  gl.uniform1f(u('uMix2'), s.mix2);
  gl.uniform1f(u('uEdge'), s.edge);
  gl.uniform1f(u('uRim'), s.rim);
  gl.uniform1f(u('uTone'), s.tone);
  gl.uniform1f(u('uBevel'), s.bevel);
  gl.uniform1f(u('uSpec'), s.spec);
  gl.uniform1f(u('uGrain'), s.grain);
  gl.uniform3f(u('uLight'), ...lightDir(s.lightAng, s.lightElev));
};
