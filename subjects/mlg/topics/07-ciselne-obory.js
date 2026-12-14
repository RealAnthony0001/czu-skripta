registerTopic({
  id: 'ciselne-obory', order: 7, icon: '🔢', title: 'Číselné obory, intervaly a komplexní čísla', src: 'podklady', lec: [4],
  where: 'Přednáška Množiny – Číselné obory + Cvičení 3 (úloha 1) + Doplněk ke cvičení z teorie množin (úlohy 4–6)',
  summary: 'ℕ ⊊ ℤ ⊊ ℚ ⊊ ℝ ⊊ ℂ, množinové operace s intervaly a počítání s komplexními čísly: sčítání, násobení, dělení, absolutní hodnota, kvadratická rovnice a goniometrický tvar.',
  vocab: [
    { w: 'ℕ, ℤ, ℚ, ℝ, ℂ', x: 'přirozená (zde <b>včetně 0</b>), celá, racionální, reálná a komplexní čísla' },
    { w: 'iracionální čísla 𝕀', x: '$\\mathbb{R} \\setminus \\mathbb{Q}$ – reálná čísla, která nejdou zapsat zlomkem $(\\sqrt{2}, \\pi)$' },
    { w: 'interval ⟨a, b)', x: 'všechna reálná $x$ s $a \\le x \\lt b$; lomená závorka = krajní bod patří, kulatá = nepatří' },
    { w: 'imaginární jednotka i', x: 'číslo s vlastností $i^{2} = -1$' },
    { w: 'komplexně sdružené číslo', x: 'k $a + bi$ je to $a - bi$; používá se při dělení' },
    { w: 'goniometrický tvar', x: '$z = |z|(\\cos \\varphi + i\\,\\sin \\varphi)$, kde $|z|$ je vzdálenost od 0 a $\\varphi$ úhel od kladné reálné osy' }
  ],
  key: [
    '<b>$\\mathbb{N} \\subsetneq \\mathbb{Z} \\subsetneq \\mathbb{Q} \\subsetneq \\mathbb{R} \\subsetneq \\mathbb{C}$</b>; v tomto předmětu $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$.',
    'S intervaly počítej na <b>číselné ose</b>: průnik = kde se překrývají, rozdíl = co z $A$ zbude po vyříznutí $B$ (pozor na krajní body).',
    '<b>$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$</b>; dělení: rozšiř zlomek <b>komplexně sdruženým</b> jmenovatelem.',
    '<b>$|a + bi| = \\sqrt{a^{2} + b^{2}}$</b>; kvadratická rovnice se záporným diskriminantem má kořeny <b>$\\frac{-b \\pm i\\sqrt{|D|}}{2a}$</b>.',
    'Goniometrický tvar: $r = |z|$, úhel $\\varphi$ podle kvadrantu, $z = r(\\cos \\varphi + i\\,\\sin \\varphi)$.'
  ],
  sections: [
    { title: 'Číselné obory', blocks: [
      { t: 'p', x: 'Číselné obory vznikaly postupně, pokaždé kvůli rovnici, která v dosavadním oboru neměla řešení. V přirozených číslech nejde vyřešit $x + 5 = 3$, proto přibyla záporná čísla. V celých číslech nejde $2x = 1$, proto přibyly zlomky. Žádný zlomek nemá druhou mocninu 2, proto jsou potřeba iracionální čísla, a protože druhá mocnina reálného čísla není nikdy záporná, pro rovnici $x^2 = -1$ přibyla čísla komplexní. Každý nový obor ten předchozí obsahuje, takže pravidla, která znáš, dál platí.' },
      { t: 'grid', head: ['Obor', 'Popis', 'Příklady'], rows: [
        ['$\\mathbb{N}$ přirozená', '$\\{0, 1, 2, 3, \\dots\\}$', '0, 7, 100'],
        ['$\\mathbb{Z}$ celá', '$\\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$', '−3, 0, 5'],
        ['$\\mathbb{Q}$ racionální', '$a/b$, kde a, $b \\in \\mathbb{Z}$, $b \\ne 0$', '$\\frac{1}{2}$, −0,25, 3'],
        ['$\\mathbb{R}$ reálná', 'odpovídají bodům číselné osy', '$\\sqrt{2}$, $\\pi$, −1,5'],
        ['$\\mathbb{I}$ iracionální', '$\\mathbb{R} \\setminus \\mathbb{Q}$', '$\\sqrt{2}$, $\\pi$, $e$'],
        ['$\\mathbb{C}$ komplexní', '$\\{a + b \\cdot i \\mid a, b \\in \\mathbb{R}, i^{2} = -1\\}$', 'i, $2 - 3i$']
      ] },
      { t: 'svg', title: 'Číselné obory jsou do sebe vnořené', x: MLG.ciselneObory(), cap: '$\\mathbb{N} \\subsetneq \\mathbb{Z} \\subsetneq \\mathbb{Q} \\subsetneq \\mathbb{R} \\subsetneq \\mathbb{C}$ – každý obor je podmnožinou dalšího; u každého jsou příklady čísel (0 patří do $\\mathbb{N}$, iracionální čísla $\\mathbb{I} = \\mathbb{R} \\setminus \\mathbb{Q}$).' },
      { t: 'warn', x: 'Nula patří v tomto předmětu do $\\mathbb{N}$ $(\\mathbb{N} = \\{0, 1, 2, \\dots\\})$. V jiných předmětech se $\\mathbb{N}$ někdy začíná jedničkou – vždy se drž definice z přednášky.' }
    ] },
    { title: 'Intervaly a operace s nimi', blocks: [
      { t: 'p', x: 'Interval je množina reálných čísel, takže na něj fungují všechny množinové operace. Lomená závorka ⟨ ⟩ znamená, že krajní bod do intervalu patří, kulatá ( ), že nepatří; u ∞ je závorka vždy kulatá.' },
      { t: 'ex', x: '<b>Příklad z přednášky:</b> $A = (-\\infty, -1) \\cup \\langle 2, 5\\rangle$, $B = \\langle -3, 0) \\cup (2, \\infty)$.<br>$A \\cup B = \\boldsymbol{(-\\infty, 0) \\cup \\langle 2, \\infty)}$ · $A \\cap B = \\boldsymbol{\\langle -3, -1) \\cup (2, 5\\rangle }$ · $A \\setminus B = \\boldsymbol{(-\\infty, -3) \\cup \\{2\\}}$ – bod 2 v $B$ není ($B$ začíná až za dvojkou), proto v rozdílu zůstane osamocený.' },
      { t: 'grid', head: ['Cvičení 3, úloha 1', '$A \\cup B$', '$A \\cap B$', '$A \\setminus B$'], rows: [
        ['(c) $A = (-\\infty, -5\\rangle \\cup (2, \\infty)$, $B = \\langle -7, 1)$', '$(-\\infty, 1) \\cup (2, \\infty)$', '$\\langle -7, -5\\rangle$', '$(-\\infty, -7) \\cup (2, \\infty)$'],
        ['(d) $A = \\langle -5, 1) \\cup \\langle 3, 8)$, $B = (-\\infty, -3\\rangle \\cup (3, \\infty)$', '$(-\\infty, 1) \\cup \\langle 3, \\infty)$', '$\\langle -5, -3\\rangle \\cup (3, 8)$', '$(-3, 1) \\cup \\{3\\}$'],
        ['(e) $A = (-4, 0) \\cup \\langle 2, 6\\rangle$, $B = (-\\infty, -3) \\cup \\{-1\\} \\cup \\{1\\}$', '$(-\\infty, 0) \\cup \\{1\\} \\cup \\langle 2, 6\\rangle$', '$(-4, -3) \\cup \\{-1\\}$', '$\\langle -3, -1) \\cup (-1, 0) \\cup \\langle 2, 6\\rangle$'],
        ['(g) $A$ = sudá celá, $B = \\{x \\in \\mathbb{Z}; x \\gt 17\\}$', '$\\{\\dots, 14, 16\\} \\cup \\{18, 19, 20, \\dots\\}$', '$\\{18, 20, 22, \\dots\\}$', '$\\{\\dots, 12, 14, 16\\}$']
      ] },
      { t: 'ex', x: '<b>Dělitelnost:</b> $A = \\{x \\in \\mathbb{Z} \\mid \\text{12 dělí x}\\}$, $B = \\{x \\in \\mathbb{Z} \\mid \\text{9 dělí x}\\}$. Číslo je v obou, právě když je dělitelné nejmenším společným násobkem 12 a 9, tedy <b>$A \\cap B = \\{x \\in \\mathbb{Z} \\mid \\text{36 dělí x}\\}$</b>.' },
      { t: 'tip', x: 'Nakresli si obě množiny nad sebe na číselnou osu a krajní body vyznač plným (patří) nebo prázdným (nepatří) kolečkem. Výsledek pak jen opíšeš.' }
    ] },
    { title: 'Komplexní čísla', blocks: [
      { t: 'p', x: 'Komplexní čísla přidávají k reálné ose druhý směr. Číslo $a + bi$ si představ jako bod v rovině: $a$ říká, jak daleko jít doprava, $b$ jak daleko nahoru. Počítá se s nimi jako s běžnými výrazy s proměnnou $i$, jen se každé $i^2$ nahradí číslem $-1$. Při dělení vadí $i$ ve jmenovateli, a proto se zlomek rozšíří komplexně sdruženým číslem – součin $(c + di)(c - di) = c^2 + d^2$ už je reálný.' },
      { t: 'p', x: 'Stejný bod jde popsat i jinak: vzdáleností od počátku a úhlem od kladné reálné osy. To je goniometrický tvar. Hodí se k násobení, protože vzdálenosti se násobí a úhly sčítají, kdežto algebraický tvar je pohodlnější pro sčítání.' },
      { t: 'def', term: 'Komplexní číslo', x: '$z = a + b \\cdot i$, kde a, $b \\in \\mathbb{R}$ a <b>$i^{2} = -1$</b>.', items: ['a je reálná část, $b$ imaginární část', 'komplexní číslo odpovídá bodu (a, $b$) v Gaussově rovině'] },
      { t: 'grid', head: ['Operace', 'Pravidlo', '$18 - i$ a $3 + 2i$ (přednáška)'], rows: [
        ['součet', 'sečti reálné a imaginární části zvlášť', '$21 + i$'],
        ['rozdíl', 'odečti části zvlášť', '$15 - 3i$'],
        ['součin', 'roznásob a nahraď $i^{2} = -1$', '$54 + 36i - 3i - 2i^{2} = \\boldsymbol{56 + 33i}$'],
        ['podíl', 'rozšiř komplexně sdruženým jmenovatelem $(3 - 2i)$', '$\\frac{52 - 39i}{13} = \\boldsymbol{4 - 3i}$']
      ] },
      { t: 'svg', title: 'Komplexní číslo v Gaussově rovině', x: MLG.komplexniRovina(), cap: '$|4 - 3i| = \\sqrt{16 + 9} = 5$; $w = 3\\sqrt{3} + 3i$ má velikost $\\sqrt{27 + 9} = 6$ a úhel $\\pi /6$.' },
      { t: 'ex', x: '<b>Absolutní hodnota:</b> $|-5| = \\boldsymbol{5}$, $|4 - 3i| = \\sqrt{4^{2} + 3^{2}} = \\boldsymbol{5}$, $|1 + i| = \\boldsymbol{\\sqrt{2}}$.' },
      { t: 'ex', x: '<b>Kvadratická rovnice $x^{2} + 6x + 25 = 0$:</b> $D = 36 - 100 = -64$, $\\sqrt{D} = 8i$, $x = \\frac{-6 \\pm 8i}{2} = \\boldsymbol{-3 \\pm 4i}$.' },
      { t: 'ex', x: '<b>Goniometrický tvar:</b> $3\\sqrt{3} + 3i$ má $|z| = \\sqrt{27 + 9} = 6$, $\\cos \\varphi = 3\\sqrt{3}/6 = \\sqrt{3}/2$, $\\sin \\varphi = \\frac{1}{2} \\Rightarrow \\varphi = \\pi /6$, tedy <b>$6(\\cos \\pi /6 + i\\,\\sin \\pi /6)$</b>. Naopak $\\sqrt{2}(\\cos 3\\pi /4 + i\\,\\sin 3\\pi /4) = \\sqrt{2}(-\\sqrt{2}/2 + i\\sqrt{2}/2) = \\boldsymbol{-1 + i}$.' },
      { t: 'ex', x: '<b>Průnik množin komplexních čísel:</b> $A$ = {a + ib | $a^{2} + b^{2} = 1$} (jednotková kružnice), $B$ = {a + ib | $a = 0$} (imaginární osa). $A \\cap B = \\boldsymbol{\\{i, -i\\}}$.' },
      { t: 'grid', head: ['Doplněk, úloha', 'Zadání', 'Výsledek'], rows: [
        ['4c', '$(2 - i) \\cdot (-3 + 4i)$', '$-2 + 11i$'],
        ['4d', '$(3 + 3i) \\cdot (-1 - 4i)$', '$9 - 15i$'],
        ['$4e$', '$(6 + i)$ : $(-2 + 3i)$', '$-9/13 - 20/13$ i'],
        ['4f', '$(-2 - 7i)$ : $(1 - i)$', '$5/2 - 9/2$ i'],
        ['5a–$d$', '$-3i$;  $-1 + i$;  $\\sqrt{3} - i$;  $-2 + \\sqrt{12}$ i', '$3(\\cos 3\\pi /2 + i\\,\\sin 3\\pi /2)$;  $\\sqrt{2}(\\cos 3\\pi /4 + i\\,\\sin 3\\pi /4)$;  $2(\\cos 11\\pi /6 + i\\,\\sin 11\\pi /6)$;  $4(\\cos 2\\pi /3 + i\\,\\sin 2\\pi /3)$'],
        ['6a–$d$', '$x^{2} + 2x + 2$;  $x^{2} - 6x + 13$;  $x^{2} - 10x + 50$;  $-x^{2} - 8x - 25$', '$-1 \\pm i$;  $3 \\pm 2i$;  $5 \\pm 5i$;  $-4 \\pm 3i$'],
        ['$6e$', '$-3x^{2} + 6x - 15 = 0$', '<b>$1 \\pm 2i$</b>'],
        ['6f', '$4x^{2} + 12x + 10 = 0$', '$-3/2 \\pm \\frac{1}{2}$ i']
      ] },
      { t: 'warn', x: 'Klíč k Doplňku uvádí u úlohy $6(e)$ výsledek $-1 \\pm 2i$, <b>správně je $1 \\pm 2i$</b>: po vydělení −3 vyjde $x^{2} - 2x + 5 = 0$, $D = 4 - 20 = -16$, $x = (2 \\pm 4i)/2 = 1 \\pm 2i$. Zkouška: $(1 + 2i)^{2} = -3 + 4i$, $-3(-3 + 4i) + 6(1 + 2i) - 15 = 9 - 12i + 6 + 12i - 15 = 0$.' },
      { t: 'tip', x: 'Úhel pro goniometrický tvar urči podle kvadrantu: nejdřív spočítej $r = |z|$, pak najdi $\\varphi$, pro které $\\cos \\varphi = a/r$ a $\\sin \\varphi = b/r$. Číslo $-1 + i$ leží ve 2. kvadrantu, proto $3\\pi /4$, ne $\\pi /4$.' }
    ] }
  ],
  mistakes: [
    'Zapomenout, že $0 \\in \\mathbb{N}$ (v tomto předmětu).',
    'U intervalů ztratit osamocený bod $(A \\setminus B = (-\\infty, -3) \\cup \\{2\\})$.',
    'Při násobení komplexních čísel zapomenout, že $i^{2} = -1$.',
    'Dělit komplexní čísla „po složkách“ místo rozšíření komplexně sdruženým číslem.',
    'U goniometrického tvaru vzít úhel z kalkulačky bez ohledu na kvadrant.'
  ],
  qa: [
    { q: 'Jaký vztah platí mezi číselnými obory?', a: '$\\mathbb{N} \\subsetneq \\mathbb{Z} \\subsetneq \\mathbb{Q} \\subsetneq \\mathbb{R} \\subsetneq \\mathbb{C}$; iracionální čísla jsou $\\mathbb{R} \\setminus \\mathbb{Q}$.' },
    { q: 'Kolik je $(18 - i)$ : $(3 + 2i)$?', a: '$4 - 3i$ (rozšíříme $3 - 2i$: $(52 - 39i)/13$).' },
    { q: 'Jaká je absolutní hodnota $4 - 3i$?', a: '$\\sqrt{16 + 9} = 5$.' },
    { q: 'Jaké kořeny má $x^{2} + 6x + 25 = 0$?', a: '$-3 \\pm 4i$.' },
    { q: 'Čemu se rovná $A \\cap B$ pro $A$ = násobky 12 a $B$ = násobky 9 v $\\mathbb{Z}$?', a: 'Násobky 36.' }
  ]
});
