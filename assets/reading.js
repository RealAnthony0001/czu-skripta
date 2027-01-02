// Sdílené nastavení na rozcestníku i v předmětech, ještě před prvním vykreslením.
(() => {
  const root = document.documentElement;
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* soukromé okno */ }
  }
  const themes = ['book-dark', 'book-light'];
  const names = ['Tmavá učebnice', 'Světlá učebnice'];
  const saved = read('theme');
  root.dataset.theme = themes.includes(saved) ? saved : 'book-dark';

  const defaultWidth = 78; // Poslední poloha za pevnými šířkami 48–76 ch: sloupec podle style.css (45em).
  const defaults = { size: 17, leading: 1.6, layoutWidth: defaultWidth, font: 'serif' };
  const options = { ...defaults, ...read('reading') };
  // Původní nastavení ukládalo šířku i při pouhé změně písma.
  // Pevnou šířku použij jen po volbě v novém rozvržení.
  delete options.width;
  delete options.widthSelected;
  const ranges = [
    ['size', 'Velikost písma', 15, 24, 1, ' px'],
    ['leading', 'Řádkování', 1.4, 2, 0.1, ''],
    ['layoutWidth', 'Šířka textu', 48, defaultWidth, 2, ' ch']
  ];
  for (const [key, , min, max] of ranges) {
    if (!Number.isFinite(options[key]) || options[key] < min || options[key] > max) options[key] = defaults[key];
  }
  if (options.font !== 'sans') options.font = 'serif';
  function apply() {
    root.style.setProperty('--reading-size', options.size + 'px');
    root.style.setProperty('--reading-leading', options.leading);
    if (options.layoutWidth === defaultWidth) root.style.removeProperty('--reading-width');
    else root.style.setProperty('--reading-width', options.layoutWidth + 'ch');
    root.style.setProperty('--reading-font', 'var(--' + options.font + ')');
  }
  apply();
  root.classList.toggle('focus-reading', read('focusReading') === true);

  addEventListener('DOMContentLoaded', () => {
    const theme = document.getElementById('theme');
    function showTheme() {
      const i = themes.indexOf(root.dataset.theme);
      const next = (i + 1) % themes.length;
      theme.innerHTML = ['☾', '☀'][next] + '<span class="thl">' + names[next] + '</span>';
      theme.title = 'Motiv nyní „' + names[i] + '“, přepnout na „' + names[next] + '“';
      theme.setAttribute('aria-label', theme.title);
    }
    theme.onclick = () => {
      root.classList.add('theme-switching');
      root.dataset.theme = themes[(themes.indexOf(root.dataset.theme) + 1) % themes.length];
      void root.offsetWidth;
      root.classList.remove('theme-switching');
      save('theme', root.dataset.theme);
      showTheme();
    };
    showTheme();

    theme.insertAdjacentHTML('beforebegin', `
      <button id="options-button" popovertarget="options" aria-label="Nabídka" title="Nabídka">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/>
        </svg>
      </button>
      <div id="options" popover="auto">
        <button id="aa" popovertarget="reading"><strong>Aa</strong> Nastavení čtení</button>
      </div>`);
    const menu = document.getElementById('options');
    const repo = document.querySelector('.top .repo');
    repo.append('GitHub');
    menu.append(theme, repo);
    repo.addEventListener('click', () => menu.hidePopover());
    menu.querySelector('#aa').onclick = () => menu.hidePopover();
    const panel = document.createElement('div');
    panel.id = 'reading';
    panel.setAttribute('popover', 'auto');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'reading-title');
    panel.innerHTML = `
      <div class="reading-row"><strong id="reading-title">Nastavení čtení</strong>
        <button popovertarget="reading" popovertargetaction="hide" aria-label="Zavřít">×</button></div>
      <label class="reading-row">Písmo výkladu<select name="font">
        <option value="serif">Literata</option><option value="sans">Noto Sans</option></select></label>
      ${ranges.map(([key, label, min, max, step]) => `
        <label class="reading-row" for="read-${key}">${label}<output for="read-${key}"></output></label>
        <input type="range" id="read-${key}" name="${key}" min="${min}" max="${max}" step="${step}">`).join('')}
      <label class="reading-row focus-option">Režim soustředění<input type="checkbox" id="focus-reading"></label>
      <button class="lnk" id="reading-reset">Obnovit výchozí sazbu</button>`;
    document.body.append(panel);
    const focus = panel.querySelector('#focus-reading');
    focus.checked = root.classList.contains('focus-reading');
    focus.onchange = () => {
      root.classList.toggle('focus-reading', focus.checked);
      document.body.classList.remove('nav');
      save('focusReading', focus.checked);
    };
    const font = panel.querySelector('select');
    function sync() {
      font.value = options.font;
      for (const [key, , , , , unit] of ranges) {
        panel.querySelector('#read-' + key).value = options[key];
        const label = key === 'layoutWidth' && options.layoutWidth === defaultWidth ? 'Výchozí' : options[key].toLocaleString('cs') + unit;
        panel.querySelector('output[for="read-' + key + '"]').value = label;
        panel.querySelector('#read-' + key).setAttribute('aria-valuetext', label);
      }
    }
    function update() {
      apply();
      sync();
      save('reading', options);
    }
    panel.oninput = ({ target }) => {
      if (target === focus) return;
      options[target.name] = target === font ? font.value : target.valueAsNumber;
      update();
    };
    panel.querySelector('#reading-reset').onclick = () => {
      Object.assign(options, defaults);
      update();
    };
    sync();
  });
})();
