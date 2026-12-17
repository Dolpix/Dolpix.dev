const RAD = Math.PI / 180;

const screenAngle = () => (screen.orientation?.angle ?? window.orientation ?? 0) * RAD;

const toScreen = (x, y) => {
  const a = screenAngle(), c = Math.cos(a), s = Math.sin(a);
  return [x * c + y * s, -x * s + y * c];
};

export const motionNeedsPermission = () =>
  typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';

export const requestMotion = async () => {
  try {
    const motion = typeof DeviceMotionEvent !== 'undefined' && DeviceMotionEvent.requestPermission
      ? DeviceMotionEvent.requestPermission().catch(() => {})
      : null;
    const orientation = await DeviceOrientationEvent.requestPermission();
    motion?.catch(() => {});
    return orientation === 'granted';
  } catch {
    return false;
  }
};

export const createGyro = s => {
  const state = { force: [0, 0], spin: 0, aim: null };
  if (typeof DeviceOrientationEvent === 'undefined' || !matchMedia('(pointer: coarse)').matches) {
    return { update: () => state };
  }

  const gravity = [0, 0], rest = [0, 0];
  let spinRate = 0, live = false;

  addEventListener('deviceorientation', e => {
    if (e.beta == null || e.gamma == null) return;
    const [x, y] = toScreen(Math.sin(e.gamma * RAD) * Math.cos(e.beta * RAD), -Math.sin(e.beta * RAD));
    gravity[0] = x;
    gravity[1] = y;
    if (!live) { rest[0] = x; rest[1] = y; live = true; }
  });

  addEventListener('devicemotion', e => {
    spinRate = (e.rotationRate?.alpha ?? 0) * RAD;
  });

  const update = dt => {
    if (!live || dt <= 0) return state;
    const settle = 1 - Math.exp(-dt / s.gyroSettle);
    rest[0] += (gravity[0] - rest[0]) * settle;
    rest[1] += (gravity[1] - rest[1]) * settle;
    state.force[0] = (gravity[0] - rest[0]) * s.gyroGain;
    state.force[1] = (gravity[1] - rest[1]) * s.gyroGain;
    state.spin += (-spinRate * s.gyroSpin - state.spin) * (1 - Math.exp(-dt * 10));
    state.aim = [gravity[0] * 1.6, (gravity[1] - rest[1]) * 2.5];
    return state;
  };

  return { update };
};
