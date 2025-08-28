// Simple theme toggle + year injection
const y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();

const toggle = document.getElementById('themeToggle');
const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
if (prefersLight) document.body.classList.add('light');
toggle?.addEventListener('click', () => {
  document.body.classList.toggle('light');
});
