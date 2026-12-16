const ease = t => 1 - Math.pow(1 - t, 3);

export const createSpread = (s, held) => {
  let time = held ? 0 : s.spreadTime;
  let running = false, way = 1;
  const waits = [];

  const start = () => { running = true; way = 1; };
  const retract = () => { running = true; way = -1; };
  const finish = () => {
    running = true;
    way = 1;
    time = s.spreadTime;
  };
  const at = fraction => new Promise(resolve => waits.push({ fraction, resolve }));

  const update = dt => {
    if (running) time = Math.max(0, Math.min(s.spreadTime, time + dt * way));
    const p = time / s.spreadTime;
    for (let i = waits.length - 1; i >= 0; i--) {
      if (p >= waits[i].fraction) waits.splice(i, 1)[0].resolve();
    }
    const e = ease(p);
    return {
      reach: p >= 1 ? 1e3 : e,
      zoom: 1 + s.spreadZoom * (1 - e),
      twist: s.spreadTwist * (1 - e),
    };
  };

  return { start, retract, finish, at, update };
};
