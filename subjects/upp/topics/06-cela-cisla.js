registerTopic({
  id: 'cela-cisla', order: 6, icon: '➕', title: 'Celá čísla: doplňkový kód a aritmetika', src: 'podklady', lec: [2], sem: [4], where: 'Přednáška 2 + Cvičení 4',
  summary: 'Kódování celých čísel v doplňkovém kódu, výpočet doplňku (negace + 1), sčítání pomocí přenosů a detekce přetečení, násobení a dělení mocninou dvojky posuvem bitů.',
  vocab: [
    { w: 'Číslo s pevnou řádovou čárkou', x: 'Celé číslo (kladné i záporné) uložené v 1–4 bajtech.' },
    { w: 'Doplňkový kód', x: 'Způsob uložení znaménkových celých čísel: záporné $X$ se uloží jako $X + 2^{n}$.' },
    { w: 'Doplněk d(x)', x: 'Číslo, pro které $x + d(x) = 0$, tedy $d(x) = -x$.' },
    { w: 'Přenos (Carry)', x: 'Bit $c_{i}$, který se přenáší do vyššího řádu při sčítání.' },
    { w: 'Přeplnění (overflow)', x: 'Výsledek se nevejde do zvoleného počtu bitů.' }
  ],
  key: [
    'Binární čísla v počítači <b>nemají znaménko</b> → záporná čísla se převádějí na nezáporná (doplňkový kód).',
    '<b>n-bitový doplňkový kód:</b> rozsah <b>$-2^{n - 1}$ … $2^{n - 1} - 1$</b> (8 bitů: −128 … 127; 4 bity: −8 … 7).',
    '<b>Znaménko = první bit zleva:</b> 0 → nezáporné, 1 → záporné.',
    '<b>Doplněk −x:</b> zneguj všechny bity $(0 \\leftrightarrow 1)$ a <b>přičti 1</b>.',
    '<b>Přetečení:</b> $v = c_{n} \\oplus c_{n - 1} = 1$ → výsledek nelze vyjádřit. <b>Násobení $2^{k}$</b> = posun vlevo (zprava nuly); <b>dělení $2^{k}$</b> = posun vpravo (zleva kopie znaménkového bitu).'
  ],
  sections: [
    { title: 'Doplňkový kód', blocks: [
      { t: 'p', x: 'Záporné číslo by šlo uložit jako znaménko a velikost, jenže pak by existovaly dvě nuly a odčítání by potřebovalo zvláštní obvod. Doplňkový kód to řeší jinak: představ si počítadlo, které má jen $n$ bitů a po nejvyšší hodnotě přeskočí zpátky na nulu. Krok dozadu z nuly pak skončí na samých jedničkách, a ty proto znamenají $-1$. Kladná a záporná čísla tak leží na jednom kruhu a sčítačka s nimi pracuje stejně, aniž by o znaménku cokoli věděla.' },
      { t: 'def', term: 'Doplňkový kód', x: 'Pro celé číslo $X$ a délku kódového slova $n$ platí:', items: ['je-li $X \\ge 0$, pak <b>$X\' = X$</b>', 'je-li $X \\lt 0$, pak <b>$X\' = X + 2^{n}$</b>', 'kódové slovo $X\'$ (desítkové číslo) se převede do dvojkové soustavy'] },
      { t: 'versus', cols: [
        { h: 'Vlastnosti', items: ['nezáporné číslo: první bit zleva <b>0</b>', 'záporné číslo: první bit zleva <b>1</b>', 'vhodný pro aritmetické operace (sčítá se stejně)'] },
        { h: 'Rozsah $n$ bitů', items: ['$-2^{n - 1}$ … $2^{n - 1} - 1$', '8 b: −128 … +127', '4 b: −8 … +7'] }
      ] },
      { t: 'svg', title: '4bitový doplňkový kód na kruhu', x: UPP.wheelDiagram(), cap: 'Přičítání 1 = krok po směru hodinových ručiček. Přechod ze 7 (0111) na −8 (1000) je přeplnění.' },
      { t: 'grid', head: ['Číslo X', 'Kód $X\'$ (8 bitů)'], rows: [
        ['+53', '0011 0101'], ['−53', '1100 1011'], ['+5', '0000 0101'], ['−4', '1111 1100'], ['−20', '1110 1100'], ['+127', '0111 1111'], ['−128', '1000 0000']
      ] }
    ] },
    { title: 'Doplněk čísla (změna znaménka)', blocks: [
      { t: 'p', x: 'Změnit znaménko v doplňkovém kódu znamená najít číslo, které s původním dá v součtu nulu. Sečteš-li číslo s jeho negací bit po bitu, vyjdou samé jedničky, tedy $-1$. K nule chybí právě jedna, a proto se k negaci jednička přičítá. Díky tomu se odčítání mění na sčítání: $a - b$ se spočítá jako $a + d(b)$. Pozor na krajní hodnotu – nejmenší záporné číslo v daném počtu bitů kladný protějšek nemá.' },
      { t: 'def', term: 'Doplněk d(x)', x: '$x + d(x) = 0$, tedy $d(x) = -x$.', items: ['v binárním zápisu $x$ <b>zaměníme všechny 0 za 1 a 1 za 0</b>', 'pak <b>binárně přičteme 1</b>'] },
      { t: 'ex', x: '<b>$d(53)$:</b> $53 = 0011\\ 0101$ → negace $1100\\ 1010 \\to +1 = \\boldsymbol{1100\\ 1011} = -53$.<br><b>$d(-53)$:</b> 1100 1011 → negace $0011\\ 0100 \\to +1 = \\boldsymbol{0011\\ 0101} = 53$. Dvojí doplněk dává původní číslo.' },
      { t: 'tip', x: 'Rychlé čtení záporného čísla: zneguj bity, přičti 1 a výsledek označ minus. $1111\\ 1100 \\to 0000\\ 0011 + 1 = 0000\\ 0100 = 4$ → hodnota <b>−4</b>.' }
    ] },
    { title: 'Sčítání v doplňkovém kódu', blocks: [
      { t: 'p', x: 'V doplňkovém kódu se kladná i záporná čísla sčítají stejným binárním postupem bez ohledu na znaménko. Čísla $A = (a_{n - 1} \\dots a_{0})$ a $B = (b_{n - 1} \\dots b_{0})$ jsou $n$-bitová čísla v doplňkovém kódu, kde nejvyšší bit zleva ($n - 1$) je znaménkový.' },
      { t: 'flow', title: 'Postup', steps: [
        { h: 'Přenosy C', x: '$c_{0} = 0$; $c_{i + 1} = 1$, pokud alespoň <b>dvě</b> z hodnot $a_{i}$, $b_{i}$, $c_{i}$ jsou 1' },
        { h: 'Součet S', x: '$s_{i} = a_{i} \\oplus b_{i} \\oplus c_{i}$' },
        { h: 'Validace', x: '$v = c_{n} \\oplus c_{n - 1}$' }
      ] },
      { t: 'warn', x: '<b>SUM a CARRY v testu:</b> SUM = řetězec S ($n$ bitů), CARRY = <b>celý řetězec přenosů $C = c_{n}$ … $c_{0}$</b> ($n + 1$ bitů, poslední je vždy $c_{0} = 0$), ne jen přenos z nejvyššího řádu. Oba jsou podle slajdu binární řetězce; uváděj je <b>binárně i šestnáctkově</b> (bity se seskupí po čtveřicích zprava, CARRY má 9 bitů → 3 hex. číslice: 1 $0000\\ 0000 = 100_{16}$).' },
      { t: 'widget', name: 'dopln', how: ['Vyber počet bitů a zadej čísla $x$ a $y$; operaci + nebo −.', 'Kroky ukazují zakódování operandů, sčítání po bitech s přenosy, příznak přetečení $v = c_{n} \\oplus c_{n - 1}$ a výsledek.', 'Odčítání $x - y$ se počítá jako $x + (-y)$.', 'Poslední krok shrne odpověď ve tvaru testu: SUM a CARRY (celý řetězec C) binárně i šestnáctkově a platnost.'], sol: '<b>$100 + 50$ v 8 bitech:</b> $01100100 + 00110010 = 10010110$, $c_{8} = 0$, $c_{7} = 1$ → $v = 1$ = <b>přetečení</b> (150 se do rozsahu −128 … 127 nevejde). <b>$5 - 3$ ve 4 bitech:</b> $0101 + 1101 = (1)0010 = 2$; přenos z nejvyššího řádu se zahodí, $v = 0$ → výsledek je správný.', title: 'Sčítání a odčítání v doplňkovém kódu s příznakem přetečení' },
      { t: 'ex', x: '<b>8 bitů: $X = -117$, $Y = -32$ (typ testové úlohy).</b> $117 = 0111\\ 0101$ → negace $1000\\ 1010 \\to +1 \\to X = \\boldsymbol{1000\\ 1011}$; $32 = 0010\\ 0000$ → $1101\\ 1111 \\to +1 \\to Y = \\boldsymbol{1110\\ 0000}$. Přenos vznikne jen v nejvyšším řádu $(1 + 1)$.' },
      { t: 'grid', head: ['řád', '8', '7', '6', '5', '4', '3', '2', '1', '0'], rows: [
        ['C (carry)', '<b>1</b>', '<b>0</b>', '0', '0', '0', '0', '0', '0', '0'],
        ['$X = -117$', '', '1', '0', '0', '0', '1', '0', '1', '1'],
        ['$Y = -32$', '', '1', '1', '1', '0', '0', '0', '0', '0'],
        ['S (sum)', '', '0', '1', '1', '0', '1', '0', '1', '1']
      ] },
      { t: 'p', x: '<b>SUM = $0110\\ 1011 = \\mathrm{6B}_{16}$</b>, <b>CARRY = 1 $0000\\ 0000 = 100_{16}$</b>, $v = c_{8} \\oplus c_{7} = 1 \\oplus 0 = 1$ → <b>neplatný</b> (přetečení): −149 je pod −128, S by se četlo jako +107.' },
      { t: 'ex', x: '<b>8 bitů: $100 + 50 = 150$</b> přeteče (rozsah ≤ 127): $0110\\ 0100 + 0011\\ 0010 = 1001\\ 0110$ (−106).' }
    ] },
    { title: 'Jak se počítá příznak přetečení (overflow)', blocks: [
      { t: 'p', x: 'U čísel bez znaménka stačí sledovat přenos z nejvyššího řádu ($c_{n}$). V doplňkovém kódu to ale <b>nestačí</b>: při sčítání záporných čísel přenos $c_{n} = 1$ vzniká běžně i u úplně správného výsledku (třeba $+5 + (-4) = +1$). Proto se porovnávají <b>dva nejvyšší přenosy</b> v řetězci $C = c_{n}\\,c_{n - 1}\\,\\dots\\,c_{1}\\,c_{0}$: přenos <b>do</b> znaménkového bitu ($c_{n - 1}$, druhý bit zleva) a přenos <b>ze</b> znaménkového bitu ($c_{n}$, první bit zleva).' },
      { t: 'def', term: 'Validační kritérium (příznak přetečení v)', x: 'Příznak přetečení je nonekvivalence (XOR) dvou nejvyšších přenosů: <b>$v = c_{n} \\oplus c_{n - 1}$</b>.', items: [
        '<b>$v = 0$</b> (přenosy $c_{n}$ a $c_{n - 1}$ jsou <b>stejné</b>: 0,0 nebo 1,1) → bez přeplnění, $S$ vyjadřuje správný součet $A + B$ (případný přenos $c_{n} = 1$ se zahazuje)',
        '<b>$v = 1$</b> (přenosy $c_{n}$ a $c_{n - 1}$ se <b>liší</b>: 0,1 nebo 1,0) → došlo k <b>přeplnění (overflow)</b>, součet $A + B$ se do $n$ bitů nevejde a $S$ je neplatné'
      ] },
      { t: 'flow', title: 'Výpočet příznaku v krok za krokem', steps: [
        { h: '1. Spočítej přenosy C', x: 'zprava od $c_{0} = 0$ až po $c_{n}$ (celkem $n + 1$ bitů; pro 4 bity $c_{4}\\dots c_{0}$, pro 8 bitů $c_{8}\\dots c_{0}$)' },
        { h: '2. Vyber $c_{n}$ a $c_{n - 1}$', x: 'vezmi <b>první dva bity zleva</b> v řetězci $C$ (přenos ze znaménkového řádu a přenos do něj)' },
        { h: '3. Proveď XOR', x: '$v = c_{n} \\oplus c_{n - 1}$: stejné bity dají 0 (platí), různé dají 1 (přetečení)' }
      ] },
      { t: 'p', x: '<b>Proč vzorec $c_{n} \\oplus c_{n - 1}$ funguje?</b> Podívej se na samotný znaménkový řád ($n - 1$): při sčítání dvou <b>kladných</b> čísel ($0 + 0$) nemůže vzniknout přenos ven ($c_{n} = 0$), takže když z nižších řádů přijde $c_{n - 1} = 1$, přepne znaménkový bit součtu na 1 (záporný výsledek → přetečení, $0 \\oplus 1 = 1$). Při sčítání dvou <b>záporných</b> čísel ($1 + 1$) naopak vždy vznikne přenos ven ($c_{n} = 1$); aby znaménkový bit zůstal 1, musí přijít i $c_{n - 1} = 1$, jinak vyjde v součtu 0 (kladný výsledek → přetečení, $1 \\oplus 0 = 1$). U čísel <b>opačného znaménka</b> ($0 + 1$ nebo $1 + 0$) platí vždy $c_{n} = c_{n - 1}$, takže $v = 0$ a přetečení nikdy nenastane.' },
      { t: 'grid', head: ['$c_{n}$', '$c_{n - 1}$', '$v = c_{n} \\oplus c_{n - 1}$', 'Výsledek', '4bitový příklad (rozsah $-8 \\dots +7$)'], rows: [
        ['0', '0', '<b>0</b>', 'platí', '$(+2) + (+3) = +5$: $0010 + 0011 = 0101$, $C = \\boldsymbol{00}100$'],
        ['1', '1', '<b>0</b>', 'platí ($c_{4}$ se zahodí)', '$(+5) + (-4) = +1$: $0101 + 1100 = 0001$, $C = \\boldsymbol{11}000$'],
        ['0', '1', '<b>1</b>', '<b>přetečení nahoru</b>', '$(+5) + (+4) = +9$: $0101 + 0100 = 1001$ ($-7$), $C = \\boldsymbol{01}000$'],
        ['1', '0', '<b>1</b>', '<b>přetečení dolů</b>', '$(-5) + (-4) = -9$: $1011 + 1100 = 0111$ ($+7$), $C = \\boldsymbol{10}000$']
      ] },
      { t: 'tip', x: '<b>Rychlá křížová kontrola:</b> přetečení nastane právě tehdy, když sčítáš dvě čísla <b>stejného znaménka</b> ($a_{n - 1} = b_{n - 1}$) a výsledek má <b>opačné znaménko</b> ($s_{n - 1} \\ne a_{n - 1}$). Čísla opačného znaménka nikdy nepřetečou.' }
    ] },
    { title: 'Násobení a dělení mocninou dvojky', blocks: [
      { t: 'p', x: 'Stejně jako v desítkové soustavě násobíme a dělíme deseti pouhým posunem řádové čárky, ve dvojkové soustavě nahradí násobení i dělení mocninou dvojky ($2^{k}$) rychlý <b>bitový posun</b> o $k$ míst. V doplňkovém kódu je přitom klíčové, jaký bit se doplňuje na uvolněná místa, aby se u záporných čísel zachovalo znaménko.' },
      { t: 'versus', cols: [
        { h: 'Násobení $S = X \\cdot 2^{k}$', items: ['binární řetězec $X$ se <b>posune o k míst vlevo</b>', 'zprava se doplní vždy <b>0</b>', 'pozor na přeplnění'] },
        { h: 'Dělení $D = X$ div $2^{k}$', items: ['řetězec $X$ se <b>posune o k míst vpravo</b>', 'zleva se doplní <b>kopie znaménkového bitu $x_{n - 1}$</b>', '$M = X \\bmod 2^{k}$ = odsunutých k bitů'] }
      ] },
      { t: 'svg', title: 'Dělení mocninou dvojky = posun vpravo', x: UPP.shiftDiagram(), cap: '$X = -20$ v doplňkovém kódu posunutý o 2 místa vpravo dá $X$ div $4 = -5$: zleva se doplní kopie znaménkového bitu a dva odsunuté bity vpravo jsou zbytek (mod).' },
      { t: 'ex', x: '<b>−20 div 4:</b> $-20 = 1110\\ 1100$ → posun o 2 vpravo, zleva 1: $1111\\ 1011 = \\boldsymbol{-5}$, zbytek (odsunuté bity) $00 = 0$.<br><b>−13 div 4:</b> $-13 = 1111\\ 0011$ → $1111\\ 1100 = \\boldsymbol{-4}$, zbytek $11 = 3$ $(-4 \\cdot 4 + 3 = -13)$.' },
      { t: 'p', x: 'Výsledek podílu nemusí být celé číslo – v doplňkovém kódu proto počítáme jen celočíselné dělení (<b>div</b>) a zbytek (<b>mod</b>); u záporných čísel se zaokrouhluje <b>dolů</b>.' }
    ] },
    { title: 'Přímý kód a kód s posunutou nulou (cvičení)', blocks: [
      { t: 'p', x: 'Kromě doplňkového kódu se pro čísla s pevnou řádovou čárkou probírají ještě dva kódy. <b>Kód s posunutou nulou</b> se používá pro <b>exponent</b> v IEEE 754.' },
      { t: 'versus', cols: [
        { h: 'Přímý kód ($n$ bitů)', items: ['interval <b>$\\langle -2^{n - 1} + 1, 2^{n - 1} - 1\\rangle$</b>', '$x\' = x$ pro $0 \\le x \\le 2^{n - 1} - 1$', '$x\' = \\boldsymbol{2^{n - 1} - x}$ pro $-2^{n - 1} + 1 \\le x \\le 0$', 'první bit = znaménko, zbytek = absolutní hodnota; existují <b>dvě nuly</b> – 000…0 kladná, 100…0 záporná'] },
        { h: 'Kód s posunutou nulou ($n$ bitů)', items: ['$x\'$ = <b>x + báze posunutí</b>; pro IEEE 754 je báze <b>$2^{n - 1} - 1$</b>', 'interval $\\boldsymbol{\\langle -2^{n - 1} + 1, 2^{n - 1}\\rangle } \\to \\langle 0, 2^{n} - 1\\rangle$', 'kladná čísla mají první bit 1, záporná 0'] }
      ] },
      { t: 'grid', head: ['x', 'Přímý kód', 'Doplňkový kód', 'Posunutá nula (báze 7)'], rows: [
        ['8', '—', '—', '1111'],
        ['7', '0111', '0111', '1110'],
        ['6', '0110', '0110', '1101'],
        ['5', '0101', '0101', '1100'],
        ['4', '0100', '0100', '1011'],
        ['3', '0011', '0011', '1010'],
        ['2', '0010', '0010', '1001'],
        ['1', '0001', '0001', '1000'],
        ['0', '0000 (+0), 1000 (−0)', '0000', '0111'],
        ['−1', '1001', '1111', '0110'],
        ['−2', '1010', '1110', '0101'],
        ['−3', '1011', '1101', '0100'],
        ['−4', '1100', '1100', '0011'],
        ['−5', '1101', '1011', '0010'],
        ['−6', '1110', '1010', '0001'],
        ['−7', '1111', '1001', '0000'],
        ['−8', '—', '1000', '—']
      ] },
      { t: 'ex', src: 'Cvičení 4', x: '<b>4bitový přímý kód</b> (interval $\\langle -7, 7\\rangle$): $6 \\to \\boldsymbol{0110}$; $-6 \\to x\' = 8 - (-6) = 14$ → <b>1110</b>; $-3 \\to 8 + 3 = 11$ → <b>1011</b>.<br><b>8bitový přímý kód</b> $(\\langle -127, 127\\rangle)$: $57 \\to \\boldsymbol{0011\\ 1001}$; $-48 \\to 128 + 48 = 176$ → <b>1011 0000</b>; $-100 \\to 228 \\to \\boldsymbol{1110\\ 0100}$.' },
      { t: 'ex', src: 'Cvičení 4', x: '<b>4bitový kód s posunutou nulou</b> (báze $2^{3} - 1 = 7$, interval $\\langle -7, 8\\rangle$): $6 \\to 6 + 7 = 13$ → <b>1101</b>; $-6 \\to 1 \\to \\boldsymbol{0001}$; $-3 \\to 4 \\to \\boldsymbol{0100}$.<br><b>8bitový</b> (báze 127, $\\langle -127, 128\\rangle$): $57 \\to 184 \\to \\boldsymbol{1011\\ 1000}$; $-48 \\to 79 \\to \\boldsymbol{0100\\ 1111}$; $-127 \\to 0 \\to \\boldsymbol{0000\\ 0000}$.' },
      { t: 'warn', x: 'Slajd o kódu s posunutou nulou tvrdí, že „kladná čísla a nula mají první bit 1 a nula je 100…0“. To platí jen pro posun $2^{n - 1}$. Pro posun <b>$2^{n - 1} - 1$</b>, který se v příkladech i v IEEE 754 používá, je <b>nula 0111…1</b> a první bit 1 mají až kladná čísla (viz tabulku: $0 \\to 0111$, $1 \\to 1000$). Také v příkladu s 8bitovým přímým kódem je u 57 uvedeno „111001“ – správně 0011 1001 (zkrácené nuly).' }
    ] },
    { title: 'Sčítání a odčítání – další příklady (cvičení)', blocks: [
      { t: 'p', x: '<b>Odčítání:</b> $x - y = x + d(y)$, tedy ke změně znaménka odečítaného se použije doplněk a čísla se sečtou jako dříve. Rozsah <b>n bitů</b> je $\\langle -2^{n - 1}, 2^{n - 1} - 1\\rangle$.' },
      { t: 'grid', head: ['Příklad', 'Kódy', 'Součet S', '$v = c_{n} \\oplus c_{n - 1}$', 'Výsledek'], rows: [
        ['6 bitů $(\\langle -32, 31\\rangle)$: $9 + (-18)$', '$001001 + 101110$', '110111', '$0 \\oplus 0 = 0$', 'platí: <b>−9</b>'],
        ['6 bitů: $18 + 15$', '$010010 + 001111$', '100001', '$0 \\oplus 1 = 1$', '<b>přeplnění</b> $(33 \\gt 31)$'],
        ['6 bitů: $25 - 11 = 25 + (-11)$', '$011001 + 110101$', '001110', '$1 \\oplus 1 = 0$', 'platí: <b>14</b>'],
        ['6 bitů: $-15 - 21$', '$110001 + 101011$', '011100', '$1 \\oplus 0 = 1$', '<b>přeplnění</b> $(-36 \\lt -32)$'],
        ['6 bitů: $-15 - 11$', '$110001 + 110101$', '100110', '$1 \\oplus 1 = 0$', 'platí: <b>−26</b>'],
        ['5 bitů $(\\langle -16, 15\\rangle)$: $-14 + (-10)$', '$10010 + 10110$', '01000', '$1 \\oplus 0 = 1$', '<b>přeplnění</b> ($-24 \\lt -16$; 01000 by se četlo jako +8)']
      ] },
      { t: 'ex', src: 'Cvičení 4', x: '<b>Postup u 5bitového příkladu $-14 + (-10)$:</b> −14: $14 = 01110$ → negace $10001 \\to +1 = 10010$. −10: $10 = 01010$ → $10101 \\to +1 = 10110$. Přenosy (od $c_{0}$): 0, 0, 1, 1, 0, $1 \\to c_{5} = 1$, $c_{4} = 0$ → $v = 1$.' },
      { t: 'ex', src: 'Cvičení 4', x: '<b>Násobení posunem (8 bitů):</b> $9 = 0000\\ 1001$ → ·$2 = 0001\\ 0010$ (18), ·$4 = 0010\\ 0100$ (36), ·$8 = 0100\\ 1000$ (72). $-9 = 1111\\ 0111$ → ·$2 = 1110\\ 1110$ (−18), ·$4 = 1101\\ 1100$ (−36), ·$8 = 1011\\ 1000$ (−72).<br><b>Dělení posunem (8 bitů):</b> $29 = 0001\\ 1101$ → posun o 3 vpravo (zleva 0): $0000\\ 0011 = \\boldsymbol{3}$ (29 div 8), odsunuté bity $101 = \\boldsymbol{5}$ (29 mod 8). $-29 = 1110\\ 0011$ → posun o 3 vpravo (zleva 1): $1111\\ 1100 = \\boldsymbol{-4}$ (−29 div 8), odsunuté bity $011 = \\boldsymbol{3}$ (−29 mod 8) – ověření: $-4 \\cdot 8 + 3 = -29$.' }
    ] }
  ],
  mistakes: [
    'Zapomenout po negaci bitů <b>přičíst 1</b>.',
    'Nezapsat počet bitů (n): doplňkový kód je určen délkou slova; 1100 je −4 ve 4 bitech, ale 12 v 8 bitech (0000 1100).',
    'Přenos z nejvyššího řádu $(c_{n})$ pokládat za přeplnění – rozhoduje až $v = c_{n} \\oplus c_{n - 1}$.',
    'Při dělení posunem vpravo doplnit zleva vždy 0 – u záporných čísel se doplňuje znaménkový bit.'
  ],
  qa: [
    { q: 'Jak se ukládají záporná celá čísla v počítači?', a: 'V doplňkovém kódu: záporné $X$ se uloží jako $X\' = X + 2^{n}$, kde $n$ je délka kódového slova, a převede se do dvojkové soustavy. První bit zleva je pak 1.' },
    { q: 'Jaký je rozsah čísel v 8bitovém doplňkovém kódu?', a: '−128 … +127 (obecně $-2^{n - 1}$ … $2^{n - 1} - 1$).' },
    { q: 'Jak získáme doplněk čísla? Najděte −53 v 8 bitech.', a: 'Zneguj všechny bity a přičti 1. $53 = 00110101$ → $11001010 \\to +1 = 11001011 = -53$.' },
    { q: 'Jak funguje sčítání dvou čísel v doplňkovém kódu?', a: 'Spočtou se přenosy $c_{i + 1}$ (1, pokud aspoň dvě z $a_{i}$, $b_{i}$, $c_{i}$ jsou 1; $c_{0} = 0$), součet $s_{i} = a_{i} \\oplus b_{i} \\oplus c_{i}$ a ověří se $v = c_{n} \\oplus c_{n - 1}$.' },
    { q: 'Kdy dojde k přeplnění?', a: 'Když $v = c_{n} \\oplus c_{n - 1} = 1$; výsledek nelze vyjádřit v $n$ bitech a S není součtem $A + B$.' },
    { q: 'Sečtěte ve 4bitovém doplňkovém kódu (+5) a (−4).', a: '$0101 + 1100 = 0001$ (+1). Přenosy $c_{3} = c_{4} = 1$ → $v = 0$, bez přeplnění.' },
    { q: 'Sečtěte ve 4bitovém doplňkovém kódu (+5) a (+4).', a: '$0101 + 0100 = 1001$; $v = 1$ → přeplnění (9 se do rozsahu −8…7 nevejde).' },
    { q: 'Jak se násobí a dělí mocninou dvojky v doplňkovém kódu?', a: 'Násobení $2^{k}$: posun o k míst vlevo, zprava nuly. Dělení $2^{k}$: posun o k míst vpravo, zleva kopie znaménkového bitu; odsunuté bity tvoří zbytek (mod).' },
    { q: 'Spočtěte −20 div 4 v 8 bitech.', a: '$-20 = 11101100$ → posun o 2 vpravo se znaménkovou 1: $11111011 = -5$.' },
    { q: 'Jak se ukládají čísla v přímém kódu? Uložte −6 ve 4 bitech.', a: 'Interval $\\langle -2^{n - 1} + 1, 2^{n - 1} - 1\\rangle$; záporné $x$ se uloží jako $x\' = 2^{n - 1} - x$. −6: $8 + 6 = 14 = 1110$ (první bit znaménko, zbytek absolutní hodnota; existují dvě nuly).' },
    { q: 'Co je kód s posunutou nulou? Uložte −3 ve 4 bitech.', a: '$x\' = x$ + báze posunutí, báze = $2^{n - 1} - 1$ (IEEE 754). Pro $n = 4$: báze 7, interval $\\langle -7, 8\\rangle$; $-3 \\to 4 = 0100$.' },
    { q: 'V 8bitovém doplňkovém kódu sečtěte $X = -117$ a $Y = -32$. Určete SUM, CARRY a platnost.', a: '$X = 1000\\ 1011$, $Y = 1110\\ 0000$ → SUM = $0110\\ 1011 = \\mathrm{6B}_{16}$, CARRY = 1 $0000\\ 0000 = 100_{16}$ ($c_{8}$ … $c_{0}$), $v = 1 \\oplus 0 = 1$ → neplatný (−149 se do −128 … 127 nevejde).' },
    { q: 'Jak se odčítá v doplňkovém kódu?', a: '$x - y = x + d(y)$: odečítané se nahradí svým doplňkem (negace bitů + 1) a čísla se sečtou; platnost se ověří $v = c_{n} \\oplus c_{n - 1}$.' },
    { q: 'V 6bitovém doplňkovém kódu sečtěte $18 + 15$. Je výsledek platný?', a: '$010010 + 001111 = 100001$, $c_{6} = 0$, $c_{5} = 1$ → $v = 1$ → přeplnění (33 se do $\\langle -32, 31\\rangle$ nevejde).' },
    { q: 'Spočtěte −29 div 8 a −29 mod 8 posunem v 8 bitech.', a: '$-29 = 11100011$ → posun o 3 vpravo se znaménkovou 1: $11111100 = -4$; odsunuté bity $011 = 3$ $(-4 \\cdot 8 + 3 = -29)$.' }
  ]
});
