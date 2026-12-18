const OFF = '(prefers-reduced-motion: reduce)';

export const transitionsOff = () => matchMedia(OFF).matches;
