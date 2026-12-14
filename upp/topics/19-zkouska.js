registerTopic({
  id: 'zkouska', order: 19, icon: '🎓', title: 'Učení na zkoušku', src: 'podklady',
  summary: 'Zkouškové otázky s vysvětlením a kartičkami k procvičení.',
  key: [
    '<b>d<sub>min</sub> = 1</b> → nezabezpečující kód',
    '<b>d<sub>min</sub> ≥ 2</b> → zabezpečující kód',
    '<b>d<sub>min</sub> ≥ 3</b> → samoopravný kód'
  ],
  sections: [
    { title: '3. Minimální kódová vzdálenost', blocks: [
      { t: 'p', x: 'Kód, který má minimální kódovou vzdálenost d<sub>min</sub> = 1, se nazývá kód ____.' },
      { t: 'tip', x: 'Do odpovědi napiš jen <b>nezabezpečující</b>.' },
      { t: 'def', term: 'Minimální kódová vzdálenost', x: 'Porovnej všechny dvojice různých platných slov. Nejmenší počet bitů, ve kterých se liší, je d<sub>min</sub>.' },
      { t: 'ex', x: 'Jsou-li platná slova 000 a 001, stačí změnit poslední bit a vznikne jiné platné slovo. Příjemce proto nemusí chybu poznat.' },
      { t: 'p', x: 'Kód zaručeně odhalí až d<sub>min</sub> − 1 chyb. Při vzdálenosti 2 tedy odhalí jednu chybu. Při vzdálenosti 3 už jednu chybu dokáže i opravit. <a href="#/binarni-kody">Podrobněji v tématu Binární kódy (P2)</a>.' }
    ] }
  ],
  qa: [
    { q: '3. Kód, který má minimální kódovou vzdálenost d<sub>min</sub> = 1, se nazývá kód ____. Doplň jedno slovo malými písmeny s diakritikou.', a: 'nezabezpečující' }
  ]
});
