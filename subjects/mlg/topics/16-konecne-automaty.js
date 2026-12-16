registerTopic({
  id: 'konecne-automaty', order: 16, icon: '🤖', title: 'Konečné automaty a regulární jazyky', src: 'podklady', lec: [11],
  where: 'Přednáška Konečné automaty (Hora) + Cvičení 6 (úlohy 1–7)',
  summary: 'Abeceda, slovo a jazyk; konečný automat jako pětice (Q, Σ, δ, q₀, F), jeho tabulka a graf, návrh automatu pro zadaný jazyk a operace s regulárními jazyky (doplněk, průnik, sjednocení, iterace).',
  vocab: [
    { w: 'abeceda Σ', x: 'konečná množina symbolů (znaků)' },
    { w: 'slovo', x: 'konečná posloupnost znaků abecedy; $|w|$ je délka, $\\varepsilon$ prázdné slovo $(|\\varepsilon | = 0)$' },
    { w: 'Σ*', x: 'množina všech slov nad $\\Sigma$' },
    { w: 'jazyk', x: 'libovolná podmnožina $\\Sigma^{*}$' },
    { w: 'konečný automat', x: 'pětice $(Q, \\Sigma , \\delta , q_{0}, F)$: stavy, abeceda, přechodová funkce $\\delta$: $Q \\times \\Sigma \\to Q$, počáteční stav a množina přijímajících stavů' },
    { w: 'regulární jazyk', x: 'jazyk, který přijímá nějaký konečný automat' }
  ],
  key: [
    'Automat čte slovo znak po znaku a podle $\\delta$ mění stav; slovo <b>přijme</b>, skončí-li v přijímajícím stavu.',
    'V tabulce: <b>→</b> počáteční stav, <b>←</b> přijímající stav; každý stav má pro každý znak <b>právě jeden</b> přechod.',
    'Stav = „co si potřebuji pamatovat“ o dosud přečtené části slova; „past“ je stav, ze kterého už nejde do přijímajícího.',
    'Regulární jazyky jsou uzavřené na <b>doplněk, průnik, sjednocení i iteraci</b>; každý konečný jazyk je regulární.',
    '$\\{a^{n}b^{n}\\}$ <b>regulární není</b> – automat by si musel pamatovat neomezené číslo.'
  ],
  sections: [
    { title: 'Abeceda, slovo a jazyk', blocks: [
      { t: 'p', x: 'Aby šlo přesně říct, co automat umí, potřebujeme popsat jeho vstupy. Vstup je slovo, tedy libovolná konečná posloupnost znaků z předem dané abecedy, a na významu nezáleží – 0110 je slovo stejně jako zápis data nebo celý program. Jazyk je pak prostě množina slov, která nás zajímají, například všechna správně zapsaná telefonní čísla. Úloha „splňuje vstup danou podmínku?“ se tak změní na otázku „patří slovo do jazyka?“.' },
      { t: 'def', term: 'Abeceda, slovo, jazyk', x: 'Základní pojmy formálních jazyků:', items: ['<b>abeceda $\\Sigma$</b> je konečná množina znaků', '<b>slovo</b> nad $\\Sigma$ je konečná posloupnost znaků, $|w|$ jeho délka a <b>$\\varepsilon$</b> prázdné slovo', '$\\Sigma^{*}$ je množina všech slov nad $\\Sigma$', '<b>jazyk</b> je jakákoli podmnožina $\\Sigma^{*}$'] },
      { t: 'ex', x: 'Nad $\\Sigma = \\{0, 1\\}$ jsou slovy $\\varepsilon$, 0, 1, 00, 01, 10, 11, 000, … Jazykem je např. {slova s počtem jedniček dělitelným třemi} nebo konečný jazyk $\\{100\\}$.' }
    ] },
    { title: 'Konečný automat', blocks: [
      { t: 'p', x: 'Konečný automat je nejjednodušší model stroje, který čte vstup znak po znaku a nakonec odpoví ano, nebo ne. Nemá žádný zápisník, pamatuje si jen to, ve kterém z konečně mnoha stavů právě je. Takhle funguje turniket, výtah nebo kontrola hesla v číselném zámku. Přechodová funkce pro každý stav a každý znak předepisuje právě jeden další stav, takže je výpočet jednoznačný. Slovo je přijato podle stavu, ve kterém automat skončí po přečtení <b>celého</b> slova; kudy přitom procházel, nerozhoduje.' },
      { t: 'def', term: 'Konečný automat', x: 'Uspořádaná pětice $(Q, \\Sigma , \\delta , q_{0}, F)$:', items: ['$Q$ je konečná množina stavů, $\\Sigma$ vstupní abeceda', '$\\delta$: $Q \\times \\Sigma \\to Q$ je přechodová funkce', '$q_{0} \\in Q$ je počáteční (iniciální) stav, $F \\subseteq Q$ jsou přijímající stavy', '<b>výpočet</b> nad slovem $x_{1}$…$x_{n}$ je posloupnost stavů $r_{0} = q_{0}$, …, $r_{n}$ s $\\delta (r_{i-1}, x_{i}) = r_{i}$', 'slovo je <b>přijato</b>, když $r_{n} \\in F$; jazyk automatu $L(A)$ = množina přijímaných slov'] },
      { t: 'widget', fig: MLG.automatLiche(), figcap: 'Tabulka: →1: $a \\to 2$, $b \\to 3$ · ←2: $a \\to 1$, $b \\to 3$ · $3$: $a \\to 3$, $b \\to 3$.', name: 'aut', how: ['Vyber automat a zadej slovo (nebo klikni na příklad).', 'Červený stav je ten, ve kterém se automat právě nachází; oranžová hrana je použitý přechod; čtverečky nahoře ukazují přečtené znaky.', 'Na konci se podle toho, zda je stav <b>přijímající</b> (dvojitý kruh), slovo přijme nebo ne.'], sol: 'Automat $b$): <b>aaa</b>: $1 \\to a$ $2 \\to a$ $1 \\to a$ 2, končí v přijímajícím stavu 2 → <b>přijato</b>; <b>aa</b> končí ve stavu 1 → nepřijato; <b>ab</b> spadne do pasti 3 → nepřijato. Automat a) přijímá jen slovo <b>100</b> $(A \\to B \\to C \\to D)$.', a: 'p2', title: 'Simulátor automatu: zadej slovo a sleduj výpočet' },
      { t: 'grid', head: ['Automat (přednáška)', '0 / a', '1 / $b$', 'Jazyk'], rows: [
        ['a) →A', '$E$', '$B$', 'přijímá jen slovo <b>100</b>'],
        ['$B$', '$C$', '$E$', 'A –$1 \\to B$ –$0 \\to C$ –$0 \\to D$'],
        ['$C$', '$D$', '$E$', 'cokoli jiného spadne do pasti $E$'],
        ['←$D$', '$E$', '$E$', ''],
        ['$E$', '$E$', '$E$', ''],
        ['$b$) →1', '2', '3', 'slova <b>a, aaa, aaaaa, …</b> – lichý počet a, žádné $b$'],
        ['←2', '1', '3', ''],
        ['3', '3', '3', '']
      ] },
      { t: 'grid', head: ['Cvičení 6', 'Výsledek'], rows: [
        ['1a – přijímající start 1, vše ostatní do pasti 2', 'jazyk $\\{\\varepsilon\\}$'],
        ['1b, 1c', 'nejsou konečné automaty (přechody netvoří funkci $\\delta$ – u některého stavu a znaku chybí nebo je víc přechodů)'],
        ['1d', '$\\{AB^n;\\ n \\ge 1\\}$'],
        ['1e', '$\\emptyset$ (žádný přijímající stav)'],
        ['2a', 'slova složená z lichého počtu nul'],
        ['2b', 'slova obsahující lichý počet nul'],
        ['2c', 'jen jednoznakové slovo 1']
      ] },
      { t: 'warn', x: 'Úplný konečný automat musí mít z <b>každého</b> stavu pro <b>každý</b> znak právě jeden přechod. Graf, kde nějaký přechod chybí nebo jsou dva se stejným znakem, konečný automat v tomto smyslu není.' }
    ] },
    { title: 'Návrh automatu pro zadaný jazyk', blocks: [
      { t: 'p', x: 'Navrhnout automat znamená rozhodnout, co si má o dosud přečtené části slova pamatovat. Celé slovo si pamatovat nemůže, protože stavů je jen konečně mnoho. Najdi proto nejmenší informaci, která stačí k dalšímu rozhodování: u počtu jedniček dělitelného třemi je to zbytek po dělení třemi, ne samotný počet. Každé možné hodnotě této informace odpovídá jeden stav. Když informaci nejde omezit na konečně mnoho hodnot, automat pro daný jazyk neexistuje.' },
      { t: 'flow', title: 'Jak navrhnout automat', steps: [
        { h: 'Co si musím pamatovat?', x: 'počet znaků modulo k, kolik z hledaného vzoru už mám, první znak…' },
        { h: 'Každá „paměť“ = jeden stav', x: 'počáteční stav = nic jsem ještě nečetl' },
        { h: 'Doplň přechody pro všechny znaky', x: 'když slovo už nemůže vyhovět, pošli ho do pasti' },
        { h: 'Vyznač přijímající stavy a vyzkoušej', x: 'projdi pár slov, která mají a nemají být přijata' }
      ] },
      { t: 'ex', x: '<b>Počet jedniček dělitelný třemi</b> $(\\Sigma = \\{0, 1\\})$: stavy 0, 1, 2 = počet jedniček modulo 3. Nula stav nemění, jednička posune o jedna dál $(2 \\to 0)$. Počáteční i jediný přijímající stav je 0.' },
      { t: 'ex', x: '<b>Obsahuje BABA</b> $(\\Sigma = \\{A, B\\})$: stavy $I$ – nic, II – „$B$“, III – „BA“, IV – „BAB“, $V$ – „BABA“ nalezeno (past, přijímající). Pozor na návraty: ve stavu III („BA“) a znaku $A$ se vzor rozpadne a začínáme znovu (I); ve stavu IV („BAB“) a znaku $B$ zůstává konec „$B$“ (II). Tabulka: →I: $A \\to I$, $B$→II · II: A→III, $B$→II · III: $A \\to I$, $B$→IV · IV: $A \\to V$, $B$→II · ←$V$: $A \\to V$, $B \\to V$.' },
      { t: 'ex', src: 'Cvičení 6, úloha 4a', x: '<b>Čísla dělitelná pěti ($\\Sigma$ = číslice):</b> stačí sledovat poslední číslici – přijímá se, když je 0 nebo 5, a slovo nezačíná nulou (kromě samotné 0).' },
      { t: 'tip', x: 'U jazyků „začíná na …“ stačí jednou ověřit začátek a pak zůstat v přijímací pasti; u „končí na …“ si automat musí pamatovat, kolik z konce vzoru má právě přečteno, a umět se správně vracet.' }
    ] },
    { title: 'Regulární jazyky a operace s nimi', blocks: [
      { t: 'p', x: 'Jazyk je množina slov a automat rozhoduje, která slova do ní patří. Při spojování dvou jazyků proto nejprve určíme, jak má vypadat přijímané slovo. U sjednocení stačí, aby ho přijal alespoň jeden z původních automatů, zatímco u průniku ho musí přijmout oba.' },
      { t: 'def', term: 'Regulární jazyk', x: 'jazyk $L$, ke kterému existuje konečný automat $A$ s $L = L(A)$.' },
      { t: 'grid', head: ['Operace', 'Výsledek', 'Konstrukce / příklad z přednášky'], rows: [
        ['doplněk $L\' = \\Sigma^{*} \\setminus L$', 'regulární', 'prohoď přijímající a nepřijímající stavy (slova neobsahující 001)'],
        ['průnik $L_{1} \\cap L_{2}$', 'regulární', 'automat sleduje oba najednou – stavy jsou dvojice (končí na 1 a obsahuje 110)'],
        ['sjednocení $L_{1} \\cup L_{2}$', 'regulární', 'stejné dvojice stavů, přijímá, když přijímá aspoň jeden (končí na 1 nebo obsahuje 110)'],
        ['iterace $L^{*}$', 'regulární', 'zřetězení libovolně mnoha slov z $L$ včetně žádného $(L = \\{00, 111\\})$'],
        ['konečný jazyk', 'regulární', 'sjednocení konečně mnoha jednoslovných jazyků']
      ] },
      { t: 'p', x: 'Iterace L* = {$v_{1}v_{2}$…$v_{n} \\mid n \\in \\mathbb{N}$, $v_{i} \\in L$}. Protože $n$ může být 0, obsahuje <b>každá iterace prázdné slovo</b>.' },
      { t: 'warn', x: '<b>Neřešitelný příklad:</b> $\\{\\varepsilon, ab, aabb, aaabbb, \\dots\\} = \\{a^n b^n \\mid n \\in \\mathbb{N}\\}$ regulární není. Automat by si musel pamatovat, kolik a přečetl, a to může být libovolně mnoho – konečně mnoho stavů na to nestačí.' }
    ] }
  ],
  mistakes: [
    'Zapomenout na přechody do pasti – každý stav musí mít přechod pro každý znak.',
    'U doplňku jazyka prohodit stavy v automatu, který není úplný.',
    'Zapomenout, že $\\varepsilon$ patří do $L^{*}$.',
    'U „obsahuje vzor“ se po neúspěchu vracet vždy na začátek – část vzoru už může být přečtená.',
    'Tvrdit, že $\\{a^{n}b^{n}\\}$ je regulární.'
  ],
  qa: [
    { q: 'Z čeho se skládá konečný automat?', a: 'Z pětice $(Q, \\Sigma , \\delta , q_{0}, F)$: stavy, abeceda, přechodová funkce, počáteční stav, přijímající stavy.' },
    { q: 'Kdy automat slovo přijme?', a: 'Když výpočet nad slovem skončí v přijímajícím stavu.' },
    { q: 'Jaký jazyk přijímá automat →1: $a \\to 2$, $b \\to 3$; ←2: $a \\to 1$, $b \\to 3$; 3: a,$b \\to 3$?', a: 'Slova složená z lichého počtu a.' },
    { q: 'Je průnik dvou regulárních jazyků regulární?', a: 'Ano (i sjednocení, doplněk a iterace).' },
    { q: 'Proč $\\{a^{n}b^{n}\\}$ není regulární?', a: 'Automat by si musel pamatovat neomezený počet a, ale má jen konečně mnoho stavů.' },
    { q: 'Obsahuje iterace jazyka prázdné slovo?', a: 'Ano, vždy $(n = 0)$.' }
  ]
});
