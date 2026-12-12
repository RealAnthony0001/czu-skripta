registerTopic({
  id: 'zobrazeni', order: 9, icon: '🎯', title: 'Zobrazení, inverzní relace a mohutnost množin', src: 'podklady', lec: [5],
  where: 'Přednáška Relace a zobrazení (Čermák, Hora) + Cvičení 3 (úloha 11) + Doplněk ke cvičení z teorie množin (úlohy 2–3)',
  summary: 'Kdy je relace zobrazení (funkce), co znamená prosté, „na“ a bijekce, jak najít inverzní funkci a jak se porovnává velikost (mohutnost) nekonečných množin.',
  vocab: [
    { w: 'zobrazení F: A → B', x: 'relace, ve které má každý prvek <b>nejvýš jeden</b> obraz: $(x, y) \\in F \\land (x, z) \\in F \\Rightarrow y = z$' },
    { w: 'D(F), H(F)', x: 'definiční obor (prvky, které obraz mají) a obor hodnot (všechny obrazy)' },
    { w: 'prosté (injektivní)', x: 'různé prvky mají různé obrazy: $F(x) = F(y) \\Rightarrow x = y$' },
    { w: '„na“ (surjektivní)', x: 'každý prvek $B$ je obrazem nějakého prvku $A$' },
    { w: 'bijekce', x: 'zobrazení $A$ do $B$ $(D(F) = A)$, které je prosté i „na“ – vzájemně jednoznačné' },
    { w: 'mohutnost |A|', x: '„velikost“ množiny; u konečné množiny počet prvků' },
    { w: 'spočetná množina', x: 'konečná, nebo v bijekci s $\\mathbb{N}$ (dá se seřadit do posloupnosti)' }
  ],
  key: [
    'Zobrazení = relace, kde z každého $x$ vede <b>nejvýš jedna</b> šipka. „Zobrazení <b>do</b> $B$“ navíc vyžaduje $D(F) = A$.',
    '<b>Prosté:</b> do každého $y$ vede nejvýš jedna šipka. <b>Na:</b> do každého $y$ vede aspoň jedna. <b>Bijekce:</b> přesně jedna.',
    'Inverzní relace $F^{-1}$ obrací dvojice; je to zobrazení, <b>právě když $F$ je prosté</b>.',
    'Inverzní funkci najdeš tak, že v $y = f(x)$ <b>vyjádříš $x$</b> a prohodíš role; $D$ a $H$ se prohodí.',
    '$|\\mathbb{N}| = |\\mathbb{Z}| = |\\mathbb{Q}|$ (spočetné), ale $\\mathbb{R}$ je <b>nespočetná</b>; pro každou množinu $|A| \\lt |P(A)|$.'
  ],
  sections: [
    { title: 'Zobrazení', blocks: [
      { t: 'p', x: 'Zobrazení je relace, u které se dá mluvit o „výsledku“: zadáš prvek a dostaneš nejvýš jednu odpověď. Proto se zakazuje, aby z jednoho prvku vedly dvě šipky – u vztahu „datum narození člověka“ je odpověď jednoznačná, u vztahu „kamarád člověka“ ne. Opačný směr definice neomezuje, do jednoho prvku může vést šipek kolik chce: mnoho lidí se narodilo ve stejný den. Běžná funkce $y = f(x)$ je zobrazení mezi číselnými množinami.' },
      { t: 'def', term: 'Zobrazení z A do B', x: 'Relace $F$ na množinách $A$ a $B$ taková, že $(\\forall x \\in A)(\\forall y, z \\in B)\\,((x, y) \\in F \\land (x, z) \\in F \\Rightarrow y = z)$.', items: ['obraz prvku $x$ značíme $F(x)$', 'je-li navíc $D(F) = A$, mluvíme o zobrazení <b>$A$ do $B$</b> (bez „z“)', 'zobrazení množiny $A$ do $\\mathbb{R}$ se nazývá (reálná) <b>funkce</b>'] },
      { t: 'svg', title: 'Typy zobrazení', x: MLG.zobrazeniTypy(), cap: 'Čtyři šipkové diagramy $A \\to B$: není zobrazení (a má dva obrazy), prosté (ne na), na (ne prosté) a bijekce (prosté i na – páry 1 : 1).' },
      { t: 'ex', x: '<b>Disponent účtu</b> ($k\\,D\\,u$ ⇔ $k$ je disponentem účtu u) <b>není zobrazení</b> – jeden klient může disponovat více účty.' },
      { t: 'grid', head: ['Relace (přednáška)', 'Zobrazení?', 'Proč'], rows: [
        ['$\\{(x, y) \\mid 2y = x\\}$ na $\\mathbb{Z}$', 'ano', '$y = x/2$ je nejvýš jedno; obraz mají jen sudá $x$'],
        ['$\\{(x, y) \\mid \\text{x dělí y}\\}$ na $\\mathbb{Z}$', 'ne', '2 dělí 2 i 4 – dva obrazy'],
        ['$\\{(x, y) \\mid y = x^{2}\\}$ na $\\mathbb{R}$', 'ano', 'každé $x$ má právě jedno $x^{2}$'],
        ['$\\{(x, y) \\mid x = y^{2}\\}$ na $\\mathbb{R}$', 'ne', 'pro $x = 4$ je $y = 2$ i $y = -2$'],
        ['$\\{(x, y) \\mid x^{2} + y^{2} = 1\\}$ na $\\mathbb{R}$', 'ne', 'kružnice: $x = 0$ má $y = \\pm 1$']
      ] },
      { t: 'tip', x: 'Nakresli si graf relace v rovině: zobrazení to je, když každá svislá přímka protne graf <b>nejvýš jednou</b>.' }
    ] },
    { title: 'Prosté zobrazení, zobrazení „na“ a bijekce', blocks: [
      { t: 'p', x: 'Definice zobrazení hlídá jen šipky, které z prvků vycházejí. Tyto tři pojmy se dívají na druhou stranu, tedy kolik šipek končí v prvcích množiny $B$: prosté znamená nejvýš jednu, „na“ aspoň jednu a bijekce přesně jednu. Vlastnost „na“ přitom závisí na tom, jakou množinu $B$ zvolíme. Funkce $x^2$ není na $\\mathbb{R}$, protože záporná čísla nikdy nevyjdou, ale na množinu nezáporných čísel už je. Bijekce spáruje prvky obou množin beze zbytku, a proto se dá obrátit.' },
      { t: 'def', term: 'Prosté (injektivní)', x: '$(\\forall x, y \\in A)\\,F(x) = F(y) \\Rightarrow x = y$.' },
      { t: 'def', term: 'Na (surjektivní)', x: '$(\\forall y \\in B)(\\exists x \\in A)\\,F(x) = y$.' },
      { t: 'def', term: 'Bijekce (vzájemně jednoznačné)', x: '$D(F) = A$, $F$ je prosté a zobrazuje $A$ na $B$.' },
      { t: 'grid', head: ['Zobrazení $\\mathbb{R} \\to \\mathbb{R}$ (přednáška)', 'Prosté', 'Na', 'Bijekce'], rows: [
        ['$y = x^{2}$', 'ne $(f(-1) = f(1))$', 'ne (záporná čísla nejsou obrazem)', 'ne'],
        ['$y = x^{3}$', 'ano', 'ano', '<b>ano</b>'],
        ['$y = \\log x$', 'ano', 'ano (log nabývá všech reálných hodnot)', 'ne – $D = (0, \\infty) \\ne \\mathbb{R}$']
      ] },
      { t: 'grid', head: ['Relace na $\\mathbb{R}$ (Doplněk, úloha 2)', 'Výsledek'], rows: [
        ['$2x + 3y = 5$', 'bijekce; inverze $2y + 3x = 5$'],
        ['$2x^{2} + 3y^{2} = 5^{2}$', 'není zobrazení (elipsa)'],
        ['$2x + 3y^{2} = 5$', 'není zobrazení $(y = \\pm \\dots)$'],
        ['$2x + 3y^{3} = 5$', 'bijekce; inverze $2y + 3x^{3} = 5$'],
        ['$2x^{2} + 3y = 5$', 'zobrazení, není prosté ani na'],
        ['$2^{x} + 3^{y} = 5$', 'prosté, není na; inverze $2^{y} + 3^{x} = 5$']
      ] },
      { t: 'grid', head: ['Cvičení 3, úloha 11 (na $\\{r, s, t, u\\}$ a $\\{5, 6, 7\\}$)', 'Výsledek'], rows: [
        ['$R_{1} = \\{(r, 7), (t, 5), (u, 5), (s, 6)\\}$', 'surjektivní zobrazení (5 má dva vzory)'],
        ['$R_{2} = \\{(t, 6), (r, 5), (u, 7)\\}$', 'prosté a na; inverze $\\{(6, t), (5, r), (7, u)\\}$ je zobrazení'],
        ['$R_{3} = \\{(s, 6), (t, 5), (r, 7), (s, 7)\\}$', 'není zobrazení (s má dva obrazy)'],
        ['$R_{4} = \\{(r, 6), (s, 5), (u, 6)\\}$', 'zobrazení, ani prosté, ani na']
      ] }
    ] },
    { title: 'Inverzní relace a inverzní funkce', blocks: [
      { t: 'p', x: 'Inverze odpovídá na obrácenou otázku: znám výsledek, z čeho vznikl? Relaci lze obrátit vždy, prostě se otočí všechny šipky. Aby ale výsledek byl zase funkce, nesmí do žádného prvku vést dvě šipky – jinak by z něj po otočení vedly dvě a odpověď by nebyla jednoznačná. Proto jde invertovat jen prostá funkce. Například $x^2$ na celém $\\mathbb{R}$ inverzi nemá, protože číslo 4 vzniklo z 2 i z $-2$; pomůže omezit se na $x \\ge 0$.' },
      { t: 'def', term: 'Inverzní relace', x: '$R^{-1} = \\{(y, x) \\in B \\times A \\mid (x, y) \\in R\\}$, tj. $x$ $R^{-1}$ $y \\Leftrightarrow y$ $R$ $x$.', items: ['<b>věta:</b> inverzní relace k zobrazení $F$ je zobrazení, právě když je $F$ prosté'] },
      { t: 'flow', title: 'Jak najít inverzní funkci', steps: [
        { h: 'Ověř, že $f$ je prostá', x: 'jinak inverzní funkce neexistuje (jen inverzní relace)' },
        { h: 'Z rovnice $y = f(x)$ vyjádři $x$', x: 'běžné algebraické úpravy, logaritmus místo mocniny apod.' },
        { h: 'Prohoď $x$ a $y$', x: 'dostaneš $f^{-1}(x)$' },
        { h: 'Prohoď obory', x: '$D(f^{-1}) = H(f)$, $H(f^{-1}) = D(f)$' }
      ] },
      { t: 'ex', x: '<b>$y = \\frac{x}{x + 2}$:</b> $y(x + 2) = x \\Rightarrow x(1 - y) = 2y \\Rightarrow x = \\frac{2y}{1 - y}$. Tedy <b>$f^{-1}(x) = \\frac{2x}{1 - x}$</b>, $D(f^{-1}) = \\mathbb{R} \\setminus \\{1\\} = H(f)$, $H(f^{-1}) = \\mathbb{R} \\setminus \\{-2\\} = D(f)$.' },
      { t: 'ex', x: '<b>$y = 3 + 5 \\cdot 10^{x - 2}$</b> (Hora): $y - 3 = 5 \\cdot 10^{x - 2} \\Rightarrow x - 2 = \\log((y - 3)/5)$. Tedy <b>$f^{-1}(x) = 2 + \\log((x - 3)/5)$</b>, $D(f^{-1}) = (3, \\infty)$, $H(f^{-1}) = \\mathbb{R}$. Funkce <b>$y = x^{2}$</b> na $\\mathbb{R}$ prostá není, inverzní funkci nemá.' },
      { t: 'grid', head: ['Doplněk, úloha 3', '$D(f)$', '$H(f)$', '$f^{-1}(x)$'], rows: [
        ['$2x + 4$', '$\\mathbb{R}$', '$\\mathbb{R}$', '$x/2 - 2$'],
        ['$5 - \\sqrt{x + 1}$', '$\\langle -1, \\infty)$', '(−∞, 5⟩', '$x^{2} - 10x + 24$'],
        ['$x^{2} + 10x + 33$, $x \\ge -5$', '$\\langle -5, \\infty)$', '$\\langle 8, \\infty)$', '$\\sqrt{x - 8} - 5$'],
        ['$-4x^{2} + 24x$, $x \\le 3$', '(−∞, 3⟩', '(−∞, 36⟩', '$3 - \\sqrt{9 - x/4}$'],
        ['$\\frac{6x + 5}{4 - 2x}$', '$\\mathbb{R} \\setminus \\{2\\}$', '$\\mathbb{R} \\setminus \\{-3\\}$', '$\\frac{4x - 5}{2x + 6}$'],
        ['$2 - 3 \\cdot 10^{x}$', '$\\mathbb{R}$', '(−∞, 2)', '$\\log((2 - x)/3)$']
      ] },
      { t: 'warn', x: 'U $f(x) = 5 - \\sqrt{x + 1}$ platí inverze $x^{2} - 10x + 24$ jen pro $x \\le 5$ (na oboru hodnot původní funkce) – mimo něj by nebyla prostá. Vždy uváděj $D(f^{-1}) = H(f)$.' }
    ] },
    { title: 'Mohutnost množin', blocks: [
      { t: 'p', x: 'U konečných množin porovnáš velikost spočítáním prvků, u nekonečných to nejde. Pomůže starší způsob než počítání: párování. Když každému divákovi připadne právě jedno křeslo a žádné nezbude, je jich stejně, i když jejich počet neznáš. Bijekce je přesně takové párování. Výsledky bývají překvapivé – sudých čísel je „stejně“ jako všech přirozených, protože je spáruje předpis $n \\mapsto 2n$. Že nejsou všechna nekonečna stejná, ukazují až reálná čísla.' },
      { t: 'def', term: 'Mohutnost', x: 'Porovnání velikosti množin pomocí zobrazení:', items: ['$|A| \\le |B|$, právě když existuje <b>prosté</b> zobrazení $A$ do $B$', '$|A| = |B|$, právě když existuje <b>bijekce</b> $A$ na $B$', 'mohutnost konečné množiny je počet jejích prvků'] },
      { t: 'def', term: 'Spočetná množina', x: 'Množina je konečná, nebo existuje bijekce $f : \\mathbb{N} \\to A$.', items: ['nekonečné spočetné množiny jsou nejmenší nekonečné množiny', 'dají se seřadit do posloupnosti'] },
      { t: 'ul', items: [
        '$|\\mathbb{N}| = |\\mathbb{Z}| = |\\mathbb{Q}|$ – celá i racionální čísla jsou spočetná, i když se zdá, že jich je „víc“.',
        '<b>Cantorova věta:</b> pro každou množinu $A$ platí $|A| \\lt |P(A)|$.',
        '$|\\mathbb{R}| = |P(\\mathbb{N})|$, proto je <b>$\\mathbb{R}$ nespočetná</b> – reálná čísla nejde seřadit do posloupnosti.'
      ] },
      { t: 'tip', x: 'Představa z přednášky – <b>Hilbertův hotel</b> s nekonečně mnoha pokoji: i když je plný, nového hosta ubytuješ, když každý posune o pokoj dál $(n \\to n + 1)$. Proto má „$\\mathbb{N}$ plus jeden prvek“ stejnou mohutnost jako $\\mathbb{N}$.' }
    ] }
  ],
  mistakes: [
    'Plést „prosté“ (nejvýš jedna šipka <b>do</b> $y$) a „zobrazení“ (nejvýš jedna šipka <b>z</b> $x$).',
    'Prohlásit $y = \\log x$ za bijekci $\\mathbb{R} \\to \\mathbb{R}$ – definiční obor není celé $\\mathbb{R}$.',
    'Hledat inverzní funkci k neprosté funkci ($y = x^{2}$ na $\\mathbb{R}$).',
    'U inverzní funkce zapomenout prohodit definiční obor a obor hodnot.',
    'Myslet si, že $\\mathbb{Q}$ má větší mohutnost než $\\mathbb{N}$.'
  ],
  qa: [
    { q: 'Kdy je relace zobrazením?', a: 'Když má každý prvek nejvýš jeden obraz: $(x, y) \\in F \\land (x, z) \\in F \\Rightarrow y = z$.' },
    { q: 'Je $y = x^{3}$ bijekce $\\mathbb{R} \\to \\mathbb{R}$?', a: 'Ano, je prostá i „na“.' },
    { q: 'Kdy je inverzní relace k zobrazení opět zobrazení?', a: 'Právě když je původní zobrazení prosté.' },
    { q: 'Jaká je inverzní funkce k $y = 2x + 4$?', a: '$f^{-1}(x) = x/2 - 2$.' },
    { q: 'Je $\\mathbb{R}$ spočetná?', a: 'Ne, $|\\mathbb{R}| = |P(\\mathbb{N})| \\gt |\\mathbb{N}|$.' },
    { q: 'Je relace $x = y^{2}$ na $\\mathbb{R}$ zobrazení?', a: 'Ne, $x = 4$ má obrazy 2 i −2.' }
  ]
});
