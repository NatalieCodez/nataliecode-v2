/* Mobile Navigation */
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav nav');
if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Dark Mode & Lamp Animation */
const themeToggle = document.getElementById('theme-toggle');
const workspace = document.getElementById('workspace');

function setTheme(isDark, animate = false) {
  document.body.classList.toggle('dark-mode', isDark);
  themeToggle?.setAttribute('aria-pressed', String(isDark));

  if (workspace) {
    workspace.classList.remove('lamp-flicker');
    workspace.classList.toggle('lamp-lit', isDark);
    if (isDark && animate) {
      // Flush styles so the animation restarts on each switch.
      const light = workspace.querySelector('.lamp-light');
      if (light) getComputedStyle(light).opacity;
      workspace.classList.add('lamp-flicker');
    }
  }

  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  } catch {}
}

let savedTheme = false;
try {
  savedTheme = localStorage.getItem('theme') === 'dark';
} catch {}
setTheme(savedTheme);

themeToggle?.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark-mode');
  setTheme(isDark, isDark);
});
