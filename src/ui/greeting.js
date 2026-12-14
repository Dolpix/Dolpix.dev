import { GREETINGS } from './greetings.js';

const KEY = 'greeting';

export const initGreeting = el => {
  if (!el) return;
  const last = Number(sessionStorage.getItem(KEY));
  let i;
  do { i = Math.floor(Math.random() * GREETINGS.length); } while (i === last && GREETINGS.length > 1);
  sessionStorage.setItem(KEY, i);
  el.textContent = GREETINGS[i];
};
