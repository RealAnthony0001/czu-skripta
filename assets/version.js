// Generuje tools/version.sh při každém commitu – neupravovat ručně.
(() => {
  const V = { n: 235, h: 'fc6f1a5', t: 1798852735 };
  const d = new Date(V.t * 1000).toLocaleString('cs-CZ', { dateStyle: 'medium', timeStyle: 'short' });
  const el = Object.assign(document.createElement('span'), { className: 'ver', textContent: `v${V.n}`, title: `Commit č. ${V.n} (po ${V.h}), ${d}` });
  el.append(Object.assign(document.createElement('span'), { className: 'ver-date', textContent: ' · ' + d }));
  document.querySelector('.top h1').append(el);
})();
