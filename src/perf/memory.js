const KEY = 'dolpix-still';

export const forget = () => {
  try { localStorage.removeItem(KEY); } catch {}
};
