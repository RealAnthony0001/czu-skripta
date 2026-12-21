// Diagramy předmětu B-UPP (SVG, skládané přes helpery DG z assets/dg.js)
const UPP = (() => {
  const { svg, text, rect, line, path, box, cells } = DG;

  // 1) mapa převodů mezi soustavami
  const soustavyMap = () => svg(760, 230,
    box(10, 90, 130, 50, 'fE', 'Desítková', 'Z = 10') + box(340, 90, 110, 50, 'fA', 'Dvojková', 'Z = 2') +
    box(610, 15, 140, 50, 'fD', 'Osmičková', 'Z = 8') + box(610, 165, 140, 50, 'fD', 'Šestnáctková', 'Z = 16') +
    line(140, 105, 340, 105, 'ln', 'end') + text(240, 97, 'odečítání mocnin', 'c sm mu') +
    line(340, 125, 140, 125, 'ln', 'end') + text(240, 145, 'rozvoj: součet cifer × mocniny', 'c sm mu') +
    line(450, 100, 610, 45, 'ln', 'both') + text(500, 62, 'po 3 bitech', 'c sm mu') +
    line(450, 130, 610, 185, 'ln', 'both') + text(500, 178, 'po 4 bitech', 'c sm mu') +
    line(680, 65, 680, 165, 'ln ds', 'both') + text(672, 120, 'přes dvojkovou', 'e sm mu'));

  // skupiny bitů zprava: x0,y0 počátek, bits (už doplněné nulami), size = 3|4, pad = počet doplněných nul vlevo, digits = výsledné cifry
  const grouping = (y0, bits, size, pad, digits, title) => {
    const w = 30, gap = 14, x0 = 60, n = bits.length / size;
    let o = text(x0, y0 - 10, title, 'sm mu');
    for (let g = 0; g < n; g++) {
      const gx = x0 + g * (size * w + gap);
      const cls = [...Array(size)].map((_, i) => (g * size + i < pad ? 'pd' : 'b'));
      o += cells(gx, y0, bits.slice(g * size, (g + 1) * size), cls, w);
      o += line(gx + size * w / 2, y0 + 34, gx + size * w / 2, y0 + 52, 'ln', 'end') + box(gx + size * w / 2 - 17, y0 + 54, 34, 30, 'fA', digits[g]);
    }
    return o;
  };
  const groupingDiagram = () => svg(760, 250,
    grouping(30, '000110010101', 4, 3, '195', 'Dvojková → šestnáctková: po čtveřicích zprava, vlevo doplnit nuly (čárkované)') +
    grouping(160, '110010101', 3, 0, '625', 'Dvojková → osmičková: po trojicích zprava'));

  // 3) bit → půlbyte → byte
  const byteDiagram = () => {
    const x0 = 60, w = 50;
    return svg(720, 200,
      path(`M${x0},46 v-8 h${8 * w} v8`) + text(x0 + 4 * w, 28, '1 byte (B) = 8 bitů = 256 stavů', 'c bd') +
      cells(x0, 52, '01000001', ['fD', 'fD', 'fD', 'fD', 'fE', 'fE', 'fE', 'fE'], w, 44) +
      path(`M${x0},106 v8 h${4 * w - 6} v-8`) + path(`M${x0 + 4 * w + 6},106 v8 h${4 * w - 6} v-8`) +
      text(x0 + 2 * w, 134, 'půlbyte (4 bity)', 'c sm mu') + text(x0 + 6 * w, 134, 'půlbyte (4 bity)', 'c sm mu') +
      box(x0 + 2 * w - 20, 146, 40, 34, 'fD', '4') + box(x0 + 6 * w - 20, 146, 40, 34, 'fE', '1') +
      text(x0 + 8 * w + 20, 72, 'jedna hex cifra na půlbyte', 'sm mu') + text(x0 + 8 * w + 20, 100, '= (41)<tspan dy="3" font-size="9">16</tspan><tspan dy="-3"> = 65 = „A“ (ASCII)</tspan>', 'bd'));
  };

  // 4) tautologie / splnitelná / kontradikce
  const setsDiagram = () => svg(720, 260,
    rect(10, 10, 700, 240, 'b') + text(24, 30, 'všechny formule', 'sm mu') +
    `<ellipse cx="250" cy="128" rx="235" ry="88" class="fD"/><ellipse cx="370" cy="133" rx="100" ry="55" class="fA"/><ellipse cx="610" cy="128" rx="85" ry="55" class="fW"/>` +
    text(140, 113, 'splnitelná', 'c bd tD') + text(140, 132, 'aspoň jednou 1', 'c sm') + text(140, 150, 'např. p ∧ q', 'c sm mo') +
    text(370, 126, 'tautologie', 'c bd tA') + text(370, 144, 'vždy 1', 'c sm') + text(370, 162, 'např. p ∨ ¬p', 'c sm mo') +
    text(610, 121, 'kontradikce', 'c bd tW') + text(610, 139, 'vždy 0', 'c sm') + text(610, 157, 'např. p ∧ ¬p', 'c sm mo') +
    text(250, 238, 'tautologie je i splnitelná · kontradikce není splnitelná', 'c sm mu'));

  // 5) logický důsledek jako množinová inkluze
  const consequenceDiagram = () => svg(720, 250,
    `<ellipse cx="360" cy="115" rx="320" ry="100" class="fD"/><ellipse cx="290" cy="120" rx="160" ry="62" class="fA"/>` +
    text(520, 70, 'ohodnocení, kde platí závěr d', 'c bd tD') +
    text(290, 115, 'ohodnocení, kde platí', 'c bd tA') + text(290, 133, 'všechny premisy v1 … vn', 'c bd tA') +
    text(360, 240, 'P ⊨ d ⇔ vnitřní kruh leží celý uvnitř vnějšího (žádný řádek tabulky „premisy 1, d = 0“)', 'c sm mu'));

  // 6) text → číslo → bajty
  const textDiagram = () => {
    const ch = 'AHOJ', xs = i => 200 + i * 125;
    let o = text(10, 40, 'znak', 'bd') + text(10, 117, 'kód (číslo)', 'bd') + text(10, 192, 'uloženo v paměti', 'bd') +
      text(10, 80, '↓ kódovací tabulka', 'sm mu') + text(10, 155, '↓ převod do dvojkové', 'sm mu');
    [...ch].forEach((c, i) => {
      const v = c.charCodeAt(0);
      o += box(xs(i), 15, 105, 40, 'fE', c) + line(xs(i) + 52, 55, xs(i) + 52, 92, 'ln', 'end') + box(xs(i), 95, 105, 40, 'b', String(v)) +
        line(xs(i) + 52, 135, xs(i) + 52, 168, 'ln', 'end') + rect(xs(i), 170, 105, 40, 'fA') + text(xs(i) + 52, 195, v.toString(2).padStart(8, '0'), 'c mo bd');
    });
    return svg(720, 225, o);
  };

  // 7) velikost znaku v UTF-8 / UTF-16 / UTF-32
  const utfDiagram = () => {
    const chars = ['A', 'č', '€', '😀'], rows = [['UTF-8', [1, 2, 3, 4], 'fD'], ['UTF-16', [2, 2, 2, 4], 'fE'], ['UTF-32', [4, 4, 4, 4], 'fA']];
    let o = '';
    chars.forEach((c, i) => { o += text(170 + i * 140 + 45, 30, c, 'c bd'); });
    rows.forEach(([n, v, cls], r) => {
      const y = 50 + r * 50;
      o += text(10, y + 20, n, 'bd');
      v.forEach((k, i) => { for (let j = 0; j < k; j++) o += rect(170 + i * 140 + j * 24, y, 21, 28, cls); });
    });
    return svg(720, 215, o + text(170, 205, 'každý čtvereček = 1 bajt', 'sm mu'));
  };

  // 8) 4bitový doplňkový kód na kruhu
  const wheelDiagram = () => {
    const cx = 220, cy = 215, pt = (k, r) => { const a = (-90 + k * 22.5) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    let o = `<circle cx="${cx}" cy="${cy}" r="150" class="ln"/>`;
    for (let k = 0; k < 16; k++) {
      const neg = k >= 8, [x, y] = pt(k, 150), [bx, by] = pt(k, 116), [vx, vy] = pt(k, 182);
      o += `<circle cx="${x}" cy="${y}" r="7" class="${neg ? 'fA' : 'fD'}"/>` + text(bx, by + 4, k.toString(2).padStart(4, '0'), 'c mo sm') +
        text(vx, vy + 5, (neg ? '−' + (16 - k) : k) + '', `c bd ${neg ? 'tA' : 'tD'}`);
    }
    const [lx1, ly1] = pt(7.5, 40), [lx2, ly2] = pt(7.5, 200);
    o += line(lx1, ly1, lx2, ly2, 'lW ds') + text(lx2 + 6, 432, 'přeplnění: 7 + 1 = −8', 'sm tW') +
      text(cx, cy - 8, '4 bity', 'c bd') + text(cx, cy + 12, '−8 … +7', 'c sm mu') +
      text(10, 20, 'kladná (0 vpředu)', 'sm tD') + text(10, 38, 'záporná (1 vpředu)', 'sm tA');
    return svg(440, 440, o, 440);
  };

  // 9) aritmetický posun vpravo: −20 div 4
  const shiftDiagram = () => {
    const x0 = 160, w = 36, a = '11101100', r = '11111011';
    let o = text(10, 75, 'X = −20', 'bd') + text(10, 195, 'X div 4 = −5', 'bd') + cells(x0, 50, a, ['b', 'b', 'b', 'b', 'b', 'b', 'fW', 'fW'], w) + cells(x0, 170, r, ['fA', 'fA', 'b', 'b', 'b', 'b', 'b', 'b'], w);
    for (let i = 0; i < 6; i++) o += line(x0 + i * w + 18, 84, x0 + (i + 2) * w + 18, 170, 'ln', 'end');
    o += line(x0 + 18, 84, x0 + 18, 170, 'lA ds', 'end') + line(x0 + 18, 84, x0 + w + 18, 170, 'lA ds', 'end');
    return svg(720, 235, o + text(x0 + 8 * w + 12, 72, '← 2 odsunuté bity = zbytek (mod)', 'sm tW') + text(x0 + 8 * w + 12, 192, '← 2 bity zleva = kopie znaménka', 'sm tA') +
      text(x0 + 8 * w + 12, 132, 'posun o k = 2 míst vpravo', 'sm mu'));
  };

  // 10) IEEE 754 single
  const ieeeDiagram = () => {
    const u = 21.5, x0 = 16, ws = u, we = 8 * u, wm = 23 * u, xe = x0 + ws, xm = xe + we;
    return svg(720, 225,
      text(x0 + ws / 2, 48, '31', 'c sm mu') + text(xe + we / 2, 48, '30 … 23', 'c sm mu') + text(xm + wm / 2, 48, '22 … 0', 'c sm mu') +
      box(x0, 56, ws, 44, 'fW', '±') + box(xe, 56, we, 44, 'fE', 'exponent e′', '8 bitů') + box(xm, 56, wm, 44, 'fD', 'mantisa m′', '23 bitů') +
      text(360, 128, 'příklad −6,5 = −1,101 · 2², e′ = 2 + 127 = 129', 'c sm mu') +
      box(x0, 138, ws, 36, 'b', '1') + box(xe, 138, we, 36, 'b', '10000001') + box(xm, 138, wm, 36, 'b', '101 0000 0000 0000 0000 0000') +
      text(360, 208, 'x = (−1)^s · (1 + m) · 2^(e′ − 127)', 'c bd mo'));
  };

  // 11) krychle Hammingových vzdáleností
  const cubeDiagram = () => {
    const P = (x, y, z) => [200 + 150 * x + 90 * z, 270 - 150 * y - 70 * z], code = new Set(['000', '011', '101', '110']);
    const vs = []; for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) for (let z = 0; z < 2; z++) vs.push([x, y, z]);
    let o = '';
    vs.forEach(a => vs.forEach(b => { if (a < b && a.filter((v, i) => v !== b[i]).length === 1) { const [x1, y1] = P(...a), [x2, y2] = P(...b); o += line(x1, y1, x2, y2); } }));
    vs.forEach(v => { const [x, y] = P(...v), k = v.join(''); o += `<circle cx="${x}" cy="${y}" r="19" class="${code.has(k) ? 'fA' : 'b'}"/>` + text(x, y + 4, k, 'c mo sm'); });
    return svg(720, 320, o +
      `<circle cx="520" cy="60" r="9" class="fA"/>` + text(540, 64, 'kódové slovo (sudá parita)', 'sm') + `<circle cx="520" cy="92" r="9" class="b"/>` + text(540, 96, 'není kódové slovo', 'sm') +
      text(510, 140, 'hrana krychle = vzdálenost 1', 'sm mu') + text(510, 160, 'kódová slova leží vždy ≥ 2 hrany', 'sm mu') + text(510, 180, 'od sebe → d<tspan dy="3" font-size="9">min</tspan><tspan dy="-3"> = 2</tspan>', 'sm mu') +
      text(510, 212, 'např. d(000, 011) = 2', 'sm mo'));
  };

  // 12) které pozice pokrývá který paritní bit
  const hammingGrid = () => {
    const x0 = 165, w = 72, names = ['p₁', 'p₂', 'd₁', 'p₃', 'd₂', 'd₃', 'd₄'], masks = ['..1', '.1.', '1..'];
    let o = text(10, 34, 'pozice', 'bd') + text(10, 62, 'binárně', 'sm mu') + text(10, 96, 'bit', 'bd');
    names.forEach((n, i) => {
      const p = i + 1;
      o += text(x0 + i * w + w / 2, 34, p, 'c bd') + text(x0 + i * w + w / 2, 62, p.toString(2).padStart(3, '0'), 'c mo sm mu') + box(x0 + i * w + 4, 74, w - 8, 30, n[0] === 'p' ? 'fA' : 'b', n);
    });
    [0, 1, 2].forEach(k => {
      const y = 118 + k * 38;
      o += text(10, y + 20, `p${'₁₂₃'[k]} hlídá`, 'bd') + text(90, y + 20, `(${masks[k]})`, 'mo sm mu');
      for (let i = 0; i < 7; i++) {
        const hit = ((i + 1) >> k) & 1;
        o += rect(x0 + i * w + 4, y, w - 8, 30, hit ? (i + 1 === 1 << k ? 'fA' : 'fD') : 'pd') + (hit ? text(x0 + i * w + w / 2, y + 20, '●', 'c') : '');
      }
    });
    o += rect(10, 246, 18, 14, 'fA') + text(34, 258, 'sám paritní bit', 'sm mu') +
      rect(145, 246, 18, 14, 'fD') + text(169, 258, 'datový bit v jeho paritě', 'sm mu') +
      rect(330, 246, 18, 14, 'pd') + text(354, 258, 'tento řádek pozici nehlídá', 'sm mu') +
      text(360, 286, 'příklad: sloupec 5 (101₂) hlídá p₃ a p₁, ne p₂ → při chybě vyjde syndrom s₃s₂s₁ = 101₂ = 5', 'c sm bd tD');
    return svg(720, 302, o);
  };

  // 13) von Neumannovo schéma
  const vnDiagram = () => svg(760, 355,
    rect(190, 15, 380, 175, 'b') + text(204, 34, 'PROCESOR', 'sm mu bd') +
    box(210, 50, 130, 120, 'fE', 'Řadič', 'dekóduje, řídí') + rect(420, 50, 130, 120, 'fD') + text(485, 78, 'ALU a registry', 'c bd') +
    text(485, 104, 'IP · RI · S', 'c sm mo') + text(485, 122, 'IND · Flag', 'c sm mo') + text(485, 148, 'počítá', 'c sm mu') +
    line(340, 85, 420, 85, 'ln ds', 'end') + text(380, 78, 'řízení', 'c sm mu') + line(420, 135, 340, 135, 'ln', 'end') + text(380, 152, 'stav', 'c sm mu') +
    box(190, 250, 380, 70, 'fA', 'Operační paměť', 'program + data') + line(380, 190, 380, 250, 'ln', 'both') + text(392, 224, 'instrukce, data', 'sm mu') +
    box(10, 250, 140, 70, 'b', 'Vstupní zařízení') + line(150, 285, 190, 285, 'ln', 'end') +
    box(610, 250, 140, 70, 'b', 'Výstupní zařízení') + line(570, 285, 610, 285, 'ln', 'end') +
    line(20, 345, 60, 345, 'ln', 'end') + text(68, 349, 'datový tok', 'sm mu') + line(170, 345, 210, 345, 'ln ds', 'end') + text(218, 349, 'řídicí signál', 'sm mu'));

  // 14) instrukční cyklus
  const cycleDiagram = () => {
    const col = (x, title, items) => rect(x, 25, 320, 190, 'b') + text(x + 14, 50, title, 'bd tA') + items.map((s, i) => text(x + 14, 78 + i * 26, `${i + 1}. ${s}`, 'sm')).join('');
    return svg(720, 300,
      col(15, 'Výběrová fáze', ['IP → adresní sběrnice, příkaz čtení', 'paměť pošle obsah buňky', 'instrukce se uloží do RI', 'IP = IP + 1']) +
      col(385, 'Prováděcí fáze', ['dekódování instrukce v RI', 'případně + obsah IND k operandu', 'čtení vstupních operandů z HP', 'ALU provede, výsledek → S', 'S → adresa výstupního operandu']) +
      line(335, 120, 385, 120, 'lA', 'end') + path('M545,215 v40 h-370 v-40', 'lA', 'end') + text(360, 278, 'další instrukce – adresu drží IP', 'c sm mu'));
  };

  // 15) způsoby adresace nad paměťovou tabulkou 100→102, 101→40, 102→101
  const addrDiagram = () => {
    const mem = [[100, 102], [101, 40], [102, 101]];
    const panel = (i, name, formula, xTxt, hits, result, extra = '') => {
      const px = 10 + (i % 2) * 360, py = 10 + (i >> 1) * 200, ry = j => py + 52 + j * 36;
      let o = rect(px, py, 340, 185, 'b') + text(px + 12, py + 22, name, 'bd tA') + text(px + 328, py + 22, formula, 'e sm mo mu');
      mem.forEach(([a, c], j) => { const on = hits.includes(j); o += rect(px + 140, ry(j), 40, 30, 'b') + text(px + 160, ry(j) + 20, a, 'c mo sm') + rect(px + 180, ry(j), 60, 30, on ? 'fA' : 'b') + text(px + 210, ry(j) + 20, c, 'c mo bd'); });
      o += box(px + 12, py + 88, 80, 36, 'fE', xTxt) + box(px + 275, py + 88, 55, 36, 'fD', 'S = ' + result);
      if (!hits.length) return o + path(`M${px + 52},${py + 124} V${py + 170} H${px + 302} V${py + 124}`, 'lA', 'end') + text(px + 12, py + 42, 'hodnota je přímo v instrukci, paměť se nečte', 'sm mu');
      o += line(px + 92, py + 106, px + 140, ry(hits[0]) + 15, 'lA', 'end');
      if (hits.length > 1) o += path(`M${px + 240},${ry(hits[0]) + 15} h14 V${ry(hits[1]) + 15} h-14`, 'lA', 'end');
      return o + line(px + 240, ry(hits[hits.length - 1]) + (hits.length > 1 ? 24 : 15), px + 275, py + (hits.length > 1 ? 124 : 106), 'lA', 'end') + extra;
    };
    return svg(720, 410,
      panel(0, 'bezprostřední', 'X → S', 'X = 100', [], '100') + panel(1, 'přímá', '⟨X⟩ → S', 'X = 100', [0], '102') +
      panel(2, 'nepřímá', '⟨⟨X⟩⟩ → S', 'X = 100', [0, 2], '101') +
      panel(3, 'indexová (s posuvem)', '⟨X + ⟨IND⟩⟩ → S', 'X = 100', [1], '40', text(382, 358, 'IND = 1:', 'sm mu') + text(382, 374, '100 + 1 = 101', 'sm mu')));
  };

  // 16) vrstvy: uživatel – aplikace – OS – ovladač – hardware
  const osLayersDiagram = () => {
    const bx = 130, bw = 300, layers = [['Uživatel', 'b', ''], ['Aplikace', 'fE', 'textový editor, prohlížeč, hra …'], ['Operační systém', 'fA', 'procesor · paměť · soubory · procesy · bezpečnost'], ['Ovladač zařízení', 'fW', 'driver / firmware'], ['Hardware', 'fD', 'procesor, paměť, disky, periferie']];
    const names = ['uživatelské rozhraní', 'aplikační rozhraní (API)', 'ovladače zařízení', ''];
    let o = '';
    layers.forEach(([t, c, s], i) => {
      const y = 12 + i * 70;
      o += box(bx, y, bw, 44, c, t, s);
      if (i < 4) o += line(bx + bw / 2, y + 44, bx + bw / 2, y + 70, 'ln', 'both') + (names[i] ? text(bx + bw / 2 + 14, y + 61, names[i], 'sm mu') : '');
    });
    return svg(720, 350, o + path(`M${bx + bw + 14},${12 + 70 + 3} h8 v${44 + 70 * 2 - 6 - 2} h-8`, 'ln') + text(bx + bw + 34, 12 + 70 + 70 + 24, 'vše mezi aplikací a hardwarem zajišťuje OS', 'sm mu'));
  };

  // 18) uváznutí
  const deadlockDiagram = () => svg(720, 250,
    box(110, 15, 120, 44, 'fD', 'proces P1') + box(490, 15, 120, 44, 'fD', 'proces P2') +
    box(110, 180, 120, 44, 'fA', 'zdroj A') + box(490, 180, 120, 44, 'fA', 'zdroj B') +
    line(170, 180, 170, 59, 'lA', 'end') + text(160, 125, 'drží', 'e sm mu') +
    line(550, 180, 550, 59, 'lA', 'end') + text(540, 125, 'drží', 'e sm mu') +
    line(230, 40, 490, 196, 'lW ds', 'end') + text(292, 66, 'P1 chce B', 'sm tW') +
    line(490, 40, 230, 196, 'lW ds', 'end') + text(428, 66, 'P2 chce A', 'e sm tW') +
    text(360, 242, 'oba čekají (přerušované šipky) → cyklické čekání, žádný proces nepokračuje', 'c sm mu'));

  // 19) sekvence, selekce, iterace (vývojový diagram)
  const controlDiagram = () => {
    const dia = (cx, cy, w, h, label) => path(`M${cx},${cy - h / 2} L${cx + w / 2},${cy} L${cx},${cy + h / 2} L${cx - w / 2},${cy} Z`, 'fW') + text(cx, cy + 4, label, 'c sm');
    const merge = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="6" class="b"/>`;
    // sekvence
    const seq = text(105, 24, 'sekvence', 'c bd tA') + box(45, 40, 120, 34, 'fA', 'Akce 1') + box(45, 100, 120, 34, 'fA', 'Akce 2') + box(45, 160, 120, 34, 'fA', 'Akce 3') +
      line(105, 74, 105, 100, 'ln', 'end') + line(105, 134, 105, 160, 'ln', 'end');
    // selekce
    const sel = text(360, 18, 'selekce', 'c bd tA') + line(360, 26, 360, 37, 'ln', 'end') + dia(360, 62, 120, 50, 'podmínka') +
      box(255, 120, 90, 34, 'fA', 'Akce 1') + box(375, 120, 90, 34, 'fA', 'Akce 2') +
      path('M300,62 H280 V120', 'ln', 'end') + text(275, 56, 'ano', 'e sm mu') + path('M420,62 H440 V120', 'ln', 'end') + text(445, 56, 'ne', 'sm mu') +
      path('M300,154 V185 H354', 'ln', 'end') + path('M420,154 V185 H366', 'ln', 'end') + merge(360, 185) + line(360, 191, 360, 215, 'ln', 'end');
    // iterace
    const it = text(615, 18, 'iterace', 'c bd tA') + line(615, 26, 615, 42, 'ln', 'end') + merge(615, 48) + line(615, 54, 615, 75, 'ln', 'end') + dia(615, 100, 130, 50, 'podmínka') +
      line(615, 125, 615, 150, 'ln', 'end') + text(623, 143, 'ano', 'sm mu') + box(565, 150, 100, 34, 'fA', 'Akce') +
      path('M565,167 H520 V48 H609', 'ln', 'end') + path('M680,100 H710', 'ln', 'end') + text(698, 92, 'ne', 'c sm mu');
    return svg(720, 230, seq + sel + it);
  };

  // 20) postupné použití masek na 8bitovém registru
  const maskDiagram = () => {
    const steps = [['A', '01010101', null, 'výchozí obsah'], ['OR M,A', '11010101', '11000000', 'nastavit bity 0, 1'], ['AND N,A', '11000101', '11001111', 'nulovat bity 2, 3'], ['XOR O,A', '11001010', '00001111', 'negovat bity 4–7']];
    let o = text(190, 22, 'maska', 'c sm mu') + text(450, 22, 'obsah A po operaci', 'c sm mu');
    steps.forEach(([lab, res, mask, note], i) => {
      const y = 36 + i * 54, prev = i ? steps[i - 1][1] : res;
      o += text(10, y + 22, lab, 'bd mo') + (mask ? cells(100, y, mask, [...mask].map(b => (b === '1' ? 'fW' : 'b')), 22, 34) : '') +
        (mask ? line(284, y + 17, 330, y + 17, 'ln', 'end') : '') +
        cells(340, y, res, [...res].map((b, k) => (i && b !== prev[k] ? 'fA' : 'b')), 28, 34) + text(576, y + 22, note, 'sm mu');
    });
    return svg(720, 262, o + text(360, 252, 'zvýrazněné bity se změnily · OR = nastavit 1 · AND = nulovat · XOR = negovat', 'c sm mu'));
  };

  // 21) čtvercová matice 5×5 s diagonálami
  const matrixDiagram = () => {
    const N = 5, w = 46, x0 = 70, y0 = 46;
    let o = text(x0 + N * w / 2, 20, 'J (sloupec)', 'c sm mu') + text(30, y0 + N * w / 2, 'I', 'c sm mu');
    for (let i = 1; i <= N; i++) {
      o += text(x0 - 12, y0 + (i - 1) * w + w / 2 + 5, i, 'e sm mu') + text(x0 + (i - 1) * w + w / 2, y0 - 6, i, 'c sm mu');
      for (let j = 1; j <= N; j++) {
        const hd = i === j, vd = i === N - j + 1, cls = hd && vd ? 'fW' : hd ? 'fA' : vd ? 'fD' : 'b';
        o += rect(x0 + (j - 1) * w, y0 + (i - 1) * w, w, w, cls) + text(x0 + (j - 1) * w + w / 2, y0 + (i - 1) * w + w / 2 + 5, `a${i}${j}`, 'c sm mo');
      }
    }
    const tx = x0 + N * w + 30;
    return svg(720, 300, o +
      rect(tx, 56, 14, 14, 'fA') + text(tx + 22, 68, 'hlavní diagonála: I = J', 'sm') + text(tx + 22, 86, 'nad ní I < J (vpravo nahoře)', 'sm mu') + text(tx + 22, 102, 'pod ní I > J (vlevo dole)', 'sm mu') +
      rect(tx, 132, 14, 14, 'fD') + text(tx + 22, 144, 'vedlejší diagonála: I = N − J + 1', 'sm') + text(tx + 22, 162, 'nad ní I < N − J + 1 (vlevo nahoře)', 'sm mu') + text(tx + 22, 178, 'pod ní I > N − J + 1 (vpravo dole)', 'sm mu') +
      rect(tx, 206, 14, 14, 'fW') + text(tx + 22, 218, 'průsečík (jen pro liché N)', 'sm') + text(tx, 262, 'N = 5, prvek a_ij: i = řádek, j = sloupec', 'sm mu'));
  };

  // 22) ukazatel U → 102 → −33
  const pointerDiagram = () => svg(720, 200,
    text(70, 26, 'adresa', 'c sm mu') + text(150, 26, 'obsah', 'c sm mu') +
    rect(30, 36, 80, 40, 'b') + text(70, 62, '239', 'c mo bd') + rect(110, 36, 80, 40, 'fA') + text(150, 62, '102', 'c mo bd') + text(245, 62, 'U (ukazatel na int)', 'sm') +
    rect(30, 116, 80, 40, 'b') + text(70, 142, '102', 'c mo bd') + rect(110, 116, 80, 40, 'fD') + text(150, 142, '−33', 'c mo bd') + text(245, 142, 'hodnota typu int', 'sm') +
    path('M190,56 H222 V136 H196', 'lA', 'end') +
    text(470, 62, 'U → 102 → −33', 'bd mo') + text(470, 92, 'U  =  adresa (102)', 'sm') + text(470, 112, '*U  =  hodnota na adrese (−33)', 'sm') + text(470, 132, 'NULL = ukazatel nikam neukazuje', 'sm mu') + text(470, 172, 'U = new int;  *U = −33;  delete U;', 'sm mo mu'));

  // 23) jednosměrný seznam a vložení za aktuální
  const listDiagram = () => {
    const xs = [60, 190, 320, 450], nodeAt = (x, y, cls = 'fA', lab = ['Info', 'Dalsi']) => rect(x, y, 70, 38, cls) + rect(x + 70, y, 34, 38, cls) + text(x + 35, y + 24, lab[0], 'c sm') + text(x + 87, y + 24, '', 'c sm');
    let o = '';
    xs.forEach((x, i) => { o += nodeAt(x, 70) + (i < 3 ? line(x + 87, 89, xs[i + 1], 89, i === 1 ? 'ln ds' : 'ln', 'end') : ''); });
    o += line(xs[3] + 87, 89, 590, 89, 'ln', 'end') + box(590, 71, 60, 36, 'b', 'NULL') +
      box(10, 8, 80, 30, 'fD', 'Seznam') + line(50, 38, 100, 70, 'lD', 'end') +
      box(220, 8, 80, 30, 'fW', 'Aktual') + line(260, 38, 260, 70, 'lW', 'end');
    // nový prvek
    o += nodeAt(235, 180, 'fE') + text(270, 236, 'Novy', 'c bd tE') +
      line(322, 199, 345, 108, 'lA', 'end') + text(348, 160, '① Novy→Dalsi = Aktual→Dalsi', 'sm tA') +
      line(277, 108, 270, 180, 'lA', 'end') + text(60, 160, '② Aktual→Dalsi = Novy', 'sm tA') +
      text(300, 62, 'původní odkaz', 'sm mu');
    return svg(720, 250, o);
  };

  // 24) zásobník (LIFO) a fronta (FIFO)
  const stackQueueDiagram = () => {
    let o = text(120, 16, 'Zásobník – LIFO', 'c bd tA') + text(540, 16, 'Fronta – FIFO', 'c bd tA');
    const items = ['P3', 'P2', 'P1'];
    for (let k = 0; k < 5; k++) {
      const y = 60 + k * 38, full = k >= 2;
      o += rect(70, y, 100, 34, full ? 'fA' : 'pd') + (full ? text(120, y + 22, items[k - 2], 'c mo bd') : '');
    }
    o += text(180, 244, 'dno', 'sm mu') + line(228, 114, 174, 114, 'lD', 'end') + text(234, 118, 'SP → první volná položka', 'sm tD') +
      line(95, 30, 95, 58, 'lW', 'end') + text(88, 48, 'PUSH', 'e sm tW') + line(145, 58, 145, 30, 'lW', 'end') + text(152, 48, 'POP', 'sm tW');
    for (let k = 0; k < 6; k++) {
      const x = 380 + k * 56, full = k < 4;
      o += rect(x, 100, 52, 40, full ? 'fE' : 'pd') + (full ? text(x + 26, 125, 'P' + (k + 1), 'c mo bd') : '');
    }
    o += line(406, 80, 406, 98, 'lD', 'end') + text(406, 72, 'začátek (ZF)', 'c sm tD') + line(574, 80, 574, 98, 'lD', 'end') + text(574, 72, 'konec (KF)', 'c sm tD') +
      line(406, 144, 406, 176, 'lW', 'end') + text(406, 194, 'vyjmutí', 'c sm tW') +
      line(630, 176, 630, 144, 'lW', 'end') + text(630, 194, 'vložení', 'c sm tW');
    return svg(720, 262, o);
  };

  // 26) sběrnice na základní desce: CPU – severní můstek (paměť, grafika) – jižní můstek (periferie)
  const busDiagram = () => {
    const N = NET, tr = (d, c, w = 4) => `<path d="${d}" class="nv-trace s-${c}" style="stroke-width:${w}"/>`;
    let o = N.r(10, 10, 720, 400, 'nv-pcb', 10) + N.t(24, 32, 'základní deska', 'nv-sub');
    // sběrnice (spoje) pod součástkami
    o += tr('M370,100 V150', 'A', 6) + tr('M300,178 H218', 'D', 5) + tr('M440,178 H520', 'D', 5) + tr('M370,212 V262', 'M', 4) +
      tr('M300,284 H150 V316', 'W', 3) + tr('M300,300 H262 V330', 'W', 3) + tr('M440,284 H470 V318', 'W', 3) + tr('M440,296 H555 V318', 'W', 3) + tr('M440,306 H640 V318', 'W', 3);
    o += N.chip(310, 34, 120, 64, 'CPU', { c: 'A' }) + N.t(442, 52, 'procesor', 'nv-lab') + N.t(442, 68, 'L1 cache', 'nv-sub');
    o += N.t(380, 130, 'procesorová sběrnice', 'nv-tg t-A');
    o += N.chip(300, 150, 140, 56, 'severní můstek') + N.t(362, 226, 'paměťový řadič', 'nv-sub e');
    o += N.ram(40, 138, 168) + N.ram(40, 188, 168) + N.t(124, 250, 'operační paměť', 'nv-lab c') + N.t(124, 266, 'DRAM', 'nv-sub c') + N.t(259, 168, 'paměťová', 'nv-tg c t-D') + N.t(259, 198, 'sběrnice', 'nv-tg c t-D');
    o += N.r(520, 172, 196, 12, 'nv-port', 2) + N.r(526, 110, 184, 60, 'nv-body', 4) + N.c(566, 140, 20, 'nv-face') + N.c(566, 140, 6, 'nv-body') +
      N.t(650, 136, 'grafická karta', 'nv-lab c') + N.t(650, 152, 'AGP / PCI Express', 'nv-sub c') + N.t(480, 168, 'AGP / PCIe', 'nv-tg c t-D');
    o += N.t(380, 244, 'sběrnice mezi můstky', 'nv-tg');
    o += N.chip(300, 264, 140, 52, 'jižní můstek') + N.t(370, 334, 'pomalejší periferie', 'nv-sub c');
    // periferie u spodního okraje
    o += [0, 1, 2].map(i => N.r(40, 318 + i * 16, 190, 9, 'nv-port', 2)).join('') + N.t(135, 382, 'PCI / PCIe sloty', 'nv-lab c');
    o += N.chip(246, 336, 34, 22, '') + N.t(263, 382, 'BIOS', 'nv-lab c') + N.t(263, 398, '(ROM)', 'nv-sub c');
    o += [0, 1].map(i => N.r(458, 322 + i * 20, 26, 14, 'nv-port', 2)).join('') + N.t(471, 382, 'USB,', 'nv-lab c') + N.t(471, 398, 'FireWire', 'nv-sub c');
    o += [0, 1].map(i => N.r(538, 322 + i * 20, 34, 12, 'm-W', 2)).join('') + N.t(555, 382, 'HDD,', 'nv-lab c') + N.t(555, 398, 'CD / DVD', 'nv-sub c');
    o += N.r(618, 322, 24, 20, 'nv-port', 2) + [0, 1].map(i => N.c(668 + i * 22, 334, 8, 'nv-face')).join('') + N.t(660, 382, 'zvuk, síť,', 'nv-lab c') + N.t(660, 398, 'modem', 'nv-sub c');
    return N.svg(740, 420, o);
  };

  // 27) aditivní RGB a subtraktivní CMY
  const colorDiagram = () => {
    const circ = (cx, cy, c, bl) => `<circle cx="${cx}" cy="${cy}" r="52" style="fill:${c};mix-blend-mode:${bl}"/>`;
    return svg(720, 250,
      `<rect x="20" y="20" width="320" height="200" rx="8" style="fill:#000"/>` +
      circ(150, 100, '#ff0000', 'screen') + circ(210, 100, '#00ff00', 'screen') + circ(180, 150, '#0000ff', 'screen') +
      `<text x="132" y="86" class="rgb-label" style="font-weight:700;text-anchor:middle">R</text><text x="228" y="86" class="print-label" style="font-weight:700;text-anchor:middle">G</text><text x="180" y="176" class="rgb-label" style="font-weight:700;text-anchor:middle">B</text>` +
      `<text x="180" y="124" class="print-label" style="font-weight:700;text-anchor:middle">bílá</text>` +
      text(260, 40, 'RGB – aditivní', 'sm rgb-label') + text(320, 214, 'světlo', 'e sm rgb-label') +
      `<rect x="380" y="20" width="320" height="200" rx="8" style="fill:#fff"/>` +
      circ(510, 100, '#00ffff', 'multiply') + circ(570, 100, '#ff00ff', 'multiply') + circ(540, 150, '#ffff00', 'multiply') +
      `<text x="492" y="86" class="print-label" style="font-weight:700;text-anchor:middle">C</text><text x="588" y="86" class="print-label" style="font-weight:700;text-anchor:middle">M</text><text x="540" y="180" class="print-label" style="font-weight:700;text-anchor:middle">Y</text>` +
      `<text x="540" y="124" class="rgb-label" style="font-weight:700;text-anchor:middle">≈ černá</text>` +
      `<text x="640" y="40" class="print-label" style="font-size:11px;text-anchor:middle">CMY – subtraktivní</text><text x="690" y="214" class="print-label" style="font-size:11px;text-anchor:end">pigment</text>`);
  };

  // 28) topologie sítě: sběrnice, hvězda, strom – počítače a přepínače
  const topologyDiagram = () => {
    const N = NET, pc = (x, y) => N.pc(x - 17, y, { w: 34, h: 24 }).svg, cab = (d, c = 'D') => `<path d="${d}" class="nv-trace s-${c}" style="stroke-width:2.5"/>`;
    // sběrnice: koaxiální kabel s odbočkami a terminátory
    let o = N.t(110, 20, 'sběrnice', 'nv-lab c t-A') + cab('M22,118 H198', 'A');
    [50, 110, 170].forEach(x => { o += cab(`M${x},92 V118`) + cab(`M${x},118 V144`) + pc(x, 54) + pc(x, 146); });
    o += N.r(12, 110, 10, 16, 'm-W', 2) + N.r(198, 110, 10, 16, 'm-W', 2) + N.t(110, 212, 'terminátory na obou koncích (žlutě)', 'nv-sub c');
    // hvězda
    const sx = 370, sy = 124, st = [[300, 52], [440, 52], [266, 110], [474, 110], [300, 168], [440, 168]];
    o += N.t(370, 20, 'hvězda', 'nv-lab c t-A') + st.map(([x, y]) => cab(`M${sx},${sy} L${x},${y + 14}`)).join('') + st.map(([x, y]) => pc(x, y)).join('') + N.mini(sx, sy, '', 'M') + N.t(370, 36, 'uprostřed switch / hub', 'nv-sub c');
    // strom: propojené hvězdy
    o += N.t(610, 20, 'strom', 'nv-lab c t-A') + cab('M610,60 L555,120') + cab('M610,60 L665,120');
    [555, 665].forEach(x => { o += cab(`M${x},120 L${x - 28},170`) + cab(`M${x},120 L${x + 28},170`) + pc(x - 28, 168) + pc(x + 28, 168) + N.mini(x, 120); });
    o += N.mini(610, 60) + N.t(610, 34, 'switch', 'nv-sub c');
    return N.svg(740, 226, o);
  };

  // 29) vodopád × agilní vývoj
  const lifecycleDiagram = () => {
    const ph = ['Analýza', 'Návrh', 'Implementace', 'Testování, zavedení', 'Provoz a údržba'];
    let o = text(180, 20, 'Vodopád (tradiční)', 'c bd tA');
    ph.forEach((t, i) => { o += box(10 + i * 62, 34 + i * 48, 150, 38, i === 0 ? 'fA' : 'b', t) + (i < 4 ? path(`M${160 + i * 62 - 20},${72 + i * 48} v10 h${62 - 20}  v${10}`, 'ln', 'end').replace(/v10  v10/, 'v10') : ''); });
    o += text(540, 20, 'Agilní (iterace / sprint)', 'c bd tA') +
      box(380, 44, 110, 34, 'b', 'Nultá iterace') + line(490, 61, 520, 61, 'ln', 'end') +
      box(520, 44, 170, 34, 'fA', 'Analýza změny') + line(605, 78, 605, 108, 'ln', 'end') +
      box(520, 108, 170, 34, 'fW', 'Implementace') + line(605, 142, 605, 172, 'ln', 'end') +
      box(520, 172, 170, 34, 'fD', 'Předvedení klientovi') +
      path('M520,189 H505 V61 H519', 'lD ds') + text(494, 170, 'není hotovo → další iterace', 'e sm tD') + text(494, 186, '(body 2–4 = jeden sprint)', 'e sm mu') +
      box(520, 236, 170, 34, 'b', 'Údržba a rozvoj') + line(605, 206, 605, 236, 'ln', 'end') + text(630, 226, 'hotovo', 'sm mu');
    return svg(720, 290, o);
  };

  // ---------- T11 Operační systém ----------
  // 30) multitasking: kooperativní × preemptivní
  const multitaskDiagram = () => {
    const x0 = 150, kv = 56, col = ['fA', 'fD', 'fW'], nm = ['A', 'B', 'C'];
    let o = text(10, 50, 'Kooperativní', 'bd tA') + text(10, 68, 'procesy se vzdávají samy', 'sm mu') +
      rect(x0, 30, 400, 44, 'fA') + text(x0 + 200, 57, 'A – drží procesor, dokud se sám nevzdá', 'c bd') +
      rect(x0 + 400, 30, 150, 44, 'pd') + text(x0 + 475, 49, 'B a C čekají', 'c sm') + text(x0 + 475, 64, '(A se zasekl → stojí vše)', 'c sm mu') +
      text(10, 150, 'Preemptivní', 'bd tA') + text(10, 168, 'přerušuje operační systém', 'sm mu');
    for (let i = 0; i < 10; i++) o += rect(x0 + i * kv, 130, kv, 44, col[i % 3]) + text(x0 + i * kv + kv / 2, 157, nm[i % 3], 'c bd');
    for (let i = 1; i < 10; i++) o += line(x0 + i * kv, 180, x0 + i * kv, 194, 'lW');
    o += text(x0 + 3 * kv, 212, '↑ uplynulo časové kvantum → OS procesor odebere a přidělí dalšímu procesu', 'sm tW') +
      path(`M${x0},120 v-8 h${kv} v8`) + text(x0 + kv / 2, 106, 'kvantum', 'c sm mu') +
      line(x0, 235, x0 + 560, 235, 'ln', 'end') + text(x0 + 560, 252, 'čas', 'e sm mu');
    return svg(720, 262, o);
  };

  // 31) virtuální paměť: stránky procesu → rámy v modulu RAM / pevný disk
  const virtMemDiagram = () => {
    const N = NET, py = i => 56 + i * 52, map = [2, 0, 'disk', 3], fy = i => 70 + i * 40;
    let o = N.t(95, 24, 'virtuální paměť procesu', 'nv-lab c') + N.t(95, 40, 'stránky (např. 4 kB)', 'nv-sub c');
    for (let i = 0; i < 4; i++) o += `<path d="M30,${py(i)} h112 l18,10 v30 h-130 Z" class="nv-file${map[i] === 'disk' ? ' f-W s-W' : ' f-D s-D'}"/>` + N.t(88, py(i) + 26, 'stránka ' + i, 'nv-lab c');
    // modul RAM (na výšku) s rámy
    o += N.t(395, 24, 'fyzická paměť (RAM)', 'nv-lab c') + N.t(395, 40, 'rámy stejné velikosti', 'nv-sub c') + N.r(320, 52, 150, 176, 'nv-pcb', 4);
    for (let i = 6; i < 172; i += 7) o += `<path d="M470,${52 + i} h6" class="nv-pin"/>`;
    for (let i = 0; i < 4; i++) { const p = map.indexOf(i); o += N.r(334, fy(i) - 12, 122, 32, i === 1 ? 'nv-chip' : 'nv-chip s-A', 2) + N.t(395, fy(i) + 2, 'rám ' + i, 'nv-chipt') + N.t(395, fy(i) + 15, i === 1 ? 'jiný proces' : 'stránka ' + p, 'nv-tiny c' + (i === 1 ? '' : ' t-A')); }
    o += N.hdd(340, 258, 110, 70) + N.t(395, 346, 'pevný disk', 'nv-lab c') + N.t(395, 362, 'odložená stránka 2', 'nv-sub c t-W');
    map.forEach((m, i) => { o += typeof m === 'number' ? N.arrow(162, py(i) + 22, 330, fy(m) + 4, 'A', { w: 2 }) : N.flow(`M162,${py(i) + 22} C240,${py(i) + 22} 250,292 336,292`, 'W', { w: 2, dash: 1 }); });
    o += N.t(500, 110, 'OS stránkám přiděluje a odebírá rámy;', 'nv-sub') + N.t(500, 128, 'na chybějící stránku čeká proces,', 'nv-sub') + N.t(500, 146, 'než ji OS načte z disku zpět.', 'nv-sub') +
      N.t(500, 186, 'Virtuální paměť smí být', 'nv-lab') + N.t(500, 204, 'násobně větší než fyzická.', 'nv-lab');
    return N.svg(740, 372, o);
  };

  // 32) binární semafor a kritická oblast
  const semaphoreDiagram = () => svg(720, 230,
    box(10, 20, 100, 36, 'fD', 'proces P1') + box(10, 80, 100, 36, 'fE', 'proces P2') + box(10, 140, 100, 36, 'fE', 'proces P3') +
    rect(280, 20, 190, 156, 'pd') + text(375, 40, 'kritická oblast', 'c sm mu') + box(305, 60, 140, 50, 'fA', 'P1 uvnitř', 'tiskárna, sdílená data') +
    line(110, 38, 280, 80, 'lA', 'end') + text(190, 52, 'wait(S) ✔', 'c sm tA') +
    path('M110,98 H200', 'lW ds') + text(205, 102, 'wait(S) ✘ → čeká', 'sm tW') + path('M110,158 H200', 'lW ds') + text(205, 162, 'čeká ve frontě', 'sm tW') +
    box(520, 40, 180, 44, 'fW', 'semafor S = 0', 'zavřeno (1 = otevřeno)') +
    line(470, 85, 520, 70, 'lA', 'end') + text(610, 112, 'P1 odchází: signal(S)', 'c sm') + text(610, 130, 'S = 1 → probudí P2', 'c sm') +
    text(375, 210, 'test a uzavření S musí být jedna nedělitelná instrukce (TST)', 'c sm mu'));

  // ---------- T12 Algoritmy ----------
  // 33) růst složitosti
  const complexityDiagram = () => {
    const X0 = 60, Y0 = 250, W = 400, H = 220, NMAX = 10, YMAX = 100, sx = n => X0 + n / NMAX * W, sy = v => Y0 - Math.min(v, YMAX) / YMAX * H;
    const curve = (f, cls) => {
      let d = '', last = null;
      for (let n = 1; n <= NMAX + 1e-9; n += 0.25) { const v = f(n); if (v > YMAX) { const nn = n - 0.25, a = f(nn); const t = (YMAX - a) / (v - a); d += `L${sx(nn + t * 0.25)},${sy(YMAX)}`; last = 1; break; } d += (d ? 'L' : 'M') + `${sx(n)},${sy(v)}`; }
      return path(d, cls);
    };
    let o = line(X0, Y0, X0 + W + 10, Y0, 'ln', 'end') + line(X0, Y0, X0, 14, 'ln', 'end') + text(X0 + W + 16, Y0 + 4, 'n', 'sm mu') + text(X0 + 8, 20, 'počet operací', 'sm mu');
    for (let n = 2; n <= 10; n += 2) o += line(sx(n), Y0, sx(n), Y0 + 4, 'ln') + text(sx(n), Y0 + 17, n, 'c sm mu');
    o += line(X0, sy(100), X0 + W, sy(100), 'ln ds') + text(X0 - 6, sy(100) + 4, '100', 'e sm mu') + text(X0 - 6, sy(50) + 4, '50', 'e sm mu') + text(X0 - 6, Y0 + 4, '0', 'e sm mu') +
      curve(n => Math.pow(2, n), 'lA') + curve(n => n * n, 'lW') + curve(n => n * Math.log2(n), 'lD') + curve(n => n, 'ln') + curve(n => Math.log2(n), 'ln ds');
    const lg = [['lA', '2ⁿ exponenciální', 'tA'], ['lW', 'n² kvadratická', 'tW'], ['lD', 'n · log n linearitmická', 'tD'], ['ln', 'n lineární', 'mu'], ['ln ds', 'log n logaritmická', 'mu']];
    lg.forEach(([c, t, tc], i) => { o += line(500, 40 + i * 26, 530, 40 + i * 26, c) + text(540, 44 + i * 26, t, 'sm ' + tc); });
    o += text(500, 190, 'pro n = 10:', 'sm bd') + text(500, 208, '3,3 · 10 · 33 · 100 · 1 024', 'sm mo') + text(500, 226, 'n! = 3 628 800', 'sm mo tA');
    return svg(720, 275, o);
  };

  // 34a) srovnání tří grafických zápisů algoritmu (vývojový diagram × stromečkový × plošný strukturogram)
  const structCompare = () => {
    const cx = 112, term = (x, y, w, h, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="rx:${h / 2}px" class="fD"/>` + text(x + w / 2, y + h / 2 + 4, s, 'c sm bd');
    let o = text(122, 18, '1. Vývojový diagram', 'c sm bd tA') + text(122, 33, 'šipky + kosočtverec', 'c sm mu') +
      term(cx - 42, 44, 84, 22, 'začátek') + line(cx, 66, cx, 76, 'ln', 'end') +
      box(cx - 42, 76, 84, 22, 'b', 'čti(x)') + line(cx, 98, cx, 108, 'ln', 'end') +
      path(`M${cx},108 L${cx + 48},129 L${cx},150 L${cx - 48},129 Z`, 'fW') + text(cx, 133, 'x < 0 ?', 'c sm bd') +
      text(cx + 56, 124, 'ano', 'sm mu') + path(`M${cx + 48},129 H196 V150`, 'ln', 'end') +
      box(160, 150, 72, 24, 'fA', 'x := −x') + path(`M196,174 V194 H${cx + 6}`, 'ln', 'end') +
      text(cx - 18, 170, 'ne', 'sm mu') + line(cx, 150, cx, 188, 'ln', 'end') +
      `<circle cx="${cx}" cy="194" r="6" class="b"/>` + line(cx, 200, cx, 212, 'ln', 'end') +
      box(cx - 42, 212, 84, 22, 'b', 'piš(x)') + line(cx, 234, cx, 244, 'ln', 'end') +
      term(cx - 42, 244, 84, 22, 'konec') +
      text(122, 288, 'šipky ukazují směr běhu', 'c sm mu') +
      line(248, 12, 248, 292, 'ln ds');
    o += text(388, 18, '2. Stromečkový strukturogram', 'c sm bd tD') + text(388, 33, 'strom rozkladu (zleva doprava)', 'c sm mu') +
      box(318, 48, 140, 26, 'fD', 'Absolutní hodnota') +
      line(388, 74, 388, 92, 'ln') + line(294, 92, 482, 92, 'ln') +
      line(294, 92, 294, 108, 'ln') + line(388, 92, 388, 108, 'ln') + line(482, 92, 482, 108, 'ln') +
      box(262, 108, 64, 26, 'b', 'čti(x)') +
      box(340, 108, 96, 26, 'fW', '?  x < 0') +
      box(450, 108, 64, 26, 'b', 'piš(x)') +
      line(388, 134, 388, 152, 'ln') + line(342, 152, 434, 152, 'ln') +
      line(342, 152, 342, 174, 'ln') + line(434, 152, 434, 174, 'ln') +
      text(334, 167, 'ano', 'e sm mu') + text(442, 167, 'ne', 'sm mu') +
      box(306, 174, 72, 26, 'fA', 'x := −x') +
      box(398, 174, 72, 26, 'pd', '— (nic)') +
      text(388, 232, '? = selekce (větvení) · * = iterace (cyklus)', 'c sm mu') +
      text(388, 288, 'čáry = rozklad úlohy, ne šipky', 'c sm mu') +
      line(528, 12, 528, 292, 'ln ds');
    const sx = 542, sw = 208;
    o += text(sx + sw / 2, 18, '3. Plošný strukturogram', 'c sm bd tW') + text(sx + sw / 2, 33, 'obdélníky nad sebou, bez šipek', 'c sm mu') +
      rect(sx, 54, sw, 28, 'b') + text(sx + sw / 2, 72, 'čti(x)', 'c sm') +
      rect(sx, 82, sw, 38, 'fW') + path(`M${sx},82 L${sx + sw / 2},120 L${sx + sw},82`, 'ln') +
      text(sx + sw / 2, 98, 'x < 0 ?', 'c sm bd') + text(sx + 18, 115, 'ano', 'sm mu') + text(sx + sw - 18, 115, 'ne', 'e sm mu') +
      rect(sx, 120, sw / 2, 32, 'fA') + text(sx + sw / 4, 140, 'x := −x', 'c sm') +
      rect(sx + sw / 2, 120, sw / 2, 32, 'pd') + text(sx + 3 * sw / 4, 140, '— (nic)', 'c sm mu') +
      rect(sx, 152, sw, 28, 'b') + text(sx + sw / 2, 170, 'piš(x)', 'c sm') +
      text(sx + sw / 2, 214, 'Nassi–Shneidermanův diagram', 'c sm mu') +
      text(sx + sw / 2, 288, 'čte se shora dolů, vnoření = blok', 'c sm mu');
    return svg(760, 302, o, 760);
  };

  // 34b) vývojový diagram: příklady sekvence, selekce a iterace
  const flowSSI = () => {
    const c1 = 122, c2 = 342, c3 = 582, term = (x, y, w, h, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="rx:${h / 2}px" class="fD"/>` + text(x + w / 2, y + h / 2 + 4, s, 'c sm bd');
    let o = text(c1, 16, 'Sekvence (součet a + b)', 'c sm bd tA') +
      term(c1 - 44, 34, 88, 22, 'začátek') + line(c1, 56, c1, 68, 'ln', 'end') +
      box(c1 - 48, 68, 96, 24, 'b', 'čti(a, b)') + line(c1, 92, c1, 104, 'ln', 'end') +
      box(c1 - 48, 104, 96, 24, 'fA', 's := a + b') + line(c1, 128, c1, 140, 'ln', 'end') +
      box(c1 - 48, 140, 96, 24, 'b', 'piš(s)') + line(c1, 164, c1, 176, 'ln', 'end') +
      term(c1 - 44, 176, 88, 22, 'konec') +
      text(c1, 248, 'kroky jdou jeden za druhým', 'c sm mu') +
      line(248, 10, 248, 260, 'ln ds');
    o += text(376, 16, 'Selekce (absolutní hodnota)', 'c sm bd tA') +
      line(c2, 34, c2, 52, 'ln', 'end') +
      path(`M${c2},52 L${c2 + 48},75 L${c2},98 L${c2 - 48},75 Z`, 'fW') + text(c2, 79, 'x < 0 ?', 'c sm bd') +
      text(c2 + 54, 68, 'ano', 'sm mu') + path(`M${c2 + 48},75 H450 V102`, 'ln', 'end') +
      box(410, 102, 80, 26, 'fA', 'x := −x') + path(`M450,128 V162 H${c2 + 6}`, 'ln', 'end') +
      text(c2 - 18, 130, 'ne', 'sm mu') + line(c2, 98, c2, 156, 'ln', 'end') +
      `<circle cx="${c2}" cy="162" r="6" class="b"/>` + line(c2, 168, c2, 194, 'ln', 'end') +
      text(376, 248, 'kosočtverec + dvě větve + kolečko', 'c sm mu') +
      line(506, 10, 506, 260, 'ln ds');
    o += text(634, 16, 'Iterace (součet 1 … n)', 'c sm bd tA') +
      box(c3 - 40, 26, 80, 22, 'b', 's := 0') + line(c3, 48, c3, 56, 'ln', 'end') +
      box(c3 - 40, 56, 80, 22, 'b', 'i := 1') + line(c3, 78, c3, 88, 'ln', 'end') +
      `<circle cx="${c3}" cy="93" r="5" class="b"/>` + line(c3, 98, c3, 108, 'ln', 'end') +
      path(`M${c3},108 L${c3 + 46},131 L${c3},154 L${c3 - 46},131 Z`, 'fW') + text(c3, 135, 'i ≤ n ?', 'c sm bd') +
      text(c3 + 48, 124, 'ano', 'sm mu') + line(c3 + 46, 131, 656, 131, 'ln', 'end') +
      box(656, 119, 90, 24, 'fA', 's := s + i') + line(701, 143, 701, 155, 'ln', 'end') +
      box(656, 155, 90, 24, 'fA', 'i := i + 1') +
      path(`M701,179 V191 H754 V93 H${c3 + 5}`, 'ln', 'end') +
      text(c3 + 8, 174, 'ne', 'sm mu') + line(c3, 154, c3, 196, 'ln', 'end') +
      box(c3 - 44, 196, 88, 24, 'b', 'piš(s)') +
      text(634, 248, '1 příkaz = 1 blok · návrat nad kosočtverec', 'c sm mu');
    return svg(760, 264, o, 760);
  };

  // 34c) stromečkový strukturogram: příklady sekvence, selekce a iterace
  const treeSSI = () => {
    let o = text(124, 16, 'Sekvence (součet a + b)', 'c sm bd tD') +
      box(78, 32, 92, 26, 'fD', 'Součet') +
      line(124, 58, 124, 78, 'ln') + line(42, 78, 206, 78, 'ln') +
      line(42, 78, 42, 98, 'ln') + line(124, 78, 124, 98, 'ln') + line(206, 78, 206, 98, 'ln') +
      box(10, 98, 64, 28, 'b', 'čti(a, b)') +
      box(84, 98, 80, 28, 'fA', 's := a + b') +
      box(174, 98, 64, 28, 'b', 'piš(s)') +
      text(124, 164, 'větve bez šipek, čtou se zleva doprava', 'c sm mu') +
      line(248, 10, 248, 180, 'ln ds');
    o += text(376, 16, 'Selekce (absolutní hodnota)', 'c sm bd tD') +
      box(322, 32, 108, 26, 'fW', '?  x < 0') +
      line(376, 58, 376, 78, 'ln') + line(320, 78, 432, 78, 'ln') +
      line(320, 78, 320, 100, 'ln') + line(432, 78, 432, 100, 'ln') +
      text(312, 93, 'ano', 'e sm mu') + text(440, 93, 'ne', 'sm mu') +
      box(280, 100, 80, 28, 'fA', 'x := −x') +
      box(392, 100, 80, 28, 'pd', '— (nic)') +
      text(376, 164, 'otazník ? = selekce (větvení)', 'c sm mu') +
      line(506, 10, 506, 180, 'ln ds');
    o += text(634, 16, 'Iterace (součet 1 … n)', 'c sm bd tD') +
      box(568, 32, 132, 26, 'fW', '* dokud i ≤ n') +
      line(634, 58, 634, 78, 'ln') + line(578, 78, 690, 78, 'ln') +
      line(578, 78, 578, 100, 'ln') + line(690, 78, 690, 100, 'ln') +
      box(534, 100, 88, 28, 'fA', 's := s + i') +
      box(646, 100, 88, 28, 'fA', 'i := i + 1') +
      text(634, 164, 'hvězdička * = iterace (tělo pod uzlem)', 'c sm mu');
    return svg(760, 184, o, 760);
  };

  // 34d) plošný strukturogram (Nassi–Shneiderman): příklady sekvence, selekce a iterace
  const flatSSI = () => {
    const w = 212, x1 = 18, x2 = 274, x3 = 530;
    let o = text(x1 + w / 2, 16, 'Sekvence (součet a + b)', 'c sm bd tW') +
      rect(x1, 34, w, 30, 'b') + text(x1 + w / 2, 53, 'čti(a, b)', 'c sm') +
      rect(x1, 64, w, 30, 'fA') + text(x1 + w / 2, 83, 's := a + b', 'c sm') +
      rect(x1, 94, w, 30, 'b') + text(x1 + w / 2, 113, 'piš(s)', 'c sm') +
      text(x1 + w / 2, 168, 'obdélníky těsně pod sebou', 'c sm mu') +
      line(252, 10, 252, 184, 'ln ds');
    o += text(x2 + w / 2, 16, 'Selekce (absolutní hodnota)', 'c sm bd tW') +
      rect(x2, 34, w, 40, 'fW') + path(`M${x2},34 L${x2 + w / 2},74 L${x2 + w},34`, 'ln') +
      text(x2 + w / 2, 51, 'x < 0 ?', 'c sm bd') + text(x2 + 16, 69, 'ano', 'sm mu') + text(x2 + w - 16, 69, 'ne', 'e sm mu') +
      rect(x2, 74, w / 2, 36, 'fA') + text(x2 + w / 4, 96, 'x := −x', 'c sm') +
      rect(x2 + w / 2, 74, w / 2, 36, 'pd') + text(x2 + 3 * w / 4, 96, '— (nic)', 'c sm mu') +
      text(x2 + w / 2, 168, 'trojúhelník podmínky + dva sloupce', 'c sm mu') +
      line(508, 10, 508, 184, 'ln ds');
    o += text(x3 + w / 2, 16, 'Iterace (součet 1 … n)', 'c sm bd tW') +
      rect(x3, 28, w, 22, 'b') + text(x3 + w / 2, 43, 's := 0', 'c sm') +
      rect(x3, 50, w, 22, 'b') + text(x3 + w / 2, 65, 'i := 1', 'c sm') +
      rect(x3, 72, w, 24, 'fW') + text(x3 + w / 2, 88, 'dokud i ≤ n opakuj', 'c sm bd') +
      rect(x3, 96, 22, 48, 'fW') +
      rect(x3 + 22, 96, w - 22, 24, 'fA') + text(x3 + 22 + (w - 22) / 2, 112, 's := s + i', 'c sm') +
      rect(x3 + 22, 120, w - 22, 24, 'fA') + text(x3 + 22 + (w - 22) / 2, 136, 'i := i + 1', 'c sm') +
      rect(x3, 144, w, 22, 'b') + text(x3 + w / 2, 159, 'piš(s)', 'c sm') +
      text(x3 + w / 2, 184, 'horní lišta + levý pruh = tělo cyklu', 'c sm mu');
    return svg(760, 196, o, 760);
  };

  // 34) vývojový diagram, stromečkový a plošný strukturogram: MOD A, B
  const modFlowDiagram = () => {
    const cx = 74, dia = (cy, w, h, label) => path(`M${cx},${cy - h / 2} L${cx + w / 2},${cy} L${cx},${cy + h / 2} L${cx - w / 2},${cy} Z`, 'fW') + text(cx, cy + 4, label, 'c sm');
    const term = (x, y, w, h, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="rx:${h / 2}px" class="fD"/>` + text(x + w / 2, y + h / 2 + 4, s, 'c sm bd');
    let o = text(122, 14, '1. Vývojový diagram', 'c sm bd tA') +
      term(cx - 44, 24, 88, 22, 'začátek') + line(cx, 46, cx, 56, 'ln', 'end') +
      box(cx - 48, 56, 96, 24, 'b', 'čti(A, B)') + line(cx, 80, cx, 90, 'ln', 'end') +
      box(cx - 48, 90, 96, 24, 'b', 'MOD := A') + line(cx, 114, cx, 127, 'ln', 'end') +
      `<circle cx="${cx}" cy="132" r="5" class="b"/>` + line(cx, 137, cx, 148, 'ln', 'end') +
      dia(172, 108, 46, 'MOD ≥ B ?') + text(cx + 58, 165, 'ano', 'sm mu') + line(cx + 54, 172, 162, 172, 'ln', 'end') +
      box(162, 156, 80, 32, 'fA', 'MOD :=', 'MOD − B') + path(`M202,156 V132 H${cx + 5}`, 'ln', 'end') +
      text(cx + 6, 208, 'ne', 'sm mu') + line(cx, 195, cx, 218, 'ln', 'end') +
      box(cx - 48, 218, 96, 24, 'b', 'piš(MOD)') + line(cx, 242, cx, 254, 'ln', 'end') +
      term(cx - 44, 254, 88, 22, 'konec') +
      line(252, 10, 252, 306, 'ln ds');
    o += text(388, 14, '2. Stromečkový strukturogram', 'c sm bd tD') +
      box(336, 30, 104, 26, 'fD', 'MOD A, B') +
      line(388, 56, 388, 76, 'ln') + line(290, 76, 486, 76, 'ln') +
      line(290, 76, 290, 96, 'ln') + line(356, 76, 356, 96, 'ln') + line(422, 76, 422, 96, 'ln') + line(486, 76, 486, 96, 'ln') +
      box(260, 96, 60, 34, 'b', 'čti', '(A, B)') +
      box(326, 96, 60, 34, 'b', 'MOD', ':= A') +
      box(392, 96, 60, 34, 'fW', '* dokud', 'MOD ≥ B') +
      box(458, 96, 58, 34, 'b', 'piš', '(MOD)') +
      line(422, 130, 422, 158, 'ln') +
      box(370, 158, 104, 34, 'fA', 'MOD :=', 'MOD − B') +
      text(388, 224, 'hvězdička * = iterace (cyklus)', 'c sm mu') +
      text(388, 242, 'větve se čtou zleva doprava', 'c sm mu') +
      text(388, 274, 'Test A = 17, B = 5:', 'c sm bd') +
      text(388, 292, 'MOD: 17 → 12 → 7 → 2', 'c sm mo') +
      line(526, 10, 526, 306, 'ln ds');
    const sx = 540, w = 210;
    o += text(sx + w / 2, 14, '3. Plošný strukturogram', 'c sm bd tW') +
      rect(sx, 30, w, 28, 'b') + text(sx + w / 2, 48, 'čti(A, B)', 'c sm') +
      rect(sx, 58, w, 28, 'b') + text(sx + w / 2, 76, 'MOD := A', 'c sm') +
      rect(sx, 86, w, 28, 'fW') + text(sx + w / 2, 104, 'dokud MOD ≥ B opakuj', 'c sm bd') +
      rect(sx, 114, 22, 34, 'fW') + rect(sx + 22, 114, w - 22, 34, 'fA') + text(sx + 22 + (w - 22) / 2, 135, 'MOD := MOD − B', 'c sm') +
      rect(sx, 148, w, 28, 'b') + text(sx + w / 2, 166, 'piš(MOD)', 'c sm') +
      text(sx + w / 2, 212, 'bez šipek: čte se shora dolů,', 'c sm mu') +
      text(sx + w / 2, 228, 'odsazení vlevo = tělo cyklu', 'c sm mu');
    return svg(760, 312, o, 760);
  };

  // ---------- T13 Programování ----------
  // 35) kompilátor × interpret × virtuální stroj
  const translateDiagram = () => {
    const row = (y, name, sub, parts) => text(10, y + 20, name, 'bd tA') + text(10, y + 38, sub, 'sm mu') + parts;
    return svg(720, 280,
      row(10, 'Kompilátor', 'přeloží vše jednou',
        box(150, 10, 110, 40, 'b', 'zdrojový kód') + line(260, 30, 300, 30, 'ln', 'end') + box(300, 10, 100, 40, 'fA', 'kompilátor') + line(400, 30, 440, 30, 'ln', 'end') +
        box(440, 10, 110, 40, 'fD', 'spustitelný kód', '(.exe)') + line(550, 30, 590, 30, 'ln', 'end') + box(590, 10, 110, 40, 'fE', 'počítač', 'běží bez překladu')) +
      row(100, 'Interpret', 'po částech, hned provede',
        box(150, 100, 110, 40, 'b', 'zdrojový kód') + line(260, 120, 300, 120, 'ln', 'end') + box(300, 100, 100, 40, 'fA', 'interpret') + line(400, 120, 440, 120, 'ln', 'end') +
        box(440, 100, 110, 40, 'fD', 'příkaz → akce', 'jeden po druhém') + line(550, 120, 590, 120, 'ln', 'end') + box(590, 100, 110, 40, 'fE', 'počítač', 'překlad vždy znovu') +
        path('M450,100 q-60,-24 -140,0', 'lW ds', 'end') + text(380, 80, 'opakuje se', 'c sm tW')) +
      row(190, 'Virtuální stroj', 'Java: Byte Code',
        box(150, 190, 100, 40, 'b', 'zdrojový kód') + line(250, 210, 275, 210, 'ln', 'end') + box(275, 190, 90, 40, 'fA', 'překladač') + line(365, 210, 390, 210, 'ln', 'end') +
        box(390, 190, 100, 40, 'fD', 'Byte Code') + line(490, 210, 515, 210, 'ln', 'end') + box(515, 190, 70, 40, 'fW', 'JVM') +
        line(585, 200, 610, 184, 'ln', 'end') + line(585, 210, 610, 210, 'ln', 'end') + line(585, 220, 610, 236, 'ln', 'end') +
        box(610, 172, 90, 24, 'fE', 'Windows') + box(610, 198, 90, 24, 'fE', 'Linux') + box(610, 224, 90, 24, 'fE', 'Mac OS')) +
      text(360, 270, 'JVM je mezi aplikací a operačním systémem – stejný Byte Code běží na každé platformě', 'c sm mu'));
  };

  // 36) tři komponenty aplikace a obsluha události
  const tiersDiagram = () => svg(720, 298,
    box(60, 10, 240, 30, 'b', 'Uživatel') + line(180, 40, 180, 58, 'ln', 'both') +
    box(60, 58, 240, 52, 'fE', 'Prezentační logika', 'uživatelské rozhraní (okna, formuláře)') + line(180, 110, 180, 128, 'ln', 'both') +
    box(60, 128, 240, 52, 'fA', 'Aplikační logika', 'business logika, obchodní služby') + line(180, 180, 180, 198, 'ln', 'both') +
    box(60, 198, 240, 52, 'fD', 'Logika přístupu k datům', 'datové služby, správa dat') + line(180, 250, 180, 264, 'ln', 'both') +
    box(60, 264, 240, 26, 'b', 'databáze, soubory') +
    text(500, 20, 'Program řízený událostmi', 'c bd tA') +
    box(390, 40, 220, 44, 'fW', 'událost', 'Click, MouseMove, klávesa, časovač') + line(500, 84, 500, 112, 'ln', 'end') +
    box(390, 112, 220, 44, 'fA', 'obslužný podprogram', 'připojený k události') + line(500, 156, 500, 184, 'ln', 'end') +
    box(390, 184, 220, 44, 'fD', 'vykoná se činnost', 'jinak program jen čeká') +
    text(500, 252, 'program může událost vyvolat i sám', 'c sm mu') +
    path('M610,206 H650 V62 H612', 'lW ds', 'end'));

  // ---------- T14 Statické datové struktury ----------
  // 37) pole v paměti
  const arrayDiagram = () => {
    const vals = [7, 12, -3, 0, 45, 8], x0 = 130, w = 80, base = 100, sz = 2;
    let o = text(10, 54, 'adresa', 'bd') + text(10, 98, 'obsah', 'bd') + text(10, 144, 'index', 'bd') + text(10, 164, '(C++ od 0)', 'sm mu');
    vals.forEach((v, i) => {
      o += text(x0 + i * w + w / 2, 54, base + i * sz, 'c mo sm mu') + box(x0 + i * w, 64, w, 44, i === 2 ? 'fA' : 'b', String(v).replace('-', '−')) +
        text(x0 + i * w + w / 2, 138, 'A[' + i + ']', 'c mo' + (i === 2 ? ' tA bd' : ''));
    });
    return svg(720, 220, o + path(`M${x0},116 v6 h${vals.length * w} v-6`) + text(x0 + vals.length * w / 2, 186, 'int A[6];  – 6 prvků stejného typu, přímý přístup přes index', 'c sm') +
      text(x0 + vals.length * w / 2, 206, `adresa A[i] = ${base} + i · ${sz} (int = ${sz} B)  →  A[2] leží na ${base + 2 * sz}`, 'c sm mu'));
  };

  // 38) množina jako řetězec bitů
  const setDiagram = () => {
    const A = [2, 3, 5], B = [3, 5, 8], bits = s => [...Array(8)].map((_, i) => (s.includes(i + 1) ? '1' : '0')).join('');
    const rows = [['A', A], ['B', B], ['A ∪ B  (OR)', A.concat(B.filter(x => !A.includes(x))).sort((a, b) => a - b)], ['A ∩ B  (AND)', A.filter(x => B.includes(x))], ['A \\ B  (A AND NOT B)', A.filter(x => !B.includes(x))]];
    let o = '';
    for (let i = 1; i <= 8; i++) o += text(260 + (i - 1) * 34 + 17, 18, i, 'c sm mu');
    rows.forEach(([n, s], r) => {
      const y = 28 + r * 44, b = bits(s);
      o += text(10, y + 23, n, r > 1 ? 'bd' : 'mo bd') + cells(260, y, b, [...b].map(c => (c === '1' ? (r > 1 ? 'fA' : 'fD') : 'b')), 34, 34) + text(550, y + 23, '= {' + s.join(', ') + '}', 'mo');
    });
    return svg(720, 255, o + text(260, 250, 'bázový typ 1…8: každý prvek = jeden bit (1 = přítomen)', 'sm mu'));
  };

  // 39) záznam a objekt
  const recordDiagram = () => {
    const f = (x, y, w, name, type, val, cls) => rect(x, y, w, 56, cls) + text(x + w / 2, y + 18, name, 'c bd mo sm') + text(x + w / 2, y + 34, type, 'c sm mu') + text(x + w / 2, y + 49, val, 'c sm');
    return svg(720, 250,
      text(10, 18, 'Záznam (struct) – položky různých typů, přístup tečkou', 'bd tA') +
      f(10, 30, 150, 'KodZbozi', 'int', '1025', 'fA') + f(160, 30, 190, 'NazevZbozi', 'string', '„Pocitac“', 'fD') + f(350, 30, 160, 'CenaZbozi', 'float', '19990,5', 'fW') + f(510, 30, 200, 'VcetneDPH', 'bool', 'true', 'fE') +
      text(10, 112, 'Zbozi.KodZbozi = 1025;   Zbozi.NazevZbozi = "Pocitac";', 'sm mo') +
      text(10, 148, 'Objekt (třída) = záznam + metody (podprogramy)', 'bd tA') +
      f(10, 160, 170, 'CenaZbozi', 'float', '19990,5', 'fW') + f(180, 160, 170, 'SazbaDPH', 'float', '0,21', 'fW') +
      rect(350, 160, 360, 56, 'pd') + text(530, 182, 'DPH()  – metoda', 'c bd mo sm') + text(530, 200, 'return CenaZbozi * SazbaDPH;', 'c sm mo') +
      text(10, 238, 'Zbozi.DPH()  – volání metody; Zbozi je instance třídy TypZbozi', 'sm mo'));
  };

  // 41) binární strom
  const treeDiagram = () => {
    const node = (cx, y, v) => rect(cx - 36, y, 72, 34, 'fA') + text(cx, y + 21, v, 'c bd mo') + rect(cx - 36, y + 34, 36, 18, 'b') + rect(cx, y + 34, 36, 18, 'b') + text(cx - 18, y + 47, 'L', 'c sm mu') + text(cx + 18, y + 47, 'P', 'c sm mu');
    const nul = (cx, y) => text(cx, y, 'NULL', 'c sm mu mo');
    return svg(720, 270,
      node(200, 10, '8') + text(250, 22, '← Kořen (nemá předchůdce)', 'sm tA') +
      line(182, 62, 110, 100, 'ln', 'end') + line(218, 62, 290, 100, 'ln', 'end') +
      node(110, 100, '3') + node(290, 100, '10') +
      line(92, 152, 50, 190, 'ln', 'end') + line(128, 152, 170, 190, 'ln', 'end') + line(308, 152, 350, 190, 'ln', 'end') +
      node(50, 190, '1') + node(170, 190, '6') + node(350, 190, '14') +
      nul(272, 178) + path('M272,152 V166', 'ln', 'end') +
      text(50, 262, 'list', 'c sm tD') + text(170, 262, 'list', 'c sm tD') + text(350, 262, 'list', 'c sm tD') +
      text(430, 70, 'uzel = Info + ukazatel Levy (L)', 'sm') + text(430, 86, '+ ukazatel Pravy (P)', 'sm') +
      text(430, 108, 'hrany stromu jsou ukazatele', 'sm mu') + text(430, 130, 'chybějící syn = NULL', 'sm mu') +
      text(430, 160, 'list = uzel bez synů (oba NULL)', 'sm mu') + text(430, 190, 'z kořene vede do každého uzlu', 'sm mu') + text(430, 208, 'jediná cesta, žádné cykly', 'sm mu'));
  };

  // 42) ohodnocený orientovaný graf a jeho reprezentace ukazateli
  const graphDiagram = () => {
    const N = { U1: [50, 130], U2: [180, 45], U3: [180, 215], U4: [310, 130] }, r = 20;
    const E = [['U1', 'U2', 4], ['U1', 'U3', 2], ['U2', 'U4', 5], ['U3', 'U2', 1], ['U3', 'U4', 8]];
    let o = '';
    E.forEach(([a, b, w]) => {
      const [x1, y1] = N[a], [x2, y2] = N[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
      o += line(x1 + ux * r, y1 + uy * r, x2 - ux * (r + 3), y2 - uy * (r + 3), 'lA', 'end') + text((x1 + x2) / 2 + (a === 'U3' && b === 'U2' ? 10 : -4) , (y1 + y2) / 2 - (a === 'U3' && b === 'U2' ? 0 : 6), w, 'c sm bd tW');
    });
    Object.entries(N).forEach(([k, [x, y]]) => { o += `<circle cx="${x}" cy="${y}" r="${r}" class="fD"/>` + text(x, y + 4, k, 'c bd sm'); });
    o += text(180, 262, 'orientovaný ohodnocený graf', 'c sm mu') + text(500, 18, 'v paměti: seznam uzlů, každý má seznam hran', 'c sm bd');
    Object.keys(N).forEach((k, i) => {
      const y = 36 + i * 56, es = E.filter(e => e[0] === k);
      o += box(400, y, 54, 34, 'fD', k);
      let px = 454;
      if (i < 3) o += line(427, y + 34, 427, y + 56, 'ln', 'end');
      if (!es.length) o += line(px, y + 17, px + 24, y + 17, 'ln', 'end') + text(px + 28, y + 21, 'NULL', 'sm mu mo');
      es.forEach(([, b, w]) => { o += line(px, y + 17, px + 20, y + 17, 'ln', 'end') + box(px + 20, y, 70, 34, 'fW', '→ ' + b, 'váha ' + w); px += 90; });
      if (es.length) o += line(px, y + 17, px + 20, y + 17, 'ln', 'end') + text(px + 24, y + 21, 'NULL', 'sm mu mo');
    });
    return svg(720, 275, o);
  };

  // 45) soubory: sekvenční (páska se čtecí hlavou) a s přímým přístupem
  const fileDiagram = () => {
    const N = NET, tx = 150;
    let o = N.t(10, 18, 'Sekvenční soubor', 'nv-lab t-A') + N.t(10, 36, 'bloky se čtou postupně jako z pásky (ilustrace)', 'nv-sub');
    o += [40, 680].map(cx => N.c(cx, 82, 30, 'nv-body') + N.c(cx, 82, 9, 'nv-face')).join('') + N.r(40, 56, 640, 6, 'nv-face', 0) + N.r(40, 56, 640, 6, 'nv-ar s-M', 0).replace('class="nv-ar', 'style="stroke-width:1" class="nv-ar');
    const blk = [['PNS', 60, 'W'], ['ZS', 46, 'W'], ['blok 1', 92, 'A'], ['blok 2', 92, 'A'], ['blok 3', 92, 'A'], ['blok 4', 92, 'A'], ['KS', 56, 'W']];
    let bx = 86; blk.forEach(([t, w, c]) => { o += N.r(bx, 48, w - 4, 22, `f-${c} s-${c}`, 2) + N.t(bx + (w - 4) / 2, 64, t, 'nv-tg c'); bx += w; });
    o += N.r(tx + 266, 82, 40, 22, 'nv-body', 4) + N.arrow(tx + 286, 82, tx + 286, 74, 'D', { w: 2 }) + N.t(tx + 286, 122, 'čtecí hlava', 'nv-sub c t-D') + N.arrow(tx + 240, 116, tx + 160, 116, 'M', { w: 1.5 }) + N.t(tx + 150, 120, 'páska se posouvá', 'nv-sub e');
    o += N.t(10, 146, 'PNS – návěští souboru, ZS – značka souboru, KS – blok konce souboru', 'nv-sub') + N.t(10, 164, 'k bloku 4 se dostanu jen přes bloky 1–3 (postupné čtení)', 'nv-lg');
    o += N.t(10, 200, 'Soubor s přímým přístupem', 'nv-lab t-A') +
      N.r(10, 214, 90, 34, 'f-E s-E', 4) + N.t(55, 236, 'klíč k', 'nv-lab c') + N.arrow(100, 231, 146, 231, 'M') +
      N.r(150, 214, 120, 34, 'f-W s-W', 4) + N.t(210, 236, 'f(k) / index', 'nv-lab c') + N.arrow(270, 231, 316, 231, 'M') +
      N.r(320, 214, 110, 34, 'f-D s-D', 4) + N.t(375, 236, 'adresa bloku', 'nv-lab c') + N.arrow(430, 231, 486, 231, 'M') +
      N.hdd(490, 204, 84, 54) + N.r(588, 214, 100, 34, 'f-A s-A', 4) + N.t(638, 236, 'záznam', 'nv-lab c') + N.arrow(574, 231, 586, 231, 'A') +
      N.t(10, 280, 'adresovaný: adr = f(k)  ·  indexovaný: adresa se najde v tabulce indexů', 'nv-sub') + N.t(10, 298, 'operace: OPEN, READ, WRITE, REWRITE, DELETE, CLOSE', 'nv-sub mo');
    return N.svg(740, 308, o);
  };

  // 46) soubory × databáze: aplikace v oknech, soubory a sdílená databáze
  const dbmsDiagram = () => {
    const N = NET, app = (x, y, t) => N.win(x, y, 100, 44, t, N.r(x + 10, y + 31, 60, 4, 'nv-txl', 1));
    let o = N.t(170, 18, 'Tradiční pohled: soubory', 'nv-lab c t-A');
    [['aplikace 1', 'zákazník + adresa'], ['aplikace 2', 'zákazník + adresa'], ['aplikace 3', 'zákazník + faktura']].forEach(([a, f], i) => {
      const y = 36 + i * 68; o += app(10, y, a) + N.arrow(112, y + 24, 160, y + 24, 'M') + N.fileIco(180, y + 18, '') + N.t(202, y + 16, `soubor ${i + 1}`, 'nv-lab') + N.t(202, y + 32, f, 'nv-sub' + (i < 2 ? ' t-W' : '')); });
    o += N.t(170, 252, 'redundance · hrozí nekonzistence · pevné dotazy', 'nv-sub c t-W');
    o += N.t(560, 18, 'Databázový pohled', 'nv-lab c t-A') + [0, 1, 2].map(i => app(400, 36 + i * 68, `aplikace ${i + 1}`)).join('') +
      N.arrow(502, 60, 548, 112, 'M') + N.arrow(502, 128, 548, 128, 'M') + N.arrow(502, 196, 548, 144, 'M') +
      N.r(552, 104, 76, 48, 'nv-body', 4) + [0, 1].map(i => N.r(560, 112 + i * 20, 40, 10, 'nv-face', 1) + N.c(616, 117 + i * 20, 2.6, 'nv-led')).join('') + N.t(590, 172, 'SŘBD', 'nv-lab c') + N.arrow(630, 128, 654, 128, 'D', { both: 1, w: 1.6 }) + N.db(690, 100, 64, 60, 'D') + N.t(690, 182, 'databáze', 'nv-lab c') + N.t(690, 198, 'integrovaná', 'nv-sub c') +
      N.t(560, 252, 'jednou uložená data · práva · souběžný přístup', 'nv-sub c t-D');
    return N.svg(740, 264, o);
  };

  // 47) pevný disk: plotna, stopa, sektor, cylindr – kresba disku bez víka a řez plotnami
  const hddDiagram = () => {
    const N = NET, cx = 160, cy = 146, pol = (r, a) => [+(cx + r * Math.cos(a * Math.PI / 180)).toFixed(1), +(cy + r * Math.sin(a * Math.PI / 180)).toFixed(1)];
    const arc = (r1, r2, a1, a2) => { const [p, q] = pol(r2, a1), [u, v] = pol(r2, a2), [e, f] = pol(r1, a2), [g, h] = pol(r1, a1); return `M${p},${q} A${r2},${r2} 0 0 1 ${u},${v} L${e},${f} A${r1},${r1} 0 0 0 ${g},${h} Z`; };
    const [hx, hy] = pol(80, 8), [sx, sy] = pol(80, -55), [tx, ty] = pol(80, 40);
    let o = N.t(160, 16, 'disk bez víka (shora)', 'nv-lab c') + N.r(28, 28, 264, 238, 'nv-body', 12) + [[40, 40], [280, 40], [40, 254], [280, 254]].map(([x, y]) => N.c(x, y, 4, 'nv-face')).join('');
    o += N.c(cx, cy, 108, 'nv-plat');
    [46, 63, 97].forEach(r => { o += `<circle cx="${cx}" cy="${cy}" r="${r}" class="nv-ar" style="stroke:var(--dvs);stroke-width:1"/>`; });
    o += `<circle cx="${cx}" cy="${cy}" r="80" class="nv-ar s-D" style="stroke-width:3"/>` + `<path d="${arc(71, 89, -70, -40)}" class="f-A s-A" style="stroke-width:2"/>`;
    o += N.c(cx, cy, 20, 'nv-face') + N.c(cx, cy, 7, 'nv-body');
    o += `<path d="M262,236 L${hx + 4},${hy + 6}" class="nv-arm" style="stroke-width:7"/>` + N.c(262, 236, 15, 'nv-body') + N.c(262, 236, 5, 'nv-face') + N.r(hx - 6, hy - 4, 14, 9, 'm-W', 2);
    o += N.flow(`M318,62 L${sx + 6},${sy - 2}`, 'A', { w: 1.5 }) + N.t(322, 60, 'sektor (512 B)', 'nv-lab t-A') +
      N.flow(`M318,132 L${hx + 12},${hy}`, 'W', { w: 1.5 }) + N.t(322, 130, 'čtecí hlava', 'nv-lab t-W') + N.t(322, 146, 'na rameni', 'nv-sub') +
      N.flow(`M318,206 L${tx + 4},${ty + 2}`, 'D', { w: 1.5 }) + N.t(322, 204, 'stopa', 'nv-lab t-D') + N.t(322, 220, 'soustředný prstenec', 'nv-sub');
    // řez: 2 plotny = 4 strany, hlavy nad i pod každou plotnou
    const x0 = 486;
    o += N.t(600, 16, 'řez: 2 plotny = 4 strany', 'nv-lab c') + N.r(x0, 34, 12, 200, 'nv-body', 2) + N.t(x0 + 6, 252, 'vřeteno', 'nv-sub c');
    [86, 166].forEach((y, i) => { o += N.r(x0 + 12, y, 156, 10, 'nv-plat', 2) + N.t(x0 + 60, y - 8, `plotna ${i + 1}`, 'nv-sub c'); });
    o += N.r(x0 + 116, 64, 30, 134, 'nv-ar s-D nv-ds', 4).replace('class="nv-ar', 'style="stroke-width:2" class="nv-ar') + N.t(x0 + 131, 216, 'cylindr', 'nv-lab c t-D');
    o += N.r(x0 + 196, 56, 14, 150, 'nv-body', 3);
    [74, 104, 154, 184].forEach(y => { o += `<path d="M${x0 + 196},${y + 3} H${x0 + 140}" class="nv-arm"/>` + N.r(x0 + 122, y, 20, 7, 'm-W', 2); });
    o += N.t(x0 + 203, 228, 'rameno', 'nv-sub c') + N.t(x0 + 203, 243, 's hlavami', 'nv-sub c');
    return N.svg(740, 270, o);
  };

  // 48) čtení optického disku: pevnina / jamka → bity
  const opticalDiagram = () => {
    const N = NET, st = 'LLPPPLLLPL', w = 54, x0 = 190, bits = [...st].map((c, i) => (c !== (i ? st[i - 1] : 'L') ? '1' : '0')).join('');
    // disk s výřezem
    let o = N.c(86, 118, 70, 'nv-plat') + N.c(86, 118, 16, 'nv-face') + N.c(86, 118, 7, 'nv-body') +
      `<path d="M86,118 m-58,0 a58,58 0 1 1 116,0 a54,54 0 1 1 -108,0 a50,50 0 1 1 100,0 a46,46 0 1 1 -92,0" class="nv-ar" style="stroke:var(--dvs);stroke-width:1"/>` +
      `<circle cx="140" cy="96" r="9" class="nv-ar s-A" style="stroke-width:2"/>` + N.flow('M149,92 L186,84', 'A', { w: 1.5, dash: 1, end: false }) + N.flow('M149,104 L186,170', 'A', { w: 1.5, dash: 1, end: false }) +
      N.t(86, 210, 'jediná spirálová stopa', 'nv-sub c') + N.t(86, 226, 'dlouhá 5,77 km', 'nv-sub c');
    let d = `M${x0},100`;
    [...st].forEach((c, i) => { const y = c === 'L' ? 100 : 128; d += `L${x0 + i * w},${y}L${x0 + (i + 1) * w},${y}`; });
    d += `L${x0 + st.length * w},160 L${x0},160 Z`;
    o += `<path d="${d}" class="nv-plat"/>` + N.r(x0, 160, st.length * w, 10, 'nv-face', 0);
    st.replace(/(L+|P+)/g, (m, _, i) => { o += N.t(x0 + (i + m.length / 2) * w, m[0] === 'L' ? 92 : 120, m[0] === 'L' ? 'pevnina' : 'jamka', 'nv-sub c ' + (m[0] === 'L' ? 't-A' : 't-W')); return m; });
    // optická hlava: laser + senzor nad 2. přechodem
    const hx = x0 + 2 * w;
    o += N.r(hx - 42, 18, 84, 30, 'nv-body', 5) + N.t(hx, 37, 'laser + senzor', 'nv-tiny c') + `<ellipse cx="${hx}" cy="52" rx="16" ry="4" class="nv-face"/>` +
      N.arrow(hx - 8, 56, hx - 8, 92, 'A', { w: 2 }) + N.arrow(hx + 8, 92, hx + 8, 58, 'D', { w: 2 }) + N.t(hx + 16, 76, 'odraz', 'nv-sub t-D');
    o += DG.cells(x0, 184, bits, [...bits].map(b => (b === '1' ? 'fA' : 'b')), w, 32) + N.t(x0 - 10, 205, 'bity', 'nv-lab e') +
      N.t(x0, 244, 'změna odraženého světla (pevnina ↔ jamka) = 1 · beze změny = 0', 'nv-lg');
    return N.svg(740, 256, o);
  };

  // 49) LCD: vrstvy panelu v rozloženém pohledu, světlo jde zleva doprava
  const lcdDiagram = () => {
    const N = NET, y = 42, H = 120, D = 34, lay = (x, cls) => `<path d="M${x},${y + D} L${x + D},${y} L${x + D},${y + H} L${x},${y + H + D} Z" class="${cls}" style="stroke-width:1.4"/>`;
    const L = [['podsvícení', 'diody LED'], ['polarizační filtr 1', 'řídí směr světla'], ['tekuté krystaly', 'natáčejí světlo'], ['polarizační filtr 2', 'řídí množství světla'], ['bod obrazovky', '3 buňky R, G, B']];
    const X = i => 40 + i * 140;
    let o = N.t(370, 18, 'světlo prochází vrstvami zleva doprava', 'nv-sub c');
    // paprsky
    [78, 102, 126].forEach(py => { o += N.arrow(X(0) + D + 4, py, X(4) - 6, py + 8, 'W', { w: 1.6, dash: 1 }); });
    o += lay(X(0), 'f-W s-W') + [0, 1, 2].map(k => N.c(X(0) + 17, y + 46 + k * 30, 5, 'm-W')).join('');
    o += lay(X(1), 'nv-fld') + [0, 1, 2, 3, 4, 5].map(k => `<path d="M${X(1) + 6 + k * 5},${y + D - 4 - k * 5 + 8} v${H - 6}" class="nv-ar s-M" style="stroke-width:1"/>`).join('');
    o += lay(X(2), 'f-D s-D') + [0, 1, 2, 3].map(k => `<ellipse cx="${X(2) + 17}" cy="${y + 40 + k * 26}" rx="11" ry="4" transform="rotate(${-60 + k * 40} ${X(2) + 17} ${y + 40 + k * 26})" class="m-D"/>`).join('');
    o += lay(X(3), 'nv-fld') + [0, 1, 2, 3, 4, 5].map(k => `<path d="M${X(3) + 4},${y + D + 14 + k * 18} l${D - 8},-${D - 8}" class="nv-ar s-M" style="stroke-width:1"/>`).join('');
    o += lay(X(4), 'nv-body') + ['A', 'O', 'D'].map((c, k) => `<path d="M${X(4) + 4 + k * 10},${y + D - 4 - k * 10 + 12} l9,-9 v${H - 26} l-9,9 Z" class="m-${c}"/>`).join('');
    L.forEach(([h, s], i) => { o += N.t(X(i) + D / 2, y + H + D + 26, h, 'nv-lab c') + N.t(X(i) + D / 2, y + H + D + 42, s, 'nv-sub c'); });
    o += N.t(370, 272, 'čím víc světla druhý filtr propustí, tím je bod světlejší', 'nv-lg c') + N.t(370, 292, 'barvu dává kombinace tří buněk (stejně jako u CRT: RGB)', 'nv-sub c');
    return N.svg(740, 304, o);
  };

  // 50) laserová tiskárna v řezu: laser → zrcadlo → válec, toner, přenos na papír, fixace
  const laserDiagram = () => {
    const N = NET, dx = 330, dy = 160, r = 58;
    let o = N.r(20, 28, 470, 250, 'nv-fld', 16) + N.t(34, 48, 'tiskárna v řezu', 'nv-sub');
    o += N.r(46, 62, 120, 50, 'nv-body', 6) + N.t(106, 84, 'laser', 'nv-lab c') + N.t(106, 100, 'modulovaný paprsek', 'nv-tiny c');
    o += `<path d="M196,72 l13,7.5 v15 l-13,7.5 l-13,-7.5 v-15 Z" class="nv-plat"/>` + N.t(196, 124, 'zrcadlo', 'nv-sub c');
    o += N.arrow(166, 87, 182, 87, 'W', { w: 2.5 }) + N.arrow(208, 92, dx - 30, dy - 50, 'W', { w: 2.5 }) + N.num(266, 108, 1, 'W');
    o += `<circle cx="${dx}" cy="${dy}" r="${r}" class="f-D s-D" style="stroke-width:2"/>` + N.t(dx, dy - 2, 'válec', 'nv-lab c') + N.t(dx, dy + 15, 'nabitý povrch', 'nv-sub c');
    o += N.r(130, 132, 116, 66, 'nv-body', 8) + N.t(188, 156, 'toner', 'nv-lab c') + N.t(188, 172, 'ulpí na vybitém', 'nv-tiny c') +
      [0, 1, 2, 3, 4, 5, 6, 7].map(k => N.c(146 + k * 12, 186 + (k % 2) * 4, 2.5, 'm-M')).join('') + N.c(262, 170, 15, 'nv-body') + N.num(262, 140, 2, 'A');
    o += N.r(36, 224, 560, 6, 'nv-file', 1) + N.t(44, 218, 'papír', 'nv-sub') + N.arrow(520, 244, 590, 244, 'M', { w: 1.5 });
    o += N.c(dx, 243, 12, 'nv-body') + N.num(dx + 32, 252, 3, 'D');
    o += N.c(440, 212, 13, 'f-W s-W') + N.c(440, 243, 13, 'f-W s-W') + N.num(468, 200, 4, 'W');
    o += [['W', 'paprsek vybíjí náboj na válci'], ['A', 'toner ulpí na vybitých místech'], ['D', 'toner se přenese na papír'], ['W', 'fixace: vyhřívací válečky']].map(([c, t], i) => N.num(529, 70 + i * 26, i + 1, c) + N.t(548, 74.5 + i * 26, t, 'nv-lg')).join('') +
      N.t(518, 186, 'Elektrostatický princip:', 'nv-lab') + N.t(518, 204, 'toner drží jen tam,', 'nv-sub') + N.t(518, 220, 'kde laser náboj vybil.', 'nv-sub');
    return N.svg(740, 292, o);
  };

  // 51) hub × switch: rámec od A pro B
  const switchDiagram = () => {
    const N = NET, cab = (d, c) => `<path d="${d}" class="nv-trace s-${c}" style="stroke-width:${c === 'M' ? 2 : 3}"/>`;
    const panel = (ox, name, sw) => {
      const hub = { x: ox + 170, y: 132 }, pcs = [[ox + 46, 56, 'A'], [ox + 46, 186, 'B'], [ox + 294, 56, 'C'], [ox + 294, 186, 'D']];
      let o = N.t(ox + 170, 20, name, 'nv-lab c t-A');
      pcs.forEach(([x, y, t]) => { const hit = t === 'A' || t === 'B' || !sw; o += cab(`M${x},${y + 30} L${hub.x},${hub.y}`, hit ? (t === 'A' ? 'A' : sw ? 'D' : 'W') : 'M'); });
      o += N.router(hub.x - 64, hub.y - 26, { name: sw ? 'switch' : 'hub', ports: 4, nameW: 46, h: 50, w: 128, on: sw ? [0, 1] : [0, 1, 2, 3] }).svg;
      pcs.forEach(([x, y, t]) => { o += N.pc(x - 22, y, { w: 44, h: 30 }).svg + N.t(x, y + 20, t, 'nv-lab c t-' + (t === 'A' ? 'A' : t === 'B' ? 'D' : 'M')); });
      o += N.pkt(ox + 106, 90, 'A', '') + N.pkt(ox + 108, 170, sw ? 'D' : 'W') + (sw ? '' : N.pkt(ox + 232, 90, 'W') + N.pkt(ox + 232, 170, 'W'));
      o += N.t(ox + 170, 252, sw ? 'jen na port s příjemcem B (tabulka MAC adres)' : 'na všechny ostatní porty (B, C, D)', 'nv-sub c ' + (sw ? 't-D' : 't-W'));
      return o;
    };
    return N.svg(740, 266, panel(0, 'Hub (opakovač)', false) + N.flow('M370,40 V236', 'M', { dash: 1, end: false, w: 1 }) + panel(380, 'Switch (přepínač)', true));
  };

  // 52) Wi-Fi: ad-hoc, infrastructure, WDS – notebooky, přístupové body a vlny
  const wifiDiagram = () => {
    const N = NET, lap = (x, y) => N.laptop(x - 26, y, { w: 52, h: 32 }).svg;
    const ap = (cx, cy) => `<path d="M${cx - 18},${cy - 8} l-6,-26 M${cx + 18},${cy - 8} l6,-26" class="nv-ant" style="stroke-width:3.5"/>` + N.r(cx - 30, cy - 10, 60, 22, 'nv-body', 6) + [0, 1, 2].map(i => N.c(cx - 14 + i * 9, cy + 1, 2.4, 'nv-led')).join('') + N.t(cx + 14, cy + 5, 'AP', 'nv-tiny');
    const link = (x1, y1, x2, y2, c, dash) => N.arrow(x1, y1, x2, y2, c, { w: 2, both: 1, dash });
    let o = N.t(110, 18, 'Ad-hoc', 'nv-lab c t-A') + N.t(110, 34, 'přímé spojení', 'nv-sub c') +
      lap(110, 52) + lap(46, 160) + lap(174, 160) + link(92, 104, 62, 150, 'A') + link(128, 104, 158, 150, 'A') + link(80, 180, 140, 180, 'A') +
      N.t(110, 240, 'komunikují přímo, SSID', 'nv-sub c') + N.t(110, 256, 'dosah několik metrů', 'nv-sub c');
    o += N.t(370, 18, 'Infrastructure', 'nv-lab c t-A') + N.t(370, 34, 'do hvězdy přes AP', 'nv-sub c') + ap(370, 130) + N.waves(370, 116, -90, 2, 'W', 34, 9) +
      lap(282, 50) + lap(458, 50) + lap(370, 172) + link(312, 102, 338, 122, 'W', 1) + link(428, 102, 402, 122, 'W', 1) + link(370, 144, 370, 166, 'W', 1) +
      N.t(370, 240, 'AP vysílá SSID,', 'nv-sub c') + N.t(370, 256, 'klienti si AP vyberou', 'nv-sub c');
    o += N.t(630, 18, 'WDS link', 'nv-lab c t-A') + N.t(630, 34, 'spojení dvou sítí', 'nv-sub c') + ap(572, 130) + ap(688, 130) + link(604, 124, 656, 124, 'A') + N.t(630, 114, 'WDS', 'nv-tg c t-A') +
      lap(572, 44) + lap(688, 44) + lap(572, 172) + lap(688, 172) + [572, 688].map(x => link(x, 94, x, 116, 'M', 1) + link(x, 144, x, 166, 'M', 1)).join('') +
      N.t(630, 240, 'dva AP propojí dvě', 'nv-sub c') + N.t(630, 256, 'sítě (drátové či bezdrátové)', 'nv-sub c');
    return N.svg(740, 268, o);
  };

  // ===== diagramy nahrazující tabulky =====
  // pomocník: obdélník s několika řádky textu (první tučně)
  const lines = (x, y, w, h, cls, ls) => rect(x, y, w, h, cls) + ls.map((t, i) => text(x + w / 2, y + 17 + i * 15, t, i ? 'c sm' : 'c sm bd')).join('');

  // 46) speciální hodnoty IEEE 754 na ose hodnot
  const ieeeSpecial = () => {
    const S = [['−∞', '(s = 1)', 'e′: samé 1', 'm = 0', 'fW'], ['záporná', 'normalizovaná', 'e′: 1 … 254', 'm: libovolná', 'fD'], ['záporná', 'denormalizovaná', 'e′: samé 0', 'm ≠ 0', 'fA'], ['±0', '(s = 0 / 1)', 'e′: samé 0', 'm = 0', 'b'],
      ['kladná', 'denormalizovaná', 'e′: samé 0', 'm ≠ 0', 'fA'], ['kladná', 'normalizovaná', 'e′: 1 … 254', 'm: libovolná', 'fD'], ['+∞', '(s = 0)', 'e′: samé 1', 'm = 0', 'fW']];
    return svg(740, 250, S.map((s, i) => lines(6 + i * 104, 30, 100, 80, s[4], s.slice(0, 4))).join('') + line(10, 128, 730, 128, 'ln', 'both') + text(370, 148, 'osa hodnot zleva doprava (v řádném měřítku by byly denormalizovaná čísla o řády užší)', 'c sm mu') +
      lines(250, 168, 240, 64, 'fE', ['NaN (nedefinováno)', 'znaménko: libovolné', 'e′: samé 1 · m ≠ 0']) + text(370, 18, 'rozložení hodnot podle exponentu e′ a mantisy m', 'c sm mu'), 740);
  };

  // 47) d_min a schopnost kódu
  const dminDiagram = () => {
    const row = (y, n, hole, label, cls, why) => {
      const x0 = 190, st = 62, xs = [...Array(n + 1)].map((_, i) => x0 + i * st);
      return `<text x="10" y="${y + 23}" class="bd">d<tspan dy="4" font-size="10">min</tspan><tspan dy="-4"> = ${n}</tspan></text>` + line(xs[0], y + 18, xs[n], y + 18, 'ln') + xs.map((x, i) => (i === 0 || i === n ? `<circle cx="${x}" cy="${y + 18}" r="14" class="fD"/>` + text(x, y + 23, i ? 'B' : 'A', 'c bd') : `<circle cx="${x}" cy="${y + 18}" r="12" class="pd"/>`)).join('') +
        text(x0 + n * st + 40, y + 14, label, 'sm bd ' + cls) + text(x0 + n * st + 40, y + 31, why, 'sm mu');
    };
    return svg(740, 230, text(190, 16, 'plná kolečka = kódová slova, čárkovaná = slova, která nejsou v kódu', 'sm mu') + row(32, 1, 0, 'žádné zabezpečení', 'tW', 'chyba v 1 bitu dá jiné platné slovo, nepozná se') + row(94, 2, 1, 'zabezpečující kód: detekuje d<tspan dy="3" font-size="9">min</tspan><tspan dy="-3"> − 1 chyb</tspan>', 'tD', '1 chyba vede na neplatné slovo → chyba se pozná') +
      row(156, 3, 2, 'samoopravný kód: opraví (d<tspan dy="3" font-size="9">min</tspan><tspan dy="-3"> − 1) div 2 chyb</tspan>', 'tA', '1 chyba leží blíž k původnímu slovu → opraví se'), 740);
  };

  // 48) registry procesoru
  const cpuRegisters = () => svg(740, 215,
    box(10, 40, 100, 130, 'b', 'paměť') + rect(160, 10, 570, 195, 'pd') + text(172, 28, 'procesor', 'sm mu') +
    lines(190, 40, 150, 56, 'fA', ['IP', 'čítač instrukcí']) + lines(190, 120, 150, 56, 'fW', ['RI', 'registr instrukcí']) + lines(400, 40, 130, 56, 'fD', ['S', 'střadač']) + lines(400, 120, 130, 56, 'b', ['IND', 'indexregistr']) +
    lines(580, 45, 135, 56, 'b', ['ALU', 'provede operaci']) + lines(580, 140, 135, 56, 'fE', ['Flag Register', 'stavové slovo']) +
    line(190, 62, 112, 62, 'lA', 'end') + text(155, 54, 'adresa', 'e sm tA') + line(112, 150, 190, 150, 'lA', 'end') + text(155, 168, 'instrukce', 'e sm tA') +
    line(580, 70, 532, 66, 'lD', 'end') + text(556, 56, 'výsledek', 'c sm') + line(648, 101, 648, 138, 'ln', 'end') + text(656, 124, 'příznaky', 'sm'), 740);

  // 49) formát strojové instrukce
  const instrFormat = () => svg(740, 190,
    [['operační kód', 'fA', 20, 130], ['adresa vstupního operandu(ů)', 'fD', 150, 190], ['adresa výstupního operandu(ů)', 'fW', 340, 190], ['adresa následující instrukce', 'pd', 530, 190]].map(([t, c, x, w]) => rect(x, 40, w, 50, c) + text(x + w / 2, 70, t, 'c sm bd')).join('') +
    path('M20,30 H720', 'ln') + text(370, 22, 'strojová instrukce (pole instrukce)', 'c sm mu') +
    [['co se bude vykonávat', 85], ['s kým instrukce pracuje', 245], ['kam se uloží výsledek', 435], ['kterou instrukci provést dál', 625]].map(([t, x]) => text(x, 112, t, 'c sm')).join('') +
    text(625, 132, '(čárkovaně: nepovinné)', 'c sm mu') + text(370, 168, 'není-li adresa následující instrukce uvedena, provede se bezprostředně následující', 'c sm mu'), 740);

  // 50) druhy zdrojů – kdy je lze přidělit jinému procesu
  const zdrojeLanes = () => {
    const bar = (x, w, y, c, t) => rect(x, y, w, 24, c) + text(x + w / 2, y + 16, t, 'c sm bd');
    return svg(740, 230,
      text(10, 36, 'násobně použitelný', 'bd') + text(10, 52, '(sdílitelný, reentrantní)', 'sm mu') + bar(250, 180, 20, 'fA', 'proces 1') + bar(320, 180, 48, 'fD', 'proces 2 – už teď') + text(520, 40, 'disk, myš, data pro čtení', 'sm mu') +
      text(10, 118, 'opakovaně použitelný', 'bd') + text(10, 134, '(reusabilní, kritická oblast)', 'sm mu') + bar(250, 140, 104, 'fA', 'proces 1') + bar(390, 140, 104, 'fD', 'proces 2 – až poté') + text(540, 118, 'tiskárna, pracovní oblast', 'sm mu') +
      text(10, 196, 'na jedno použití', 'bd') + text(10, 212, '(nereusabilní)', 'sm mu') + bar(250, 140, 184, 'fA', 'proces 1') + rect(390, 184, 140, 24, 'pd') + text(460, 200, 'nelze přidělit znovu', 'c sm tW bd') + text(540, 204, 'papír do tiskárny', 'sm mu') +
      line(250, 8, 250, 220, 'ds') + text(250, 224, 'čas →', 'sm mu'), 740);
  };

  // 51) přístupy k uváznutí na ose času
  const deadlockApproach = () => svg(740, 215,
    line(20, 110, 720, 110, 'ln', 'end') + text(700, 128, 'čas', 'sm mu') + `<circle cx="450" cy="110" r="10" class="fA"/>` + text(450, 92, 'uváznutí', 'c bd tA') +
    box(30, 20, 190, 50, 'fD', 'prevence', 'dopředu: číslování zdrojů') + box(240, 20, 170, 50, 'fW', 'vyhýbání se', 'při přidělení: bankéř') + line(125, 70, 125, 108, 'lD', 'end') + line(325, 70, 325, 108, 'lW', 'end') +
    box(480, 20, 200, 50, 'fE', 'detekce a obnova', 'po uváznutí, obnova stavu') + line(580, 70, 580, 108, 'ln', 'end') +
    box(30, 150, 650, 44, 'b', 'ignorovat hrozbu', '„pštrosí algoritmus“: nedělat nic, používá mnoho OS včetně UNIXů'), 740);

  // 52) uzly algoritmu (vývojový diagram)
  const flowNodes = () => {
    const col = i => 70 + i * 145, a = (x1, y1, x2, y2) => line(x1, y1, x2, y2, 'lA', 'end');
    const lab = (i, t, l) => text(col(i), 175, t, 'c sm bd') + l.map((s, k) => text(col(i), 192 + k * 14, s, 'c sm mu')).join('');
    return svg(740, 245,
      rect(col(0) - 40, 50, 80, 30, 'fA').replace('<rect', '<rect style="rx:15px"') + text(col(0), 70, 'start', 'c sm') + a(col(0), 80, col(0), 112) + lab(0, 'Počátek', ['vstupy 0 · výstupy 1', '1× v grafu']) +
      a(col(1), 8, col(1), 50) + rect(col(1) - 40, 50, 80, 30, 'fA').replace('<rect', '<rect style="rx:15px"') + text(col(1), 70, 'konec', 'c sm') + lab(1, 'Konec', ['vstupy 1 · výstupy 0', '1× v grafu']) +
      a(col(2), 8, col(2), 50) + rect(col(2) - 40, 50, 80, 30, 'fD') + text(col(2), 70, 'krok', 'c sm') + a(col(2), 80, col(2), 112) + lab(2, 'Výkonný', ['vstupy 1 · výstupy 1', 'n× v grafu']) +
      a(col(3), 8, col(3), 40) + path(`M${col(3)},40 l40,25 l-40,25 l-40,-25 z`, 'fW') + text(col(3), 69, 'podmínka', 'c sm') + a(col(3) - 28, 78, col(3) - 50, 112) + a(col(3) + 28, 78, col(3) + 50, 112) + text(col(3) - 60, 104, 'ne', 'e sm mu') + text(col(3) + 60, 104, 'ano', 'sm mu') + lab(3, 'Rozhodovací', ['vstupy 1 · výstupy 2', 'm× v grafu']) +
      a(col(4) - 20, 8, col(4) - 8, 50) + a(col(4) + 20, 8, col(4) + 8, 50) + `<circle cx="${col(4)}" cy="65" r="15" class="fE"/>` + a(col(4), 80, col(4), 112) + lab(4, 'Slučovací', ['vstupy 2 · výstupy 1', 'm× v grafu']), 740);
  };

  // 53) grafický adaptér – součásti na kartě, ovladač v počítači, kabel k monitoru
  const gpuBlocks = () => {
    const N = NET;
    let o = N.r(24, 60, 420, 158, 'nv-pcb', 6) + N.t(36, 80, 'grafická karta', 'nv-sub');
    for (let i = 0; i < 26; i++) o += N.r(70 + i * 9, 218, 6, 14, 'm-W', 1);
    o += [['M222,218 V180', 'W'], ['M116,124 H170', 'D'], ['M274,118 H300 M274,140 H300 M274,162 H300', 'E'], ['M240,180 V173 H370', 'D'], ['M420,173 H447', 'D']].map(([d, c]) => `<path d="${d}" class="nv-trace s-${c}" style="stroke-width:3"/>`).join('');
    o += N.chip(170, 100, 104, 80, 'GPU', { c: 'A' }) + [0, 1, 2].map(i => N.chip(300, 92 + i * 34, 52, 24, '') ).join('') + N.chip(60, 108, 56, 32, 'BIOS', { c: 'D' }) + N.chip(370, 156, 50, 34, 'D/A', { c: 'D' });
    o += N.r(444, 40, 18, 198, 'nv-body', 2) + `<path d="M447,154 h12 l-2,26 h-8 Z" class="nv-port"/>`;
    o += N.num(180, 92, 1, 'A') + N.num(64, 100, 2, 'D') + N.num(360, 84, 3, 'E') + N.num(362, 150, 4, 'D') + N.num(160, 226, 5, 'W');
    o += N.cable('M462,168 C520,168 520,150 560,150', 'M') + N.pc(560, 92, { w: 140, h: 92 }).svg + N.t(630, 214, 'monitor', 'nv-lab c');
    o += N.win(500, 6, 200, 54, 'ovladač (software)', N.t(512, 48, 'software ↔ adaptér', 'nv-sub')) + N.flow('M500,36 C470,36 420,40 380,58', 'M', { dash: 1, both: 1 });
    const L = [['A', 'grafický procesor', 'čipová sada: funkce a výkon'], ['D', 'Video BIOS', 'rozhraní HW ↔ software'], ['E', 'paměť adaptéru', 'určuje rozlišení a barvy'], ['D', 'konvertor D/A', 'digitální → analogový'], ['W', 'konektor pro sběrnici', 'PCI · AGP · PCI Express']];
    L.forEach(([c, h, s], i) => { const x = i < 3 ? 24 : 400, y = 262 + (i % 3) * 24; o += N.num(x + 11, y, i + 1, c) + `<text x="${x + 30}" y="${y + 4.5}" class="nv-lg"><tspan class="bd">${h}</tspan> – ${s}</text>`; });
    return N.svg(740, 330, o);
  };

  // 54) princip tiskáren (jehličková, inkoustová, termografická) – tisková hlava nad papírem
  const printerTypes = () => {
    const N = NET, paper = x => N.r(x, 120, 180, 8, 'nv-file', 1) + N.c(x + 90, 146, 16, 'nv-body') + N.t(x + 90, 150, 'válec', 'nv-tiny c');
    let o = N.t(110, 18, 'jehličková', 'nv-lab c') + N.r(62, 30, 96, 38, 'nv-body', 5) + N.t(110, 53, 'hlava', 'nv-tiny c') +
      [80, 96, 112, 128, 144].map((x, i) => `<path d="M${x - 4},68 V${i === 2 ? 108 : 90}" class="nv-arm" style="stroke-width:2.5"/>`).join('') +
      N.r(30, 96, 160, 8, 'f-W s-W', 1) + N.t(198, 104, 'páska', 'nv-sub') + paper(20) + N.t(110, 186, 'jehličky tisknou úderem', 'nv-sub c') + N.t(110, 201, 'přes barvicí pásku', 'nv-sub c');
    o += N.t(370, 18, 'tryskové (inkoustové)', 'nv-lab c') + N.r(318, 30, 104, 38, 'nv-body', 5) + N.t(370, 53, 'trysky', 'nv-tiny c') + N.r(330, 68, 80, 5, 'nv-face', 1) +
      [345, 370, 395].map((x, i) => N.c(x, 84 + i * 4, 3.5, 'm-D') + N.c(x + (i - 1) * 3, 100 + i * 4, 3, 'm-D')).join('') + paper(280) + N.t(370, 186, 'kapičky inkoustu z trysek', 'nv-sub c') + N.t(370, 201, 'vychylované elektrostatickým polem', 'nv-sub c');
    o += N.t(630, 18, 'termografická', 'nv-lab c') + N.r(578, 30, 104, 38, 'nv-body', 5) + N.t(630, 53, 'tisková hlava', 'nv-tiny c') +
      [596, 614, 632, 650].map((x, i) => N.r(x, 68, 12, 6, i === 1 ? 'm-A' : 'nv-face', 1)).join('') + N.t(694, 78, 'zahřátá', 'nv-sub') + N.t(694, 92, 'tělíska', 'nv-sub') +
      N.r(550, 96, 160, 8, 'f-E s-E', 1) + N.t(630, 116, 'vosková páska', 'nv-sub c') + paper(540) + N.t(630, 186, 'vosk se rozpustí', 'nv-sub c') + N.t(630, 201, 'a přenese na papír', 'nv-sub c');
    return N.svg(740, 212, o);
  };

  // 17) stavy procesu
  const procStatesDiagram = () => svg(720, 290,
    rect(160, 40, 400, 230, 'pd') + text(172, 60, 'spuštěné uživatelské procesy', 'sm mu') +
    box(10, 120, 100, 44, 'b', 'nový') +
    box(190, 90, 130, 44, 'fW', 'připraven', 'čeká na procesor') + box(400, 90, 130, 44, 'fA', 'probíhající', 'má procesor') +
    box(600, 90, 110, 44, 'b', 'ukončen') +
    box(190, 200, 130, 50, 'fD', 'čekající', 'na zdroj / událost') + box(400, 200, 130, 50, 'fE', 'zablokován', 'pozastaven (zmrazen)') +
    line(110, 142, 190, 120, 'ln', 'end') + line(320, 104, 400, 104, 'lA', 'end') + line(400, 122, 320, 122, 'lA', 'end') +
    line(530, 112, 600, 112, 'ln', 'end') +
    line(430, 134, 320, 214, 'lD', 'end') + line(250, 200, 250, 134, 'lD', 'end') +
    line(500, 134, 500, 200, 'lW', 'end') + line(400, 236, 300, 134, 'lW', 'end') +
    text(360, 80, 'přidělení procesoru', 'c sm mu') + text(360, 138, 'odebrání', 'c sm mu') + text(256, 172, 'zdroj uvolněn', 'sm mu'));

  // ---------- T15 Dynamické datové struktury ----------
  // 40) rekurze: R_Faktorial(4)
  const recursionDiagram = () => {
    const fact = n => (n <= 1 ? 1 : n * fact(n - 1)), by = i => 12 + i * 66;
    let o = '';
    for (let i = 0; i <= 4; i++) {
      const n = 4 - i;
      o += box(250, by(i), 220, 38, i === 4 ? 'fW' : 'fA', `R_Faktorial(${n})`, i === 4 ? 'N = 0 → konec rekurze, vrací 1' : `čeká na R_Faktorial(${n - 1})`);
      if (i < 4) o += line(300, by(i) + 38, 300, by(i + 1), 'lA', 'end') + text(292, by(i) + 38 + 18, `volá ${n} · R(${n - 1})`, 'e sm') +
        line(420, by(i + 1), 420, by(i) + 38, 'lD', 'end') + text(428, by(i) + 38 + 18, `vrací ${fact(n)}`, 'sm tD bd');
    }
    return svg(720, 330, o + text(10, 40, 'volání ↓', 'sm tA bd') + text(10, 58, 'zásobník volání roste', 'sm mu') + text(500, 250, 'návrat ↑', 'sm tD bd') + text(500, 268, 'hodnoty se násobí při návratu', 'sm mu') +
      text(10, 306, '4! = 4 · 3 · 2 · 1 = 24', 'sm mo bd'));
  };

  // ---------- T16 Speciální datové struktury ----------
  // 43) cyklická fronta (max = 5)
  const circQueueDiagram = () => {
    const max = 5, df = (kf, zf) => (kf - zf + max + 1) % max, X = 170;
    const states = [
      ['po vložení A, B, C', { 1: 'A', 2: 'B', 3: 'C' }, 1, 3],
      ['po vyjmutí A', { 2: 'B', 3: 'C' }, 2, 3],
      ['po vložení D, E', { 2: 'B', 3: 'C', 4: 'D', 0: 'E' }, 2, 0]
    ];
    let o = '';
    for (let i = 0; i < max; i++) o += text(X + i * 56 + 28, 16, i, 'c sm mu mo');
    states.forEach(([name, items, zf, kf], r) => {
      const y = 26 + r * 96;
      o += text(10, y + 24, name, 'sm bd');
      for (let i = 0; i < max; i++) o += items[i] ? box(X + i * 56, y, 56, 38, 'fE', items[i]) : rect(X + i * 56, y, 56, 38, 'pd');
      o += line(X + zf * 56 + 28, y + 62, X + zf * 56 + 28, y + 42, 'lD', 'end') + text(X + zf * 56 + 28, y + 76, 'ZF = ' + zf, 'c sm tD') +
        line(X + kf * 56 + 28, y + 62, X + kf * 56 + 28, y + 42, 'lW', 'end') + text(X + kf * 56 + 28, y + 76, 'KF = ' + kf, 'c sm tW') +
        text(490, y + 24, `DF = (${kf} − ${zf} + ${max} + 1) % ${max} = ${df(kf, zf)}`, 'sm mo');
    });
    return svg(720, 330, o + text(10, 322, 'indexy 0…4 · ZF = začátek, KF = konec · KF = (KF + 1) % max zalamuje konec na začátek pole', 'sm mu'));
  };

  // 44) hash tabulka s kolizí
  const hashDiagram = () => {
    const m = 7, h = k => [...k].reduce((a, c) => a + c.charCodeAt(0) - 64, 0) % m;
    const keys = ['NOVAK', 'SVOBODA', 'KRAL', 'HORAK', 'BLAHA', 'NEMEC'];
    let o = text(10, 18, 'klíč k', 'sm mu') + text(250, 18, 'h(k) = (součet pořadí písmen) mod 7', 'c sm mu') + text(560, 18, 'tabulka (7 řádků)', 'c sm mu');
    keys.forEach((k, i) => {
      const y = 30 + i * 40, t = h(k), ty = 30 + t * 38;
      o += box(10, y, 110, 30, k === 'KRAL' ? 'fW' : 'fE', k) + path(`M120,${y + 15} C250,${y + 15} 330,${ty + 17} 458,${ty + 17}`, k === 'KRAL' ? 'lW' : 'lA', 'end') +
        text(270, y + 11 - (i % 2) * 0, 'h = ' + t, 'c sm mo mu');
    });
    for (let t = 0; t < m; t++) {
      const owner = keys.filter(k => h(k) === t);
      o += rect(460, 30 + t * 38, 220, 34, owner.length ? (owner.length > 1 ? 'fW' : 'fA') : 'pd') + text(672, 30 + t * 38 + 22, t, 'e sm mu mo') +
        (owner.length ? text(570, 30 + t * 38 + 22, owner[0] + (owner.length > 1 ? '  ⚠' : ''), 'c bd sm') : text(570, 30 + t * 38 + 22, 'volno', 'c sm mu'));
    }
    return svg(720, 300, o + text(10, 292, 'NOVAK a KRAL: h = 0 pro oba → kolize (synonyma)', 'sm tW'));
  };

  // 25) klasické, proudové a superskalární zpracování 6 instrukcí
  const pipelineDiagram = () => {
    const ph = [['výběr', 'fA'], ['dekód. 1', 'fE'], ['dekód. 2', 'fW'], ['provedení', 'fD'], ['uložení', 'b']];
    const cw = 20, x0 = 80, rh = 12;
    let o = ph.map(([n, c], i) => rect(80 + i * 130, 6, 14, 14, c) + text(100 + i * 130, 18, n, 'sm')).join('');
    const model = (title, y, start, total) => {
      let g = text(10, y + 10, title, 'sm bd tA');
      for (let i = 0; i < 6; i++) {
        g += text(x0 - 6, y + 26 + i * (rh + 1) + 10, 'i' + (i + 1), 'e sm mu');
        ph.forEach(([, c], p) => { g += rect(x0 + (start(i) + p) * cw, y + 26 + i * (rh + 1), cw - 1, rh, c); });
      }
      return g;
    };
    return svg(720, 372, o + model('klasicky: 6 · 5 = 30 cyklů', 36, i => 5 * i, 30) + model('pipeline: 6 + 4 = 10 cyklů', 150, i => i, 10) + model('superskalární (2 najednou): 3 + 4 = 7 cyklů', 264, i => i >> 1, 7));
  };

  return { soustavyMap, groupingDiagram, byteDiagram, setsDiagram, consequenceDiagram, textDiagram, utfDiagram, wheelDiagram, shiftDiagram, ieeeDiagram, cubeDiagram, hammingGrid, vnDiagram, cycleDiagram, addrDiagram, osLayersDiagram, deadlockDiagram, controlDiagram, maskDiagram, matrixDiagram, pointerDiagram, listDiagram, stackQueueDiagram, busDiagram, colorDiagram, topologyDiagram, lifecycleDiagram, multitaskDiagram, virtMemDiagram, semaphoreDiagram, complexityDiagram, structCompare, flowSSI, treeSSI, flatSSI, modFlowDiagram, translateDiagram, tiersDiagram, arrayDiagram, setDiagram, recordDiagram, treeDiagram, graphDiagram, fileDiagram, dbmsDiagram, hddDiagram, opticalDiagram, lcdDiagram, laserDiagram, switchDiagram, wifiDiagram, ieeeSpecial, dminDiagram, cpuRegisters, instrFormat, zdrojeLanes, deadlockApproach, flowNodes, gpuBlocks, printerTypes, procStatesDiagram, recursionDiagram, circQueueDiagram, hashDiagram, pipelineDiagram };
})();
