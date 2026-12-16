registerTopic({
  id: 'formule-ekvivalence-dusledek', order: 2, icon: '📋', title: 'Pravdivostní tabulky, tautologie, ekvivalence a logický důsledek', src: 'podklady', lec: [1], where: 'Přednáška Výroková logika + Cvičení 1',
  summary: 'Jak sestavit pravdivostní tabulku, poznat tautologii, kontradikci a splnitelnou formuli, rozhodnout ekvivalenci a logický důsledek a převést slovní úlohu na formule.',
  vocab: [
    { w: 'ohodnocení', x: 'přiřazení hodnoty 1 nebo 0 každé proměnné ve formuli a dopočtení pravdivosti všech podformulí' },
    { w: 'pravdivostní tabulka', x: 'soupis všech možných ohodnocení formule; pro $n$ proměnných má $2^{n}$ řádků' },
    { w: 'tautologie', x: 'formule pravdivá při každém ohodnocení (ve sloupci samé jedničky)' },
    { w: 'kontradikce (spor)', x: 'formule nepravdivá při každém ohodnocení (samé nuly)' },
    { w: 'splnitelná formule', x: 'formule, která je pravdivá aspoň při jednom ohodnocení' },
    { w: 'logická ekvivalence ≡', x: 'dvě formule mají při každém ohodnocení stejnou hodnotu (stejnou tabulku)' },
    { w: 'logický důsledek ⊨', x: '$\\psi$ je důsledkem $\\varphi$, je-li $\\psi$ pravdivá všude, kde je pravdivá $\\varphi$' }
  ],
  key: [
    '<b>Tabulka:</b> $n$ proměnných → $2^{n}$ řádků; řádky piš systematicky (1…1 až 0…0), po jednotlivých podformulích.',
    '<b>Tautologie</b> = samé 1 · <b>kontradikce</b> = samé 0 · <b>splnitelná</b> = aspoň jedna 1 (tautologie je splnitelná, kontradikce ne).',
    '$\\boldsymbol{\\varphi \\equiv \\psi } \\Leftrightarrow \\varphi \\Leftrightarrow \\psi$ je tautologie ⇔ ($\\varphi \\models \\psi$ a zároveň $\\psi \\models \\varphi$).',
    '$\\boldsymbol{\\varphi \\models \\psi } \\Leftrightarrow \\varphi \\Rightarrow \\psi$ je tautologie. Kontradikce má za důsledek <b>cokoli</b>; tautologie je důsledkem <b>čehokoli</b>.',
    'Důsledek z více předpokladů $Γ \\models \\psi$: $\\psi$ platí všude, kde platí <b>všechny</b> formule z Γ současně.'
  ],
  sections: [
    { title: 'Pravdivostní tabulka formule', blocks: [
      { t: 'p', x: 'Pravdivostní tabulka umožňuje mechanicky vyhodnotit libovolnou výrokovou formuli pro všechny možné kombinace hodnot jejích proměnných. Výsledný sloupec pak hned ukáže, zda jde o tautologii, kontradikci, nebo splnitelnou formuli.' },
      { t: 'flow', title: 'Postup', steps: [
        { h: 'Vypiš proměnné', x: 'spočítej, kolik jich je ($n$) – tabulka bude mít $2^{n}$ řádků' },
        { h: 'Rozepiš řádky', x: 'systematicky od samých jedniček k samým nulám (binárně dolů): 11, 10, 01, 00 resp. 111, 110, … 000' },
        { h: 'Přidej sloupce pro podformule', x: 'od nejvnitřnějších závorek ven; každou negaci a každou spojku zvlášť' },
        { h: 'Přečti poslední sloupec', x: 'všechny 1 → tautologie · všechny 0 → kontradikce · aspoň jedna 1 → splnitelná' }
      ] },
      { t: 'ex', x: '<b>$A \\Rightarrow (\\neg B \\Rightarrow A)$</b> – dvě proměnné, čtyři řádky.' },
      { t: 'grid', head: ['A', '$B$', '$\\neg B$', '$\\neg B \\Rightarrow A$', '$A \\Rightarrow (\\neg B \\Rightarrow A)$'], rows: [
        ['1', '1', '0', '1', '1'],
        ['1', '0', '1', '1', '1'],
        ['0', '1', '0', '1', '1'],
        ['0', '0', '1', '0', '1']
      ] },
      { t: 'p', x: 'Poslední sloupec jsou samé jedničky → formule je <b>tautologie</b>. (Důvod: je-li $A = 1$, je závěr $\\neg B \\Rightarrow A$ pravdivý, a tedy i celá implikace; je-li $A = 0$, platí implikace „zadarmo“ – předpoklad je nepravdivý.)' },
      { t: 'widget', name: 'tt', how: ['Do pole $\\varphi$ napiš formuli (proměnné $A$–$E$, spojky ¬ ∧ ∨ ⇒ ⇔ ⊕ ↑ ↓ – dají se vkládat tlačítky pod polem).', 'Tabulka má sloupec pro každou podformuli; <b>poslední (červeně) je výsledek celé formule</b>.', 'Pod tabulkou je určení formule (tautologie / kontradikce / splnitelná) a její ÚDNT a ÚKNT.', 'Do pole $\\psi$ napiš druhou formuli – widget rozhodne o ekvivalenci a logickém důsledku a při neplatnosti ukáže protipříklad.'], sol: '<b>$A \\Rightarrow (\\neg B \\Rightarrow A)$</b> má v posledním sloupci samé jedničky (viz tabulka výše) → <b>tautologie</b>. Druhá ukázka: $\\varphi = A \\land B$, $\\psi = A \\lor B$ → $\\psi$ je logickým důsledkem $\\varphi$ (kdykoli platí $A \\land B$, platí $A \\lor B$), ale ne naopak.', f: 'A ⇒ (¬B ⇒ A)', title: 'Pravdivostní tabulka libovolné formule (a ověření ekvivalence a důsledku)', cap: 'Do druhého pole $\\psi$ napiš další formuli a widget rozhodne, zda jsou $\\varphi$ a $\\psi$ ekvivalentní a zda $\\psi$ plyne z $\\varphi$ (i s protipříkladem).' },
      { t: 'ex', x: '<b>$(\\neg A \\Leftrightarrow B) \\land \\neg (\\neg B \\lor C)$</b> – tři proměnné, osm řádků.' },
      { t: 'grid', head: ['A', '$B$', '$C$', '$\\neg A \\Leftrightarrow B$', '$\\neg (\\neg B \\lor C)$', 'celá formule'], rows: [
        ['1', '1', '1', '0', '0', '0'],
        ['1', '1', '0', '0', '1', '0'],
        ['1', '0', '1', '1', '0', '0'],
        ['1', '0', '0', '1', '0', '0'],
        ['0', '1', '1', '1', '0', '0'],
        ['0', '1', '0', '1', '1', '1'],
        ['0', '0', '1', '0', '0', '0'],
        ['0', '0', '0', '0', '0', '0']
      ] },
      { t: 'p', x: 'Jediná jednička je v řádku $A = 0$, $B = 1$, $C = 0$ → formule je <b>splnitelná</b>, ale není tautologie ani kontradikce.' },
      { t: 'tip', x: 'Hodnotu „1“ ve sloupci $\\neg (\\neg B \\lor C)$ dostaneš jen tehdy, když je $\\neg B \\lor C$ nepravdivé, tj. $\\neg B = 0$ a $C = 0$ $(B = 1, C = 0)$. Takovou zkratkou si ušetříš čas při počítání.' }
    ] },
    { title: 'Tautologie, kontradikce a splnitelnost', blocks: [
      { t: 'p', x: 'Když spočítáme celou pravdivostní tabulku formule, může poslední sloupec obsahovat samé jedničky, samé nuly, nebo obojí. Podle toho formule dělíme do tří základních kategorií, na kterých stojí další pojmy ekvivalence i důsledku.' },
      { t: 'def', term: 'Tautologie · kontradikce · splnitelná formule', x: 'Formule se dělí podle pravdivosti při různých ohodnoceních:', items: ['<b>tautologie</b> je pravdivá při každém ohodnocení', '<b>kontradikce</b> je nepravdivá při každém ohodnocení', '<b>splnitelná</b> je pravdivá aspoň při jednom ohodnocení', 'tautologii / kontradikci někdy značíme jen symbolem 1 / 0'] },
      { t: 'svg', title: 'Jak spolu souvisejí druhy formulí', x: MLG.vennFormule(), cap: 'Splnitelné formule mají aspoň jednu 1; tautologie (samé 1) je jejich zvláštní případ, kontradikce (samé 0) splnitelná není. Příklady: $A \\land B$, $A \\lor \\neg A$, $A \\land \\neg A$.' },
      { t: 'ex', x: '<b>$(A \\lor \\neg B \\lor \\neg C) \\Rightarrow (A \\land B)$</b> – jak se tabulka čte.' },
      { t: 'grid', head: ['A', '$B$', '$C$', '$A \\lor \\neg B \\lor \\neg C$', '$A \\land B$', 'výsledek'], rows: [
        ['1', '1', '1', '1', '1', '1'],
        ['1', '1', '0', '1', '1', '1'],
        ['1', '0', '1', '1', '0', '0'],
        ['1', '0', '0', '1', '0', '0'],
        ['0', '1', '1', '0', '0', '1'],
        ['0', '1', '0', '1', '0', '0'],
        ['0', '0', '1', '1', '0', '0'],
        ['0', '0', '0', '1', '0', '0']
      ] },
      { t: 'p', x: 'Ve výsledku jsou jedničky i nuly → <b>není</b> tautologie, <b>není</b> kontradikce, ale je <b>splnitelná</b>.' },
      { t: 'grid', head: ['Cvičení 1, úloha 2', 'Formule', 'Výsledek'], rows: [
        ['(a)', '$(\\neg A \\Rightarrow (A \\lor \\neg B))\'$', 'splnitelná (tabulka: 0, 0, 1, 0), ne tautologie'],
        ['(b)', '$A \\Rightarrow (B \\Rightarrow A)$', 'tautologie'],
        ['(c)', '$(A \\lor B) \\Rightarrow (\\neg A \\lor C)$', 'splnitelná, ne tautologie'],
        ['(d)', '$(A \\lor B) \\Leftrightarrow (\\neg A \\Rightarrow B)$', 'tautologie'],
        ['(e)', '$(A \\land B) \\Leftrightarrow (A \\Rightarrow \\neg B)$', 'kontradikce'],
        ['(f)', '$(A \\Rightarrow B) \\lor (A \\land \\neg B)$', 'tautologie']
      ] },
      { t: 'p', x: 'Tabulku pro (a) vyjde (řádky 11, 10, 01, 00): <b>0, 0, 1, 0</b>. Protože $\\neg A \\Rightarrow (A \\lor \\neg B)$ je nepravdivé jen pro $A = 0$, $B = 1$, vnější negace dává jedinou jedničku právě tam.' },
      { t: 'grid', head: ['Cvičení 1, úloha 3', 'Formule', 'Splnitelná?'], rows: [
        ['(a)', '$(A \\land B) \\Leftrightarrow (\\neg B \\land \\neg C)$', 'ano'],
        ['(b)', '$(((A \\Rightarrow B) \\Rightarrow C) \\Rightarrow D) \\Rightarrow E$', 'ano, např. je-li $E$ pravda'],
        ['(c)', '$(\\neg A \\Rightarrow (B \\land \\neg C)) \\Leftrightarrow ((B \\Rightarrow C) \\land \\neg A)$', 'ne – je to kontradikce'],
        ['(d)', '$\\neg A \\land ((B \\Rightarrow A) \\land B)$', 'ne – kontradikce ($B \\Rightarrow A$ s $B = 1$ vynutí $A = 1$, ale $\\neg A$ požaduje $A = 0$)']
      ] },
      { t: 'tip', x: 'U <b>splnitelnosti</b> nemusíš sestavovat celou tabulku – stačí najít <b>jedno</b> ohodnocení, které formuli učiní pravdivou (u ($b$) např. $E = 1$: pak je celá implikace pravdivá). Naopak <b>nesplnitelnost</b> (kontradikci) je nutné ukázat pro všechna ohodnocení nebo úvahou jako u ($d$).' }
    ] },
    { title: 'Logická ekvivalence', blocks: [
      { t: 'p', x: 'Stejnou podmínku nebo logické tvrzení lze často zapsat několika různými formulemi. Kdy můžeme jednu formuli beze změny významu nahradit druhou, určuje pojem logické ekvivalence.' },
      { t: 'def', term: 'Logická ekvivalence ϕ ≡ ψ', x: 'Formule $\\varphi$ a $\\psi$ jsou logicky ekvivalentní právě tehdy, když nabývají stejných pravdivostních hodnot při každém ohodnocení.', items: ['mají stejnou pravdivostní tabulku', '<b>věta:</b> $\\varphi$ a $\\psi$ jsou ekvivalentní právě tehdy, když je formule <b>$\\varphi \\Leftrightarrow \\psi$</b> tautologií'] },
      { t: 'warn', x: 'Nezaměňuj <b>⇔</b> (spojka uvnitř formule, vytváří novou formuli) a <b>≡</b> (tvrzení o dvou formulích „mají stejnou tabulku“). Vztah: $\\varphi \\equiv \\psi$ platí, právě když $\\varphi \\Leftrightarrow \\psi$ je tautologie.' },
      { t: 'grid', head: ['Dvojice (přednáška)', 'Ekvivalentní?', 'Poznámka'], rows: [
        ['$\\neg (\\neg A)$ a $A$', 'ano', 'zákon dvojité negace'],
        ['$A \\land (B \\lor C)$ a $(A \\land B) \\lor (A \\land C)$', 'ano', 'distributivita'],
        ['$A \\Rightarrow (B \\Rightarrow (C \\Rightarrow (D \\Rightarrow E)))$ a $A \\lor B \\lor C \\lor D \\lor E$', 'ne', 'správně by bylo $\\neg A \\lor \\neg B \\lor \\neg C \\lor \\neg D \\lor E$'],
        ['$(A \\lor B)\'$ a $A\' \\land B\'$', 'ano', 'De Morganovo pravidlo']
      ] },
      { t: 'p', x: 'Třetí dvojici vyvrátí třeba ohodnocení $A = B = C = D = 0$, $E = 0$: levá strana $(A \\Rightarrow \\dots)$ je pravdivá, protože $A = 0$, ale pravá $A \\lor B \\lor C \\lor D \\lor E$ je nepravdivá. <b>Stačí protipříklad</b> – jedno ohodnocení s různými hodnotami.' },
      { t: 'grid', head: ['Cvičení 1, úloha 4', 'Dvojice formulí', 'Ekvivalentní?'], rows: [
        ['(a)', '$A \\lor (B \\land C)$ a $(A \\lor B) \\land (A \\lor C)$', 'ano'],
        ['(b)', '$(A \\Rightarrow B) \\land (B \\Rightarrow C)$ a $A \\Rightarrow C$', 'ne'],
        ['(c)', '$(\\neg A \\lor B) \\land (A \\lor \\neg B)$ a $A \\Leftrightarrow B$', 'ano'],
        ['(d)', '$A \\Leftrightarrow B$ a $((A \\Rightarrow B) \\Rightarrow (B \\Rightarrow A)\')\'$', 'ano'],
        ['(e)', '$(A \\Rightarrow B) \\Rightarrow (A \\Rightarrow C)$ a $(B \\Rightarrow A) \\Rightarrow (B \\Rightarrow C)$', 'ano'],
        ['(f)', '$(A \\Rightarrow B) \\Rightarrow C$ a $(A \\Rightarrow C) \\Leftrightarrow (B \\land \\neg C)\'$', 'ne']
      ] },
      { t: 'tip', x: 'U ($b$): $A \\Rightarrow C$ je jen <i>důsledek</i> formule $(A \\Rightarrow B) \\land (B \\Rightarrow C)$ (tranzitivita implikace), ne její ekvivalent. Protipříklad: $A = 1$, $B = 0$, $C = 1$ → $A \\Rightarrow C = 1$, ale $(A \\Rightarrow B) \\land (B \\Rightarrow C) = 0 \\land 1 = 0$.' }
    ] },
    { title: 'Logický důsledek', blocks: [
      { t: 'p', x: 'V úsudcích a důkazech nepotřebujeme, aby závěr platil vždy – stačí, aby musel platit pokaždé, když platí všechny předpoklady. Právě tento vztah přesně formalizuje logický důsledek.' },
      { t: 'def', term: 'Logický důsledek ϕ ⊨ ψ', x: 'Formule $\\psi$ je logickým důsledkem formule $\\varphi$, pokud je $\\psi$ pravdivá při každém ohodnocení, při kterém je pravdivá $\\varphi$.', items: [] },
      { t: 'def', term: 'Důsledek množiny formulí Γ ⊨ ψ', x: '$\\psi$ je pravdivá při každém ohodnocení, při kterém jsou pravdivé <b>všechny</b> formule z množiny Γ.' },
      { t: 'law', ref: 'Věty', x: '$\\varphi \\models \\psi$ ⇔ formule <b>$\\varphi \\Rightarrow \\psi$</b> je tautologie. $\\varphi \\equiv \\psi$ ⇔ ($\\varphi \\models \\psi$ a zároveň $\\psi \\models \\varphi$).' },
      { t: 'tip', x: '<b>Pozorování:</b> jakákoli formule je důsledkem <b>kontradikce</b> (kontradikce nikdy není pravdivá, takže není co ověřovat); <b>tautologie</b> je důsledkem jakékoli formule (je pravdivá všude).' },
      { t: 'svg', title: 'Logický důsledek jako inkluze', x: MLG.dusledek(), cap: 'Ohodnocení, kde platí $\\varphi$, leží celá uvnitř ohodnocení, kde platí $\\psi$: $\\varphi \\models \\psi$. Neexistuje řádek tabulky, kde by $\\varphi = 1$ a $\\psi = 0$.' },
      { t: 'flow', title: 'Jak rozhodnout, že ϕ ⊨ ψ', steps: [
        { h: 'Sestav tabulku', x: 'sloupce pro $\\varphi$ i $\\psi$ nad stejnými řádky' },
        { h: 'Najdi řádky, kde je $\\varphi = 1$', x: 'jen ty se testují' },
        { h: 'Zkontroluj $\\psi$ na těchto řádcích', x: 'je-li všude $1 \\to \\psi$ je důsledkem; stačí jediné $\\psi = 0$ → není' }
      ] },
      { t: 'grid', head: ['$\\varphi$', '$\\psi$', '$\\psi$ je důsledkem?', 'Zdůvodnění'], rows: [
        ['$A \\lor B$', '$A \\Rightarrow B$', 'ne', '$A = 1$, $B = 0$: $\\varphi$ je pravdivá, $\\psi$ nepravdivá'],
        ['$A \\land \\neg A$', ' $\\neg A \\Leftrightarrow B$', 'ano', '$\\varphi$ je kontradikce → důsledkem je cokoli']
      ] },
      { t: 'grid', head: ['Cvičení 1', 'Zadání', 'Výsledek'], rows: [
        ['Úl. 5', 'Která z $C$, $A \\Rightarrow B$, $A \\land \\neg C$ je důsledkem $(A \\Leftrightarrow \\neg B) \\lor C$?', 'žádná'],
        ['Úl. 6', 'Která z $A \\lor \\neg C$, $A \\Rightarrow A$, $A \\land B \\land \\neg C$ je důsledkem $A \\land \\neg B \\land C$?', '$A \\lor \\neg C$ a $A \\Rightarrow A$'],
        ['Úl. 7a', '$\\varphi = (A \\Rightarrow B)\' \\land B$, $\\psi = C$', 'ano ($\\varphi$ je kontradikce)'],
        ['Úl. 7b', '$\\varphi = (A \\Leftrightarrow B) \\land C$, $\\psi = (\\neg A \\land C) \\lor B$', 'ano'],
        ['Úl. 7c', '$\\varphi = (\\neg A \\land B) \\Rightarrow C$, $\\psi = A \\Rightarrow (B \\lor C)$', 'ne']
      ] },
      { t: 'p', x: 'Úl. 7a: $\\varphi = \\neg (A \\Rightarrow B) \\land B = (A \\land \\neg B) \\land B$ je vždy nepravdivá (požaduje $B = 0$ i $B = 1$), tedy kontradikce → $\\psi = C$ je důsledkem. U 7c je protipříklad $A = 1$, $B = 0$, $C = 0$: $\\varphi = (0 \\Rightarrow 0) = 1$, ale $\\psi = 1 \\Rightarrow (0 \\lor 0) = 0$, takže $\\psi$ není důsledkem.' },
      { t: 'ex', x: '<b>Dám si moučník? (přednáška)</b> „Polévku nebo hlavní jídlo si určitě dám, ovšem jestliže si dám hlavní jídlo, nedám si rozhodně polévku i moučník.“ Proměnné $P$ – polévka, $H$ – hlavní jídlo, $M$ – moučník. Předpoklad: $(P \\lor H) \\land (H \\Rightarrow \\neg (P \\land M))$. Řádky $P$ $H$ $M$, kde předpoklad platí: <b>110, 101, 100, 011, 010</b>.' },
      { t: 'grid', head: ['Tvrzení', 'Je důsledkem?', 'Protipříklad'], rows: [
        ['Dám si polévku ($P$)', 'ne', '$P = 0$, $H = 1$ (řádky 011, 010)'],
        ['Dám si hlavní jídlo ($H$)', 'ne', '$H = 0$, $P = 1$ (řádky 101, 100)'],
        ['$(H \\land M) \\Rightarrow \\neg P$', 'ano', 'na všech pěti řádcích platí']
      ] },
      { t: 'p', x: 'Třetí tvrzení je důsledkem: platí-li $H$ i $M$, plyne z předpokladu $H \\Rightarrow \\neg (P \\land M)$, že nesmí platit $P$ (jinak by $P \\land M$ platilo).' }
    ] },
    { title: 'Slovní úlohy (převod na formule)', blocks: [
      { t: 'p', x: 'U slovních logických úloh nejde o odhad z běžného smyslu vět, ale o přesný převod tvrzení do výrokových formulí. Jakmile vyhledáš všechna ohodnocení (modely), v nichž platí všechny podmínky najednou, snadno ověříš, které závěry z nich nutně plynou.' },
      { t: 'flow', title: 'Postup', steps: [
        { h: 'Zaveď proměnné', x: 'každé jednoduché tvrzení (pozvu tetu, jdu do bazénu…) dostane jedno písmeno' },
        { h: 'Přepiš věty na formule', x: 'každá podmínka z textu = jedna formule; předpoklady spoj konjunkcí' },
        { h: 'Najdi modely', x: 'sestav tabulku a vypiš řádky, kde jsou pravdivé všechny předpoklady' },
        { h: 'Ověř tvrzení', x: 'tvrzení je důsledkem, jen když platí ve <b>všech</b> těchto řádcích' }
      ] },
      { t: 'ex', x: '<b>Makléř</b> (A – výtah, $B$ – dvě koupelny, $C$ – světlý byt). Makléř tvrdí: (1) $A \\Rightarrow \\neg B$ („s výtahem nemůžete mít dvě koupelny“), (2) $\\neg (\\neg A \\land \\neg B \\land \\neg C)$ („nenabídnu tmavý bez výtahu s jednou koupelnou“), (3) $C \\Rightarrow (A \\land B)$ („všechny světlé mají dvě koupelny a výtah“).' },
      { t: 'grid', head: ['A', '$B$', '$C$', '(1)', '(2)', '(3)', 'všechny platí?'], rows: [
        ['1', '1', '1', '0', '1', '1', 'ne'],
        ['1', '1', '0', '0', '1', '1', 'ne'],
        ['1', '0', '1', '1', '1', '0', 'ne'],
        ['1', '0', '0', '1', '1', '1', '<b>ano</b>'],
        ['0', '1', '1', '1', '1', '0', 'ne'],
        ['0', '1', '0', '1', '1', '1', '<b>ano</b>'],
        ['0', '0', '1', '1', '1', '0', 'ne'],
        ['0', '0', '0', '1', '0', '1', 'ne']
      ] },
      { t: 'p', x: 'Platí-li všechna makléřova tvrzení současně, je vždy <b>$C = 0$</b>: byt nesmí být světlý. V nabídce tedy není žádný světlý byt, tedy ani světlý byt s výtahem a dvěma koupelnami, jak chtěl zákazník. Zbývají jen tmavé byty: buď s výtahem a jednou koupelnou, nebo bez výtahu se dvěma koupelnami.' },
      { t: 'ex', src: 'Cvičení 1, úloha 8', x: '<b>Svatba.</b> $T$ – teta Máňa, $F$ – děda František, $K$ – bratranec Karel. Podmínky: $(F \\land K) \\Rightarrow T$; $T \\lor F \\lor K$ (aspoň jeden z nich); $\\neg F \\Rightarrow \\neg T$ (bez dědy nepozvou tetu).' },
      { t: 'grid', head: ['$T$', '$F$', 'K', 'Splňuje všechny podmínky'], rows: [
        ['1', '1', '1', 'ano'],
        ['1', '1', '0', 'ano'],
        ['0', '1', '0', 'ano'],
        ['0', '0', '1', 'ano'],
        ['ostatních 4 řádků', '', '', 'ne']
      ] },
      { t: 'grid', head: ['Tvrzení', 'Je důsledkem?', 'Protipříklad'], rows: [
        ['(a) Pozvou dědu Františka.', 'ne', 'pozvou jen Karla $(T = 0, F = 0, K = 1)$'],
        ['(b) Teta Máňa právě tehdy, když Karel', 'ne', 'pozvou tetu a dědu, ale ne Karla $(T = 1, F = 1, K = 0)$'],
        ['(c) Děda nebo Karel', 'ano', 'v každém modelu je $F = 1$ nebo $K = 1$']
      ] },
      { t: 'ex', x: '<b>Starosta (úl. 9).</b> Š – postaví se škola, $K$ – kanalizace, $S$ – nové silnice (= nový asfalt). Podmínky: $\\neg (Š \\land K \\land S)$ („na všechny tři nebudou peníze“); $Š \\Rightarrow K$ (škola nesmí být kolaudována před kanalizací); $K \\Rightarrow S$ (kopání kanalizace vynutí nový asfalt).' },
      { t: 'p', x: 'Je-li $Š = 1$, pak $K = 1$ a z $K \\Rightarrow S$ je $S = 1$; to ale porušuje $\\neg (Š \\land K \\land S)$. Proto musí být <b>$Š = 0$</b>: škola se nepostaví – starosta to „květnatě vyjádřil“.' },
      { t: 'ex', x: '<b>Odpoledne (úl. 10).</b> $P$ – bazén, $F$ – fitness, $C$ – cukrárna, $K$ – kadeřník. Podmínky: aspoň dvě akce; $\\neg (P \\land K)$; $C \\Rightarrow (P \\lor F)$; $(P \\land F) \\Rightarrow C$; $K$ ⇒ (právě dvě akce celkem); $(K \\land F) \\Rightarrow P$.' },
      { t: 'grid', head: ['$P$', '$F$', '$C$', 'K', 'Program'], rows: [
        ['1', '1', '1', '0', 'bazén + fitness + cukrárna'],
        ['1', '0', '1', '0', 'bazén + cukrárna'],
        ['0', '1', '1', '0', 'fitness + cukrárna']
      ] },
      { t: 'warn', x: 'Klíč ke cvičení uvádí jen první dvě možnosti (fitness + bazén + cukrárna, nebo bazén + cukrárna). Podle zadání v podkladech ale splňuje všechny podmínky i <b>fitness + cukrárna</b> (do cukrárny se jde po fitku, kadeřník ani bazén nejsou, počet akcí je 2). Pokud to chceš vyloučit, musí zadání uvádět další omezení – ověř si to u cvičícího.' }
    ] }
  ],
  mistakes: [
    'U implikace u kontrapříkladu pozor na pořadí: protipříklad k $A \\Rightarrow B$ je $A = 1$, $B = 0$, ne opačně.',
    'Zaměnit $\\varphi \\models \\psi$ s $\\varphi \\equiv \\psi$ – důsledek jde jedním směrem, ekvivalence oběma.',
    'U důsledku testovat všechny řádky; správně se testují jen řádky, kde je $\\varphi$ pravdivá.',
    'Tvrdit, že tautologie není splnitelná – tautologie je splnitelná (pravdivá všude).',
    'Zapomenout, že důsledek z více předpokladů vyžaduje platnost <b>všech</b> předpokladů současně.',
    'Ve slovních úlohách vynechat podmínku z textu (např. „aspoň jeden z nich“) – modelů je pak příliš mnoho.'
  ],
  qa: [
    { q: 'Kolik řádků má pravdivostní tabulka formule se čtyřmi proměnnými?', a: '$2^{4} = \\boldsymbol{16}$ řádků.' },
    { q: 'Jak poznáš tautologii a kontradikci z tabulky?', a: 'Tautologie má ve výsledném sloupci samé jedničky, kontradikce samé nuly.' },
    { q: 'Jak rozhodneš, že dvě formule jsou ekvivalentní?', a: 'Mají stejnou tabulku; nebo je formule $\\varphi \\Leftrightarrow \\psi$ tautologií.' },
    { q: 'Jak ověříš, že $\\psi$ je logickým důsledkem $\\varphi$?', a: 'Na všech řádcích, kde je $\\varphi = 1$, musí být i $\\psi = 1$; nebo je $\\varphi \\Rightarrow \\psi$ tautologie.' },
    { q: 'Co je důsledkem kontradikce?', a: 'Jakákoli formule.' },
    { q: 'Je splnitelná formule vždy tautologie?', a: 'Ne – splnitelná potřebuje aspoň jednu 1, tautologie samé jedničky.' }
  ]
});
