export const createLight = s => {
  const dir = [0, 0, 1];

  const update = (t, tilt) => {
    const x = Math.cos(t * .13) * .5 * s.drift + .3 - tilt[0] * s.tilt * .6;
    const y = Math.sin(t * .11) * .4 * s.drift + .35 - tilt[1] * s.tilt * .6;
    const length = Math.hypot(x, y, .8);
    dir[0] = x / length;
    dir[1] = y / length;
    dir[2] = .8 / length;
    return dir;
  };

  return { update };
};
