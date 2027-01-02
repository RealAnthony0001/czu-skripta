// Diagramy předmětu Základy právních nauk (SVG, skládané přes helpery DG z assets/dg.js)
const ZPN = (() => {
  const { text, rect, line, path, box } = DG;
  // v předmětu platí nejmenší písmo 12 px; na úzkém displeji se diagram nezmenší, ale posouvá do strany (.dg má overflow-x)
  const wide = s => (/^<svg [^>]*style="/.test(s) ? s.replace('style="', 'style="min-width:640px;') : s.replace('<svg ', '<svg style="min-width:640px" '));
  const svg = (w, h, body) => wide(DG.svg(w, h, body.replace(/class="([^"]*\bsm\b[^"]*)"/g, 'class="$1" style="font-size:12px"'), w));
  // více řádků textu pod sebou
  const rows = (x, y, arr, cls = 'sm', step = 17) => arr.map((s, i) => text(x, y + i * step, s, cls)).join('');
  // rámeček s nadpisem a libovolným počtem řádků pod ním
  const card = (x, y, w, h, cls, title, arr, tcls = 'c sm mu') => {
    const top = y + (h - 16 * arr.length - 14) / 2 + 12;
    return rect(x, y, w, h, cls) + text(x + w / 2, top, title, 'c bd') + rows(x + w / 2, top + 17, arr, tcls, 16);
  };

  // 1) soukromé × veřejné právo: vztah rovných × vztah nadřízenosti
  const publicPrivate = () => svg(760, 250,
    text(190, 24, 'SOUKROMÉ PRÁVO', 'c bd tD') + text(570, 24, 'VEŘEJNÉ PRÁVO', 'c bd tA') + line(380, 10, 380, 240, 'ln ds') +
    box(30, 95, 130, 50, 'fD', 'Osoba A', 'FO / PO') + box(220, 95, 130, 50, 'fD', 'Osoba B', 'FO / PO') +
    line(160, 120, 220, 120, 'lD', 'both') + text(190, 85, 'rovnost', 'c sm tD') +
    text(190, 185, 'vztah vzniká projevem vůle (smlouva)', 'c sm mu') + text(190, 205, '„co není zakázáno, je dovoleno“', 'c sm mu') + text(190, 225, 'převážně dispozitivní normy', 'c sm mu') +
    box(490, 50, 160, 50, 'fA', 'Orgán veřejné moci', 'soud, úřad') + box(490, 150, 160, 50, 'b', 'Osoba', 'FO / PO') +
    line(570, 100, 570, 150, 'lA', 'end') + text(582, 130, 'nadřízenost (subordinace)', 'sm tA') +
    text(570, 225, 'orgán smí jen to, co mu dovolí zákon (legalita)', 'c sm mu') + text(570, 243, 'převážně kogentní normy', 'c sm mu'));

  // 2) absolutní (erga omnes) × relativní (inter partes) právo
  const absRel = () => {
    let o = text(190, 20, 'ABSOLUTNÍ – vůči všem (erga omnes)', 'c bd tD') + text(570, 20, 'RELATIVNÍ – mezi stranami (inter partes)', 'c bd tA') + line(380, 10, 380, 240, 'ln ds');
    o += box(130, 103, 120, 44, 'fD', 'Vlastník');
    for (const a of [-150, -90, -30, 30, 90, 150]) {
      const r = a * Math.PI / 180, dx = Math.cos(r), dy = Math.sin(r), tx = 190 + 150 * dx, ty = 125 + 82 * dy;
      o += line(190 + 70 * dx, 125 + 30 * dy, tx - 40 * dx, ty - 16 * dy, 'ln ds', 'end') + rect(tx - 35, ty - 13, 70, 26, 'b') + text(tx, ty + 4, 'kdokoli', 'c sm');
    }
    o += text(190, 240, 'všichni ostatní musí vlastníka nerušit', 'c sm mu');
    o += box(420, 100, 120, 50, 'fA', 'Věřitel') + box(620, 100, 120, 50, 'b', 'Dlužník') + line(540, 125, 620, 125, 'lA', 'end') +
      text(580, 90, 'pohledávka', 'c sm tA') + text(580, 175, 'konkrétní dlužník má povinnost', 'c sm mu') + text(580, 193, 'dát, konat, zdržet se nebo strpět', 'c sm mu') +
      text(580, 240, 'např. kupní cena, nájemné, náhrada škody', 'c sm mu');
    return svg(760, 250, o);
  };

  // 3) struktura normy na příkladu nálezu
  const normDiagram = () => svg(760, 244,
    text(20, 30, 'JESTLIŽE', 'sm tD') + text(360, 30, 'PAK', 'sm tE') +
    box(20, 38, 330, 52, 'fD', 'Kdo najde ztracenou věc,') + box(360, 38, 380, 52, 'fE', 'je povinen ji vydat vlastníkovi.') +
    text(185, 112, 'HYPOTÉZA', 'c bd tD') + text(185, 130, 'adresát a podmínky: nálezce, nalezení věci', 'c sm mu') +
    text(550, 112, 'DISPOZICE', 'c bd tE') + text(550, 130, 'pravidlo chování: příkaz vydat věc', 'c sm mu') +
    line(550, 138, 550, 172, 'ln', 'end') + text(562, 160, 'neudělá-li to', 'sm tW') +
    card(360, 174, 380, 62, 'fW', 'ztrácí nálezné i náhradu nákladů', ['věc nezíská a musí nahradit škodu (§ 1061 OZ)']) +
    text(340, 200, 'SANKCE', 'e bd tW') + text(340, 218, 'následek porušení, tady v jiném paragrafu', 'e sm mu'));

  // 4) platnost × účinnost na časové ose
  const validityTimeline = () => svg(760, 262,
    line(30, 120, 735, 120, 'ln', 'end') +
    rect(80, 66, 570, 30, 'fD') + text(365, 86, 'PLATNOST – norma je součástí právního řádu', 'c bd') +
    rect(380, 144, 270, 30, 'fA') + text(515, 164, 'ÚČINNOST – norma zavazuje', 'c bd') +
    line(80, 112, 80, 128, 'lD') + text(80, 46, 'vyhlášení ve Sbírce', 'c sm bd') +
    line(380, 112, 380, 128, 'lA') + text(380, 196, 'den určený v zákoně,', 'c sm bd') + text(380, 213, 'jinak nejbližší 1. leden nebo 1. červenec', 'c sm') +
    line(650, 112, 650, 128, 'ln') + text(650, 46, 'zrušení (derogace)', 'c sm bd') +
    text(230, 142, 'už platí, ale ještě se jí není nutné řídit', 'c sm mu') +
    text(20, 250, 'Příklad: zákon bez určeného data, vyhlášený 1. března, platí od 1. března a účinný je od 1. července.', 'sm'));

  // 5) dělba státní moci a brzdy a protiváhy
  const powersDiagram = () => {
    const X = [130, 380, 630], col = [['fD', 'ZÁKONODÁRNÁ', 'Parlament', 'Sněmovna · Senát'], ['fE', 'VÝKONNÁ', 'Prezident · vláda', 'úřady, státní zastupitelství'], ['fA', 'SOUDNÍ', 'Soudy · Ústavní soud', 'nezávislé, vázané zákonem']];
    let o = box(280, 8, 200, 46, 'b', 'Lid', 'zdroj veškeré státní moci (čl. 2)');
    col.forEach(([c, h, a, b], i) => { o += (i === 1 ? line(380, 54, 380, 84, 'ln ds', 'end') : path(`M${i ? 480 : 280},31 H${X[i]} V84`, 'ln ds', 'end')) + text(X[i] + 8, 76, h, 'sm mu') + box(X[i] - 105, 88, 210, 50, c, a, b) + line(X[i], 138, X[i], 400, 'ln ds'); });
    // [z, do, třída, popisek]; popisek stojí nad šipkou mezi sloupci
    const A = [[0, 1, 'lD', 'Sněmovna vyslovuje vládě důvěru'], [1, 0, 'ln', 'prezident vrací zákony Sněmovně'], [1, 2, 'ln', 'prezident jmenuje soudce'], [0, 2, 'lD', 'Senát schvaluje ústavní soudce'], [2, 0, 'lA', 'Ústavní soud ruší protiústavní zákony'], [2, 1, 'lA', 'soudy ruší nezákonná rozhodnutí']];
    o += text(255, 164, 'BRZDY A PROTIVÁHY', 'c sm bd tW');
    A.forEach(([a, b, c, s], i) => {
      const y = 196 + i * 38, d = b > a ? 1 : -1, far = Math.abs(a - b) === 2, m = far ? 505 : (X[a] + X[b]) / 2;
      o += line(X[a] + 3 * d, y, X[b] - 3 * d, y, c, 'end') + text(m, y - 7, s, 'c sm');
    });
    return svg(760, 408, o);
  };

  // 6) právní vztah: předpoklady (norma, skutečnost) + prvky (subjekty, objekt, obsah) na kupní smlouvě
  const relationDiagram = () => {
    const N = NET;
    let o = N.t(100, 22, '2 PŘEDPOKLADY', 'nv-lab c') +
      N.sheet(64, 34, 72, 68, { title: '§' }) + N.t(100, 122, 'Právní norma', 'nv-lab c') + N.t(100, 138, 'např. občanský zákoník', 'nv-sub c') +
      N.sheet(64, 156, 72, 66, { sign: ['D'] }) + N.t(100, 242, 'Právní skutečnost', 'nv-lab c') + N.t(100, 258, 'kupní smlouva', 'nv-sub c') + N.t(100, 274, '+ vklad do katastru', 'nv-sub c') +
      N.arrow(146, 70, 246, 104) + N.arrow(146, 192, 246, 160);
    o += N.region(252, 12, 494, 270, 'M') + N.t(499, 36, 'PRÁVNÍ VZTAH – 3 prvky', 'nv-lab c') +
      N.person(320, 52, 'D', 'Subjekt', 'prodávající') + N.person(678, 52, 'D', 'Subjekt', 'kupující') +
      N.arrow(352, 72, 644, 72, 'A') + N.t(499, 64, 'převést vlastnictví', 'nv-sub c') +
      N.arrow(644, 96, 352, 96, 'A') + N.t(499, 114, 'zaplatit kupní cenu', 'nv-sub c') +
      N.t(499, 150, 'OBSAH: práva a povinnosti', 'nv-lab c t-A') +
      N.flow('M320,146 L452,214', 'M', { dash: 1, end: false, w: 1.5 }) + N.flow('M678,146 L546,214', 'M', { dash: 1, end: false, w: 1.5 }) +
      N.house(459, 168, 80, 'E') + N.t(499, 272, 'Objekt – nemovitost', 'nv-lab c t-E');
    return wide(N.svg(760, 290, o));
  };

  // 7) právní skutečnosti jako matice vůle × soulad s právem
  const factsDiagram = () => svg(760, 290,
    text(330, 42, 'V SOULADU S PRÁVEM', 'c sm bd tD') + text(600, 42, 'V ROZPORU S PRÁVEM', 'c sm bd tA') +
    text(20, 96, 'Závislé na vůli', 'bd') + text(20, 114, '(subjektivní)', 'sm mu') +
    text(20, 196, 'Nezávislé na vůli', 'bd') + text(20, 214, '(objektivní)', 'sm mu') +
    box(200, 60, 260, 80, 'fD', 'Právní jednání', 'smlouva, výpověď, závěť') + box(470, 60, 260, 80, 'fA', 'Protiprávní jednání', 'trestný čin, přestupek, porušení smlouvy') +
    box(200, 160, 260, 80, 'fD', 'Právní událost', 'narození, smrt, uplynutí času') + box(470, 160, 260, 80, 'fA', 'Protiprávní stav', 'vytopený byt, pracovní úraz') +
    text(465, 272, '+ konstitutivní rozhodnutí soudu či jiného orgánu (zakládá, mění, ruší vztah)', 'c sm mu'));

  // 8) zdánlivé × neplatné × platné jednání – rozhodovací postup
  const defectsDiagram = () => svg(760, 400,
    box(20, 14, 320, 58, 'b', '1 Má náležitosti pro vznik?', 'vůle, vážnost, určitost, srozumitelnost') +
    line(340, 43, 428, 43, 'ln', 'end') + text(384, 36, 'NE', 'c sm bd') + box(430, 14, 310, 58, 'fW', 'Zdánlivé jednání', 'jako by nebylo, nepřihlíží se k němu (§ 554)') +
    line(180, 72, 180, 112, 'ln', 'end') + text(190, 97, 'ANO', 'sm bd') +
    box(20, 114, 320, 58, 'b', '2 Trpí vadou, která vede k neplatnosti?', 'svéprávnost, forma, omyl, lest, hrozba…') +
    line(340, 143, 428, 143, 'ln', 'end') + text(384, 136, 'NE', 'c sm bd') + box(430, 114, 310, 58, 'fD', 'Platné jednání', 'v pochybnosti spíše platné (§ 574)') +
    line(180, 172, 180, 212, 'ln', 'end') + text(190, 197, 'ANO', 'sm bd') +
    rect(20, 214, 320, 104, 'b') + text(180, 236, '3 Jde o vadu podle § 588?', 'c bd') + rows(36, 258, ['• zjevně se příčí dobrým mravům, nebo', '• odporuje zákonu a zjevně narušuje veřejný', '&#160;&#160;pořádek, nebo', '• plnění je od počátku nemožné']) +
    line(340, 241, 428, 241, 'ln', 'end') + text(384, 234, 'ANO', 'c sm bd') + box(430, 214, 310, 52, 'fA', 'Absolutní neplatnost', 'soud k ní přihlédne sám, čas ji nezhojí') +
    line(340, 300, 428, 300, 'ln', 'end') + text(384, 293, 'NE', 'c sm bd') + box(430, 274, 310, 52, 'fE', 'Relativní neplatnost', 'namítne ji jen chráněná osoba (§ 586)') +
    rows(20, 356, ['Tíseň sama smlouvu nezneplatní. Vada vznikne, až když ji druhá strana zneužije k hrubě nepoměrnému', 'plnění; tomu se říká lichva (§ 1796).'], 'sm mu'));

  // 9) kalendář k příkladu: lhůta 8 dnů od 21. 10. 2024, 28. 10. svátek
  const calendarDiagram = () => {
    const N = NET, x0 = 30, y0 = 78, w = 44, h = 32, first = (new Date(2024, 9, 1).getDay() + 6) % 7; // pondělí = 0
    let o = N.r(18, 16, 332, 240, 'nv-file', 6) + N.r(18, 16, 332, 34, 'f-A s-A', 6) + N.t(184, 39, 'Říjen 2024', 'nv-lab c t-A');
    for (let i = 0; i < 6; i++) o += N.r(44 + i * 56, 8, 6, 18, 'nv-body', 3);
    o += ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'].map((d, i) => N.t(x0 + i * w + w / 2, y0 - 8, d, 'nv-sub c')).join('');
    for (let d = 1; d <= 31; d++) {
      const k = first + d - 1, x = x0 + (k % 7) * w, y = y0 + Math.floor(k / 7) * h;
      const c = d === 20 ? 'E' : d === 29 ? 'A' : d === 28 ? 'W' : d >= 21 && d < 28 ? 'D' : '';
      o += N.r(x + 1, y + 1, w - 2, h - 2, c ? `f-${c} s-${c}` : 'nv-fld', 2) + N.t(x + w / 2, y + h / 2 + 5, d, `nv-code c${k % 7 > 4 && !c ? ' t-M' : ''}`);
    }
    const lx = 380, L = [['E', 'rozhodná událost 20. 10., do lhůty se nepočítá'], ['D', '1.–7. den lhůty: 21.–27. 10.'], ['W', '8. den 28. 10. – státní svátek'], ['A', 'konec lhůty: úterý 29. 10. (§ 607)']];
    o += L.map(([c, s], i) => N.r(lx, 46 + i * 34, 18, 18, `f-${c} s-${c}`, 2) + N.t(lx + 28, 60 + i * 34, s, 'nv-lg' + (c === 'A' ? ' bd' : ''))).join('');
    return wide(N.svg(760, 268, o + N.lines(lx, 206, ['Padne-li poslední den na sobotu, neděli', 'nebo svátek, posouvá se na nejbližší', 'následující pracovní den.'], 'nv-sub', 18)));
  };

  // 10) promlčení × prekluze: co zbude po uplynutí doby
  const promlceniDiagram = () => svg(760, 272,
    text(20, 52, 'Promlčení', 'bd tD') + rect(150, 30, 290, 36, 'fD') + text(295, 53, 'právo lze vymáhat u soudu', 'c bd') +
    rect(440, 30, 300, 36, 'pd') + text(590, 53, 'právo trvá, dlužník smí namítnout promlčení', 'c sm') +
    text(590, 86, 'naturální obligace · soud jen na námitku', 'c sm mu') +
    text(20, 152, 'Prekluze', 'bd tA') + rect(150, 130, 290, 36, 'fA') + text(295, 153, 'právo lze uplatnit', 'c bd') +
    line(440, 120, 440, 176, 'lA') + text(590, 153, 'právo zaniklo', 'c bd tA') + text(590, 186, 'soud přihlédne sám', 'c sm mu') +
    line(150, 206, 740, 206, 'ln', 'end') + text(150, 226, 'vznik práva', 'sm mu') + text(440, 226, 'uplynutí lhůty', 'c sm mu') +
    text(20, 258, 'Kdo zaplatil po lhůtě: u promlčení peníze zpět nedostane, u prekluze zpravidla ano (bezdůvodné obohacení).', 'sm'));

  // 11) struktura NOZ v poměru počtu paragrafů
  const nozBar = () => {
    const parts = [[1, 654, '1. Obecná část', 'fD'], [655, 975, '2. Rodinné', 'fE'], [976, 1474, '3. Věcná', 'fA'], [1475, 1720, 'Děd.', 'fA'], [1721, 3014, '4. Relativní majetková práva', 'fW'], [3015, 3081, '5.', 'b']];
    const X = p => 30 + (p - 1) / 3081 * 700;
    let o = path(`M${X(976)},64 v-8 H${X(1721)} v8`) + text((X(976) + X(1721)) / 2, 46, '3. absolutní majetková práva (§ 976–1720)', 'c sm tA');
    parts.forEach(([a, b, l, c], i) => {
      const x = X(a), w = X(b + 1) - x, last = i === parts.length - 1;
      o += rect(x, 70, w, 50, c) + text(x + w / 2, 100, l, 'c sm bd') + text(last ? 740 : x + w / 2, 140 + (i % 2) * 17, `§ ${a}–${b}`, (last ? 'e' : 'c') + ' sm mu');
    });
    return svg(760, 196, o + text(740, 186, '5. společná, přechodná a závěrečná ustanovení', 'e sm mu') + text(30, 186, 'Číslování končí § 3081.', 'sm mu'));
  };

  // 12) pořadí pravidel v soukromém právu
  const rulesOrder = () => svg(760, 250,
    rect(20, 20, 720, 220, 'fA') + text(380, 46, 'Kogentní normy, dobré mravy, veřejný pořádek, postavení osob', 'c bd') + text(380, 64, 'platí vždy – od nich se odchýlit nelze', 'c sm mu') +
    box(60, 100, 280, 100, 'fD', '1. Dohoda stran', 'autonomie vůle – má přednost') + box(420, 100, 280, 100, 'b', '2. Dispozitivní zákon', 'použije se, není-li dohoda') +
    line(340, 150, 420, 150, 'ln', 'end') + text(380, 140, 'chybí-li', 'c sm mu'));

  // 13) legislativní proces a život zákona po vyhlášení
  const legislativeProcess = () => {
    const R = [
      ['fD', 'Návrh zákona', 'čl. 41 Ústavy', ['poslanec, skupina poslanců, Senát, vláda nebo zastupitelstvo kraje', 'návrh se podává Poslanecké sněmovně']],
      ['fD', 'Poslanecká sněmovna', 'tři čtení', ['schvaluje většina přítomných (ústavní zákon: 3/5 všech poslanců)', 'zamítnutý návrh = konec procesu']],
      ['fD', 'Senát', '30 dnů', ['<b>schválí</b>, nebo se do 30 dnů nevyjádří → zákon je přijat', '<b>zamítne</b> → Sněmovna hlasuje znovu a potřebuje 101 hlasů', '<b>vrátí se změnami</b> → Sněmovna nejdřív hlasuje o znění Senátu, stačí', 'většina přítomných; když neprojde, hlasuje o svém znění (101 hlasů)', 'ústavní zákon: nutné 3/5 přítomných senátorů, přehlasovat je nelze']],
      ['fW', 'Prezident', '15 dnů', ['nevrátí-li zákon, jde zákon k vyhlášení (ústavní zákon vrátit nesmí)', 'vrácený zákon potvrdí Sněmovna 101 hlasy, jinak přijat není']],
      ['fA', 'Sbírka zákonů', 'vyhlášení', ['podepisuje prezident, předseda Sněmovny a předseda vlády', 'zveřejní se ve Sbírce zákonů a mezinárodních smluv']],
      ['b', 'Platnost', 'dnem vyhlášení', ['zákon je součástí právního řádu, ještě se jím není nutné řídit']],
      ['b', 'Účinnost', 'den určený v zákoně', ['bez určeného data nejbližší 1. leden nebo 1. červenec;', 'od té chvíle zákon zavazuje']],
      ['b', 'Uplatňování a změny', 'trvání zákona', ['úřady a soudy ho používají, novela nebo nový zákon ho mění či ruší', 'Ústavní soud ho může zrušit pro rozpor s ústavním pořádkem']]
    ];
    let o = '', y = 12;
    R.forEach(([c, h, sub, notes], i) => {
      if (i === 5) { o += line(20, y + 6, 740, y + 6, 'ln ds') + text(740, y + 22, 'PO VYHLÁŠENÍ', 'e sm mu'); y += 30; }
      const H = Math.max(48, notes.length * 17 + 8);
      o += box(20, y, 220, H, c, h, sub) + rows(260, y + (H - notes.length * 17) / 2 + 13, notes.map(n => n.replace(/<b>(.*?)<\/b>/g, '<tspan font-weight="600">$1</tspan>')));
      if (i < R.length - 1) o += line(130, y + H, 130, y + H + (i === 4 ? 52 : 22), 'ln', 'end');
      y += H + 24;
    });
    return svg(760, y - 16, o);
  };

  // 13) stránka zákona (občanský zákoník) s popisky
  const lawPage = () => {
    const N = NET, L = (y, s, c) => N.t(225, y, s, c);
    const tag = (y, h, x) => `<path d="M434,${y - 4} h28" class="nv-ar s-M" style="stroke-width:1.3"/>` + N.t(470, y, h, 'nv-lab') + N.t(470, y + 16, x, 'nv-sub');
    return wide(N.svg(760, 440,
      `<path d="M20,10 h388 l22,22 v388 h-410 Z" class="nv-file"/><path d="M408,10 v22 h22" class="nv-fold"/>` + N.r(36, 214, 378, 104, 'f-W s-W', 3) +
      N.t(400, 44, 'č. 89/2012 Sb.', 'nv-sub e') + L(66, 'ZÁKON', 'nv-lab c') + L(86, 'ze dne 3. února 2012', 'nv-sub c') + L(108, 'občanský zákoník', 'nv-lab c') +
      L(132, 'Parlament se usnesl na tomto zákoně České republiky:', 'nv-sub c') +
      L(162, 'ČÁST PRVNÍ – [název části]', 'nv-lab c') + L(182, 'HLAVA I – [název hlavy]', 'nv-lg c bd') + L(200, 'Díl 1 – [název dílu]', 'nv-lg c') +
      L(236, '§ 605', 'nv-lab c') + N.t(52, 258, '(1) Lhůta nebo doba určená podle dnů počíná dnem, …', 'nv-lg') + N.t(52, 278, '(2) Konec lhůty nebo doby určené podle týdnů, měsíců …', 'nv-lg') + L(304, '§ 606 · § 607 · § 608 …', 'nv-lg c') +
      L(340, '⋮', 'nv-sub c') + L(362, '§ 3081', 'nv-lab c') + L(380, 'Tento zákon nabývá účinnosti dnem 1. ledna 2014.', 'nv-lg c') + L(406, 'prezident · předseda Sněmovny · předseda vlády', 'nv-sub c') +
      tag(44, 'Číslo a rok ve Sbírce', '89/2012 Sb. – podle toho se cituje') + tag(92, 'Druh, datum a název', 'zákon ze dne …, název předpisu') +
      tag(132, 'Úvodní věta', 'kdo zákon přijal') + tag(172, 'Členění: část → hlava → díl', 'jen u rozsáhlých zákonů') +
      tag(226, 'Paragraf (§)', 'základní číslovaná jednotka') + tag(270, 'Odstavec (odst.)', 'číslo v závorce na začátku') +
      tag(312, 'Průběžné číslování', '§ jdou dál napříč částmi, OZ až § 3081') + tag(366, 'Účinnost (v závěru)', 'chybí-li, nejbližší 1. leden nebo 1. červenec') + tag(406, 'Podpisy', 'tři ústavní činitelé')));
  };

  // 14) citace ustanovení
  const citation = () => {
    const part = (x, w, c, t, h, s) => box(x, 20, w, 44, c, t) + text(x + w / 2, 88, h, 'c bd') + (s ? text(x + w / 2, 106, s, 'c sm mu') : '');
    return svg(760, 170,
      part(20, 76, 'fD', '§ 5', 'paragraf') + part(106, 110, 'fW', 'odst. 1', 'odstavec') + part(226, 110, 'fE', 'písm. d)', 'písmeno') +
      part(346, 240, 'fA', 'zákona č. 252/1997 Sb.', 'který zákon', 'číslo / rok vyhlášení, Sb.') + part(596, 144, 'b', 'o zemědělství', 'název zákona') +
      line(30, 140, 730, 140, 'ln', 'end') + text(380, 160, 'čte se od nejmenší jednotky k předpisu, v němž leží', 'c sm mu'));
  };

  // 14) uzavření smlouvy: jednání → oferta → akceptace → smlouva, varianty přijetí
  const kontrakt = () => {
    const N = NET, lab = (cx, h, s, s2) => N.t(cx, 98, h, 'nv-lab c') + N.t(cx, 114, s, 'nv-sub c') + (s2 ? N.t(cx, 130, s2, 'nv-sub c') : '');
    let o = N.person(72, 22, 'M') + N.person(112, 22, 'M') + N.flow('M80,20 q12,-12 24,0', 'M', { w: 1.5, both: 1 }) + lab(92, 'Jednání', '§ 1728–1730', 'poctivost, informace, důvěrnost') +
      N.sheet(258, 16, 54, 64, { hi: 'W' }) + lab(285, 'Oferta (nabídka)', '§ 1732–1733') +
      N.person(470, 22, 'A') + N.mark(492, 58, true) + lab(470, 'Akceptace', '§ 1734–1735') +
      N.sheet(622, 14, 80, 66, { hi: 'D', sign: ['D', 'D'] }) + lab(662, 'Smlouva', 'uzavřena (§ 1725)');
    o += N.num(44, 18, 1, 'M') + N.num(242, 18, 2, 'W') + N.num(438, 18, 3, 'A') + N.num(606, 18, 4, 'D') +
      N.arrow(140, 50, 246, 50) + N.arrow(322, 50, 446, 50) + N.arrow(506, 50, 612, 50);
    o += N.flow('M470,122 V152 H120 V176', 'M', { w: 1.5 }) + N.flow('M360,152 V176', 'M', { w: 1.5 }) + N.flow('M470,152 H620 V176', 'M', { w: 1.5 }) + N.t(480, 144, 'jak může přijetí vypadat', 'nv-sub') +
      N.r(20, 178, 200, 72, 'f-E s-E', 4) + N.t(120, 202, 'S dodatkem, výhradou', 'nv-lab c') + N.lines(120, 220, ['odmítnutí a nová nabídka,', 'smlouva zatím nevznikla'], 'nv-sub c', 16) +
      N.r(244, 178, 232, 72, 'nv-fld', 4) + N.t(360, 202, 'S nepodstatnou odchylkou', 'nv-lab c') + N.lines(360, 220, ['platí, když ji navrhovatel předem', 'nevyloučil a hned neodmítne'], 'nv-sub c', 16) +
      N.r(500, 178, 240, 72, 'nv-fld', 4) + N.t(620, 202, 'Chováním (§ 1744)', 'nv-lab c') + N.lines(620, 220, ['konkludentně: adresát', 'podle nabídky začne plnit'], 'nv-sub c', 16) +
      N.t(380, 276, 'Zvláštní způsoby: dražba (příklep, § 1771) · veřejná soutěž (§ 1772) · veřejná nabídka (§ 1780)', 'nv-sub c');
    return wide(N.svg(760, 288, o));
  };

  // 15) koupě nemovitosti krok za krokem
  const koupeNemovitosti = () => {
    const N = NET, st = [
      ['M', 'Prověření', ['výpis z katastru:', 'zástava, břemena,', 'plomba; nájemce']],
      ['W', 'Smlouva', ['písemná, podpisy', 'na jedné listině', 'úředně ověřené']],
      ['E', 'Úschova', ['cena je u advokáta,', 'notáře nebo banky', 'podle smlouvy']],
      ['A', 'Návrh', ['poplatek 2 000 Kč,', 'el. formulářem', '1 600 Kč']],
      ['A', 'Vklad', ['povolí ho katastr,', 'až po 20 dnech']],
      ['D', 'Vlastník', ['kupující; prodáva-', 'jícímu se uvolní', 'cena z úschovy']]
    ];
    const ico = [
      cx => N.sheet(cx - 26, 12, 50, 64, { title: 'LV' }) + N.c(cx + 18, 60, 10, 'nv-ar s-D') + N.flow(`M${cx + 25},${67} l9,9`, 'D', { w: 3, end: false }),
      cx => N.sheet(cx - 30, 12, 60, 66, { hi: 'W', sign: ['W', 'W'] }),
      cx => N.r(cx - 30, 20, 60, 54, 'nv-body', 4) + N.r(cx - 24, 26, 48, 42, 'nv-face', 3) + N.c(cx, 47, 12, 'nv-body') + N.c(cx, 47, 3.5, 'm-E') + N.r(cx - 26, 74, 10, 5, 'nv-body', 1) + N.r(cx + 16, 74, 10, 5, 'nv-body', 1),
      cx => N.sheet(cx - 26, 12, 52, 64, { title: 'návrh', hi: 'A' }),
      cx => N.sheet(cx - 30, 12, 52, 64, {}) + N.stamp(cx + 14, 58, 'KÚ', 'A', 18),
      cx => N.house(cx - 26, 18, 56, 'D')
    ];
    let o = '';
    st.forEach(([c, h, d], i) => {
      const x = 15 + i * 123, cx = x + 52;
      o += ico[i](cx) + N.num(cx - 36, 100, i + 1, c) + N.t(cx - 20, 105, h, 'nv-lab') + N.lines(cx, 126, d, 'nv-sub c', 16);
      if (i < st.length - 1) o += N.arrow(cx + 38, 46, cx + 84, 46);
    });
    // účinky vkladu se vracejí k okamžiku doručení návrhu
    o += N.flow('M559,154 V182 H436 V170', 'A', { w: 1.5 }) + N.t(497, 200, 'účinky zpětně k okamžiku doručení návrhu (§ 10)', 'nv-sub c');
    return wide(N.svg(760, 232, o + N.t(380, 224, 'Vlastníkem se kupující stává až vkladem do katastru, ne podpisem smlouvy.', 'nv-lab c')));
  };

  // ---- Dědictví ----
  const predpokladyDedeni = () => {
    const st = [['b', '1 Smrt', ['úmrtí, nebo prohlá-', 'šení za mrtvého']], ['b', '2 Pozůstalost', ['zůstal majetek', 'nebo dluhy']], ['b', '3 Způsobilý dědic', ['člověk, právnická', 'osoba nebo stát']], ['b', '4 Dědický titul', ['smlouva, závěť', 'nebo zákon']], ['fD', 'Dědic dědí', ['od okamžiku smrti', 'zůstavitele']]];
    let o = text(300, 18, 'VŠECHNY ČTYŘI PŘEDPOKLADY MUSÍ BÝT SPLNĚNY ZÁROVEŇ', 'c sm mu');
    st.forEach(([c, h, s], i) => { const x = 10 + i * 152; o += card(x, 30, 130, 66, c, h, s); if (i < 4) o += line(x + 130, 63, x + 150, 63, 'ln', 'end'); });
    o += card(110, 134, 330, 74, 'fA', 'Dědická nezpůsobilost (§ 1481)', ['úmyslný trestný čin proti zůstaviteli a jeho blízkým', 'nebo zavrženíhodný čin proti jeho závěti;', 'neplatí, když mu to zůstavitel prominul']) + line(379, 134, 379, 98, 'lA', 'end') + text(369, 120, 'vylučuje', 'e sm tA');
    o += card(470, 134, 278, 74, 'fW', 'Dědictví lze odmítnout', ['do 1 měsíce od poučení soudem,', 'jen celé a bez podmínek']) + line(683, 96, 683, 132, 'ln', 'end') + text(673, 118, 'nechce-li', 'e sm mu');
    return svg(760, 218, o);
  };
  const dedickeTridy = () => {
    const R = [
      ['1.', '§ 1635', 'děti + manžel', 'každý stejným dílem; za nedědící dítě jeho děti'],
      ['2.', '§ 1636', 'manžel, rodiče, spolužijící*', 'stejným dílem, manžel vždy nejméně ½'],
      ['3.', '§ 1637', 'sourozenci, spolužijící*', 'stejným dílem; za sourozence jeho děti'],
      ['4.', '§ 1638', 'prarodiče', 'stejným dílem'],
      ['5.', '§ 1639', 'prarodiče rodičů', 'otcova strana ½, matčina strana ½'],
      ['6.', '§ 1640', 'děti dětí sourozenců, děti prarodičů', 'stejným dílem; za strýce a tetu jejich děti']
    ];
    let o = text(20, 22, 'TŘÍDA', 'sm bd mu') + text(125, 22, 'KDO DĚDÍ', 'sm bd mu') + text(410, 22, 'JAK SE DĚLÍ', 'sm bd mu');
    R.forEach(([n, p, who, how], i) => {
      const y = 32 + i * 44;
      o += box(20, y, 90, 34, i === 0 ? 'fD' : i === 1 ? 'fW' : 'b', n + ' třída', p) + box(120, y, 280, 34, 'b', who) + text(410, y + 22, how, 'sm');
    });
    o += rows(20, 316, ['Bližší třída vylučuje vzdálenější. Nedědí-li nikdo ze tříd, stanou se dědici odkazovníci; nejsou-li ani ti,', 'připadne pozůstalost státu (odúmrť).'], 'sm bd');
    o += rows(20, 356, ['* spolužijící: žil se zůstavitelem ve společné domácnosti nejméně rok před smrtí a pečoval o ni, nebo byl', 'na zůstavitele odkázán výživou'], 'sm mu');
    return svg(760, 382, o);
  };
  // pruhový graf podílů: parts = [[popisek, čitatel, jmenovatel, třída], …]
  const podily = (title, parts) => {
    let x = 20, o = text(20, 22, title, 'sm bd');
    parts.forEach(([l, n, d, c]) => {
      const w = 720 * n / d;
      o += rect(x, 34, w, 44, c) + text(x + w / 2, 54, `${n}/${d}`, 'c bd') + text(x + w / 2, 70, l, 'c sm');
      x += w;
    });
    return svg(760, 92, o);
  };

  // ---- Rodinné právo ----
  const sjmVyporadani = () => svg(760, 330,
    line(20, 70, 740, 70, 'ln', 'end') +
    line(60, 56, 60, 84, 'lA') + text(20, 42, 'zánik, zrušení nebo zúžení SJM', 'sm bd') +
    rect(61, 56, 399, 28, 'fD') + text(260, 75, '3 roky na dohodu nebo návrh k soudu', 'c bd') +
    line(460, 56, 460, 84, 'lA') + text(460, 42, 'uplynutí 3 let', 'c sm bd') + text(600, 60, 'manželé nic neudělali', 'c sm') +
    line(135, 84, 135, 126, 'ln', 'end') + line(325, 84, 325, 126, 'ln', 'end') +
    card(50, 128, 170, 74, 'fD', 'a) dohoda manželů', ['u nemovitosti nebo za', 'manželství písemná']) + card(240, 128, 170, 74, 'fD', 'b) rozhodnutí soudu', ['do 3 let stačí podat', 'návrh, rozsudek počká']) +
    line(600, 70, 600, 126, 'lA', 'end') +
    rect(470, 128, 270, 150, 'fA') + text(605, 150, 'c) rozdělí zákon (§ 741)', 'c bd') +
    rows(484, 174, ['• movité věci: kdo je výlučně užívá', '&#160;&#160;jako vlastník', '• nemovitosti a ostatní věci: spolu-', '&#160;&#160;vlastnictví, každý polovinu', '• pohledávky a dluhy: oba stejným', '&#160;&#160;dílem']) +
    text(20, 240, 'Domněnka c) je nevyvratitelná: opak už', 'sm mu') + text(20, 257, 'nejde dokazovat.', 'sm mu') +
    line(20, 294, 740, 294, 'ln ds') + text(20, 316, 'd) Zemře-li jeden z manželů, vypořádá se SJM v dědickém řízení.', 'sm'));
  const sjmRezimy = () => svg(760, 236,
    box(270, 14, 220, 50, 'fD', 'Společné jmění manželů', 'podle čeho se řídí jeho rozsah') +
    line(380, 64, 380, 84, 'ln') + line(130, 84, 630, 84, 'ln') +
    line(130, 84, 130, 106, 'ln', 'end') + line(380, 84, 380, 106, 'ln', 'end') + line(630, 84, 630, 106, 'ln', 'end') +
    box(20, 108, 220, 50, 'b', 'Zákonný režim', 'platí sám od uzavření manželství') + box(270, 108, 220, 50, 'fW', 'Smluvený režim', 'smlouva u notáře (§ 716)') +
    box(520, 108, 220, 50, 'fA', 'Režim založený soudem', 'na návrh, závažný důvod (§ 724)') +
    rows(130, 180, ['co manželé za manželství', 'nabyli, i většina dluhů; ne dary,', 'dědictví a osobní věci'], 'c sm') +
    rows(380, 180, ['rozšíření nebo zúžení SJM,', 'oddělená jmění, odložení vzniku', 'SJM na konec manželství'], 'c sm') +
    rows(630, 180, ['zúžení SJM,', 'nebo jeho zrušení;', 'potom mají oddělená jmění'], 'c sm'));

  // ---- Podnikání ----
  const zivnostiStrom = () => svg(760, 256,
    box(280, 12, 200, 46, 'fD', 'Živnosti', 'zákon č. 455/1991 Sb.') +
    line(380, 58, 380, 74, 'ln') + line(200, 74, 610, 74, 'ln') + line(200, 74, 200, 94, 'ln', 'end') + line(610, 74, 610, 94, 'ln', 'end') +
    card(70, 96, 260, 62, 'b', 'OHLAŠOVACÍ', ['oprávnění vzniká dnem ohlášení,', 'nezapsané s.r.o. až zápisem do OR']) + card(480, 96, 260, 62, 'fA', 'KONCESOVANÉ', ['oprávnění vzniká až', 'právní mocí koncese']) +
    line(200, 158, 200, 172, 'ln') + line(70, 172, 340, 172, 'ln') +
    line(70, 172, 70, 190, 'ln', 'end') + line(200, 172, 200, 190, 'ln', 'end') + line(340, 172, 340, 190, 'ln', 'end') +
    box(10, 192, 120, 40, 'fW', 'Řemeslné', 'příloha č. 1') + box(140, 192, 120, 40, 'fW', 'Vázané', 'příloha č. 2') + box(280, 192, 120, 40, 'fD', 'Volné', 'příloha č. 4') +
    text(135, 249, 'je třeba odborná způsobilost', 'c sm tW') + text(340, 249, 'bez odborné způsobilosti', 'c sm tD') +
    rows(610, 180, ['příloha č. 3', 'odborná způsobilost a povolení úřadu;', 'je-li třeba stanovisko jiného orgánu,', 'má na ně zpravidla 30 dnů'], 'c sm') + text(610, 249, 'např. taxislužba, zbraně, ostraha', 'c sm mu'));
  const zalozeniVznik = () => svg(760, 226,
    line(20, 84, 740, 84, 'ln', 'end') +
    line(95, 62, 95, 96, 'lD') + box(15, 14, 160, 48, 'fD', 'ZALOŽENÍ', 'společenská smlouva') +
    rect(96, 79, 383, 10, 'fW') + text(288, 70, 'do 6 měsíců podat návrh na zápis', 'c sm bd') +
    line(480, 62, 480, 96, 'lA') + box(405, 14, 150, 48, 'fA', 'VZNIK', 'zápis do rejstříku') +
    rows(95, 118, ['s.r.o. a a.s.: notářský zápis;', 'jediný zakladatel sepíše', 'zakladatelskou listinu']) +
    rows(480, 118, ['teprve teď je společnost osobou;', 'do té doby jde jen o smluvní vztah', 'mezi zakladateli']) +
    rows(20, 190, ['Návrh nepodaný do 6 měsíců má stejné účinky jako odstoupení od smlouvy, neurčí-li smlouva jinou lhůtu.', 'Konec probíhá obráceně: zrušení (s likvidací, nebo bez ní) → výmaz z rejstříku = zánik.'], 'sm mu'));
  const zivnostUrady = () => svg(760, 240,
    box(10, 14, 260, 52, 'fA', 'Ministerstvo průmyslu a obchodu', 'působnost Živnostenského úřadu ČR') +
    box(10, 98, 260, 52, 'fW', 'Krajský živnostenský úřad', 'řídí, koordinuje, kontroluje') +
    box(10, 182, 260, 52, 'fD', 'Obecní živnostenský úřad', 'ohlášení, kontroly, registrace') +
    line(130, 182, 130, 152, 'ln', 'end') + line(130, 98, 130, 68, 'ln', 'end') +
    text(142, 171, 'odvolání', 'sm mu') + text(142, 87, 'odvolání', 'sm mu') +
    rows(288, 36, ['spravuje živnostenský rejstřík, připravuje koncepci;', 'rozhoduje o odvolání proti krajským úřadům']) +
    rows(288, 120, ['rozhoduje o odvolání proti obecním úřadům;', 'může nařídit kontrolu']) +
    rows(288, 196, ['přijímá ohlášení a zapisuje do rejstříku; jako centrální', 'registrační místo přijímá i přihlášky k dani, sociálnímu', 'a zdravotnímu pojištění']));
  const formyPodnikani = () => {
    const all = 'celým svým majetkem';
    const R = [['OSVČ', 'ne', all, ['společníky nemá'], '—'], ['v.o.s.', 'ano', all, ['ano, každý celým svým majetkem'], 'není stanoven'], ['k.s.', 'ano', all, ['komplementář celým svým majetkem,', 'komanditista do nesplaceného vkladu,', 'příp. do sjednané komanditní sumy'], 'není stanoven'], ['s.r.o.', 'ano', all, ['společně do výše vkladů, které ještě', 'nejsou podle rejstříku splacené'], 'vklad aspoň 1 Kč'], ['a.s.', 'ano', all, ['ne'], '2 000 000 Kč / 80 000 €'], ['družstvo', 'ano', all, ['ne'], 'není stanoven']];
    let o = text(20, 34, 'FORMA', 'sm bd mu') + rows(128, 18, ['PRÁV.', 'OSOBA'], 'c sm bd mu', 16) + rows(165, 18, ['ZA DLUHY', 'ODPOVÍDÁ'], 'sm bd mu', 16) + rows(325, 18, ['RUČÍ NAVÍC', 'SPOLEČNÍCI?'], 'sm bd mu', 16) + rows(585, 18, ['MINIMÁLNÍ', 'ZÁKLADNÍ KAPITÁL'], 'sm bd mu', 16);
    let y = 44;
    R.forEach(([f, po, r, s, k], i) => {
      const h = Math.max(34, s.length * 16 + 6), m = y + h / 2 + 4;
      o += box(20, y, 84, h, i < 3 ? 'fA' : 'fD', f) + text(128, m, po, 'c sm') + text(165, m, r, 'sm') + rows(325, m - (s.length - 1) * 8, s, 'sm', 16) + text(585, m, k, 'sm bd');
      y += h + 8;
    });
    return svg(760, y + 26, o + text(20, y + 14, 'Červeně: za dluhy jde i osobní majetek člověka. Modře: riskuje se hlavně to, co je vložené ve firmě.', 'sm'));
  };

  // ---- Pracovní právo ----
  const zavislaPrace = () => {
    const L = ['nadřízený × podřízený', 'jménem zaměstnavatele', 'podle pokynů zaměstnavatele', 'zaměstnanec pracuje osobně'], P = ['za mzdu, plat nebo odměnu', 'na náklady a odpovědnost zaměstnavatele', 'v pracovní době', 'na pracovišti nebo dohodnutém místě'];
    let o = text(10, 22, '4 ZNAKY (§ 2 odst. 1)', 'sm bd tD') + text(750, 22, 'PODMÍNKY VÝKONU (§ 2 odst. 2)', 'e sm bd tW') + box(294, 92, 150, 60, 'fA', 'ZÁVISLÁ PRÁCE', '§ 2 zákoníku práce');
    L.forEach((s, i) => { o += rect(10, 32 + i * 48, 220, 38, 'fD') + text(120, 55 + i * 48, s, 'c sm bd') + line(230, 51 + i * 48, 292, 104 + i * 12, 'ln', 'end'); });
    P.forEach((s, i) => { o += rect(484, 32 + i * 48, 266, 38, 'fW') + text(617, 55 + i * 48, s, 'c sm bd') + line(444, 104 + i * 12, 482, 51 + i * 48, 'ln', 'end'); });
    return svg(760, 268, o + text(369, 178, 'z toho plyne →', 'c sm mu') + text(380, 244, 'Lze ji konat jen v základním pracovněprávním vztahu (§ 3).', 'c sm bd') + text(380, 262, 'Táž práce „na IČO“ je švarcsystém, tedy nelegální práce.', 'c sm tA'));
  };
  const pracVztahy = () => svg(760, 216,
    box(250, 12, 260, 46, 'fD', 'Základní pracovněprávní vztahy', '§ 3 ZP') +
    line(380, 58, 380, 72, 'ln') + line(190, 72, 570, 72, 'ln') + line(190, 72, 190, 92, 'ln', 'end') + line(570, 72, 570, 92, 'ln', 'end') +
    box(80, 94, 220, 46, 'b', 'Pracovní poměr', 'vzniká (§ 33):') + box(440, 94, 260, 46, 'b', 'Dohody o pracích', 'mimo pracovní poměr') +
    box(20, 168, 160, 40, 'fW', 'pracovní smlouvou') + box(200, 168, 130, 40, 'fW', 'jmenováním') +
    box(420, 168, 140, 40, 'fE', 'DPP', 'o provedení práce') + box(580, 168, 140, 40, 'fE', 'DPČ', 'o pracovní činnosti') +
    line(140, 140, 105, 166, 'ln', 'end') + line(240, 140, 262, 166, 'ln', 'end') + line(530, 140, 495, 166, 'ln', 'end') + line(610, 140, 645, 166, 'ln', 'end'));

  // soustava soudů: budovy soudů po stupních, šipky = opravné prostředky
  const soustavaSoudu = () => {
    const N = NET, court = (x, y, k, h, s) => N.court(x, y, 44, k) + N.t(x + 58, y + 18, h, 'nv-lab') + N.t(x + 58, y + 35, s, 'nv-sub');
    const up = (x, y1, y2, s) => N.arrow(x, y1, x, y2, 'M') + N.t(x + 10, (y1 + y2) / 2 + 4, s, 'nv-sub');
    return wide(N.svg(760, 320,
      N.t(130, 18, 'VĚTŠINA VĚCÍ', 'nv-lab c t-D') + N.t(380, 18, 'SLOŽITĚJŠÍ VĚCI', 'nv-lab c t-W') + N.t(635, 18, 'SPORY S ÚŘADY', 'nv-lab c t-E') +
      `<path d="M510,8 V272" class="nv-ar s-M" style="stroke-width:1.2;stroke-dasharray:5 4"/>` +
      court(134, 32, 'A', 'Nejvyšší soud', 'Brno') + court(545, 32, 'A', 'Nejvyšší správní soud', 'Brno') +
      N.flow('M62,136 V56 H126', 'M') + N.t(72, 112, 'dovolání', 'nv-sub') + N.flow('M322,136 V56 H288', 'M') + N.t(332, 112, 'dovolání', 'nv-sub') +
      court(40, 140, 'M', 'Krajský soud', 'rozhoduje o odvolání') + court(300, 140, 'W', 'Vrchní soud', 'rozhoduje o odvolání') +
      up(62, 226, 194, 'odvolání') + up(322, 226, 194, 'odvolání') + up(567, 226, 86, 'kasační stížnost') +
      court(40, 230, 'D', 'Okresní soud', '1. stupeň') + court(300, 230, 'M', 'Krajský soud', '1. stupeň (§ 9 odst. 2 OSŘ)') + court(545, 230, 'M', 'Krajský soud', 'žaloba proti úřadu') +
      N.t(20, 308, 'Ústavní soud stojí mimo tuto soustavu.', 'nv-sub')));
  };

  const druhyRizeni = () => svg(760, 288,
    box(250, 10, 260, 46, 'fD', 'Občanské soudní řízení', 'OSŘ 99/1963 Sb. + ZŘS 292/2013 Sb.') +
    line(380, 56, 380, 70, 'ln') + line(140, 70, 640, 70, 'ln') +
    line(140, 70, 140, 88, 'ln', 'end') + line(400, 70, 400, 88, 'ln', 'end') + line(640, 70, 640, 88, 'ln', 'end') +
    box(20, 90, 240, 46, 'fD', 'A) Nalézací', 'co je právem → rozhodnutí') +
    box(295, 90, 210, 46, 'fW', 'B) Zajišťovací', 'prozatímní ochrana') +
    box(540, 90, 200, 46, 'fA', 'C) Vykonávací', 'vynucení → výkon / exekuce') +
    line(77, 136, 77, 156, 'ln', 'end') + line(203, 136, 203, 156, 'ln', 'end') +
    box(20, 158, 114, 46, 'b', 'Sporné', 'OSŘ') + box(146, 158, 114, 46, 'b', 'Nesporné', 'ZŘS') +
    rows(20, 224, ['spor dvou stran;', 'soud vychází', 'z jejich tvrzení']) + rows(146, 224, ['soud jedná i sám', 'a zjišťuje', 'skutečný stav']) +
    rows(295, 160, ['předběžné opatření, smírčí', 'řízení, zajištění důkazů,', 'soudcovské zástavní právo,', 'ochrana pokojného stavu']) +
    rows(540, 160, ['zpravidla na návrh oprávněného', 'podklad: exekuční titul', 'soud (část 6. OSŘ) nebo', 'soudní exekutor (EŘ)']) + text(540, 236, 'není další fází nalézacího', 'sm mu'));

  const opravneCivil = () => svg(760, 296,
    line(20, 80, 740, 80, 'ln', 'end') +
    line(70, 64, 70, 96, 'lD') + text(70, 52, 'doručení rozsudku', 'c sm bd') +
    rect(71, 73, 199, 14, 'fW') + text(170, 112, '15 dnů na odvolání', 'c sm bd tW') +
    line(271, 64, 271, 96, 'lA') + text(271, 52, 'PRÁVNÍ MOC', 'c sm bd tA') +
    rect(272, 73, 208, 14, 'fE') + text(376, 112, 'lhůta ke splnění', 'c sm') +
    line(481, 64, 481, 96, 'lA') + text(481, 52, 'vykonatelnost', 'c sm bd') +
    text(640, 52, 'výkon rozhodnutí, exekuce', 'c sm') +
    line(170, 120, 170, 146, 'ln', 'end') + path('M271,98 V130 H540 V146', 'ln', 'end') +
    card(20, 148, 300, 90, 'fW', 'ŘÁDNÉ – proti nepravomocnému', ['odvolání (proti rozsudku i usnesení)', 'odpor (platební rozkaz)', 'námitky (směnečný platební rozkaz)'], 'c sm') +
    card(340, 148, 400, 90, 'fA', 'MIMOŘÁDNÉ – proti pravomocnému', ['dovolání: 2 měsíce od rozhodnutí odvolacího soudu', 'obnova řízení: 3 měsíce od zjištění, nejdéle 3 roky', 'žaloba pro zmatečnost: zpravidla 3 měsíce'], 'c sm') +
    rows(20, 262, ['Včasné odvolání zpravidla brání právní moci. Samotné dovolání právní moc ani vykonatelnost neodkládá,', 'Nejvyšší soud je ale odložit může.'], 'sm mu'));

  // ---- Správní právo ----
  const verejnaSprava = () => svg(760, 266,
    box(280, 10, 200, 46, 'fD', 'Veřejná správa', 'správa ve veřejném zájmu') +
    line(380, 56, 380, 70, 'ln') + line(190, 70, 570, 70, 'ln') + line(190, 70, 190, 90, 'ln', 'end') + line(570, 70, 570, 90, 'ln', 'end') +
    box(80, 92, 220, 46, 'fA', 'Státní správa', 'vykonává stát') + box(460, 92, 220, 46, 'fW', 'Samospráva', 'veřejnoprávní korporace') +
    rows(20, 162, ['• vláda, ministerstva', '• jiné ústřední správní úřady (ČSÚ, ČÚZK…)', '• úřady s celostátní působností (ČOI)', '• územní úřady (finanční, úřady práce)'], 'sm', 18) +
    line(510, 138, 430, 164, 'ln', 'end') + line(570, 138, 570, 164, 'ln', 'end') + line(630, 138, 700, 164, 'ln', 'end') +
    box(360, 166, 120, 46, 'b', 'Územní', 'obce, kraje') + box(506, 166, 128, 46, 'b', 'Zájmová', 'svazy, společenstva') + box(650, 166, 100, 46, 'b', 'Profesní', 'komory') +
    text(560, 238, 'obec / kraj: samostatná působnost (vlastní věci)', 'c sm') + text(560, 256, '+ přenesená působnost (státní správa)', 'c sm tA'));

  const obecKraj = () => {
    const half = (x, head, c, hc, z, a, b, extra) => text(x + 175, 20, head, 'c bd ' + hc) + box(x, 32, 350, 48, c, 'Zastupitelstvo', z) +
      line(x + 85, 80, x + 85, 116, 'ln', 'end') + text(x + 95, 102, 'volí', 'sm mu') + line(x + 265, 80, x + 265, 116, 'ln', 'end') + text(x + 275, 102, 'volí', 'sm mu') +
      card(x, 118, 170, 66, 'b', ...a) + card(x + 180, 118, 170, 66, 'b', ...b) + rows(x, 210, extra);
    return svg(760, 284, line(380, 10, 380, 276, 'ln ds') +
      half(10, 'OBEC (zákon 128/2000 Sb.)', 'fD', 'tD', 'volí ho občané obce', ['Rada obce', ['výkonný orgán', '5–11 členů, lichý počet']], ['Starosta', ['zastupuje obec', 'navenek']], ['Méně než 15 zastupitelů: rada se nevolí.', 'Výbory vždy: finanční a kontrolní.', 'Výbor pro národnostní menšiny: aspoň 10 %', 'občanů a písemná žádost spolku.']) +
      half(400, 'KRAJ (zákon 129/2000 Sb.)', 'fW', 'tW', 'volí ho občané kraje, nejvýš 65 členů', ['Rada kraje', ['výkonný orgán', '9 nebo 11 členů']], ['Hejtman', ['zastupuje kraj', 'navenek']], ['Krajský úřad: ředitele jmenuje hejtman.', 'Výbory vždy: finanční, kontrolní a pro výchovu,', 'vzdělávání a zaměstnanost.', 'Menšiny: aspoň 5 % a písemná žádost spolku.']));
  };

  const spravniStadia = () => {
    const S = [['1 Zahájení', ['na žádost, nebo', 'z moci úřední'], 'b', ['rozhoduje obsah', 'podání, ne forma']], ['2 Podklady', ['důkazy, jednání,', 'spis'], 'b', ['účastník se k nim', 'může vyjádřit']], ['3 Rozhodnutí', ['výrok, odůvodnění,', 'poučení'], 'fD', ['odvolání zpravidla', 'do 15 dnů', 'od oznámení']], ['4 Přezkoumání', ['opravné a dozorčí', 'prostředky'], 'fW', ['nemusí nastat:', 'jen když se někdo', 'brání nebo zasáhne', 'dozorčí orgán']], ['5 Výkon', ['správní exekuce'], 'fA', ['nemusí nastat:', 'jen když povinnost', 'nikdo nesplnil', 'dobrovolně']]];
    let o = '';
    S.forEach(([h, s, c, n], i) => { const x = 10 + i * 153; o += card(x, 14, 128, 66, c, h, s); if (i < 4) o += line(x + 128, 47, x + 151, 47, 'ln', 'end'); o += rows(x + 64, 102, n, 'c sm'); });
    return svg(760, 164, o);
  };

  const prezkumSpravni = () => svg(760, 292,
    box(240, 10, 280, 46, 'fD', 'Přezkoumání správního rozhodnutí', 'zpravidla vyšší úřad vůči nižšímu') +
    line(380, 56, 380, 70, 'ln') + line(190, 70, 570, 70, 'ln') + line(190, 70, 190, 88, 'ln', 'end') + line(570, 70, 570, 88, 'ln', 'end') +
    box(20, 90, 340, 46, 'fW', 'Opravné prostředky', 'podává účastník') +
    box(400, 90, 340, 46, 'fA', 'Dozorčí prostředky', 'z moci úřední, účastník dá jen podnět') +
    text(20, 160, 'řádné (proti nepravomocnému):', 'sm bd') + text(20, 177, 'odvolání · rozklad · odpor', 'sm') +
    text(400, 160, 'přezkumné řízení', 'sm') + text(400, 177, 'obnova řízení zahájená úřadem', 'sm') +
    line(56, 186, 56, 208, 'ln', 'end') + card(20, 210, 340, 40, 'pd', 'Autoremedura (§ 87)', ['prvoinstanční úřad sám plně vyhoví odvolání']) +
    text(20, 274, 'mimořádné (proti pravomocnému):', 'sm bd') + text(234, 274, 'obnova řízení na žádost', 'sm'));

  // ---- Mezinárodní právo a EU ----
  const mpvMps = () => svg(760, 236,
    text(190, 20, 'MEZINÁRODNÍ PRÁVO VEŘEJNÉ', 'c bd tD') + text(570, 20, 'MEZINÁRODNÍ PRÁVO SOUKROMÉ', 'c bd tW') + line(380, 10, 380, 228, 'ln ds') +
    box(40, 50, 120, 44, 'fD', 'Stát A') + box(220, 50, 120, 44, 'fD', 'Stát B / OSN') + line(160, 72, 220, 72, 'lD', 'both') +
    text(190, 124, 'vztahy mezi státy a dalšími subjekty', 'c sm') + text(190, 142, 'prameny: smlouvy, obyčej, obecné zásady', 'c sm') + text(190, 160, 'jus cogens – zákaz agrese, genocidy, mučení', 'c sm') +
    text(190, 190, 'spor: jednání, arbitráž, MSD, sankce RB OSN', 'c sm mu') +
    box(410, 50, 130, 44, 'b', 'Český spotřebitel') + box(600, 50, 130, 44, 'b', 'Německý e-shop') + line(540, 72, 600, 72, 'lW', 'both') +
    text(570, 124, 'soukromý vztah s cizím prvkem', 'c sm') + text(570, 142, 'MPS určí: 1) příslušný soud (Brusel I bis)', 'c sm') + text(570, 160, '2) rozhodné právo (Řím I / Řím II)', 'c sm') + text(570, 178, '3) uznání a výkon cizího rozhodnutí', 'c sm') +
    text(570, 208, 'ČR: zákon 91/2012 Sb. + nařízení EU', 'c sm mu'));

  const pravoEU = () => svg(760, 306,
    card(20, 14, 340, 62, 'fA', 'Primární právo', ['Smlouva o EU · Smlouva o fungování EU', 'Listina základních práv EU · přístupové smlouvy']) +
    line(190, 76, 190, 104, 'ln', 'end') + text(200, 94, 'z něj vychází', 'sm mu') +
    card(20, 106, 340, 62, 'fW', 'Sekundární právo', ['nařízení · směrnice · rozhodnutí', 'doporučení a stanoviska']) +
    rows(20, 192, ['nařízení: platí ve všech státech přímo', 'směrnice: určí cíl, stát ji provede svým předpisem', 'doporučení, stanoviska: nezávazné']) +
    text(400, 26, 'ZÁSADY', 'sm bd') +
    box(400, 36, 165, 38, 'fD', 'přednost') + box(575, 36, 165, 38, 'fD', 'přímý účinek') +
    box(400, 84, 165, 38, 'b', 'loajalita') + box(575, 84, 165, 38, 'b', 'ekvivalence, efektivita') +
    text(400, 148, 'Přednost:', 'sm bd tD') + rows(400, 165, ['obecní úřad použije nařízení EU', 'i proti rozpornému českému zákonu']) +
    text(400, 207, 'Přímý účinek směrnice (jen vůči státu):', 'sm bd tD') + rows(400, 224, ['stát ji ve lhůtě neprovedl nebo provedl špatně', 'a ustanovení je bezpodmínečné a dostatečně', 'přesné; soukromý prodejce z ní povinnost nemá']) +
    line(20, 274, 740, 274, 'ln ds') + text(20, 296, 'Soudní ochrana: české soudy právo EU používají, Soudní dvůr EU drží jednotný výklad (předběžná otázka).', 'sm mu'));

  const zalobyEU = () => {
    const R = [
      ['čl. 267', 'Předběžná otázka', ['soud členského státu', '→ Soudní dvůr EU'], ['výklad: zpravidla se musí zeptat soud, proti jehož', 'rozhodnutí už není opravný prostředek', 'neplatnost aktu EU: bez dotazu o ní nesmí', 'rozhodnout žádný soud']],
      ['čl. 258–260', 'Nesplnění povinnosti', ['Komise nebo jiný stát', '→ členský stát'], ['nevyhoví-li stát rozsudku, hrozí mu', 'pokuta nebo penále']],
      ['čl. 263', 'Neplatnost aktu', ['státy, orgány EU, člověk', 'nebo firma → orgán EU'], ['člověk nebo firma jen proti aktu, který:', 'a) je jim určen, nebo', 'b) se jich dotýká bezprostředně a osobně, nebo', 'c) je obecný a nelegislativní, dotýká se jich bez-', '&#160;&#160;&#160;&#160;prostředně a nepotřebuje prováděcí opatření', 'lhůta 2 měsíce']],
      ['čl. 265', 'Nečinnost', ['státy, orgány EU, člověk', 'nebo firma → orgán EU'], ['nejdřív výzva; nezaujme-li orgán do 2 měsíců', 'postoj, jsou další 2 měsíce na žalobu']],
      ['čl. 268, 340', 'Náhrada škody', ['poškozený → EU'], ['závažné porušení normy, která chrání', 'jednotlivce, a příčinná souvislost']]
    ];
    let o = text(20, 20, 'ČLÁNEK SFEU', 'sm bd mu') + text(135, 20, 'ŘÍZENÍ', 'sm bd mu') + text(285, 20, 'KDO → PROTI KOMU', 'sm bd mu') + text(460, 20, 'PODMÍNKY', 'sm bd mu'), y = 30;
    R.forEach(([a, h, k, p], i) => {
      const n = Math.max(k.length, p.length), H = Math.max(38, n * 16 + 8), m = c => y + H / 2 + 4 - (c - 1) * 8;
      o += box(20, y, 100, H, i ? 'b' : 'fD', a) + text(135, m(1), h, 'sm bd') + rows(285, m(k.length), k, 'sm', 16) + rows(460, m(p.length), p, 'sm', 16);
      y += H + 10;
    });
    return svg(760, y + 24, o + text(20, y + 14, 'Poruší-li právo EU stát, třeba neprovede směrnici, žaluje se o škodu stát u vnitrostátního soudu (Francovich).', 'sm mu'));
  };

  // ---- Dědictví: pořadí titulů v řízení o pozůstalosti ----
  const poradiTitulu = () => {
    const S = [['1 Dědická smlouva', ['nejsilnější titul'], 'fD'], ['2 Závěť', ['co nepokrývá smlouva'], 'fE'], ['3 Zákon', ['zbytek, podle dědických tříd'], 'fW']];
    let o = '';
    S.forEach(([h, s, c], i) => { const x = 20 + i * 255; o += card(x, 12, 210, 50, c, h, s); if (i < 2) o += line(x + 210, 37, x + 253, 37, 'ln', 'end'); });
    o += text(20, 92, 'Tituly se mohou doplňovat. Příklad jedné pozůstalosti:', 'sm bd') +
      rect(20, 102, 360, 40, 'fD') + text(200, 127, '½ podle dědické smlouvy', 'c sm bd') + rect(380, 102, 180, 40, 'fE') + text(470, 127, '¼ podle závěti', 'c sm bd') + rect(560, 102, 180, 40, 'fW') + text(650, 127, '¼ ze zákona', 'c sm bd') +
      card(20, 162, 720, 52, 'pd', 'Odkaz není dědický titul', ['odkazovník jen žádá od dědice určitou věc nebo právo a za dluhy zůstavitele neodpovídá']);
    return svg(760, 224, o);
  };

  // ---- Újma × škoda × nemajetková újma ----
  const skodaUjma = () => svg(760, 300,
    rect(10, 10, 740, 210, 'pd') + text(380, 32, 'ÚJMA – každá ztráta, kterou člověk utrpí', 'c bd') +
    rect(26, 46, 444, 160, 'fD') + text(248, 68, 'ŠKODA = majetková újma', 'c bd tD') + text(248, 86, 'dá se vyčíslit v penězích; hradí se při splnění podmínek vždy', 'c sm mu') +
    card(40, 100, 200, 92, 'b', 'Skutečná škoda', ['o kolik se majetek zmenšil', 'oprava taxíku 30 000 Kč']) + card(256, 100, 200, 92, 'b', 'Ušlý zisk', ['o kolik majetek nepřibyl', '10 dnů bez jízd 20 000 Kč']) +
    rect(486, 46, 248, 160, 'fE') + text(610, 68, 'NEMAJETKOVÁ ÚJMA', 'c bd tE') + rows(610, 92, ['bolest, strach, čest,', 'soukromí, ztráta blízkého'], 'c sm') + rows(610, 144, ['hradí se, jen když to stanoví', 'zákon, nebo si to strany', 'ujednaly'], 'c sm mu') +
    line(248, 206, 248, 246, 'ln', 'end') + line(610, 206, 610, 246, 'ln', 'end') +
    box(26, 248, 444, 44, 'b', 'oprava nebo náhradní věc, v praxi většinou peníze') + box(486, 248, 248, 44, 'b', 'omluva nebo peníze'));

  // ---- Odpovědnost za škodu: rozhodovací postup ----
  const skodaPostup = () => {
    const Q = [['1 Porušil povinnost?', 'nebo jde o zákonnou výjimku (zvíře, provoz auta)', ['např. šlo o nutnou obranu', 'nebo krajní nouzi']], ['2 Vznikla újma?', 'majetková, nebo nemajetková', ['není co nahrazovat']], ['3 Vznikla právě kvůli tomu?', 'příčinná souvislost', ['stalo by se to', 'i bez něj']]];
    let o = rect(540, 12, 200, 218, 'b') + text(640, 34, 'ŠKŮDCE NEPLATÍ', 'c bd');
    Q.forEach(([h, s, r], i) => {
      const y = 12 + i * 80;
      o += box(20, y, 330, 54, 'b', h, s) + line(350, y + 32, 538, y + 32, 'ln', 'end') + text(444, y + 25, 'NE', 'c sm bd') + rows(640, y + (r.length > 1 ? 52 : 36) - (i === 2 ? 20 : 0), r, 'c sm mu') +
        line(185, y + 54, 185, y + 78, 'ln', 'end') + text(195, y + 71, 'ANO', 'sm bd');
    });
    o += box(20, 252, 330, 54, 'b', '4 Záleží na zavinění?', 'podle toho, o jaký případ jde') +
      line(185, 306, 185, 344, 'ln', 'end') + text(195, 329, 'ANO – obecné pravidlo', 'sm bd') + path('M350,279 H575 V344', 'ln', 'end') + text(585, 318, 'NE – zákonné', 'sm bd') + text(585, 334, 'výjimky', 'sm bd') +
      card(20, 346, 330, 72, 'fW', 'Subjektivní odpovědnost', ['porušil-li zákon, nedbalost se předpokládá;', 'škůdce musí dokázat, že škodu nezavinil']) +
      card(410, 346, 330, 72, 'fE', 'Objektivní odpovědnost', ['smlouva, provoz auta, zvíře, vada výrobku;', 'zprostí ho jen důvod ze zákona (liberace)']) +
      line(185, 418, 185, 454, 'ln', 'end') + text(195, 441, 'nedokázal', 'sm') + line(575, 418, 575, 454, 'ln', 'end') + text(585, 441, 'nedokázal', 'sm') +
      box(20, 456, 720, 46, 'fA', 'ŠKODU NAHRADÍ', 'kdo svou obranu dokáže, neplatí');
    return svg(760, 512, o);
  };

  // ---- Spoluvlastnictví: potřebné většiny (Anna 3/6, Cyril 1/6, Boris 2/6) ----
  const spoluvlVetsiny = () => {
    const P = [['Anna ½', 3, 'fD'], ['Cyril ⅙', 1, 'fE'], ['Boris ⅓', 2, 'fW']], U = 70, X0 = 300;
    const R = [
      ['Běžná správa', 'drobná oprava, pojištění', 'víc než ½', 3, 2, 'Anna s Cyrilem mají ⅔, to stačí. Anna sama má přesně ½, a to je málo.'],
      ['Významná záležitost', 'přestavba, změna účelu', 'aspoň ⅔', 4, 2, 'Anna s Cyrilem mají přesně ⅔, a to stačí. Anna s Borisem také.'],
      ['Zatížení celé věci', 'služebnost cesty pro souseda', 'všichni', 6, 3, 'Chybí-li souhlas jediného z nich, třeba Cyrila, rozhodnutí neprojde.']
    ];
    let o = text(20, 20, 'O CO JDE', 'sm bd mu') + text(X0, 20, 'KDO HLASUJE PRO (podle velikosti podílu)', 'sm bd mu');
    R.forEach(([h, s, t, n, k, e], i) => {
      const y = 62 + i * 104; let x = X0;
      o += text(20, y + 14, h, 'bd') + text(20, y + 32, s, 'sm mu');
      P.forEach(([p, w, c], j) => { o += rect(x, y, w * U, 38, j < k ? c : 'pd') + text(x + w * U / 2, y + 24, p, 'c sm' + (j < k ? ' bd' : ' mu')); x += w * U; });
      const m = X0 + n * U;
      o += line(m, y - 10, m, y + 46, 'lA') + text(m, y - 15, t, (n === 6 ? 'e' : 'c') + ' sm bd tA') + text(X0, y + 62, e, 'sm');
    });
    return svg(760, 344, o);
  };

  // ---- Trestní řízení: fáze a označení stíhané osoby ----
  const trestniRizeni = () => {
    const band = (x1, x2, c, s) => rect(x1, 78, x2 - x1, 40, c) + text((x1 + x2) / 2, 103, s, 'c bd');
    const ev = (n, x, arr, top = 70) => line(x, top, x, 142, 'lA') + `<circle cx="${x}" cy="152" r="10" class="fA"/>` + text(x, 156.5, n, 'c sm bd') + rows(x, 180, arr, 'c sm', 16);
    return svg(760, 264,
      box(20, 12, 320, 46, 'b', 'Přípravné řízení', 'policie, dozoruje státní zástupce') + box(360, 12, 255, 46, 'b', 'Řízení před soudem', 'hlavní líčení, odvolání') + box(635, 12, 105, 46, 'b', 'Výkon trestu') +
      band(20, 180, 'b', 'PODEZŘELÝ') + band(180, 500, 'fW', 'OBVINĚNÝ') + band(500, 625, 'fE', 'OBŽALOVANÝ') + band(625, 740, 'fA', 'ODSOUZENÝ') +
      ev(1, 180, ['zahájení trestního', 'stíhání (usnesení)']) + ev(2, 350, ['podání obžaloby,', 'označení se nemění'], 120) + ev(3, 500, ['nařízení', 'hlavního líčení']) + ev(4, 625, ['právní moc', 'odsouzení']) +
      path('M20,226 v8 H625 v-8') + text(322, 254, 'po celou tu dobu platí presumpce neviny', 'c sm bd'));
  };

  return { trestniRizeni, spoluvlVetsiny, skodaPostup, skodaUjma, soustavaSoudu, druhyRizeni, opravneCivil, verejnaSprava, obecKraj, spravniStadia, prezkumSpravni, mpvMps, pravoEU, zalobyEU, poradiTitulu, predpokladyDedeni, dedickeTridy, podily, sjmVyporadani, sjmRezimy, zivnostiStrom, zalozeniVznik, zivnostUrady, formyPodnikani, zavislaPrace, pracVztahy, kontrakt, koupeNemovitosti, lawPage, citation, legislativeProcess, publicPrivate, absRel, normDiagram, validityTimeline, powersDiagram, relationDiagram, factsDiagram, defectsDiagram, calendarDiagram, promlceniDiagram, nozBar, rulesOrder };
})();
