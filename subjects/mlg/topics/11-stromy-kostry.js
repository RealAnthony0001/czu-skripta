registerTopic({
  id: 'stromy-kostry', order: 11, icon: '🌳', title: 'Stromy, lesy a kostry grafu', src: 'podklady', lec: [6],
  where: 'Přednáška Neorientované grafy – Kostry (Čermák, Hora) + Cvičení 4 (úloha 8)',
  summary: 'Strom = souvislý graf bez kružnice s n − 1 hranami. Podgraf, faktor a kostra; všechny kostry K₄ a kolikrát lze přestřihnout síť, aniž by se rozpadla.',
  vocab: [
    { w: 'les', x: 'graf bez kružnic (acyklický)' },
    { w: 'strom', x: 'souvislý graf bez kružnic' },
    { w: 'list', x: 'vrchol stupně 1' },
    { w: 'podgraf', x: 'graf vzniklý vybráním některých vrcholů a některých hran mezi nimi' },
    { w: 'faktor', x: 'podgraf, který obsahuje <b>všechny</b> vrcholy původního grafu' },
    { w: 'kostra', x: 'faktor, který je stromem – „minimální síť“ spojující všechny vrcholy' }
  ],
  key: [
    'Strom s $n$ vrcholy má vždy <b>$n - 1$ hran</b>.',
    'Méně než $n - 1$ hran ⇒ graf <b>není souvislý</b>; více než $n - 1$ hran ⇒ graf <b>obsahuje kružnici</b>.',
    'Pro graf s $n$ vrcholy a $n - 1$ hranami je ekvivalentní: souvislý ⇔ acyklický ⇔ strom.',
    'Strom s aspoň dvěma vrcholy má <b>aspoň dva listy</b>.',
    'Kostra = faktor + strom; $K_{4}$ má <b>16 koster</b>, ale jen dva neizomorfní typy (hvězda a cesta).'
  ],
  sections: [
    { title: 'Les, strom a listy', blocks: [
      { t: 'p', x: 'Strom je nejúspornější způsob, jak propojit všechny vrcholy: je souvislý, ale nemá žádnou hranu navíc. Odeber libovolnou hranu a rozpadne se, přidej libovolnou a vznikne kružnice. Z toho plyne i to, že mezi každými dvěma vrcholy vede právě jedna cesta. Věty níže říkají, že stačí ověřit dvě ze tří vlastností – souvislost, neexistenci kružnic a počet hran $n - 1$ – a třetí už platí sama. To se hodí v úlohách, kde spočítat hrany je snazší než hledat kružnice.' },
      { t: 'def', term: 'Les a strom', x: 'Graf je <b>les</b>, neobsahuje-li žádnou kružnici.', items: ['<b>strom</b> je les, který je navíc souvislý', 'vrcholy stupně 1 jsou <b>listy</b>'] },
      { t: 'law', ref: 'Věty o stromech', x: 'Buď $G$ graf s $n$ vrcholy. Má-li méně než $n - 1$ hran, není souvislý; má-li více než $n - 1$ hran, obsahuje kružnici. Důsledek: <b>strom s $n$ vrcholy má $n - 1$ hran</b>. Má-li $G$ právě $n - 1$ hran, jsou ekvivalentní: $G$ je souvislý ⇔ $G$ je acyklický ⇔ $G$ je strom. Strom s aspoň dvěma vrcholy má aspoň dva listy.' },
      { t: 'tip', x: 'Proč $n - 1$? Strom postavíš tak, že začneš jedním vrcholem a každý další připojíš jednou hranou. Hrana navíc by spojila dva už propojené vrcholy a vznikla by kružnice; hrana méně by nějaký vrchol odpojila.' }
    ] },
    { title: 'Podgraf, faktor a kostra', blocks: [
      { t: 'p', x: 'Z jednoho grafu můžeme odebírat vrcholy i hrany a získat jeho jednodušší části. Podle toho, zda ponecháme všechny původní vrcholy a zda výsledný graf tvoří strom, rozlišujeme podgraf, faktor a kostru.' },
      { t: 'svg', title: 'Podgraf, faktor a kostra téhož grafu', x: MLG.podgrafy(), cap: 'Plné červené čáry zůstávají, čárkované hrany a vrcholy se vynechaly.' },
      { t: 'p', x: '<b>Podgraf</b> vznikne vynecháním některých vrcholů a hran $(V\' \\subseteq V, E\' \\subseteq E)$ – hrany z $E\'$ ale musí spojovat jen vrcholy, které zůstaly, proto s vynechaným vrcholem $e$ mizí i jeho hrany. <b>Faktor</b> je podgraf, který si ponechá <b>všechny vrcholy</b> a vynechává jen hrany; může mít kružnici nebo být nesouvislý (zde ab, cd, de). <b>Kostra</b> je faktor, který je navíc <b>strom</b>: souvislý, bez kružnice, s $n - 1$ hranami (zde 4).' },
      { t: 'p', x: 'Kostra existuje jen u souvislého grafu. Z jednoho grafu jich obvykle vybereme mnoho – liší se tím, které hrany vynecháme.' }
    ] },
    { title: 'Kostry K₄ a další příklady', blocks: [
      { t: 'p', x: 'Kostra ponechá všechny vrcholy grafu a vybere z něj jen tolik hran, aby zůstal souvislý. Jeden graf mívá koster mnoho. Při jejich počítání je důležité rozlišit dvě otázky: kolik je různých koster, když jsou vrcholy pojmenované, a kolik různých tvarů, když na jménech nezáleží. Praktický význam je přímočarý: počet hran mimo kostru udává, kolik spojení můžeme nejvýš zrušit, aby síť zůstala propojená.' },
      { t: 'svg', title: 'Kostry grafu K₄', x: MLG.kostryK4(), cap: 'Každá kostra má 3 hrany. Hvězdu určuje středový vrchol (4 možnosti), cestu pořadí vrcholů ($4!/2 = 12$ možností).' },
      { t: 'ex', x: '<b>Všechny kostry $K_{4}$ (přednáška):</b> $K_{4}$ má 6 hran a kostra 3 z nich. Ze všech 20 trojic hran je kostrou 16 (zbylé 4 trojice tvoří trojúhelník). Neizomorfní jsou jen dva typy: <b>hvězda</b> (4 kostry) a <b>cesta</b> (12 koster).' },
      { t: 'ex', x: '<b>Volejbalová síť $120 \\times 12$ ok (Hora):</b> uzly sítě jsou vrcholy, provázky hrany. Vrcholů je $121 \\cdot 13 = 1573$, hran $120 \\cdot 13 + 121 \\cdot 12 = 3012$. Síť se nerozpadne, dokud zůstane souvislá, a nejmenší souvislý faktor je kostra s $1573 - 1 = 1572$ hranami. Přestřihnout tedy můžeme nejvýš <b>$3012 - 1572 = 1440$</b> provázků – přesně tolik, kolik má síť ok.' },
      { t: 'grid', head: ['Cvičení 4, úloha 8', 'Výsledek'], rows: [
        ['(a)', '8 koster dvou typů ($6 + 2$ izomorfních)'],
        ['(b)', '9 koster tří typů $(4 + 4 + 1)$'],
        ['(c)', '12 koster, žádné dvě izomorfní']
      ] }
    ] }
  ],
  mistakes: [
    'Zapomenout, že kostra musí obsahovat <b>všechny</b> vrcholy.',
    'Počítat jako kostru podgraf s kružnicí nebo nesouvislý faktor.',
    'U počtu hran stromu napsat $n$ místo $n - 1$.',
    'Při výčtu koster vynechat ty, které vypadají „podobně“ – izomorfní kostry se počítají zvlášť.'
  ],
  qa: [
    { q: 'Kolik hran má strom s 10 vrcholy?', a: '9.' },
    { q: 'Co je kostra grafu?', a: 'Faktor (podgraf se všemi vrcholy), který je stromem.' },
    { q: 'Kolik koster má $K_{4}$ a kolik typů?', a: '16 koster, dva neizomorfní typy: 4 hvězdy a 12 cest.' },
    { q: 'Graf má 8 vrcholů a 6 hran. Může být souvislý?', a: 'Ne, souvislý graf s 8 vrcholy potřebuje aspoň 7 hran.' },
    { q: 'Kolik listů má aspoň strom se třemi vrcholy?', a: 'Dva.' }
  ]
});
