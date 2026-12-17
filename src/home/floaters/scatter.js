const TRIES = 40;

const pick = (aspect, s) => [
  (Math.random() - .5) * aspect * s.landSpan,
  (Math.random() - .5) * s.landSpan,
];

export const scatter = (count, aspect, s) => {
  const spots = [];
  while (spots.length < count) {
    let spot = pick(aspect, s);
    for (let i = 0; i < TRIES && spots.some(([x, y]) => Math.hypot(x - spot[0], y - spot[1]) < s.landGap); i++) {
      spot = pick(aspect, s);
    }
    spots.push(spot);
  }
  return spots;
};
