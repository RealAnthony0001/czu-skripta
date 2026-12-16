registerTopic({
  id: 'binarni-kody', order: 8, icon: '🛡️', title: 'Binární kódy, Hammingova vzdálenost a zabezpečení', src: 'podklady', lec: [2], sem: [3], where: 'Přednáška 2 + Cvičení 3',
  summary: 'Hammingova vzdálenost a minimální kódová vzdálenost, rozdělení kódů (zabezpečující, samoopravný), paritní bit a Hammingův kód SEC / SEC DED – s vypočteným příkladem.',
  vocab: [
    { w: 'Hammingova vzdálenost d(X, Y)', x: 'Počet bitů, ve kterých se dvě stejně dlouhá kódová slova liší.' },
    { w: 'd<sub>min</sub>', x: 'Minimální Hammingova vzdálenost přes všechny dvojice <i>různých</i> kódových slov kódu.' },
    { w: 'Paritní bit', x: 'Doplňkový bit, který zajišťuje sudý / lichý počet jedniček ve slově.' },
    { w: 'Syndrom', x: 'Výsledek kontroly parit; číslo pozice chybného bitu (0 = bez chyby).' },
    { w: 'SEC / DED', x: 'Single Error Correcting – oprava 1 chyby / Double Error Detecting – detekce 2 chyb.' }
  ],
  key: [
    '<b>$d(X, Y) = \\sum |x_{i} - y_{i}|$</b> = počet bitů, ve kterých se $X$ a $Y$ liší.',
    '<b>$d_{\\text{min}} \\ge 1$</b> kód · <b>≥ 2</b> zabezpečující (detekuje $d_{\\text{min}} - 1$ chyb) · <b>≥ 3</b> samoopravný (opraví $(d_{\\text{min}} - 1)$ div 2 chyb).',
    '<b>Paritní bit</b> zvýší $d_{\\text{min}}$ z 1 na 2: sudá parita → počet 1 sudý, lichá → lichý.',
    '<b>Hammingův kód (SEC):</b> $d_{\\text{min}} = 3$; paritní bity na pozicích 1, 2, 4, 8, …; podmínka <b>$m + k + 1 \\le 2^{k}$</b>.',
    '<b>SEC DED</b> = SEC + bit celkové parity → navíc detekuje chybu ve dvou bitech.'
  ],
  sections: [
    { title: 'Hammingova vzdálenost', blocks: [
      { t: 'p', x: 'Binární kódová slova délky $n$ lze chápat jako body (vrcholy jednotkové krychle) v n-rozměrném prostoru. Vzdálenost bodů = nejmenší počet hran na cestě mezi nimi.' },
      { t: 'def', term: 'Hammingova vzdálenost', x: '$d(X, Y) = \\sum_{i=1}^{n} |x_{i} - y_{i}|$ – <b>počet bitů, ve kterých se $X$ a $Y$ liší</b>.' },
      { t: 'def', term: 'Minimální kódová vzdálenost', x: '$d_{\\text{min}} = \\min d(X_{i}, X_{j})$ pro všechny dvojice <b>různých</b> kódových slov kódu K $(i \\ne j)$.' },
      { t: 'svg', title: '3bitová slova jako vrcholy krychle', x: UPP.cubeDiagram(), cap: 'Sudá parita vybere každý druhý vrchol – žádná dvě vybraná slova nejsou sousední, proto $d_{\\text{min}} = 2$.' },
      { t: 'ex', x: '<b>Příklad:</b> $X = 0110$, $Y = 1100$ → liší se na 1. a 3. pozici → $d(X, Y) = 2$. Kód $\\{000, 011, 101, 110\\}$ má $d_{\\text{min}} = 2$ (liší se vždy $v \\ge 2$ bitech) – je zabezpečující (sudá parita).' }
    ] },
    { title: 'Rozdělení kódů podle d<sub>min</sub>', blocks: [
      { t: 'p', x: 'Schopnost kódu odhalit nebo dokonce opravit chybu při přenosu závisí přímo na jeho minimální kódové vzdálenosti $d_{\\text{min}}$. Čím víc bitů je potřeba změnit, aby se jedno platné slovo změnilo na jiné, tím větší prostor neplatných slov mezi nimi leží.' },
      { t: 'svg', title: 'Minimální Hammingova vzdálenost a schopnost kódu', x: UPP.dminDiagram(), cap: 'Čím dál jsou kódová slova od sebe, tím víc chyb se pozná nebo opraví.' },
      { t: 'p', x: 'Každý kód, který splňuje definici, má $d_{\\text{min}} \\ge 1$ a žádné zabezpečení. <b>Zabezpečující kód</b> má $d_{\\text{min}} \\ge 2$ a detekuje obecně <b>$d_{\\text{min}} - 1$</b> chyb. <b>Samoopravný kód</b> má $d_{\\text{min}} \\ge 3$ a opraví obecně <b>$(d_{\\text{min}} - 1)$ div 2</b> chyb.' },
      { t: 'tip', x: 'Paritní bit: $d_{\\text{min}} = 2$ → detekce 1 chyby, ale <b>nelze opravit</b> (nevíme kde). Hammingův kód: $d_{\\text{min}} = 3$ → detekce 2, oprava 1 chyby.' }
    ] },
    { title: 'Paritní bit (zabezpečující kód)', blocks: [
      { t: 'p', x: 'Příjemce může odhalit chybu, pokud předem ví, zda má být počet jedniček sudý, nebo lichý. Odesílatel proto doplní takový bit, aby dohodnutá parita vyšla. Změna jediného bitu ji obrátí, ale dvě změny ji vrátí zpět a kontrola je nezachytí.' },
      { t: 'p', x: 'Kódy s $d_{\\text{min}} = 1$ se rozšíří o <b>paritní bit $p$</b>: $X\' = (x_{1}, \\dots, x_{n}, p)$.' },
      { t: 'versus', cols: [
        { h: 'Sudá parita', items: ['počet jedniček v $X\'$ je <b>sudý</b>', '$p = x_{1} \\oplus x_{2} \\oplus \\dots \\oplus x_{n}$'] },
        { h: 'Lichá parita', items: ['počet jedniček v $X\'$ je <b>lichý</b>', '$p = \\neg (x_{1} \\oplus \\dots \\oplus x_{n})$'] }
      ] },
      { t: 'ex', x: 'Data 1011001 mají čtyři jedničky. <b>Sudá parita:</b> $p = 0$ → 10110010. <b>Lichá parita:</b> $p = 1$ → 10110011. Přijatá slova s opačnou paritou → chyba (liché počty chyb).' },
      { t: 'warn', x: 'Paritní bit odhalí chybu v <b>lichém počtu</b> bitů; dvě chyby se navzájem „vyruší“ a zůstanou nepoznány.' }
    ] },
    { title: 'Samoopravný kód – Hammingův kód SEC', blocks: [
      { t: 'p', x: 'Jediný paritní bit pozná, <i>že</i> nastala chyba, ale neví <i>kde</i>. Abys mohl chybný bit i opravit, musí kontrola ukázat <b>přesné číslo pozice chyby</b> (1 až $m + k$), nebo 0 (bez chyby) – to je celkem $m + k + 1$ možných výsledků. Každý paritní bit dává při kontrole jednu odpověď „sedí / nesedí“ (0 nebo 1), takže $k$ paritních bitů rozliší nejvýše $2^{k}$ stavů. Odtud plyne podmínka počtu paritních bitů pro $m$ datových bitů ($d_{1} \\dots d_{m}$) a $k$ paritních bitů ($p_{1} \\dots p_{k}$):' },
      { t: 'def', term: 'Podmínka počtu paritních bitů', x: '$m + k + 1 \\le 2^{k}$. Pro $m = 4$ vychází $k = 3$ $(4 + 3 + 1 = 8 \\le 8)$; pro $m = 8$ vychází $k = 4$ $(8 + 4 + 1 = 13 \\le 16)$.' },
      { t: 'p', x: '<b>Proč jsou paritní bity právě na pozicích 1, 2, 4, 8 … (mocniny dvojky)?</b> V binárním zápisu mají mocniny dvojky vždy <b>jedinou jedničku</b> (<code>001</code>, <code>010</code>, <code>100</code>). Každý paritní bit proto leží jen ve své vlastní kontrolní skupině a nezasahuje do ostatních paritních bitů – každý se dá spočítat přímo z datových bitů. Každá pozice ve slově je pak hlídaná unikátní kombinací paritních bitů, která odpovídá přímo jejímu binárnímu číslu.' },
      { t: 'flow', title: 'Konstrukce Hammingova kódu', steps: [
        { h: 'Očísluj pozice', x: '1, 2, 3, 4, … a napiš si je binárně (<code>001</code>, <code>010</code>, <code>011</code> …)' },
        { h: 'Parity na mocniny 2', x: 'pozice 1, 2, 4, 8 … jsou paritní bity $p_{1}, p_{2}, p_{3}, p_{4} \\dots$' },
        { h: 'Zbytek datové bity', x: '$d_{1}, d_{2}, \\dots$ postupně na ostatní pozice (3, 5, 6, 7 …)' },
        { h: 'Spočti parity', x: '$p_{k}$ hlídá všechny pozice, které mají v binárním zápisu <b>1 na $k$-tém místě zprava</b> (sudá parita = XOR)' }
      ] },
      { t: 'grid', head: ['Pozice', '1', '2', '3', '4', '5', '6', '7', '8'], rows: [
        ['Bit', '$p_{1}$', '$p_{2}$', '$d_{1}$', '$p_{3}$', '$d_{2}$', '$d_{3}$', '$d_{4}$', '$p_{4}$']
      ] },
      { t: 'svg', title: 'Co který paritní bit kontroluje (m = 4, k = 3)', x: UPP.hammingGrid(), cap: 'Jak obrázek číst: podívej se na binární číslo sloupce. Řádek $p_{1}$ hlídá sloupce končící jedničkou (<code>..1</code>: pozice 1, 3, 5, 7), $p_{2}$ jedničku uprostřed (<code>.1.</code>: 2, 3, 6, 7) a $p_{3}$ první jedničku (<code>1..</code>: 4, 5, 6, 7). Červený puntík je sám paritní bit, modré puntíky jsou datové bity, ze kterých se počítá jeho sudá parita. Při kontrole pak nesedící řádky dají zespoda nahoru ($s_{3}s_{2}s_{1}$) přímo binární číslo chybné pozice.' },
      { t: 'p', x: '<b>Jak díky tomu funguje oprava chyby (syndrom)?</b> Představ si, že se při přenosu pokazí bit na <b>pozici 5</b> (binárně <code>101</code>). V obrázku vidíš ve sloupci 5 puntíky v řádcích $p_{3}$ a $p_{1}$, ale ne v řádku $p_{2}$. Příjemce přepočítá sudou paritu všech tří řádků: v řádku $p_{3}$ parita nesedí ($s_{3} = 1$), v řádku $p_{2}$ sedí ($s_{2} = 0$) a v řádku $p_{1}$ nesedí ($s_{1} = 1$). Když tyto výsledky složíš v pořadí $s_{3}s_{2}s_{1}$, vyjde <code>101</code>$_{2} = \\boldsymbol{5}$ – tedy přesné číslo pozice, kterou stačí převrátit zpět.' },
      { t: 'p', x: '<b>Proč jsou všude XORy ($\\oplus$)?</b> Operace XOR více bitů v podstatě jen počítá, jestli je v řadě <b>lichý počet jedniček</b> (výsledek <b>1</b>), nebo <b>sudý počet jedniček</b> (výsledek <b>0</b>) – je to sčítání bez přenosu ($1 \\oplus 1 = 0$, $1 \\oplus 1 \\oplus 1 = 1$). Proto přesně řeší <b>sudou paritu</b>:<br>• <b>Při kódování</b> dá XOR datových bitů ve skupině rovnou hodnotu paritního bitu $p_{k}$: když je v datech jedniček sudý počet, $p_{k} = 0$; když lichý, $p_{k} = 1$, takže i s paritním bitem je jedniček vždy sudý počet.<br>• <b>Při kontrole (syndrom $s_{k}$)</b> uděláme XOR všech bitů skupiny včetně $p_{k}$: bez chyby vyjde sudý počet jedniček → <b>0</b>; při změně jednoho bitu vyjde lichý počet → <b>1</b>.' },
      { t: 'ul', items: [
        '<b>$p_{1}$</b> (pozice 1, <code>..1</code>): 1 bit použij, 1 vynech → $p_{1} = d_{1} \\oplus d_{2} \\oplus d_{4} \\oplus d_{5} \\oplus d_{7} \\oplus d_{9} \\oplus \\dots$',
        '<b>$p_{2}$</b> (pozice 2, <code>.1.</code>): 2 bity použij, 2 vynech → $p_{2} = d_{1} \\oplus d_{3} \\oplus d_{4} \\oplus d_{6} \\oplus d_{7} \\oplus d_{10} \\oplus \\dots$',
        '<b>$p_{3}$</b> (pozice 4, <code>1..</code>): 4 použij, 4 vynech → $p_{3} = d_{2} \\oplus d_{3} \\oplus d_{4} \\oplus d_{8} \\oplus \\dots$ (pozice 5–7, 12–15)'
      ] },
      { t: 'ex', x: '<b>Jak složit kódové slovo pro data 1011</b> ($d_{1} = 1, d_{2} = 0, d_{3} = 1, d_{4} = 1$):<br>1. Připravíme 7 pozic a na datové pozice (3, 5, 6, 7) zapíšeme bity <code>1, 0, 1, 1</code>: pozice 1–7 jsou zatím <code>[p₁, p₂, 1, p₃, 0, 1, 1]</code>.<br>2. Dopočítáme paritní bity tak, aby v každé skupině byl sudý počet jedniček (XOR):<br>• $p_{1}$ (poz. 3, 5, 7 = $d_{1}, d_{2}, d_{4}$): $1 \\oplus 0 \\oplus 1 = \\boldsymbol{0}$ (dvě jedničky → sudé → doplníme 0)<br>• $p_{2}$ (poz. 3, 6, 7 = $d_{1}, d_{3}, d_{4}$): $1 \\oplus 1 \\oplus 1 = \\boldsymbol{1}$ (tři jedničky → liché → doplníme 1)<br>• $p_{3}$ (poz. 5, 6, 7 = $d_{2}, d_{3}, d_{4}$): $0 \\oplus 1 \\oplus 1 = \\boldsymbol{0}$ (dvě jedničky → sudé → doplníme 0)<br>3. Dosadíme $p_{1}=0, p_{2}=1, p_{3}=0$ na pozice 1, 2, 4 a přečteme všech 7 bitů zleva doprava → kódové slovo je <b><code>0110011</code></b>.' },
      { t: 'grid', head: ['Pozice', '1 ($p_{1}$)', '2 ($p_{2}$)', '3 ($d_{1}$)', '4 ($p_{3}$)', '5 ($d_{2}$)', '6 ($d_{3}$)', '7 ($d_{4}$)'], rows: [
        ['1. Dosadíme data', '?', '?', '1', '?', '0', '1', '1'],
        ['2. Dopočteme parity', '<b>0</b>', '<b>1</b>', '1', '<b>0</b>', '0', '1', '1']
      ] },
      { t: 'ex', x: '<b>Oprava chyby na tomtéž slově:</b> odeslali jsme <code>0110011</code>, ale přijato bylo <code>0110<b>1</b>11</code> (chyba na pozici 5).<br>Příjemce spočte XOR každé skupiny včetně paritního bitu:<br>• $s_{1}$ (poz. 1, 3, 5, 7): $0 \\oplus 1 \\oplus 1 \\oplus 1 = \\boldsymbol{1}$ (tři jedničky → chyba!)<br>• $s_{2}$ (poz. 2, 3, 6, 7): $1 \\oplus 1 \\oplus 1 \\oplus 1 = \\boldsymbol{0}$ (čtyři jedničky → v pořádku)<br>• $s_{3}$ (poz. 4, 5, 6, 7): $0 \\oplus 1 \\oplus 1 \\oplus 1 = \\boldsymbol{1}$ (tři jedničky → chyba!)<br>Syndrom $(s_{3}s_{2}s_{1}) = 101_{2} = \\boldsymbol{5}$ → bit na pozici 5 převrátíme z 1 zpět na 0 a dostaneme původní <code>0110011</code>.' },
      { t: 'widget', name: 'hamming', how: ['Vyber počet datových bitů m (4 nebo 8), zadej data a případně pozici chyby.', 'Kroky: rozmístění paritních bitů na pozice 1, 2, 4, 8 → výpočet parit → kódové slovo → přenos s chybou → syndrom → oprava.', 'Syndrom $s_{k}$…$s_{1}$ je binárně číslo chybné pozice.'], title: 'Hammingův kód SEC krok za krokem (zkus vlastní data a chybu)', cap: 'Vyber $m = 4$ nebo 8, zadej datové bity a pozici chyby; widget spočte parity, syndrom a opraví chybný bit.' },
    ] },
    { title: 'Princip zabezpečení pamětí – SEC a SEC DED', blocks: [
      { t: 'p', x: 'Bit uložený v paměti se může sám od sebe změnit, například vlivem rušení nebo záření. Paměť proto k datům uloží i několik kontrolních bitů a při čtení je spočítá znovu. Shodují-li se s uloženými, data jsou v pořádku. Neshodují-li se, vzorec neshod – syndrom – ukáže přímo na místo chyby, takže se bit převrátí zpět a program o ničem neví. Používá se to hlavně u serverů, kde by nepozorovaná chyba mohla poškodit data.' },
      { t: 'flow', title: 'Cesta dat přes zabezpečenou paměť', steps: [
        { h: 'Generátor parity', x: 'z $d_{1}$…$d_{m}$ spočte $p_{1}$…$p_{k}$' },
        { h: 'Hlavní paměť', x: 'uloží datové i paritní bity' },
        { h: 'Generátor + komparátor', x: 'znovu spočte parity $p\'$ a porovná je s uloženými → syndromy' },
        { h: 'Korektor', x: 'podle syndromu opraví chybný bit' }
      ] },
      { t: 'warn', x: 'SEC <b>chybu ve dvou bitech opraví špatně</b>. Proto se používá <b>SEC DED</b>: SEC kód rozšířený o bit celkové parity (sudá / lichá) – umí navíc <b>detekovat chybu ve dvou bitech</b>.' }
    ] },
    { title: 'Příklady ze cvičení: vzdálenosti, parita, návrh kódů', blocks: [
      { t: 'p', x: 'Při porovnání dvou stejně dlouhých slov počítáme pozice, na kterých se bity liší. Pro celý kód je rozhodující nejbližší dvojice, protože právě mezi jejími slovy stačí k záměně nejméně změn. Nestačí tedy porovnat první slovo se všemi ostatními.' },
      { t: 'p', x: '<b>Hammingovy vzdálenosti a $d_{\\text{min}}$</b> – zapíšeme všechny dvojice a vezmeme nejmenší vzdálenost:' },
      { t: 'grid', head: ['Kód', 'Vzdálenosti', '$d_{\\text{min}}$', 'Druh'], rows: [
        ['A 1011, B 0001, C 0110, D 1101', 'AB 2, AC 3, AD 2, BC 3, BD 2, CD 3', '<b>2</b>', 'zabezpečující'],
        ['A 1011, B 0001, C 0110, D 1111 <small>(slajd C03)</small>', 'AB 2, AC 3, AD 1, BC 3, BD 3, CD 2', '<b>1</b>', 'jen kód (A a D se liší v 1 bitu)'],
        ['P 000011, Q 111111, R 001010', 'PQ 4, PR 2, QR 4', '<b>2</b>', 'zabezpečující'],
        ['R 00000, S 11111, T 00011, U 11100', 'RS 5, RT 2, RU 3, ST 3, SU 2, TU 5', '<b>2</b>', 'zabezpečující'],
        ['X 10100, $Y$ 00101, Z 10010', 'XY 2, XZ 2, YZ 4', '<b>2</b>', 'zabezpečující'],
        ['A 100, B 111, C 101', 'AB 2, AC 1, BC 1', '<b>1</b>', 'jen kód']
      ] },
      { t: 'ex', src: 'Cvičení 3', x: '<b>Úprava kódu na samoopravný:</b> $X$ 10100, $Y$ 00101, Z 10010 má $d_{\\text{min}} = 2$. Změníme $X$ na <b>11100</b>: $d(X, Y) = 3$, $d(X, Z) = 3$, $d(Y, Z) = 4$ → $d_{\\text{min}} = \\boldsymbol{3}$ – samoopravný kód (opraví $(3 - 1)$ div $2 = 1$ chybu).' },
      { t: 'ex', src: 'Cvičení 3', x: '<b>Paritní bit při přenosu přes RS-232:</b> znak „@“ má v ASCII kód $64 = 0100\\ 0000$ (jedna jednička). <b>Lichá parita:</b> počet jedniček už je lichý → $p = 0$, přenese se 0100 0000 <b>0</b>. <b>Sudá parita:</b> $p = 1$ → 0100 0000 <b>1</b>.' },
      { t: 'ex', src: 'Cvičení 3', x: '<b>4bitový zabezpečující kód pro 8 objektů A–H:</b> osm objektů potřebuje 3 datové bity $(2^{3} = 8)$ a čtvrtý je sudá parita: A 0000, B 0011, C 0101, D 0110, E 1001, F 1010, G 1100, H 1111 (všechna slova mají sudý počet jedniček → $d_{\\text{min}} = 2$). Řešení ze cvičení používá stejnou množinu slov v jiném pořadí (A 0000, B 0011, C 1100, D 1010, E 0101, F 0110, G 1001, H 1111).' },
      { t: 'ex', src: 'Cvičení 3', x: '<b>Lze pro objekty P, Q, R, S, T realizovat 5bitový a 6bitový samoopravný kód?</b> Podle podmínky $m + k + 1 \\le 2^{k}$ pro 5 bitů vyjde nejvýše $m = 2$ datové bity $(k = 3)$ → <b>4 kódová slova &lt; 5</b> – 5bitový kód <b>nelze</b>. Pro 6 bitů je $m = 3$, $k = 3$ $(3 + 3 + 1 = 7 \\le 8)$ → až 8 slov – <b>lze</b>. Například P 000000, Q 000111, R 111000, S 011011, T 101101 (všechny vzájemné vzdálenosti ≥ 3).' },
      { t: 'warn', x: 'Ve slajdu cvičení je u 6bitového kódu předvyplněno P 000000, Q 000111, R 111000, T 111111 a S zůstává prázdné. K této čtveřici <b>žádné šesté slovo s $d \\ge 3$ ke všem čtyřem neexistuje</b> – T musí být zvoleno jinak (např. 101101 jako výše).' }
    ] },
    { title: 'Kolik kódových slov lze vytvořit (cvičení)', blocks: [
      { t: 'p', x: 'Každá další volná bitová pozice zdvojnásobí počet možných slov. Kontrolní bity ale nemůžeme volit nezávisle, protože jejich hodnoty určuje pravidlo kódu. Než začneš počítat, rozliš celkovou délku slova a počet bitů, do kterých lze uložit vlastní zprávu.' },
      { t: 'p', x: 'Pro délku slova $n$ bitů (kód, zabezpečující kód, samoopravný kód, SEC DED kód):' },
      { t: 'ul', items: [
        '<b>kód $(d_{\\text{min}} \\ge 1)$:</b> všechna slova, tedy <b>$2^{n}$</b>,',
        '<b>zabezpečující $(d_{\\text{min}} \\ge 2)$:</b> $n - 1$ datových bitů + paritní bit → <b>$2^{n - 1}$</b>,',
        '<b>samoopravný $(d_{\\text{min}} \\ge 3)$:</b> největší m, pro které existuje $k = n - m$ s $m + k + 1 \\le 2^{k} \\to \\boldsymbol{2^{m}}$,',
        '<b>SEC DED:</b> SEC kód délky $n - 1$ (bit celkové parity je navíc) → $2^{m}$ pro m z $n - 1$ bitů.'
      ] },
      { t: 'grid', head: ['Délka slova n', 'Kód', 'Zabezpečující', 'Samoopravný (m, k)', 'SEC DED (m, $k + 1$ bit)'], rows: [
        ['8 bitů (1 byte)', '256', '128', '16 $(m = 4, k = 4)$', '16 $(m = 4, k = 3 + 1)$'],
        ['9 bitů', '512', '256', '32 $(m = 5, k = 4)$', '16 $(m = 4, k = 4 + 1)$'],
        ['11 bitů', '2 048', '1 024', '128 $(m = 7, k = 4)$', '64 $(m = 6, k = 4 + 1)$'],
        ['13 bitů', '8 192', '4 096', '512 $(m = 9, k = 4)$', '256 $(m = 8, k = 4 + 1)$']
      ] },
      { t: 'tip', x: 'Kontrola pro $n = 11$: $m = 7$, $k = 4$ → $7 + 4 + 1 = 12 \\le 16$ ✔, ale $m = 8$, $k = 3$ → $8 + 3 + 1 = 12 \\gt 8$ ✘. Počty platí pro <b>Hammingův kód</b> podle podmínky z přednášky.' }
    ] },
    { title: 'Příklad: Hammingův kód pro 8 datových bitů (cvičení)', blocks: [
      { t: 'p', x: '<b>Zadání:</b> data <b>11010110</b> ($d_{8}$ … $d_{1}$). Počet paritních bitů: $m = 8$ → $8 + k + 1 \\le 2^{k}$: $k = 3$ → $12 \\gt 8$ ✘; $\\boldsymbol{k = 4} \\to 13 \\le 16$ ✔. Kódové slovo má 12 bitů, paritní bity na pozicích 1, 2, 4, 8.' },
      { t: 'grid', head: ['Pozice', '12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1'], rows: [
        ['binárně', '1100', '1011', '1010', '1001', '1000', '0111', '0110', '0101', '0100', '0011', '0010', '0001'],
        ['bit', '$d_{8}$', '$d_{7}$', '$d_{6}$', '$d_{5}$', '$p_{4}$', '$d_{4}$', '$d_{3}$', '$d_{2}$', '$p_{3}$', '$d_{1}$', '$p_{2}$', '$p_{1}$'],
        ['hodnota', '1', '1', '0', '1', '<b>1</b>', '0', '1', '1', '<b>1</b>', '0', '<b>0</b>', '<b>1</b>']
      ] },
      { t: 'ul', items: [
        '$p_{1} = d_{1} \\oplus d_{2} \\oplus d_{4} \\oplus d_{5} \\oplus d_{7} = 0 \\oplus 1 \\oplus 0 \\oplus 1 \\oplus 1 = \\boldsymbol{1}$',
        '$p_{2} = d_{1} \\oplus d_{3} \\oplus d_{4} \\oplus d_{6} \\oplus d_{7} = 0 \\oplus 1 \\oplus 0 \\oplus 0 \\oplus 1 = \\boldsymbol{0}$',
        '$p_{3} = d_{2} \\oplus d_{3} \\oplus d_{4} \\oplus d_{8} = 1 \\oplus 1 \\oplus 0 \\oplus 1 = \\boldsymbol{1}$',
        '$p_{4} = d_{5} \\oplus d_{6} \\oplus d_{7} \\oplus d_{8} = 1 \\oplus 0 \\oplus 1 \\oplus 1 = \\boldsymbol{1}$'
      ] },
      { t: 'p', x: 'Kódové slovo (pozice $12 \\to 1$): <b>1101 1011 1001</b>. Při čtení se parity spočítají znovu $(p\')$ a <b>syndrom</b> $s_{i} = p_{i} \\oplus p\'_{i}$.' },
      { t: 'versus', cols: [
        { h: 'Chyba v datovém bitu', items: ['přijato <b>1001 1011 1001</b> (změněn bit na pozici $11 = d_{7}$)', 'syndromy $s_{1} = 1$, $s_{2} = 1$, $s_{3} = 0$, $s_{4} = 1$ → $s_{4}s_{3}s_{2}s_{1} = 1011 = \\boldsymbol{11}$', '<b>více než jeden syndrom = 1</b> → chyba v datovém bitu na pozici 11 → bit zneguj'] },
        { h: 'Chyba v paritním bitu', items: ['přijato <b>1101 1011 0001</b> (změněn bit na pozici $4 = p_{3}$)', 'jediný nenulový syndrom $s_{3} = 1$ → $s_{4}s_{3}s_{2}s_{1} = 0100 = \\boldsymbol{4}$', '<b>pouze jeden syndrom = 1</b> → chyba v paritním bitu $p_{3}$ (data jsou v pořádku)'] }
      ], x: 'Syndrom je „adresa chyby“: když přečtené parity nesedí, jejich součet dá přímo číslo pozice, kde je chybný bit. Chyba v datovém bitu naruší několik paritních kontrol najednou (proto je jich víc), kdežto chyba v paritním bitu naruší jedinou kontrolu – tu, jejíž je sám výsledkem. Opravuje se negací bitu na pozici udané syndromem.' }
    ] }
  ],
  mistakes: [
    'Zaměnit „detekovat“ a „opravit“: $d_{\\text{min}} = 2$ chybu jen odhalí, opravit umí až $d_{\\text{min}} \\ge 3$.',
    'Do $d_{\\text{min}}$ započítat i vzdálenost slova od sebe samého (0) – bere se jen $i \\ne j$.',
    'Paritní bity Hammingova kódu dát na pozice 1, 3, 5 … – správně jsou na pozicích 1, 2, 4, 8 … (mocniny dvou).',
    'Říct, že paritní bit opraví chybu – jen ji detekuje (a jen lichý počet chyb).'
  ],
  qa: [
    { q: 'Co je Hammingova vzdálenost? Určete $d(0110, 1100)$.', a: 'Počet bitů, ve kterých se dvě kódová slova liší. 0110 a 1100 se liší na 1. a 3. pozici → $d = 2$.' },
    { q: 'Co je minimální kódová vzdálenost a jak rozděluje kódy?', a: '$d_{\\text{min}}$ = nejmenší vzdálenost mezi dvěma různými kódovými slovy. $d_{\\text{min}} \\ge 1$ kód, ≥ 2 zabezpečující (detekuje $d_{\\text{min}} - 1$ chyb), ≥ 3 samoopravný (opraví $(d_{\\text{min}} - 1)$ div 2 chyb).' },
    { q: 'Kolik chyb detekuje a opraví kód s $d_{\\text{min}} = 5$?', a: 'Detekuje $d_{\\text{min}} - 1 = 4$ chyby a opraví $(5 - 1)$ div $2 = 2$ chyby.' },
    { q: 'Jak se konstruuje zabezpečující kód pomocí paritního bitu?', a: 'Ke slovu X = ($x_{1}$…$x_{n}$) se přidá bit $p$ tak, aby počet jedniček byl sudý $(p = x_{1} \\oplus \\dots \\oplus x_{n})$ nebo lichý $(p = \\neg (x_{1} \\oplus \\dots \\oplus x_{n}))$.' },
    { q: 'Doplňte sudý paritní bit k datům 1011001.', a: 'Data mají 4 jedničky (sudý počet) → $p = 0$, slovo 10110010.' },
    { q: 'Jaká podmínka platí pro počet paritních bitů k samoopravného kódu a kolik jich je třeba pro 8 datových bitů?', a: '$m + k + 1 \\le 2^{k}$. Pro $m = 8$ je $k = 4$ $(13 \\le 16)$; pro $m = 4$ je $k = 3$.' },
    { q: 'Na jakých pozicích jsou paritní bity v Hammingově kódu?', a: 'Na pozicích rovných mocnině dvou: 1, 2, 4, 8, 16, …; ostatní pozice obsazují datové bity.' },
    { q: 'Zakódujte data 1011 Hammingovým kódem (SEC).', a: '$p_{1} = d_{1} \\oplus d_{2} \\oplus d_{4} = 0$, $p_{2} = d_{1} \\oplus d_{3} \\oplus d_{4} = 1$, $p_{3} = d_{2} \\oplus d_{3} \\oplus d_{4} = 0$ → 0110011.' },
    { q: 'Čím se liší SEC a SEC DED?', a: 'SEC $(d_{\\text{min}} = 3)$ opraví chybu v jednom bitu, ale dvě chyby opraví špatně. SEC DED přidá bit celkové parity a umí navíc detekovat chybu ve dvou bitech.' },
    { q: 'Určete $d_{\\text{min}}$ kódu A 1011, B 0001, C 0110, D 1101.', a: '$d(A, B) = 2$, $d(A, C) = 3$, $d(A, D) = 2$, $d(B, C) = 3$, $d(B, D) = 2$, $d(C, D) = 3$ → $d_{\\text{min}} = 2$ (zabezpečující kód).' },
    { q: 'Jaký paritní bit se přenáší u znaku „@“ (ASCII $64 = 01000000$) při liché a sudé paritě?', a: 'Kód má jednu jedničku: lichá parita $p = 0$ (010000000), sudá parita $p = 1$ (010000001).' },
    { q: 'Kolik nejvýše kódových slov lze vytvořit při 11 bitech: kód, zabezpečující, samoopravný, SEC DED?', a: 'Kód $2^{11} = 2\\ 048$; zabezpečující $2^{10} = 1\\ 024$; samoopravný $m = 7$ $(k = 4) \\to 2^{7} = 128$; SEC DED: SEC na 10 bitech $m = 6$ + celková parita → $2^{6} = 64$.' },
    { q: 'Je možné vytvořit 5bitový samoopravný kód pro 5 objektů?', a: 'Ne: pro 5 bitů vychází nejvýše $m = 2$ datové bity $(k = 3) \\to 4$ slova. Pro 6 bitů ano ($m = 3$, $k = 3$ → až 8 slov).' },
    { q: 'Jak se pozná chyba v datovém a v paritním bitu u Hammingova kódu?', a: 'Syndrom ($s_{k}$ … $s_{1}$) dává pozici chyby. Je-li více než jeden syndrom roven 1, je chyba v datovém bitu; je-li roven 1 jen jeden, je chyba v paritním bitu (pozice je mocnina dvou).' }
  ]
});
