registerTopic({
  id: 'algoritmy', order: 12, icon: '🧠', title: 'Algoritmy a strukturovaný návrh', src: 'podklady', lec: [5], sem: [5],
  where: 'Přednáška 5 + Cvičení 5',
  summary: 'Vlastnosti algoritmu, ověření správnosti, složitost, způsoby zápisu (vývojový diagram, strukturogramy, pseudokód), základní konstrukce sekvence – selekce – iterace a strukturovaný návrh shora dolů; vyřešené příklady ze cvičení (MOD, MIN / MAX, matice, mocnina).',
  vocab: [
    { w: 'Algoritmus', x: 'Konečná posloupnost elementárních kroků, v níž je po každém kroku jednoznačně určeno, co bude následovat nebo zda výpočet končí.' },
    { w: 'Rezultativnost', x: 'Vlastnost „konečný“: pro přípustná data výpočet po konečném počtu kroků vždy skončí.' },
    { w: 'Asymptotická složitost', x: 'Řád růstu počtu operací (nebo paměti) v závislosti na rozsahu úlohy n.' },
    { w: 'Sekvence · selekce · iterace', x: 'Tři základní konstrukce: kroky za sebou · výběr z alternativ · opakování (cyklus).' },
    { w: 'Strukturogram', x: 'Grafický zápis algoritmu vyjadřující rozklad úlohy (stromečkový, plošný).' },
    { w: 'Pseudokód', x: 'Přirozený jazyk doplněný klíčovými slovy (začátek, konec, jestliže … pak … jinak, dokud … opakuj).' }
  ],
  key: [
    '<b>Algoritmus</b> je <b>mechanický, deterministický, hromadný (univerzální), konečný a správný</b>.',
    'Nesprávnost vyvrátí <b>jediný protipříklad</b>; průběh se zapisuje do <b>testovací tabulky</b> (obsahy proměnných po jednotlivých krocích).',
    '<b>Složitost:</b> $1 \\lt \\log n \\lt n \\lt n \\cdot \\log n \\lt n^{2} \\lt n^{3} \\lt 2^{n} \\lt n! \\lt n^{n}$.',
    '<b>Strukturovaný návrh</b> = rozklad shora dolů, na každé úrovni jen <b>sekvence, selekce, iterace</b>; jiné způsoby rozkladu nejsou přípustné.',
    'Uzly vývojového diagramu: počátek (0 vstupů, 1 výstup), konec (1, 0), výkonný (1, 1), rozhodovací (1, 2), slučovací (2, 1).'
  ],
  sections: [
    { title: 'Algoritmus a jeho vlastnosti', blocks: [
      { t: 'p', x: 'Předpoklady <b>automatického výpočtu</b>: předem stanovit (rozmyslet) přesný postup a během opakovaného provádění už nepřemýšlet a postupovat mechanicky.' },
      { t: 'def', term: 'Algoritmus', x: 'Konečná posloupnost elementárních kroků (příkazů), organizovaná tak, že po provedení každého kroku je jednoznačně určeno, jaký krok bude následovat nebo zda výpočet končí.', items: ['jeho provedení umožní pro každá přípustná data <b>mechanicky a po konečném počtu kroků</b> získat výstupní data'] },
      { t: 'table', head: ['Vlastnost', 'Co znamená'], rows: [
        ['<b>mechanický</b>', 'při provádění se není nutné vracet k porozumění úloze – to je potřeba jen při návrhu; provedení lze svěřit i stroji'],
        ['<b>deterministický</b>', 'po každém kroku je jasné, co následuje, nebo že výpočet končí'],
        ['<b>hromadný a univerzální</b>', 'neřeší jedinou osamocenou úlohu, ale celou třídu podobných úloh'],
        ['<b>konečný (rezultativní)</b>', 'pro přípustná data skončí po konečném počtu kroků'],
        ['<b>správný (korektní)</b>', 'splňují-li vstupní data podmínku na vstup, musí výstupní data spolu se vstupními splňovat výstupní podmínku']
      ] }
    ] },
    { title: 'Ověření (ne)správnosti algoritmu', blocks: [
      { t: 'p', x: 'Obecně ověřit správnost lze jen u velmi jednoduchých algoritmů; u složitějších se testuje <b>parciální (částečná) korektnost</b>. <b>Nesprávnost</b> se vyvrací testovacími daty – stačí <b>jediný protipříklad</b>.' },
      { t: 'ul', items: [
        'Testovací data volit tak, aby se <b>prošly všechny cesty</b> algoritmem aspoň jednou verzí vstupních dat,',
        'brát hodnoty <b>blízké mezi přípustnosti</b> a ověřit reakci na <b>nepřípustná data</b>.'
      ] },
      { t: 'p', x: 'Průběh se zapisuje do <b>testovací tabulky</b>: sloupce jsou proměnné $P_{1}$ … $P_{n}$ a vyhodnocení podmínek rozhodovacích kroků 1 … m, řádky jsou jednotlivé kroky algoritmu.' },
      { t: 'ex', src: 'Cvičení 5', x: '<b>Určete hodnoty x, y, z po provedení algoritmu:</b> x := 9; y := 7; z := $x + y$; jestliže $x \\lt y$ pak x := $x + 2$ jinak y := $y \\cdot 3$.<br>$z = 16$; podmínka $9 \\lt 7$ neplatí → větev „jinak“: $y = 7 \\cdot 3 = 21$. Výsledek: <b>$x = 9$, $y = 21$, $z = 16$</b>.' },
      { t: 'ex', x: '<b>Cyklus s testovací tabulkou:</b> x := 8; y := x div 2; z := $y \\cdot 5$; pro i od 1 do 4 opakuj { x := $x - 1$; y := $y + 2$; z := z div 2 }. Počáteční hodnoty: $x = 8$, $y = 4$, $z = 20$.',  },
      { t: 'grid', head: ['i', '1', '2', '3', '4'], rows: [
        ['x', '7', '6', '5', '4'],
        ['y', '6', '8', '10', '12'],
        ['z', '10', '5', '2', '1']
      ] },
      { t: 'p', x: 'Výsledek: <b>$x = 4$, $y = 12$, $z = 1$</b> (z: $20 \\to 10 \\to 5 \\to 2 \\to 1$, celočíselné dělení zahazuje zbytek).' },
      { t: 'ex', x: '<b>Cyklus dokud se čtením vstupu</b> (typ testové úlohy): ze vstupu se do proměnné číslo postupně čtou 6, 4, 2, 0.<br>čti(číslo); a := číslo; <b>dokud číslo &lt;&gt; 0 opakuj</b> { b := číslo; čti(číslo); c := $a \\cdot b$ }.<br>a se nastaví jen jednou $(a = 6)$. V těle se <b>nejdřív uloží b, pak se čte další číslo</b> a teprve pak počítá c – podmínka se testuje až s nově přečteným číslem.' },
      { t: 'grid', head: ['průchod', 'b := číslo', 'čti(číslo)', 'c := $a \\cdot b$', 'číslo &lt;&gt; 0?'], rows: [
        ['1.', '6', '4', '$6 \\cdot 6 = 36$', 'ano'],
        ['2.', '4', '2', '$6 \\cdot 4 = 24$', 'ano'],
        ['3.', '2', '0', '$6 \\cdot 2 = 12$', 'ne → konec']
      ] },
      { t: 'p', x: 'Výsledek: <b>$a = 6$, $b = 2$, $c = 12$</b>. Poslední přečtená 0 cyklus ukončí, ale do b se už neuloží (b := číslo je před čtením).' },
      { t: 'warn', x: 'Častá chyba: dosadit do b poslední vstup (0). Přiřazení b := číslo proběhne jen v těle cyklu, a to <b>před</b> čtením dalšího čísla; po přečtení 0 se tělo už znovu nespustí.' },
      { t: 'widget', name: 'trasovani', title: 'Testovací tabulka krok za krokem (vlastní pseudokód)', how: ['Vyber příklad nebo do pole napiš vlastní pseudokód (začátek … konec, :=, čti(), piš(), dokud … opakuj, opakuj … dokud, pro i od … do … opakuj, jestliže … pak … jinak; operátory + − * / div mod, = &lt;&gt; &lt; &gt; &lt;= &gt;=).', 'Do pole „Vstup“ napiš čísla, která postupně vrací čti().', 'Vlevo je zvýrazněný právě prováděný řádek, vpravo testovací tabulka: každý řádek = jeden krok, tučně proměnná, která se změnila.', 'Poslední krok ukáže konečné hodnoty proměnných – to, na co se ptá test.'] }
    ] },
    { title: 'Prostorová a časová složitost', blocks: [
      { t: 'p', x: 'Skutečná efektivita programu (čas výpočtu, počet bajtů paměti) závisí na konkrétním HW a SW prostředí, jazyce (překladači), schopnostech programátora a reprezentaci dat. Proto se obvykle sleduje jen to, <b>jak rychle roste složitost</b> s rozsahem úlohy – <b>asymptotická složitost</b>.' },
      { t: 'versus', cols: [
        { h: 'Operační (časová) složitost', items: ['počet nutných operací v <b>nejhorším případě</b> (pesimistický odhad – důležité např. u časově kritických procesů)', 'jindy důležitější <b>průměrná složitost</b> u náročných, často opakovaných výpočtů'] },
        { h: 'Prostorová (paměťová) složitost', items: ['dána paměťovými nároky na reprezentaci zpracovávaných dat – <b>ne délkou programu</b>', 'obvykle asymptotický odhad; každé vyhledávání / řazení potřebuje prostor aspoň pro n prvků, některé metody navíc pomocné prostory'] }
      ] },
      { t: 'table', head: ['Řád $f(n)$', 'Název složitosti'], rows: [
        ['1 (konstanta k)', 'konstantní (nezávislá na n)'],
        ['$\\log n$', 'logaritmická'],
        ['$n \\cdot \\log n$', 'linearitmická'],
        ['n', 'lineární'],
        ['$n^{2}$', 'kvadratická'],
        ['$n^{3}$', 'kubická'],
        ['$n^{k}$', 'obecně polynomická'],
        ['$2^{n}$', 'exponenciální'],
        ['$n!$, $n^{n}$', 'faktoriální']
      ] },
      { t: 'grid', head: ['n', '$\\log_2 n$', '$n \\cdot \\log_2 n$', '$n^{2}$', '$n^{3}$', '$2^{n}$', '$n!$'], rows: [
        ['10', '3,3', '33', '100', '1 000', '1 024', '3 628 800'],
        ['20', '4,3', '86', '400', '8 000', '1 048 576', '$\\approx 2{,}4 \\cdot 10^{18}$'],
        ['50', '5,6', '282', '2 500', '125 000', '$\\approx 1{,}1 \\cdot 10^{15}$', '$\\approx 3{,}0 \\cdot 10^{64}$']
      ] },
      { t: 'p', x: '<b>Jak se změní řešitelný rozsah, když máme 60× víc času</b> (1 minuta → 1 hodina; $n_{1}$ je rozsah za minutu):' },
      { t: 'grid', head: ['$f(n)$', 'rozsah za 1 min', 'rozsah za 1 hod'], rows: [
        ['n', '$n_{1}$', '$n_{2} = 60 \\cdot n_{1}$'],
        ['$n \\cdot \\log n$', '$n_{1}$', '$n_{2} \\approx 60 \\cdot n_{1}$'],
        ['$n^{2}$', '$n_{1}$', '$n_{2} \\approx 8 \\cdot n_{1}$ $(\\sqrt{60} \\approx 7{,}7)$'],
        ['$2^{n}$', '$n_{1}$', '$n_{2} \\approx n_{1} + 6$ ($\\log_2 60 \\approx 5{,}9$)'],
        ['$n!$', '$n_{1}$', '$n_{2} \\approx n_{1} + \\frac{\\ln 60}{\\ln(n_{1} - 1)}$ – téměř beze změny']
      ] },
      { t: 'tip', x: 'Exponenciální a faktoriální algoritmy se ani šedesátkrát rychlejším počítačem prakticky nezlepší – řešitelný rozsah naroste jen o pár prvků.' },
      { t: 'widget', fig: UPP.complexityDiagram(), figcap: 'Pro $n = 10$ je $2^{n}$ už přes tisíc, $n!$ přes tři miliony; křivky $n \\cdot \\log n$ a n zůstávají dole.', name: 'slozitost', how: ['Posuvníkem měníš n; tabulka ukazuje hodnotu každé funkce a sloupec vpravo její řád (logaritmická délka).', 'Sleduj, jak se $\\log n$ a n liší od $2^{n}$ a $n!$.'], sol: 'Pro <b>$n = 10$</b>: $\\log_2$ $n \\approx 3{,}3$; $n = 10$; n · $\\log_2$ $n \\approx 33$; $n^{2} = 100$; $n^{3} = 1\\ 000$; $2^{n} = 1\\ 024$; <b>$n! = 3\\ 628\\ 800$</b>.', title: 'Jak rychle rostou funkce složitosti (posuvník n)', cap: 'Zvyšuj n a sleduj, jak se $2^{n}$ a $n!$ vymknou kontrole.' },
    ] },
    { title: 'Zápis a znázornění algoritmu', blocks: [
      { t: 'p', x: 'Tentýž algoritmus lze zachytit různě podrobně podle toho, zda ho potřebujeme srozumitelně vysvětlit člověku, přehledně navrhnout jeho strukturu, nebo ho přímo předat počítači. Rozlišujeme tři základní způsoby zápisu:' },
      { t: 'ul', items: [
        '<b>volným textem</b> – kuchařka, manuál,',
        '<b>graficky</b> – vývojové diagramy (diagramy aktivit v UML2), stromečkový strukturogram, plošný strukturogram,',
        '<b>formálně</b> – pseudokód (přirozený jazyk + klíčová slova) nebo program ve zvoleném programovacím jazyce (instrukce operačního kódu, příkazy jazyka, hotové úseky kódu či podprogramy).'
      ] },
      { t: 'def', term: 'Vývojový diagram', x: 'Znázorňuje <b>časový postup</b> provádění kroků algoritmu <b>orientovaným grafem</b>.', items: ['jediný počáteční a jediný koncový uzel; uzly (bloky) jsou spojeny šipkami', 'jiné názvy: blokové schéma, graf řízení; dnes <b>Diagram aktivit v UML2</b>', 'univerzální, ale ne bezproblémový prostředek'] },
      { t: 'svg', title: 'Typy uzlů v grafu algoritmu', x: UPP.flowNodes(), cap: 'Šipky ukazují, kolik vstupů a výstupů má který druh uzlu.' },
      { t: 'p', x: 'V grafu algoritmu je jeden <b>počátek</b> (začátek postupu) a jeden <b>konec</b>. <b>Výkonný</b> uzel (n v grafu) má jeden vstup a jeden výstup: po kroku následuje vždy jednoznačně určený krok. <b>Rozhodovací (predikátový)</b> uzel (m v grafu) podle splnění nebo nesplnění podmínky vede na dva různé následující bloky. <b>Slučovací</b> uzel (m v grafu) sloučí dva bloky do jednoho.' }
    ] },
    { title: 'Základní konstrukce a strukturovaný návrh', blocks: [
      { t: 'p', x: 'Každý strukturovaný algoritmus lze poskládat pouze ze tří základních řídicích konstrukcí: <b>sekvence</b> (kroky za sebou), <b>selekce</b> (větvení podle podmínky) a <b>iterace</b> (opakování v cyklu). Následující schéma ukazuje jejich tvar ve vývojovém diagramu.' },
      { t: 'svg', title: 'Sekvence, selekce, iterace', x: UPP.controlDiagram(), cap: 'Iterace s podmínkou na začátku: nejdřív slučovací blok, pak rozhodovací; jedna šipka se vrací ke slučování, druhá pokračuje.' },
      { t: 'table', head: ['Konstrukce', 'Obsah'], rows: [
        ['<b>Sekvence</b>', 'jen výkonné bloky seřazené za sebou'],
        ['<b>Selekce</b> (výběr alternativ)', 'rozhodovací blok a dvě výkonné větve ukončené slučovacím bodem'],
        ['<b>Iterace</b> (cyklus)', 'slučovací blok, rozhodovací blok; z něj se jedna šipka vrací ke slučovacímu bloku, druhá pokračuje']
      ] },
      { t: 'def', term: 'Strukturovaný návrh algoritmu', x: '<b>Hierarchický rozklad</b> složité úlohy na jednodušší (postup <b>shora dolů – top-down</b>, případně v mnoha úrovních).', items: ['na všech úrovních rozkladu lze použít pouze základní struktury – <b>sekvenci, selekci a iteraci</b>', 'jiné způsoby rozkladu nejsou přípustné'] },
      { t: 'p', x: 'Příklad strukturovaného návrhu: <b>selekce vnořená do iterace</b> – v těle cyklu je rozhodovací blok se dvěma větvemi. Nestrukturovaný algoritmus (např. s libovolnými skoky) lze upravit na strukturovaný; <b>tolerovanou výjimkou</b> je předčasný výskok z cyklu.' }
    ] },
    { title: 'Strukturogramy: stromečkové a plošné (× vývojový diagram)', blocks: [
      { t: 'p', x: 'Stejný algoritmus lze nakreslit třemi způsoby: <b>vývojovým diagramem</b> (graf se šipkami a kosočtverci), <b>stromečkovým strukturogramem</b> (strom rozkladu úlohy shora dolů) a <b>plošným strukturogramem</b> (obdélníky naskládané na sebe bez šipek). Na obrázku níže vidíš všechny tři zápisy vedle sebe na stejném příkladu výpočtu absolutní hodnoty.' },
      { t: 'svg', title: 'Tři grafické zápisy téhož algoritmu', x: UPP.structCompare(), cap: 'Vlevo vývojový diagram (šipky určují směr běhu, kosočtverec = podmínka), uprostřed stromečkový strukturogram (strom ukazuje rozklad úlohy, čte se zleva doprava; ? = selekce, * = cyklus), vpravo plošný strukturogram (bez šipek, čte se shora dolů, vnořené obdélníky = vnořené konstrukce).' },
      { t: 'table', head: ['Zápis', 'Jak ho poznáš na první pohled', 'Jak se čte'], rows: [
        ['<b>Vývojový diagram</b>', 'Uzly (obdélníky, kosočtverce pro podmínky, kolečka) spojené <b>šipkami</b>.', 'Jdeš <b>po šipkách</b> od začátku ke konci; smí obsahovat i libovolné skoky.'],
        ['<b>Stromečkový strukturogram</b>', '<b>Strom</b> bez šipek: nahoře celá úloha, pod ní rozklad na dílčí bloky (<code>?</code> selekce, <code>*</code> cyklus).', 'Rozklad <b>shora dolů</b>, pořadí kroků na jedné úrovni <b>zleva doprava</b>.'],
        ['<b>Plošný strukturogram</b> (Nassi–Shneiderman)', '<b>Obdélníky nalepené na sebe</b> bez šipek; podmínka má trojúhelníkové dělení, cyklus má odsazený pruh vlevo.', 'Přímo <b>shora dolů</b> a dovnitř vnořených obdélníků – připomíná hotový kód.']
      ] },
      { t: 'versus', cols: [
        { h: 'Stromečkový strukturogram', items: ['výhody: nelze sestavit nestrukturovaný algoritmus, lze postupně zjemňovat návrh, pojmenovávat celky, soustředit se vždy na jednu úroveň, algoritmus lze odvodit ze struktury dat', 'nevýhody: způsob kreslení není normalizován; spojnice nevyjadřují časovou následnost, ale <b>rozklad úlohy</b> (nezvyklé a nenázorné)'] },
        { h: 'Plošný strukturogram', items: ['výhody: názorný publikační nástroj, časová následnost je potlačena méně (stačí sledovat směr shora dolů a „zanořování“), umožňuje jen strukturované konstrukce', 'částečné nevýhody: není kam zapsat názvy celků (menší srozumitelnost); při konstrukci shora dolů bývá obtížné odhadnout velikost ploch'] }
      ], x: 'Stromečkový strukturogram je jako obsah knihy – ukazuje, z čeho se úloha skládá (kapitoly a podkapitoly), ale ne v jakém pořadí se kroky dějí. Plošný strukturogram je jako samotný text: čteš ho shora dolů a vnořené obdélníky odpovídají vnořeným cyklům a podmínkám. Proto je plošný lepší do publikací, stromečkový pro postupné zjemňování návrhu. Oba mají společné to hlavní: nedovolí nakreslit „spaghetti“ algoritmus, protože existují jen tři povolené stavební kameny.' },
      { t: 'p', x: '<b>Jak nakreslit libovolný příklad v testu:</b> než vezmeš pravítko, napiš si bokem během půl minuty čtyři věci – <b>vstup</b> (<code>čti(…)</code>), <b>počáteční hodnoty proměnných</b> (např. <code>MOD := A</code> nebo <code>MOC := 1; I := 1</code>), <b>hlavní podmínku či cyklus</b> a <b>výstup</b> (<code>piš(…)</code>). Pak už jen tutéž kostru přepíšeš do požadovaného zápisu podle jednoho ze tří postupů níže (porovnej s obrázky v 12.6 a 12.8).' },
      { t: 'flow', title: 'Postup v testu: 1. Vývojový diagram', steps: [
        { h: 'Začátek, vstup a příprava', x: 'Nahoře nakresli blok <code>začátek</code>, pod něj šipkou dolů obdélník pro vstup <code>čti(…)</code> a případnou inicializaci proměnných.' },
        { h: 'Selekce (kosočtverec)', x: 'Podmínku dej do kosočtverce, vyveď dvě šipky popsané <code>ano</code> a <code>ne</code>, do větví dej příkazy a obě šipky spoj ve <b>slučovacím kolečku</b>.' },
        { h: 'Iterace (cyklus dokud)', x: 'Nakresli <b>nejdřív slučovací kolečko</b>, pod něj kosočtverec s podmínkou; větev <code>ano</code> (tělo cyklu) vrať šipkou zpět do slučovacího kolečka, větev <code>ne</code> vede dál.' },
        { h: 'Výstup, konec a kontrola', x: 'Přidej výstup <code>piš(…)</code> a blok <code>konec</code>. Zkontroluj, že z každého kosočtverce vedou právě dvě popsané šipky a každá šipka někam míří.' }
      ] },
      { t: 'svg', title: 'Vývojový diagram: příklad sekvence, selekce a iterace', x: UPP.flowSSI(), cap: 'Tři konkrétní příklady ve vývojovém diagramu: součet dvou čísel (sekvence), absolutní hodnota (selekce) a součet 1 … n (iterace).' },
      { t: 'ul', items: [
        '<b>Sekvence (součet a + b):</b> šipka vede bez větvení od <code>začátek</code> postupně přes <code>čti(a, b)</code>, výpočet <code>s := a + b</code> a <code>piš(s)</code> až do <code>konec</code> – každý krok proběhne právě jednou.',
        '<b>Selekce (absolutní hodnota):</b> v kosočtverci se ověří <code>x &lt; 0</code>. Pro <code>ano</code> (záporné číslo, např. −5) jde šipka doprava, změní znaménko <code>x := −x</code> (na 5) a vrátí se do slučovacího kolečka; pro <code>ne</code> (kladné číslo či 0) jde rovně dolů bez úpravy.',
        '<b>Iterace (součet 1 … n):</b> nejdřív se nastaví <code>s := 0; i := 1</code>. V kosočtverci se testuje <code>i ≤ n</code>: dokud platí (<code>ano</code>), přičte se <code>i</code> k <code>s</code>, <code>i</code> se zvětší o 1 a šipka se vrátí <b>nad kosočtverec</b> do kolečka. Jakmile <code>i &gt; n</code> (<code>ne</code>), cyklus skončí a vypíše se <code>piš(s)</code>.'
      ] },
      { t: 'flow', title: 'Postup v testu: 2. Stromečkový strukturogram', steps: [
        { h: 'Kořen úlohy', x: 'Nahoře nakresli jeden obdélník s názvem celého algoritmu (např. <code>Absolutní hodnota</code> nebo <code>MOD A, B</code>).' },
        { h: 'Hlavní fáze zleva doprava', x: 'Pod kořen zavěs <b>čarami bez šipek</b> základní kroky v pořadí běhu zleva doprava: obvykle <code>vstup</code> → <code>příprava</code> → <code>výpočet</code> → <code>výstup</code>.' },
        { h: 'Označení selekce (?) a cyklu (*)', x: 'Uzel větvení označ <code>? podmínka</code> a zavěs pod něj větve <code>ano</code> (vlevo) a <code>ne</code> (vpravo; prázdnou zapiš jako <code>—</code>). Uzel cyklu označ <code>* dokud podmínka</code> a pod něj zavěs tělo cyklu.' },
        { h: 'Rozklad do příkazů', x: 'Každý složitější uzel dál rozděluj shora dolů, dokud v listech stromu nezůstanou jen jednotlivé jednoduché příkazy.' }
      ] },
      { t: 'svg', title: 'Stromečkový strukturogram: příklad sekvence, selekce a iterace', x: UPP.treeSSI(), cap: 'Tytéž tři příklady ve stromečkovém strukturogramu: sekvence jako větve zleva doprava, selekce pod uzlem „?“, iterace pod uzlem „*“.' },
      { t: 'ul', items: [
        '<b>Sekvence (součet a + b):</b> kořen <code>Součet</code> se rozkládá na tři poduzly bez šipek. Provedou se v pořadí <b>zleva doprava</b>: nejdřív <code>čti(a, b)</code>, pak <code>s := a + b</code>, nakonec <code>piš(s)</code>.',
        '<b>Selekce (absolutní hodnota):</b> uzel s otazníkem <code>? x &lt; 0</code> znamená větvení – provede se jen <b>jedna</b> z větví pod ním: při splnění levá větev <code>ano</code> (<code>x := −x</code>), při nesplnění pravá větev <code>ne</code> (prázdný blok <code>—</code> nic nemění).',
        '<b>Iterace (součet 1 … n):</b> uzel s hvězdičkou <code>* dokud i ≤ n</code> značí cyklus – celý podstrom pod ním (zleva doprava <code>s := s + i</code> a pak <code>i := i + 1</code>) se opakuje tak dlouho, dokud podmínka platí.'
      ] },
      { t: 'flow', title: 'Postup v testu: 3. Plošný strukturogram (Nassi–Shneiderman)', steps: [
        { h: 'Svislý sloupec bez šipek', x: 'Nech si na papíře dost široký pruh a skládej jednotlivé příkazy jako <b>obdélníky nalepené těsně pod sebe</b> (vstup, příprava, výpočet, výstup).' },
        { h: 'Vložení selekce', x: 'V obdélníku podmínky nakresli šikmé čáry od horních rohů doprostřed spodní hrany (nahoře podmínka, v rozích <code>ano</code> / <code>ne</code>) a pod něj rozděl pruh svisle na levý a pravý blok větví.' },
        { h: 'Vložení cyklu', x: 'Nakresli horní pruh s textem <code>dokud … opakuj</code> a k němu vlevo svislý pás po celé výšce těla; dovnitř vpravo naskládej obdélníky těla cyklu.' },
        { h: 'Kontrola shora dolů', x: 'Přečti diagram jedním pohledem shora dolů: žádné šipky, každý vnořený blok je přesně uvnitř své větve nebo svého cyklu.' }
      ] },
      { t: 'svg', title: 'Plošný strukturogram: příklad sekvence, selekce a iterace', x: UPP.flatSSI(), cap: 'Tytéž tři příklady v plošném strukturogramu: sekvence jako obdélníky nad sebou, selekce s trojúhelníkovou podmínkou a dvěma sloupci, iterace s horní lištou a levým pruhem.' },
      { t: 'ul', items: [
        '<b>Sekvence (součet a + b):</b> čteš jednoduše <b>shora dolů</b> – nejdřív horní obdélník <code>čti(a, b)</code>, hned pod ním <code>s := a + b</code> a nakonec <code>piš(s)</code>. Žádné šipky nejsou potřeba.',
        '<b>Selekce (absolutní hodnota):</b> v trojúhelníku nahoře se vyhodnotí <code>x &lt; 0 ?</code> a výpočet pokračuje dolů buď levým sloupcem (<code>ano</code> → <code>x := −x</code>), nebo pravým sloupcem (<code>ne</code> → nic). Pod oběma sloupci se tok zase automaticky spojí na plnou šířku.',
        '<b>Iterace (součet 1 … n):</b> nad cyklem se provede <code>s := 0; i := 1</code>. Horní lišta <code>dokud i ≤ n opakuj</code> a levý svislý pruh tvoří „rám“ cyklu – vše uvnitř vpravo (<code>s := s + i</code>, pak <code>i := i + 1</code>) se opakuje, dokud podmínka platí; až přestane platit, výpočet pokračuje pod rámem na <code>piš(s)</code>.'
      ] },
      { t: 'tip', x: '<b>Čtyři rychlé kontroly před odevzdáním testu:</b> (1) do stromečkového ani plošného strukturogramu <b>nikdy nekresli šipky</b>; (2) u vývojového diagramu popiš u každého kosočtverce obě větve <code>ano</code> / <code>ne</code>; (3) v cyklu <code>dokud</code> se zpětná šipka vrací <b>nad</b> kosočtverec (do slučovacího kolečka), ne až za něj; (4) otestuj si nakreslený diagram na 1–2 malých číslech (třeba $x = -3$ a $x = 5$, nebo $A = 17, B = 5$).' }
    ] },
    { title: 'Znaky a klíčová slova pseudokódu', blocks: [
      { t: 'p', x: 'Pseudokód spojuje běžná česká klíčová slova s matematickými a programátorskými operátory tak, aby šel algoritmus číst nezávisle na konkrétním programovacím jazyce. Největší pozornost si zaslouží rozdíl mezi přiřazením (<code>:=</code>) a porovnáním rovnosti (<code>=</code>), a dvojice celočíselných operátorů <code>div</code> a <code>mod</code>.' },
      { t: 'grid', head: ['Znak / klíčové slovo', 'Význam', 'Příklad'], rows: [
        ['<code>:=</code> (nebo <code>←</code>)', '<b>přiřazení</b> – spočte výraz vpravo a uloží ho do proměnné vlevo', '<code>x := x + 1</code> (zvětší x o 1)'],
        ['<code>;</code>', '<b>oddělovač příkazů</b> v posloupnosti', '<code>x := 9; y := 7;</code>'],
        ['<code>začátek … konec</code>', '<b>složený příkaz (blok)</b> – sdruží více příkazů (tělo cyklu, větve, programu; program končí <code>konec.</code>)', '<code>začátek x := x − 1; y := y + 2; konec;</code>'],
        ['<code>čti(x)</code> / <code>piš(x)</code>', '<b>vstup / výstup</b> – načte hodnotu ze vstupu, resp. vypíše výsledek', '<code>čti(A); piš(MOD);</code>'],
        ['<code>P[i]</code>, <code>M[i][j]</code>', '<b>indexování</b> – i-tý prvek pole, resp. prvek matice v řádku i a sloupci j', '<code>MAX := P[1]</code>'],
        ['<code>EOF(F)</code>', '<b>konec souboru</b> (End of File) – pravda, když už v souboru F nejsou další data', '<code>dokud ne EOF(F) opakuj</code>'],
        ['<code>+</code>, <code>−</code>, <code>*</code> (<code>·</code>), <code>/</code>', '<b>aritmetické operace</b> – součet, rozdíl, součin, reálné dělení', '<code>7 / 2 = 3,5</code>'],
        ['<code>div</code>', '<b>celočíselné dělení</b> – jen celá část podílu (bez zbytku)', '<code>17 div 5 = 3</code> · <code>7 div 2 = 3</code>'],
        ['<code>mod</code>', '<b>zbytek po celočíselném dělení</b>', '<code>17 mod 5 = 2</code> · sudé: <code>x mod 2 = 0</code>'],
        ['<code>=</code>', '<b>porovnání rovnosti</b> (nic nemění, vrací pravda/nepravda)', '<code>jestliže x = 0 pak …</code>'],
        ['<code>&lt;&gt;</code> (nebo <code>≠</code>)', '<b>nerovnost</b> („nerovná se“)', '<code>dokud číslo &lt;&gt; 0 opakuj</code>'],
        ['<code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code> (<code>≤</code>), <code>&gt;=</code> (<code>≥</code>)', '<b>porovnání velikosti</b> (menší, větší, menší/větší nebo rovno)', '<code>dokud MOD &gt;= B opakuj</code>'],
        ['<code>and</code> / <code>or</code> / <code>not</code> (<code>ne</code>)', '<b>logické operátory</b> – a zároveň / nebo / negace podmínky', '<code>x &gt; 0 and x &lt; 10</code> · <code>ne EOF(F)</code>'],
        ['<code>jestliže … pak … [jinak …]</code>', '<b>selekce (větvení)</b> – při splnění podmínky větev <code>pak</code>, jinak <code>jinak</code>', '<code>jestliže x &lt; y pak x := x + 2 jinak y := y * 3</code>'],
        ['<code>dokud … opakuj …</code>', '<b>cyklus s podmínkou na začátku</b> – opakuje se, dokud podmínka platí (může proběhnout 0×)', '<code>dokud MOD ≥ B opakuj MOD := MOD − B;</code>'],
        ['<code>opakuj … dokud …</code>', '<b>cyklus s podmínkou na konci</b> – proběhne vždy aspoň 1×', '<code>opakuj čti(x) dokud x &gt; 0;</code>'],
        ['<code>pro i od a do b opakuj …</code>', '<b>cyklus s pevným počtem opakování</b> – proměnná i projde celá čísla od a do b', '<code>pro i od 1 do 4 opakuj …</code>']
      ] },
      { t: 'tip', x: 'Nezaměňuj <b><code>:=</code></b> (zapisuje novou hodnotu do proměnné) a <b><code>=</code></b> (jen se ptá, jestli jsou dvě hodnoty stejné). Stejně tak <b><code>/</code></b> je běžné dělení, zatímco <b><code>div</code></b> vrací jen celou část podílu.' }
    ] },
    { title: 'Příklady ze cvičení: MOD, mocnina, posloupnost', blocks: [
      { t: 'p', x: 'U cyklu sleduj hodnotu, která se po každém průchodu mění. Při výpočtu zbytku opakovaným odečítáním se například průběžná hodnota zmenšuje o dělitele. Jakmile je menší než dělitel, další odečtení by vedlo k zápornému číslu a cyklus končí.' },
      { t: 'ex', src: 'Cvičení 5', x: '<b>MOD A, B</b> – zbytek po celočíselném dělení A číslem B (A, B celá kladná, načtená ze vstupu). Postup: od A odečítáme B tak dlouho, dokud zbytek není menší než B.' },
      { t: 'svg', title: 'MOD A, B: vývojový diagram, stromečkový a plošný strukturogram', x: UPP.modFlowDiagram(), cap: 'Vlevo vývojový diagram (cyklus = slučovací kolečko + kosočtverec + zpětná šipka), uprostřed stromečkový strukturogram (čtyři větve zleva doprava, hvězdička * označuje cyklus), vpravo plošný strukturogram (vnořený obdélník pod „dokud“ bez šipek).' },
      { t: 'grid', head: ['Pseudokód', 'C++'], rows: [
        ['začátek<br>&nbsp;&nbsp;čti(A); čti(B);<br>&nbsp;&nbsp;MOD := A;<br>&nbsp;&nbsp;dokud MOD ≥ B opakuj<br>&nbsp;&nbsp;&nbsp;&nbsp;MOD := MOD − B;<br>&nbsp;&nbsp;piš(MOD);<br>konec.', 'cin &gt;&gt; A; cin &gt;&gt; B;<br>MOD = A;<br>while (MOD &gt;= B)<br>&nbsp;&nbsp;{ MOD = MOD − B; }<br>cout &lt;&lt; MOD;']
      ] },
      { t: 'p', x: 'Testovací tabulka pro $A = 17$, $B = 5$: MOD = $17 \\to 12 \\to 7 \\to 2$, protože $2 \\lt 5$, cyklus končí; výsledek <b>2</b> ($17 \\bmod 5 = 2$ ✔).' },
      { t: 'ex', src: 'Cvičení 5', x: '<b>Obecná mocnina $X^{Y}$</b> bez funkce mocniny (X, Y celá kladná): MOC := 1; I := 1; <b>dokud $I \\le Y$</b> opakuj { MOC := MOC · X; I := $I + 1$ }; piš MOC. Test pro $X = 3$, $Y = 4$: MOC = $1 \\to 3 \\to 9 \\to 27 \\to \\boldsymbol{81}$.' },
      { t: 'ex', src: 'Cvičení 5', x: '<b>N-tý člen geometrické posloupnosti</b> $A_{N} = A_{1} \\cdot Q^{N - 1}$: čti A1, Q, N; AN := A1; I := 1; <b>dokud $I \\le N - 1$</b> opakuj { AN := AN · Q; I := $I + 1$ }; piš AN. Test $A_{1} = 2$, $Q = 3$, $N = 5$: $2 \\cdot 3^{4} = \\boldsymbol{162}$.' },
      { t: 'warn', x: 'Ve stromečkovém strukturogramu u posloupnosti je u cyklu ponechána podmínka „$I \\le Y$“ z předchozího příkladu – správně je <b>$I \\le N - 1$</b> (jak je i v plošném strukturogramu a vývojovém diagramu na téže stránce).' }
    ] },
    { title: 'Příklady ze cvičení: MIN a MAX', blocks: [
      { t: 'p', x: 'Úloha: vybrat <b>maximální a minimální prvek</b> z celých čísel. Algoritmus je u všech tří zdrojů dat stejný (první prvek = počáteční MAX i MIN, v cyklu dvě selekce), liší se jen <b>čtení dat</b> a <b>podmínka cyklu</b>:' },
      { t: 'table', head: ['Zdroj čísel', 'Příprava', 'Podmínka cyklu', 'Posun na další prvek'], rows: [
        ['<b>pole P</b> (100 prvků, C++ int $P[101]$)', 'I := 1; MAX := $P[1]$; MIN := $P[1]$', '$I \\le 100$', 'I := $I + 1$; prvek $P[I]$'],
        ['<b>sekvenční soubor F</b> (neznámý počet prvků)', 'otevři F; čti X z F; MAX := X; MIN := X', 'ne $\\mathrm{EOF}(F)$', 'čti X z F'],
        ['<b>klávesnice</b> (konec = 0)', 'čti X; MAX := X; MIN := X', '$X \\ne 0$', 'čti X']
      ] },
      { t: 'flow', title: 'Tělo cyklu (pro všechny varianty)', steps: [
        { h: 'Selekce 1', x: 'je-li prvek &gt; MAX, pak MAX := prvek' },
        { h: 'Selekce 2', x: 'je-li prvek &lt; MIN, pak MIN := prvek' },
        { h: 'Posun', x: 'načti / vyber další prvek' }
      ] },
      { t: 'ex', src: 'Cvičení 5', x: 'Z klávesnice 4, 9, −2, 7, 0: MAX = MIN = 4; 9 → MAX = 9; −2 → MIN = −2; 7 beze změny; 0 ukončí cyklus a <b>nezapočítá se</b>. Výstup: <b>MAX = 9, MIN = −2</b>.' },
      { t: 'widget', name: 'minmax', how: ['Zadej čísla; u „klávesnice“ nula ukončí zadávání a nezapočítá se, u „pole“ se projdou všechny prvky.', 'Každý krok ukazuje dvě selekce: je prvek větší než MAX? je menší než MIN?', 'Počáteční MAX a MIN je vždy první prvek dat.'], title: 'Hledání MAX a MIN krok za krokem' },
      { t: 'tip', x: 'Počáteční MAX a MIN musí být <b>skutečný prvek</b> dat (první), ne pevná konstanta – jinak by nefungovaly pro libovolná čísla (např. všechna záporná). Datová struktura určuje strukturu programu: pole → cyklus s pevným počtem opakování, soubor → cyklus do EOF.' }
    ] },
    { title: 'Příklady ze cvičení: matice a diagonály', blocks: [
      { t: 'p', x: 'Matice M velikosti $N \\times N$ $(N = 20)$, C++ <code>int M[21][21]</code> (číslování od 1, proto rozsah 21); I = řádek, J = sloupec. <b>Hlavní diagonála:</b> $I = J$, nad ní $I \\lt J$, pod ní $I \\gt J$. <b>Vedlejší diagonála:</b> $I = N - J + 1$, nad ní $I \\lt N - J + 1$, pod ní $I \\gt N - J + 1$.' },
      { t: 'ex', src: 'Cvičení 5', x: '<b>Zjisti počet lichých a součet sudých čísel</b> v matici celých kladných čísel (a) na vedlejší diagonále, (b) pod hlavní diagonálou. Dva vnořené cykly (I od 1 do 20, J od 1 do 20); POL := 0; SOS := 0; uvnitř selekce: <b>(a) je-li $I = 20 - J + 1$</b>, resp. <b>(b) je-li $I \\gt J$</b> → další selekce <b>je-li M[I][J] mod 2 = 0</b>, pak SOS := SOS + M[I][J], jinak POL := POL + 1. Na konci piš POL, SOS.' },
      { t: 'tip', x: 'Počet prvků: vedlejší diagonála má $N = 20$ prvků, pod hlavní diagonálou je $N(N - 1)/2 = 190$ prvků.' }
    ] }
  ],
  mistakes: [
    'Považovat za algoritmus postup, který <b>nemusí skončit</b> nebo v jehož kroku není jednoznačně dáno, co dál (porušení konečnosti / determinismu).',
    'Tvrdit, že správnost algoritmu „ověří“ několik povedených testů – testy mohou správnost jen <b>vyvrátit</b> (protipříklad).',
    'Zaměnit paměťovou složitost s délkou programu – určují ji nároky na <b>reprezentaci dat</b>.',
    'V rozkladu použít jiný způsob než sekvenci, selekci a iteraci (např. libovolný skok).',
    'Nastavit počáteční MIN / MAX na pevnou konstantu místo prvního prvku; u klávesnice započítat ukončující 0.'
  ],
  qa: [
    { q: 'Co je algoritmus a jaké má vlastnosti?', a: 'Konečná posloupnost elementárních kroků, kde je po každém kroku jednoznačně dáno, co dál. Vlastnosti: mechanický, deterministický, hromadný a univerzální, konečný (rezultativní), správný (korektní).' },
    { q: 'Jak se ověřuje správnost algoritmu?', a: 'Obecně jen u velmi jednoduchých; u složitějších se testuje parciální korektnost. Nesprávnost stačí vyvrátit jediným protipříkladem; průběh se zapisuje do testovací tabulky, testovací data pokrývají všechny cesty, hraniční a nepřípustné hodnoty.' },
    { q: 'Čím se liší časová a prostorová složitost?', a: 'Časová (operační) je počet operací v nejhorším nebo průměrném případě; prostorová je dána paměťovými nároky na reprezentaci dat, ne délkou programu. Obě se vyjadřují asymptoticky (řádem růstu).' },
    { q: 'Seřaďte složitosti od nejmenší po největší.', a: '$1 \\lt \\log n \\lt n \\lt n \\cdot \\log n \\lt n^{2} \\lt n^{3} \\lt 2^{n} \\lt n! \\lt n^{n}$ (konstantní, logaritmická, lineární, linearitmická, kvadratická, kubická, exponenciální, faktoriální).' },
    { q: 'Jak se zapisuje algoritmus?', a: 'Volným textem, graficky (vývojový diagram, stromečkový a plošný strukturogram) a formálně (pseudokód, program).' },
    { q: 'Popište typy uzlů vývojového diagramu.', a: 'Počátek (0 vstupů, 1 výstup), konec (1 vstup, 0 výstupů), výkonný (1, 1), rozhodovací (1 vstup, 2 výstupy), slučovací (2 vstupy, 1 výstup).' },
    { q: 'Jaké jsou základní konstrukce strukturovaného návrhu?', a: 'Sekvence (výkonné bloky za sebou), selekce (rozhodovací blok se dvěma větvemi a slučovací bod) a iterace (cyklus). Rozklad se provádí shora dolů a jiné způsoby rozkladu nejsou přípustné.' },
    { q: 'Jaké jsou výhody a nevýhody stromečkových a plošných strukturogramů?', a: 'Stromečkové: nelze sestavit nestrukturovaný algoritmus, zjemňování a pojmenování celků; nevýhoda – nenormalizované, vyjadřují rozklad, ne časovou následnost. Plošné: názorný publikační nástroj, časová následnost zachována; nevýhoda – není kam psát názvy celků a obtížný odhad velikosti ploch.' },
    { q: 'Určete x, y, z: x := 9; y := 7; z := $x + y$; jestliže $x \\lt y$ pak x := $x + 2$ jinak y := $y \\cdot 3$.', a: '$z = 16$, podmínka $9 \\lt 7$ neplatí → $y = 21$. Výsledek $x = 9$, $y = 21$, $z = 16$.' },
    { q: 'Navrhněte algoritmus pro zbytek po dělení A mod B bez operace mod.', a: 'MOD := A; dokud MOD ≥ B opakuj MOD := MOD − B; výsledek je MOD. Např. 17 mod 5: $17 \\to 12 \\to 7 \\to 2$.' },
    { q: 'Jak najít maximum a minimum ze čísel zadávaných z klávesnice, konec je 0?', a: 'Načti X; MAX := MIN := X; dokud $X \\ne 0$ opakuj: je-li X &gt; MAX, MAX := X; je-li X &lt; MIN, MIN := X; načti X. Nakonec piš MAX, MIN (ukončující 0 se nezapočítá).' },
    { q: 'Jaké podmínky vybírají prvky na vedlejší diagonále a pod hlavní diagonálou matice $N \\times N$?', a: 'Vedlejší diagonála: $I = N - J + 1$ (pro $N = 20$ je $I = 20 - J + 1$). Pod hlavní diagonálou: $I \\gt J$.' }
  ]
});
