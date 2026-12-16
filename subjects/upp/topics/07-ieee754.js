registerTopic({
  id: 'ieee754', order: 7, icon: '🔬', title: 'Reálná čísla: pohyblivá řádová čárka (IEEE 754)', src: 'podklady', lec: [2], sem: [4], where: 'Přednáška 2 + Cvičení 4',
  summary: 'Formát IEEE 754 single (32 bitů): znaménko, exponent s posunutou nulou, mantisa; speciální hodnoty (nula, ∞, NaN, denormalizovaná čísla) a varianty přesnosti – s vypočtenými příklady.',
  vocab: [
    { w: 'Pohyblivá řádová čárka', x: 'Zápis reálného čísla jako $\\pm 1{,}m \\cdot 2^{e}$ (znaménko, mantisa, exponent).' },
    { w: 'Mantisa (m)', x: 'Desetinná část za úvodní „1,“ (ta se neukládá – skrytá jednička).' },
    { w: 'Exponent (e)', x: 'Mocnina dvojky; ukládá se s posunem: $e\' = e + 127$.' },
    { w: 'Kód s posunutou nulou', x: 'Exponent bez znaménka: k reálnému exponentu se přičte bias $2^{8 - 1} - 1 = 127$.' },
    { w: 'NaN', x: 'Not a Number – nedefinovaná hodnota (např. 0/0).' }
  ],
  key: [
    '<b>$x\'$ = ± 1,$m \\cdot 2^{e}$</b>; 32 bitů = <b>1 znaménko + 8 exponent + 23 mantisa</b>.',
    'Exponent $e \\in \\langle -126; 127\\rangle$, ukládá se jako <b>$e\' = e + 127$</b> (bias 127).',
    'Znaménko: <b>0 = nezáporné, 1 = záporné</b>.',
    '<b>Nula:</b> $e\' = 0$ a $m = 0$ · <b>∞:</b> $e\'$ = samé 1, $m = 0$ · <b>NaN:</b> $e\'$ = samé 1, $m \\ne 0$ · <b>denormalizovaná:</b> $e\' = 0$, $m \\ne 0$ (tvar 0,$m \\cdot 2^{e}$).',
    'Reálná čísla se ukládají <b>přibližně</b> – většina desetinných čísel (0,1) nemá konečný binární rozvoj.'
  ],
  sections: [
    { title: 'Formát čísla IEEE 754 (single)', blocks: [
      { t: 'p', x: 'Reálná čísla se v praxi velmi liší velikostí, od hmotnosti atomu po vzdálenost hvězd. Pevný počet desetinných míst by proto nestačil a používá se stejná myšlenka jako u vědeckého zápisu $6{,}02 \\cdot 10^{23}$: zvlášť se uloží platné číslice a zvlášť řád. Ve dvojkové soustavě je po normalizaci před čárkou vždy jednička, takže se nemusí ukládat a získá se jeden bit přesnosti navíc. Exponent se ukládá posunutý o 127, aby nebylo potřeba zvláštní znaménko. Cenou za velký rozsah je, že jsou čísla uložená jen přibližně.' },
      { t: 'def', term: 'Kódování', x: '32bitové kódové slovo $x\'$ reprezentuje reálné číslo ve tvaru <b>$x = \\pm 1{,}m \\cdot 2^{e}$</b>.', items: ['mantisa $m = \\sum_{i=1}^{23} a_{23 - i} \\cdot 2^{-i}$'] },
      { t: 'grid', head: ['Bit', '31', '30 … 23', '22 … 0'], rows: [
        ['Význam', 'znaménko (±)', 'exponent $e\'$ (8 bitů)', 'mantisa $m\'$ (23 bitů)'],
        ['Hodnota', '0 = +, 1 = −', '$e\' = e + 127$', 'bity za „1,“']
      ] },
      { t: 'svg', title: 'Rozložení 32 bitů', x: UPP.ieeeDiagram(), cap: 'Znaménkový bit (31), 8 bitů exponentu $e\'$ (30 … 23) a 23 bitů mantisy. Příklad $-6{,}5 = -1{,}101_{2} \\cdot 2^{2}$: znaménko 1, $e\' = 2 + 127 = 129 = 10000001$, mantisa 101 + nuly; hodnota $x = (-1)^{s} \\cdot (1 + m) \\cdot 2^{e\' - 127}$.' },
      { t: 'flow', title: 'Zakódování čísla', steps: [
        { h: 'Převeď do dvojkové', x: 'celá i desetinná část' },
        { h: 'Normalizuj', x: 'posuň čárku na tvar $1{,}m \\cdot 2^{e}$' },
        { h: 'Exponent', x: '$e\' = e + 127$ → 8 bitů' },
        { h: 'Složení', x: 'znaménko | $e\'$ | m (doplň nuly vpravo do 23 bitů)' }
      ] },
      { t: 'ex', x: '<b>−6,5:</b> $6{,}5 = 110{,}1_{2} = 1{,}101 \\cdot 2^{2}$. Znaménko 1; $e\' = 2 + 127 = 129 = 10000001$; $m = 101$ 0000 0000 0000 0000 0000. Výsledek <b>1 | 10000001 | 10100000000000000000000</b> = $\\boldsymbol{\\mathrm{C0D00000}}_{16}$.' },
      { t: 'ex', x: '<b>1,0:</b> $1_{10} = 1_{2} = 1{,}0_{2} \\cdot 2^{0}$. Znaménko <b>0</b>, $e = 0 \\to e\' = 0 + 127 = 127 = 01111111_{2}$, mantisa $m = 000\\dots 0$ → <b>0 | 01111111 | 000…0</b> → po čtveřicích <code>0011 1111 1000 0000 …</code> = $\\boldsymbol{\\mathrm{3F800000}}_{16}$.<br><b>10,0:</b> nejdřív převedeme $10_{10}$ do dvojkové soustavy: $10 = 8 + 2 = \\boldsymbol{1010_{2}}$. Posunutím čárky o 3 místa vlevo dostaneme normalizovaný tvar $\\boldsymbol{1{,}010_{2} \\cdot 2^{3}}$ (pozor: $1{,}01_{2}$ je <i>dvojkově</i>, tj. $1 + 0 \\cdot 2^{-1} + 1 \\cdot 2^{-2} = 1{,}25_{10}$, a kontrola $1{,}25 \\cdot 2^{3} = 1{,}25 \\cdot 8 = 10$). Znaménko <b>0</b>, $e = 3 \\to e\' = 3 + 127 = 130 = \\boldsymbol{10000010}_{2}$, mantisa za „1,“ je <b>01</b> doplněná 21 nulami → <b>0 | 10000010 | 01000000000000000000000</b> → po čtveřicích <code>0100 0001 0010 0000 …</code> = $\\boldsymbol{41200000}_{16}$.' },
      { t: 'widget', name: 'ieee', how: ['Do pole napiš číslo (nebo hexadecimální zápis), případně vyber předvolbu – bity i postup se hned přepočtou.', 'Bity jsou barevně rozlišené: <b>znaménko</b> (1) | <b>exponent $e\'$</b> (8) | <b>mantisa $m$</b> (23). Kliknutím na libovolný bit ho přepneš; nad bity jsou jejich pozice.', 'Pod bity najdeš rozdělení do <b>čtveřic bitů pro hexadecimální zápis</b>, <b>ruční postup kódování</b> krok za krokem i <b>dekódování</b> zpět do desítkové soustavy.'], sol: '$\\boldsymbol{-6{,}5} = -110{,}1_{2} = -1{,}101_{2} \\cdot 2^{2}$; $e\' = 2 + 127 = 129 = 10000001_{2}$; $m = 101$ doplněná nulami → <b>1 | 10000001 | 10100000000000000000000</b> = $\\boldsymbol{\\mathrm{C0D00000}}_{16}$.', title: 'Převodník IEEE 754 (32 bitů): číslo ↔ bity' },
      { t: 'tip', x: 'Dekódování: $x = (-1)^{s} \\cdot (1 + m) \\cdot 2^{e\' - 127}$.' }
    ] },
    { title: 'Speciální hodnoty', blocks: [
      { t: 'p', x: 'Krajní hodnoty exponentu $e\'$ (samé nuly a samé jedničky) si norma IEEE 754 vyhrazuje pro zvláštní případy, které nelze zapsat běžným normalizovaným tvarem $1{,}m \\cdot 2^{e}$ – patří sem nula, nekonečno, nedefinovaná hodnota NaN a velmi malá denormalizovaná čísla.' },
      { t: 'svg', title: 'Speciální hodnoty na ose čísel', x: UPP.ieeeSpecial(), cap: 'Význam určují exponent $e\'$ a mantisa m; znaménko jen rozlišuje +0 / −0 $a \\pm \\infty$ (u NaN je libovolné).' },
      { t: 'p', x: '<b>Nula</b> (+0 / −0) má $e\'$ i m ze samých nul. <b>Nekonečno</b> (±∞) má $e\'$ ze samých jedniček a $m = 0$. <b>NaN</b> (nedefinováno) má $e\'$ ze samých jedniček a <b>nenulovou</b> mantisu. <b>Velmi malá (denormalizovaná) čísla</b> mají $e\'$ ze samých nul a <b>nenulovou</b> mantisu, jejich tvar je ±0,$m \\cdot 2^{e}$.' },
      { t: 'p', x: 'Denormalizovaná čísla zaplňují mezeru mezi nulou a nejmenším normalizovaným číslem.' }
    ] },
    { title: 'Varianty přesnosti', blocks: [
      { t: 'p', x: 'Počet bitů se musí rozdělit mezi exponent a mantisu a každá část ovlivňuje něco jiného. Exponent určuje, jak velká a jak malá čísla jde zapsat, mantisa kolik platných číslic se zachová. U 32bitového formátu to je zhruba 7 desetinných číslic, u 64bitového 15 až 16. Větší formát je přesnější, ale zabere víc paměti a výpočet bývá pomalejší, a tak se volí podle úlohy.' },
      { t: 'grid', head: ['Formát (IEEE 754-2008)', 'binary16', 'binary32 (single)', 'binary64 (double)', 'binary128'], rows: [
        ['Šířka slova (bit)', '16', '32', '64', '128'],
        ['Znaménko (bit)', '1', '1', '1', '1'],
        ['Exponent (bit)', '5', '8', '11', '15'],
        ['Mantisa (bit)', '10', '23', '52', '112'],
        ['Max. exponent', '15', '127', '1 023', '16 383']
      ] },
      { t: 'tip', x: 'Součet bitů vždy vychází na šířku slova: $1 + 8 + 23 = 32$; $1 + 11 + 52 = 64$. Čím víc bitů mantisy, tím větší přesnost; čím víc bitů exponentu, tím větší rozsah.' }
    ] },
    { title: 'Příklady ze cvičení: desetinná část a dekódování', blocks: [
      { t: 'p', x: 'Celá a desetinná část se převádějí každá jinak. U desetinné se číslo násobí dvěma, protože násobení posune dvojkovou čárku o jedno místo doprava – a co přeteče před ni, je další cifra. Proces často neskončí: třeba 0,1 má ve dvojkové soustavě nekonečný periodický rozvoj, stejně jako má 1/3 nekonečný rozvoj v desítkové. Takové číslo se musí zaokrouhlit, a odtud pocházejí drobné odchylky ve výsledcích programů.' },
      { t: 'def', term: 'Převod desetinné části do dvojkové soustavy', x: 'Desetinnou část N <b>násobíme základem 2</b> a cifry zapisujeme zleva doprava:', items: ['výsledek <b>≥ 1</b> → zapíšeme na další pozici cifru <b>1</b> a <b>1 odečteme</b> (zbytek M)', 'výsledek &lt; 1 → zapíšeme <b>0</b> a nic neodečítáme', 'zbytek opět násobíme 2 a pokračujeme', 'končíme, když je zbytek nulový nebo když máme požadovaný počet míst'] },
      { t: 'ex', src: 'Cvičení 4', x: '<b>Uložte $x = -13{,}625$ ve formátu IEEE 754 (32 bitů).</b><br>Celá část: $13 = 1101_{2}$. Desetinná část 0,625: $0{,}625 \\cdot 2 = 1{,}25$ → <b>1</b> (zbytek 0,25) · $0{,}25 \\cdot 2 = 0{,}5$ → $\\boldsymbol{0} \\cdot 0{,}5 \\cdot 2 = 1{,}0$ → <b>1</b> (zbytek 0) → $0{,}101_{2}$. Tedy $13{,}625 = 1101{,}101_{2} = \\boldsymbol{1{,}101101 \\cdot 2^{3}} = 1{,}703125 \\cdot 2^{3}$.<br>Znaménko 1 (záporné); $e = 3$ → $e\' = 3 + 127 = 130 = \\boldsymbol{10000010}$; mantisa $m = 0{,}703125$ → 101101 + nuly = <b>10110100000000000000000</b>.<br>Výsledek: <b>1 | 10000010 | 10110100000000000000000</b> = 1100 0001 0101 1010 0000 … = $\\boldsymbol{\\mathrm{C15A0000}}_{16}$.' },
      { t: 'ex', src: 'Cvičení 4', x: '<b>Uložte $x = 2{,}5$.</b> $2{,}5 = 10{,}1_{2} = 1{,}01 \\cdot 2^{1} = 1{,}25 \\cdot 2^{1}$. Znaménko 0; $e\' = 1 + 127 = 128 = 10000000$; $m = 0{,}25 = 01$ + nuly → <b>0 | 10000000 | 01000000000000000000000</b> = 0100 0000 0010 0000 $\\dots = \\boldsymbol{40200000}_{16}$.' },
      { t: 'ex', src: 'Cvičení 4', x: '<b>Jaké číslo je uloženo v bitech 11000000111100000000000000000000?</b><br>Rozdělení: 1 | 10000001 | 11100000000000000000000. Znaménko 1 → záporné. $e\' = 10000001 = 129$ → $e = 129 - 127 = \\boldsymbol{2}$. Mantisa: $a_{1} = a_{2} = a_{3} = 1$ → $m = 2^{-1} + 2^{-2} + 2^{-3} = 0{,}5 + 0{,}25 + 0{,}125 = \\boldsymbol{0{,}875}$.<br>$x = -1{,}875 \\cdot 2^{2} = \\boldsymbol{-7{,}5}$ (hexadecimálně C0F00000).' },
      { t: 'tip', x: 'Hledáme exponent tak, aby mantisa 1,m ležela v intervalu <b>$\\langle 1; 2)$</b> (normalizovaný tvar): $13{,}625 = 1{,}703125 \\cdot 2^{3}$ (a ne $6{,}8125 \\cdot 2^{1}$); $2{,}5 = 1{,}25 \\cdot 2^{1}$.' }
    ] }
  ],
  mistakes: [
    'Zapomenout posun exponentu o <b>127</b> (ukládá se $e\'$, ne e).',
    'Do mantisy zapsat i úvodní jedničku – ta je skrytá („1,m“).',
    'Zaměnit nulu $(e\' = 0, m = 0)$ a denormalizované číslo $(e\' = 0, m \\ne 0)$ nebo ∞ a NaN (liší se mantisou).',
    'Myslet si, že reálná čísla se ukládají přesně – 0,1 nemá konečný binární rozvoj.'
  ],
  qa: [
    { q: 'Jaký má formát číslo IEEE 754 (32 bitů)?', a: '$x\' = \\pm 1$,$m \\cdot 2^{e}$: 1 bit znaménko (0 = +, 1 = −), 8 bitů exponent $e\' = e + 127$, 23 bitů mantisa.' },
    { q: 'Co je kód s posunutou nulou a proč se používá?', a: 'Exponent se ukládá jako $e\' = e + 127$, takže jde ukládat jako nezáporné číslo bez znaménka $(e \\in \\langle -126; 127\\rangle \\to e\' \\in \\langle 1; 254\\rangle)$.' },
    { q: 'Zakódujte číslo −6,5 do IEEE 754 single.', a: '$6{,}5 = 1{,}101 \\cdot 2^{2}$; $e\' = 129 = 10000001$; $m = 101\\ 000$…; znaménko $1 \\to 1$ 10000001 $10100000000000000000000 = \\mathrm{C0D00000}_{16}$.' },
    { q: 'Jak se kódují speciální hodnoty: nula, nekonečno, NaN?', a: 'Nula: $e\'$ samé nuly a $m = 0$. Nekonečno: $e\'$ samé jedničky a $m = 0$. NaN: $e\'$ samé jedničky a $m \\ne 0$. Znaménko u nuly a nekonečna rozlišuje +/−.' },
    { q: 'Co jsou denormalizovaná čísla?', a: 'Velmi malá čísla blízko nuly: $e\'$ = samé nuly a $m \\ne 0$; mají tvar ±0,$m \\cdot 2^{e}$.' },
    { q: 'Kolik bitů mají exponent a mantisa ve formátu double (binary64)?', a: '11 bitů exponent, 52 bitů mantisa, 1 bit znaménko; max. exponent 1 023.' },
    { q: 'Vyjmenujte varianty přesnosti IEEE 754-2008.', a: 'binary16 (16 b, exp. 5, mant. 10), binary32 / single (32 b, 8, 23), binary64 / double (64 b, 11, 52), binary128 (128 b, 15, 112).' },
    { q: 'Jak se převádí desetinná část čísla do dvojkové soustavy?', a: 'Opakovaným násobením 2: je-li výsledek ≥ 1, další cifra je 1 a odečte se 1, jinak cifra 0; končí se při nulovém zbytku nebo požadovaném počtu míst. $0{,}625 \\to 1$, 0, $1 \\to 0{,}101_{2}$.' },
    { q: 'Zakódujte −13,625 do IEEE 754 single.', a: '$13{,}625 = 1101{,}101_{2} = 1{,}101101 \\cdot 2^{3}$; $e\' = 130 = 10000010$; $m = 10110100$…0; znaménko $1 \\to \\mathrm{C15A0000}_{16}$.' },
    { q: 'Zakódujte 2,5 a dekódujte 11000000111100000000000000000000.', a: '$2{,}5 = 1{,}25 \\cdot 2^{1}$ → 0 10000000 0100…$0 = 40200000_{16}$. Druhé číslo: znaménko 1, $e\' = 129$ → $e = 2$, $m = 0{,}875$ → $-1{,}875 \\cdot 4 = -7{,}5$.' }
  ]
});
