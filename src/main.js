const button = document.querySelector('#wave');
const count = document.querySelector('#waves');
let waves = 0;

button.addEventListener('click', () => {
  waves += 1;
  count.textContent = waves;
});
