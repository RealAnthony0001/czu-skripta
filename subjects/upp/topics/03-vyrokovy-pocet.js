registerTopic({
  id: 'vyrokovy-pocet', order: 3, icon: '🧮', title: 'Výrokový počet a pravdivostní tabulky', src: 'podklady', lec: [1], sem: [2], where: 'Přednáška 1 + Cvičení 2',
  summary: 'Výrok, logické spojky (∧ ∨ ¬ → ↔ ⊕ ↑ ↓), pravdivostní funkce a tabulky, vyhodnocování formulí, tautologie, kontradikce a splnitelnost – s vyřešenými příklady ze cvičení.',
  vocab: [
    { w: 'Výrok', x: 'Oznamovací věta, o které lze rozhodnout, zda je pravdivá, nebo nepravdivá („Prší.“). Otázka ani přání výrokem není.' },
    { w: 'Elementární výrok', x: 'Dále nedělitelný, značí se malými písmeny $p$, $q$, $r$ …' },
    { w: 'Složený výrok (formule)', x: 'Elementární výroky spojené spojkami a závorkami, značí se velkými písmeny A, B …' },
    { w: 'Pravdivostní hodnota', x: '1 (pravda, true) a 0 (nepravda, false).' },
    { w: 'Ohodnocení', x: 'Přiřazení hodnoty 0/1 každé proměnné; formule o $n$ proměnných má $2^{n}$ ohodnocení.' }
  ],
  key: [
    '<b>Výrok</b> je věta, o které lze říct pravda / nepravda. „Kéž by pršelo!“ ani „Kolik je hodin?“ výroky nejsou.',
    '<b>Implikace $a \\to b$ je nepravdivá jen tehdy, když $a = 1$ a $b = 0$</b>. <b>Nonekvivalence (⊕, XOR)</b> je 1, když se hodnoty liší.',
    '<b>Tautologie</b> = vždy 1, <b>kontradikce</b> = vždy 0, <b>splnitelná</b> = aspoň jednou 1.',
    'Tautologie je i splnitelná; kontradikce není splnitelná.',
    'Pořadí vyhodnocení: od vnitřních závorek ven; unární spojky (¬) mají přednost před binárními.'
  ],
  sections: [
    { title: 'Výrok a logické spojky', blocks: [
      { t: 'p', x: 'Matematická (formální) logika zkoumá správné usuzování: neřeší, zda jsou předpoklady ve skutečnosti pravdivé, ale pouze zda z nich závěr logicky vyplývá. V informatice slouží při návrhu elektronických logických obvodů počítačů i rozhodovacích podmínek v programech. Aby šlo s tvrzeními pracovat přesně, převádí je výrokový počet na symboly s hodnotou 0 nebo 1.' },
      { t: 'def', term: 'Výrokový počet', x: 'Formalizovaná teorie výroků, která zkoumá závislost pravdivostní hodnoty složeného výroku na hodnotách dílčích výroků a jejich spojení.', items: [
        '<b>výrok</b> je oznamovací věta, o které lze rozhodnout, zda je pravdivá (1, true), nebo nepravdivá (0, false)',
        '<b>elementární výroky</b> ($p, q, r \\dots$) jsou dále nedělitelné; spojením logickými spojkami a závorkami vznikají <b>složené výroky (formule)</b> ($A, B \\dots$)',
        'pravdivost složeného výroku určují jen pravdivostní hodnoty jeho částí a použité spojky, nikoli věcný význam vět'
      ] },
      { t: 'p', x: 'Výrokem je například „Prší.“ nebo „Číslo 8 je liché.“ (nepravdivý výrok). Výrokem naopak není otázka („Kolik je hodin?“), přání („Kéž by pršelo!“) ani tvrzení s neurčenou proměnnou („Pro celé číslo $x$ platí, že $x \\gt 3$.“), protože u něj nelze bez dosazení rozhodnout o pravdivosti.' },
      { t: 'table', head: ['Spojka', 'Význam', 'Značka', 'Příklad'], rows: [
        ['negace', '„není pravda, že“', '¬', 'Není pravda, že prší. (Neprší.)'],
        ['konjunkce', '„a (zároveň)“', '∧', 'Prší a svítí slunce.'],
        ['disjunkce', '„nebo“', '∨', 'Prší nebo svítí slunce.'],
        ['implikace', '„jestliže …, pak“', '→', 'Jestliže prší, vezmu si deštník.'],
        ['ekvivalence', '„právě tehdy, když“', '↔', 'Prší právě tehdy, když si vezmu deštník.'],
        ['nonekvivalence', '„buď … nebo“ (vylučující, XOR)', '⊕', 'Buď prší, nebo svítí slunce.'],
        ['Shefferův operátor', '„není pravda, že … a …“ (NAND)', '↑', 'Není pravda, že prší a svítí slunce. (Neprší nebo nesvítí slunce.)'],
        ['Piercova šipka', '„není pravda, že … nebo …“ (NOR)', '↓', 'Není pravda, že prší nebo svítí slunce. (Neprší a ani nesvítí slunce.)']
      ] },
      { t: 'p', x: 'Závorkové přepisy u NAND a NOR vycházejí z De Morganových zákonů: popření konjunkce „není pravda, že obojí“ znamená, že neplatí aspoň jedna část ($\\neg(a \\land b) \\equiv \\neg a \\lor \\neg b$), zatímco popření disjunkce znamená, že neplatí ani jedna ($\\neg(a \\lor b) \\equiv \\neg a \\land \\neg b$). V Booleově algebře odpovídají: logický součet (+) = ∨ (OR), logický součin (·) = ∧ (AND), doplněk (¬) = negace (NON).' }
    ] },
    { title: 'Pravdivostní funkce', blocks: [
      { t: 'p', x: 'U složeného výroku nás zajímá, jak jeho pravdivost závisí na pravdivosti jednotlivých částí. Každý řádek tabulky představuje jednu možnou kombinaci vstupů. Ve sloupci zvolené spojky pak přečteme jedinou výslednou hodnotu pro tuto kombinaci.' },
      { t: 'def', term: 'Pravdivostní funkce', x: '$f(p_{1}, \\dots, p_{n})$ je zobrazení $\\{0, 1\\}^{n} \\to \\{0, 1\\}$.', items: ['pro každou kombinaci $n$ dvouhodnotových proměnných dává výstup 0 nebo 1', 'každá formule generuje pravdivostní funkci', 'zapisuje se <b>pravdivostní tabulkou</b>'] },
      { t: 'grid', head: ['a', 'b', '$a \\land b$', '$a \\lor b$', '$a \\to b$', '$a \\leftrightarrow b$', '$a \\oplus b$', '$a \\uparrow b$', '$a \\downarrow b$'], rows: [
        ['0', '0', '0', '0', '1', '1', '0', '1', '1'],
        ['0', '1', '0', '1', '1', '0', '1', '1', '0'],
        ['1', '0', '0', '1', '0', '0', '1', '1', '0'],
        ['1', '1', '1', '1', '1', '1', '0', '0', '0']
      ] },
      { t: 'widget', name: 'tt', how: ['Do pole $\\varphi$ napiš formuli (proměnné a–e, spojky ¬ ∧ ∨ → ↔ ⊕ ↑ ↓ – dají se vkládat tlačítky pod polem).', 'Tabulka má sloupec pro každou podformuli; <b>poslední (červeně) je výsledek celé formule</b>.', 'Pod tabulkou je určení formule (tautologie / kontradikce / splnitelná) a její ÚDNT a ÚKNT.', 'Do pole $\\psi$ napiš druhou formuli – widget rozhodne o ekvivalenci a logickém důsledku.'], sol: 'Formule <b>$a \\to (b \\lor \\neg a)$</b> má ve sloupci výsledku (pro $(a, b) = 00$, 01, 10, 11) hodnoty 1, 1, 0, 1 → je <b>splnitelná, ale není tautologie</b>: nepravdivá je pro $a = 1$, $b = 0$.', sym: 'upp', f: 'a → (b ∨ ¬a)', title: 'Pravdivostní tabulka libovolné formule (a ekvivalence, důsledek)', cap: 'Spojky: ¬ ∧ ∨ → ↔ ⊕ ↑ ↓ (tlačítka nebo klávesnice: ! & | -> <->). Do $\\psi$ napiš druhou formuli a zjistíš, zda jsou ekvivalentní a zda plyne jedna z druhé.' },
      { t: 'p', x: 'Negace: $\\neg 0 = 1$, $\\neg 1 = 0$.' },
      { t: 'tip', x: '<b>Jak si pamatovat:</b> ∧ je 1 jen při 1,1 · ∨ je 0 jen při 0,0 · → je 0 jen při 1,0 · ↔ je 1, když jsou hodnoty stejné · ⊕ je 1, když se liší · ↑ je opak ∧ · ↓ je opak ∨.' },
      { t: 'warn', x: 'Implikace <b>není symetrická</b>: $a \\to b \\ne b \\to a$. Z nepravdy $(a = 0)$ plyne cokoli, implikace je pak pravdivá.' }
    ] },
    { title: 'Tautologie, kontradikce, splnitelnost', blocks: [
      { t: 'p', x: 'Pravdivost formule obvykle závisí na tom, jaké hodnoty dosadíme za proměnné. Existují ale dva krajní případy: formule, která platí vždy už díky svému tvaru, a formule, která neplatí nikdy. Tautologie „prší, nebo neprší“ je jistě pravdivá, jenže o počasí nic neříká. Její význam je jinde – tautologie jsou zákony, podle kterých lze bezpečně usuzovat. Kontradikce naopak prozradí, že si požadavky odporují a nejde je splnit současně.' },
      { t: 'versus', cols: [
        { h: 'Tautologie (T, 1)', items: ['pravdivá pro <b>všechna</b> ohodnocení', 'např. $p \\lor \\neg p$ (zákon vyloučeného třetího)'] },
        { h: 'Kontradikce (F, 0)', items: ['nepravdivá pro <b>všechna</b> ohodnocení', 'např. $p \\land \\neg p$'] },
        { h: 'Splnitelná', items: ['aspoň <b>jedno</b> ohodnocení dává 1', 'tautologie je splnitelná, kontradikce ne'] }
      ] },
      { t: 'svg', title: 'Jak spolu souvisejí druhy formulí', x: UPP.setsDiagram(), cap: 'Formule se dělí na splnitelné (aspoň jedna 1) a kontradikce (samé 0); tautologie (samé 1) je zvláštní případ splnitelné formule. Příklady: $p \\land q$ je splnitelná, $p \\lor \\neg p$ tautologie, $p \\land \\neg p$ kontradikce.' },
      { t: 'flow', title: 'Postup řešení', steps: [
        { h: 'Vypiš ohodnocení', x: '$2^{n}$ řádků' },
        { h: 'Vyhodnocuj zevnitř', x: 'vnitřní závorky → vnější; ¬ před binárními' },
        { h: 'Zapiš výsledný sloupec', x: 'jen 1 → tautologie, jen 0 → kontradikce, jinak splnitelná' }
      ] },
      { t: 'ex', x: '<b>Příklad:</b> $(p \\to q) \\to p$. Pro $(p, q) = 00$: $(1) \\to 0 = 0$; 01: $(1) \\to 0 = 0$; 10: $(0) \\to 1 = 1$; 11: $(1) \\to 1 = 1$. Výsledek <b>0011</b> → <b>splnitelná</b> (není tautologie ani kontradikce).' }
    ] },
    { title: 'Řešené příklady ze cvičení 2', blocks: [
      { t: 'p', x: 'Pořadí ohodnocení: dvojice $(p, q) = 00$, 01, 10, 11; trojice $(p, q, r) = 000$, 001, …, 111. Výsledný sloupec je uveden za šipkou.' },
      { t: 'grid', head: ['Formule', 'Výsledný sloupec', 'Závěr'], rows: [
        ['a) $(p \\to q) \\to p$', '0011', '<b>splnitelná</b>'],
        ['b) $\\neg \\neg \\neg p \\to \\neg p$', '11', '<b>tautologie</b> $(\\neg \\neg \\neg p \\equiv \\neg p)$'],
        ['c) $(p \\lor q) \\to (p \\downarrow q)$', '1000', '<b>splnitelná</b>'],
        ['d) $((p \\oplus q) \\land \\neg r) \\uparrow (p \\land (q \\lor r))$', '11111111', '<b>tautologie</b>'],
        ['e) $(p \\to q) \\oplus (p \\lor q)$', '1010', '<b>splnitelná</b>'],
        ['f) $((p \\to q) \\leftrightarrow (\\neg p \\land q)) \\lor \\neg q$', '1110', '<b>splnitelná</b>'],
        ['g) $(p \\oplus (p \\lor q)) \\to q$', '1111', '<b>tautologie</b>'],
        ['h) $((p \\downarrow r) \\lor (q \\uparrow r)) \\to (p \\oplus q)$', '00111101', '<b>splnitelná</b>']
      ] },
      { t: 'tip', x: 'Na zkoušce ukaž mezivýsledky v tabulce (sloupec pro každou podformuli) a očísluj pořadí vyhodnocování – hodnotí se postup.' }
    ] }
  ],
  mistakes: [
    'Zaměnit <b>inkluzivní</b> „nebo“ (∨) a <b>vylučovací</b> „buď – nebo“ (⊕).',
    'Považovat implikaci za symetrickou nebo ji vyhodnotit jako 0 při $a = 0$.',
    'Vyhodnocovat zleva doprava bez ohledu na závorky; ¬ se váže nejtěsněji.',
    'Říct, že tautologie není splnitelná – tautologie splnitelná <b>je</b>.',
    'Zapomenout na řádky: pro $n$ proměnných musí být $2^{n}$ řádků.'
  ],
  qa: [
    { q: 'Co je výrok? Uveďte příklad a protipříklad.', a: 'Oznamovací věta, o které lze rozhodnout, zda je pravdivá. Příklad: „Číslo 8 je liché.“ (nepravdivý výrok). Výrokem není „Kéž by pršelo!“ ani „Kolik je hodin?“.' },
    { q: 'Kdy je implikace $a \\to b$ nepravdivá?', a: 'Pouze pro $a = 1$ a $b = 0$.' },
    { q: 'Jak se liší disjunkce (∨) a nonekvivalence (⊕)?', a: 'Disjunkce je pravdivá i když platí oba výroky $(1 \\lor 1 = 1)$; nonekvivalence je pravdivá, jen když se hodnoty liší $(1 \\oplus 1 = 0)$.' },
    { q: 'Definujte tautologii, kontradikci a splnitelnou formuli.', a: 'Tautologie: vždy 1. Kontradikce: vždy 0. Splnitelná: existuje ohodnocení, pro které je 1 (tautologie je tedy splnitelná).' },
    { q: 'Jak se vyhodnocuje logická formule?', a: 'Sestaví se pravdivostní tabulka; pořadí vyhodnocení určují závorky (od vnitřních k vnějším) a priorita spojek – unární (¬) má vyšší prioritu než binární.' },
    { q: 'Je formule $(p \\to q) \\to p$ tautologie, kontradikce, nebo splnitelná?', a: 'Pravdivostní funkce 0011 (pro 00, 01, 10, 11) → splnitelná, není tautologie ani kontradikce.' },
    { q: 'Je $((p \\oplus q) \\land \\neg r) \\uparrow (p \\land (q \\lor r))$ tautologie?', a: 'Ano – výsledný sloupec je samé 1: konjunkce obou stran nikdy nenastane najednou, proto je NAND vždy pravdivý.' },
    { q: 'Co je pravdivostní funkce?', a: 'Zobrazení $\\{0, 1\\}^{n} \\to \\{0, 1\\}$, které každé kombinaci hodnot $n$ proměnných přiřadí 0 nebo 1; zapisuje se pravdivostní tabulkou.' }
  ]
});
