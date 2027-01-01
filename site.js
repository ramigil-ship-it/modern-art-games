const root = document.documentElement;
try { const saved = localStorage.getItem('theme'); if (saved) root.dataset.theme = saved; } catch { }

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.theme').addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch { }
  });

  const picture = document.getElementById('course');
  document.querySelectorAll('.courses button').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.courses button').forEach(b => b.setAttribute('aria-pressed', b === button));
    picture.src = `img/golf-${button.dataset.course}.jpg`;
    picture.alt = button.dataset.alt;
  }));
});
