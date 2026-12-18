// Sdílené nastavení na rozcestníku i v předmětech, ještě před prvním vykreslením.
(() => {
  const root = document.documentElement;
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* soukromé okno */ }
  }
  const themes = ['dark', 'light', 'sepia'];
  const names = ['Tmavý', 'Světlý', 'Sépie'];
  const saved = read('theme');
  root.dataset.theme = themes.includes(saved) ? saved : 'dark';

  addEventListener('DOMContentLoaded', () => {
    const theme = document.getElementById('theme');
    function showTheme() {
      const i = themes.indexOf(root.dataset.theme);
      const next = (i + 1) % themes.length;
      theme.innerHTML = ['☾', '☀', '◐'][next] + '<span class="thl">' + names[next] + '</span>';
      theme.title = 'Motiv nyní „' + names[i] + '“, přepnout na „' + names[next] + '“';
      theme.setAttribute('aria-label', theme.title);
    }
    theme.onclick = () => {
      root.dataset.theme = themes[(themes.indexOf(root.dataset.theme) + 1) % themes.length];
      save('theme', root.dataset.theme);
      showTheme();
    };
    showTheme();
  });
})();
