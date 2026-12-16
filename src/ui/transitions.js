const OFF = '(prefers-reduced-motion: reduce), (pointer: coarse)';

export const transitionsOff = () => matchMedia(OFF).matches;
