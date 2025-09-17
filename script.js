function toggleTheme() {
  const body = document.body;
  body.classList.toggle('muted-gold-theme');

  const btn = document.getElementById('theme-toggle');
  if (body.classList.contains('muted-gold-theme')) {
    btn.textContent = "☀️"; // Light mode icon
  } else {
    btn.textContent = "🌙"; // Dark mode icon
  }
}
