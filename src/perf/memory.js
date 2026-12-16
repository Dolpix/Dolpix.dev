const KEY = 'dolpix-still';

export const remembered = hours => {
  try {
    const at = Number(localStorage.getItem(KEY));
    return at > 0 && Date.now() - at < hours * 3600000;
  } catch {
    return false;
  }
};

export const remember = () => {
  try { localStorage.setItem(KEY, String(Date.now())); } catch {}
};

export const forget = () => {
  try { localStorage.removeItem(KEY); } catch {}
};
