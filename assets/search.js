// Hledání napříč předměty – sdílí ho kořenový index.html (hledá ve všech předmětech) a app.js (přepínač „všechny předměty / jen tento“).
// Nálezy v předmětu počítá findHits() z app.js.
const SEARCH = (() => {
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // bez ohledu na diakritiku a velikost písmen; drží délku textu (kvůli zvýraznění)
  const fold = x => [...x].map(c => c.length > 1 ? c : c.normalize('NFD')[0].toLowerCase()).join('');
  // Předměty se načtou do skrytých iframe a ptáme se jich přes postMessage – funguje i z file:// (tam iframe nejde číst přímo ani fetch).
  // root = cesta ke kořeni ('' na rozcestníku, '../../' v předmětu); seznam předmětů dá karta a.tcard v kořenovém index.html, skip = id předmětu, který se nenačítá
  const hrefs = d => [...d.querySelectorAll('a.tcard')].map(a => a.getAttribute('href'));
  const frame = src => new Promise(res => { const f = Object.assign(document.createElement('iframe'), { hidden: true, src, onload: () => res(f.contentWindow), onerror: () => res(null) }); document.body.append(f); setTimeout(() => res(null), 20000); });
  let seq = 0;
  const ask = (win, msg) => new Promise(res => { const n = ++seq, done = d => { removeEventListener('message', on); res(d); }, on = e => e.source === win && e.data?.skripta === msg.skripta && e.data.n === n && done(e.data);
    addEventListener('message', on); win.postMessage({ ...msg, n }, '*'); setTimeout(() => done(null), 5000); });
  let subs;
  const load = (root, skip) => subs ||= (root ? frame(root + 'index.html').then(w => w && ask(w, { skripta: 'list' })).then(r => r?.hrefs || []) : Promise.resolve(hrefs(document)))
    .then(hs => Promise.all(hs.filter(h => !skip || !h.startsWith('subjects/' + skip + '/')).map(h => frame(root + h).then(win => win && { win, base: root + h }))))
    .then(r => r.filter(Boolean)).catch(() => []);
  // nálezy z načtených předmětů → [{ name, code, base, hits }] (předmět, který neodpoví, se vynechá; nejvíc nalezených témat první)
  const find = (os, q) => Promise.all(os.map(o => ask(o.win, { skripta: 'find', q }).then(r => r && { name: r.name, code: r.code, base: o.base, hits: r.hits }))).then(gs => gs.filter(Boolean).sort((a, b) => b.hits.length - a.hits.length));
  // odpovědi: rozcestník vrací seznam předmětů, předmět své nálezy (findHits z app.js; téma se posílá jen jako id a název)
  addEventListener('message', e => { const d = e.data, src = e.source; if (!src || src !== parent || src === window || !d?.skripta) return;
    if (d.skripta === 'list') src.postMessage({ skripta: 'list', n: d.n, hrefs: hrefs(document) }, '*');
    else if (d.skripta === 'find' && window.SUBJECT && typeof findHits === 'function') src.postMessage({ skripta: 'find', n: d.n, name: SUBJECT.name, code: SUBJECT.code, hits: findHits(d.q).map(h => ({ parts: h.parts, t: { id: h.t.id, title: h.t.title } })) }, '*'); });
  // výsledky: groups = [{ name, code, base, hits }], base = '' pro aktuální předmět (odkaz skočí přímo do sekce), opts.top = HTML pod nadpisem (přepínač rozsahu)
  const html = (q, gs, { loading, top = '' } = {}) => {
    const re = new RegExp(fold(q).split(/\s+/).filter(Boolean).map(reEsc).join('|'), 'g');
    const mark = x => { const f = fold(x), m = f.search(re), st = Math.max(0, m - 50), seg = x.slice(st, m + 110), fs = f.slice(st, m + 110); let o = '', i = 0; for (const r of fs.matchAll(re)) { o += esc(seg.slice(i, r.index)) + '<mark>' + esc(seg.slice(r.index, r.index + r[0].length)) + '</mark>'; i = r.index + r[0].length; } return (st ? '…' : '') + o + esc(seg.slice(i)) + (x.length > m + 110 ? '…' : ''); };
    const all = gs.flatMap(g => g.hits), n = all.reduce((a, h) => a + h.parts.length, 0), hg = gs.filter(g => g.hits.length), key = g => g.code || g.name;
    if (!hg.some(g => key(g) === sf)) sf = ''; // vybraný předmět v nových výsledcích není → ukázat vše
    // rychlý filtr: při nálezech ve více předmětech seznam předmětů s počtem témat, klik ukáže jen ten předmět (přepíná se bez překreslení)
    const filt = hg.length > 1 ? `<div class="sems big sfilt" role="toolbar" aria-label="Filtr předmětů"><button data-sf="" class="${sf ? '' : 'on'}">Vše <small>${all.length}</small></button>${hg.map(g => `<button data-sf="${key(g)}" class="${sf === key(g) ? 'on' : ''}" title="${g.name}">${key(g)} <small>${g.hits.length}</small></button>`).join('')}</div>` : '';
    return `<h2 style="margin-top:0">Hledání: „${esc(q)}“</h2>${top}<p class="mu">${all.length ? `${n} nálezů v ${all.length} tématech${hg.length > 1 ? ` z ${hg.length} předmětů` : ''} – klikni na nález a skočíš přímo do sekce.` : ''}</p>${filt}`
      + hg.map(g => `<div class="sg" data-sg="${key(g)}"${sf && sf !== key(g) ? ' hidden' : ''}><div class="gh">${g.code ? `<span class="lec code">${g.code}</span> ` : ''}${g.name} <span class="mu">· ${g.hits.length}</span></div>` + g.hits.map(({ t, parts }) => `<div class="card"><a href="${g.base}#/${t.id}"><b>${t.title}</b></a>${parts.length ? ` <span class="mu">· ${parts.length}×</span>` : ''}${parts.slice(0, 4).map(([sec, x, id]) => `<div class="hit"><a href="${g.base}#/${t.id}" ${g.base ? '' : `data-sec="${id}" `}class="hl"><b>${sec}</b>: ${mark(x)}</a></div>`).join('')}${parts.length > 4 ? `<div class="hit mu">… a dalších ${parts.length - 4}</div>` : ''}</div>`).join('') + '</div>').join('')
      + (loading ? '<p class="mu">Načítám předměty…</p>' : all.length ? '' : '<p>Nic nenalezeno. Zkus kratší nebo jiné slovo (hledá se i bez diakritiky).</p>');
  };
  let sf = '';
  document.addEventListener('click', e => { const b = e.target.closest('[data-sf]'); if (!b) return; sf = b.dataset.sf;
    document.querySelectorAll('[data-sf]').forEach(x => x.classList.toggle('on', x === b)); document.querySelectorAll('[data-sg]').forEach(g => g.hidden = !!sf && g.dataset.sg !== sf); });
  return { fold, load, find, html };
})();
