registerTopic({
  id: 'negace-kvantifikatory', order: 5, icon: '🔄', title: 'Negace vět a výroků s kvantifikátory', src: 'podklady', lec: [2], where: 'Doplněk ke cvičení z logiky 2',
  summary: 'Jak správně znegovat větu v češtině i matematický výrok s kvantifikátory ∀ a ∃: prohodit ∧↔∨, ∀↔∃ a znegovat to, co zbývá.',
  vocab: [
    { w: 'kvantifikátor ∀ (obecný)', x: '„pro všechna“, „každý“, „vždy“' },
    { w: 'kvantifikátor ∃ (existenční)', x: '„existuje“, „aspoň jeden“, „nějaký“' },
    { w: 'negace věty', x: 'věta, která je pravdivá právě tehdy, když původní věta pravdivá není' }
  ],
  key: [
    '<b>$\\neg (A \\land B) \\equiv \\neg A \\lor \\neg B$</b>,  <b>$\\neg (A \\lor B) \\equiv \\neg A \\land \\neg B$</b>,  <b>$\\neg (A \\Rightarrow B) \\equiv A \\land \\neg B$</b>.',
    '<b>$\\neg (\\forall x)\\varphi \\equiv (\\exists x)\\neg \\varphi$</b>,  <b>$\\neg (\\exists x)\\varphi \\equiv (\\forall x)\\neg \\varphi$</b> – kvantifikátor se obrátí, negace padne dovnitř.',
    'Při negaci výroku s více kvantifikátory se <b>střídavě obrací všechny</b> a znegovat se musí až samotné tvrzení na konci.',
    'Negace relací: > → ≤, < → ≥, = → ≠, ≥ → <, ≤ → >.',
    'Negace „každý je …“ není „nikdo není …“, ale „<b>aspoň jeden není</b> …“.'
  ],
  sections: [
    { title: 'Pravidla negace', blocks: [
      { t: 'p', x: 'Negace výroku je výrok, který platí právě tehdy, když původní neplatí. Nestačí tedy říct „něco jiného“ – oba výroky dohromady musí pokrýt všechny možnosti a nesmí platit současně. Opakem věty „všichni přišli“ proto není „nikdo nepřišel“, protože mohla přijít jen část lidí; správná negace zní „aspoň jeden nepřišel“.' },
      { t: 'p', x: 'Pravidla v tabulce vyjadřují jedinou myšlenku. „Pro všechna“ je vlastně dlouhá konjunkce a „existuje“ dlouhá disjunkce, takže De Morganovy zákony platí i pro kvantifikátory: negace projde dovnitř a cestou $\\forall$ vymění za $\\exists$ a naopak. Pozor jen na implikaci, jejíž negace není další implikace, ale konjunkce – slib je porušen jedině tehdy, když předpoklad nastal a závěr ne.' },
      { t: 'grid', head: ['Původní výrok', 'Negace'], rows: [
        ['$A \\land B$', '$\\neg A \\lor \\neg B$'],
        ['$A \\lor B$', '$\\neg A \\land \\neg B$'],
        ['$A \\Rightarrow B$', '$A \\land \\neg B$'],
        ['$A \\Leftrightarrow B$', '$(A \\land \\neg B) \\lor (\\neg A \\land B)$'],
        ['$(\\forall x)\\,\\varphi (x)$', '$(\\exists x)\\,\\neg \\varphi (x)$'],
        ['$(\\exists x)\\,\\varphi (x)$', '$(\\forall x)\\,\\neg \\varphi (x)$'],
        ['$x \\gt y$,  $x \\lt y$,  $x = y$', '$x \\le y$,  $x \\ge y$,  $x \\ne y$']
      ] },
      { t: 'svg', title: 'Přehled pravidel negace', x: MLG.negace(), cap: 'Zleva doprava ekvivalence: $\\neg (A \\land B) \\equiv \\neg A \\lor \\neg B$, $\\neg (A \\lor B) \\equiv \\neg A \\land \\neg B$, $\\neg (A \\Rightarrow B) \\equiv A \\land \\neg B$, $\\neg (\\forall x)\\varphi \\equiv (\\exists x)\\neg \\varphi$, $\\neg (\\exists x)\\varphi \\equiv (\\forall x)\\neg \\varphi$.' },
      { t: 'flow', title: 'Postup negace kvantifikovaného výroku', steps: [
        { h: 'Obrať všechny kvantifikátory', x: 'každé ∀ → $\\exists$ a každé ∃ → ∀ (počet i pořadí zůstane)' },
        { h: 'Znegovat samotné tvrzení na konci', x: 'implikace → konjunkce předpokladu a negovaného závěru; ∧ ↔ ∨; relace obrať' },
        { h: 'Ověř smysl', x: 'původní výrok a jeho negace nesmí být oba pravdivé ani oba nepravdivé' }
      ] },
      { t: 'warn', x: 'Negace implikace $(A \\Rightarrow B)$ je <b>$A \\land \\neg B$</b>, ne $\\neg A \\Rightarrow \\neg B$. Proto se v negaci výroku „(∀x)(předpoklad ⇒ závěr)“ objeví „(∃x)(předpoklad ∧ ¬závěr)“, tedy <b>existuje prvek, který předpoklad splňuje, ale závěr ne</b>.' }
    ] },
    { title: 'Negace vět (výrokové spojky)', blocks: [
      { t: 'p', x: 'Negace musí být pravdivá právě v těch případech, kdy původní věta neplatí. U výroku „prší a fouká“ stačí k jeho vyvrácení, aby alespoň jeden z obou dějů nenastal. Věta „neprší a nefouká“ je proto příliš silná. Přehlíží třeba situaci, kdy prší, ale vítr se ani nehne.' },
      { t: 'p', x: 'Klíč uvádí vždy jednu z možných formulací; negace téže věty lze vyjádřit více způsoby.' },
      { t: 'grid', head: ['Původní věta', 'Formálně', 'Negace'], rows: [
        ['(a) Nebude-li pršet, nezmoknem.', '$\\neg P \\Rightarrow \\neg Z$', 'Nebude pršet a zmoknem.   $(\\neg P \\land Z)$'],
        ['(b) Můj počítač je starý nebo zavirovaný.', '$S \\lor V$', 'Můj počítač je nový a nezavirovaný.   $(\\neg S \\land \\neg V)$'],
        ['(c) Když sním polévku nebo hlavní jídlo, budu si moct dát dortík.', '$(P \\lor H) \\Rightarrow D$', 'Sním polévku nebo hlavní jídlo a nebudu si moct dát dortík.   $((P \\lor H) \\land \\neg D)$'],
        ['(d) Liška je chytrá a opatrná.', '$C \\land O$', 'Liška je hloupá nebo neopatrná.   $(\\neg C \\lor \\neg O)$']
      ] },
      { t: 'tip', x: 'Negace věty „Kdyby $A$, tak $B$“ je „<b>$A$ a přitom ne $B$</b>“. Negace věty s „nebo“ je věta s „a“ a naopak – a tvrzení uvnitř se samo znegují (starý → nový).' }
    ] },
    { title: 'Negace matematických výroků s kvantifikátory', blocks: [
      { t: 'p', x: 'U matematických výroků se negace vytváří mechanicky: projdi zápis zleva doprava, každý kvantifikátor vyměň za opačný a teprve na konci neguj samotné tvrzení. Obor proměnné se přitom nemění – z „pro každé $x$ z $\\mathbb{R}$“ se stane „existuje $x$ z $\\mathbb{R}$“, ne „mimo $\\mathbb{R}$“. Negace je užitečná hlavně při vyvracení: obecné tvrzení vyvrátíš jediným protipříkladem, a právě existenci protipříkladu jeho negace tvrdí.' },
      { t: 'grid', head: ['', 'Výrok', 'Negace'], rows: [
        ['(a)', '$(\\forall x \\in R)(x^{2} \\gt 0)$', '$(\\exists x \\in R)(x^{2} \\le 0)$'],
        ['(b)', '$(\\forall x, y \\in R)((x \\gt y) \\Rightarrow (x^{2} \\gt y^{2}))$', '$(\\exists x, y \\in R)((x \\gt y) \\land (x^{2} \\le y^{2}))$'],
        ['(c)', '($\\forall p$ prvočíslo)$(\\exists k \\in N)(p = 2k + 1)$', '($\\exists p$ prvočíslo)$(\\forall k \\in N)(p \\ne 2k + 1)$'],
        ['(d)', '$(\\exists n \\in N)(\\forall m \\in N)(n \\cdot m = n)$', '$(\\forall n \\in N)(\\exists m \\in N)(n \\cdot m \\ne n)$'],
        ['(e)', '$(\\forall k \\in N)(\\exists m, n \\in N)((m \\ne n) \\land (m \\cdot n = k))$', '$(\\exists k \\in N)(\\forall m, n \\in N)((m = n) \\lor (m \\cdot n \\ne k))$'],
        ['(f)', '$(\\forall n \\in N)(((\\exists k \\in N)(n = 2k + 1)) \\Rightarrow (\\exists a, b \\in N)(a^{2} + b^{2} = n))$', '$(\\exists n \\in N)(((\\exists k \\in N)(n = 2k + 1)) \\land (\\forall a, b \\in N)(a^{2} + b^{2} \\ne n))$'],
        ['(g)', '$(\\forall \\varepsilon \\gt 0)(\\exists \\delta \\gt 0)(\\forall x \\in R)((|x - a| \\lt \\delta) \\Rightarrow (|f(x) - f(a)| \\lt \\varepsilon))$', '$(\\exists \\varepsilon \\gt 0)(\\forall \\delta \\gt 0)(\\exists x \\in R)((|x - a| \\lt \\delta) \\land (|f(x) - f(a)| \\ge \\varepsilon))$']
      ] },
      { t: 'ex', x: '<b>Rozbor (a):</b> výrok „každé reálné číslo má kladnou druhou mocninu“ je nepravdivý; negace „existuje reálné $x$ s $x^{2} \\le 0$“ je pravdivá $(x = 0)$. Opačně u ($c$): výrok „každé prvočíslo je liché“ je nepravdivý (protipříklad $p = 2$), negace „existuje prvočíslo, které není liché“ je pravdivá.' },
      { t: 'ex', x: '<b>Rozbor ($g$)</b> je definice spojitosti funkce $f$ v bodě a: „ke každému $\\varepsilon$ existuje $\\delta$ tak, že…“. Negace (funkce <b>není</b> spojitá v a): „existuje $\\varepsilon$, ke kterému pro <b>každé</b> $\\delta$ najdeme $x$, které je od a blíž než $\\delta$, ale hodnota $f(x)$ se od $f(a)$ liší aspoň o $\\varepsilon$“.' }
    ] },
    { title: 'Negace vět o světě', blocks: [
      { t: 'p', x: 'Běžná řeč kvantifikátory a spojky skrývá, proto větu nejdřív přelož do logiky, zneguj ji podle pravidel a pak přelož zpět. Přímé negování citem vede k typickým chybám, třeba že opakem slova „každý“ je „žádný“. Výsledek zkontroluj otázkou: může nastat situace, ve které platí obě věty, nebo ve které neplatí ani jedna? Pokud ano, není to negace.' },
      { t: 'grid', head: ['Původní věta', 'Negace'], rows: [
        ['(a) Každý programátor uvažuje logicky.', 'Existuje programátor, který neuvažuje logicky.'],
        ['(b) Aspoň jeden student PEF nemá rád matematiku.', 'Všichni studenti PEF mají rádi matematiku.'],
        ['(c) Program je chybný nebo nefunguje počítač.', 'Program není chybný a počítač funguje.'],
        ['(d) Je-li logika užitečná, tak je snadná a pochopitelná.', 'Logika je užitečná, a přitom není snadná nebo není pochopitelná.'],
        ['(e) Pokud ji miluješ, není co řešit.', 'Miluješ ji a je co řešit.'],
        ['(f) Pokud má pacient vysoký tlak a potíže s dýcháním, popřípadě pokud má vysokou teplotu, pak je nemocen.', 'I když má pacient vysoký tlak a potíže s dýcháním nebo má vysokou teplotu, přesto není nemocen.'],
        ['(g) Nemám žádnou sestru.', 'Mám aspoň jednu sestru.'],
        ['(h) $V$ peněžence mám jen bankovky menší než tisíc korun.', 'V peněžence mám nejméně jednu bankovku, která má hodnotu aspoň tisíc korun.'],
        ['(i) Nejpozději do tří dnů zlevníme všechny naše výrobky alespoň o 20 %.', 'Nějaký náš výrobek zlevníme o méně než 20 % nebo později než za tři dny.']
      ] },
      { t: 'tip', x: 'Kvantifikátory v běžné řeči rozpoznáš podle slov: <b>každý, všichni, žádný, vždy, jen</b> (∀) a <b>existuje, aspoň jeden, nějaký, někdy</b> (∃). „Žádný“ znamená „pro všechny ne“, proto je jeho negace „aspoň jeden ano“ ($g$). „Nejpozději“ a „alespoň“ jsou relace (≤, ≥), které se při negaci obrátí („později“, „méně než“).' }
    ] }
  ],
  mistakes: [
    'Negovat „každý je …“ jako „nikdo není …“ – správně „aspoň jeden není …“.',
    'Znegovat jen kvantifikátor, ale zapomenout znegovat tvrzení na konci (nebo naopak).',
    'Negovat implikaci jako implikaci: $\\neg (A \\Rightarrow B)$ není $\\neg A \\Rightarrow \\neg B$.',
    'Zapomenout obrátit relaci (> → ≤, = → ≠).',
    'Při negaci „a“ zůstat u „a“ (a „nebo“ u „nebo“) – De Morgan je zamění.',
    'U vět s „nejpozději“, „alespoň“, „jen“ zapomenout, co přesně se popírá.'
  ],
  qa: [
    { q: 'Čemu je ekvivalentní $\\neg (\\forall x)\\varphi (x)$?', a: '$(\\exists x)\\neg \\varphi (x)$ – existuje $x$, pro které $\\varphi$ neplatí.' },
    { q: 'Čemu je ekvivalentní $\\neg (A \\Rightarrow B)$?', a: '$A \\land \\neg B$.' },
    { q: 'Jaká je negace „Každý programátor uvažuje logicky“?', a: 'Existuje programátor, který neuvažuje logicky.' },
    { q: 'Jak vypadá negace „$(\\forall x)(\\exists y)(x \\lt y)$“?', a: '$(\\exists x)(\\forall y)(x \\ge y)$ – kvantifikátory se obrátí, relace se znegují.' },
    { q: 'Jaká je negace „Nemám žádnou sestru“?', a: 'Mám aspoň jednu sestru.' }
  ]
});
