registerTopic({
  id: 'ekvivalence-dusledek', order: 4, icon: '🔗', title: 'Ekvivalence formulí a logický důsledek', src: 'podklady', lec: [1], sem: [2], where: 'Přednáška 1 + Cvičení 2',
  summary: 'Tautologická ekvivalence a důležité zákony (De Morgan, absorpce, distribuce …), logický důsledek a ověřování úsudků pravdivostní tabulkou, Booleova algebra a fuzzy logika – s řešením všech úsudků ze cvičení 2.',
  vocab: [
    { w: 'Úsudek', x: 'Z předpokladů (premis) vyvozujeme závěr; ověřujeme, zda závěr z předpokladů logicky plyne.' },
    { w: 'Premisa (předpoklad)', x: 'Výrok, který bereme jako daný $(v_{1}, \\dots, v_{n})$.' },
    { w: 'Logický důsledek', x: 'Závěr $d$, který je pravdivý při každém ohodnocení, v němž jsou pravdivé všechny premisy.' },
    { w: 'Booleova algebra', x: 'Algebra na $\\{0, 1\\}$ s operacemi součet (+), součin (·) a doplněk.' },
    { w: 'Fuzzy logika', x: 'Pravdivost je míra z intervalu $\\langle 0, 1\\rangle$, ne jen 0 / 1.' }
  ],
  key: [
    '<b>$A \\equiv B$</b> (tautologicky ekvivalentní), právě když generují stejnou pravdivostní funkci ⇔ <b>$A \\leftrightarrow B$ je tautologie</b>.',
    '<b>$\\{v_{1}, \\dots, v_{n}\\} \\models d$</b> ⇔ <b>$(v_{1} \\land \\dots \\land v_{n}) \\to d$ je tautologie</b> ⇔ $(v_{1} \\land \\dots \\land v_{n} \\land \\neg d)$ je kontradikce.',
    '<b>De Morgan:</b> $\\neg (a \\land b) \\equiv \\neg a \\lor \\neg b$; $\\neg (a \\lor b) \\equiv \\neg a \\land \\neg b$.',
    '<b>$a \\to b \\equiv \\neg a \\lor b$</b>; <b>$a \\leftrightarrow b \\equiv (a \\to b) \\land (b \\to a)$</b>.',
    '<b>Asociativní</b> jsou ∧, ∨, ↔, ⊕ (ne →, ↑, ↓). <b>Komutativní</b> jsou všechny kromě →.'
  ],
  sections: [
    { title: 'Tautologická ekvivalence', blocks: [
      { t: 'p', x: 'Dvě formule mohou vypadat úplně jinak, a přesto říkat totéž. „Jestliže prší, vezmu si deštník“ se pravdivostně neliší od „neprší, nebo si beru deštník“. Ekvivalentní jsou formule, které mají pro každé ohodnocení stejnou hodnotu. Prakticky to znamená, že jednu můžeš ve výrazu kdykoli nahradit druhou – proto se daří zjednodušovat podmínky v programech i logické obvody. Tabulka ekvivalenci ověří vždy, zákony ji často ukážou rychleji.' },
      { t: 'def', term: 'Tautologická ekvivalence', x: 'Formule A a B jsou tautologicky ekvivalentní $(A \\equiv B)$, jestliže generují <b>stejnou pravdivostní funkci</b>.', items: ['mají stejný výsledný sloupec v pravdivostní tabulce', 'totéž: formule $A \\leftrightarrow B$ je tautologie'] },
      { t: 'ex', x: '<b>$x \\to y \\equiv \\neg x \\lor y$:</b> pro $(x, y) = 00$, 01, 10, 11 dává obě formule 1, 1, 0, 1 → shodná funkce, tedy ekvivalence.' },
      { t: 'grid', head: ['Zákon', 'Zápis'], rows: [
        ['Dvojí negace', '$\\neg \\neg a \\equiv a$'],
        ['Vyloučené třetí', '$a \\lor \\neg a \\equiv 1$ · $a \\land \\neg a \\equiv 0$'],
        ['Neutralita 0 a 1', '$a \\lor 0 \\equiv a$ · $a \\land 1 \\equiv a$'],
        ['Agresivita 0 a 1', '$a \\land 0 \\equiv 0$ · $a \\lor 1 \\equiv 1$'],
        ['Idempotence', '$a \\lor a \\equiv a$ · $a \\land a \\equiv a$'],
        ['Absorpce', '$a \\lor (a \\land b) \\equiv a$ · $a \\land (a \\lor b) \\equiv a$'],
        ['Absorpce negace', '$a \\lor (\\neg a \\land b) \\equiv a \\lor b$ · $a \\land (\\neg a \\lor b) \\equiv a \\land b$'],
        ['Distributivita', '$a \\land (b \\lor c) \\equiv (a \\land b) \\lor (a \\land c)$ · $a \\lor (b \\land c) \\equiv (a \\lor b) \\land (a \\lor c)$'],
        ['De Morganovy zákony', '$\\neg (a \\lor b) \\equiv \\neg a \\land \\neg b$ · $\\neg (a \\land b) \\equiv \\neg a \\lor \\neg b$'],
        ['Komutativita', '$a \\land b \\equiv b \\land a$ · $a \\lor b \\equiv b \\lor a$ · $a \\leftrightarrow b \\equiv b \\leftrightarrow a$ · (ale $a \\to b \\nequiv b \\to a$)'],
        ['Asociativita', '$(a \\land b) \\land c \\equiv a \\land (b \\land c)$ · $(a \\lor b) \\lor c \\equiv a \\lor (b \\lor c)$ · $(a \\leftrightarrow b) \\leftrightarrow c \\equiv a \\leftrightarrow (b \\leftrightarrow c)$ · (ale $(a \\to b) \\to c \\nequiv a \\to (b \\to c)$)'],
        ['Další', '$a \\to b \\equiv \\neg a \\lor b$ · $(a \\lor b) \\to c \\equiv (a \\to c) \\land (b \\to c)$ · $a \\leftrightarrow b \\equiv (a \\to b) \\land (b \\to a)$ · $a \\oplus b \\equiv \\neg (a \\leftrightarrow b)$']
      ] },
      { t: 'widget', name: 'tt', how: ['Do pole $\\varphi$ napiš formuli (proměnné a–e, spojky ¬ ∧ ∨ → ↔ ⊕ ↑ ↓ – dají se vkládat tlačítky pod polem).', 'Tabulka má sloupec pro každou podformuli; <b>poslední (červeně) je výsledek celé formule</b>.', 'Pod tabulkou je určení formule (tautologie / kontradikce / splnitelná) a její ÚDNT a ÚKNT.', 'Do pole $\\psi$ napiš druhou formuli – widget rozhodne o ekvivalenci a logickém důsledku.'], sol: 'Formule <b>$a \\to b$</b> a <b>$\\neg a \\lor b$</b> mají stejný výsledný sloupec (1, 1, 0, 1) → jsou <b>tautologicky ekvivalentní</b>; implikaci lze nahradit disjunkcí s negovaným předpokladem.', sym: 'upp', f: 'a → b', g: '¬a ∨ b', title: 'Ověř zákon: dvě formule vedle sebe', cap: 'Ekvivalence i logický důsledek se ověřují pravdivostní tabulkou; widget při neplatnosti ukáže protipříklad.' },
      { t: 'tip', x: 'Při převodech si nejčastěji vystačíš s trojicí: <b>$a \\to b \\equiv \\neg a \\lor b$</b>, <b>De Morgan</b> a <b>dvojí negace</b>.' }
    ] },
    { title: 'Řešené příklady – ekvivalence (cvičení 2, př. 3)', blocks: [
      { t: 'p', x: 'Ekvivalenci dokážeš jen tak, že ověříš všechna ohodnocení, nebo převedeš jednu formuli na druhou pomocí zákonů. K vyvrácení naopak stačí jediný řádek tabulky, ve kterém se hodnoty liší. Vyplatí se proto nejdřív tipnout, která odpověď je pravděpodobnější, a při podezření na „ne“ hledat rozdílný řádek cíleně. U asociativity se ptáme, zda záleží na umístění závorek; u implikace a Piercovy šipky na něm záleží.' },
      { t: 'grid', head: ['Dvojice formulí', 'Ekvivalentní?'], rows: [
        ['a) $p \\land (q \\land r)$ a $(p \\land q) \\land r$', '<b>ANO</b> – asociativita ∧'],
        ['b) $p \\oplus (q \\oplus r)$ a $(p \\oplus q) \\oplus r$', '<b>ANO</b> – asociativita ⊕'],
        ['c) $p \\downarrow (q \\downarrow r)$ a $(p \\downarrow q) \\downarrow r$', '<b>NE</b> – ↓ není asociativní (liší se např. pro 001, 011)'],
        ['d) $p \\to (q \\to r)$ a $(p \\to q) \\to r$', '<b>NE</b> – implikace není asociativní (liší se např. pro 000, 010)'],
        ['e) $p \\leftrightarrow q$ a $(p \\lor q) \\land (\\neg p \\lor \\neg q)$', '<b>NE</b> – pravá strana je ve skutečnosti $p \\oplus q$'],
        ['f) $p \\oplus q$ a $\\neg ((p \\lor \\neg q) \\land (\\neg p \\lor q))$', '<b>ANO</b> – $(p \\lor \\neg q) \\land (\\neg p \\lor q) \\equiv p \\leftrightarrow q$, jeho negace je $p \\oplus q$']
      ] },
      { t: 'ex', src: 'Cvičení 2', x: '<b>c) kontrolní řádek $(p, q, r) = 001$:</b> $p \\downarrow (q \\downarrow r) = 0 \\downarrow (0 \\downarrow 1) = 0 \\downarrow 0 = 1$, ale $(p \\downarrow q) \\downarrow r = (0 \\downarrow 0) \\downarrow 1 = 1 \\downarrow 1 = 0$ → různé.' }
    ] },
    { title: 'Logický důsledek', blocks: [
      { t: 'p', x: 'Logický důsledek vystihuje, co znamená „z toho plyne“: kdykoli platí všechny předpoklady, musí platit i závěr. Na řádcích, kde některý předpoklad neplatí, nezáleží. Správnost úsudku tedy nezávisí na tom, zda jsou předpoklady skutečně pravdivé, ale jen na tom, zda mohou platit bez závěru. Najdeš-li jediné ohodnocení, kde předpoklady platí a závěr ne, máš protipříklad a úsudek je chybný.' },
      { t: 'def', term: 'Logický důsledek', x: 'Z výroků $P = \\{v_{1}, \\dots, v_{n}\\}$ logicky vyplývá výrok $d$ $(P \\models d)$, právě když <b>pro všechna ohodnocení, při nichž jsou všechny $v_{i}$ pravdivé, je pravdivý i $d$</b>.', items: ['ekvivalentně: formule $(v_{1} \\land \\dots \\land v_{n}) \\to d$ je <b>tautologie</b>', 'nebo: formule $(v_{1} \\land \\dots \\land v_{n} \\land \\neg d)$ je <b>kontradikce</b>'] },
      { t: 'svg', title: 'Logický důsledek jako inkluze', x: UPP.consequenceDiagram(), cap: 'Množina ohodnocení, kde platí všechny premisy, leží celá uvnitř množiny ohodnocení, kde platí závěr $d$ – to je $P \\models d$. Bod mimo by byl protipříklad (premisy platí, $d$ ne).' },
      { t: 'warn', x: 'Úsudek může mít pravdivé premisy i závěr a přesto být <b>neplatný</b>. Logika zkoumá jen <b>vztah</b> premis a závěru, ne jejich pravdivost ve skutečnosti.' }
    ] },
    { title: 'Jak zapsat a spočítat úsudek s více předpoklady', blocks: [
      { t: 'p', x: 'Když má úsudek více předpokladů ($v_{1}, v_{2}, \\dots, v_{n}$), potřebujeme vyjádřit, že <b>všechny předpoklady platí současně</b>, a ptáme se, zda z toho nutně plyne závěr $d$. Proto jednotlivé předpoklady spojíme <b>konjunkcí ($\\land$)</b> a celý jejich součin připojíme k závěru <b>implikací ($\\to$)</b>. Každý složený předpoklad přitom uzavři do závorek, aby se nezměnilo pořadí vyhodnocení.' },
      { t: 'p', x: '$$\\left((v_{1}) \\land (v_{2}) \\land \\dots \\land (v_{n})\\right) \\to d$$' },
      { t: 'flow', title: 'Postup formalizace a výpočtu', steps: [
        { h: '1. Legenda proměnných', x: 'elementární výroky zapiš jako kladné věty ($p, q, r \\dots$); zápor řeš spojkou $\\neg$' },
        { h: '2. Přepis premis a závěru', x: 'každou větu zadání přepiš zvlášť jako $v_{1}, v_{2}, \\dots, v_{n}$ a otázku jako $d$' },
        { h: '3. Sestavení formule', x: 'premisy spoj konjunkcí $\\land$ (v závorkách) a s $d$ je spoj implikací $\\to$' },
        { h: '4. Vyhodnocení', x: 'v tabulce o $2^{k}$ řádcích ověř, zda vyjde tautologie (nebo hledej protipříklad)' }
      ] },
      { t: 'table', head: ['Způsob výpočtu', 'Co sestavíš', 'Kdy závěr plyne / neplyne'], rows: [
        ['Implikací (standardní tabulka)', 'Jednu formuli $(v_{1} \\land \\dots \\land v_{n}) \\to d$.', '<b>Samé 1</b> (tautologie) → plyne; aspoň jedna <b>0</b> → neplyne (řádek s 0 je protipříklad).'],
        ['Porovnáním sloupců (z definice)', 'V tabulce sloupce pro $v_{1}, \\dots, v_{n}$ a pro $d$.', 'Zkontroluješ <b>jen řádky, kde jsou všechny premisy 1</b>: musí v nich být i $d = 1$. Ostatní řádky přeskočíš.'],
        ['Sporem (kontradikce)', 'Formuli $v_{1} \\land \\dots \\land v_{n} \\land \\neg d$ (nebo dosazování od závěru).', '<b>Samé 0</b> (kontradikce) → plyne; řádek s <b>1</b> → protipříklad (premisy platí, ale $d = 0$).']
      ] },
      { t: 'ex', x: '<b>Příklad 1 – úsudek platí (2 premisy, 2 proměnné):</b> <i>„Buď je zkoušející shovívavý, nebo je kurz neužitečný. Zkoušející není shovívavý. Plyne z toho, že kurz není užitečný?“</i><br><b>Legenda:</b> $p$ = zkoušející je shovívavý, $q$ = kurz je užitečný.<br><b>Premisy a závěr:</b> $v_{1} = p \\oplus \\neg q$, $v_{2} = \\neg p$, závěr $d = \\neg q$.<br><b>Složená formule:</b> $((p \\oplus \\neg q) \\land \\neg p) \\to \\neg q$.' },
      { t: 'grid', head: ['p', 'q', '$v_{1}: p \\oplus \\neg q$', '$v_{2}: \\neg p$', '$v_{1} \\land v_{2}$', '$d: \\neg q$', '$(v_{1} \\land v_{2}) \\to d$'], rows: [
        ['0', '0', '1', '1', '<b>1</b>', '<b>1</b>', '<b>1</b>'],
        ['0', '1', '0', '1', '0', '0', '1'],
        ['1', '0', '0', '0', '0', '1', '1'],
        ['1', '1', '1', '0', '0', '0', '1']
      ] },
      { t: 'p', x: 'Jediný řádek, kde platí obě premisy současně ($v_{1} \\land v_{2} = 1$), je $(p, q) = (0, 0)$ – a v něm platí i závěr $d = 1$. Výsledný sloupec implikace je samé 1 (tautologie), takže závěr z předpokladů <b>logicky vyplývá</b>.' },
      { t: 'ex', x: '<b>Příklad 2 – úsudek neplatí (2 premisy, 3 proměnné):</b> <i>„Jestliže prší a vezmu si deštník, nezmoknu. Vezmu si deštník. Plyne z toho, že nezmoknu?“</i><br><b>Legenda:</b> $p$ = prší, $q$ = vezmu si deštník, $r$ = zmoknu.<br><b>Premisy a závěr:</b> $v_{1} = (p \\land q) \\to \\neg r$, $v_{2} = q$, závěr $d = \\neg r$.<br><b>Složená formule:</b> $(((p \\land q) \\to \\neg r) \\land q) \\to \\neg r$.' },
      { t: 'grid', head: ['p', 'q', 'r', '$v_{1}: (p \\land q) \\to \\neg r$', '$v_{2}: q$', '$v_{1} \\land v_{2}$', '$d: \\neg r$', '$(v_{1} \\land v_{2}) \\to d$'], rows: [
        ['0', '0', '0', '1', '0', '0', '1', '1'],
        ['0', '0', '1', '1', '0', '0', '0', '1'],
        ['0', '1', '0', '1', '1', '1', '1', '1'],
        ['<b>0</b>', '<b>1</b>', '<b>1</b>', '<b>1</b>', '<b>1</b>', '<b>1</b>', '<b>0</b>', '<b>0</b>'],
        ['1', '0', '0', '1', '0', '0', '1', '1'],
        ['1', '0', '1', '1', '0', '0', '0', '1'],
        ['1', '1', '0', '1', '1', '1', '1', '1'],
        ['1', '1', '1', '0', '1', '0', '0', '1']
      ] },
      { t: 'p', x: 'Na řádku $(p, q, r) = (0, 1, 1)$ jsou obě premisy pravdivé ($v_{1} = 1$, $v_{2} = 1$), ale závěr je nepravdivý ($d = 0$), takže výsledná implikace dá <b>0</b>. Formule není tautologie → závěr <b>nevyplývá</b> (neprší, mám deštník, a přesto zmoknu – třeba pod sprchou).<br><b>Rychle sporem bez celé tabulky:</b> chceme najít případ, kdy $d = 0$ a všechny premisy jsou 1. Z $d = \\neg r = 0$ plyne $r = 1$, z $v_{2} = q = 1$ plyne $q = 1$. Aby platila $v_{1} = (p \\land 1) \\to 0$, musí být $p \\land 1 = 0$, tedy $p = 0$. Protipříklad $(0, 1, 1)$ tak najdeš za pár vteřin.' },
      { t: 'tip', x: '<b>Na zkoušce a ve widgetu:</b> v písemce vždy uveď legendu proměnných, seznam premis $v_{1} \\dots v_{n}$, závěr $d$ a tabulku s mezivýsledky. V interaktivním widgetu výše ověříš úsudek s více premisami tak, že do $\\varphi$ napíšeš jejich konjunkci (např. <code>((a ∧ b) → ¬c) ∧ b</code>) a do $\\psi$ závěr (<code>¬c</code>).' }
    ] },
    { title: 'Úsudky ze cvičení 2 – řešení', blocks: [
      { t: 'p', x: 'Slovní úsudek řeš ve třech krocích: pojmenuj jednoduché výroky, přepiš předpoklady i závěr do formulí a hledej protipříklad. Hlídej hlavně směr implikace a druh spojky „nebo“ – tam vzniká nejvíc chyb. Obsah vět při řešení ignoruj; závěr, který zní rozumně, ještě nemusí z předpokladů plynout.' },
      { t: 'grid', head: ['Úsudek', 'Formalizace', 'Plyne?'], rows: [
        ['a) Buď je examinátor shovívavý, nebo je kurz neužitečný. Examinátor není shovívavý. ⇒ kurz není užitečný?', 'p: shovívavý, q: kurz neužitečný · $p \\oplus q$, $\\neg p$ ⊢ q', '<b>ANO</b>'],
        ['b) Jestliže neprší nebo si vezmu deštník, nezmoknu. Prší. ⇒ nezmoknu?', '$(\\neg p \\lor q) \\to \\neg r$, $p$ ⊢ $\\neg r$', '<b>NE</b> $(p = 1, q = 0, r = 1)$'],
        ['c) Nebude pršet. Spadnu do potoka. Když spadnu do potoka, budu mokrý. ⇒ když nebude pršet, budu mokrý?', '$\\neg p$, $q$, $q \\to r$ ⊢ $\\neg p \\to r$', '<b>ANO</b>'],
        ['d) Jestliže sním houby a není mi dobře, vyhledám lékaře. ⇒ jestliže sním houby a je mi dobře, nevyhledám lékaře?', '$(p \\land \\neg q) \\to r$ ⊢ $(p \\land q) \\to \\neg r$', '<b>NE</b> (premisa nic neříká o případu „je mi dobře“)'],
        ['e) Není pravda, že Petr hraje fotbal i hokej. Petr nehraje fotbal. ⇒ hraje hokej?', '$\\neg (p \\land q)$, $\\neg p$ ⊢ q', '<b>NE</b> $(p = 0, q = 0)$'],
        ['f) Je doma, nebo ve škole. Je-li doma, hraje hry. ⇒ nehraje-li hry, je ve škole?', '$p \\lor q$, $p \\to r$ ⊢ $\\neg r \\to q$', '<b>ANO</b> (obměna implikace)'],
        ['g) Jsem-li vzhůru, pracuji; spím-li, jsem v posteli. Buď jsem vzhůru, nebo spím. Pracuji-li, nejsem v posteli; spím-li, nepracuji. ⇒ jsem v posteli?', '$(p \\to q) \\land (r \\to s)$, $p \\oplus r$, $(q \\to \\neg s) \\land (r \\to \\neg q)$ ⊢ s', '<b>NE</b> ($p = 1$, $q = 1$, $r = 0$, $s = 0$ – jsem vzhůru, pracuji, nejsem v posteli)']
      ] },
      { t: 'ex', src: 'Cvičení 2', x: '<b>Samostatný příklad:</b> P1: Logiku umím právě tehdy, když umím uvažovat $(l \\leftrightarrow u)$. P2: Nejsem hloupý $(\\neg h)$. P3: Buď umím uvažovat, nebo jsem hloupý $(u \\oplus h)$. ⇒ Umím logiku (l)? Premisy jsou pravdivé jen pro $l = 1$, $u = 1$, $h = 0$ – a tam je $l = 1$. <b>Plyne.</b> (Z P2 a P3 plyne $u = 1$, z P1 pak $l = 1$.)' }
    ] },
    { title: 'Booleova algebra a fuzzy logika', blocks: [
      { t: 'p', x: 'Booleova algebra pracuje s proměnnými z $\\{0, 1\\}$ a třemi operacemi: <b>logický součet (+)</b>, <b>součin (·)</b> a <b>doplněk (¬)</b>. Priorita od nejvyšší: doplněk, součin, součet – proto lze místo $((x \\cdot y) + z)$ psát $x \\cdot y + z$. Výrokový počet tvoří Booleovu algebru: 1 = pravdivý výrok, 0 = nepravdivý, + = ∨, · = ∧.' },
      { t: 'def', term: 'Fuzzy logika (Zadeh, 1965)', x: 'Ohodnocení proměnné je <b>míra pravdivosti</b> z intervalu $\\langle 0, 1\\rangle$.', items: ['příklad: 0 = nepravda, $\\frac{1}{2}$ = neznámo, 1 = pravda', 'operace součtu, součinu a doplňku se definují podobně jako v Booleově algebře', 'výsledek je opět z $\\langle 0, 1\\rangle$'] },
      { t: 'versus', cols: [
        { h: 'Booleova algebra', items: ['hodnoty $\\{0, 1\\}$', 'výrok je buď pravda, nebo nepravda'] },
        { h: 'Fuzzy logika', items: ['hodnoty z intervalu $\\langle 0, 1\\rangle$', 'postihuje neurčitost, neznámo, „částečnou“ pravdu'] }
      ] }
    ] }
  ],
  mistakes: [
    'Při logickém důsledku kontrolovat <b>všechny řádky</b> – rozhodují jen ty, kde jsou všechny premisy pravdivé.',
    'Hledat důsledek podle toho, zda „dává smysl“ – rozhoduje výhradně pravdivostní tabulka.',
    'Použít asociativitu pro →, ↑, ↓ – neplatí.',
    'Špatně přeložit „buď – nebo“ (⊕) jako obyčejné ∨, nebo „jestliže … pak“ obrátit směrem implikace.'
  ],
  qa: [
    { q: 'Kdy jsou dvě formule tautologicky ekvivalentní?', a: 'Když generují stejnou pravdivostní funkci (mají stejný výsledný sloupec); ekvivalentně když je formule $A \\leftrightarrow B$ tautologie.' },
    { q: 'Napište De Morganovy zákony.', a: '$\\neg (a \\lor b) \\equiv \\neg a \\land \\neg b$ (negace disjunkce je konjunkce negací) a $\\neg (a \\land b) \\equiv \\neg a \\lor \\neg b$ (negace konjunkce je disjunkce negací).' },
    { q: 'Vyjádřete implikaci a ekvivalenci pomocí ¬, ∧, ∨.', a: '$a \\to b \\equiv \\neg a \\lor b$; $a \\leftrightarrow b \\equiv (a \\to b) \\land (b \\to a) \\equiv (\\neg a \\lor b) \\land (\\neg b \\lor a)$.' },
    { q: 'Co je logický důsledek? Jak ho ověříme?', a: 'Z premis $v_{1}$…$v_{n}$ plyne $d$, pokud je $d$ pravdivé při každém ohodnocení, kde jsou všechny premisy pravdivé. Ověříme tabulkou: $(v_{1} \\land \\dots \\land v_{n}) \\to d$ musí být tautologie (nebo $v_{1} \\land \\dots \\land v_{n} \\land \\neg d$ kontradikce).' },
    { q: 'Plyne z „Jestliže prší, nezmoknu, když si vezmu deštník. Prší. Vezmu si deštník.“ závěr „nezmoknu“?', a: 'Formalizace $(p \\land q) \\to \\neg r$, $p$, $q$ ⊢ $\\neg r$. Jediný řádek s pravdivými premisami je $p = 1$, $q = 1$ – a tam musí být $\\neg r = 1$. Plyne.' },
    { q: 'Plyne z „Neprší nebo si vezmu deštník → nezmoknu“ a „Neprší“ závěr „nezmoknu“?', a: 'Ano: z $\\neg p$ plyne $\\neg p \\lor q = 1$, tedy $\\neg r$ (modus ponens).' },
    { q: 'Plyne z „Není pravda, že Petr hraje fotbal i hokej“ a „Petr nehraje fotbal“ závěr „Petr hraje hokej“?', a: 'Ne. Při $p = 0$, $q = 0$ jsou obě premisy pravdivé, ale závěr $q$ je nepravdivý.' },
    { q: 'Plyne z „Je doma nebo ve škole; je-li doma, hraje hry“ závěr „nehraje-li hry, je ve škole“?', a: 'Ano. Nehraje-li hry $(\\neg r)$, nemůže být doma $(p \\to r)$, a protože je doma nebo ve škole, je ve škole.' },
    { q: 'Čím se liší fuzzy logika od Booleovy algebry?', a: 'Booleova algebra má hodnoty $\\{0, 1\\}$; fuzzy logika připouští libovolnou hodnotu z intervalu $\\langle 0, 1\\rangle$ jako míru pravdivosti (např. „neznámo“ = 0,5).' }
  ]
});
