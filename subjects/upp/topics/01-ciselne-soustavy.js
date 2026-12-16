registerTopic({
  id: 'ciselne-soustavy', order: 1, icon: '🔢', title: 'Číselné soustavy a převody', src: 'podklady', sem: [1], where: 'Cvičení 1',
  summary: 'Poziční soustavy se základem Z (2, 8, 10, 16), rozvoj čísla, převody do desítkové a z desítkové soustavy, převody 2 ↔ 8 ↔ 16 po skupinách bitů a převod desetinných čísel – s vypočtenými příklady.',
  vocab: [
    { w: 'Základ soustavy Z', x: 'Počet cifer soustavy; v desítkové $Z = 10$, ve dvojkové $Z = 2$.' },
    { w: 'Cifra (koeficient k)', x: 'Jedna číslice zápisu; vždy z množiny $\\{0, 1, \\dots, Z - 1\\}$.' },
    { w: 'Váha pozice', x: 'Mocnina základu $Z^{e}$, kterou se cifra na dané pozici násobí.' },
    { w: 'Dekadická / binární / oktalová / hexadecimální', x: 'Desítková / dvojková / osmičková / šestnáctková soustava.' },
    { w: 'Řádová čárka', x: 'Oddělovač celé a desetinné části (desetinná / binární čárka).' }
  ],
  key: [
    '<b>$Č_{10} = \\sum k_{e} \\cdot Z^{e}$</b> – rozvoj čísla; cifry jsou z {0 … $Z - 1$}.',
    '<b>Do desítkové:</b> sečti cifra × mocnina základu. <b>Z desítkové:</b> postupně odečítej největší mocniny základu.',
    '<b>$2 \\leftrightarrow 16$:</b> 1 hex cifra = <b>4 bity</b>. <b>$2 \\leftrightarrow 8$:</b> 1 oktalová cifra = <b>3 bity</b> (dělit zprava!).',
    '<b>$8 \\leftrightarrow 16$</b> nemá přímý převod – jde se přes dvojkovou soustavu.',
    'Desetinná část se převádí <b>násobením dvěma</b>: celá část výsledku je další bit.'
  ],
  sections: [
    { title: 'Soustava se základem Z', blocks: [
      { t: 'p', x: 'V běžném životě zapisujeme čísla v desítkové soustavě, ale stejný princip pozičního zápisu funguje pro libovolný základ $Z$. Hodnota každé cifry závisí na jejím místě v zápisu – násobí se příslušnou mocninou základu.' },
      { t: 'def', term: 'Rozvoj čísla', x: '$Č_{10} = k_{n}Z^{n} + \\dots + k_{1}Z^{1} + k_{0}Z^{0} + k_{-1}Z^{-1} + \\dots + k_{-m}Z^{-m}$, kde $k \\in \\{0, 1, \\dots, Z - 1\\}$ je cifra a Z základ soustavy.' },
      { t: 'p', x: 'Počítače pracují ve <b>dvojkové soustavě</b>, protože je mnohem snazší (a spolehlivější) rozlišit dva stavy (proud teče / neteče) než deset. Dlouhé binární zápisy se pro člověka zkracují v <b>osmičkové</b> a <b>šestnáctkové</b> soustavě; převod mezi nimi je snadný a jednoznačný (konečné číslo zůstane konečné).' },
      { t: 'svg', title: 'Mapa převodů', x: UPP.soustavyMap(), cap: 'Mezi osmičkovou a šestnáctkovou soustavou není přímý převod – vždy přes dvojkovou.' },
      { t: 'table', head: ['Soustava', 'Základ', 'Cifry'], rows: [
        ['Dvojková (binární)', '2', '0, 1'],
        ['Osmičková (oktalová)', '8', '0–7'],
        ['Desítková (dekadická)', '10', '0–9'],
        ['Šestnáctková (hexadecimální)', '16', '0–9, $A = 10$, $B = 11$, $C = 12$, $D = 13$, $E = 14$, $F = 15$']
      ] },
      { t: 'grid', head: ['Základ', 'Mocniny (od nejvyšší)'], rows: [
        ['2', '$2^{12} = 4096$ · $2^{11} = 2048$ · $2^{10} = 1024 \\cdot 512 \\cdot 256 \\cdot 128 \\cdot 64 \\cdot 32 \\cdot 16 \\cdot 8 \\cdot 4 \\cdot 2 \\cdot 1$'],
        ['8', '$8^{6} = 262\\ 144 \\cdot 32\\ 768 \\cdot 4096 \\cdot 512 \\cdot 64 \\cdot 8 \\cdot 1$'],
        ['16', '$16^{6} = 16\\ 777\\ 216 \\cdot 1\\ 048\\ 576 \\cdot 65\\ 536 \\cdot 4096 \\cdot 256 \\cdot 16 \\cdot 1$'],
        ['$2^{-k}$', '$0{,}5 \\cdot 0{,}25 \\cdot 0{,}125 \\cdot 0{,}0625 \\cdot 0{,}03125$']
      ] },
      { t: 'tip', x: 'Mocniny dvojky do $2^{12}$ a záporné mocniny do $2^{-5}$ se naučit zpaměti – ušetří čas v písemce.' }
    ] },
    { title: 'Z libovolné soustavy do desítkové', blocks: [
      { t: 'p', x: 'Hodnotu číslice určuje i její poloha. Na místě jednotek má váhu jedna a s každým posunem doleva se váha násobí základem soustavy. Ve dvojkové soustavě proto jednička na třetím místě zprava přispěje k výsledku čtyřmi jednotkami.' },
      { t: 'p', x: 'Zapíšeme rozvoj čísla a sečteme. Použijeme mocniny základu <b>té soustavy, ze které převádíme</b>.' },
      { t: 'grid', head: ['Zadání', 'Rozvoj', 'Výsledek'], rows: [
        ['$(5713)_{8}$', '$5 \\cdot 8^{3} + 7 \\cdot 8^{2} + 1 \\cdot 8^{1} + 3 \\cdot 8^{0} = 2560 + 448 + 8 + 3$', '<b>$(3019)_{10}$</b>'],
        ['$(1010111{,}0011)_{2}$', '$64 + 16 + 4 + 2 + 1 + 0{,}125 + 0{,}0625$', '<b>$(87{,}1875)_{10}$</b>'],
        ['$(\\mathrm{3E68})_{16}$', '$3 \\cdot 4096 + 14 \\cdot 256 + 6 \\cdot 16 + 8$', '<b>$(15976)_{10}$</b>'],
        ['$(375{,}4)_{8}$', '$3 \\cdot 8^{2} + 7 \\cdot 8^{1} + 5 \\cdot 8^{0} + 4 \\cdot 8^{-1} = 192 + 56 + 5 + 0{,}5$', '<b>$(253{,}5)_{10}$</b>']
      ] }
    ] },
    { title: 'Z desítkové do soustavy Z (celá čísla)', blocks: [
      { t: 'p', x: 'Převést číslo z desítkové soustavy znamená zjistit, kolikrát se do něj vejdou jednotlivé mocniny nového základu. Je to stejné jako vyplácet částku v mincích: začneš největší, použiješ ji tolikrát, kolikrát to jde, a se zbytkem pokračuješ k menším. Ve dvojkové soustavě je to nejjednodušší, protože se každá mocnina buď vejde (cifra 1), nebo nevejde (cifra 0). Důležité je zapsat i nuly za nepoužité mocniny – bez nich by se ostatní cifry posunuly na špatné místo.' },
      { t: 'flow', title: 'Postup odečítáním mocnin', steps: [
        { h: 'Najdi nejvyšší mocninu', x: 'největší $Z^{i}$, která se do čísla vejde' },
        { h: 'Zapiš $k_{i}$', x: 'kolikrát se vejde (1 … $Z - 1$)' },
        { h: 'Odečti $k_{i} \\cdot Z^{i}$', x: 'zbytek pokračuje dál' },
        { h: 'Opakuj', x: 'až do nulového zbytku; nepoužité mocniny = 0' }
      ] },
      { t: 'widget', name: 'soustavy', how: ['Do pole napiš číslo, vyber základ zdrojové a cílové soustavy (nebo klikni na příklad).', 'Kroky ukazují: <b>rozvoj</b> do desítkové soustavy, převod z desítkové <b>odečítáním mocnin</b> a u $2 \\leftrightarrow 8$ / 16 <b>zkratku přes skupiny bitů</b>.', 'Poslední krok je výsledek; ⇄ prohodí zdrojovou a cílovou soustavu.'], sol: '<b>$\\mathrm{FF}_{16}$</b> = $15 \\cdot 16 + 15 = 255_{10} = 11111111_{2}$ (každá hexadecimální cifra = 4 bity, $F = 1111$). <b>$110010101_{2} \\to 195_{16}$</b>: od pravé strany po čtyřech bitech 0001 | 1001 | $0101 \\to 1$ | 9 | 5.', title: 'Převodník soustav s postupem – zkus si vlastní čísla' },
      { t: 'ex', src: 'Cvičení 1', x: '<b>$(213)_{10}$ → osmičková:</b> $213 = 3 \\cdot 64 + 21$ → $21 = 2 \\cdot 8 + 5$ → <b>$(325)_{8}$</b>. <b>Šestnáctková:</b> $213 = 13 \\cdot 16 + 5$ → <b>$(\\mathrm{D5})_{16}$</b>. <b>Dvojková:</b> D5 → 1101 0101 → <b>$(\\mathrm{11010101})_{2}$</b>.' },
      { t: 'ex', src: 'Cvičení 1', x: '<b>$(38)_{10}$ → dvojková:</b> $38 = 32 + 4 + 2$ → <b>$(100110)_{2}$</b>. $\\boldsymbol{(715)_{10}} = 512 + 128 + 64 + 8 + 2 + 1 = \\boldsymbol{(1011001011)_{2}}$.' },
      { t: 'tip', x: 'Alternativa: <b>dělení základem se zbytkem</b> – zbytky čtené odzdola nahoru dávají cifry zprava doleva (213 : 2 …). Výsledek je stejný.' }
    ] },
    { title: 'Převody 2 ↔ 16 a 2 ↔ 8', blocks: [
      { t: 'p', x: 'Mezi dvojkovou a šestnáctkovou soustavou se dá převádět bez počítání, protože $16 = 2^4$: čtyři dvojkové cifry mají přesně tolik kombinací jako jedna šestnáctková. Osmičková soustava funguje stejně s trojicemi, protože $8 = 2^3$. Proto se obsah paměti vypisuje šestnáctkově – zápis je čtyřikrát kratší než dvojkový, a přitom v něm každý bit dokážeš najít. Skupiny se vždy odpočítávají od řádové čárky, u celých čísel tedy zprava.' },
      { t: 'grid', head: ['Hex', 'Bin', 'Hex', 'Bin'], rows: [
        ['0', '0000', '8', '1000'], ['1', '0001', '9', '1001'], ['2', '0010', 'A', '1010'], ['3', '0011', 'B', '1011'],
        ['4', '0100', 'C', '1100'], ['5', '0101', 'D', '1101'], ['6', '0110', 'E', '1110'], ['7', '0111', 'F', '1111']
      ] },
      { t: 'versus', title: 'Skupiny bitů', cols: [
        { h: 'Šestnáctková ↔ dvojková', items: ['1 hex cifra = <b>čtveřice</b> bitů', 'dvojkové → hex: dělit na čtveřice <b>zprava</b>, vlevo doplnit nuly', '$(\\mathrm{3E68})_{16}$ = 0011 1110 0110 1000'] },
        { h: 'Osmičková ↔ dvojková', items: ['1 oktalová cifra = <b>trojice</b> bitů', 'dvojkové → osmičkové: dělit na trojice <b>zprava</b>, vlevo doplnit nuly', '$(3764)_{8} = 011$ 111 110 100'] }
      ] },
      { t: 'svg', title: 'Skupiny bitů od pravé strany – (110010101)₂', x: UPP.groupingDiagram(), cap: 'Čárkovaně jsou nuly doplněné zleva; každá skupina je jedna cifra výsledku.' },
      { t: 'ex', src: 'Cvičení 1', x: '<b>$(110010101)_{2}$ → hex:</b> 1 $1001\\ 0101 \\to 0001\\ 1001\\ 0101 \\to \\boldsymbol{(195)_{16}}$. <b>→ oktalová:</b> $110\\ 010\\ 101 \\to \\boldsymbol{(625)_{8}}$.' },
      { t: 'ex', src: 'Cvičení 1', x: '<b>$8 \\leftrightarrow 16$ přes dvojkovou:</b> $(\\mathrm{1AC37F})_{16}$ = $0001\\ 1010\\ 1100\\ 0011\\ 0111\\ 1111 = 000$ $110\\ 101\\ 100\\ 001\\ 101\\ 111\\ 111 = \\boldsymbol{(6541577)_{8}}$. Naopak $(357231)_{8} = 011$ $101\\ 111\\ 010\\ 011\\ 001 \\to 1$ 1101 1110 1001 1001 = <b>$(\\mathrm{1DE99})_{16}$</b>.' },
      { t: 'warn', x: 'Skupiny se tvoří <b>od binární čárky doprava/doleva</b>, u celých čísel zprava. Dělení „zleva“ dává špatný výsledek, když počet bitů není násobkem 3 / 4.' }
    ] },
    { title: 'Desetinná čísla do dvojkové soustavy', blocks: [
      { t: 'p', x: 'Za dvojkovou čárkou má první místo váhu jedné poloviny, druhé jedné čtvrtiny a každé další opět polovinu předchozí váhy. Vynásobením zlomkové části dvěma posuneme první bit před čárku. Tento bit si poznamenáme a dál pracujeme jen se zbytkem za čárkou.' },
      { t: 'p', x: 'Celou a desetinnou část převádíme zvlášť. Celou část jako výše. <b>Desetinnou část</b> dvěma způsoby:' },
      { t: 'versus', cols: [
        { h: 'Způsob I – odečítání', items: ['odečítej záporné mocniny dvojky 0,5; 0,25; 0,125; 0,0625 …', 'u každé mocniny zapiš 1 (vejde se) nebo 0', 'skonči při nulovém zbytku nebo požadované přesnosti'] },
        { h: 'Způsob II – násobení 2', items: ['desetinnou část vynásob 2', 'celá část výsledku (0 nebo 1) je další bit za čárkou', 'pokračuj se zbytkem (odečti 1, pokud byla); stop při 0 / požadované přesnosti'] }
      ] },
      { t: 'ex', src: 'Cvičení 1', x: '<b>$(27{,}125)_{10}$:</b> $27 = 11011$; $0{,}125 = 0{,}001$ → <b>$(11011{,}001)_{2}$</b>.' },
      { t: 'ex', src: 'Cvičení 1', x: '<b>$(0{,}853)_{10}$, způsob II:</b> $0{,}853 \\cdot 2 = 1{,}706$ → 1 (zbytek 0,706); $0{,}706 \\cdot 2 = 1{,}412$ → 1 (0,412); $0{,}412 \\cdot 2 = 0{,}824$ → 0; $0{,}824 \\cdot 2 = 1{,}648$ → 1 (0,648); $0{,}648 \\cdot 2 = 1{,}296$ → 1 (0,296); $0{,}296 \\cdot 2 = 0{,}592$ → 0 … ⇒ <b>$(0{,}110110\\dots )_2$</b>.' },
      { t: 'tip', x: 'Většina desetinných čísel (např. 0,1) má ve dvojkové soustavě <b>nekonečný periodický rozvoj</b> – proto se zadává „přesnost na 4 místa za binární čárkou“ a výsledek se zkrátí.' }
    ] },
    { title: 'Řešené příklady ze cvičebnice', blocks: [
      { t: 'p', x: '<b>Př. 1 – desítková → osmičková / šestnáctková / dvojková</b>' },
      { t: 'grid', head: ['Dek.', 'Osm.', 'Hex.', 'Bin.'], rows: [
        ['86', '126', '56', '1010110'], ['360', '550', '168', '101101000'], ['240', '360', 'F0', '11110000'],
        ['880', '1560', '370', '1101110000'], ['3641', '7071', 'E39', '111000111001'], ['4116', '10024', '1014', '1000000010100'],
        ['56983', '157227', 'DE97', '1101111010010111']
      ] },
      { t: 'p', x: '<b>Př. 2 – desetinná čísla do dvojkové (4 místa za čárkou, zkrácením)</b>' },
      { t: 'grid', head: ['Dek.', 'Bin.'], rows: [
        ['275,125', '100010011,0010'], ['534,487', '1000010110,0111'], ['1266,7', '10011110010,1011'], ['6895,624', '1101011101111,1001']
      ] },
      { t: 'p', x: '<b>Př. 3 – do desítkové soustavy</b>' },
      { t: 'grid', head: ['Zadání', 'Dek.'], rows: [
        ['$(\\mathrm{BF2A})_{16}$', '48938'], ['$(\\mathrm{2D8C})_{16}$', '11660'], ['$(1001011)_{2}$', '75'],
        ['$(101010111{,}1101)_{2}$', '343,8125'], ['$(7256)_{8}$', '3758'], ['$(52337)_{8}$', '21727']
      ] },
      { t: 'p', x: '<b>Př. 4 – osmičková → dvojková / desítková / šestnáctková</b>' },
      { t: 'grid', head: ['Osm.', 'Bin.', 'Dek.', 'Hex.'], rows: [
        ['276', '10111110', '190', 'BE'], ['544', '101100100', '356', '164'], ['2136', '10001011110', '1118', '45E'],
        ['36547', '11110101100111', '15719', '3D67'], ['316057', '11001110000101111', '105519', '19C2F'], ['4305', '100011000101', '2245', '8C5']
      ] },
      { t: 'p', x: '<b>Př. 5 – šestnáctková → dvojková / desítková / osmičková</b>' },
      { t: 'grid', head: ['Hex.', 'Bin.', 'Dek.', 'Osm.'], rows: [
        ['21FF', '10000111111111', '8703', '20777'], ['A6BB', '1010011010111011', '42683', '123273'], ['836D5', '10000011011011010101', '538325', '2033325'],
        ['1AC37F', '110101100001101111111', '1753983', '6541577'], ['FFE2AA', '111111111110001010101010', '16769706', '77761252'], ['3E8D61', '1111101000110101100001', '4099425', '17506541']
      ] },
      { t: 'tip', x: 'Zkus si příklady nejdřív spočítat sám a pak porovnat s tabulkou – výsledky jsou ověřené programem.' }
    ] }
  ],
  mistakes: [
    'Při převodu $2 \\to 16$ / 8 dělit na skupiny <b>zleva</b> místo zprava a zapomenout doplnit nuly.',
    'Použít mocniny cílové soustavy při převodu <i>do</i> desítkové (správně jsou to mocniny soustavy, <b>ze které</b> převádíš).',
    'Převádět $8 \\leftrightarrow 16$ „přímo“ – žádný přímý převod není, jde se přes dvojkovou soustavu.',
    'Zapomenout psát nuly u nevyužitých mocnin ($213 \\to 11010101$, ne 1101101).',
    'Zaměnit zbytky při dělení – čtou se <b>odzdola nahoru</b>.'
  ],
  qa: [
    { q: 'Proč počítače používají dvojkovou soustavu?', a: 'Je technicky snadné a spolehlivé rozlišit dva stavy (napětí, proud, magnetizace, odraz světla), zatímco rozlišit deset stavů je obtížné.' },
    { q: 'Proč se používá i osmičková a šestnáctková soustava?', a: 'Zkracují dlouhé binární zápisy, převod z/do dvojkové je jednoduchý (skupiny 3 / 4 bitů) a jednoznačný (konečné číslo zůstane konečné).' },
    { q: 'Převeďte $(213)_{10}$ do soustavy osmičkové, šestnáctkové a dvojkové.', a: '$(325)_{8}$, $(\\mathrm{D5})_{16}$, $(11010101)_{2}$.' },
    { q: 'Převeďte $(\\mathrm{A2F9})_{16}$ do dvojkové soustavy.', a: '$A = 1010$, $2 = 0010$, $F = 1111$, $9 = 1001$ → $(1010\\ 0010\\ 1111\\ 1001)_{2}$.' },
    { q: 'Převeďte $(\\mathrm{9B6})_{16}$ do dvojkové soustavy.', a: '$9 = 1001$, $B = 1011$, $6 = 0110$ → $(1001\\ 1011\\ 0110)_{2} = (100110110110)_{2}$.' },
    { q: 'Převeďte $(101010111{,}1101)_{2}$ do desítkové soustavy.', a: '$256 + 64 + 16 + 4 + 2 + 1 + 0{,}5 + 0{,}25 + 0{,}0625 = 343{,}8125$.' },
    { q: 'Převeďte $(\\mathrm{1AC37F})_{16}$ do osmičkové soustavy.', a: 'Přes dvojkovou: 0001 1010 1100 0011 0111 1111 → po trojicích 000 $110\\ 101\\ 100\\ 001\\ 101\\ 111\\ 111 = (6541577)_{8}$.' },
    { q: 'Převeďte $(27{,}125)_{10}$ do dvojkové soustavy.', a: '$27 = 11011$; $0{,}125 = 2^{-3}$ → 0,001. Výsledek $(11011{,}001)_{2}$.' },
    { q: 'Jak se převádí desetinná část čísla do dvojkové soustavy?', a: 'Opakovaným násobením dvěma: celá část výsledku (0/1) je další bit za čárkou, zbytek se násobí dál; končí se nulovým zbytkem nebo požadovaným počtem míst.' }
  ]
});
