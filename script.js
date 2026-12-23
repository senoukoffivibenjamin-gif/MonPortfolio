const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

// Petit effet compteur
let count = 0;
let target = 128;
let el = document.getElementById('users');
let interval = setInterval(() => {
  count += 4;
  el.textContent = count;
  if (count >= target) clearInterval(interval);
}, 20);