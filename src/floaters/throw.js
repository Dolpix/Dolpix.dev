const spread = range => (Math.random() * 2 - 1) * range;

export const launch = (x, y, s) => {
  const heading = Math.random() * Math.PI * 2;
  const time = s.throwTime * (.85 + Math.random() * .3);
  const fromX = x + Math.cos(heading) * s.throwFrom;
  const fromY = y + Math.sin(heading) * s.throwFrom;
  return {
    x: fromX, y: fromY, z: s.throwHeight,
    vx: (x - fromX) / time,
    vy: (y - fromY) / time,
    vz: (s.gravity * time * time / 2 - s.throwHeight) / time,
    roll: [spread(s.throwSpin), spread(s.throwSpin), spread(s.throwSpin * .6)],
  };
};
