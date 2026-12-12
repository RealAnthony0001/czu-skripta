// Společný engine: předmět = window.SUBJECT, témata se registrují přes registerTopic() z topics/*.js
const T = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
window.registerTopic = t => T.push(t);
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };
const KEY = 'skripta-' + SUBJECT.id, done = new Set(store.get(KEY + '-done', []));
let topics = [], spy;
// nedodělaná témata (bez podkladů) jsou zamčená; vypnutí: SUBJECT.lockDraft = false
const locked = t => SUBJECT.lockDraft && t.src === 'doplneno';
const num = i => String(i).padStart(2, '0');
// záložky (volitelné): SUBJECT.groups = [{ id, name, icon }], téma má t.group; téma bez group je vidět ve všech záložkách
const GROUPS = SUBJECT.groups, grpKey = KEY + '-grp';
let curG = GROUPS ? store.get(grpKey, GROUPS[0].id) : null;
if (GROUPS && !GROUPS.some(g => g.id === curG)) curG = GROUPS[0].id;
const inG = t => !GROUPS || !t.group || t.group === curG;
const setG = g => { curG = g; store.set(grpKey, g); };
// filtr podle cvičení (volitelné): SUBJECT.sems = [{ n, h, all? }], téma má t.sem = [n, …]; all: true = cvičení zahrnuje všechna témata s nějakým cvičením (např. závěrečný test)
const SEMS = SUBJECT.sems, semKey = KEY + '-sem';
let curS = SEMS ? store.get(semKey, 0) : 0;
if (curS && !SEMS?.some(x => x.n === curS)) curS = 0;
const inS = t => { if (!curS) return true; const x = SEMS.find(y => y.n === curS); return (t.sem || []).includes(curS) || !!(x?.all && t.sem?.length); };
const semPills = t => SEMS ? (t.sem || []).map(n => `<span class="lec sem" title="Cvičení ${n}: ${SEMS.find(x => x.n === n)?.h || ''}">C${n}</span>`).join('') : '';
const semBar = big => SEMS ? `<div class="sems${big ? ' big' : ''}">${big ? '<span class="lb">Filtr podle cvičení</span>' : ''}<button data-sem="0" class="${curS ? '' : 'on'}">Vše</button>${SEMS.map(x => `<button data-sem="${x.n}" class="${curS === x.n ? 'on' : ''}" title="Cvičení ${x.n}: ${x.h}">${big ? `C${x.n} · ${x.h}` : 'C' + x.n}</button>`).join('')}</div>` : '';
const gTabs = big => GROUPS ? `<div class="gtabs${big ? ' big' : ''}">${GROUPS.map(g => `<button data-grp="${g.id}" class="${g.id === curG ? 'on' : ''}">${big ? (g.icon || '') + ' ' + g.name : g.short || g.name}${big ? ` <small>${topics.filter(t => !locked(t) && t.group === g.id).length}</small>` : ''}</button>`).join('')}</div>` : '';

const setTheme = t => { document.documentElement.dataset.theme = t; store.set('theme', t); $('#theme').innerHTML = t === 'dark' ? '☀<span class="thl"> Světlý</span>' : '☾<span class="thl"> Tmavý</span>'; $('#theme').title = 'Přepnout motiv' };

// interaktivní bloky: { t: 'widget', name, title, x } – kód widgetu je v <předmět>/*.js a registruje se do window.WIDGETS[name] = (element, blok) => …
// tělo rámečku: x = úvodní věta, volitelně items = odrážky (definice, příklady, upozornění)
const boxBody = b => (b.items?.length ? `${b.x ? `<p class="lead">${b.x}</p>` : ''}<ul>${b.items.map(i => `<li>${i}</li>`).join('')}</ul>` : b.x);
const WGB = [];
// popisek obrázku pod ním: „Obr. 15.3 Název. Popis“ (číslo dopočítá CSS čítač)
const wide = x => +(/viewBox="0 0 (\d+)/.exec(x || '')?.[1] || 0) >= 900 ? ' wide' : '';
const figcap = (h, c) => h || c ? `<figcaption><span class="fn"></span>${h ? `<b>${h}.</b> ` : ''}${c || ''}</figcaption>` : '<figcaption><span class="fn"></span></figcaption>';
const LBL = { tip: 'Zapamatuj si', warn: 'Pozor', ex: 'Příklad' };
// tabulka hodnot; sloupce s binárními čísly se kreslí jako bitové buňky (jako v diagramech).
// Sloupec je binární, když ≥ 75 % jeho buněk tvoří jen 0/1 (aspoň 2 číslice, mezery = skupiny) a hlavička zmiňuje „bin“/„kód“,
// nebo některá hodnota začíná nulou (desítková čísla 10, 100 tak zůstanou čísly), případně má stejnou hlavičku jako binární sloupec. Má-li tabulka záporná čísla, první bit je znaménko → zvýraznění.
const isBin = c => /^[01]{2,}( [01]+)*$/.test(c);
const bits = (c, sg) => `<span class="bits">${[...c].map((d, i) => d === ' ' ? '<i class="gap"></i>' : `<i${sg && !i ? ' class="s"' : ''}>${d}</i>`).join('')}</span>`;
function grid(b) {
  const v = c => String(c ?? '').trim();
  const cols = b.head.map((h, j) => {
    const cs = b.rows.map(r => v(r[j])).filter(c => c && !/^[—–-]$/.test(c)), n = cs.filter(isBin).length;
    return { all: n >= 2 && n >= cs.length * 0.75, hint: /bin|kód|kod/i.test(h) || cs.some(c => isBin(c) && c[0] === '0') };
  });
  // tabulka rozdělená na poloviny vedle sebe: sloupec se stejnou hlavičkou jako binární sloupec je také binární
  const bin = cols.map((c, j) => c.all && (c.hint || cols.some((d, k) => d.all && d.hint && b.head[k] === b.head[j])));
  const sg = b.rows.some(r => r.some(c => /^[−-]\s?\d/.test(v(c))));
  const cell = (c, j) => !bin[j] ? c : isBin(v(c)) ? bits(v(c), sg) : String(c ?? '').replace(/\b[01]{4,}\b/g, m => bits(m, sg));
  return `<div class="tbl${bin.some(Boolean) ? ' bin' : ''}"><table><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr>${b.rows.map(r => `<tr>${r.map((c, j) => `<td>${cell(c, j)}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
// srovnání A × B jako „zrcadlo“: dva sloupce proti sobě kolem středového pruhu.
// Stejný počet bodů → páry po řádcích; začínají-li oba body stejným „Hledisko:“, jde hledisko doprostřed.
// Znak × v hlavičce jen u nadpisu s „×“ (nebo bez nadpisu). Jiný počet bodů → sloupce nezávisle (bez falešného párování). Tři a více sloupců → sloupce vedle sebe.
const vsLab = s => { const m = /^([^:<>]{2,24}):\s+/.exec(s); return m ? [m[1], s.slice(m[0].length)] : ['', s]; };
function versus(b) {
  const top = b.title ? `<div class="vt">${b.title}</div>` : '', x = b.x ? `<div class="vx"><span class="lb">Srozumitelně</span>${b.x}</div>` : '';
  if (b.cols.length !== 2) return `<div class="vz">${top}<div class="vsb" style="--n:${b.cols.length}">${b.cols.map((c, k) => `<div class="vcol c${k}"><div class="vh">${c.h}</div><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>${x}</div>`;
  const [L, R] = b.cols, pair = L.items.length === R.items.length;
  let o = `<div class="vmh l c0">${L.h}</div><div class="vms x">${!b.title || b.title.includes('×') ? '×' : ''}</div><div class="vmh c1">${R.h}</div>`, lab = false;
  if (pair) L.items.forEach((a, i) => {
    const [ka, ta] = vsLab(a), [kb, tb] = vsLab(R.items[i]), k = ka && ka === kb;
    if (k) lab = true;
    o += `<div class="l">${k ? ta : a}</div><div class="vms">${k ? ka : ''}</div><div>${k ? tb : R.items[i]}</div>`;
  });
  else o += `<ul class="l">${L.items.map(i => `<li>${i}</li>`).join('')}</ul><div class="vms"></div><ul>${R.items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  return `<div class="vz">${top}<div class="vm${pair ? '' : ' free'}${lab ? ' lab' : ''}">${o}</div>${x}</div>`;
}
function block(b) {
  switch (b.t) {
    case 'p': return `<p>${b.x}</p>`;
    case 'ul': case 'ol': return `<${b.t}>${b.items.map(i => `<li>${i}</li>`).join('')}</${b.t}>`;
    case 'table': return table(b);
    case 'flow': return `<div class="vz">${b.title ? `<div class="vt">${b.title}</div>` : ''}<div class="flow">${b.steps.map((s, k) => `<div class="fs"><span class="no">${num(k + 1)}</span><b>${s.h}</b>${s.x ? `<p>${s.x}</p>` : ''}</div>`).join('')}</div></div>`;
    case 'pyramid': { const n = b.levels.length; return `<div class="vz">${b.title ? `<div class="vt">${b.title}</div>` : ''}<div class="pyr">${b.levels.map((l, k) => `<div class="pl" style="width:${n > 1 ? 48 + 52 * k / (n - 1) : 100}%;--a:${(1 - k / (n + 1)).toFixed(2)}"><b>${l.h}</b>${l.x ? `<span>${l.x}</span>` : ''}</div>`).join('')}</div></div>`; }
    case 'tree': { // kořen nahoře, větve 1. úrovně vedle sebe ve sloupcích, hlubší úrovně pod nimi
      const box = (x, d) => `<div class="tn d${Math.min(d, 3)}"><b>${x.h}</b>${x.x ? `<span>${x.x}</span>` : ''}</div>`;
      const nd = (x, d) => box(x, d) + (x.kids?.length ? `<div class="tk">${x.kids.map(c => `<div class="tc">${nd(c, d + 1)}</div>`).join('')}</div>` : '');
      const r = b.root, body = r.kids?.length ? `${box(r, 0)}<div class="tcols" style="--n:${Math.min(r.kids.length, 4)}">${r.kids.map(c => `<div class="tcol">${nd(c, 1)}</div>`).join('')}</div>` : box(r, 0);
      return `<div class="vz">${b.title ? `<div class="vt">${b.title}</div>` : ''}<div class="tree">${body}</div></div>`; }
    case 'timeline': return `<div class="vz">${b.title ? `<div class="vt">${b.title}</div>` : ''}<div class="tl">${b.items.map(i => `<div class="ti"><div class="w">${i.when}</div><b>${i.h}</b>${i.x ? `<p>${i.x}</p>` : ''}</div>`).join('')}</div></div>`;
    case 'nums': return `<div class="vz">${b.title ? `<div class="vt">${b.title}</div>` : ''}<div class="nums">${b.items.map(i => `<div class="nm"><b>${i.n}</b>${i.u ? `<em>${i.u}</em>` : ''}<span>${i.x}</span></div>`).join('')}</div></div>`;
    case 'icons': return `<div class="vz">${b.title ? `<div class="vt">${b.title}</div>` : ''}<div class="icons">${b.items.map(i => `<div class="ic"><div class="ico">${i.i}</div><b>${i.h}</b>${i.x ? `<span>${i.x}</span>` : ''}</div>`).join('')}</div></div>`;
    case 'versus': return versus(b);
    case 'grid': return grid(b);
    case 'svg': return `<figure class="vz fig${wide(b.x)}"><div class="dg">${b.x}</div>${figcap(b.title, b.cap)}</figure>`;
    case 'widget': WGB.push(b); if (b.name === 'mapa') return `<div class="vz wgv"><div class="wg" data-wi="${WGB.length - 1}"></div></div>`;
      return `${b.fig ? `<figure class="vz fig${wide(b.fig)}"><div class="dg">${b.fig}</div>${figcap(b.title, b.figcap)}</figure>` : ''}${b.how ? `<div class="how"><span class="lb">Jak číst a ovládat</span><ul>${b.how.map(i => `<li>${i}</li>`).join('')}</ul></div>` : ''}${b.sol ? `<div class="box ex sol"><span class="lb">Řešení vzorového příkladu</span>${b.sol}</div>` : ''}<div class="vz wgv"><div class="wgl">Vyzkoušej si${!b.fig && b.title ? ': ' + b.title : ''}</div><div class="wg" data-wi="${WGB.length - 1}"></div>${b.cap ? `<p class="cap">${b.cap}</p>` : ''}</div>`;
    case 'def': return `<div class="box def"><span class="lb">${b.term}</span>${boxBody(b)}</div>`;
    case 'law': return `<div class="box law"><span class="lb">${b.ref}</span>${boxBody(b)}</div>`;
    default: { const m = b.t === 'tip' || b.t === 'warn'; // tip a pozor jdou na okraj stránky (marginálie)
      return `<${m ? 'aside' : 'div'} class="box ${b.t}${m ? ' mn' : ''}"><span class="lb">${LBL[b.t] || b.t}</span>${boxBody(b)}</${m ? 'aside' : 'div'}>`; }
  }
}
// štítky přednášek (t.lec): odstín podle čísla, světlost podle motivu (CSS .lec.p)
const lecPills = (t, long) => semPills(t) + (t.lec || []).map(n => `<span class="lec p" title="Přednáška ${n}" style="--lh:${Math.round(n * 137.5 % 360)}">${long ? 'Přednáška ' : 'P'}${n}</span>`).join('');
// tabulky se podle tvaru vykreslí jako: srovnání vedle sebe / glosář / karty / řádky s popisky
function table({ head: h, rows: r }) {
  const f = (c, k) => c ? `<div class="f"><span>${h[k]}</span>${c}</div>` : '';
  if (h.length >= 3 && /^(|hledisko|kritérium|znak)$/i.test(h[0].trim()) && h.length <= 4)
    return `<div class="vs" style="--n:${h.length - 1}">${h.slice(1).map((x, k) => `<div class="vh c${k}">${x}</div>`).join('')}${r.map(row => `<div class="vk">${row[0]}</div>${row.slice(1).map((c, k) => `<div class="vc c${k}">${c}</div>`).join('')}`).join('')}</div>`;
  if (h.length === 2) return `<div class="gl">${r.map(row => `<div class="gr"><div class="gt">${row[0]}</div><div>${row[1]}</div></div>`).join('')}</div>`;
  if (h.length <= 4 && r.length <= 6) return `<div class="cards">${r.map(row => `<div class="cd"><div class="ct">${row[0]}</div>${row.slice(1).map((c, k) => f(c, k + 1)).join('')}</div>`).join('')}</div>`;
  return `<div class="rl">${r.map(row => `<div class="rr"><div class="ct">${row[0]}</div><div class="rf">${row.slice(1).map((c, k) => f(c, k + 1)).join('')}</div></div>`).join('')}</div>`;
}
const sid = (t, i) => `${t.id}-s${i}`;
function topicHTML(t, i) {
  const src = t.src === 'doplneno' ? '<span class="badge sup" title="K tématu nebyly podklady – ověř v zákoně">doplněno mimo podklady</span>' : '<span class="badge src">z podkladů</span>';
  const sameG = x => !GROUPS || !x.group || !t.group || x.group === t.group, prev = topics.slice(0, i).reverse().find(x => !locked(x) && sameG(x)), next = topics.slice(i + 1).find(x => !locked(x) && sameG(x));
  return `<article style="--tn:'${i}'">
  <header class="hero"><div class="bc"><a href="#/">${SUBJECT.name}</a> <span>§ ${i}</span></div><h2>${t.title}</h2>${t.summary ? `<p>${t.summary}</p>` : ''}
    <div class="meta">${semPills(t)}${t.where ? `<span class="badge where">${t.where}</span>` : ''}<span>${t.sections.length} sekcí · ${(t.qa || []).length} otázek</span>${src}<button class="lnk${done.has(t.id) ? ' on' : ''}" data-done aria-pressed="${done.has(t.id)}">${done.has(t.id) ? '☑ naučeno' : '☐ označit jako naučené'}</button></div></header>
  ${t.vocab?.length || t.key?.length ? `<div class="intro">${t.vocab?.length ? `<aside class="mn vocab" id="${t.id}-vocab"><div class="mh">Slovníček</div><dl>${t.vocab.map(v => `<div><dt>${v.w}</dt><dd>${v.x}</dd></div>`).join('')}</dl></aside>` : ''}
    ${t.key?.length ? `<div class="key"><div class="kh">V kostce</div><ol>${t.key.map(k => `<li>${k}</li>`).join('')}</ol></div>` : ''}</div>` : ''}
  ${t.sections.map((s, k) => `<section id="${sid(t, k)}"><h3><span class="sn">${i}.${k + 1}</span>${s.title}</h3>${s.blocks.map(block).join('')}</section>`).join('')}
  ${t.mistakes?.length ? `<section class="mist" id="${t.id}-mist"><h3><span class="sn">${i}.!</span>Časté chyby</h3><ul>${t.mistakes.map(m => `<li>${m}</li>`).join('')}</ul></section>` : ''}
  <div class="qa-card" id="${t.id}-qa"><h3><span class="sn">${i}.Q</span>Otázky k procvičení</h3>
    <div class="row"><button data-fc="start" class="on">Zkoušet kartičkami</button><button data-qa="open">Zobrazit odpovědi</button><button data-qa="close">Skrýt</button></div>
    <div id="fc"></div>
    ${(t.qa || []).map(q => `<details class="qa"><summary>${q.q}</summary><div class="a">${q.a}</div></details>`).join('')}</div>
  <nav class="pager">${prev ? `<a href="#/${prev.id}"><span>← předchozí</span>${prev.title}</a>` : '<span></span>'}${next ? `<a class="nx" href="#/${next.id}"><span>další →</span>${next.title}</a>` : ''}</nav>
  </article>`;
}
// obsah stránky – vnořený pod aktuálním tématem v levém panelu (jako strom wiki)
function tocHTML(t) {
  const i = topics.indexOf(t);
  return `<div class="toc">${t.sections.map((s, k) => `<a href="#" data-go="${sid(t, k)}"><span>${i}.${k + 1}</span>${s.title}</a>`).join('')}${t.mistakes?.length ? `<a href="#" data-go="${t.id}-mist"><span>${i}.!</span>Časté chyby</a>` : ''}<a href="#" data-go="${t.id}-qa"><span>${i}.Q</span>Otázky</a></div>`;
}
function home() {
  const ok = topics.filter(t => !locked(t) && inG(t) && inS(t)), wip = topics.filter(t => locked(t) && inG(t) && inS(t)), cnt = ok.filter(t => !GROUPS || t.group), nd = cnt.filter(t => done.has(t.id)).length;
  const card = t => { const i = topics.indexOf(t), l = locked(t);
    return `<${l ? 'div' : 'a href="#/' + t.id + '"'} class="tcard${l ? ' lock' : ''}${done.has(t.id) ? ' done' : ''}"><div class="n">${num(i)}</div>${l || !(t.lec || t.sem) ? '' : `<div class="lecs">${lecPills(t, 1)}</div>`}<b>${t.title}</b>
    <span class="s">${t.summary || ''}</span>${l ? '<span class="wip">Nedodělané – chybí podklady</span>' : `<div class="f"><span>${t.sections.length} sekcí</span><span>${(t.qa || []).length} otázek</span><span class="okm">${done.has(t.id) ? '✔' : ''}</span></div>`}</${l ? 'div' : 'a'}>`; };
  return `<header class="hero"><div class="bc">${SUBJECT.code || ''}</div><h2>${SUBJECT.name}</h2><p>${SUBJECT.desc || ''}</p>
  <div class="meta"><span>${cnt.length} témat · ${cnt.reduce((a, t) => a + (t.qa || []).length, 0)} otázek · naučeno ${nd} z ${cnt.length}</span></div></header>
  ${gTabs(1)}${semBar(1)}${curS ? `<div class="notice">Zobrazena jen témata potřebná na <b>cvičení ${curS}: ${SEMS.find(x => x.n === curS).h}</b>${SEMS.find(x => x.n === curS).all ? ' (všechna témata ze cvičení)' : ''}. Filtr platí i pro menu vlevo; zrušíš ho tlačítkem „Vše“.</div>` : ''}
  <div class="grid tlist idx">${ok.map(card).join('')}</div>
  ${wip.length ? `<div class="gh">Nedodělané (${wip.length})</div><div class="notice">K těmto tématům nebyly dodány podklady, proto jsou zatím zamčená. Po dodání materiálů se odemknou.</div><div class="grid tlist" style="margin-top:12px">${wip.map(card).join('')}</div>` : ''}`;
}
// myšlenková mapa (#/mapa): widget 'mapa' z <předmět>/map.js – kostra předmětu + sekce a pojmy z témat
const mapHTML = () => `<header class="hero"><div class="bc"><a href="#/">${SUBJECT.name}</a> <span>mapa</span></div><h2>Myšlenková mapa</h2><p>Klikni na uzel – rozbalí se a vpravo dole uvidíš vysvětlení a odkaz do kapitoly. Najetím myší se ukáže krátký popis.</p></header>${block({ t: 'widget', name: 'mapa' })}`;
// hledání: bez ohledu na diakritiku a velikost písmen, víceslovný dotaz = všechna slova ve stejné části; fold() drží délku textu (kvůli zvýraznění)
const fold = x => [...x].map(c => c.length > 1 ? c : c.normalize('NFD')[0].toLowerCase()).join('');
// nálezy v tématech tohoto předmětu (volá se i z iframe ostatních předmětů, viz loadOthers)
function findHits(q) {
  const flat = v => typeof v === 'string' || typeof v === 'number' ? v : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => k !== 't').map(([, y]) => flat(y)).join(' ') : ''; // klíč t = typ bloku (def, svg …), ne text; // rekurzivně: bloky mají vnořené objekty (cols, steps, kids …)
  const strip = x => String(x).replace(/<[^>]+>/g, ' ').replace(/\$\$?([^$]+)\$\$?/g, (m, t) => SUBJECT.math && typeof MATH !== 'undefined' ? MATH.plain(t) : m).replace(/\s+/g, ' ').trim(), ws = fold(q).split(/\s+/).filter(Boolean);
  const ok = x => { const f = fold(x); return ws.every(w => f.includes(w)); };
  return topics.filter(t => !locked(t)).map(t => ({ t, parts: [
    ...t.sections.flatMap((s, k) => s.blocks.map(b => [s.title, strip(flat(b)), sid(t, k)])),
    ...(t.vocab || []).map(v => ['Slovníček', strip(v.w + ' ' + v.x), t.id + '-vocab']),
    ['V kostce', strip(flat(t.key || [])), ''], ['Časté chyby', strip(flat(t.mistakes || [])), ''],
    ...(t.qa || []).map(x => ['Otázky', strip(x.q + ' ' + x.a), ''])
  ].filter(([, x]) => x && ok(x)) })).filter(h => h.parts.length || ok(strip(h.t.title))).map(h => ({ ...h, tm: ok(strip(h.t.title)) })).sort((a, b) => b.tm - a.tm || b.parts.length - a.parts.length); // nejdřív téma s dotazem v názvu, pak podle počtu nálezů
}
// ostatní předměty: seznam z kořenového index.html, každý se jednou načte do skrytého iframe (shortcut: nefunguje z file://, tam se hledá jen v tomto předmětu)
let others;
const loadOthers = () => others ||= fetch('../../index.html').then(r => r.text())
  .then(t => [...new DOMParser().parseFromString(t, 'text/html').querySelectorAll('a.tcard')].map(a => a.getAttribute('href')).filter(h => h.split('/').at(-2) !== SUBJECT.id))
  .then(hs => Promise.all(hs.map(h => new Promise(res => { const f = Object.assign(document.createElement('iframe'), { hidden: true, src: '../../' + h, onload: () => res({ win: f.contentWindow, base: '../../' + h }), onerror: () => res(null) }); document.body.append(f); }))))
  .then(r => r.filter(x => x?.win.SUBJECT && x.win.findHits)).catch(() => []);
let othersDone;
function search(q) {
  const draw = (groups, loading) => {
    const mark = (() => { const re = new RegExp(fold(q).split(/\s+/).filter(Boolean).map(reEsc).join('|'), 'g');
      return x => { const f = fold(x), m = f.search(re), st = Math.max(0, m - 50), seg = x.slice(st, m + 110), fs = f.slice(st, m + 110); let o = '', i = 0; for (const r of fs.matchAll(re)) { o += esc(seg.slice(i, r.index)) + '<mark>' + esc(seg.slice(r.index, r.index + r[0].length)) + '</mark>'; i = r.index + r[0].length; } return (st ? '…' : '') + o + esc(seg.slice(i)) + (x.length > m + 110 ? '…' : ''); }; })();
    const all = groups.flatMap(g => g.hits), n = all.reduce((a, h) => a + h.parts.length, 0);
    return `<h2 style="margin-top:0">Hledání: „${esc(q)}“</h2><p class="mu">${all.length ? `${n} nálezů v ${all.length} tématech – klikni na nález a skočíš přímo do sekce.` : ''}</p>`
      + groups.filter(g => g.hits.length).map(g => `<div class="gh">${g.name} <span class="mu">· ${g.hits.length}</span></div>` + g.hits.map(({ t, parts }) => `<div class="card"><a href="${g.base}#/${t.id}"><b>${t.title}</b></a>${parts.length ? ` <span class="mu">· ${parts.length}×</span>` : ''}${parts.slice(0, 4).map(([sec, x, id]) => `<div class="hit"><a href="${g.base}#/${t.id}" ${g.base ? '' : `data-sec="${id}" `}class="hl"><b>${sec}</b>: ${mark(x)}</a></div>`).join('')}${parts.length > 4 ? `<div class="hit mu">… a dalších ${parts.length - 4}</div>` : ''}</div>`).join('')).join('')
      + (loading ? '<p class="mu">Načítám ostatní předměty…</p>' : all.length ? '' : '<p>Nic nenalezeno. Zkus kratší nebo jiné slovo (hledá se i bez diakritiky).</p>');
  };
  const mine = { name: SUBJECT.name, base: '', hits: findHits(q) }, withOthers = os => [mine, ...os.map(o => ({ name: o.win.SUBJECT.name, base: o.base, hits: o.win.findHits(q) }))];
  if (othersDone) return draw(withOthers(othersDone), false);
  loadOthers().then(os => { othersDone = os; if (window._q === q) $('#main').innerHTML = draw(withOthers(os), false); });
  return draw([mine], true);
}
function nav() {
  const nd = topics.filter(t => !locked(t) && inG(t));
  const ct = topics.find(t => location.hash === '#/' + t.id && !locked(t));
  $('#side').innerHTML = `<div class="shead">${gTabs()}${semBar()}<div class="prog"><i style="width:${nd.length ? nd.filter(t => done.has(t.id)).length / nd.length * 100 : 0}%"></i></div>
  <a href="#/" class="${!location.hash.slice(2) ? 'cur' : ''}"><span class="n">⌂</span>Přehled</a>${window.WIDGETS?.mapa ? `<a href="#/mapa" class="${location.hash === '#/mapa' ? 'cur' : ''}"><span class="n">◇</span>Myšlenková mapa</a>` : ''}</div><div class="snav"><div class="grp">Témata</div>
  ${topics.map((t, i) => !inG(t) || !inS(t) ? '' : locked(t) ? `<a class="lock" title="Nedodělané – chybí podklady"><span class="n">${num(i)}</span>${t.title}</a>` : `<a href="#/${t.id}" class="${location.hash === '#/' + t.id ? 'cur' : ''}" title="${t.title}"><span class="n">${num(i)}</span><span class="tt">${t.title}</span>${lecPills(t)}${done.has(t.id) ? '<span class="ok">✔</span>' : ''}</a>${ct === t ? tocHTML(t) : ''}`).join('')}</div>`;
  const sn = $('#side .snav'), cur = sn?.querySelector('a.cur'); // aktuální téma ať je v seznamu vidět
  if (cur && (cur.offsetTop < sn.scrollTop || cur.offsetTop + cur.offsetHeight > sn.scrollTop + sn.clientHeight)) sn.scrollTop = cur.offsetTop - sn.clientHeight / 3;
}
// kartičky: náhodné pořadí, sebehodnocení Vím / Nevím, na konci opakování nezvládnutých
let fc;
function fcRender() {
  const box = $('#fc'); if (!box) return;
  if (!fc) return void (box.innerHTML = '');
  if (fc.i >= fc.order.length) {
    box.innerHTML = `<div class="fc"><div class="q">Hotovo: ${fc.ok} / ${fc.order.length}</div>${fc.bad.length ? `<p>Nezvládnuté: ${fc.bad.length}</p><button data-fc="redo" class="on">Zopakovat nezvládnuté</button> ` : '<p>Všechno správně 🎉</p>'}<button data-fc="stop">Zavřít</button></div>`; return;
  }
  const q = fc.t.qa[fc.order[fc.i]];
  box.innerHTML = `<div class="fc"><div class="cnt"><span>${fc.i + 1} / ${fc.order.length}</span><span>✔ ${fc.ok} · ✘ ${fc.bad.length}</span></div><div class="q">${q.q}</div>
  ${fc.show ? `<div class="a">${q.a}</div><button class="yes" data-fc="yes">✔ Věděl(a) jsem</button> <button class="no" data-fc="no">✘ Nevěděl(a) jsem</button>` : '<button data-fc="show" class="on">Ukázat odpověď</button>'} <button data-fc="stop">Konec</button></div>`;
}
function fcAct(a) {
  const t = location.hash.startsWith('#/anki/') ? ankiT(decodeURIComponent(location.hash.slice(7))) : topics.find(x => '#/' + x.id === location.hash);
  if (a === 'stop' && location.hash.startsWith('#/anki/')) return void (location.hash = '#/anki');
  if (a === 'start') { fc = { t, order: t.qa.map((_, i) => i).sort(() => Math.random() - .5), i: 0, ok: 0, bad: [], show: false }; }
  else if (a === 'redo') fc = { ...fc, order: fc.bad, i: 0, ok: 0, bad: [], show: false };
  else if (a === 'stop') fc = null;
  else if (a === 'show') fc.show = true;
  else { a === 'yes' ? fc.ok++ : fc.bad.push(fc.order[fc.i]); fc.i++; fc.show = false; }
  fcRender();
}
// režim Anki (#/anki): balíčky = témata (+ vše najednou), zkoušení kartičkami na #/anki/<id>, stažení pro Anki
const ankiT = id => id === 'vse' ? { title: 'Všechny otázky', qa: topics.filter(t => !locked(t) && inG(t)).flatMap(t => t.qa || []) } : topics.find(t => t.id === id && !locked(t) && t.qa?.length);
function ankiList() {
  const ts = topics.filter(t => !locked(t) && inG(t) && t.qa?.length), all = ts.reduce((a, t) => a + t.qa.length, 0);
  const card = (id, n, title, s, cnt) => `<a href="#/anki/${id}" class="tcard"><div class="n">${n}</div><b>${title}</b><span class="s">${s}</span><div class="f"><span>${cnt} kartiček</span></div></a>`;
  $('#main').innerHTML = `<div class="crumb">${SUBJECT.name} / Anki kartičky</div><header class="hero"><div><h2>Anki kartičky</h2><p>Vyber balíček a zkoušej se: otázka → odpověď → Věděl(a) / Nevěděl(a), nezvládnuté si zopakuješ. Celý předmět si můžeš stáhnout i do aplikace Anki.</p></div></header>
  ${gTabs(true)}<p><button class="on" data-anki="dl">⬇ Stáhnout pro Anki (${SUBJECT.name})</button> <small>v Anki: Soubor → Importovat; balíček podle témat</small></p>
  <div class="grid tlist">${card('vse', '∞', 'Všechny otázky', 'Kartičky ze všech témat najednou, náhodně promíchané.', all)}${ts.map(t => card(t.id, num(topics.indexOf(t)), t.title, t.summary || '', t.qa.length)).join('')}</div>`;
}
function ankiDeck(id) {
  const t = ankiT(id); if (!t) return void (location.hash = '#/anki');
  $('#main').innerHTML = `<div class="crumb"><a href="#/anki">Anki kartičky</a> / ${SUBJECT.name}</div><header class="hero"><div><h2>${t.title}</h2><p>${t.qa.length} kartiček v náhodném pořadí.</p></div></header><div id="fc"></div>`;
  fcAct('start');
}
// kvíz (#/kviz): window.QUIZZES = [{ id, title, desc, items }] z <předmět>/quiz.js (výběr na #/kviz, kvíz na #/kviz/<id>); otázka je „zapamatovaná“ po QZ_N správných odpovědích v řadě, špatná odpověď streak nuluje a otázku vrátí na konec kola
const QZ_N = 2, qzKey = u => KEY + '-quiz-' + u.id, shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
let qz;
function qzList() {
  $('#main').innerHTML = `<div class="crumb">${SUBJECT.name} / Kvízy</div><header class="hero"><div><h2>Kvízy</h2><p>Vyber kvíz. Otázky i odpovědi se míchají a kvíz se opakuje, dokud ho nemáš zapamatovaný.</p></div></header>
  <div class="grid tlist">${QUIZZES.map((u, i) => { const P = store.get(qzKey(u), {}), m = u.items.filter(x => (P[x.q] || 0) >= QZ_N).length;
    return `<a href="#/kviz/${u.id}" class="tcard${m === u.items.length ? ' done' : ''}"><div class="n">${num(i + 1)}</div><b>${u.title}</b><span class="s">${u.desc || ''}</span><div class="f"><span>${u.items.length} otázek</span><span>${m === u.items.length ? '<span style="color:var(--ok)">✔ zapamatováno</span>' : `zapamatováno ${m}/${u.items.length}`}</span></div></a>`; }).join('')}</div>`;
}
function qzRender() {
  const QUIZ = qz.qu, P = store.get(qzKey(QUIZ), {}), n = QUIZ.items.length, left = QUIZ.items.filter(x => (P[x.q] || 0) < QZ_N);
  if (!qz.cur && left.length) {
    if (!qz.queue.length) qz.queue = shuffle(left);
    qz.cur = qz.queue.shift(); qz.pick = null; qz.opts = shuffle(qz.cur.a.map((t, i) => ({ t, ok: !i })));
  }
  const body = !left.length && qz.pick == null ?`<div class="fc"><div class="q">Všech ${n} otázek máš zapamatovaných 🎉</div><button data-qz="reset" class="on">Začít znovu od nuly</button></div>`
    : `<div class="fc"><div class="cnt"><span>Zbývá naučit: ${left.length} z ${n}</span><span>zapamatování = ${QZ_N}× správně za sebou</span></div><div class="q">${qz.cur.q}</div>
    <div class="qz-opts">${qz.opts.map((o, k) => `<button class="qz-o${qz.pick == null ? '' : o.ok ? ' ok' : k === qz.pick ? ' bad' : ''}" data-qz="pick" data-k="${k}"${qz.pick == null ? '' : ' disabled'}><b>${'ABCD'[k]}</b>${o.t}</button>`).join('')}</div>
    ${qz.pick == null ? '' : `<p>${qz.opts[qz.pick].ok ? '✔ Správně' : '✘ Špatně – správná odpověď je zvýrazněná.'} (${P[qz.cur.q] || 0}/${QZ_N})</p><button data-qz="next" class="on">Další →</button>`}</div>`;
  $('#main').innerHTML = `<div class="crumb"><a href="#/kviz">Kvízy</a> / ${SUBJECT.name}</div><header class="hero"><div><h2>${QUIZ.title}</h2><p>Otázky i odpovědi se míchají; kvíz se opakuje, dokud nemáš všechno zapamatované.</p></div></header>
  <div class="stats"><div><b>${n - left.length}/${n}</b><span>zapamatováno</span></div></div>${body}${left.length && n > left.length ? '<p><button data-qz="reset">Resetovat pokrok</button></p>' : ''}`;
}
function qzAct(a, k) {
  const P = store.get(qzKey(qz.qu), {});
  if (a === 'pick' && qz.pick == null) {
    qz.pick = +k; const ok = qz.opts[qz.pick].ok;
    P[qz.cur.q] = ok ? (P[qz.cur.q] || 0) + 1 : 0; store.set(qzKey(qz.qu), P);
    if (!ok) qz.queue.push(qz.cur);
  } else if (a === 'next') qz.cur = qz.pick = null;
  else if (a === 'reset') { store.set(qzKey(qz.qu), {}); qz = { qu: qz.qu, queue: [] }; }
  qzRender();
}
function route() {
  const h = decodeURIComponent(location.hash.slice(2)), m = $('#main');
  document.body.classList.remove('nav'); spy?.disconnect(); fc = null;
  let i = topics.findIndex(t => t.id === h);
  if (i >= 0 && locked(topics[i])) { location.hash = '#/'; return; }
  const isAnki = /^anki(\/|$)/.test(h), q = h.startsWith('?q='), isQz = /^kviz(\/|$)/.test(h) && window.QUIZZES, qu = isQz && QUIZZES.find(u => 'kviz/' + u.id === h);
  if (GROUPS && i >= 0 && topics[i].group && topics[i].group !== curG) setG(topics[i].group);
  m.className = i >= 0 ? 'topic' : '';
  if (isAnki) h === 'anki' ? ankiList() : ankiDeck(h.slice(5)); else
  if (isQz) { qu ? (qz = { qu, queue: [] }, qzRender()) : qzList(); } else
  m.innerHTML = q ? search(h.slice(3)) : i >= 0 ? topicHTML(topics[i], i) : h === 'mapa' && window.WIDGETS?.mapa ? mapHTML() : home();
  $('#ankibtn').textContent = isAnki ? 'Skripta' : 'Anki';
  if (window.QUIZZES) $('#quizbtn').textContent = isQz ? 'Skripta' : 'Kvízy';
  $$('.wg').forEach(el => { const b = WGB[+el.dataset.wi]; window.WIDGETS?.[b.name]?.(el, b); });
  document.title = (i >= 0 ? topics[i].title + ' – ' : '') + SUBJECT.name;
  if (!q && document.activeElement !== $('#q')) window._q = '';
  nav(); if (q) window._q = h.slice(3); if (document.activeElement !== $('#q')) $('#q').value = q ? window._q : ''; // při psaní pole nepřepisovat
  if (!q && document.activeElement !== $('#q')) document.body.classList.remove('srch'); // mobil: zavřít pole po přechodu na výsledek
  scrollTo(0, 0); if (window._sec) { document.getElementById(window._sec)?.scrollIntoView({ behavior: 'instant' }); window._sec = ''; }
  if (i >= 0) { // zvýraznění aktuální sekce v obsahu
    const links = $$('.toc a');
    spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle('act', a.dataset.go === e.target.id))), { rootMargin: '-60px 0px -70% 0px' });
    $$('article section, .qa-card, .vocab').forEach(s => spy.observe(s));
  }
}
document.addEventListener('click', e => {
  const gt = e.target.closest('[data-grp]'); if (gt) { setG(gt.dataset.grp); const t = topics.find(x => '#/' + x.id === location.hash); if (t?.group && t.group !== curG) location.hash = '#/'; route(); return; }
  const sb = e.target.closest('[data-sem]'); if (sb) { curS = +sb.dataset.sem; store.set(semKey, curS); route(); return; }
  const g = e.target.closest('[data-go]'), qa = e.target.dataset.qa, f = e.target.dataset.fc;
  const sh = e.target.closest('[data-sec]'); if (sh) window._sec = sh.dataset.sec;
  if (g) { e.preventDefault(); document.body.classList.remove('nav'); document.getElementById(g.dataset.go)?.scrollIntoView(); }
  if (qa) $$('details.qa').forEach(d => d.open = qa === 'open');
  if (f) fcAct(f);
  if (e.target.dataset.anki === 'dl') ankiDl();
  const z = e.target.closest('[data-qz]'); if (z) qzAct(z.dataset.qz, z.dataset.k);
  const h3 = e.target.closest('article section>h3'); if (h3) h3.parentElement.classList.toggle('fold');
  if (e.target.closest('[data-done]')) { const id = topics.find(t => '#/' + t.id === location.hash).id; done.has(id) ? done.delete(id) : done.add(id); store.set(KEY + '-done', [...done]); const y = scrollY; route(); scrollTo(0, y); }
});
// Anki: textový import (Soubor → Importovat), 1 řádek = otázka, odpověď, balíček podle tématu, štítek; zamčená témata vynechá
const ankiTxt = () => {
  const f = s => '"' + String(s).replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (m, d, t) => SUBJECT.math ? (d ? '\\[' + d + '\\]' : '\\(' + t + '\\)') : m).replace(/[\t\r\n]+/g, ' ').replace(/"/g, '""') + '"';
  const deck = `Skripta ČZU::${SUBJECT.name}`;
  return ['#separator:tab', '#html:true', '#notetype:Basic', '#deck column:3', '#tags column:4',
    ...topics.filter(t => !locked(t)).flatMap(t => (t.qa || []).map(x => [x.q, x.a, `${deck}::${num(t.order)} ${t.title}`, `${SUBJECT.id}::${t.id}`].map(f).join('\t')))].join('\n');
};
const ankiDl = () => Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([ankiTxt()], { type: 'text/plain' })), download: `anki-${SUBJECT.id}.txt` }).click();
addEventListener('DOMContentLoaded', () => {
  topics = T.sort((a, b) => a.order - b.order);
  { const b = Object.assign(document.createElement('button'), { id: 'ankibtn', title: 'Kartičky otázka → odpověď (zkoušení i stažení do Anki)', onclick: () => location.hash = location.hash.startsWith('#/anki') ? '#/' : '#/anki' }); $('#theme').before(b); }
  $('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  if (window.QUIZZES) { const b = document.createElement('button'); b.id = 'quizbtn'; b.onclick = () => location.hash = location.hash.startsWith('#/kviz') ? '#/' : '#/kviz'; $('#theme').before(b); }
  // hledání v liště (jedno pole, nepřekresluje se při psaní); na mobilu se otevírá tlačítkem 🔍
  { const i = Object.assign(document.createElement('input'), { id: 'q', type: 'search', placeholder: 'Hledat ve skriptech   /', onfocus: () => loadOthers(), oninput: e => { window._q = e.target.value.trim(); if (window._q.length > 1) location.hash = '#/?q=' + encodeURIComponent(window._q); else if (location.hash.startsWith('#/?q=')) location.hash = '#/'; } });
    const b = Object.assign(document.createElement('button'), { id: 'sbtn', textContent: '⌕', title: 'Hledat', onclick: () => { document.body.classList.toggle('srch'); i.focus(); } });
    $('.top h1').after(i); i.before(b); }
  addEventListener('keydown', e => { const i = $('#q'), a = document.activeElement, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) { e.preventDefault(); document.body.classList.add('srch'); i.focus(); }
    else if (e.key === 'Escape' && a === i) { i.value = window._q = ''; i.blur(); document.body.classList.remove('srch'); location.hash = '#/'; } });
  $('#burger').onclick = () => document.body.classList.toggle('nav');
  setTheme(store.get('theme', 'dark')); route();
});
addEventListener('hashchange', route);
