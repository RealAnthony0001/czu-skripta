// Generuje tools/version.sh při každém commitu – neupravovat ručně.
(() => {
  const V = { n: 86, h: '3f9165f', t: 1796491253 };
  const d = new Date(V.t * 1000).toLocaleString('cs-CZ', { dateStyle: 'medium', timeStyle: 'short' });
  const el = Object.assign(document.createElement('span'), { className: 'ver', textContent: `v${V.n} · ${d}`, title: `Commit č. ${V.n} (po ${V.h}), ${d}` });
  document.querySelector('.top h1').append(el);
})();
