const WOBBLE = 1.135;
const MARGIN = .05;

export const spreadBox = (reach, width, height) => {
  const radius = (reach * (.5 * Math.hypot(width / height, 1) + .3) * WOBBLE + MARGIN) * height;
  const left = Math.max(0, Math.floor(width / 2 - radius)), right = Math.min(width, Math.ceil(width / 2 + radius));
  const bottom = Math.max(0, Math.floor(height / 2 - radius)), top = Math.min(height, Math.ceil(height / 2 + radius));
  if (right - left >= width && top - bottom >= height) return null;
  return [left, bottom, Math.max(0, right - left), Math.max(0, top - bottom)];
};
