export const initClock = el => {
  const tick = () => { el.textContent = `${new Date().toLocaleTimeString([], { hour12: false })} LOCAL`; };
  tick();
  setInterval(tick, 1000);
};
