// Widget ZPN (blok { t: 'widget', name: 'lhuty' }): počítání lhůt podle § 605–608 občanského zákoníku krok za krokem.
(() => {
  const DN = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
  const U = (y, m, d) => new Date(Date.UTC(y, m, d));
  const fmt = d => `${d.getUTCDate()}. ${d.getUTCMonth() + 1}. ${d.getUTCFullYear()} (${DN[d.getUTCDay()]})`;
  const add = (d, n) => U(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + n);
  const same = (a, b) => a.getTime() === b.getTime();
  // doplněno mimo podklady: státní svátky ČR (pevné + Velký pátek a Velikonoční pondělí podle výpočtu Velikonoc)
  const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return U(y, mo - 1, da); };
  const FIX = [[1, 1, 'Nový rok'], [5, 1, 'Svátek práce'], [5, 8, 'Den vítězství'], [7, 5, 'Cyril a Metoděj'], [7, 6, 'Jan Hus'], [9, 28, 'Den české státnosti'], [10, 28, 'Vznik Československa'], [11, 17, 'Den boje za svobodu'], [12, 24, 'Štědrý den'], [12, 25, '1. svátek vánoční'], [12, 26, '2. svátek vánoční']];
  const holiday = d => { const y = d.getUTCFullYear(), e = easter(y); const f = FIX.find(([m, dd]) => d.getUTCMonth() + 1 === m && d.getUTCDate() === dd); return f ? f[2] : same(d, add(e, 1)) ? 'Velikonoční pondělí' : same(d, add(e, -2)) ? 'Velký pátek' : null; };
  const off = d => d.getUTCDay() === 0 || d.getUTCDay() === 6 || !!holiday(d);
  const why = d => (d.getUTCDay() === 6 ? 'sobota' : d.getUTCDay() === 0 ? 'neděle' : 'svátek – ' + holiday(d));
  const addMonths = (d, n) => { const y = d.getUTCFullYear(), m = d.getUTCMonth() + n, last = U(y, m + 1, 0).getUTCDate(), day = d.getUTCDate(); return { date: U(y, m, Math.min(day, last)), clamped: day > last }; };

  WG.reg('lhuty', root => WG.app(root, {
    state: { d: '2024-10-20', n: 8, u: 'd', k: 'l', half: false, hrs: false, t: '14:30' },
    top: ui => `${WG.lbl('Rozhodná skutečnost:')}<input type="date" data-in="d" class="qw-in" value="${ui.d}">${WG.sel('k', [['l', 'lhůta'], ['d', 'doba']], ui.k)}${WG.num('n', ui.n, 1, 999)}${WG.sel('u', [['d', 'dnů'], ['w', 'týdnů'], ['m', 'měsíců'], ['y', 'let'], ['h', 'hodin']], ui.u)}${ui.u === 'm' ? `<label style="font-size:13px"><input type="checkbox" data-in="half" ${ui.half ? 'checked' : ''}> + polovina měsíce (15 dnů)</label>` : ''}${ui.u === 'h' ? WG.lbl('od času:') + WG.txt('t', ui.t, '14:30', 6) : ''}
      <div class="qw-row" style="width:100%">${WG.lbl('Příklady ze skript:')}${[['20. 10. 2024 + lhůta 8 dnů', '2024-10-20', 8, 'd', 'l'], ['31. 1. 2024 + doba 13 měsíců', '2024-01-31', 13, 'm', 'd'], ['31. 3. 2024 + lhůta 1 měsíc', '2024-03-31', 1, 'm', 'l'], ['5. 3. 2024 + lhůta 2 týdny', '2024-03-05', 2, 'w', 'l'], ['5. 3. 2024 14:30 + doba 48 hodin', '2024-03-05', 48, 'h', 'd']].map(([l, d, n, u, k]) => WG.btn('pre', l, false, `data-d="${d}" data-n="${n}" data-u="${u}" data-k="${k}"`)).join('')}</div>`,
    act: (ui, a, d) => { if (a === 'pre') { ui.d = d.d; ui.n = +d.n; ui.u = d.u; ui.k = d.k; ui.half = false; ui.step = 0; } },
    input: ui => { ui.step = 0; },
    steps: ui => {
      const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(ui.d || ''), n = Math.trunc(ui.n), doba = ui.k === 'd';
      const unit = { d: ['den', 'dny', 'dnů'], w: ['týden', 'týdny', 'týdnů'], m: ['měsíc', 'měsíce', 'měsíců'], y: ['rok', 'roky', 'let'], h: ['hodina', 'hodiny', 'hodin'] }[ui.u][n === 1 ? 0 : n < 5 ? 1 : 2];
      // 1. pád, 2. pád, začátek věty
      const [W, G, C] = doba ? ['doba', 'doby', 'Doba'] : ['lhůta', 'lhůty', 'Lhůta'];
      if (!m || !(n >= 1)) return [{ title: '', view: WG.note('Zadej platné datum a kladný počet.', 'bad') }];
      const D = U(+m[1], +m[2] - 1, +m[3]);
      const S = [{ title: 'Rozhodná skutečnost', what: `Událost, od které se ${W} počítá, nastala ${fmt(D)}.`, why: 'Každý výpočet začíná tím, že najdeme rozhodnou skutečnost (podání, doručení, vznik pohledávky).', change: `Začátek počítání: ${fmt(D)}`, view: `<div class="qw-big">${fmt(D)}</div>` }];
      if (ui.u === 'h') {
        const t = /^(\d{1,2}):(\d\d)$/.exec(ui.t.trim()); if (!t) return [{ title: '', view: WG.note('Zadej čas ve tvaru 14:30.', 'bad') }];
        const st = Date.UTC(+m[1], +m[2] - 1, +m[3], +t[1], +t[2]), en = new Date(st + n * 3600000), p = x => String(x).padStart(2, '0');
        S.push({ title: `§ 608: ${W} v hodinách`, what: `${C} určená v hodinách se počítá <b>od okamžiku, kdy začne, do okamžiku, kdy skončí</b>: ${n} ${unit} od ${fmt(D)} ${ui.t}.`, why: '48 hodin tedy není totéž co dva dny a začátek se neposouvá na další den.', change: `Konec: ${en.getUTCDate()}. ${en.getUTCMonth() + 1}. ${en.getUTCFullYear()} v ${p(en.getUTCHours())}:${p(en.getUTCMinutes())}`, view: `<div class="qw-big">${n} h → ${en.getUTCDate()}. ${en.getUTCMonth() + 1}. ${en.getUTCFullYear()} ${p(en.getUTCHours())}:${p(en.getUTCMinutes())}</div>` });
        return S;
      }
      const first = add(D, 1);
      S.push({ title: `§ 605 odst. 1: začátek ${G}`, what: `${C} počíná dnem, který následuje po rozhodné skutečnosti: ${fmt(first)}.`, why: `Den události se do ${G} nezapočítává.`, change: `První den ${G}: ${fmt(first)}`, view: `<div class="qw-big">${fmt(first)}</div>` });
      let end, expl, clamp = false;
      if (ui.u === 'd') { end = add(D, n); expl = `${C} ${n} ${unit} začala ${fmt(first)}, ${n}. den ${G} je ${fmt(end)}.`; }
      else if (ui.u === 'w') { end = add(D, 7 * n); expl = `Konec ${G} podle týdnů připadá na den, který se pojmenováním shoduje s dnem rozhodné skutečnosti (${DN[D.getUTCDay()]}): ${n} × 7 dní později.`; }
      else if (ui.u === 'y') { const r = addMonths(D, 12 * n); end = r.date; clamp = r.clamped; expl = `Konec ${G} podle let připadá na den shodného čísla a měsíce.${clamp ? ' Takový den v měsíci není (29. 2.), připadne konec na poslední den měsíce.' : ''}`; }
      else { const r = addMonths(D, n); end = r.date; clamp = r.clamped; expl = `Konec ${G} podle měsíců připadá na den shodného čísla (${D.getUTCDate()}.) o ${n} ${unit} později.${clamp ? ' Takový den v posledním měsíci není, proto připadne konec na <b>poslední den měsíce</b> (§ 605 odst. 2).' : ''}`;
        if (ui.half) { end = add(end, 15); expl += ` Polovinou měsíce se rozumí 15 dnů a část měsíce se počítá <b>naposled</b> (§ 606): ${fmt(end)}.`; } }
      S.push({ title: ui.u === 'd' ? `Konec ${G} ve dnech` : `Konec ${G} podle jednotky`, what: expl, why: ui.u === 'd' ? 'Počítání ve dnech: první den je den po události, poslední den je N-tý den.' : 'Konec připadá na den shodný s rozhodnou skutečností, nikoli na „nejbližší stejné číslo“.', change: `Vypočtený konec: ${fmt(end)}`, view: `<div class="qw-big">${fmt(end)}</div>` });
      let fin = end; const path = [];
      if (!doba) while (off(fin)) { path.push(`${fmt(fin)} – ${why(fin)}`); fin = add(fin, 1); }
      if (doba) S.push({ title: 'Doba se neposouvá', what: off(end) ? `Konec ${fmt(end)} je ${why(end)}, doba přesto skončí právě v tento den.` : `Doba skončí ${fmt(end)}.`, why: '§ 607 posouvá na pracovní den jen konec lhůty, protože v ní máš něco vyřídit. Doba uplyne sama, třeba nájem na rok.', change: 'Bez posunu.', view: `<div class="qw-big">${fmt(fin)}</div>` });
      else S.push({ title: path.length ? '§ 607: konec lhůty vychází na volný den' : '§ 607: konec lhůty je pracovní den', what: path.length ? `Konec ${fmt(end)} je ${why(end)}. Posledním dnem lhůty je nejblíže následující pracovní den.` : `${fmt(end)} je pracovní den, nic se neposouvá.`, why: 'Neplatí pro konkrétně určený termín plnění, jen pro lhůty.', change: path.length ? `Posun: ${path.join(' → ')} → <b>${fmt(fin)}</b>` : 'Bez posunu.', view: `<div class="qw-big">${fmt(fin)}</div><p class="mu" style="font-size:13px">Svátky (doplněno mimo podklady): pevné státní svátky ČR a Velký pátek a Velikonoční pondělí.</p>` });
      S.push({ title: 'Výsledek', what: `${C} ${n} ${unit}${ui.half ? ' a půl měsíce' : ''} od ${fmt(D)} končí <b>${fmt(fin)}</b>.`, why: `Kontrola postupu: rozhodná skutečnost → začátek dnem následujícím → vypočtený konec${doba ? '' : ' → posun na pracovní den'}.`, change: `Poslední den ${G}: ${fmt(fin)}`, view: `<div class="qw-big">${fmt(fin)}</div>` });
      return S;
    }
  }));
})();

// Widget ZPN (blok { t: 'widget', name: 'dedeni' }): dědické podíly ze zákona, třídy 1–4 (§ 1635–1638 OZ) krok za krokem.
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const fr = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  const F = ([n, d]) => (d === 1 ? String(n) : `${n}/${d}`);
  const C = ['fD', 'fW', 'fE', 'fA', 'b'];
  // čistý výpočet: vrací { cls, heirs: [[popisek, [čitatel, jmenovatel]]], note }
  const spocti = ({ m, d, r, s, b, p }) => {
    const list = (arr) => arr.flatMap(([l, k]) => Array.from({ length: k }, (_, i) => (k > 1 ? `${l} ${i + 1}` : l)));
    if (d > 0) { const H = list([['manžel', m ? 1 : 0], ['dítě', d]]), n = H.length; return { cls: 1, heirs: H.map(h => [h, fr(1, n)]), note: `Dědí ${n} osob(y), každá stejným dílem 1/${n}.` }; }
    if (m || r > 0) {
      const O = list([['rodič', r], ['spolužijící', s]]), n = O.length + (m ? 1 : 0);
      if (m && n > 2) return { cls: 2, heirs: [['manžel', [1, 2]], ...O.map(h => [h, fr(1, 2 * O.length)])], note: `Stejný díl by byl 1/${n}, tj. méně než polovina. Manžel proto dostane 1/2 a zbylou 1/2 si ${O.length} ostatní dědic(ové) rozdělí rovným dílem.` };
      const H = [...(m ? ['manžel'] : []), ...O]; return { cls: 2, heirs: H.map(h => [h, fr(1, H.length)]), note: m ? `Stejný díl 1/${n} je nejméně polovina, pravidlo o manželovi nic nemění.` : 'Manžel nedědí, ostatní dědí stejným dílem.' };
    }
    if (b + s > 0) { const H = list([['sourozenec', b], ['spolužijící', s]]); return { cls: 3, heirs: H.map(h => [h, fr(1, H.length)]), note: `Stejným dílem 1/${H.length}.` }; }
    if (p > 0) { const H = list([['prarodič', p]]); return { cls: 4, heirs: H.map(h => [h, fr(1, H.length)]), note: `Stejným dílem 1/${H.length}.` }; }
    return { cls: 0, heirs: [], note: 'V třídách 1–4 nedědí nikdo: na řadu přijde 5. a 6. třída (§ 1639, 1640), a nedědí-li ani tam nikdo, připadne pozůstalost státu (odúmrť).' };
  };
  const bar = heirs => (heirs.length <= 6
    ? WG.svg(ZPN.podily('Podíly na pozůstalosti', heirs.map(([l, f], i) => [l, f[0], f[1], C[i % C.length]])))
    : WG.tbl(['Dědic', 'Podíl'], heirs.map(([l, f]) => [l, F(f)])));
  const PRE = [
    ['Paní E. – bezdětné, oba rodiče', { m: true, d: 0, r: 2, s: 0, b: 0, p: 0 }],
    ['3 děti, 1 vyděděné (bez dětí)', { m: true, d: 2, r: 2, s: 0, b: 0, p: 0 }],
    ['Bezdětné + tetička ze společné domácnosti', { m: true, d: 0, r: 2, s: 1, b: 0, p: 0 }],
    ['Manžel + 3 děti', { m: true, d: 3, r: 0, s: 0, b: 0, p: 0 }]
  ];
  WG.reg('dedeni', root => WG.app(root, {
    state: { ...PRE[0][1] },
    top: ui => `<label style="font-size:13px"><input type="checkbox" data-in="m" ${ui.m ? 'checked' : ''}> manžel(ka)</label>${WG.lbl('dědící děti')}${WG.num('d', ui.d, 0, 9)}${WG.lbl('rodiče')}${WG.num('r', ui.r, 0, 2)}${WG.lbl('spolužijící*')}${WG.num('s', ui.s, 0, 5)}${WG.lbl('sourozenci')}${WG.num('b', ui.b, 0, 9)}${WG.lbl('prarodiče')}${WG.num('p', ui.p, 0, 4)}
      <div class="qw-row" style="width:100%">${WG.lbl('Příklady ze semináře:')}${PRE.map(([l], i) => WG.btn('pre', l, false, `data-i="${i}"`)).join('')}</div>`,
    act: (ui, a, d) => { if (a === 'pre') { Object.assign(ui, PRE[+d.i][1]); ui.step = 0; } },
    input: ui => { ui.step = 0; },
    steps: ui => {
      const v = { m: !!ui.m, d: Math.max(0, Math.trunc(ui.d) || 0), r: Math.min(2, Math.max(0, Math.trunc(ui.r) || 0)), s: Math.max(0, Math.trunc(ui.s) || 0), b: Math.max(0, Math.trunc(ui.b) || 0), p: Math.min(4, Math.max(0, Math.trunc(ui.p) || 0)) };
      const R = spocti(v), who = [v.m && 'manžel', v.d && `${v.d} dítě/děti`, v.r && `${v.r} rodič(e)`, v.s && `${v.s} spolužijící`, v.b && `${v.b} sourozenec/ci`, v.p && `${v.p} prarodič(e)`].filter(Boolean).join(', ') || 'nikdo';
      const S = [{ title: 'Kdo zůstavitele přežil', what: `Zadaní pozůstalí: ${who}.`, why: 'Závěť ani dědická smlouva nejsou – dědí se ze zákona (§ 1635 an.).', change: 'Hledá se první třída, ve které někdo dědí.', view: WG.note('* spolužijící = žil se zůstavitelem nejméně 1 rok před smrtí ve společné domácnosti a pečoval o ni nebo byl odkázán výživou na zůstavitele.') }];
      const T = [[1, 'děti a manžel (§ 1635)', v.d > 0], [2, 'manžel, rodiče, spolužijící (§ 1636) – jen když nedědí potomci', !v.d && (v.m || v.r > 0)], [3, 'sourozenci, spolužijící (§ 1637) – jen když nedědí manžel ani rodiče', !v.d && !v.m && !v.r && v.b + v.s > 0], [4, 'prarodiče (§ 1638)', !v.d && !v.m && !v.r && !v.b && !v.s && v.p > 0]];
      for (const [k, h, ok] of T) {
        if (k > (R.cls || 4)) break;
        S.push({ title: `${k}. třída?`, what: `${k}. třída: ${h}. ${ok ? '<b>Někdo z ní dědí → dědí se v této třídě.</b>' : 'Nikdo z ní nedědí → pokračuje se další třídou.'}`, why: 'Třídy se navzájem vylučují: bližší třída vylučuje vzdálenější.' + (k === 1 && !ok && v.s ? ' Spolužijící osoby v 1. třídě nedědí.' : ''), change: ok ? `Dědí ${k}. třída.` : `${k}. třída přeskočena.`, view: `<div class="qw-big">${k}. třída: ${ok ? 'ANO' : 'ne'}</div>` });
      }
      S.push({ title: R.cls ? 'Rozdělení podílů' : 'Nikdo v třídách 1–4', what: R.note, why: R.cls === 2 ? '§ 1636 odst. 2: dědici druhé třídy dědí stejným dílem, manžel však vždy nejméně polovinu.' : R.cls ? 'Dědici téže třídy dědí stejným dílem.' : 'Kalkulačka počítá jen třídy 1–4.', change: R.heirs.map(([l, f]) => `${l}: <b>${F(f)}</b>`).join(' · ') || '—', view: R.cls ? bar(R.heirs) : WG.note(R.note) });
      return S;
    }
  }));
})();
