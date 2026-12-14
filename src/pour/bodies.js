export const MAX_BODIES = 4;

const SLOTS = MAX_BODIES * 4;

export const createBodyData = () => ({
  count: 0,
  place: new Float32Array(SLOTS),
  move: new Float32Array(SLOTS),
  state: new Float32Array(SLOTS),
});

export const NO_FLOW = new Float32Array(SLOTS);

const NO_BODIES = createBodyData();

export const IDLE_FLOATERS = { step: () => NO_BODIES, render: () => {} };

export const setBodies = (gl, u, bodies) => {
  gl.uniform1i(u('uCount'), bodies.count);
  if (!bodies.count) return;
  gl.uniform4fv(u('uBody[0]'), bodies.place);
  gl.uniform4fv(u('uBodyV[0]'), bodies.move);
  gl.uniform4fv(u('uBodyS[0]'), bodies.state);
};
