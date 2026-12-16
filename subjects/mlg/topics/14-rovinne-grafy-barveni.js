registerTopic({
  id: 'rovinne-grafy-barveni', order: 14, icon: '🎨', title: 'Rovinné grafy, Eulerova formule a barvení grafů', src: 'podklady', lec: [9],
  where: 'Přednáška Rovinné grafy a barvení grafů (Hora) + Doplněk ke cvičení z neorientovaných grafů',
  summary: 'Kdy jde graf nakreslit bez křížení (K₅ a K₃,₃), vztah v + s = e + k + 1, pět pravidelných map (mnohostěnů) a barvení vrcholů – chromatické číslo a úloha o pokojích.',
  vocab: [
    { w: 'rovinný graf', x: 'graf, který má diagram v rovině bez protínajících se hran' },
    { w: 'zcelení / dělení hrany', x: 'zcelení: vrchol stupně 2 vypustíme a jeho dvě hrany nahradíme jednou; dělení je opak' },
    { w: 'homeomorfní grafy', x: 'grafy, které lze na sebe převést zcelováním a dělením hran' },
    { w: 'stát', x: 'část roviny ohraničená hranami rovinného diagramu (počítá se i vnější)' },
    { w: 'k-obarvení', x: 'přiřazení barev 1…k vrcholům tak, aby sousední vrcholy měly různé barvy' },
    { w: 'chromatické číslo χ(G)', x: 'nejmenší k, pro které existuje k-obarvení' }
  ],
  key: [
    '<b>$K_{5}$</b> a <b>$K_{3,3}$</b> nejsou rovinné; graf je rovinný, právě když neobsahuje podgraf homeomorfní s $K_{5}$ ani s $K_{3,3}$ (Kuratowski).',
    'Pro rovinný graf: <b>$v + s = e + k + 1$</b> (vrcholy + státy = hrany + komponenty + 1); pro souvislý $v + s = e + 2$.',
    'Existuje <b>přesně pět pravidelných map</b> – odpovídají pěti pravidelným mnohostěnům.',
    '$\\chi (D_{n}) = 1$, $\\chi (K_{n}) = n$, $\\chi$(sudé kružnice) = 2, $\\chi$(liché kružnice) = 3, $\\chi$(strom s hranou) = 2.',
    'Každý rovinný graf má <b>$\\chi \\le 4$</b> (věta o čtyřech barvách).'
  ],
  sections: [
    { title: 'Rovinné a nerovinné grafy', blocks: [
      { t: 'p', x: 'Na plošném spoji se vodiče nesmějí křížit, stejně jako se nesmějí křížit hrany v rovinném diagramu. Otázka je, zda graf <b>jde</b> bez křížení nakreslit, ne zda je tak nakreslený právě teď. Jeden povedený obrázek rovinnost dokáže, ale sto nepovedených ji nevyvrátí – k tomu je potřeba věta. Kuratowski ukázal, že za každou nerovinností stojí jeden ze dvou malých grafů, $K_5$ nebo $K_{3,3}$, případně s vrcholy přidanými doprostřed hran.' },
      { t: 'def', term: 'Rovinný graf', x: 'Graf, pro který existuje diagram v rovině, ve kterém se hrany neprotínají (kromě společných vrcholů).', items: ['rovinnost je vlastnost grafu, ne konkrétního obrázku', '$K_{4}$ nakreslený jako čtverec s úhlopříčkami se kříží, ale jde překreslit bez křížení'] },
      { t: 'svg', title: 'K₄ je rovinný, K₅ a K₃,₃ ne', x: MLG.rovinne(), cap: '$K_{4}$ lze nakreslit bez křížení hran (rovinný), $K_{5}$ a $K_{3,3}$ ne – to jsou základní nerovinné grafy.' },
      { t: 'law', ref: 'Kuratowského věta', x: 'Graf je rovinný, právě když neobsahuje žádný podgraf homeomorfní s $K_{5}$ ani s $K_{3,3}$. (Homeomorfní = převoditelné zcelováním a dělením hran, tedy „stejné až na vrcholy stupně 2 vložené do hran“.)' },
      { t: 'tip', x: '$K_{3,3}$ je známá hádanka „tři domy a tři zdroje (voda, plyn, elektřina)“ – nejde je propojit bez křížení. Dva zakázané grafy stačí: každý nerovinný graf v sobě některý z nich „ukrývá“.' }
    ] },
    { title: 'Eulerova formule a mapy', blocks: [
      { t: 'p', x: 'Nakreslíme-li souvislý graf bez křížení, rozdělí rovinu na oblasti – státy – a počet těchto oblastí nezávisí na tom, jak jsme kreslili. Dá se to vidět postupným stavěním: samotný vrchol má jeden stát, takže $v + s = 2$. Hrana k novému vrcholu zvětší o jedna $v$ i $e$, hrana mezi dvěma už propojenými vrcholy rozdělí jeden stát na dva, tedy zvětší o jedna $s$ i $e$. Rovnost $v + s = e + 2$ se proto nikdy neporuší. Formule slouží k dopočítání chybějícího údaje a k důkazům, že určitý graf rovinný být nemůže.' },
      { t: 'law', ref: 'Eulerova formule', x: 'Pro rovinný diagram grafu platí <b>$v + s = e + k + 1$</b>, kde v je počet vrcholů, s počet států (včetně vnějšího), $e$ počet hran a k počet komponent. Pro souvislý graf $(k = 1)$ tedy $v + s = e + 2$.' },
      { t: 'def', term: 'Mapa', x: 'Diagram souvislého rovinného grafu, kde:', items: ['(1) žádný vrchol nemá stupeň menší než 3', '(2) každý stát má hranici aspoň ze tří hran', '(3) každá hrana odděluje dva státy', '(4) dva státy mají nejvýš jednu společnou hranu', 'mapa je <b>pravidelná</b>, mají-li všechny vrcholy stejný stupeň k a všechny státy hranici ze stejného počtu $n$ hran'] },
      { t: 'grid', head: ['Pravidelná mapa', 'k (stupeň)', '$n$ (hran státu)', 'v', '$e$', 's'], rows: [
        ['čtyřstěn', '3', '3', '4', '6', '4'],
        ['krychle', '3', '4', '8', '12', '6'],
        ['osmistěn', '4', '3', '6', '12', '8'],
        ['dvanáctistěn', '3', '5', '20', '30', '12'],
        ['dvacetistěn', '5', '3', '12', '30', '20']
      ] },
      { t: 'ex', x: '<b>Kolik hran má fotbalový míč?</b> Má 12 pětiúhelníků a 20 šestiúhelníků. Každá hrana leží mezi dvěma státy: $e = \\frac{12 \\cdot 5 + 20 \\cdot 6}{2} = \\boldsymbol{90}$. Ve vrcholech se stýkají 3 hrany, takže $v = \\frac{2e}{3} = \\boldsymbol{60}$. Kontrola: $v + s = 60 + 32 = 92 = e + 2$.' },
      { t: 'tip', x: 'Ověř si tabulku Eulerovou formulí: u krychle $8 + 6 = 12 + 2$, u dvacetistěnu $12 + 20 = 30 + 2$. Navíc $k \\cdot v = 2e$ (součet stupňů) a $n \\cdot s = 2e$ (každá hrana patří dvěma státům).' }
    ] },
    { title: 'Barvení grafu', blocks: [
      { t: 'p', x: 'Barvení vrcholů řeší konfliktní úlohy – například rozvržení zkoušek do nejmenšího počtu termínů, přiřazení frekvencí vysílačům nebo obarvení států na mapě tak, aby sousedé neměli stejnou barvu.' },
      { t: 'def', term: 'k-obarvení a chromatické číslo', x: 'k-obarvení grafu $G = (V, E, p)$ je zobrazení $c$: $V \\to \\{1, \\dots, k\\}$, které vrcholům spojeným hranou přiřadí různé hodnoty.', items: ['<b>$\\chi (G)$</b> je nejmenší k, pro které k-obarvení existuje'] },
      { t: 'grid', head: ['Graf', '$\\chi$', 'Proč'], rows: [
        ['$D_{n}$ (bez hran)', '1', 'nic se nedotýká'],
        ['$K_{n}$', '$n$', 'každý se s každým'],
        ['$C_{5}$ (lichá kružnice)', '3', 'dvě barvy by se musely střídat, liché kolo nesedne'],
        ['$C_{6}$ (sudá kružnice)', '2', 'barvy se pravidelně střídají'],
        ['strom $T$ (aspoň jedna hrana)', '2', 'barvíme po vrstvách od libovolného vrcholu'],
        ['rovinný graf', '≤ 4', 'věta o čtyřech barvách']
      ] },
      { t: 'p', x: 'Barvení řeší úlohy „kdo nesmí být spolu“: rozdělení lidí do pokojů, rozvrh (předměty se společnými studenty nesmí být ve stejný čas), fáze semaforů na křižovatce. Vrcholy jsou objekty, hrany konflikty a barvy skupiny.' },
      { t: 'widget', fig: MLG.barveniPriklady(), figcap: 'Sousední vrcholy nikdy nemají stejnou barvu; počet použitých barev je u těchto grafů nejmenší možný.', name: 'barveni', how: ['Vyber graf a klikáním na vrcholy je obarvuj (barva se přepíná v cyklu).', 'Hrana se stejnou barvou na obou koncích se zbarví červeně a objeví se hlášení o konfliktu.', 'Vpravo je počet použitých barev a známé chromatické číslo $\\chi$; cíl je obarvit <b>nejmenším možným počtem barev</b>.'], sol: '<b>$C_{5}$</b> (lichá kružnice) $\\chi = 3$, <b>$C_{6}$</b> (sudá kružnice) $\\chi = 2$, <b>$K_{4}$</b> $\\chi = 4$, <b>$K_{3,3}$</b> $\\chi = 2$. <b>Kolo</b> ($C_{5}$ + střed) $\\chi = 4$: pět vrcholů kružnice potřebuje 3 barvy a střed, který sousedí se všemi, čtvrtou.', title: 'Zkus si obarvit graf', cap: 'Kliknutím na vrchol měníš barvu. Správné obarvení nesmí mít stejnou barvu na koncích žádné hrany; hledej nejmenší možný počet barev.' },
      { t: 'ex', x: '<b>Jedenáct chlapečků (přednáška):</b> vrcholy = chlapci, hrana = „nechtějí spolu bydlet“. Adam, Bořík a Fanoušek se navzájem nesnášejí (trojúhelník), proto $\\chi \\ge 3$. Tři pokoje stačí: <b>{Adam, Cyril, Karlík, Viktor}</b>, <b>{Bořík, Lukášek, Martínek, Zdeněk}</b>, <b>{Davídek, Fanoušek, Pavlík}</b>. Instruktoři potřebují <b>3 pokoje</b>.' },
      { t: 'tip', x: 'Dolní odhad $\\chi$ dává největší úplný podgraf (trojúhelník ⇒ aspoň 3) nebo lichá kružnice; horní odhad dá libovolné konkrétní obarvení. Když se rovnají, máš výsledek.' }
    ] }
  ],
  mistakes: [
    'Prohlásit graf za nerovinný jen proto, že ho máš nakreslený s křížením.',
    'V Eulerově formuli zapomenout započítat vnější stát.',
    'Zaměnit k (stupeň vrcholu) a $n$ (počet hran státu) u pravidelných map.',
    'Udat chromatické číslo jen podle obarvení, bez dolního odhadu (proč to nejde méně barvami).',
    'Myslet si, že každá kružnice jde obarvit dvěma barvami – liché ne.'
  ],
  qa: [
    { q: 'Které dva grafy jsou „zakázané“ v Kuratowského větě?', a: '$K_{5}$ a $K_{3,3}$.' },
    { q: 'Jak zní Eulerova formule pro souvislý rovinný graf?', a: '$v + s = e + 2$.' },
    { q: 'Kolik existuje pravidelných map?', a: 'Pět (čtyřstěn, krychle, osmistěn, dvanáctistěn, dvacetistěn).' },
    { q: 'Jaké je chromatické číslo $C_{5}$?', a: '3.' },
    { q: 'Kolik barev stačí na každý rovinný graf?', a: 'Čtyři.' },
    { q: 'Kolik hran má fotbalový míč z 12 pětiúhelníků a 20 šestiúhelníků?', a: '90.' }
  ]
});
