registerTopic({
  id: 'lekce-10-right-and-wrong', group: 'slov', order: 35, icon: '⚖️', title: 'Lekce 10 – Right and wrong: kolokace, omluvy, Interaction', src: 'podklady', where: 'Lekce 10 (s. 104–109) + Audio scripts (s. 156–157)',
  summary: 'Collocations with blame, fault, make, do (Word Focus), Saying sorry (Communication strategies) a Doing the right thing (Interaction): kdo je vinen, co se „dělá“ a co „vyrábí“, jak se omluvit a jak popsat morální dilemata.',
  vocab: [
    { w: 'blame (n)', x: 'odpovědnost za chybu nebo něco špatného' },
    { w: 'blame (v)', x: 'říkat nebo si myslet, že za něco špatného je někdo odpovědný' },
    { w: 'fault', x: 'vina; <i>it’s your fault</i> = je to tvoje chyba, měl bys být obviněn' },
    { w: 'point the finger at', x: 'ukázat prstem na někoho (obviňovat)' },
    { w: 'apology / apologize', x: 'omluva / omluvit se' },
    { w: 'dilemma', x: 'dilema – těžké rozhodování' },
    { w: 'honest / wise / consistent', x: 'čestný / moudrý / důsledný (vždy stejný)' },
    { w: 'open-minded / rational / sensitive', x: 'otevřený novým názorům / racionální / citlivý (chápe cizí pocity)' }
  ],
  key: [
    '<b>blame</b> (sloveso i podst. jméno) × <b>fault</b> (podst. jméno): <i>It’s your fault. · Don’t blame me. · I take the blame.</i>',
    '<b>make</b> = mistake, noise, complaint, excuse, mess, suggestion, decision, money; <b>do</b> = something wrong, a good job, work, the shopping, housework, your duty, the best you can.',
    '<b>Omluva:</b> lítost → prosba o odpuštění → vysvětlení → převzetí odpovědnosti → nabídka nápravy.',
    '<b>Odpověď na omluvu:</b> <i>Not to worry. · Don’t worry about it. · No problem. · Thanks for letting me know.</i>',
    '<b>Dilemata:</b> třetí kondicionál (<i>What would you have done?</i>) a <i>should have</i> pro kritiku minulého jednání.',
    '<b>Vlastnosti:</b> honest, thoughtful and kind, brave, consistent, open-minded, rational, wise, sensitive.'
  ],
  sections: [
    { title: 'Word Focus: Collocations with blame, fault, make, do (s. 104–105)', blocks: [
      { t: 'p', x: 'Text <i>The Blame Game</i> říká, že nikdo nechce být tím, kdo je vinen; lidé se vymlouvají nebo ukazují na druhé: <i>It’s not my fault, it’s yours!</i> Obviňování neřeší vztahy: <i>Choosing integrity is better than playing The Blame Game.</i>' },
      { t: 'versus', title: 'Typické kolokace', cols: [
        { h: 'blame / fault', items: ['<i>It’s your fault.</i>', '<i>get the blame · put the blame on · be at fault · be to blame · take the blame · blame someone else</i>'] },
        { h: 'make / do', items: ['<b>make</b> a mistake, a noise, a complaint, an excuse, a mess, a suggestion, a decision, a lot of money', '<b>do</b> something wrong, a good job, some work, the best you can, the shopping, business with someone, some housework, your duty'] }
      ], x: 'Se slovesem <i>make</i> většinou vytváříme nový výsledek (rozhodnutí, nepořádek, hluk), zatímco <i>do</i> se pojí s činností nebo povinností (nákup, práce, úklid). Pravidlo není absolutní, je třeba se kolokace naučit; typická jsou <i>make a mistake</i>, ale <i>do something wrong</i>.' },
      { t: 'svg', title: 'Make × do', x: ANG.l10MakeDo(), cap: 'Kolokace z úlohy v učebnici.' },
      { t: 'grid', head: ['Sloveso', 'Nemožná kombinace', 'Správně'], rows: [
        ['make', '<s>make something wrong</s>', '<i>do something wrong</i>'], ['be', '<s>be fault</s>', '<i>be at fault · be to blame</i>'],
        ['take', '<s>take my fault</s>', '<i>take responsibility · take the blame</i>'], ['do', '<s>do a serious mistake</s>', '<i>make a serious mistake</i>'],
        ['get', '<s>get your own fault</s>', '<i>get the blame · get annoyed</i>'], ['blame', '<s>blame responsible</s>', '<i>blame someone else · blame the government · be responsible</i>']
      ] },
      { t: 'tip', x: 'Řešení tabulky je doplněno z úlohy. V úloze <i>The Blame Game</i> hrajete pro tři studenty: musíš najít co nejvíc výmluv (<i>It wasn’t my fault because… · I blame it on… · You should / shouldn’t have… · I shouldn’t get the blame because… · You’re to blame because…</i>).' }
    ] },
    { title: 'Communication strategies: Saying sorry (s. 106–107)', blocks: [
      { t: 'p', x: 'Firmy často řeší problém veřejnou omluvou. <b>British Airways</b> se omluvila za chaos při otevření terminálu 5 na Heathrow v roce 2008 a zorganizovala 400 dobrovolníků. <b>Mattel</b> se v roce 2007 veřejně omluvil čínským výrobcům i zákazníkům za stažení téměř 20 milionů hraček (<i>Mattel takes full responsibility for these recalls</i>); veřejná omluva v Číně byla důležitá kvůli „zachování tváře“.' },
      { t: 'grid', head: ['Strategie', 'Příklad z učebnice'], rows: [
        ['1 Expressing regret', '<i>I’m sorry. · I feel awful about pushing in.</i>'],
        ['2 Asking for forgiveness', '<i>Please accept our apologies. · Please forgive me, Alicia.</i>'],
        ['3 Giving an explanation', '<i>The traffic was terrible. · A few people are off sick.</i>'],
        ['4 Taking responsibility', '<i>It’s my mistake. · You’re right to be angry.</i>'],
        ['5 Not taking responsibility', '<i>It isn’t my fault.</i>'],
        ['6 Showing concern', '<i>I hope I didn’t upset you. · Are you all right?</i>'],
        ['7 Offering to put things right', '<i>I’ll pay for the damage. · I’ll make us something special for dinner.</i>']
      ] },
      { t: 'svg', title: 'Sedm strategií omluvy', x: ANG.l10Sorry(), cap: 'Silná omluva obvykle kombinuje několik strategií.' },
      { t: 'versus', title: 'Omluva a odpověď', cols: [
        { h: 'Omluva', items: ['<i>Sorry we’re late. The bus was slow. Have you been waiting long?</i>', '<i>Sorry I forgot your book. I’ll bring it next week.</i>', '<i>I’m so sorry about this morning. I forgot we said we’d meet at 10.</i>'] },
        { h: 'Odpověď na omluvu', items: ['<i>Not to worry.</i> · <i>Don’t worry about it.</i>', '<i>No problem.</i> · <i>That’s OK.</i>', '<i>Thanks for letting me know.</i>'] }
      ], x: 'Dobrá omluva je upřímná a konkrétní: řekne, co se stalo, vyjádří lítost a nabídne nápravu. Adresát odpoví tak, aby uklidnil situaci, např. „Don’t worry about it“. Čím závažnější chyba (smazaný záznam finále tenisu), tím víc strategií se kombinuje: lítost + převzetí odpovědnosti + nabídka nápravy.' },
      { t: 'ex', x: '<b>Čtyři situace:</b> 1) zpoždění zprávy (<i>I’m afraid I haven’t had time to finish it. I’ll get on to it first thing tomorrow.</i>), 2) srážka na ulici (<i>I’m sorry. I didn’t see you there. Are you all right?</i>), 3) smazaný zápas (<i>I feel really bad about it. … I’ll make us something special for dinner.</i> – <i>Oh, go on then.</i>), 4) předbíhání ve frontě (<i>Oh, so sorry. I didn’t mean to push in.</i> – <i>That’s OK.</i>).' }
    ] },
    { title: 'Interaction: Doing the right thing (s. 108–109)', blocks: [
      { t: 'p', x: 'Závěrečná část lekce 10 řeší etická dilemata a hodnocení minulých rozhodnutí – jak pojmenovat lidské vlastnosti a jak vyjádřit, co by bylo bývalo lepší udělat.' },
      { t: 'def', term: 'Reminder (Grammar reference s. 170)', x: 'Jiná minulost a kritika:', items: ['<b>třetí kondicionál</b> představuje jinou minulost: <i>If he’d told us, it would have been different. What would you have done?</i>', '<b>should / shouldn’t have</b> vyjadřuje kritiku a lítost: <i>He shouldn’t have listened to her. He should have asked me for advice instead.</i>'] },
      { t: 'grid', head: ['Vlastnost', 'Význam'], rows: [
        ['<b>honest</b>', 'vždy říká pravdu, nepodvádí a nekrade'], ['<b>consistent</b>', 'chová se vždy stejně a drží stejné postoje a měřítka'],
        ['<b>open-minded</b>', 'je ochoten zvážit a přijmout cizí názory'], ['<b>thoughtful and kind</b>', 'přemýšlí, čím by udělal radost druhým'],
        ['<b>sensitive</b>', 'chápe pocity a problémy druhých'], ['<b>rational</b>', 'přemýšlí klidně a rozumně'],
        ['<b>brave</b>', 'zvládá těžké situace s odvahou a důvěrou'], ['<b>wise</b>', 'dobře se rozhoduje a dobře radí']
      ] },
      { t: 'p', x: '<b>Rodina Rossiniových.</b> Tom vypráví, že jeho kamarád Raul našel v parku skvělý mobil a chce si ho nechat (vyměnil kartu). Tom uznává, že to není úplně krádež, ale je to nepoctivé. Susan by řekla, že mohl použít telefon, aby zavolal majiteli, nebo ho předat učiteli (<i>You could’ve told him…</i>).' },
      { t: 'grid', head: ['Dilema', 'Co se stalo'], rows: [
        ['Susan a Anton', 'Anton si plánuje dvoutýdenní dovolenou uprostřed velkého projektu; přítelkyně Angie radí, ať mu Susan <i>řekne</i> (<i>I think you should have said something to Anton.</i>). Susan se přepracuje a onemocní, Anton se omluví.'],
        ['Zástupkyně za Karen', 'Susan přijala Karenina kamaráda Paulu místo kvalifikovanějšího kandidáta; Angie tvrdí, že to byla dobrá volba (krátkodobá smlouva).'],
        ['Michelle a její přítel', 'John a Susan vidí přítele Michelle s jinou ženou; John váhá, zda to říct sestře. Večer se ukáže, že se rozešli.']
      ] },
      { t: 'ex', x: '<b>Vanessa (Daily Dilemmas):</b> na pozici, která vyžadovala titul, napsala do životopisu falešnou školu a telefonní číslo; HR zavolalo, kamarádka Saskia musela lhát. Nakonec Vanessa šéfovi řekla pravdu; ten ocenil její upřímnost a nechal ji ve firmě. <i>Lee McQueen</i>, vítěz show The Apprentice, lhal o délce studia, ale uspěl. Rowan Manahan: <i>If the interviewers had been good at their job, they wouldn’t have given you the position.</i>' },
      { t: 'tip', x: 'Úloha: roleplay Susan × Anton po návratu z dovolené (zeptej se na dovolenou, proč odjel v hektickém období, řekni, že nemáš dvě léta pořádnou dovolenou, a že projekt zaostává).' }
    ] }
  ],
  mistakes: [
    'Říct <i>make a mistake</i> × <i>do a mistake</i> – správně je <i>make a mistake</i>.',
    'Zaměnit <i>do the shopping</i> × <i>make the shopping</i> – nákup se „dělá“.',
    'Použít <i>be fault</i> – správně <i>be at fault</i> nebo <i>be to blame</i>.',
    'Omluvit se jen slovem „sorry“ bez vysvětlení nebo nabídky nápravy u vážné chyby.',
    'Zaměnit <i>take the blame</i> (převzít vinu) a <i>put the blame on</i> (svalit vinu na někoho).'
  ],
  qa: [
    { q: 'Jaký je rozdíl mezi <i>blame</i> a <i>fault</i>?', a: '<i>Blame</i> je odpovědnost / obviňování (i sloveso); <i>fault</i> je vina, chyba: <i>It’s your fault.</i>' },
    { q: 'Co patří ke <i>make</i> a co k <i>do</i>?', a: '<i>make</i>: a mistake, a noise, a complaint, an excuse, a mess, a suggestion, a decision, a lot of money; <i>do</i>: something wrong, a good job, some work, the shopping, housework, your duty.' },
    { q: 'Jak se zdvořile odpovídá na omluvu?', a: '<i>Not to worry. · Don’t worry about it. · No problem. · Thanks for letting me know.</i>' },
    { q: 'Které strategie omluvy znáš?', a: 'Lítost, prosba o odpuštění, vysvětlení, převzetí odpovědnosti, odmítnutí odpovědnosti, starost o druhého, nabídka nápravy.' },
    { q: 'Co znamená <i>honest</i> a co <i>consistent</i>?', a: '<i>Honest</i> = vždy říká pravdu; <i>consistent</i> = chová se vždy stejně a drží stejné postoje.' },
    { q: 'Proč se Mattel omlouval veřejně?', a: 'Aby si zachoval dobré vztahy s čínskými dodavateli – šlo o „saving face“, soukromá omluva by nestačila.' }
  ]
});
