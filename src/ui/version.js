export const initVersion = el => {
  el.textContent = typeof __APP_VERSION__ === 'undefined' ? 'v0.1.0' : __APP_VERSION__;
};
