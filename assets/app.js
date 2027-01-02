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
const pl = (n, a, b, c) => `${n} ${n === 1 ? a : n > 1 && n < 5 ? b : c}`, nSec = n => pl(n, 'sekce', 'sekce', 'sekcí'), nQa = n => pl(n, 'otázka', 'otázky', 'otázek');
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


// interaktivní bloky: { t: 'widget', name, title, x } – kód widgetu je v <předmět>/*.js a registruje se do window.WIDGETS[name] = (element, blok) => …
// tělo rámečku: x = úvodní věta, volitelně items = odrážky (definice, příklady, upozornění)
const boxBody = b => (b.items?.length ? `${b.x ? `<p class="lead">${b.x}</p>` : ''}<ul>${b.items.map(i => `<li>${i}</li>`).join('')}</ul>` : b.x);
const WGB = [];
// obrázek s popiskem „Obr. 15.3 Název. Popis“; číslo no dopočítá sectionHTML podle zdrojového tématu
const figure = (x, h, c, no) => `<figure class="fig"><div class="dg">${x}</div><figcaption><span class="fn">Obr. ${no}</span>${h ? `<b>${h}.</b> ` : ''}${c || ''}</figcaption></figure>`;
const vt = b => b.title ? `<div class="vt">${b.title}</div>` : '';
// počty sloupců mřížky podle počtu položek n (žádná osamocená položka na konci): nejvýš 2, 3, 4 a 6 sloupců
const cols = n => [2, 3, 4, 6].map(m => `--c${m}:${Math.ceil(n / Math.ceil(n / m))}`).join(';');
const LBL = { tip: 'Zapamatuj si', warn: 'Pozor', ex: 'Příklad' };
// tabulka hodnot; sloupce s binárními čísly se kreslí jako bitové buňky (jako v diagramech).
// Sloupec je binární, když ≥ 75 % jeho buněk tvoří jen 0/1 (aspoň 2 číslice, mezery = skupiny) a hlavička zmiňuje „bin“/„kód“,
// nebo některá hodnota začíná nulou (desítková čísla 10, 100 tak zůstanou čísly), případně má stejnou hlavičku jako binární sloupec. Má-li tabulka záporná čísla, první bit je znaménko → zvýraznění.
const isBin = c => /^[01]{2,}( [01]+)*$/.test(c);
const bits = (c, sg) => `<span class="bits">${[...c].map((d, i) => d === ' ' ? '<i class="gap"></i>' : `<i${sg && !i ? ' class="s"' : ''}>${d}</i>`).join('')}</span>`;
// strojové písmo jen ve sloupci, kde většinu buněk tvoří kódy: bity, hex, adresy, operátory (ne věty ani běžná čísla)
const isCode = c => /^(?:0x[\dA-F]+|#[\dA-F]{3,8}|[01]{2,}(?:[ .,][01]+)*|(?=.*\d)(?=.*[A-F])[\dA-F]{2,}|\d{1,3}(?:\.\d{1,3}){3}(?:\/\d+)?|[-+*/=<>!&|^~%]{1,3})$/.test(c.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
function grid(b) {
  const v = c => String(c ?? '').trim();
  const cols = b.t === 'table' ? [] : b.head.map((h, j) => {
    const cs = b.rows.map(r => v(r[j])).filter(c => c && !/^[—–-]$/.test(c)), n = cs.filter(isBin).length;
    return { all: n >= 2 && n >= cs.length * 0.75, hint: /bin|kód|kod/i.test(h) || cs.some(c => isBin(c) && c[0] === '0') };
  });
  // tabulka rozdělená na poloviny vedle sebe: sloupec se stejnou hlavičkou jako binární sloupec je také binární
  const bin = cols.map((c, j) => c.all && (c.hint || cols.some((d, k) => d.all && d.hint && b.head[k] === b.head[j])));
  const sg = b.rows.some(r => r.some(c => /^[−-]\s?\d/.test(v(c))));
  const cell = (c, j) => !bin[j] ? c : isBin(v(c)) ? bits(v(c), sg) : String(c ?? '').replace(/\b[01]{4,}\b/g, m => bits(m, sg));
  const mono = b.head.map((h, j) => { const cs = b.rows.map(r => v(r[j])).filter(c => c && !/^[—–-]$/.test(c)); return !bin[j] && cs.length && !cs.some(c => c.includes('$')) && cs.filter(isCode).length >= cs.length * 0.6; });
  return `<div class="tbl${bin.some(Boolean) ? ' bin' : ''}"><table><thead><tr>${b.head.map(h => `<th scope="col">${/^[a-z]$/.test(h) ? `<span class="variable">${h}</span>` : h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((c, j) => `<td${mono[j] ? ' class="mo"' : ''}>${cell(c, j)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
// Srovnání: tabulka zarovnaná doleva. Stejný počet bodů → řádky; začínají-li body v řádku stejným „Hledisko:“, jde hledisko do prvního sloupce.
// Jiný počet bodů → sloupce nezávisle (bez falešného párování). Vysvětlení b.x („Srozumitelně“) je samostatný blok hned za tabulkou.
const vsLab = s => { const m = /^([^:<>]{2,24}):\s+/.exec(s); return m ? [m[1], s.slice(m[0].length)] : ['', s]; };
function versus(b) {
  const n = b.cols.length, C = b.cols, same = C.every(c => c.items.length === C[0].items.length);
  if (!same) return `${vt(b)}<div class="cmp free" style="--n:${n}">${C.map(c => `<div><div class="vh">${c.h}</div><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`;
  const rows = C[0].items.map((_, i) => {
    const q = C.map(c => vsLab(c.items[i])), k = q[0][0] && q.every(y => y[0] === q[0][0]) ? q[0][0] : '';
    return { k, c: C.map((c, m) => k ? q[m][1] : c.items[i]) };
  }), lab = rows.some(r => r.k);
  return `${vt(b)}<div class="cmp${lab ? ' lab' : ''}" role="table" style="--n:${n}"><div class="cr hd" role="row">${lab ? '<div class="ck" role="columnheader"></div>' : ''}${C.map(c => `<div class="vh" role="columnheader">${c.h}</div>`).join('')}</div>${rows.map(r => `<div class="cr" role="row">${lab ? `<div class="ck" role="rowheader">${r.k}</div>` : ''}${r.c.map(x => `<div role="cell">${x}</div>`).join('')}</div>`).join('')}</div>`;
}
const flatTree = r => r.kids?.length && !r.kids.some(k => k.kids?.length);
// Blok → HTML. no = číslo obrázku nebo příkladu.
function block(b, no = '') {
  switch (b.t) {
    case 'p': return `<p>${b.x}</p>`;
    case 'ul': case 'ol': return `<${b.t}>${b.items.map(i => `<li>${i}</li>`).join('')}</${b.t}>`;
    case 'flow': return `${vt(b)}<div class="flow" style="${cols(b.steps.length)}">${b.steps.map((s, k) => `<div class="fs"><span class="no">${k + 1}</span><b>${s.h}</b>${s.x ? `<p>${s.x}</p>` : ''}</div>`).join('')}</div>`;
    case 'pyramid': { const n = b.levels.length; return `${vt(b)}<div class="pyr">${b.levels.map((l, k) => `<div class="pl" style="width:${n > 1 ? 48 + 52 * k / (n - 1) : 100}%;--a:${(1 - k / (n + 1)).toFixed(2)}"><b>${l.h}</b>${l.x ? `<span>${l.x}</span>` : ''}</div>`).join('')}</div>`; }
    case 'tree': { // kořen nahoře; ploché větve = seznam pojem – vysvětlení, jinak větve 1. úrovně vedle sebe a hlubší úrovně pod nimi
      const box = (x, d) => `<div class="tn d${Math.min(d, 3)}"><b>${x.h}</b>${x.x ? `<span>${x.x}</span>` : ''}</div>`, r = b.root;
      if (flatTree(r)) return `${vt(b)}<div class="brs">${box(r, 0)}<dl>${r.kids.map(k => `<div><dt>${k.h}</dt>${k.x ? `<dd>${k.x}</dd>` : ''}</div>`).join('')}</dl></div>`;
      const nd = (x, d) => box(x, d) + (x.kids?.length ? `<div class="tk">${x.kids.map(c => `<div class="tc">${nd(c, d + 1)}</div>`).join('')}</div>` : '');
      return `${vt(b)}<div class="tree">${box(r, 0)}${r.kids?.length ? `<div class="tcols" style="${cols(r.kids.length)}">${r.kids.map(c => `<div class="tcol">${nd(c, 1)}</div>`).join('')}</div>` : ''}</div>`; }
    case 'timeline': return `${vt(b)}<div class="tl" style="${cols(b.items.length)}">${b.items.map(i => `<div class="ti"><div class="w">${i.when}</div><b>${i.h}</b>${i.x ? `<p>${i.x}</p>` : ''}</div>`).join('')}</div>`;
    case 'nums': return `${vt(b)}<div class="nums" style="${cols(b.items.length)}">${b.items.map(i => `<div class="nm"><b>${i.n}</b>${i.u ? `<em>${i.u}</em>` : ''}<span>${i.x}</span></div>`).join('')}</div>`;
    case 'icons': return `${vt(b)}<div class="icons" style="${cols(b.items.length)}">${b.items.map(i => `<div class="ic"><div class="ico" aria-hidden="true">${i.i}</div><b>${i.h}</b>${i.x ? `<span>${i.x}</span>` : ''}</div>`).join('')}</div>`;
    case 'versus': return versus(b);
    case 'vx': return `<div class="vx"><span class="lb">Srozumitelně</span>${b.x}</div>`;
    case 'table': case 'grid': return grid(b);
    case 'svg': return figure(b.x, b.title, b.cap, no);
    case 'how': return `<div class="how"><span class="lb">Jak číst a ovládat</span><ul>${b.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    case 'sol': return `<div class="box ex sol"><span class="lb">Řešení vzorového příkladu</span>${b.x}</div>`;
    case 'widget': WGB.push(b);
      return `<div class="wgl">Vyzkoušej si${!b.fig && b.title ? ': ' + b.title : ''}</div><div class="wg" data-wi="${WGB.length - 1}"></div>${b.cap ? `<p class="cap">${b.cap}</p>` : ''}`;
    case 'def': return `<div class="box def"><span class="lb">${b.term}</span>${boxBody(b)}</div>`;
    case 'law': return `<div class="box law"><span class="lb">${b.ref}</span>${boxBody(b)}</div>`;
    case 'ex': return `<div class="box ex"><div class="lb"><span>${LBL.ex} ${no}</span>${b.src ? `<span class="exsrc">${b.src}</span>` : ''}</div>${boxBody(b)}</div>`;
    default: return `<aside class="box ${b.t}"><span class="lb">${LBL[b.t] || b.t}</span>${boxBody(b)}</aside>`; // tip, warn
  }
}
// Složené bloky se pro sazbu rozpadnou: srovnání + „Srozumitelně“, widget = obrázek + návod + řešení + samotný prvek.
const parts = b => b.t === 'versus' && b.x ? [b, { t: 'vx', x: b.x }]
  : b.t === 'widget' ? [b.fig && { t: 'svg', x: b.fig, title: b.title, cap: b.figcap }, b.how && { t: 'how', items: b.how }, b.sol && { t: 'sol', x: b.sol }, b].filter(Boolean) : [b];
// Slovníček na okraji: heslo patří k sekci a bloku, kde se pojem poprvé objeví → [{ v, i, k: sekce, j: blok }].
// Porovnává se bez diakritiky a velikosti písmen a s volnou koncovkou („skutkový stav“ = „skutkového stavu“); nenalezené heslo jde k první sekci (v ZPN proto dostane pole s).
const glossCache = new WeakMap();
const toWords = s => fold(s.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ')).match(/[\p{L}\d]+|§/gu) || [];
const stem = w => w.length < 5 ? w : w.replace(/(?:ovi|emi|ami|ach|ich|ych|eho|emu|ymi|imi|ym|im|em|um|ou|[aeiouy])$/, '');
// ks = jen tyto sekce (okruh vkládá část tématu): heslo jde k prvnímu výskytu v nich, heslo bez výskytu se vynechá.
function glosses(t, ks) {
  if (!ks && glossCache.has(t)) return glossCache.get(t);
  const text = v => typeof v === 'string' ? v : Array.isArray(v) ? v.map(text).join(' ') : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => k !== 't' && k !== 'fig').map(([, x]) => text(x)).join(' ') : '';
  const B = t.sections.flatMap((s, k) => ks && !ks.includes(k) ? [] : s.blocks.map((b, j) => ({ k, j, w: toWords((j ? '' : s.title + ' ') + text(b.t === 'svg' ? [b.title, b.cap].filter(Boolean) : b)), d: b.t === 'svg' ? toWords(b.x) : [] })));
  const same = (y, x) => y === x || x.length > 2 && y?.startsWith(x) && y.length - x.length < (x.length < 4 ? 3 : 5);
  const out = (t.vocab || []).map((v, i) => {
    const alts = v.w.replace(/<[^>]+>/g, '').split(/[,;×/()=]|\s[–-]\s/).map(a => toWords(a).map(stem)).filter(a => a.length);
    // v.s = ručně určená sekce (začátek názvu); jinak slovní spojení v textu, pak všechna slova v jednom bloku v libovolném pořadí včetně popisků v kresbě
    const at = v.s ? B.find(b => t.sections[b.k].title.startsWith(v.s)) : B.find(b => alts.some(a => b.w.some((_, n) => a.every((x, m) => same(b.w[n + m], x)))))
      || B.find(b => alts.some(a => { const w = [...b.w, ...b.d]; return a.every(x => w.some(y => same(y, x))); }));
    return ks && !at ? null : { v, i, k: at?.k ?? 0, j: at?.j ?? 0 };
  }).filter(Boolean);
  if (!ks) glossCache.set(t, out);
  return out;
}
// Sekce k tématu t jako samostatné HTML (používá ho téma i stránky okruhů, které skládají sekce z různých témat).
// Čísla sekce, obrázků a příkladů patří zdrojovému tématu. Po vložení do stránky zavolej mountSections(kořen).
function sectionHTML(t, k, gs = glosses(t)) {
  const i = topics.indexOf(t), s = t.sections[k], all = t.sections.slice(0, k).flatMap(x => x.blocks).flatMap(parts);
  let fig = all.filter(b => b.t === 'svg').length, ex = all.filter(b => b.t === 'ex').length;
  const one = b => `<div class="bk k-${b.t}">${block(b, b.t === 'svg' ? `${i}.${++fig}` : b.t === 'ex' ? `${i}.${++ex}` : '')}</div>`;
  const gl = j => gs.filter(g => g.k === k && g.j === j).map(g => `<aside class="bk k-gl" id="${t.id}-g${g.i}" aria-label="Slovníček"><dl><dt>${g.v.w}</dt> <dd>${g.v.x}</dd></dl></aside>`).join('');
  return `<section class="sec" id="${sid(t, k)}"><h3><span class="sn">${i}.${k + 1}</span>${s.title}</h3><div class="sb">${s.blocks.map((b, j) => parts(b).map(one).join('') + gl(j)).join('')}</div></section>`;
}
// Oživí vložené sekce: mezery, vzorce, interaktivní prvky a velikost kreseb.
function mountSections(root) {
  spaceArticle(root);
  if (SUBJECT.math && typeof MATH !== 'undefined') {
    MATH.typeset(root);
    // M1: samostatné vzorce ($$…$$) do knižního rámečku s číslem rovnice (téma.pořadí)
    const eqCount = new Map();
    root.querySelectorAll('section.sec .mx.mdisp').forEach(el => {
      if (el.parentElement.classList.contains('eq-wrap')) return;
      const sn = el.closest('section.sec')?.querySelector('.sn')?.textContent || '';
      const ti = sn.split('.')[0] || '1';
      const n = (eqCount.get(ti) || 0) + 1;
      eqCount.set(ti, n);
      const wrap = document.createElement('div');
      wrap.className = 'eq-wrap';
      wrap.dataset.eq = `${ti}.${n}`;
      el.replaceWith(wrap);
      wrap.append(el);
    });
  }
  root.querySelectorAll('.wg:empty').forEach(el => { const b = WGB[+el.dataset.wi]; window.WIDGETS?.[b.name]?.(el, b); });
  fitFigures(root);
}

// Sekce se čte jedním sloupcem shora dolů v pořadí zdroje. Kresbám se jen jednou nastaví nejmenší šířka podle jejich písma
// (na počítači aspoň 11 px, na mobilu 9 px a posun do strany) a skoro plně široké tabulky se dorovnají na pravou hranu.
function fitFigures(root) {
  for (const svg of root.querySelectorAll('.fig svg')) {
    const vb = svg.viewBox.baseVal.width, ts = [...svg.querySelectorAll('text')]; if (!vb || !ts.length) continue;
    const need = Math.ceil(11.1 / Math.min(...ts.map(x => parseFloat(getComputedStyle(x).fontSize))) * vb);
    if (parseFloat(svg.style.maxWidth) < need) svg.style.maxWidth = need + 'px';
    svg.style.setProperty('--mn', Math.round(need * 9 / 11.1) + 'px'); svg.parentElement.style.setProperty('--need', need + 'px');
  }
  for (const x of root.querySelectorAll('.bk>.tbl:not(.bin)')) x.classList.toggle('st', x.offsetWidth > x.parentElement.clientWidth * 0.68);
}
// štítky přednášek (t.lec): odstín podle čísla, světlost podle motivu (CSS .lec.p)
const lecPills = t => semPills(t) + (t.lec || []).map(n => `<span class="lec p" title="Přednáška ${n}" style="--lh:${Math.round(n * 137.5 % 360)}">P${n}</span>`).join('');
const sid = (t, i) => `${t.id}-s${i}`;
// Nezalomitelné mezery patří jen do zobrazeného textu. Zdroj pro hledání a Anki zůstává beze změny.
function czechSpacing(text) {
  return text.replace(/\$\$[^$]+\$\$|\$[^$]+\$|(?<![^\s(„«])[kKsSvVzZoOuU] (?=\S|$)|§ (?=\d)|\d (?=(?:%|‰|°C|Kč|EUR|€|USD|[kMGT]?i?B|[kMGT]?bit|[kMGT]?Hz|[mun]?s|min|h|[cmk]?m[²³]?|[mk]?g|[mk]?l|[kmM]?W|[km]?V)(?![\p{L}\d]))/gu,
    match => match.startsWith('$') ? match : match.slice(0, -1) + '\u00a0');
}
function spaceArticle(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (!n.data.includes(' ') || n.parentElement.closest('svg,code,kbd,pre,script,style,button,select,textarea,.mx,.mo,.bits,.wg,[lang="en"]')) continue;
    const spaced = czechSpacing(n.data);
    if (spaced !== n.data) n.data = spaced;
  }
}
// Odhad doby čtení tématu (minuty): ~200 slov/min + 15 s na diagram (bez otázek k procvičení, ty jsou zvlášť).
const readCache = new WeakMap();
function readMin(t) {
  if (readCache.has(t)) return readCache.get(t);
  const strip = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\$\$?([^$]+)\$\$?/g, (m, x) => ' ' + (SUBJECT.math && typeof MATH !== 'undefined' ? MATH.plain(x) : x) + ' ').replace(/&[a-z]+;|&#\d+;/gi, ' ');
  const words = s => { const m = strip(s).match(/[\p{L}\d]+(?:[.,'’-][\p{L}\d]+)*/gu); return m ? m.length : 0; };
  const walk = v => typeof v === 'string' || typeof v === 'number' ? words(v)
    : Array.isArray(v) ? v.reduce((a, x) => a + walk(x), 0)
    : v && typeof v === 'object' ? Object.entries(v).reduce((a, [k, x]) => k === 't' || k === 'src' ? a : a + walk(x), 0) : 0;
  let w = words(t.title) + words(t.summary), figs = 0;
  for (const v of t.vocab || []) w += words(v.w) + words(v.x);
  for (const s of t.sections || []) {
    w += words(s.title);
    for (const b of s.blocks || []) {
      if (b.t === 'svg') { w += words(b.title) + words(b.cap); figs++; }
      else if (b.t === 'widget') { w += words(b.title) + words(b.figcap) + words(b.cap) + words(b.sol) + walk(b.how); if (b.fig) figs++; }
      else w += walk(b);
    }
  }
  w += walk(t.mistakes);
  const min = Math.max(1, Math.round(w / 200 + figs * 0.25));
  readCache.set(t, min);
  return min;
}
const fmtMin = m => m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h${m % 60 ? `\u00a0${m % 60}\u00a0min` : ''}`;
const qaCard = (qa, id, sn) => `<div class="qa-card" id="${id}"><h3>${sn}Otázky k procvičení</h3>
    <div class="row"><button data-fc="start" class="on">Zkoušet kartičkami</button><button data-qa="open">Zobrazit odpovědi</button><button data-qa="close">Skrýt</button></div>
    <div id="fc"></div>
    <div class="qas">${qa.map(q => `<details class="qa"><summary>${q.q}</summary><div class="a">${q.a}</div></details>`).join('')}</div></div>`;
const pager = (prev, next) => `<nav class="pager">${prev ? `<a href="#/${prev.id}"><span>← předchozí</span>${prev.title}</a>` : '<span></span>'}${next ? `<a class="nx" href="#/${next.id}"><span>další →</span>${next.title}</a>` : ''}</nav>`;
function topicHTML(t, i) {
  const src = t.src === 'doplneno' ? '<span class="badge sup" title="K tématu nebyly podklady – ověř v zákoně">doplněno mimo podklady</span>' : '<span class="badge src">z podkladů</span>';
  const sameG = x => !GROUPS || !x.group || !t.group || x.group === t.group, prev = topics.slice(0, i).reverse().find(x => !locked(x) && sameG(x)), next = topics.slice(i + 1).find(x => !locked(x) && sameG(x));
  return `<article>
  <header class="hero"><div class="bc"><a href="#/">${SUBJECT.name}</a> <span>§ ${i}</span></div><h2>${t.title}</h2>${t.summary ? `<p>${t.summary}</p>` : ''}
    <div class="meta">${semPills(t)}${t.where ? `<span class="badge where">${t.where}</span>` : ''}<span>${nSec(t.sections.length)} · ${nQa((t.qa || []).length)} · <span title="Odhad doby čtení (200 slov/min + 15 s na diagram, bez otázek)">~${readMin(t)}\u00a0min čtení</span></span>${src}${okrOf(t).length ? `<span>okruhy ${okrOf(t).map(o => `<a href="#/${o.id}" title="${o.title}">${o.n}</a>`).join(', ')}</span>` : ''}<button class="lnk${done.has(t.id) ? ' on' : ''}" data-done aria-pressed="${done.has(t.id)}">${done.has(t.id) ? '☑ naučeno' : '☐ označit jako naučené'}</button></div></header>
  ${t.key?.length ? `<section class="key" id="${t.id}-key"><h3>Rychlý přehled</h3><ul>${t.key.map(x => `<li>${x}</li>`).join('')}</ul></section>` : ''}
  ${t.sections.map((s, k) => sectionHTML(t, k)).join('')}
  ${t.mistakes?.length ? `<section class="mist" id="${t.id}-mist"><h3><span class="sn">${i}.!</span>Časté chyby</h3><ul>${t.mistakes.map(m => `<li>${m}</li>`).join('')}</ul></section>` : ''}
  ${qaCard(t.qa || [], t.id + '-qa', `<span class="sn">${i}.Q</span>`)}
  ${pager(prev, next)}
  </article>`;
}
// obsah stránky – vnořený pod aktuálním tématem v levém panelu (jako strom wiki)
function tocHTML(t) {
  const i = topics.indexOf(t);
  return `<div class="toc">${t.key?.length ? `<a href="#" data-go="${t.id}-key"><span>${i}.0</span>Rychlý přehled</a>` : ''}${t.sections.map((s, k) => `<a href="#" data-go="${sid(t, k)}"><span>${i}.${k + 1}</span>${s.title}</a>`).join('')}${t.mistakes?.length ? `<a href="#" data-go="${t.id}-mist"><span>${i}.!</span>Časté chyby</a>` : ''}<a href="#" data-go="${t.id}-qa"><span>${i}.Q</span>Otázky</a></div>`;
}
// ── okruhy ke zkoušce (#/okruhy, #/okruh/<n>) ────────────
// window.OKRUHY z <předmět>/okruhy.js jen odkazuje na sekce a otázky témat, text se nekopíruje (formát je popsaný v tom souboru).
// Výsledek: { id: 'okruh/5', n, title, plan, parts: [{ h, from: [{ t, k }], see: [{ t, k }] }], qa, min }
let okrCache;
function okruhy() {
  if (okrCache) return okrCache;
  const sec = ([id, s]) => { const t = topics.find(x => x.id === id && !locked(x)), k = t ? t.sections.findIndex(x => x.title.startsWith(s)) : -1; if (k < 0) console.error(`okruhy.js: nenalezeno ${id} „${s}“`); return k < 0 ? [] : [{ t, k }]; };
  return okrCache = (window.OKRUHY || []).map(o => {
    const parts = o.parts.map(p => ({ h: p.h, from: (p.from || []).flatMap(sec), see: (p.see || []).flatMap(sec) }));
    const secs = parts.flatMap(p => p.from);
    const qa = Object.entries(o.qa || {}).flatMap(([id, qs]) => qs.flatMap(q => topics.find(t => t.id === id && !locked(t))?.qa.find(x => x.q.replace(/<[^>]+>/g, '').startsWith(q)) || []));
    return { id: 'okruh/' + o.id, n: o.id, title: o.title, plan: o.plan, parts, secs, qa, min: readMin({ title: o.title, sections: secs.map(x => x.t.sections[x.k]) }) };
  });
}
const okrOf = t => okruhy().filter(o => o.secs.some(x => x.t === t));
const secLink = ({ t, k }, x) => `<a href="#/${t.id}" data-sec="${sid(t, k)}">${x || t.sections[k].title}</a>`;
function okruhList() {
  const O = okruhy(), nd = O.filter(o => done.has(o.id)).length, rest = topics.filter(t => !locked(t) && t.order && !O.some(o => o.parts.some(p => [...p.from, ...p.see].some(x => x.t === t))));
  return `<header class="hero"><div class="bc"><a href="#/">${SUBJECT.name}</a></div><h2>Okruhy ke zkoušce</h2><p>Každý okruh má osnovu odpovědi a pod ní celé části skript, které k němu patří, ve stejném pořadí jako podotázky.</p>
  <div class="meta"><span>${O.length} okruhů · ~${fmtMin(O.reduce((a, o) => a + o.min, 0))} čtení · umím ${nd} z ${O.length}</span></div></header>
  <div class="grid tlist">${O.map(o => `<a href="#/${o.id}" class="tcard${done.has(o.id) ? ' done' : ''}"><div class="n">${o.n}</div><b>${o.title}</b><span class="s">${o.parts.filter(p => p.from.length).map(p => p.h).join(' · ')}</span><div class="f"><span>${nSec(o.secs.length)}</span><span>${nQa(o.qa.length)}</span><span title="Odhad doby čtení">~${fmtMin(o.min)}</span><span class="okm">${done.has(o.id) ? '✔' : ''}</span></div></a>`).join('')}</div>
  ${rest.length ? `<div class="gh">Témata bez vlastního okruhu</div><p class="okr-rest">V seznamu okruhů nejsou, ale patří k látce předmětu: ${rest.map(t => `<a href="#/${t.id}">${t.title}</a>`).join(', ')}.</p>` : ''}`;
}
const soloPart = p => p.from.length === 1 && p.from[0].t.sections[p.from[0].k].title === p.h;
function okruhHTML(o) {
  const O = okruhy(), i = O.indexOf(o), prev = O[i - 1], next = O[i + 1], gs = new Map();
  for (const { t } of o.secs) if (!gs.has(t)) gs.set(t, glosses(t, o.secs.filter(x => x.t === t).map(x => x.k)));
  // zdroj se uvede jednou nad souvislou řadou sekcí ze stejného tématu
  // jediná sekce se stejným názvem jako část svůj nadpis neopakuje
  const part = (p, n) => `<div class="okp${soloPart(p) ? ' solo' : ''}" id="okr-${n + 1}"><div class="okh"><span>${n + 1}. část okruhu</span><h3>${p.h}</h3></div>
    ${p.from.map((x, m) => (p.from[m - 1]?.t === x.t ? '' : `<p class="oks">Ze skript: ${secLink(x, `${num(topics.indexOf(x.t))} ${x.t.title}`)}</p>`) + sectionHTML(x.t, x.k, gs.get(x.t))).join('')}
    ${p.see.length ? `<p class="oks">${p.from.length ? 'Souvisí' : 'Navazuje'}: ${p.see.map(x => secLink(x)).join(' · ')}</p>` : ''}</div>`;
  return `<article class="okr"><header class="hero"><div class="bc"><a href="#/">${SUBJECT.name}</a> / <a href="#/okruhy">Okruhy ke zkoušce</a> <span>${o.n} / ${O.length}</span></div><h2>${o.n}. ${o.title}</h2>
    <div class="meta"><span>${nSec(o.secs.length)} · ${nQa(o.qa.length)} · <span title="Odhad doby čtení">~${fmtMin(o.min)} čtení</span></span><button class="lnk${done.has(o.id) ? ' on' : ''}" data-done aria-pressed="${done.has(o.id)}">${done.has(o.id) ? '☑ umím' : '☐ označit, že umím'}</button></div></header>
  <section class="key" id="okr-plan"><h3>Osnova odpovědi</h3><ol>${o.plan.map(x => `<li>${x}</li>`).join('')}</ol></section>
  ${o.parts.map(part).join('')}
  ${qaCard(o.qa, 'okr-qa', '')}
  ${pager(prev, next)}</article>`;
}
const okruhToc = o => `<div class="toc"><a href="#" data-go="okr-plan"><span>▸</span>Osnova odpovědi</a>${o.parts.map((p, n) => `<a href="#" class="tp" data-go="okr-${n + 1}"><span>${n + 1}</span>${p.h}</a>${soloPart(p) ? '' : p.from.map(({ t, k }) => `<a href="#" data-go="${sid(t, k)}"><span></span>${t.sections[k].title}</a>`).join('')}`).join('')}<a href="#" data-go="okr-qa"><span>?</span>Otázky</a></div>`;
function semExamples() {
  if (!curS) return '';
  const semObj = SEMS.find(x => x.n === curS), re = semObj?.all ? /\bcvičení\s+\d+/i : new RegExp(`\\bcvičení\\s+${curS}\\b`, 'i'), list = [];
  const collect = strict => topics.forEach((t, ti) => {
    if (locked(t) || !inG(t) || !inS(t)) return;
    let en = 0;
    (t.sections || []).forEach((s, si) => (s.blocks || []).forEach(b => {
      if (b.t !== 'ex') return;
      en++;
      if (!strict || (b.src && re.test(b.src))) list.push({ t, ti, s, si, b, en });
    }));
  });
  collect(true);
  if (!list.length) collect(false);
  if (!list.length) return '';
  return `<div class="gh">Příklady ze cvičení ${curS}: ${semObj.h} (${list.length})</div><div class="sem-exs">${list.map(({ t, ti, s, si, b, en }) => `<div class="box ex"><div class="lb"><span class="exn">${LBL.ex} ${ti}.${en}</span>${b.src ? `<span class="exsrc">${b.src}</span>` : ''}<a class="exgo" href="#/${t.id}" data-sec="${sid(t, si)}">${ti}.${si + 1} ${s.title} →</a></div>${boxBody(b)}</div>`).join('')}</div>`;
}
function home() {
  const ok = topics.filter(t => !locked(t) && inG(t) && inS(t)), wip = topics.filter(t => locked(t) && inG(t) && inS(t)), cnt = ok.filter(t => !GROUPS || t.group), nd = cnt.filter(t => done.has(t.id)).length;
  const totalMin = cnt.reduce((a, t) => a + readMin(t), 0);
  const card = t => { const i = topics.indexOf(t), l = locked(t);
    return `<${l ? 'div' : 'a href="#/' + t.id + '"'} class="tcard${l ? ' lock' : ''}${done.has(t.id) ? ' done' : ''}"><div class="n">${num(i)}</div>${l || !(t.lec || t.sem) ? '' : `<div class="lecs">${lecPills(t)}</div>`}<b>${t.title}</b>
    <span class="s">${t.summary || ''}</span>${l ? '<span class="wip">Nedodělané – chybí podklady</span>' : `<div class="f"><span>${nSec(t.sections.length)}</span><span>${nQa((t.qa || []).length)}</span><span title="Odhad doby čtení">~${readMin(t)}\u00a0min</span><span class="okm">${done.has(t.id) ? '✔' : ''}</span></div>`}</${l ? 'div' : 'a'}>`; };
  return `<header class="hero"><div class="bc">${SUBJECT.code || ''}</div><h2>${SUBJECT.name}</h2><p>${SUBJECT.desc || ''}</p>
  <div class="meta"><span>${cnt.length} témat · ${cnt.reduce((a, t) => a + (t.qa || []).length, 0)} otázek · <span title="Celkový odhad doby čtení">~${fmtMin(totalMin)} čtení</span> · naučeno ${nd} z ${cnt.length}</span></div></header>
  ${gTabs(1)}${semBar(1)}${curS ? `<div class="notice">Zobrazena jen témata potřebná na <b>cvičení ${curS}: ${SEMS.find(x => x.n === curS).h}</b>${SEMS.find(x => x.n === curS).all ? ' (všechna témata ze cvičení)' : ''}. Filtr platí i pro menu vlevo; zrušíš ho tlačítkem „Vše“.</div>` : ''}
  ${window.OKRUHY ? `<a class="okl" href="#/okruhy"><b>Okruhy ke zkoušce</b><span>${okruhy().length} okruhů s osnovou odpovědi a částmi skript, které k nim patří · umím ${okruhy().filter(o => done.has(o.id)).length} z ${okruhy().length}</span></a>` : ''}
  <div class="grid tlist">${ok.map(card).join('')}</div>
  ${semExamples()}
  ${wip.length ? `<div class="gh">Nedodělané (${wip.length})</div><div class="notice">K těmto tématům nebyly dodány podklady, proto jsou zatím zamčená. Po dodání materiálů se odemknou.</div><div class="grid tlist" style="margin-top:12px">${wip.map(card).join('')}</div>` : ''}`;
}
// hledání (assets/search.js): bez ohledu na diakritiku a velikost písmen, víceslovný dotaz = všechna slova ve stejné části
const fold = SEARCH.fold;
// nálezy v tématech tohoto předmětu (volá se i z iframe ostatních předmětů, viz loadOthers)
function findHits(q) {
  const flat = v => typeof v === 'string' || typeof v === 'number' ? v : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => k !== 't').map(([, y]) => flat(y)).join(' ') : ''; // klíč t = typ bloku (def, svg …), ne text; // rekurzivně: bloky mají vnořené objekty (cols, steps, kids …)
  const strip = x => String(x).replace(/<[^>]+>/g, ' ').replace(/\$\$?([^$]+)\$\$?/g, (m, t) => SUBJECT.math && typeof MATH !== 'undefined' ? MATH.plain(t) : m).replace(/\s+/g, ' ').trim(), ws = fold(q).split(/\s+/).filter(Boolean);
  const ok = x => { const f = fold(x); return ws.every(w => f.includes(w)); };
  return topics.filter(t => !locked(t)).map(t => ({ t, parts: [
    ...t.sections.flatMap((s, k) => s.blocks.map(b => [s.title, strip(flat(b)), sid(t, k)])),
    ...(t.key || []).map(x => ['Rychlý přehled', strip(x), t.id + '-key']),
    ...(t.vocab || []).map((v, i) => ['Slovníček', strip(v.w + ' ' + v.x), `${t.id}-g${i}`]),
    ['Časté chyby', strip(flat(t.mistakes || [])), ''],
    ...(t.qa || []).map(x => ['Otázky', strip(x.q + ' ' + x.a), ''])
  ].filter(([, x]) => x && ok(x)) })).filter(h => h.parts.length || ok(strip(h.t.title))).map(h => ({ ...h, tm: ok(strip(h.t.title)) })).sort((a, b) => b.tm - a.tm || b.parts.length - a.parts.length); // nejdřív téma s dotazem v názvu, pak podle počtu nálezů
}
// rozsah hledání: 'all' = všechny předměty (aktuální první), 'here' = jen tento předmět; volba platí pro všechny předměty
const scope = () => store.get('searchScope', 'all');
const loadOthers = () => scope() === 'all' && SEARCH.load('../../', SUBJECT.id);
let othersDone;
function search(q) {
  const here = scope() === 'here', top = `<div class="gtabs big scope" role="tablist" aria-label="Rozsah hledání"><button data-scope="all" class="${here ? '' : 'on'}" aria-selected="${!here}">Všechny předměty</button><button data-scope="here" class="${here ? 'on' : ''}" aria-selected="${here}">Jen ${SUBJECT.name}</button></div>`;
  const mine = { name: SUBJECT.name, code: SUBJECT.code, base: '', hits: findHits(q) };
  if (here) return SEARCH.html(q, [mine], { top });
  loadOthers().then(os => { othersDone = os; return SEARCH.find(os, q); }).then(gs => { if (window._q === q && scope() === 'all' && location.hash.startsWith('#/?q=')) $('#main').innerHTML = SEARCH.html(q, [mine, ...gs], { top }); });
  return SEARCH.html(q, [mine], { loading: !othersDone, top });
}
const qPh = () => scope() === 'here' ? 'Hledat v předmětu   /' : 'Hledat ve všech skriptech   /';
function nav() {
  const prevTop = $('#side .snav')?.scrollTop || 0;
  const nd = topics.filter(t => !locked(t) && inG(t));
  const ct = topics.find(t => location.hash === '#/' + t.id && !locked(t)), O = window.OKRUHY && /^#\/okruh/.test(location.hash) && okruhy(), pr = O || nd; // v okruzích menu vypisuje okruhy místo témat
  $('#side').innerHTML = `<div class="shead">${O ? '' : gTabs() + semBar()}<div class="prog"><i style="width:${pr.length ? pr.filter(t => done.has(t.id)).length / pr.length * 100 : 0}%"></i></div>
  <a href="#/" class="${!location.hash.slice(2) ? 'cur' : ''}"><span class="n">⌂</span>Přehled</a>
  ${window.OKRUHY ? `<a href="#/okruhy" class="${location.hash === '#/okruhy' ? 'cur' : ''}"><span class="n">§</span>Okruhy ke zkoušce</a>` : ''}
  <a href="#/anki" class="${/^#\/anki(\/|$)/.test(location.hash) ? 'cur' : ''}"><span class="n">▤</span>Anki</a>
  ${window.QUIZZES?.length ? `<a href="#/kviz" class="${/^#\/kviz(\/|$)/.test(location.hash) ? 'cur' : ''}"><span class="n">?</span>Kvízy</a>` : ''}
  </div><div class="snav"><div class="grp">${O ? 'Okruhy' : 'Témata'}</div>
  ${O ? O.map(o => { const c = location.hash === '#/' + o.id; return `<a href="#/${o.id}" class="${c ? 'cur' : ''}"><span class="n">${num(o.n)}</span><span class="tt">${o.title}</span>${done.has(o.id) ? '<span class="ok">✔</span>' : ''}</a>${c ? okruhToc(o) : ''}`; }).join('') : topics.map((t, i) => !inG(t) || !inS(t) ? '' : locked(t) ? `<a class="lock" title="Nedodělané – chybí podklady"><span class="n">${num(i)}</span>${t.title}</a>` : `<a href="#/${t.id}" class="${location.hash === '#/' + t.id ? 'cur' : ''}" title="${t.title}"><span class="n">${num(i)}</span><span class="tt">${t.title}</span>${lecPills(t)}${done.has(t.id) ? '<span class="ok">✔</span>' : ''}</a>${ct === t ? tocHTML(t) : ''}`).join('')}</div>`;
  const sn = $('#side .snav'), cur = sn?.querySelector('a.cur'); // zachovej scroll a aktuální téma drž viditelné
  if (sn) sn.scrollTop = prevTop;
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
  const t = location.hash.startsWith('#/anki/') ? ankiT(decodeURIComponent(location.hash.slice(7))) : [...topics, ...okruhy()].find(x => '#/' + x.id === location.hash);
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
    return `<a href="#/kviz/${u.id}" class="tcard${m === u.items.length ? ' done' : ''}"><div class="n">${num(i + 1)}</div><b>${u.title}</b><span class="s">${u.desc || ''}</span><div class="f"><span>${nQa(u.items.length)}</span><span>${m === u.items.length ? '<span style="color:var(--ok)">✔ zapamatováno</span>' : `zapamatováno ${m}/${u.items.length}`}</span></div></a>`; }).join('')}</div>`;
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
  const isO = window.OKRUHY && /^okruh/.test(h), okr = isO && okruhy().find(o => o.id === h), read = i >= 0 || okr; // read = stránka se sekcemi skript
  if (GROUPS && i >= 0 && topics[i].group && topics[i].group !== curG) setG(topics[i].group);
  m.className = read ? 'topic' : '';
  if (isAnki) h === 'anki' ? ankiList() : ankiDeck(h.slice(5)); else
  if (isQz) { qu ? (qz = { qu, queue: [] }, qzRender()) : qzList(); } else
  m.innerHTML = isO ? okr ? okruhHTML(okr) : okruhList() : q ? search(h.slice(3)) : i >= 0 ? topicHTML(topics[i], i) : home();
  // registrační hmatníky (thumb index) na pravé hraně knihy
  const tabs = [
    { href: '#/', label: 'Přehled', on: !h || (!isAnki && !isQz && !isO && !q && i < 0), cls: 't-home' },
    ...(window.OKRUHY ? [{ href: '#/okruhy', label: 'Okruhy', on: isO, cls: 't-okr' }] : []),
    { href: '#/anki', label: 'Anki', on: isAnki, cls: 't-anki' },
    ...(window.QUIZZES?.length ? [{ href: '#/kviz', label: 'Kvízy', on: isQz, cls: 't-qz' }] : [])
  ];
  m.insertAdjacentHTML('afterbegin', `<nav class="book-tabs" aria-label="Záložky knihy">${tabs.map(x => `<a href="${x.href}" class="${x.cls}${x.on ? ' on' : ''}">${x.label}</a>`).join('')}</nav>`);
  if (read) mountSections(m);
  document.title = (i >= 0 ? topics[i].title + ' – ' : okr ? `Okruh ${okr.n}: ${okr.title} – ` : isO ? 'Okruhy ke zkoušce – ' : '') + SUBJECT.name;
  if (!q && document.activeElement !== $('#q')) window._q = '';
  nav(); if (q) window._q = h.slice(3); if (document.activeElement !== $('#q')) $('#q').value = q ? window._q : ''; // při psaní pole nepřepisovat
  if (!q && document.activeElement !== $('#q')) document.body.classList.remove('srch'); // mobil: zavřít pole po přechodu na výsledek
  scrollTo(0, 0); if (window._sec) { document.getElementById(window._sec)?.scrollIntoView({ behavior: 'instant' }); window._sec = ''; }
  if (read) { // zvýraznění aktuální sekce v obsahu
    const links = $$('.toc a');
    spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle('act', a.dataset.go === e.target.id))), { rootMargin: '-60px 0px -70% 0px' });
    $$('article section, .qa-card').forEach(s => spy.observe(s));
  }
}
document.addEventListener('click', e => {
  const sc = e.target.closest('[data-scope]'); if (sc) { store.set('searchScope', sc.dataset.scope); $('#q').placeholder = qPh(); route(); return; }
  const gt = e.target.closest('[data-grp]'); if (gt) { setG(gt.dataset.grp); const t = topics.find(x => '#/' + x.id === location.hash); if (t?.group && t.group !== curG) location.hash = '#/'; route(); return; }
  const sb = e.target.closest('[data-sem]'); if (sb) { curS = +sb.dataset.sem; store.set(semKey, curS); route(); return; }
  const g = e.target.closest('[data-go]'), qa = e.target.dataset.qa, f = e.target.dataset.fc;
  const sh = e.target.closest('[data-sec]'); if (sh) window._sec = sh.dataset.sec;
  if (g) { e.preventDefault(); document.body.classList.remove('nav'); document.getElementById(g.dataset.go)?.scrollIntoView(); }
  if (qa) $$('details.qa').forEach(d => d.open = qa === 'open');
  if (f) fcAct(f);
  if (e.target.dataset.anki === 'dl') ankiDl();
  const z = e.target.closest('[data-qz]'); if (z) qzAct(z.dataset.qz, z.dataset.k);
  const h3 = e.target.closest('article section:not(.key)>h3'); if (h3) h3.parentElement.classList.toggle('fold');
  if (e.target.closest('[data-done]')) { const id = decodeURIComponent(location.hash.slice(2)); done.has(id) ? done.delete(id) : done.add(id); store.set(KEY + '-done', [...done]); const y = scrollY; route(); scrollTo(0, y); }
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
  // hledání v liště (jedno pole, nepřekresluje se při psaní); na mobilu se otevírá tlačítkem 🔍
  { const i = Object.assign(document.createElement('input'), { id: 'q', type: 'search', placeholder: qPh(), 'aria-label': 'Hledat ve skriptech', onfocus: () => loadOthers(), oninput: e => { window._q = e.target.value.trim(); if (window._q.length > 1) location.hash = '#/?q=' + encodeURIComponent(window._q); else if (location.hash.startsWith('#/?q=')) location.hash = '#/'; } });
    const b = Object.assign(document.createElement('button'), { id: 'sbtn', textContent: '⌕', title: 'Hledat', onclick: () => { document.body.classList.toggle('srch'); i.focus(); } });
    $('.top h1').after(i); i.before(b); }
  addEventListener('keydown', e => { const i = $('#q'), a = document.activeElement, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
    if (e.key === '/' && i.getClientRects().length === 0 && document.documentElement.classList.contains('focus-reading') && $('main.topic')) return;
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) { e.preventDefault(); document.body.classList.add('srch'); i.focus(); }
    else if (e.key === 'Escape' && a === i) { i.value = window._q = ''; i.blur(); document.body.classList.remove('srch'); location.hash = '#/'; } });
  $('#burger').onclick = () => document.body.classList.toggle('nav');
  route();
});
addEventListener('hashchange', route);
