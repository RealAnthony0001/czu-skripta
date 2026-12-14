// Realistické ilustrace pro diagramy (vzory: BI-MIT – sítě, BI-GIT – kód a soubory). Styly .nv-* v style.css (sekce „síťové ilustrace“).
// Zařízení vracejí objekt { svg, … body pro kabely }, ostatní funkce řetězec SVG. Barvy: 'A' akcent, 'D' modrá, 'W' oranžová, 'E' růžová, 'O' zelená, 'M' šedá.
const NET = (() => {
  const T = (x, y, s, c = '') => `<text x="${x}" y="${y}" class="${c}">${s}</text>`;
  const R = (x, y, w, h, c, rx = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
  const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const MK = ['M', 'A', 'D', 'W', 'E', 'O'];
  const N = {};
  // plátno se šipkami ve všech barvách; max = maximální šířka v px (široké obrázky se roztáhnou přes text i okraj)
  N.svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" class="nv"><defs>${MK.map(k => `<marker id="nv-${k}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="nv-mk m-${k}"/></marker>`).join('')}
    <pattern id="nv-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="nv-hl"/></pattern></defs>${body}</svg>`;
  N.t = T; N.r = R; N.c = C;
  // šipka / tok; c = barva, o.w = tloušťka, o.dash, o.both
  N.arrow = (x1, y1, x2, y2, c = 'M', o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="nv-ar s-${c}${o.dash ? ' nv-ds' : ''}" style="stroke-width:${o.w || 2}" marker-end="url(#nv-${c})"${o.both ? ` marker-start="url(#nv-${c})"` : ''}/>`;
  N.flow = (d, c = 'M', o = {}) => `<path d="${d}" class="nv-ar s-${c}${o.dash ? ' nv-ds' : ''}" style="stroke-width:${o.w || 2}"${o.end === false ? '' : ` marker-end="url(#nv-${c})"`}${o.both ? ` marker-start="url(#nv-${c})"` : ''}/>`;
  // kabel: tmavý plášť + barevná žíla; d = cesta SVG
  N.cable = (d, c = 'D') => `<path d="${d}" class="nv-cab-o"/><path d="${d}" class="nv-cab s-${c}"/>`;
  // konektor RJ45 na konci kabelu (x, y = špička, směr nahoru/dolů)
  N.plug = (x, y, up = true) => R(x - 6, up ? y : y - 12, 12, 12, 'nv-plug', 1.5);
  // číslovaný odkaz ①
  N.num = (x, y, n, c = 'A') => C(x, y, 11, `nv-num f-${c}`) + T(x, y + 4.5, n, 'nv-numt');
  // legenda s čísly: items = [[n, text], …], po řádcích
  N.legend = (x, y, items, c = 'A', lh = 22) => items.map(([n, s], i) => N.num(x + 11, y + i * lh, n, c) + T(x + 30, y + i * lh + 4.5, s, 'nv-lg')).join('');
  // víceřádkový text (pole řádků)
  N.lines = (x, y, arr, c = '', lh = 17) => arr.map((s, i) => T(x, y + i * lh, s, c)).join('');
  // oblast (kolizní doména, OSPF area …): měkká plocha s čárkovaným okrajem
  N.region = (x, y, w, h, c = 'D', rx = 14) => R(x, y, w, h, `nv-reg f-${c} s-${c}`, rx);
  N.blob = (d, c = 'D') => `<path d="${d}" class="nv-reg f-${c} s-${c}"/>`;

  // router / switch: tělo s typovým štítkem, LED a řadou portů RJ45 (o.ports = počet, o.labels = popisky portů, o.on = indexy svítících LED, o.ant = antény, o.sfp)
  N.router = (x, y, o = {}) => {
    const n = o.ports ?? 5, pw = 24, gap = o.gap ?? (o.labels ? 18 : 6), h = o.h || 64, pad = 14, nameW = o.nameW ?? 92;
    const w = o.w || nameW + pad * 2 + n * (pw + gap) + (o.sfp ? 34 : 0);
    let s = '';
    if (o.ant) s += [x + 18, x + w - 18].map(ax => `<path d="M${ax},${y + 4} L${ax + (ax < x + w / 2 ? -10 : 10)},${y - 46}" class="nv-ant"/>` + C(ax + (ax < x + w / 2 ? -10 : 10), y - 47, 3.2, 'nv-anttip')).join('');
    s += R(x, y, w, h, 'nv-body', 7) + R(x + 3, y + h - 6, w - 6, 3, 'nv-face', 1.5);
    s += T(x + pad, y + 25, o.name || 'router', 'nv-name') + (o.model ? T(x + pad, y + 42, o.model, 'nv-model') : '');
    const ports = [];
    for (let i = 0; i < n; i++) {
      const px = x + pad + nameW + i * (pw + gap), py = y + h - 30;
      s += R(px, py, pw, 18, 'nv-port', 2) + `<path d="M${px + 5},${py + 4} h${pw - 10}" class="nv-pin"/>` + R(px + 8, py + 13, 8, 5, 'nv-port', 1);
      s += C(px + pw / 2, py - 7, 2.6, 'nv-led' + ((o.on || []).includes(i) ? '' : ' off'));
      if (o.labels?.[i]) s += T(px + pw / 2, y + h + 14, o.labels[i], 'nv-plab');
      ports.push({ x: px + pw / 2, y: y + h, top: py });
    }
    if (o.sfp) { const px = x + pad + nameW + n * (pw + gap) + 4; s += R(px, y + h - 30, 26, 14, 'nv-port', 1.5) + T(px + 13, y + h + 14, 'sfp1', 'nv-plab'); ports.push({ x: px + 13, y: y + h }); }
    return { svg: s, ports, port: i => ports[i], x, y, w, h, cx: x + w / 2, cy: y + h / 2, left: { x, y: y + h / 2 }, right: { x: x + w, y: y + h / 2 }, top: { x: x + w / 2, y } };
  };
  // malá ikona routeru do topologie (kotouč se šipkami jako na schématech, ale s tělem zařízení)
  N.mini = (cx, cy, label = '', c = 'M', sub = '') => {
    const s = R(cx - 30, cy - 15, 60, 30, `nv-body${c !== 'M' ? ' f-' + c + ' s-' + c : ''}`, 6) + [0, 1, 2, 3].map(i => R(cx - 21 + i * 11, cy + 2, 8, 7, 'nv-port', 1)).join('') + C(cx + 22, cy - 7, 2.2, 'nv-led');
    return s + (label ? T(cx, cy - 22, label, 'nv-lab c') : '') + (sub ? T(cx, cy + 30, sub, 'nv-sub c') : '');
  };
  // notebook: x, y = levý horní roh displeje; o.lines = řádky textu na displeji (mono), o.scr = vlastní obsah
  N.laptop = (x, y, o = {}) => {
    const w = o.w || 150, h = o.h || 96;
    let s = R(x, y, w, h, 'nv-body', 6) + R(x + 6, y + 6, w - 12, h - 12, 'nv-scr', 2);
    s += `<path d="M${x - 14},${y + h + 12} L${x + w + 14},${y + h + 12} L${x + w},${y + h} L${x},${y + h} Z" class="nv-body"/>` + R(x + w / 2 - 16, y + h + 3, 32, 4, 'nv-face', 1);
    if (o.lines) s += o.lines.map((l, i) => T(x + 13, y + 22 + i * 15, l, 'nv-st' + (o.hl === i ? ' hi' : ''))).join('');
    if (o.scr) s += o.scr;
    if (o.label) s += T(x + w / 2, y + h + 30, o.label, 'nv-lab c');
    if (o.sub) s += T(x + w / 2, y + h + 46, o.sub, 'nv-sub c');
    return { svg: s, x, y, w, h, cx: x + w / 2, left: { x: x - 10, y: y + h + 6 }, right: { x: x + w + 10, y: y + h + 6 }, bottom: { x: x + w / 2, y: y + h + 12 } };
  };
  // stolní počítač (monitor + noha)
  N.pc = (x, y, o = {}) => {
    const w = o.w || 74, h = o.h || 50;
    let s = R(x, y, w, h, 'nv-body', 4) + R(x + 4, y + 4, w - 8, h - 10, 'nv-scr', 1.5) + R(x + w / 2 - 5, y + h, 10, 9, 'nv-face', 0) + R(x + w / 2 - 18, y + h + 9, 36, 4, 'nv-body', 2);
    if (o.label) s += T(x + w / 2, y + h + 28, o.label, 'nv-lab c');
    if (o.sub) s += T(x + w / 2, y + h + 43, o.sub, 'nv-sub c');
    return { svg: s, x, y, w, h, cx: x + w / 2, top: { x: x + w / 2, y }, bottom: { x: x + w / 2, y: y + h + 13 } };
  };
  N.phone = (x, y, o = {}) => {
    let s = R(x, y, 34, 62, 'nv-body', 6) + R(x + 3, y + 7, 28, 46, 'nv-scr', 2) + R(x + 13, y + 56, 8, 2.5, 'nv-face', 1);
    if (o.label) s += T(x + 17, y + 80, o.label, 'nv-lab c');
    return { svg: s, x, y, cx: x + 17, top: { x: x + 17, y } };
  };
  // server do racku (o.u = výška v U)
  N.server = (x, y, o = {}) => {
    const w = o.w || 150, u = o.u || 2, h = u * 22;
    let s = R(x, y, w, h, 'nv-body', 3);
    for (let i = 0; i < u; i++) s += [0, 1, 2].map(k => R(x + 10 + k * 30, y + 6 + i * 22, 24, 10, 'nv-face', 1)).join('') + C(x + w - 14, y + 11 + i * 22, 2.6, 'nv-led') + `<path d="M${x + 108},${y + 8 + i * 22} v8 M${x + 113},${y + 8 + i * 22} v8 M${x + 118},${y + 8 + i * 22} v8" class="nv-pin m"/>`;
    if (o.label) s += T(x + w / 2, y + h + 18, o.label, 'nv-lab c');
    if (o.sub) s += T(x + w / 2, y + h + 34, o.sub, 'nv-sub c');
    return { svg: s, x, y, w, h, cx: x + w / 2, left: { x, y: y + h / 2 }, right: { x: x + w, y: y + h / 2 }, bottom: { x: x + w / 2, y: y + h } };
  };
  // vlny WiFi: x, y střed, a = úhel směru (°), n oblouků
  N.waves = (x, y, a = 0, n = 3, c = 'D', r0 = 12, dr = 9) => {
    let s = '';
    for (let i = 0; i < n; i++) { const r = r0 + i * dr, a1 = (a - 38) * Math.PI / 180, a2 = (a + 38) * Math.PI / 180;
      s += `<path d="M${(x + r * Math.cos(a1)).toFixed(1)},${(y + r * Math.sin(a1)).toFixed(1)} A${r},${r} 0 0 1 ${(x + r * Math.cos(a2)).toFixed(1)},${(y + r * Math.sin(a2)).toFixed(1)}" class="nv-wave s-${c}" style="opacity:${1 - i * .22}"/>`; }
    return s;
  };
  // cloud (internet / jiný AS)
  N.cloud = (cx, cy, w = 150, h = 70, label = 'Internet', sub = '') => {
    const a = w / 2, b = h / 2;
    const d = `M${cx - a * .78},${cy + b * .62} C${cx - a * 1.08},${cy + b * .62} ${cx - a * 1.08},${cy - b * .1} ${cx - a * .72},${cy - b * .12} C${cx - a * .7},${cy - b * .9} ${cx - a * .12},${cy - b * 1.05} ${cx + a * .02},${cy - b * .55} C${cx + a * .22},${cy - b * 1.02} ${cx + a * .8},${cy - b * .9} ${cx + a * .76},${cy - b * .14} C${cx + a * 1.1},${cy - b * .1} ${cx + a * 1.1},${cy + b * .62} ${cx + a * .78},${cy + b * .62} Z`;
    return `<path d="${d}" class="nv-cloud"/>` + T(cx, cy + (sub ? 2 : 8), label, 'nv-lab c') + (sub ? T(cx, cy + 20, sub, 'nv-sub c mo') : '');
  };
  // paket / rámec: řada polí [{ k: 'src', v: '192.168.1.2', w, c: 'A' (zvýraznit) }], o.title nad ním
  N.packet = (x, y, f, o = {}) => {
    let s = o.title ? T(x, y - 8, o.title, 'nv-sub') : '', cx = x; const h = o.h || 40;
    f.forEach(p => { const w = p.w || 110; s += R(cx, y, w, h, 'nv-fld' + (p.c ? ` f-${p.c} s-${p.c}` : ''), 0) + T(cx + 8, y + 14, p.k, 'nv-fk') + T(cx + 8, y + 31, p.v, 'nv-fv' + (p.c ? ' t-' + p.c : '')); cx += w; });
    return s + R(x, y, cx - x, h, 'nv-fout', 3);
  };
  // malý obálkový paket na kabelu (barva c)
  N.pkt = (x, y, c = 'D', l = '') => R(x - 13, y - 9, 26, 18, `nv-pk f-${c} s-${c}`, 2.5) + `<path d="M${x - 13},${y - 9} L${x},${y + 1} L${x + 13},${y - 9}" class="nv-pkl s-${c}"/>` + (l ? T(x, y + 26, l, 'nv-sub c') : '');
  // okno (WinBox, terminál): titulek, tělo se vloží uvnitř
  N.win = (x, y, w, h, title, body = '', o = {}) => R(x, y, w, h, 'nv-win', 5) + `<path d="M${x},${y + 24} h${w}" class="nv-wsep"/>` + R(x + 1, y + 1, w - 2, 23, 'nv-wbar', 4) + T(x + 12, y + 16, title, 'nv-wt') + (o.term ? R(x + 1, y + 25, w - 2, h - 26, 'nv-scr', 4) : '') + body;
  // tabulka: cols = [{ h, w, mono }], rows = [[…]], o = { hi: { index: 'A' }, dim: [indexy], rh }
  N.tbl = (x, y, cols, rows, o = {}) => {
    const rh = o.rh || 24, W = cols.reduce((a, c) => a + c.w, 0); let s = '';
    let cx = x; cols.forEach(c => { s += T(cx + 8, y + rh / 2 + 4, c.h, 'nv-th'); cx += c.w; });
    s += `<path d="M${x},${y + rh} h${W}" class="nv-tr1"/>`;
    rows.forEach((r, i) => { const ry = y + rh * (i + 1), hc = o.hi?.[i];
      if (hc) s += R(x, ry + 1, W, rh - 1, `nv-rowhi f-${hc}`, 0);
      cx = x; r.forEach((v, k) => { s += T(cx + 8, ry + rh / 2 + 4.5, v, (cols[k].mono ? 'nv-td mo' : 'nv-td') + ((o.dim || []).includes(i) ? ' dim' : '') + (hc && k === 0 ? ' bd' : '')); cx += cols[k].w; });
      s += `<path d="M${x},${ry + rh} h${W}" class="nv-tr"/>`; });
    return s;
  };
  // soubor (stránka s ohnutým rohem): kind 'bin' | 'txt'
  N.file = (x, y, o = {}) => {
    const w = 78, h = 96;
    let s = `<path d="M${x},${y} h${w - 18} l18,18 v${h - 18} h-${w} Z" class="nv-file"/><path d="M${x + w - 18},${y} v18 h18" class="nv-fold"/>`;
    if (o.kind === 'bin') { s += ['01101001', '10010110', '01011100', '11000101', '00111010'].map((l, i) => T(x + 9, y + 32 + i * 12, l, 'nv-bin')).join('') + R(x + w - 30, y + h - 30, 20, 16, 'nv-lock', 2) + `<path d="M${x + w - 26},${y + h - 30} v-5 a6,6 0 0 1 12,0 v5" class="nv-lockb"/>`; }
    else s += [52, 40, 58, 46, 34, 54].map((lw, i) => R(x + 10, y + 26 + i * 11, lw, 4, 'nv-txl', 1)).join('');
    if (o.name) s += T(x + w / 2, y + h + 18, o.name, 'nv-lab c mo');
    if (o.sub) s += T(x + w / 2, y + h + 34, o.sub, 'nv-sub c');
    return s;
  };
  // čip na desce (switch chip, CPU) s vývody
  N.chip = (x, y, w, h, label, o = {}) => {
    let s = '';
    for (let i = 8; i < w - 4; i += 9) s += `<path d="M${x + i},${y - 6} v6 M${x + i},${y + h} v6" class="nv-pin m"/>`;
    for (let i = 8; i < h - 4; i += 9) s += `<path d="M${x - 6},${y + i} h6 M${x + w},${y + i} h6" class="nv-pin m"/>`;
    return s + R(x, y, w, h, 'nv-chip' + (o.c ? ' s-' + o.c : ''), 3) + C(x + 8, y + 8, 2.5, 'nv-face') + T(x + w / 2, y + h / 2 + (o.sub ? -2 : 5), label, 'nv-chipt') + (o.sub ? T(x + w / 2, y + h / 2 + 15, o.sub, 'nv-sub c') : '');
  };
  // ukazatel zátěže (půlkruh) – v = 0..1
  N.gauge = (cx, cy, r, v, label, c = 'O') => {
    const a = Math.PI * (1 - v), ex = cx + r * Math.cos(a), ey = cy - r * Math.sin(a);
    return `<path d="M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}" class="nv-gbg"/>` + (v > 0.01 ? `<path d="M${cx - r},${cy} A${r},${r} 0 0 1 ${ex.toFixed(1)},${ey.toFixed(1)}" class="nv-gv s-${c}"/>` : '') + T(cx, cy - 2, label, 'nv-lab c');
  };
  N.mark = (x, y, ok) => C(x, y, 10, ok ? 'nv-ok' : 'nv-no') + T(x, y + 4.5, ok ? '✓' : '✕', 'nv-mkt');

  // ---------- kód, soubory, lidé (vzor BI-GIT) ----------
  // šířka štítku z počtu znaků (mono 11.5px)
  N.tw = s => [...s].length * 6.9 + 16;
  // štítek větve / značky jako v git log --decorate
  N.tag = (x, y, s, k = 'D') => { const w = N.tw(s); return R(x - w / 2, y - 10, w, 20, `nv-tag f-${k} s-${k}`, 10) + T(x, y + 4, s, `nv-tg c t-${k}`); };
  // revize: kroužek s písmenem
  N.node = (x, y, s, k = 'D', o = {}) => C(x, y, o.r || 15, `nv-cm f-${k} s-${k}${o.dim ? ' dim' : ''}`) + T(x, y + 4.5, s, 'nv-cmt c' + (o.dim ? ' dim' : ''));
  // stránka souboru s řádky: lines = ['A', ['-B', 'A'] (text, barva pozadí)]
  N.doc = (x, y, w, lines, o = {}) => {
    const lh = 19, h = Math.max(o.h || 0, 26 + lines.length * lh);
    let s = `<path d="M${x},${y} h${w - 14} l14,14 v${h - 14} h-${w} Z" class="nv-file"/><path d="M${x + w - 14},${y} v14 h14" class="nv-fold"/>`;
    lines.forEach((l, i) => { const [t, k] = Array.isArray(l) ? l : [l]; const ly = y + 24 + i * lh; if (k) s += R(x + 5, ly - 14, w - 10, lh - 2, `nv-rowhi f-${k}`, 2); s += T(x + 12, ly, t, 'nv-code' + (k ? ' t-' + k : '')); });
    if (o.name) s += T(x + w / 2, y + h + 18, o.name, 'nv-lab c');
    if (o.sub) s += T(x + w / 2, y + h + 34, o.sub, 'nv-sub c');
    return s;
  };
  // složka (pracovní adresář) se soubory: files = [[jméno, stav, barva]]
  N.folder = (x, y, w, h, name, files = [], k = 'W') => {
    let s = R(x, y, w * 0.36, 18, `nv-dir f-${k} s-${k}`, 4) + R(x, y + 8, w, h - 8, `nv-dir f-${k} s-${k}`, 6) + T(x + 12, y + 30, name, 'nv-lab');
    files.forEach(([f, st, c], i) => { const fy = y + 44 + i * 24; s += `<path d="M${x + 14},${fy} h8 l4,4 v10 h-12 Z" class="nv-file"/>` + T(x + 32, fy + 11, f, 'nv-code') + (st ? T(x + w - 14, fy + 11, st, `nv-tg e t-${c || 'W'}`) : ''); });
    return s;
  };
  // osoba
  N.person = (cx, y, k = 'M', label = '', sub = '') => C(cx, y + 9, 9, `nv-pers f-${k} s-${k}`) + `<path d="M${cx - 17},${y + 42} q0,-21 17,-21 q17,0 17,21 Z" class="nv-pers f-${k} s-${k}"/>` + (label ? T(cx, y + 60, label, 'nv-lab c') : '') + (sub ? T(cx, y + 75, sub, 'nv-sub c') : '');
  // repozitář jako válec databáze
  N.db = (cx, y, w = 56, h = 46, k = 'D') => { const a = w / 2, e = 7; return `<path d="M${cx - a},${y + e} v${h - 2 * e} a${a},${e} 0 0 0 ${w},0 v-${h - 2 * e}" class="nv-db f-${k} s-${k}"/><ellipse cx="${cx}" cy="${y + e}" rx="${a}" ry="${e}" class="nv-db f-${k} s-${k}"/><path d="M${cx - a},${y + h / 2} a${a},${e} 0 0 0 ${w},0" class="nv-dbl s-${k}"/>`; };
  // malá historie ●─●─● (na displeji, v ikoně repozitáře)
  N.hist = (x, y, n, k = 'D', gap = 16) => { let s = `<path d="M${x},${y} h${(n - 1) * gap}" class="nv-edge" style="stroke-width:1.6"/>`; for (let i = 0; i < n; i++) s += C(x + i * gap, y, 4.5, `nv-cm f-${k} s-${k}`); return s; };
  // složená závorka pod oblastí s popiskem
  N.brace = (x1, x2, y, s, k = 'M') => `<path d="M${x1},${y - 6} v6 h${x2 - x1} v-6" class="nv-brk s-${k}"/>` + T((x1 + x2) / 2, y + 18, s, `nv-tg c t-${k}`);


  // ---------- telefon a editor kódu (vzor BI-IOS) ----------
  // iPhone: x, y = levý horní roh; vrací { svg, sx, sy, sw, sh } = plocha aplikace pod stavovým řádkem
  N.iphone = (x, y, o = {}) => {
    const w = o.w || 170, h = o.h || 330;
    let s = R(x, y, w, h, 'nv-body', 26) + R(x + 7, y + 7, w - 14, h - 14, 'nv-app', 20) + R(x + w / 2 - 24, y + 15, 48, 13, 'nv-isl', 6.5);
    s += T(x + 26, y + 26, '9:41', 'nv-tiny bd') + R(x + w - 44, y + 18, 18, 8, 'nv-bat', 2) + R(x + w / 2 - 30, y + h - 17, 60, 4, 'nv-face', 2);
    if (o.label) s += T(x + w / 2, y + h + 20, o.label, 'nv-lab c');
    if (o.sub) s += T(x + w / 2, y + h + 36, o.sub, 'nv-sub c');
    return { svg: s, x, y, w, h, sx: x + 7, sy: y + 36, sw: w - 14, sh: h - 50, cx: x + w / 2 };
  };
  // řádky kódu se zvýrazněním syntaxe: řetězce, komentáře, klíčová slova Swiftu
  const KW = /\b(func|return|let|var|struct|class|enum|case|protocol|extension|if|else|guard|do|try|await|async|catch|in|import|actor|some|self|static|private|public|true|false|nil)\b/g;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  N.codeLine = l => {
    const out = []; let rest = l, m;
    const ci = rest.indexOf('//'); let cm = '';
    if (ci >= 0 && (rest.slice(0, ci).split('"').length % 2)) { cm = rest.slice(ci); rest = rest.slice(0, ci); }
    rest.split(/("[^"]*")/).forEach(part => {
      if (part.startsWith('"')) out.push(`<tspan class="t-W">${esc(part)}</tspan>`);
      else out.push(esc(part).replace(KW, '<tspan class="t-E">$1</tspan>').replace(/(@\w+)/g, '<tspan class="t-D">$1</tspan>'));
    });
    return out.join('') + (cm ? `<tspan class="t-M">${esc(cm)}</tspan>` : '');
  };
  N.code = (x, y, lines, o = {}) => lines.map((l, i) => `<text x="${x}" y="${y + i * (o.lh || 18)}" class="nv-code" xml:space="preserve">${N.codeLine(l)}</text>`).join('');
  // okno editoru se souborem: čísla řádků + kód
  N.editor = (x, y, w, h, file, lines, o = {}) => {
    const lh = o.lh || 18;
    let b = R(x + 1, y + 25, 30, h - 26, 'nv-gut', 0) + lines.map((_, i) => T(x + 24, y + 46 + i * lh, i + 1, 'nv-ln e')).join('') + N.code(x + 40, y + 46, lines, { lh });
    return N.win(x, y, w, h, file, b);
  };

  // ---------- terminál, disky, klávesnice (vzor BI-UOS) ----------
  // terminál: lines = ['$ příkaz', 'výstup', ['text', 'A'] (barva)]; mezery se zachovají
  N.term = (x, y, w, h, title, lines, o = {}) => {
    const lh = o.lh || 18, nb = s => esc(s).replace(/ /g, ' ');
    const b = lines.map((l, i) => { const [t, k] = Array.isArray(l) ? l : [l]; const ty = y + 46 + i * lh;
      const pm = t.match(/^(\$ |[A-Z]:\\[^>]*>)/); // prompt unixu ($) i Windows (C:\>)
      return pm ? `<text x="${x + 14}" y="${ty}" class="nv-st"><tspan class="t-O">${esc(pm[1].trim())}</tspan>${nb(t.slice(pm[1].trim().length))}</text>` : T(x + 14, ty, nb(t), 'nv-code' + (k ? ' t-' + k : t.startsWith('#') ? ' t-M' : '')); }).join('');
    return N.win(x, y, w, h, title, b, { term: true });
  };
  // malá ikona složky s popiskem (stromy adresářů)
  N.dir = (cx, cy, name, k = 'W', o = {}) => R(cx - 20, cy - 14, 15, 8, `nv-dir f-${k} s-${k}`, 2) + R(cx - 20, cy - 10, 40, 26, `nv-dir f-${k} s-${k}`, 4) + T(cx, cy + 32, name, 'nv-tg c' + (o.hi ? ' t-' + k : ''));
  // malá ikona souboru s popiskem
  N.fileIco = (cx, cy, name, k = '') => `<path d="M${cx - 13},${cy - 16} h18 l8,8 v24 h-26 Z" class="nv-file${k ? ` f-${k} s-${k}` : ''}"/>` + T(cx, cy + 30, name, 'nv-tg c' + (k ? ' t-' + k : ''));
  // pevný disk (pohled shora: plotna a raménko)
  N.hdd = (x, y, w = 110, h = 74, o = {}) => {
    const cx = x + w * 0.42, cy = y + h / 2, r = Math.min(w, h) * 0.38;
    let s = R(x, y, w, h, 'nv-body', 7) + C(cx, cy, r, 'nv-plat') + C(cx, cy, r * 0.22, 'nv-face') + `<path d="M${x + w - 14},${y + 12} L${cx + r * 0.35},${cy + r * 0.15}" class="nv-arm"/>` + C(x + w - 14, y + 12, 4, 'nv-face');
    if (o.label) s += T(x + w / 2, y + h + 18, o.label, 'nv-lab c'); if (o.sub) s += T(x + w / 2, y + h + 34, o.sub, 'nv-sub c');
    return s;
  };
  // paměťový modul RAM
  N.ram = (x, y, w = 130, o = {}) => {
    let s = R(x, y, w, 34, 'nv-pcb', 3); for (let i = 0; i < 4; i++) s += R(x + 10 + i * (w - 20) / 4, y + 7, (w - 20) / 4 - 8, 16, 'nv-chip', 1.5);
    for (let i = 6; i < w - 4; i += 6) s += `<path d="M${x + i},${y + 34} v5" class="nv-pin"/>`;
    if (o.label) s += T(x + w / 2, y + 58, o.label, 'nv-lab c'); if (o.sub) s += T(x + w / 2, y + 74, o.sub, 'nv-sub c');
    return s;
  };
  // klávesnice
  N.kbd = (x, y, w = 150) => { let s = R(x, y, w, 52, 'nv-body', 6); const kw = (w - 16) / 10; for (let r = 0; r < 3; r++) for (let i = 0; i < 10 - (r === 2 ? 2 : 0); i++) s += R(x + 8 + i * kw + (r === 2 ? kw : 0), y + 7 + r * 13, kw - 3, 10, 'nv-face', 1.5); return s; };

  // rozbor řádku v terminálu: lines = řádky nad ním ('$ příkaz', výstup), parts = [[text, popisek, barva, oddělovač za (výchozí ':')]]
  // pod řádkem závorky a popisky v řadách tak, aby se nepřekrývaly; vrací { svg, h }
  N.anat = (x, y, w, lines, parts, o = {}) => { // parts = [[text, popisek, barva, oddělovač za (výchozí ':')]]
    const cw = 7.5, x0 = x + 14; let line = '', col = 0; const P = [];
    parts.forEach(([t, l, k, sep], i) => { P.push({ a: col, b: col + t.length, l, k: k || 'M' }); line += t; col += t.length; if (i < parts.length - 1) { const sp = sep ?? ':'; line += sp; col += sp.length; } });
    const all = [...lines, line], th = 46 + all.length * 18, yL = y + 46 + lines.length * 18;
    P.forEach(p => { p.cx = x0 + (p.a + p.b) / 2 * cw; const hw = p.l.length * 3.6 + 6; p.l1 = p.cx - hw; p.l2 = p.cx + hw; });
    // 1) zkusit popisky na střed v co nejméně řádcích; 2) jinak schody (každý vlastní řádek, text vpravo od čáry)
    let ok = true;
    P.forEach(p => { const clash = r => P.some(q => q !== p && q.r !== undefined && ((q.r === r && q.l1 < p.l2 && p.l1 < q.l2) || (q.r < r && q.l1 < p.cx && p.cx < q.l2) || (q.r > r && p.l1 < q.cx && q.cx < p.l2)));
      let r = 0; while (r < 4 && clash(r)) r++; if (r === 4) ok = false; p.r = r; });
    ok = ok && P.every(p => p.l1 >= x && p.l2 <= x + w);
    if (!ok) P.forEach((p, i) => { p.r = P.length - 1 - i; p.st = 1; });
    const nr = Math.max(...P.map(p => p.r)) + 1, ly = r => y + th + 20 + r * 18;
    let s = N.term(x, y, w, th, o.title || 'terminál', all);
    P.forEach(p => { const x1 = x0 + p.a * cw, x2 = x0 + p.b * cw, yb = yL + 7;
      s += `<path d="M${x1 + 1},${yb} h${x2 - x1 - 2}" class="nv-brk s-${p.k}" style="stroke-width:2.2"/>`;
      s += p.st ? `<path d="M${p.cx},${yb + 1} V${ly(p.r) - 4} h6" class="nv-brk s-${p.k}" style="stroke-dasharray:2 3"/>` + T(p.cx + 10, ly(p.r), p.l, `nv-tg t-${p.k}`)
        : `<path d="M${p.cx},${yb + 1} V${ly(p.r) - 12}" class="nv-brk s-${p.k}" style="stroke-dasharray:2 3"/>` + T(p.cx, ly(p.r), p.l, `nv-tg c t-${p.k}`); });
    return { svg: s, h: th + 20 + nr * 18 };
  };
  // ---- dokumenty a budovy (doplněno v czu-skripta: právo, organizace) ----
  // podpis (klikyhák) od bodu x, y
  N.sig = (x, y, k = 'D') => `<path d="M${x},${y} c5,-13 11,-13 8,0 s9,-11 12,-2 s7,4 15,-7" class="nv-ar s-${k}" style="stroke-width:1.7"/>`;
  // list papíru s řádky textu; o = { title, sign: [barvy podpisů], hi: barva zvýraznění, lines }
  N.sheet = (x, y, w, h, o = {}) => {
    let s = `<path d="M${x},${y} h${w - 12} l12,12 v${h - 12} h-${w} Z" class="nv-file${o.hi ? ` f-${o.hi} s-${o.hi}` : ''}"/><path d="M${x + w - 12},${y} v12 h12" class="nv-fold"/>`;
    const top = o.title ? 32 : 16, n = o.lines ?? Math.max(1, Math.floor((h - top - 10 - (o.sign ? 18 : 0)) / 9));
    if (o.title) s += T(x + w / 2, y + 21, o.title, 'nv-tg c');
    for (let i = 0; i < n; i++) s += R(x + 9, y + top + i * 9, (w - 18) * (i % 3 === 2 ? 0.6 : 1), 3, 'nv-txl', 1);
    (o.sign || []).forEach((k, i, a) => { s += N.sig(x + 8 + i * (w - 16) / a.length, y + h - 9, k); });
    return s;
  };
  // razítko
  N.stamp = (cx, cy, s, k = 'A', r = 17) => C(cx, cy, r, `nv-ar s-${k}`) + C(cx, cy, r - 4, `nv-ar s-${k}`).replace('class', 'style="stroke-width:1" class') + T(cx, cy + 4, s, `nv-tg c t-${k}`);
  // rodinný dům (objekt vlastnictví)
  N.house = (x, y, w = 80, k = 'W') => {
    const h = w * 0.62, ry = y + w * 0.42;
    return `<path d="M${x - 6},${ry + 2} L${x + w / 2},${y} L${x + w + 6},${ry + 2} Z" class="nv-pers f-${k} s-${k}"/>` + R(x, ry, w, h, 'nv-body', 1) +
      R(x + w * 0.16, ry + h * 0.22, w * 0.24, h * 0.28, 'nv-face', 1) + R(x + w * 0.56, ry + h * 0.34, w * 0.26, h * 0.66, 'nv-face', 1);
  };
  // úřední budova se sloupy (soud, úřad, banka); vrací kresbu šířky w od x
  N.court = (x, y, w = 60, k = 'M') => {
    const h = w * 0.95, ph = w * 0.22, n = 4, cw = w / (n * 2 + 1);
    let s = `<path d="M${x - 4},${y + ph} L${x + w / 2},${y} L${x + w + 4},${y + ph} Z" class="nv-pers f-${k} s-${k}"/>` + R(x - 2, y + ph, w + 4, 5, 'nv-body', 1);
    for (let i = 0; i < n; i++) s += R(x + cw * (1 + i * 2), y + ph + 6, cw, h - ph - 14, 'nv-body', 0.5);
    return s + R(x - 4, y + h - 8, w + 8, 5, 'nv-body', 1) + R(x - 8, y + h - 3, w + 16, 5, 'nv-body', 1);
  };
  return N;
})();
