registerTopic({
  id: 'zakony-normalni-tvary', order: 3, icon: '🔧', title: 'Logické zákony a normální tvary (DNT, KNT, ÚDNT)', src: 'podklady', lec: [2], where: 'Přednáška Logické zákony, normální tvary + Ekvivalence (tabulka zákonů) + Cvičení 2',
  summary: 'Tabulka ekvivalentních formulí a jak z ní převádět formule do disjunktivního (DNT), konjunktivního (KNT) a úplného disjunktivního tvaru (ÚDNT), včetně sestavení formule z pravdivostní tabulky.',
  vocab: [
    { w: 'literál', x: 'výroková proměnná nebo její negace $(A, \\neg A)$' },
    { w: 'DNT (DNF)', x: 'disjunktivní normální tvar – <b>disjunkce konjunkcí</b> literálů, např. $(A \\land \\neg B) \\lor C$' },
    { w: 'KNT (KNF)', x: 'konjunktivní normální tvar – <b>konjunkce disjunkcí</b> literálů, např. $(A \\lor \\neg B) \\land C$' },
    { w: 'ÚDNT (ÚDNF)', x: 'úplný DNT – každá konjunkce obsahuje <b>všechny</b> proměnné (každou právě jednou, přímo nebo negovanou)' },
    { w: 'ÚKNT (ÚKNF)', x: 'úplný KNT – každá disjunkce obsahuje všechny proměnné' }
  ],
  key: [
    '<b>Převod do DNT:</b> (1) odstraň ⇒, ⇔ · (2) zatáhni negace dovnitř (De Morgan) · (3) roznásob ∧ přes ∨ (distributivita) · (4) zjednoduš $(A \\land \\neg A \\equiv 0, A \\lor A \\equiv A)$.',
    'Základ: <b>$A \\Rightarrow B \\equiv \\neg A \\lor B$</b>, <b>$A \\Leftrightarrow B \\equiv (A \\land B) \\lor (\\neg A \\land \\neg B)$</b>, <b>$\\neg (A \\lor B) \\equiv \\neg A \\land \\neg B$</b>, <b>$\\neg (A \\land B) \\equiv \\neg A \\lor \\neg B$</b>, <b>$\\neg (A \\Rightarrow B) \\equiv A \\land \\neg B$</b>.',
    '<b>ÚDNT z tabulky:</b> každý řádek s 1 → konjunkce <i>všech</i> proměnných $(1 \\to A, 0 \\to \\neg A)$; ty spoj disjunkcí.',
    'Tvar = forma: KNT = KNF, DNT = DNF. Na závorkách uvnitř ∧ a ∨ řetězců nezáleží (asociativita).',
    'DNT/KNT není určen jednoznačně; ÚDNT dané formule je až na pořadí <b>jednoznačný</b>.'
  ],
  sections: [
    { title: 'Tabulka logických zákonů', blocks: [
      { t: 'p', x: 'Dvojice ekvivalentních formulí (≡), které stačí k převodu do DNT, KNT i ÚDNT. Ověřit je lze pravdivostní tabulkou.' },
      { t: 'grid', head: ['Zákon', 'Ekvivalence'], rows: [
        ['dvojitá negace', '$\\neg (\\neg A) \\equiv A$'],
        ['idempotence', '$A \\lor A \\equiv A$,  $A \\land A \\equiv A$'],
        ['komutativita', '$A \\lor B \\equiv B \\lor A$,  $A \\land B \\equiv B \\land A$'],
        ['asociativita', '$(A \\lor B) \\lor C \\equiv A \\lor (B \\lor C) \\equiv A \\lor B \\lor C$,  $(A \\land B) \\land C \\equiv A \\land (B \\land C) \\equiv A \\land B \\land C$'],
        ['distributivita', '$A \\land (B \\lor C) \\equiv (A \\land B) \\lor (A \\land C)$,  $A \\lor (B \\land C) \\equiv (A \\lor B) \\land (A \\lor C)$'],
        ['De Morgan', '$\\neg (A \\lor B) \\equiv \\neg A \\land \\neg B$,  $\\neg (A \\land B) \\equiv \\neg A \\lor \\neg B$'],
        ['negace implikace', '$\\neg (A \\Rightarrow B) \\equiv A \\land \\neg B$'],
        ['negace ekvivalence', '$\\neg (A \\Leftrightarrow B) \\equiv (A \\land \\neg B) \\lor (\\neg A \\land B) \\equiv \\neg A \\Leftrightarrow B \\equiv A \\Leftrightarrow \\neg B$'],
        ['implikace → disjunkce', '$A \\Rightarrow B \\equiv \\neg A \\lor B$'],
        ['kontrapozice', '$A \\Rightarrow B \\equiv \\neg B \\Rightarrow \\neg A$'],
        ['ekvivalence → ∧, ∨', '$A \\Leftrightarrow B \\equiv (A \\land B) \\lor (\\neg A \\land \\neg B) \\equiv (A \\lor \\neg B) \\land (\\neg A \\lor B)$'],
        ['ekvivalence → implikace', '$A \\Leftrightarrow B \\equiv (A \\Rightarrow B) \\land (B \\Rightarrow A) \\equiv (A \\Rightarrow B) \\land (\\neg A \\Rightarrow \\neg B) \\equiv \\neg A \\Leftrightarrow \\neg B$'],
        ['vyloučený třetí / spor', '$A \\lor \\neg A \\equiv 1$,  $A \\land \\neg A \\equiv 0$'],
        ['konstanty v disjunkci', '$A \\lor 1 \\equiv 1$,  $A \\lor 0 \\equiv A$'],
        ['konstanty v konjunkci', '$A \\land 1 \\equiv A$,  $A \\land 0 \\equiv 0$']
      ] },
      { t: 'tip', x: 'Nejčastěji budeš potřebovat jen čtyři: <b>$A \\Rightarrow B \\equiv \\neg A \\lor B$</b>, <b>$A \\Leftrightarrow B \\equiv (A \\land B) \\lor (\\neg A \\land \\neg B)$</b>, <b>De Morgan</b> a <b>distributivitu</b>. Zbytek je zjednodušování.' },
      { t: 'widget', name: 'venn', how: ['Vyber zákon tlačítkem; vlevo je levá strana rovnosti, vpravo pravá.', 'Vybarvená oblast je výsledek výrazu; obdélník je universum $U$, kruhy jsou množiny $A$, $B$, ($C$).', '<b>Stejně vybarvené oblasti</b> znamenají rovnost množin, tedy i ekvivalenci příslušných logických formulí.', 'Poslední příklad je častá chyba – oblasti se liší, rovnost neplatí.'], sol: '<b>De Morgan:</b> $(A \\cup B)\' = A\' \\cap B\'$ – obě strany jsou oblast <b>mimo oba kruhy</b>. Naopak $(A \\cup B)\' \\ne A\' \\cup B\'$: pravá strana by zahrnula i prvky, které leží v jednom z kruhů.', m: 'law', title: 'Zákony pohledem množin (Vennovy diagramy)', cap: 'Každá logická spojka má množinový protějšek: ∧ = ∩, ∨ = ∪, ¬ = doplněk. Stejně vybarvené oblasti odpovídají ekvivalenci.' },
      { t: 'warn', x: 'V negaci ekvivalence se nemění jen jedna strana: $\\neg (A \\Leftrightarrow B)$ je <i>ne</i> $(\\neg A \\Leftrightarrow \\neg B)$ (ta je ekvivalentní $A \\Leftrightarrow B$), ale $\\neg A \\Leftrightarrow B$. Totéž pro implikaci: negace $A \\Rightarrow B$ <i>není</i> $\\neg A \\Rightarrow \\neg B$, nýbrž $A \\land \\neg B$.' }
    ] },
    { title: 'Normální tvary – definice', blocks: [
      { t: 'p', x: 'Stejnou pravdivostní tabulku má nekonečně mnoho různě zapsaných formulí, takže na pohled často nepoznáš, jestli jsou dvě formule ekvivalentní. Normální tvar je domluvený způsob zápisu, který tuto libovůli omezuje: povoluje jen spojky $\\neg$, $\\land$, $\\lor$ a předepisuje, v jakém pořadí mohou být vnořené. Úplný tvar jde ještě dál – každá jeho část odpovídá přesně jednomu řádku tabulky, a proto je až na pořadí členů určený jednoznačně. Porovnat dvě formule pak znamená porovnat dva seznamy.' },
      { t: 'def', term: 'Literál', x: 'výroková proměnná a její negace se souhrnně nazývají literály.' },
      { t: 'versus', title: 'Disjunktivní × konjunktivní tvar', cols: [
        { h: 'DNT: disjunkce konjunkcí', items: ['$(A \\land \\neg B) \\lor (\\neg A \\land C) \\lor B$', 'ÚDNT: každá konjunkce obsahuje všechny proměnné', 'čte se jako „aspoň jedna z možností platí“'] },
        { h: 'KNT: konjunkce disjunkcí', items: ['$(A \\lor \\neg B) \\land (\\neg A \\lor C) \\land B$', 'ÚKNT: každá disjunkce obsahuje všechny proměnné', 'čte se jako „platí všechny podmínky najednou“'] }
      ], x: 'DNT je seznam alternativních „scénářů“: formule platí, když nastane aspoň jeden z nich, a každý scénář je souvislé spojení literálů. KNT je naopak seznam podmínek, které musí platit všechny najednou, a každá podmínka je volnější („jedno z…“). Například „$(A \\land B) \\lor (\\neg A \\land C)$“ říká „buď $A$ a $B$, nebo ne-A a $C$“, kdežto „$(A \\lor \\neg A) \\land (B \\lor C)$“ je výčet dvou podmínek.' },
      { t: 'warn', x: 'Úplnost znamená, že <b>každá</b> konjunkce (disjunkce) má <b>každou</b> proměnnou právě jednou. Pro proměnné $A$, $B$, $C$ je $A \\land B \\land \\neg C$ úplná konjunkce, ale $A \\land B$ (chybí $C$) ani $A \\land A \\land C$ (A dvakrát, chybí $B$) úplné nejsou.' }
    ] },
    { title: 'Převod do DNT a KNT', blocks: [
      { t: 'p', x: 'Převést formuli do normálního tvaru znamená upravovat ji pomocí logických zákonů tak dlouho, až v ní zbudou jen literály spojené předepsaným způsobem. Pořadí kroků není náhodné: dokud je ve formuli implikace, nejde zatáhnout negace dovnitř, a dokud je negace před závorkou, nejde závorku roznásobit. DNT a KNT se liší až posledním krokem – u DNT roznásobuješ $\\land$ přes $\\lor$, u KNT naopak $\\lor$ přes $\\land$. Každý krok je ekvivalence, takže výsledek má stejnou tabulku jako původní formule a dá se podle ní zkontrolovat.' },
      { t: 'svg', title: 'Čtyři kroky převodu', x: MLG.dntPostup(), cap: 'Převod do DNT: ① odstranit ⇒ a ⇔, ② zatáhnout negace (De Morgan, $\\neg \\neg A \\to A$), ③ roznásobit, ④ zjednodušit $(A \\land \\neg A \\to 0, A \\lor A \\to A)$; výsledek je disjunkce konjunkcí literálů.' },
      { t: 'ex', x: '<b>Do DNT:</b> (1) $A\' \\land (B\' \\lor A) \\equiv (A\' \\land B\') \\lor (A\' \\land A) \\equiv (A\' \\land B\') \\lor 0 \\equiv \\boldsymbol{A\' \\land B\'}$' },
      { t: 'ex', x: '(2) $(A\' \\Rightarrow (B \\land C\'))\' \\equiv A\' \\land (B \\land C\')\' \\equiv A\' \\land (B\' \\lor C) \\equiv \\boldsymbol{(A\' \\land B\') \\lor (A\' \\land C)}$' },
      { t: 'ex', x: '(3) $A\' \\Leftrightarrow (B \\lor C\') \\equiv (A\' \\land (B \\lor C\')) \\lor (A \\land (B \\lor C\')\') \\equiv \\boldsymbol{(A\' \\land B) \\lor (A\' \\land C\') \\lor (A \\land B\' \\land C)}$' },
      { t: 'ex', x: '<b>Do KNT:</b> (1) $A \\lor (A\' \\land B\')\' \\equiv A \\lor (A \\lor B) \\equiv \\boldsymbol{A \\lor B}$' },
      { t: 'ex', x: '(2) $(A\' \\Rightarrow (B \\land C\'))\' \\equiv \\boldsymbol{A\' \\land (B\' \\lor C)}$ – už je to KNT (konjunkce literálu $A\'$ a disjunkce $B\' \\lor C$).' },
      { t: 'ex', x: '(3) $A\' \\Leftrightarrow B \\equiv (A\' \\Rightarrow B) \\land (B \\Rightarrow A\') \\equiv \\boldsymbol{(A \\lor B) \\land (B\' \\lor A\')}$' },
      { t: 'tip', x: 'Jedna formule může mít <b>více různých</b> DNT (i KNT) – např. $A\' \\land B\'$ i $(A\' \\land B\') \\lor (A\' \\land B\' \\land C)$ jsou DNT téže formule. Kritérium pro minimalizaci pak řeší Quine–McCluskeyho algoritmus (viz téma o něm).' }
    ] },
    { title: 'Úplný disjunktivní tvar (ÚDNT)', blocks: [
      { t: 'p', x: 'ÚDNT je „zapsaná pravdivostní tabulka“: každý řádek, kde je formule pravdivá, je jedna úplná konjunkce. Proto je jednoznačný až na pořadí.' },
      { t: 'flow', title: 'Dva způsoby, jak ÚDNT získat', steps: [
        { h: 'Z tabulky', x: 'řádek s výsledkem 1 → konjunkce všech proměnných: $1 \\to A$, $0 \\to A\'$; konjunkce spoj ∨' },
        { h: 'Algebraicky', x: 'převeď do DNT, pak do každé konjunkce, které chybí proměnná $X$, doplň $X \\lor X\' \\equiv 1$ a roznásob; duplicitní členy vynech $(A \\lor A \\equiv A)$' }
      ] },
      { t: 'svg', title: 'Od tabulky k ÚDNT', x: MLG.tabulkaUdnt(), cap: 'Příklad: $A$, $B$, $\\varphi$ s hodnotami $11 \\to 1$, $10 \\to 1$, $01 \\to 0$, $00 \\to 1$.' },
      { t: 'widget', name: 'tt', how: ['Do pole $\\varphi$ napiš formuli (proměnné $A$–$E$, spojky ¬ ∧ ∨ ⇒ ⇔ ⊕ ↑ ↓ – dají se vkládat tlačítky pod polem).', 'Tabulka má sloupec pro každou podformuli; <b>poslední (červeně) je výsledek celé formule</b>.', 'Pod tabulkou je určení formule (tautologie / kontradikce / splnitelná) a její ÚDNT a ÚKNT.', 'Do pole $\\psi$ napiš druhou formuli – widget rozhodne o ekvivalenci a logickém důsledku a při neplatnosti ukáže protipříklad.'], sol: 'Formule <b>$(A \\lor B) \\land \\neg C$</b> je pravdivá jen v řádcích $(A, B, C) = (1, 1, 0)$, (1,0,0), (0,1,0). <b>ÚDNT</b> (z jedniček): $(A \\land B \\land \\neg C) \\lor (A \\land \\neg B \\land \\neg C) \\lor (\\neg A \\land B \\land \\neg C)$. <b>ÚKNT</b> (z nul): $(\\neg A \\lor \\neg B \\lor \\neg C) \\land (\\neg A \\lor B \\lor \\neg C) \\land (A \\lor \\neg B \\lor \\neg C) \\land (A \\lor B \\lor \\neg C) \\land (A \\lor B \\lor C)$.', f: '(A ∨ B) ∧ ¬C', title: 'Zkus si to: tabulka, ÚDNT a ÚKNT libovolné formule', cap: 'Napiš vlastní formuli (A–$E$, spojky ¬ ∧ ∨ ⇒ ⇔ ⊕ ↑ ↓ nebo tlačítka). ÚDNT = disjunkce úplných konjunkcí řádků s 1, ÚKNT = konjunkce úplných disjunkcí řádků s 0.' },
      { t: 'ex', x: '<b>1)</b> $A \\lor (A\' \\land B)$. Tabulka (A,$B$): $11 \\to 1$, $10 \\to 1$, $01 \\to 1$, $00 \\to 0$. ÚDNT: <b>$(A \\land B) \\lor (A \\land B\') \\lor (A\' \\land B)$</b>. (Platí $A \\lor (A\' \\land B) \\equiv A \\lor B$.)' },
      { t: 'ex', x: '<b>2)</b> $(A \\land B) \\lor (B \\land C\')$. Algebraicky: $A \\land B \\equiv (A \\land B \\land C) \\lor (A \\land B \\land C\')$, $B \\land C\' \\equiv (A \\land B \\land C\') \\lor (A\' \\land B \\land C\')$. Po vypuštění duplicitního $A \\land B \\land C\'$: <b>$(A \\land B \\land C) \\lor (A \\land B \\land C\') \\lor (A\' \\land B \\land C\')$</b>.' },
      { t: 'ex', x: '<b>3)</b> $(A\' \\Rightarrow B\') \\lor (B \\land C\') \\equiv A \\lor B\' \\lor (B \\land C\')$. Formule je nepravdivá jen pro $A = 0$, $B = 1$, $C = 1$, takže ÚDNT má 7 z 8 možných konjunkcí: <b>$A B C \\lor A B C\' \\lor A B\' C \\lor A B\' C\' \\lor A\' B C\' \\lor A\' B\' C \\lor A\' B\' C\'$</b> $(A\' = \\neg A)$.' },
      { t: 'ex', x: '<b>Od tabulky k formuli:</b> $A$ $B$ $\\varphi$: $11 \\to 1$, $10 \\to 1$, $01 \\to 0$, $00 \\to 1$. Řádky s 1: <b>$(A \\land B) \\lor (A \\land B\') \\lor (A\' \\land B\')$</b>. Zjednodušení: $A \\land (B \\lor B\') \\lor (A\' \\land B\') \\equiv A \\lor (A\' \\land B\') \\equiv \\boldsymbol{A \\lor B\'}$. Úloha říká „napište jakoukoli formuli“ – stačí kterákoli z nich.' },
      { t: 'tip', x: 'U ÚDNT s $n$ proměnnými je maximum <b>$2^{n}$</b> členů (tautologie má všechny, kontradikce žádný). Formule bez jediné konjunkce = kontradikce (0).' }
    ] },
    { title: 'Úplný konjunktivní tvar z tabulky (doplněno)', blocks: [
      { t: 'p', x: 'Definice ÚKNT je v podkladech, postup z tabulky ale ne – je to symetrický opak ÚDNT: bere se <b>každý řádek s 0</b> a z něj disjunkce literálů, které jsou na tom řádku <i>nepravdivé</i> $(1 \\to \\neg A, 0 \\to A)$. Disjunkce se spojí konjunkcí.' },
      { t: 'ex', x: '$A \\Rightarrow B$ je nepravdivá jen v řádku $A = 1$, $B = 0$ → ÚKNT: <b>$(\\neg A \\lor B)$</b>. (Což je přímo „$A \\Rightarrow B \\equiv \\neg A \\lor B$“.)' }
    ] },
    { title: 'Výsledky ke cvičení 2 (převody)', blocks: [
      { t: 'p', x: 'Následující tabulka shrnuje výsledky převodů a zjednodušování formulí ze cvičení 2 (odstranění implikace a ekvivalence, aplikace De Morganových zákonů a převody do normálních tvarů). Použij ji ke kontrole vlastního postupu krok za krokem.' },
      { t: 'grid', head: ['Úloha', 'Zadání', 'Výsledek'], rows: [
        ['1a', '$A \\Rightarrow (B \\Leftrightarrow C\')$ jen s ¬, ∧, ∨', '$A\' \\lor (B \\land C\') \\lor (B\' \\land C)$'],
        ['1b', '$(A\' \\Rightarrow B) \\Rightarrow (B \\Leftrightarrow A)\'$', '$(A\' \\land B\') \\lor (B \\land A\') \\lor (B\' \\land A)$'],
        ['2a', '$((A \\lor B)\' \\land (A \\Rightarrow B))\'$', '$A \\lor B \\lor (A \\land B\')$'],
        ['2b', '$((A \\Rightarrow B)\' \\Rightarrow C)\'$', '$A \\land B\' \\land C\'$'],
        ['2d', '$(((A \\land B)\' \\Rightarrow C)\' \\lor (A\' \\Rightarrow C))\'$', '$((A \\land B) \\lor C) \\land (A\' \\land C\')$ – kontradikce'],
        ['3a', '$A \\Leftrightarrow B\'$', '$(A \\land B\') \\lor (A\' \\land B)$'],
        ['3b', '$(A \\land B) \\lor (A\' \\land B)$', '$B$  (ÚDNT: $(A \\land B) \\lor (A\' \\land B)$)'],
        ['3c', '$(A \\lor B) \\land A\'$', '$A\' \\land B$'],
        ['3d', '$(A \\Rightarrow B\') \\lor (A \\land B)$', 'tautologie (ÚDNT: všechny 4 členy)'],
        ['$3e$', '$(A \\Rightarrow B) \\land (B \\lor C\')$', '$B \\lor (A\' \\land C\')$  (ÚDNT: $A B C \\lor A B C\' \\lor A\' B C \\lor A\' B C\' \\lor A\' B\' C\'$)'],
        ['3f', '$(A\' \\lor C) \\Leftrightarrow (B \\Rightarrow C\')$', '$(B\' \\land C) \\lor (A\' \\land C\')$  (ÚDNT: $A B\' C \\lor A\' B C\' \\lor A\' B\' C \\lor A\' B\' C\'$)']
      ] },
      { t: 'p', x: 'Všechny výsledky jsou ověřené pravdivostní tabulkou (klíč uvádí $3e$ v nezjednodušené podobě s členem $B \\land B$, který je podle idempotence jen $B$).' }
    ] }
  ],
  mistakes: [
    'Chybně negovat implikaci: $\\neg (A \\Rightarrow B)$ je $A \\land \\neg B$, ne $\\neg A \\Rightarrow \\neg B$.',
    'V De Morganovi zapomenout změnit ∧ na ∨ (a naopak): $\\neg (A \\land B) \\equiv \\neg A \\lor \\neg B$.',
    'Zapomenout vypustit členy typu $A \\land \\neg A$ (jsou 0), a tak nezjednodušit výsledek.',
    'V ÚDNT nechat konjunkci, které chybí proměnná, nebo ji tam mít dvakrát.',
    'Roznásobit špatně: $A \\lor (B \\land C) \\equiv (A \\lor B) \\land (A \\lor C)$, ne $(A \\lor B) \\land C$.',
    'Zaměnit DNT a KNT – DNT je ∨ z ∧, KNT je ∧ z ∨.'
  ],
  qa: [
    { q: 'Jak vypadá disjunktivní normální tvar?', a: '<b>Disjunkce konjunkcí literálů</b>, např. $(A \\land \\neg B) \\lor C$.' },
    { q: 'Čím se liší ÚDNT od DNT?', a: 'V ÚDNT obsahuje <b>každá</b> konjunkce <b>všechny</b> proměnné (každou právě jednou, přímo nebo negovanou).' },
    { q: 'Jak sestavíš formuli z pravdivostní tabulky?', a: 'Z každého řádku s hodnotou 1 vytvoř konjunkci všech proměnných $(1 \\to A, 0 \\to A\')$ a konjunkce spoj disjunkcí – dostaneš ÚDNT.' },
    { q: 'Čemu je ekvivalentní $\\neg (A \\Rightarrow B)$?', a: '$A \\land \\neg B$.' },
    { q: 'Čemu je ekvivalentní $A \\Rightarrow B$ (jen s $\\neg a$ ∨)?', a: '$\\neg A \\lor B$.' },
    { q: 'Jak vypadají De Morganova pravidla?', a: '$\\neg (A \\lor B) \\equiv \\neg A \\land \\neg B$,  $\\neg (A \\land B) \\equiv \\neg A \\lor \\neg B$.' }
  ]
});
