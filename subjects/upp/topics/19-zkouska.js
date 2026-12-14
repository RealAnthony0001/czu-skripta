(() => {
  const questions = [
    {
      number: 3,
      title: 'Minimální kódová vzdálenost',
      q: 'Kód, který má minimální kódovou vzdálenost $d_{\\text{min}} = 1$, se nazývá kód ____. Doplň jedno slovo malými písmeny s diakritikou.',
      a: 'nezabezpečující',
      explanation: [
        { t: 'p', x: 'Při přenosu se může jeden bit změnit. Příjemce pozná chybu, pokud dostane slovo, které do kódu nepatří. Proto nás zajímá, kolik bitů stačí změnit, aby z jednoho platného slova vzniklo jiné platné slovo.' },
        { t: 'def', term: 'Minimální kódová vzdálenost', x: '$d_{\\text{min}}$ je nejmenší počet pozic, ve kterých se liší dvě různá platná kódová slova stejné délky.' },
        { t: 'p', x: 'Při vzdálenosti 1 existuje alespoň jedna dvojice slov, která se liší v jediném bitu. Změnu tohoto bitu příjemce nepozná. Kód proto nezaručuje odhalení ani jedné chyby.' },
        { t: 'ex', x: 'Pokud jsou platná slova <code>000</code> a <code>001</code>, změnou posledního bitu v <code>000</code> dostane příjemce platné <code>001</code>.' },
        { t: 'grid', head: ['Minimální vzdálenost', 'Označení kódu', 'Co kód zaručuje'], rows: [
          ['$d_{\\text{min}} = 1$', 'nezabezpečující', 'Jedna chyba může zůstat neodhalená.'],
          ['$d_{\\text{min}} = 2$', 'zabezpečující', 'Odhalí jednu chybu.'],
          ['$d_{\\text{min}} \\ge 3$', 'samoopravný', 'Opraví alespoň jednu chybu.']
        ] },
        { t: 'p', x: 'Obecně kód zaručeně odhalí až $d_{\\text{min}} - 1$ chyb. <a href="#/binarni-kody">Podrobněji v tématu Binární kódy (P2)</a>.' }
      ]
    }
  ];

  registerTopic({
    id: 'zkouska', order: 19, icon: '🎓', title: 'Učení na zkoušku', src: 'podklady',
    summary: 'U každé otázky najdeš přesnou odpověď, vysvětlení a příklad.',
    sections: questions.map(({ number, title, q, a, explanation }) => ({
      title: `Otázka č. ${number} – ${title}`,
      blocks: [
        { t: 'p', x: q },
        { t: 'p', x: `Odpověď do testu: <b>${a}</b>` },
        ...explanation
      ]
    })),
    qa: questions.map(({ number, q, a }) => ({ q: `${number}. ${q}`, a }))
  });
})();
