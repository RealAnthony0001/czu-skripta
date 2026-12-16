registerTopic({
  id: 'lekce-8-green-chic', group: 'slov', order: 33, icon: '🌱', title: 'Lekce 8 – Green chic: ekologie, řešení problémů, Interaction', src: 'podklady', where: 'Lekce 8 (s. 80–87) + Audio scripts (s. 152–154)',
  summary: 'Products (Word Focus), Problem solving (Communication strategies) a Planning a green office (Interaction): slovní zásoba o udržitelnosti, tři kroky řešení problému a plánování zelené kanceláře.',
  vocab: [
    { w: 'carbon footprint', x: 'uhlíková stopa – množství CO<sub>2</sub>, které produkujeme svou činností' },
    { w: 'reusable / disposable', x: 'znovupoužitelný / jednorázový' },
    { w: 'organic', x: 'bio, vypěstovaný bez umělých chemikálií' },
    { w: 'eco-friendly', x: 'šetrný k životnímu prostředí' },
    { w: 'pollute', x: 'znečišťovat' },
    { w: 'appliance / packaging', x: 'spotřebič / obal' },
    { w: 'work out / come up with / deal with', x: 'vyřešit po přemýšlení / vymyslet / postarat se, aby problém zmizel' },
    { w: 'refurbish / renovate', x: 'opravit a vyzdobit, aby byl prostor zase v dobrém stavu' }
  ],
  key: [
    '<b>Slova:</b> reusable, disposable, organic, recycling, packaging, eco-friendly, pollute, appliance.',
    '<b>Kolokace:</b> energy-efficient appliance, fuel-efficient car, refillable cartridge, biodegradable packaging, recycled paper.',
    '<b>Tři kroky řešení problému:</b> 1) identifikovat, 2) brainstorming, 3) rozhodnout.',
    '<b>Problem solving:</b> <i>Can I have a word? · We’ve got a little problem… · What if we do a little experiment? · I like that idea.</i>',
    '<b>Zelená kancelář:</b> doprava, voda, emise CO<sub>2</sub>, materiály, kvalita vnitřního prostředí; náklady se vrátí úsporami.',
    '<b>Podmínkové věty:</b> <i>If we improve the ventilation, staff will feel better.</i>'
  ],
  sections: [
    { title: 'Word Focus: Products (s. 80–81)', blocks: [
      { t: 'p', x: 'Slovní zásoba osmé lekce se soustředí na výrobky, jejich obaly a dopad na životní prostředí. V tabulce níže jsou klíčová slovíčka z úvodní části lekce, která se vzápětí procvičují v kolokacích a kvízu o ekologickém životním stylu.' },
      { t: 'grid', head: ['Slovo', 'Význam'], rows: [
        ['<b>reusable</b>', 'lze použít znovu'], ['<b>organic</b>', 'týká se pěstování potravin bez umělých chemikálií'],
        ['<b>disposable</b>', 'určený k jednomu použití a vyhození'], ['<b>recycling</b>', 'zpracování použitých věcí a materiálů, aby se daly použít znovu'],
        ['<b>packaging</b>', 'obal nebo materiál, v němž se výrobek prodává'], ['<b>eco-friendly</b>', 'neškodí životnímu prostředí'],
        ['<b>pollute</b>', 'znečišťovat vzduch, vodu, zem'], ['<b>appliance</b>', 'domácí (elektrický) spotřebič']
      ] },
      { t: 'p', x: 'Obaly a spotřebiče z obrázků: <i>glass bottle, cardboard box, carton, can</i> (obaly) a <i>fridge-freezer, washing machine, cooker, fan</i> (spotřebiče).' },
      { t: 'svg', title: 'Přídavná jména a slova, se kterými se pojí', x: ANG.l8Collocations(), cap: 'Kolokace z úlohy „odd one out“ (řešení doplněno).' },
      { t: 'ul', items: [
        'V reklamách se doplňuje: <i>reusable</i> tašky (nezatěžují prostředí), <i>recycled</i> výrobky, <i>energy-efficient</i> osvětlení (až o 75 % méně energie), <i>eco-friendly</i> a <i>biodegradable</i> čisticí prostředky.',
        '<b>Kvíz „How green is your lifestyle?“</b>: nákup potravin (bio × plastové tašky), třídění odpadu, názor na ekologická auta, spotřeba elektřiny, létání a <i>carbon offset charge</i> (příspěvek na environmentální projekty).',
        '<b>gas guzzler</b> = auto s vysokou spotřebou; <b>waste</b> = odpad.'
      ] }
    ] },
    { title: 'Communication strategies: Problem solving (s. 84–85)', blocks: [
      { t: 'p', x: 'Článek <i>Problem-solving techniques</i> popisuje tři kroky: 1) <b>Identifying the problem</b> – ujasnit si, co je špatně; shromáždit informace; více problémů seřadit podle naléhavosti. 2) <b>Brainstorming solutions</b> – vymyslet co nejvíc řešení, ptát se ostatních; nevhodné možnosti lze odmítnout později. 3) <b>Making decisions</b> – zvážit důsledky každé možnosti; žádné řešení není dokonalé, plán lze upravit, nebojte se riskovat.' },
      { t: 'def', term: 'Tři slovesa', x: 'Tři frázová slovesa:', items: ['<b>deal with</b> = udělat něco, aby problém přestal existovat', '<b>work out</b> = najít řešení nebo se rozhodnout po pečlivém přemýšlení', '<b>come up with</b> = vymyslet nápad nebo odpověď'] },
      { t: 'grid', head: ['Krok', 'Fráze z rozhovoru (Andy × Beth)'], rows: [
        ['1 Identifikace problému', '<i>Can I have a word? – Sure, what’s up? · We’ve got a little problem with the photocopiers. · It’s a bit of a pain.</i>'],
        ['2 Návrh řešení', '<i>So, what if we do a little experiment? · Then we’ll know if it’s a problem with the copiers or the recycled stuff.</i>'],
        ['3 Rozhodnutí', '<i>I like that idea. · It’s a start. · That’s right and we can see what happens. · We haven’t figured it out yet, but I think I know what to do now. · That was useful. Thanks!</i>']
      ] },
      { t: 'svg', title: 'Tři kroky řešení problému', x: ANG.l8Steps(), cap: 'Tři kroky a fráze, které je provázejí.' },
      { t: 'ex', x: '<b>Příklad:</b> kopírky se zasekávají, možná kvůli novému recyklovanému papíru. Beth navrhne experiment: normální papír v polovině kopírek, recyklovaný v ostatních a měsíc zapisovat zaseknutí. <b>Druhý rozhovor</b> (Sophie × Bill, porouchané auto): <i>It’s a real headache. · If we buy one second-hand, it’ll be cheaper. · Not if we borrowed against the house. · So we have a plan of action now. · I’m glad you thought of that.</i>' },
      { t: 'tip', x: 'Scénáře k procvičení: <i>Office temperature</i> (spory o teplotu), <i>Old IT equipment</i> (stará technika s daty na discích) a <i>Recycling</i> (sběrné místo v suterénu šestipodlažní budovy, dvanáct kategorií odpadu). Máte vytvořit PowerPoint s problémem, možnostmi a rozhodnutím.' }
    ] },
    { title: 'Interaction: Planning a green office (s. 86–87)', blocks: [
      { t: 'p', x: 'V této části se gramatika používá k řešení skutečného úkolu: navrhnout, jak zařídit ekologičtější kancelář, a domluvit se na tom s ostatními. Podmínkové věty se k tomu přirozeně hodí, protože každý návrh má následek. Prvním kondicionálem popíšeš, co se pravděpodobně stane, druhým vyzkoušíš odvážnější nápad, aniž by zněl jako hotová věc.' },
      { t: 'def', term: 'Reminder (Grammar reference s. 169 a 170)', x: 'Podmínkové věty popisují skutečné, pravděpodobné i nepravděpodobné důsledky:', items: ['reálná: <i>If we improve the ventilation, staff will feel better and be happier at work.</i>', 'nereálná: <i>If the roads were safer, I would cycle to work.</i>', 'při řešení problémů: <i>We’ve got a little problem… So what / how about if we do a little experiment?</i>'] },
      { t: 'grid', head: ['Slovo', 'Význam'], rows: [
        ['<b>refurbish / renovate</b>', 'opravit a vyzdobit, aby byl prostor zase v dobrém stavu'], ['<b>soundproof</b>', 'zvukotěsný – hluk neprochází dovnitř ani ven'],
        ['<b>perimeter</b>', 'okraj uzavřeného prostoru'], ['<b>partition</b>', 'tenká stěna oddělující část místnosti; pohyblivá je <i>screen</i>'],
        ['<b>cubicle</b>', 'malý oddělený kout místnosti pro jednoho člověka']
      ] },
      { t: 'grid', head: ['Kancelář', 'Znaky'], rows: [
        ['<b>Meguro Office</b> (Tokio, Nendo)', 'obří U-tvarové příčky; zvukotěsné plastové závěsy pro soukromí'],
        ['<b>Olanto Call Centre</b> (San Francisco)', 'spotřeba elektřiny −40 %, vody −30 %; převážně open plan, vysoké zástěny, přesuvné stěny'],
        ['<b>Devalon Headquarters</b>', 'bývalá továrna; cihlové oblouky, skleněná stěna, světlíky, rozdělené podlaží']
      ] },
      { t: 'versus', title: 'Open-plan × uzavřené kanceláře (doplněno)', cols: [
        { h: 'Open plan', items: ['komunikace a přístup ke světlu', 'hluk a vyrušování', 'méně soukromí'] },
        { h: 'Kanceláře se stěnami', items: ['soukromí a klid', 'možnost nastavit topení a osvětlení', 'přístup k čerstvému vzduchu'] }
      ], x: 'Učebnice navrhuje srovnat obojí podle soukromí, komunikace, osobního prostoru, hluku, přístupu k čerstvému vzduchu a světlu a možnosti ovládat topení a osvětlení. Open plan často podporuje komunikaci, zavřená kancelář chrání koncentraci. Která varianta vyhovuje, záleží na typu práce.' },
      { t: 'ol', items: [
        '<b>Doprava a poloha:</b> budova má být snadno dostupná pěšky, na kole a veřejnou dopravou.',
        '<b>Voda:</b> úspory vody mají přednost.',
        '<b>Emise CO<sub>2</sub>:</b> energeticky úsporná zařízení.',
        '<b>Materiály:</b> recyklovatelné materiály a organické barvy s nízkou emisí chemikálií.',
        '<b>Vnitřní prostředí:</b> přístup k přirozenému světlu (skleněné stěny a dveře) a lepší větrání; denní světlo zvyšuje produktivitu o 5 až 25 %.'
      ] },
      { t: 'ex', x: 'Náklady se vracejí: softwarová firma Adobe Systems investovala do zelené kanceláře v San José 1,4 milionu dolarů a vrátila je v úsporách energie za méně než 10 měsíců.' }
    ] }
  ],
  mistakes: [
    'Zaměnit <i>disposable</i> (jednorázový) a <i>reusable</i> (znovupoužitelný).',
    'Použít <i>energy-efficient</i> o autech – u aut se říká <i>fuel-efficient</i>.',
    'Zaměnit <i>deal with</i> (zvládnout problém), <i>work out</i> (vyřešit) a <i>come up with</i> (vymyslet).',
    'V brainstormingu hned zavrhovat nápady – nevhodné možnosti lze odmítnout později.',
    'Zaměnit první (<i>will</i>) a druhý (<i>would</i>) kondicionál: <i>If we improve… staff will feel…</i> × <i>If the roads were safer, I would cycle.</i>'
  ],
  qa: [
    { q: 'Co je uhlíková stopa?', a: 'Množství oxidu uhličitého, které produkujeme při každodenních činnostech.' },
    { q: 'Jaký je rozdíl mezi <i>reusable</i> a <i>disposable</i>?', a: '<i>Reusable</i> lze použít znovu; <i>disposable</i> je jednorázové.' },
    { q: 'Jaké jsou tři kroky řešení problému?', a: 'Identifikovat problém, brainstorming řešení, rozhodnutí.' },
    { q: 'Jak otevřeš rozhovor o problému?', a: '<i>Can I have a word? · We’ve got a little problem with…</i>' },
    { q: 'Které oblasti musí řešit zelená kancelář?', a: 'Dopravu a polohu, vodu, emise CO<sub>2</sub>, materiály a vnitřní prostředí.' },
    { q: 'Jak rychle se vrátily investice Adobe?', a: 'Za méně než 10 měsíců v úsporách energie ($1,4 milionu).' }
  ]
});
