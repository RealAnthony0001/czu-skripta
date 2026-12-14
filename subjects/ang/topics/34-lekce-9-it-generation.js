registerTopic({
  id: 'lekce-9-it-generation', group: 'slov', order: 34, icon: '📞', title: 'Lekce 9 – IT generation: telefonování, žádosti, Interaction', src: 'podklady', where: 'Lekce 9 (s. 92–97) + Audio scripts (s. 154–156)',
  summary: 'Telephoning (Word Focus), Making requests (Communication strategies) a Remote manager (Interaction): frázová slovesa pro telefon, přímé a nepřímé žádosti a řízení lidí na dálku.',
  vocab: [
    { w: 'pick up / hang up', x: 'zvednout telefon / típnout hovor' },
    { w: 'phone / ring up', x: 'zavolat' },
    { w: 'phone back / call back / get back to', x: 'zavolat zpět / odpovědět později' },
    { w: 'hold on', x: 'počkat chvíli (u telefonu)' },
    { w: 'put through to', x: 'přepojit k někomu' },
    { w: 'put on hold', x: 'nechat volajícího čekat na lince' },
    { w: 'voicemail', x: 'hlasová schránka' },
    { w: 'remote manager', x: 'vedoucí, který řídí tým na dálku' }
  ],
  key: [
    '<b>Telefon:</b> <i>pick up, phone up, ring up, hold on, get back to, put through, put on hold, hang up</i>.',
    '<b>Představení:</b> <i>Hello, it’s Amrit here from Delhi. · This is Chloe Jones from… · I’m phoning about…</i>',
    '<b>Žádosti:</b> krátké u blízkých a cizích (<i>A caffè latte, please.</i>); delší u „střední vzdálenosti“ (<i>Would it be OK to…?</i>).',
    '<b>Souhlas:</b> <i>No problem. · Certainly. · Sure. Go ahead.</i> <b>Odmítnutí:</b> <i>Sorry, but… · I’m afraid… · The thing is…</i>',
    '<b>Nepřímá žádost</b> je spíš náznak: <i>It’s hot in here, isn’t it?</i>',
    '<b>Vzdálené řízení:</b> důvěra, jasné cíle, pravidelná zpětná vazba, schůzky osobně.'
  ],
  sections: [
    { title: 'Word Focus: Telephoning phrasal verbs (s. 92–93)', blocks: [
      { t: 'p', x: 'Při telefonování často potřebuješ pojmenovat přesný okamžik hovoru. Spojení <i>pick up the phone</i> znamená zvednout telefon, zatímco <i>phone someone back</i> znamená zavolat někomu zpátky. Uč se celé spojení i s místem pro osobu, které voláš.' },
      { t: 'p', x: 'Čtyři mluvčí radí, jak volat anglicky. Z jejich tipů vznikla slovesa:' },
      { t: 'grid', head: ['Frázové sloveso', 'Příklad z nahrávky'], rows: [
        ['<b>pick up</b>', 'If you know what you’re going to say before you pick up the phone, it makes it easier.'],
        ['<b>phone someone up</b>', 'Take a deep breath before you phone someone up.'],
        ['<b>hold on</b>', 'Hold on a minute, please. I’ll just check that for you.'],
        ['<b>get back to</b>', 'I’ll look into it and I’ll get back to you.'],
        ['<b>ring up</b>', 'If someone rings up, I ask a colleague to make an excuse.'],
        ['<b>phone back</b>', 'Most people don’t phone back.'],
        ['<b>hang up</b>', 'In the end I hung up because I didn’t understand a word.'],
        ['<b>put (someone) through</b>', 'I ask the receptionist to put the caller through to a meeting room.'],
        ['<b>put on hold</b>', 'I put the caller on hold and check with my colleague.']
      ] },
      { t: 'svg', title: 'Jedno telefonování, tři fáze', x: ANG.l9Phone(), cap: 'Frázová slovesa podle fáze hovoru.' },
      { t: 'ex', x: '<b>Správná slovesa ve větách</b> (řešení doplněno): <i>Could you phone back later? · Someone should pick it up. · we’ll get back to you · our client was very rude and hung up · I can put you through to her assistant · When I ring up … they always put me on hold · I’m on the phone. · Hold on a minute, please.</i>' }
    ] },
    { title: 'Communication strategies: Making requests (s. 94–95)', blocks: [
      { t: 'p', x: 'Tři situace ukazují problémy: Alex (Španěl) se ptá na cestu příliš přímo (<i>Yes, tell me how to get to the IT department.</i>), Horst (Němec) mluví v občerstvení příliš formálně (<i>Would you be so kind as to give me a chicken sandwich…?</i>), Pieter odmítne učitelku bez důvodu (<i>No, I can’t tonight. Sorry.</i>).' },
      { t: 'grid', head: ['Komu', 'Typ žádosti', 'Příklad'], rows: [
        ['blízcí lidé a cizí lidé', 'krátká, jednoduchá', '<i>A caffè latte, please. · Press one for technical assistance. · Let’s leave around four, OK? · Oh no, my computer’s crashed. Can I use yours?</i>'],
        ['„střední vzdálenost“ (kolegové, obchodní kontakty)', 'delší', '<i>Do you mind if I help myself to coffee? · Would it be OK to use the Canon projector…? · Do you mind leaving at four? · Do you think you could send me those pdf files?</i>']
      ] },
      { t: 'svg', title: 'Délka žádosti podle vztahu', x: ANG.l9Requests(), cap: 'Čím větší žádost, tím delší a zdvořilejší formulace.' },
      { t: 'versus', title: 'Odpovědi na žádost', cols: [
        { h: 'Ano', items: ['OK. · Fine. · That’s fine. · That’ll be fine.', 'No problem. · Certainly. · Coming up. · Sure. Go ahead. · Of course, that’ll be fine.'] },
        { h: 'Ne', items: ['<i>Sorry, but…</i> (s důvodem)', '<i>I’m afraid + věta</i>', '<i>Actually, … · The thing is…</i>'] }
      ], x: 'Při odmítnutí se v angličtině vždy hodí důvod: „I’m afraid not. The thing is, it’s being repaired at the moment.“ Bez důvodu věta zní nezdvořile. Po <i>I’m sorry, but</i> následuje důvod; po <i>Sorry</i> může následovat nová věta: <i>Sorry. We’re closed on Saturdays.</i>' },
      { t: 'p', x: '<b>Nepřímé žádosti.</b> Někdy je nevyslovíme, jen naznačíme, a druhý nabídne pomoc. <i>A: The News is starting now on channel 6. B: Would you like to watch it?</i> Nepřímou žádost lze snadno odmítnout (<i>A: Are you watching the football match? B: Yes, I am.</i>). Příklady: <i>That book looks interesting.</i> (= půjčit si ji), <i>It’s hot in here, isn’t it?</i> (= zapni klimatizaci), <i>Are you busy?</i> (= chci se zeptat).' },
      { t: 'ul', items: [
        '<b>Voicemail:</b> <i>We’re not available right now. Could you please leave a message after the tone / beep?</i>',
        '<b>Identifikace:</b> <i>Hello, it’s Amrit here from Delhi. · This is Chloe Jones from Hydra Energies. · I’m phoning / calling about…</i>',
        '<b>Kdo je tam:</b> <i>Is that the IT department? · I’d like to speak to Steve, please.</i>',
        '<b>Vzkazy:</b> <i>Could you call me back as soon as you can? · I’ll tell him you called.</i>',
        '<b>Ukončení:</b> <i>Was there anything else? · If there’s anything else, just call me on my mobile, OK? · Thanks for calling. · It’s good doing business with you.</i>'
      ] }
    ] },
    { title: 'Interaction: Remote manager (s. 96–97)', blocks: [
      { t: 'p', x: 'Kdo vede lidi na dálku, nevidí, jak na jeho slova reagují, a tak víc záleží na zdvořilosti a přesnosti. Žádost se přizpůsobuje tomu, jak velkou laskavost chceme: drobnost vyřídí krátká věta, větší prosba potřebuje úvod a vysvětlení. Trpný rod pomáhá mluvit o úkolech bez ukazování na konkrétního člověka.' },
      { t: 'def', term: 'Reminder (Grammar reference s. 170)', x: 'Trpný rod a žádosti:', items: ['<b>trpný rod</b> používáme, když nás zajímá děj, ne kdo ho dělá (<i>The photos can be uploaded.</i>)', 'nebo když původce neznáme (<i>All the containers will be shipped back.</i>)', 'malé žádosti jsou krátké (<i>A cup of coffee, please. Is it OK if I call you this evening?</i>)', 'větší bývají delší a vysvětlují se (<i>I know you’re busy, but this is urgent. Do you think you could phone them?</i>)'] },
      { t: 'grid', head: ['Absolvent', 'Práce na dálku'], rows: [
        ['<b>Tanya Wang</b> (MA Art)', 'umělkyně koordinující projekt v Hongkongu: 50 kontejnerů pomalovaných 50 umělci a odeslaných po světě; komunikuje e-mailem, Skype, videokonferencemi'],
        ['<b>Lauren West</b> (BA Multimedia Studies)', 'upravuje fotky pro Google Street View (rozmazává tváře a poznávací značky); žije v malém městě v Kanadě, šéf v Torontu; komunikuje přes intranet'],
        ['<b>Lidia Popescu</b> (BSc IT)', 'vývojářka softwaru pro telefonní firmu v Oslu; manažer momentálně v Indii; e-mail, instant messenger, telefon, videokonference']
      ] },
      { t: 'versus', title: 'Zpráva o řízení vzdálených týmů', cols: [
        { h: 'Management style', items: ['vysoká důvěra mezi manažerem a zaměstnancem', 'jasné cíle a zpětná vazba', 'rovnováha mezi kontrolou a autonomií (hrozí „Superman syndrome“)'] },
        { h: 'Using technology / Building teams', items: ['uživatelsky přívětivé nástroje a zaškolení', 'příliš technologií izoluje; týmy se musí scházet', 'osobní schůzky jsou společenské a produktivní'] }
      ], x: 'Vzdálené řízení stojí na důvěře. Manažer musí stanovit cíle, dávat zpětnou vazbu a dovolit autonomii; technologie mají být snadné a týmy se mají občas setkat, aby pracovníci nebyli izolovaní. Interview: Lauren chválí autonomii a pravidelnou zpětnou vazbu a měsíční osobní schůzky; Lidia se cítí izolovaná a trápí ji časové rozdíly.' },
      { t: 'ex', x: '<b>Telefonát Lidia × Erik:</b> Lidia volá, aby ověřila, že Erik dostal novou příručku. Erik je mezi schůzkami, spěchá, linka je špatná; nechá si poslat pdf s návrhy projektů ještě dnes (Lidia chce poslat v pátek) a požádá ji o telefonáty projektovým manažerům. Lidia navrhne osobní schůzku týmu, ale Erik ji nechápe (<i>It’s already been set up</i> – myslí videokonferenci) a hovor ukončí. Problémy: špatná linka, spěch, nepozornost a nepřímá žádost Lidie, kterou Erik přeslechl.' },
      { t: 'tip', x: 'Úloha: připrav lepší telefonát Lidia × Erik (pozornost, jasný požadavek) a zahraj ho zády k sobě. Nebo hraj telefonáty s vzkazy: zapiš důležité informace a čísla.' }
    ] }
  ],
  mistakes: [
    'Zaměnit <i>phone back</i> (zavolat zpět) a <i>get back to</i> (ozvat se později, i písemně).',
    'Používat u kolegy příliš formální <i>Would you be so kind as to…</i> – působí nepřirozeně.',
    'Žádat příliš přímo, např. <i>Tell me how to get…</i> – použij <i>Could you tell me how to get…?</i>',
    'Odmítnout bez důvodu (<i>No, I can’t.</i>) – přidej <i>I’m afraid…, The thing is…</i>.',
    'Zaměnit <i>hold on</i> (počkejte chvilku) a <i>hang up</i> (típnout hovor).'
  ],
  qa: [
    { q: 'Jak se řekne „přepojit někoho“ a „nechat čekat na lince“?', a: '<i>Put (someone) through to…</i> a <i>put (someone) on hold</i>.' },
    { q: 'Jak se představíš v telefonu?', a: '<i>Hello, it’s … here from … · This is … from … · I’m phoning about…</i>' },
    { q: 'Jak se liší žádost mezi blízkými lidmi a mezi kolegy?', a: 'U blízkých a cizích: krátká (<i>A coffee, please.</i>). U „střední vzdálenosti“: delší (<i>Would it be OK to…? Do you think you could…?</i>).' },
    { q: 'Jak zdvořile odmítnout žádost?', a: '<i>Sorry, but… · I’m afraid… · Actually… · The thing is…</i> a uvést důvod.' },
    { q: 'Co je nepřímá žádost?', a: 'Náznak místo přímé žádosti: <i>It’s hot in here, isn’t it?</i>' },
    { q: 'Na čem stojí řízení na dálku?', a: 'Na důvěře, jasných cílech, pravidelné zpětné vazbě, přívětivé technologii a pravidelných osobních schůzkách.' }
  ]
});
