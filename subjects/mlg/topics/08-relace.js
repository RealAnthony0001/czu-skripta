registerTopic({
  id: 'relace', order: 8, icon: '🔗', title: 'Relace, ekvivalence a uspořádání', src: 'podklady', lec: [5],
  where: 'Přednáška Relace a zobrazení (Čermák, Hora) + Cvičení 3 (úlohy 5–10) + Doplněk ke cvičení z teorie množin (úloha 1)',
  summary: 'Relace jako množina uspořádaných dvojic, čtyři vlastnosti (reflexivní, symetrická, antisymetrická, tranzitivní), ekvivalence s třídami, uspořádání s Hasseho diagramem a doplňování relace nejmenším počtem dvojic.',
  vocab: [
    { w: 'kartézský součin A × B', x: 'množina všech uspořádaných dvojic (a, $b$), $a \\in A$, $b \\in B$; $A \\times A$ se píše $A^{2}$' },
    { w: 'binární relace', x: 'libovolná podmnožina $R \\subseteq A \\times B$; místo $(a, b) \\in R$ se píše $a\\,R\\,b$' },
    { w: 'ekvivalence', x: 'relace reflexivní, symetrická a tranzitivní' },
    { w: 'uspořádání', x: 'relace reflexivní, antisymetrická a tranzitivní (též částečné uspořádání)' },
    { w: 'třída ekvivalence', x: 'skupina prvků, které jsou spolu v relaci; ekvivalence rozdělí množinu na disjunktní třídy' },
    { w: 'Hasseho diagram', x: 'obrázek uspořádání: menší prvky níž, čára jen mezi bezprostředními sousedy' }
  ],
  key: [
    '<b>Reflexivní:</b> každé $x$ je v relaci samo se sebou. <b>Symetrická:</b> $x\\,R\\,y \\Rightarrow y\\,R\\,x$. <b>Antisymetrická:</b> $x\\,R\\,y \\land y\\,R\\,x \\Rightarrow x = y$. <b>Tranzitivní:</b> $x\\,R\\,y \\land y\\,R\\,z \\Rightarrow x\\,R\\,z$.',
    '<b>Ekvivalence</b> = $R + S + T$, <b>uspořádání</b> = $R + A + T$.',
    'Symetrie a antisymetrie nejsou opaky: relace může mít obě (rovnost, prázdná relace) i žádnou.',
    'Doplnění na ekvivalenci: přidej $(x, x)$, obrácené dvojice a tranzitivní důsledky – opakuj, dokud se nic nemění.',
    '<b>Hasse z tabulky:</b> doplň diagonálu a tranzitivitu, škrtni smyčky a dvojice s prvkem mezi nimi; prázdné sloupce (kromě diagonály) = spodní řada, zbylé jedničky = čáry.',
    'V Hasseho diagramu nekreslíme smyčky ani vztahy, které plynou z tranzitivity.'
  ],
  sections: [
    { title: 'Kartézský součin a relace', blocks: [
      { t: 'p', x: 'Když potřebujeme matematicky zachytit vztah mezi prvky dvou množin (například kdo má přístup ke kterému účtu nebo které číslo je menší než jiné), vytvoříme nejprve množinu všech uspořádaných dvojic – kartézský součin – a vybereme z ní dvojice, pro které vztah platí.' },
      { t: 'def', term: 'Binární relace', x: 'Jakákoli podmnožina $R$ kartézského součinu $A \\times B$.', items: ['je-li $A = B$, mluvíme o relaci <b>na množině $A$</b>', 'místo $(a, b) \\in R$ píšeme $a\\,R\\,b$'] },
      { t: 'p', x: 'Množiny říkají, co kam patří; relace popisují <b>vztahy mezi prvky</b> – uspořádání dat („menší než“), rozdělení do skupin (ekvivalence), funkce (zvláštní relace) nebo hrany orientovaného grafu.' },
      { t: 'ex', x: '<b>Disponent:</b> $K$ = klienti banky, $U$ = běžné účty, $k\\,D\\,u$ ⇔ $k$ je disponentem účtu u. Relace $D$ je podmnožinou $K \\times U$.' },
      { t: 'ul', items: [
        '<b>výčtem</b> všech dvojic,',
        '<b>předpisem</b> – kdy dvojice do relace patří,',
        '<b>graficky</b> – šipka z $x$ do $y$, když $x\\,R\\,y$ (orientovaný graf),',
        '<b>maticí</b> – tabulka s křížkem v řádku $x$ a sloupci $y$.'
      ] },
      { t: 'ex', x: 'Na $A = \\{1, 2, 3, 4\\}$: $x\\,R\\,y \\Leftrightarrow x \\le y$ dává $R = \\{(1, 1), (1, 2), (1, 3), (1, 4), (2, 2), (2, 3), (2, 4), (3, 3), (3, 4), (4, 4)\\}$; $x\\,S\\,y \\Leftrightarrow x = y^{2}$ dává $S = \\{(1, 1), (4, 2)\\}$.' }
    ] },
    { title: 'Vlastnosti relací', blocks: [
      { t: 'p', x: 'Vlastnosti relací popisují, jak se chovají dvojice v celé množině, ne jedna konkrétní dvojice. Tři z nich mají tvar implikace, a tak se porušují jen tehdy, když jejich předpoklad opravdu nastane: relace bez jediné šipky je proto symetrická, antisymetrická i tranzitivní. K vyvrácení stačí jeden protipříklad, k potvrzení je nutné projít všechny možnosti. Antisymetrie není opak symetrie – relace může mít obě vlastnosti (například rovnost) i žádnou z nich.' },
      { t: 'grid', head: ['Vlastnost', 'Definice', 'Jak to poznat v grafu relace'], rows: [
        ['reflexivní', '$(\\forall x \\in A)$ $x\\,R\\,x$', 'u <b>každého</b> prvku smyčka'],
        ['symetrická', '$x\\,R\\,y \\Rightarrow y\\,R\\,x$', 'ke každé šipce i šipka zpět'],
        ['antisymetrická', '$x\\,R\\,y \\land y\\,R\\,x \\Rightarrow x = y$', 'mezi dvěma různými prvky nikdy obě šipky'],
        ['tranzitivní', '$x\\,R\\,y \\land y\\,R\\,z \\Rightarrow x\\,R\\,z$', 'ke každé „dvoukrokové“ cestě i přímá šipka'],
        ['antireflexivní', '$(\\forall x \\in A)\\,\\neg x\\,R\\,x$', 'žádná smyčka (používá se u grafů)']
      ] },
      { t: 'svg', title: 'Čtyři vlastnosti v obrázku', x: MLG.relaceVlastnosti(), cap: 'U tranzitivní relace červená šipka $1 \\to 3$ doplňuje cestu $1 \\to 2 \\to 3$.' },
      { t: 'widget', name: 'rel', how: ['Vyber předvolbu nebo klikáním sestav vlastní relaci.', 'Pod tabulkou se přepočítají reflexivita, symetrie, antisymetrie a tranzitivita; u každé ✗ je protipříklad.', 'Ekvivalence = reflexivní + symetrická + tranzitivní, uspořádání = reflexivní + antisymetrická + tranzitivní.'], sol: '<b>$x \\le y$</b> na $\\{1, 2, 3, 4\\}$: reflexivní ✓, symetrická ✗ (je (1, 2), ale chybí (2, 1)), antisymetrická ✓, tranzitivní ✓ → je to <b>uspořádání</b>, ne ekvivalence.', k: 'le', title: 'Zkus si: vlastnosti relace s protipříkladem', cap: 'Klikni do tabulky (řádek $x$, sloupec $y$ = „$x$ $R$ $y$“) a sleduj, které vlastnosti se rozbijí a proč.' },
      { t: 'warn', x: 'Slajd Čermákovy přednášky píše u tranzitivity kvantifikátor „$\\forall x$, $y \\in A$“, ale v definici vystupuje i z. Správně <b>$(\\forall x, y, z \\in A)$</b>: $(x, y) \\in R \\land (y, z) \\in R \\Rightarrow (x, z) \\in R$.' },
      { t: 'grid', head: ['Relace', 'Vlastnosti (ze cvičení a přednášky)'], rows: [
        ['{(♀,♂), (♂,♀)} na {♀, ♂}', 'symetrická; zobrazení'],
        ['{(♀,♂)}', 'antisymetrická, tranzitivní; zobrazení'],
        ['{} (prázdná)', 'symetrická, antisymetrická, tranzitivní; zobrazení'],
        ['$x\\,R\\,y \\Leftrightarrow x = y^{2}$ na $\\{1, 2, 3, 4\\}$', 'antisymetrická, tranzitivní'],
        ['$x\\,S\\,y \\Leftrightarrow x^{2} = y^{2}$ na $\\{-2, \\dots, 2\\}$', 'reflexivní, symetrická, tranzitivní → <b>ekvivalence</b>'],
        ['$\\{(a, b); a + b \\gt 3\\}$ na $\\{1, \\dots, 5\\}$', 'pouze symetrická'],
        ['$\\{(a, b); b = 2a - 3\\}$ na $\\{1, \\dots, 5\\}$', 'antisymetrická, tranzitivní; zobrazení'],
        ['$\\{(a, b); 2 \\mid (a \\cdot b + a)\\}$ na $\\{1, \\dots, 5\\}$', 'reflexivní, tranzitivní'],
        ['$a\\,R\\,b \\Leftrightarrow a \\le b$ na $\\mathbb{N}$', 'reflexivní, antisymetrická, tranzitivní → <b>uspořádání</b>'],
        ['$a\\,R\\,b \\Leftrightarrow a - b$ je sudé na $\\mathbb{N}$', '<b>ekvivalence</b> (třídy: sudá a lichá čísla)'],
        ['$a\\,R\\,b \\Leftrightarrow a$ je liché nebo $b$ je sudé na $\\mathbb{N}$', 'reflexivní, tranzitivní'],
        ['$a\\,R\\,b \\Leftrightarrow a \\cdot b = 0$ na $\\mathbb{N}$', 'symetrická']
      ] },
      { t: 'ex', x: '<b>Dělitelnost na $\\mathbb{Z}$ (přednáška):</b> $a \\mid b$ je reflexivní a tranzitivní, ale <b>není antisymetrická</b> – $2 \\mid -2$ i $-2 \\mid 2$, a přitom $2 \\ne -2$. Na $\\mathbb{Z}$ to tedy uspořádání není (na $\\mathbb{N}$ by bylo). Relace $(a \\mid b \\land b \\mid a)$ platí, právě když $a = \\pm b$, a je to <b>ekvivalence</b>.' }
    ] },
    { title: 'Ekvivalence a třídy ekvivalence', blocks: [
      { t: 'p', x: 'Ekvivalence je přesné vyjádření toho, že jsou dva prvky „z určitého pohledu stejné“: mají stejnou barvu, stejný zbytek po dělení třemi nebo stejnou pravdivostní tabulku. Takový pohled množinu rozdělí na skupiny, které se nepřekrývají a dohromady ji celou pokryjí. Platí to i obráceně – každé rozdělení na skupiny určuje ekvivalenci „být ve stejné skupině“. Proto místo jednotlivých dvojic stačí zapsat třídy a místo celé třídy pracovat s jedním jejím zástupcem.' },
      { t: 'def', term: 'Ekvivalence', x: 'Relace, která je <b>reflexivní, symetrická a tranzitivní</b>.', items: ['rozdělí nosnou množinu na disjunktní části – <b>třídy ekvivalence</b>', 'prvky jedné třídy jsou spolu v relaci všechny navzájem'] },
      { t: 'flow', title: 'Doplnění relace na ekvivalenci nejmenším počtem dvojic', steps: [
        { h: 'Reflexivita', x: 'přidej $(x, x)$ pro každý prvek, který ji ještě nemá' },
        { h: 'Symetrie', x: 'ke každé $(x, y)$ přidej $(y, x)$' },
        { h: 'Tranzitivita', x: 'když $(x, y)$ a ($y$, z), přidej ($x$, z); prakticky: spoj prvky do skupin a uvnitř skupiny dej „všichni se všemi“' },
        { h: 'Opakuj, dokud se nic nemění', x: 'třídy = vzniklé skupiny' }
      ] },
      { t: 'widget', fig: MLG.tridyEkvivalence(), figcap: 'Graf relace na šesti lidech: čára je dvojice v obou směrech (smyčky se nekreslí). Vznikly tři třídy {Dana, Hana}, {Karel, Petra, Radim}, {Vladimír}, které se nepřekrývají a pokrývají celou množinu.', name: 'rel', how: ['Klikáním do tabulky přidáváš a ubíráš dvojice (řádek $x$, sloupec $y$ = „$x$ $R$ $y$“) – jen na prvním kroku.', 'Pod tabulkou jsou čtyři vlastnosti; <b>✗ vždy doplňuje protipříklad</b>.', 'Další kroky doplňují relaci na ekvivalenci: reflexivita → symetrie → tranzitivita; modře jsou přidané dvojice.', 'Poslední krok vypíše třídy ekvivalence a počet přidaných dvojic.'], sol: 'Relace $R = \\{(K, R), (D, H), (H, H), (K, P)\\}$ na množině $\\{D, K, P, H, R, V\\}$: třídy <b>$\\{K, P, R\\}$</b>, <b>$\\{D, H\\}$</b>, <b>$\\{V\\}$</b>. Přidat je potřeba <b>10 dvojic</b>: $(D, D)$, (K, $K$), $(P, P)$, $(R, R)$, (V, $V$), $(H, D)$, $(R, K)$, $(P, K)$, $(P, R)$, $(R, P)$.', k: 'lec', title: 'Doplnění relace na ekvivalenci krok za krokem (příklad z přednášky)' },
      { t: 'ex', x: '<b>Přednáška:</b> $A$ = {Dana, Karel, Petra, Hana, Radim, Vladimír}, $R = \\{(K, R), (D, H), (H, H), (K, P)\\}$.<br>Karel je s Radimem i s Petrou, tedy přes Karla i Petra s Radimem → třída <b>$\\{K, P, R\\}$</b>; dále <b>$\\{D, H\\}$</b> a <b>$\\{V\\}$</b> sám. Přidat je potřeba <b>10 dvojic</b>: $(D, D)$, (K, $K$), $(P, P)$, $(R, R)$, (V, $V$), $(H, D)$, $(R, K)$, $(P, K)$, $(P, R)$, $(R, P)$.' },
      { t: 'grid', head: ['Cvičení 3, úloha 9', 'Přidaných dvojic', 'Třídy ekvivalence'], rows: [
        ['$R = \\{(a, b), (e, e), (a, c), (c, c), (f, e), (d, c), (c, a)\\}$', '13', '$\\{a, b, c, d\\}$, $\\{e, f\\}$'],
        ['$S = \\{(a, f), (d, d), (a, c), (d, b), (c, a)\\}$', '9', '$\\{a, c, f\\}$, $\\{b, d\\}$, $\\{e\\}$'],
        ['$T = \\{(a, c), (b, d), (f, a), (d, b), (c, e), (c, f)\\}$', '14', '$\\{a, c, e, f\\}$, $\\{b, d\\}$']
      ] }
    ] },
    { title: 'Uspořádání a Hasseho diagram', blocks: [
      { t: 'p', x: 'Uspořádání říká, co je před čím, menší než co nebo součástí čeho. Od ekvivalence se liší jedinou vlastností: místo symetrie má antisymetrii, takže dva různé prvky nemohou být navzájem „menší“. Není přitom nutné, aby se daly porovnat všechny dvojice – množiny $\\{1\\}$ a $\\{2\\}$ neporovná inkluze ani v jednom směru. Hasseho diagram kreslí jen to, co si nejde domyslet: smyčky plynou z reflexivity a delší vztahy z tranzitivity, takže by obrázek jen zaplnily.' },
      { t: 'def', term: 'Uspořádání', x: 'Relace <b>reflexivní, antisymetrická a tranzitivní</b>.', items: ['také „částečné uspořádání“ – některé dvojice prvků nemusí být srovnatelné'] },
      { t: 'def', term: 'Hasseho diagram', x: 'Pravidla kreslení uspořádání:', items: ['„menší“ prvky kreslíme níže než „větší“', 'čáru mezi $a$ a $b$ dáme právě tehdy, když $a \\preceq b$ a mezi nimi neleží žádné jiné $c$ ($a \\preceq c \\preceq b$)', 'vynecháváme smyčky (reflexivita je zřejmá)', 'vynecháváme vztahy, které plynou z tranzitivity'] },
      { t: 'svg', title: 'Hasseho diagram – jídla z přednášky', x: MLG.hasseJidla(), cap: 'Čti zdola nahoru: Hrachová kaše ≼ Šišky s mákem ≼ Rajská ≼ Řízek; Segedín ≼ Rajská.' },
      { t: 'ex', x: '<b>Přednáška:</b> $S$ = {(HK, SM), (HK, $S$), $(R, R)$, ($R$, RBS), (SM, JK), (S, $R$), (HK, $R$), (SM, $R$)} na šesti jídlech. Doplnění na uspořádání: reflexivní dvojice (HK, HK), (JK, JK), (SM, SM), (S, $S$), (RBS, RBS) a tranzitivní důsledky <b>(HK, JK), (HK, RBS), (SM, RBS), (S, RBS)</b> – celkem 9 dvojic. Antisymetrie zůstane zachována, takže jde o uspořádání.' },
      { t: 'versus', title: 'Ekvivalence × uspořádání', cols: [
        { h: 'Ekvivalence', items: ['reflexivní', '<b>symetrická</b>', 'tranzitivní', 'výsledek: rozdělení do tříd', 'příklad: „mít stejnou paritu“'] },
        { h: 'Uspořádání', items: ['reflexivní', '<b>antisymetrická</b>', 'tranzitivní', 'výsledek: Hasseho diagram (pořadí)', 'příklad: ≤, dělitelnost na $\\mathbb{N}$'] }
      ], x: 'Obě relace jsou reflexivní a tranzitivní, liší se jedinou vlastností. Ekvivalence je symetrická, takže říká „tyhle prvky patří k sobě“ a množinu rozkrájí na skupiny, ve kterých je každý s každým. Uspořádání je antisymetrické, takže dva různé prvky nikdy nejsou „menší“ jeden než druhý navzájem a vzniká pořadí. Třeba „být ve stejné třídě školy“ je ekvivalence, kdežto „být mladší nebo stejně starý“ (u lidí s různými daty narození) je uspořádání.' }
    ] },
    { title: 'Hasseho diagram z tabulky krok za krokem', blocks: [
      { t: 'p', x: 'Relaci zapiš do <b>tabulky</b> (prvky zdola nahoru a zleva doprava, takže (k, k) je vlevo dole a diagonála jde šikmo nahoru): řádek $x$, sloupec $y$, jednička = $(x, y) \\in R$, tedy $x \\preceq y$ – v diagramu bude <b>$x$ pod $y$</b>. Z tabulky se pak dají všechny kroky dělat mechanicky.' },
      { t: 'ul', items: [
        '<b>diagonála</b> = reflexivita (musí být celá plná),',
        '<b>zrcadlo podle diagonály</b> = antisymetrie (pole $(x, y)$ a $(y, x)$ pro $x \\ne y$ nesmí mít jedničku obě),',
        '<b>řádek $x$</b> = všechno, co je nad $x$; <b>sloupec $y$</b> = všechno, co je pod $y$.'
      ] },
      { t: 'flow', title: 'Postup (Cvičení 3, úloha 10)', steps: [
        { h: 'Zapiš zadané dvojice', x: 'jednička do řádku prvního a sloupce druhého prvku dvojice' },
        { h: 'Reflexivita', x: 'doplň chybějící jedničky na diagonále – $(x, x)$ pro každý prvek' },
        { h: 'Tranzitivita', x: 'pro každou jedničku ($x$, z) okopíruj jedničky z řádku z do řádku $x$; opakuj kola, dokud něco přibývá (nová dvojice může vytvořit další cestu)' },
        { h: 'Antisymetrie', x: 'zkontroluj zrcadlová pole; jsou-li obě 1, uspořádání vytvořit nejde (dvojice ubírat nesmíme)' },
        { h: 'Škrtni, co se nekreslí', x: 'diagonálu (smyčky) a každou $(x, y)$, pro kterou existuje $z$ s $x \\preceq z \\preceq y$ – řádek $x$ a sloupec $y$ mají jedničku ve stejném z' },
        { h: 'Rozvrstvi a nakresli', x: 'sloupec, který má jedničku jen na diagonále, je minimální prvek → spodní řada; vyškrtni ho a opakuj; nakonec spoj čarami zbylé (neškrtnuté) dvojice, menší dole' }
      ] },
      { t: 'svg', title: 'Úloha 10b: tabulka doplněná na uspořádání', x: MLG.hasseMatice('S'), cap: 'Modře zadaných 7 dvojic, oranžově 5 doplněných na diagonále, červeně 4 dvojice z tranzitivity. $(n, p)$ přibude až ve 2. kole – vznikne z $(n, m)$ nebo $(l, p)$, které přibyly v 1. kole. Celkem 9 dvojic.' },
      { t: 'tip', x: 'Tranzitivitu v tabulce hledej po řádcích: v řádku $n$ jsou jedničky u $l$ a o → do řádku $n$ patří i všechno z řádků $l$ a o (k, $m$, a v dalším kole $p$). Hotový řádek $x$ = všechny prvky, do kterých z $x$ vede cesta nahoru.' },
      { t: 'svg', title: 'Úloha 10b: od tabulky k diagramu', x: MLG.hasseCteni('S'), cap: 'Vlevo: škrtnutá je diagonála a dvojice, které plynou z tranzitivity (např. ($n$, k) přes $l$), modře zbylých 6 dvojic = 6 čar. Vpravo: úroveň 0 je $n$ (jediný sloupec bez jiné jedničky), po jeho vyškrtnutí $l$ a o, pak k a $m$, nakonec $p$.' },
      { t: 'ex', x: '<b>Čtení diagramu zpět:</b> $x \\preceq y$ právě když z $x$ vede cesta <b>nahoru</b> do $y$. V úloze 10b tedy $n \\preceq p$ $(n \\to l \\to m \\to p)$, ale k a $m$ srovnatelné nejsou – mezi nimi cesta jen nahoru nevede.' },
      { t: 'grid', head: ['Cvičení 3, úloha 10', 'Přidané dvojice', 'Čáry Hasseho diagramu'], rows: [
        ['$R = \\{(l, o), (o, k), (p, p), (o, p), (l, n)\\}$', '(k,k), ($l$,$l$), ($m$,$m$), ($n$,$n$), (o,o), ($l$,k), ($l$,$p$) – <b>7</b>', '$l$–$n$, $l$–o, o–k, o–$p$; $m$ samostatně'],
        ['$S = \\{(n, l), (m, p), (o, k), (l, k), (m, m), (l, m), (n, o)\\}$', '(k,k), ($l$,$l$), ($n$,$n$), (o,o), ($p$,$p$), ($n$,k), ($n$,$m$), ($l$,$p$), ($n$,$p$) – <b>9</b>', '$n$–$l$, $n$–o, $l$–k, o–k, $l$–$m$, $m$–$p$'],
        ['$T = \\{(n, m), (l, p), (k, p), (o, k), (m, k), (o, n), (n, l)\\}$', '(k,k), …, ($p$,$p$), (o,$m$), (o,$l$), ($n$,k), ($m$,$p$), ($n$,$p$), (o,$p$) – <b>12</b>', 'o–$n$, $n$–$l$, $n$–$m$, $m$–k, k–$p$, $l$–$p$']
      ] },
      { t: 'widget', name: 'hasse', k: 'S', fig: MLG.hasseUloha10(), figcap: 'Výsledné Hasseho diagramy úlohy 10. V (a) je $m$ samostatně – s ničím není v relaci, a proto je současně minimální i maximální. V ($c$) leží (o, k) z původního zadání na cestě o–$n$–$m$–k, a proto se jako čára nekreslí.', how: ['Vyber úlohu (nebo vlastní relaci a naklikej dvojice v prvním kroku: řádek $x$, sloupec $y$ = „$x \\preceq y$“).', 'Kroky ▶ projdou reflexivitu, kola tranzitivity s důvodem každé nové dvojice a kontrolu antisymetrie.', 'Pak se škrtnou smyčky a tranzitivní dvojice a diagram se staví po úrovních zdola – zvýrazněné sloupce jsou právě kreslené prvky.'], title: 'Zkus si: od tabulky k Hasseho diagramu' }
    ] }
  ],
  mistakes: [
    'Myslet si, že symetrická a antisymetrická se vylučují – prázdná relace i rovnost mají obě vlastnosti.',
    'U reflexivity zkontrolovat jen některé prvky – smyčku musí mít <b>každý</b> prvek množiny.',
    'Při doplňování tranzitivity skončit po jednom kole – nově přidané dvojice mohou vyžadovat další.',
    'V Hasseho diagramu kreslit smyčky nebo čáry, které plynou z tranzitivity.',
    'Splést směr: $(x, y) \\in R$ znamená $x \\preceq y$, takže <b>$x$ je dole</b> a $y$ nahoře.',
    'Ukončit tranzitivitu po jednom kole – v úloze 10b přibude $(n, p)$ až díky nově přidané $(n, m)$.',
    'Kreslit čáru u zadané dvojice jen proto, že byla v zadání – i zadaná dvojice může plynout z tranzitivity (úloha 10c: (o, k)).',
    'Považovat dělitelnost na $\\mathbb{Z}$ za uspořádání ($2 \\mid -2$ i $-2 \\mid 2$).'
  ],
  qa: [
    { q: 'Které tři vlastnosti má ekvivalence?', a: 'Reflexivitu, symetrii a tranzitivitu.' },
    { q: 'Které tři vlastnosti má uspořádání?', a: 'Reflexivitu, antisymetrii a tranzitivitu.' },
    { q: 'Je relace $x^{2} = y^{2}$ na $\\{-2, \\dots, 2\\}$ ekvivalence?', a: 'Ano; třídy jsou $\\{-2, 2\\}$, $\\{-1, 1\\}$, $\\{0\\}$.' },
    { q: 'Proč dělitelnost na $\\mathbb{Z}$ není uspořádání?', a: 'Není antisymetrická: $2 \\mid -2$ a $-2 \\mid 2$, ale $2 \\ne -2$.' },
    { q: 'Jak v tabulce relace poznáš minimální prvek?', a: 'Jeho sloupec má jedničku jen na diagonále – pod ním nic není. Patří do spodní řady Hasseho diagramu.' },
    { q: 'Kdy se dvojice $(x, y)$ v Hasseho diagramu nekreslí?', a: 'Když $x = y$ (smyčka), nebo když existuje $z$ s $x \\preceq z \\preceq y$ – v tabulce mají řádek $x$ i sloupec $y$ jedničku ve stejném z.' },
    { q: 'Kolik dvojic je třeba doplnit v úloze 10b a které?', a: '9: (k,k), ($l$,$l$), ($n$,$n$), (o,o), ($p$,$p$) a z tranzitivity ($n$,k), ($n$,$m$), ($l$,$p$), ($n$,$p$).' },
    { q: 'Co se v Hasseho diagramu nekreslí?', a: 'Smyčky a vztahy, které plynou z tranzitivity – jen bezprostřední následnosti.' },
    { q: 'Jaké třídy vzniknou doplněním $R = \\{(K, R), (D, H), (H, H), (K, P)\\}$ na ekvivalenci?', a: '{Karel, Petra, Radim}, {Dana, Hana}, {Vladimír}.' }
  ]
});
