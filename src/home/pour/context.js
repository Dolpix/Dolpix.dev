export const openContext = (canvas, keepFrame = false, strict = false) => canvas.getContext('webgl2', {
  antialias: false,
  alpha: false,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: !!keepFrame,
  failIfMajorPerformanceCaveat: strict,
});
