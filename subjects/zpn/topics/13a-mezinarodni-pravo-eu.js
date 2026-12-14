registerTopic({
  id: 'mezinarodni-pravo-eu', order: 15.5, icon: '🇪🇺', title: 'Mezinárodní právo a právo EU', src: 'podklady', lec: [10], where: 'Přednáška 10. 12. 2025 – Mezinárodní právo veřejné a soukromé, právo EU (OSR, slajdy 34–46, JUDr. Cvik)',
  summary: 'Mezinárodní právo veřejné (pojem, prameny podle čl. 38 Statutu MSD, jus cogens, subjekty, odpovědnost států a prosazování), mezinárodní právo soukromé (příslušnost soudů – Brusel I bis, rozhodné právo – Řím I a Řím II), právo EU (prameny, zásady přednosti a přímého účinku), soudní ochrana v EU (předběžná otázka, žaloby podle SFEU, odpovědnost státu) a dopady na veřejnou správu.',
  vocab: [
    { w: 'MPV × MPS', x: 'Mezinárodní právo veřejné (vztahy států a mezinárodních organizací) × mezinárodní právo soukromé (soukromé vztahy s cizím prvkem).' },
    { w: 'MSD', x: 'Mezinárodní soudní dvůr – soudní orgán OSN; článek 38 jeho Statutu vyjmenovává prameny mezinárodního práva.' },
    { w: 'Opinio iuris', x: 'Přesvědčení států, že určitá praxe je právní povinností; spolu s ustálenou praxí tvoří mezinárodní obyčej.' },
    { w: 'Jus cogens', x: 'Kogentní (nepřekročitelné) normy mezinárodního práva, od nichž se nelze odchýlit ani smlouvou.' },
    { w: 'Rozhodné právo', x: 'Právo, podle kterého se posoudí soukromý vztah s cizím prvkem (např. české nebo německé).' },
    { w: 'Nařízení × směrnice', x: 'Nařízení EU platí přímo ve všech státech; směrnici musí stát převést (transponovat) do svého zákona.' },
    { w: 'SEU, SFEU', x: 'Smlouva o Evropské unii a Smlouva o fungování EU – základní (primární) smlouvy EU.' },
    { w: 'SDEU', x: 'Soudní dvůr Evropské unie – zajišťuje jednotný výklad a platnost práva EU.' }
  ],
  key: [
    '<b>MPV</b> = normy upravující vztahy mezi <b>státy</b> a dalšími subjekty mezinárodního práva; cíl: mírové soužití, spolupráce, lidská práva, řešení sporů.',
    '<b>Prameny MPV (čl. 38 Statutu MSD)</b>: mezinárodní smlouvy, mezinárodní obyčej (praxe + <i>opinio iuris</i>), obecné právní zásady; pomocné – soudní rozhodnutí a doktrína.',
    '<b>Jus cogens</b>: zákaz agrese, genocidy, otroctví, mučení. <b>Subjekty</b>: státy (plná subjektivita), mezinárodní organizace (odvozená), jednotlivci a PO (omezeně).',
    'Porušení závazku → <b>odpovědnost státu</b>: ukončit protiprávní jednání + reparace (restituce, náhrada škody, satisfakce).',
    '<b>MPS</b> = soukromé vztahy s <b>cizím prvkem</b>; určuje příslušný soud, rozhodné právo, uznání a výkon cizích rozhodnutí. ČR: <b>zákon 91/2012 Sb.</b> + nařízení EU.',
    '<b>Brusel I bis (1215/2012)</b>: soud bydliště žalovaného; zvláštní ochrana spotřebitelů a zaměstnanců; rozsudky z jiného státu EU se uznávají <b>bez exequatur</b>.',
    '<b>Řím I (593/2008)</b> – smluvní závazky, přednost má <b>volba práva</b>; <b>Řím II (864/2007)</b> – mimosmluvní závazky, právo místa škody (<i>lex loci damni</i>).',
    '<b>Právo EU</b>: primární (SEU, SFEU, Listina EU) a sekundární (nařízení, směrnice, rozhodnutí, doporučení, stanoviska). Zásady: <b>přednost</b>, <b>přímý účinek</b>, loajalita, ekvivalence, efektivita.',
    '<b>Soudní ochrana EU</b>: předběžná otázka (čl. 267), nesplnění povinnosti (258–260), neplatnost (263), nečinnost (265), odpovědnost EU (268/340); <b>Francovich</b> – stát nahradí škodu za porušení práva EU.'
  ],
  sections: [
    { title: 'MPV × MPS', blocks: [
      { t: 'p', x: 'Názvy obou odvětví se liší jediným slovem, jejich obsah ale velmi. Pomůže otázka, kdo proti komu stojí. Jednají-li spolu státy, jde o mezinárodní právo veřejné. Jde-li o běžný soukromý vztah, například koupi nebo manželství, do kterého vstoupila cizina, jde o mezinárodní právo soukromé. To druhé zpravidla samo neřekne, kdo má pravdu, jen určí, který soud a podle jakého práva to rozhodne.' },
      { t: 'svg', title: 'Mezinárodní právo veřejné × soukromé', x: ZPN.mpvMps(), cap: 'Vlevo MPV: vztah mezi státy (a mezinárodními organizacemi), jeho prameny a jus cogens. Vpravo MPS: soukromý vztah s cizím prvkem (český spotřebitel a německý e-shop) a tři otázky, které MPS řeší, s předpisy EU v závorkách.' },
      { t: 'versus', title: 'Mezinárodní právo veřejné × soukromé', x: 'Obě odvětví mají v názvu „mezinárodní“, ale řeší jiné vztahy. Mezinárodní právo veřejné upravuje vztahy mezi státy, mezinárodními organizacemi a jen omezeně jednotlivci – například smlouvu o hranicích nebo odpovědnost státu za agresi. Mezinárodní právo soukromé se týká běžných soukromých vztahů, v nichž je nějaký cizí prvek, a odpovídá na otázky, který soud spor rozhodne, podle jakého práva a zda se uzná rozhodnutí z ciziny. Když ČR uzavře s Německem smlouvu o dálnici, jde o MPV; když si Čech koupí zboží z německého e-shopu a reklamuje ho, řeší se otázky MPS.', cols: [
        { h: 'MPV', items: ['vztahy mezi <b>státy</b> a dalšími subjekty MP', 'prameny: smlouvy, obyčej, obecné zásady', 'spory: jednání, mediace, arbitráž, MSD, sankce RB OSN'] },
        { h: 'MPS', items: ['<b>soukromoprávní</b> vztahy s cizím prvkem', 'příslušnost soudu, rozhodné právo, uznání a výkon', 'ČR: zákon 91/2012 Sb. + nařízení EU'] }
      ] }
    ] },
    { title: 'Mezinárodní právo veřejné', blocks: [
      { t: 'p', x: 'Nad státy nestojí žádný světový zákonodárce ani policie. Pravidla si proto státy vytvářejí samy tím, že se k nim zaváží smlouvou nebo je dlouhodobě dodržují v přesvědčení, že musejí. Vynucování je slabší než uvnitř státu a opírá se o vzájemný zájem, diplomatický tlak, sankce a mezinárodní soudy. Přesto většina pravidel funguje, protože každý stát potřebuje, aby je dodržovali i ostatní.' },
      { t: 'def', term: 'Mezinárodní právo veřejné (MPV)', x: 'Soubor právních norem upravujících vztahy mezi <b>státy</b> a dalšími subjekty mezinárodního práva.', items: [
        'cílem je <b>mírové soužití</b>, spolupráce, ochrana lidských práv a řešení sporů'
      ] },
      { t: 'pyramid', title: 'Prameny MPV podle čl. 38 Statutu MSD', levels: [
        { h: 'Mezinárodní smlouvy', x: 'např. Vídeňská úmluva o smluvním právu z roku 1969' },
        { h: 'Mezinárodní obyčej', x: 'ustálená praxe států + přesvědčení, že jde o právní povinnost (opinio iuris)' },
        { h: 'Obecné právní zásady', x: 'uznávané civilizovanými národy' },
        { h: 'Pomocné prameny', x: 'soudní rozhodnutí a nauka (doktrína)' }
      ] },
      { t: 'def', term: 'Jus cogens', x: 'Kogentní, tedy <b>nepřekročitelné normy</b> MPV, od nichž se nelze odchýlit.', items: [
        'zákaz <b>agrese</b>', 'zákaz <b>genocidy</b>', 'zákaz <b>otroctví</b>', 'zákaz <b>mučení</b>'
      ] },
      { t: 'table', head: ['Subjekt MPV', 'Subjektivita'], rows: [
        ['<b>Státy</b>', '<b>plná</b> mezinárodněprávní subjektivita – způsobilost mít práva a povinnosti podle MPV'],
        ['<b>Mezinárodní organizace</b>', '<b>odvozená</b> subjektivita (OSN, Rada Evropy, Evropská unie)'],
        ['<b>Jednotlivci a právnické osoby</b>', 'jen v <b>omezeném rozsahu</b> – mezinárodní trestní právo (válečné zločiny), ochrana lidských práv (stížnosti k mezinárodním orgánům)']
      ] },
      { t: 'def', term: 'Odpovědnost státu', x: 'Porušení mezinárodního závazku zakládá odpovědnost státu za <b>protiprávní čin</b>.', items: [
        'následek: <b>ukončení</b> protiprávního jednání',
        'a <b>reparace</b>: restituce, náhrada škody, satisfakce'
      ] },
      { t: 'flow', title: 'Prosazování norem MPV (od mírných prostředků k nejpřísnějším)', steps: [
        { h: 'Diplomatická jednání', x: 'přímá jednání států' },
        { h: 'Mediace, smírčí řízení', x: 'zprostředkování třetí stranou' },
        { h: 'Arbitráž', x: 'rozhodčí řízení (např. ICSID u investic)' },
        { h: 'Mezinárodní soudní dvůr', x: 'soudní řízení mezi státy' },
        { h: 'Sankce Rady bezpečnosti OSN', x: 'kolektivní donucení' },
        { h: 'Protiopatření', x: 'krajní prostředek (countermeasures), jen v mezích mezinárodního práva' }
      ] },
      { t: 'ex', x: 'Stát jednostranně <b>znárodní majetek zahraničního investora bez náhrady</b>. Vzniká odpovědnost státu za protiprávní čin a investor může stát žalovat před rozhodčím soudem (např. <b>ICSID</b>).' }
    ] },
    { title: 'Mezinárodní právo soukromé', blocks: [
      { t: 'p', x: 'Koupíš-li zboží v německém e-shopu a přijde vadné, vzniknou tři otázky: u kterého soudu se máš domáhat práva, podle jakého práva soud rozhodne a zda se rozsudek uzná i v druhém státě. Mezinárodní právo soukromé na ně odpovídá právě v tomto pořadí. Rozhodným právem může být i právo cizí, takže český soud někdy rozhoduje podle německého zákona. V Evropské unii tyto otázky z velké části sjednocují nařízení.' },
      { t: 'def', term: 'Mezinárodní právo soukromé (MPS)', x: 'Upravuje <b>soukromoprávní vztahy s mezinárodním prvkem</b> – alespoň jeden prvek je cizí.', items: [
        'cizí prvek: odlišná státní příslušnost účastníků, místo uzavření smlouvy, místo plnění nebo vznik škody v jiném státě',
        'MPS určuje: <b>mezinárodní příslušnost soudů</b>, <b>rozhodné právo</b>, <b>uznání a výkon</b> cizích rozhodnutí',
        'v ČR <b>zákon č. 91/2012 Sb.</b>, o mezinárodním právu soukromém (ZMPS), doplněný přímo použitelnými <b>nařízeními EU</b>'
      ] },
      { t: 'def', term: 'Brusel I bis – nařízení (EU) č. 1215/2012', x: 'Určuje, <b>soud kterého státu</b> je příslušný.', items: [
        'základní pravidlo: soud místa <b>bydliště žalovaného</b>',
        'zvláštní příslušnosti – např. místo plnění smlouvy, místo vzniku škody',
        'zvláštní ochrana <b>spotřebitelů a zaměstnanců</b>',
        '<b>prorogační doložky</b> – smluvní volba soudu',
        'rozsudky z jednoho státu EU se v jiném státě EU <b>uznávají a vykonávají automaticky</b>, bez zvláštního řízení (exequatur)'
      ] },
      { t: 'versus', title: 'Řím I × Řím II', x: 'Obě nařízení odpovídají na otázku, podle jakého práva se vztah posoudí, ale pro různé druhy závazků. Řím I se týká smluv: strany si mohou právo zvolit, a když to neudělají, použije se právo obvyklého bydliště strany, která poskytuje charakteristické plnění (např. prodávajícího). Řím II se týká závazků mimo smlouvu, typicky náhrady škody, a vychází z práva státu, kde škoda vznikla. Spor o zaplacení zboží z německého e-shopu se tak řídí Římem I, náhrada škody po dopravní nehodě v Rakousku Římem II, tedy zpravidla rakouským právem.', cols: [
        { h: 'Řím I – (ES) č. 593/2008', items: ['<b>smluvní</b> závazky', 'přednost má <b>volba práva</b>', 'jinak právo obvyklého bydliště strany s <b>charakteristickým plněním</b>'] },
        { h: 'Řím II – (ES) č. 864/2007', items: ['<b>mimosmluvní</b> závazky (např. škoda)', 'právo místa, kde vznikla škoda – <i>lex loci damni</i>', 's možností výjimek'] }
      ] },
      { t: 'ex', x: '<b>Český spotřebitel</b> uzavře smlouvu s <b>německým e-shopem</b>. Příslušnost podle <b>Brusel I bis</b> má soud v <b>ČR</b> (ochrana spotřebitele). Rozhodné právo podle <b>Řím I</b> může být <b>české</b>, pokud jde o ochranu spotřebitele.' }
    ] },
    { title: 'Právo Evropské unie', blocks: [
      { t: 'p', x: 'Aby na společném trhu platila stejná pravidla, nemohou si je státy měnit každý po svém. Právo EU proto má ve své oblasti přednost před právem členských států a části z něj se lze dovolat přímo před českým soudem. Základem jsou smlouvy, na kterých se státy dohodly, a z nich odvozené předpisy. U těch je důležité rozlišovat nařízení, které platí rovnou, a směrnici, která určí cíl a způsob provedení nechá na státech.' },
      { t: 'svg', title: 'Prameny a zásady práva EU', x: ZPN.pravoEU(), cap: 'Vlevo hierarchie pramenů: primární právo (smlouvy) nad sekundárním (akty orgánů EU); pod nimi rozdíl mezi nařízením, směrnicí a nezávaznými akty. Vpravo pět základních zásad a dva příklady ze slajdů – přednost a přímý účinek. Dole dva pilíře soudní ochrany.' },
      { t: 'versus', title: 'Primární × sekundární právo EU', x: 'Primární právo tvoří smlouvy, na nichž Unie stojí – určují, co EU smí a jak funguje. Sekundární právo jsou akty, které orgány EU vydávají na základě těchto smluv. Nejdůležitější rozdíl uvnitř sekundárního práva je mezi nařízením, které platí přímo ve všech státech stejně jako zákon, a směrnicí, která stanoví cíl a stát ji musí převést do vlastního zákona. GDPR je nařízení – platí v ČR přímo; pravidla o právech spotřebitelů přicházejí ze směrnic, a proto je najdeme převzatá v občanském zákoníku.', cols: [
        { h: 'Primární právo', items: ['Smlouva o EU (SEU)', 'Smlouva o fungování EU (SFEU)', 'Listina základních práv EU', 'přístupové smlouvy'] },
        { h: 'Sekundární právo', items: ['<b>nařízení</b> – přímo použitelná', '<b>směrnice</b> – vyžadují transpozici', 'rozhodnutí', 'doporučení a stanoviska'] }
      ] },
      { t: 'table', head: ['Zásada', 'Význam a příklad ze slajdů'], rows: [
        ['<b>Přednost</b> (primacy)', 'právo EU má přednost před vnitrostátním; <b>obecní úřad musí aplikovat nařízení EU i proti rozpornému českému zákonu</b>'],
        ['<b>Přímý účinek</b> (direct effect)', 'jednotlivec se může dovolávat práva EU; <b>spotřebitel se dovolá jasných ustanovení směrnice vůči státu</b> (vertikální přímý účinek)'],
        ['<b>Loajalita</b>', 'povinnost státu plnit závazky z práva EU'],
        ['<b>Ekvivalence a efektivita</b>', 'ochrana práv z EU nesmí být horší než u obdobných vnitrostátních nároků a nesmí být prakticky znemožněna']
      ] },
      { t: 'warn', x: 'Výklad zásad loajality, ekvivalence a efektivity v tabulce je jen stručné vysvětlení – slajd je pouze vyjmenovává.' }
    ] },
    { title: 'Soudní ochrana v EU', blocks: [
      { t: 'p', x: 'Soudní ochrana v EU má <b>dva pilíře</b>: <b>vnitrostátní soudy</b>, které unijní právo aplikují, a <b>Soudní dvůr EU (SDEU)</b>, který zajišťuje jednotný výklad a platnost práva EU.' },
      { t: 'svg', title: 'Řízení před soudy EU podle SFEU', x: ZPN.zalobyEU(), cap: 'Každý řádek je jedno řízení: vlevo článek SFEU, pak název, kdo se obrací na koho a podstatná podmínka nebo následek. Modře zvýrazněná předběžná otázka je jediná, kterou zahajuje národní soud. Dole státní odpovědnost, o které rozhoduje vnitrostátní soud.' },
      { t: 'def', term: 'Předběžná otázka (čl. 267 SFEU)', x: 'Dotaz národního soudu na SDEU k <b>výkladu</b> nebo <b>platnosti</b> unijních aktů.', items: [
        'národní soud <b>může</b>, soud <b>poslední instance musí</b> otázku položit',
        'rozhodnutí SDEU je <b>závazné</b> a zajišťuje jednotný výklad',
        'příklad: soud pochybuje o výkladu směrnice → položí předběžnou otázku'
      ] },
      { t: 'ul', items: [
        '<b>Žaloba pro nesplnění povinnosti</b> (čl. 258–260): Komise nebo jiný členský stát žaluje stát, který porušil právo EU; SDEU určí porušení, a nevyhoví-li stát, může mu uložit <b>pokutu nebo penále</b>.',
        '<b>Žaloba na neplatnost</b> (čl. 263): kontrola legality aktů EU; <b>privilegovaní žalobci</b> (státy, Parlament, Rada, Komise) mají plnou legitimaci, <b>jednotlivci</b> musí prokázat, že jsou aktem <b>přímo a osobně dotčeni</b>.',
        '<b>Žaloba na nečinnost</b> (čl. 265): orgán EU nekoná, ačkoli měl povinnost jednat.',
        '<b>Odpovědnost EU za škodu</b> (čl. 268/340): škodu způsobenou orgány EU; podmínky – porušení normy přiznávající práva jednotlivcům, porušení <b>dostatečně závažné</b>, <b>příčinná souvislost</b>.'
      ] },
      { t: 'def', term: 'Státní odpovědnost za porušení práva EU (Francovich, Brasserie)', x: 'Poruší-li stát právo EU (např. <b>neprovede směrnici</b>), nahradí škodu jednotlivcům.', items: [
        'norma přiznává práva jednotlivcům',
        'porušení je závažné',
        'existuje kauzalita (příčinná souvislost)'
      ] },
      { t: 'tip', x: 'Odpovědnost EU (čl. 340) a odpovědnost státu (Francovich) mají <b>stejné tři podmínky</b>: norma chrání jednotlivce + závažné porušení + příčinná souvislost. Liší se tím, kdo odpovídá a kde se žaluje.' }
    ] },
    { title: 'Dopady na veřejnou správu a samosprávu', blocks: [
      { t: 'p', x: 'Unijní právo se promítá i do rozhodování obcí a krajů. Při použití českého předpisu musí úřad zohlednit jeho vztah k pravidlům EU. Při výkladu těchto pravidel je pro něj důležitá také judikatura Soudního dvora EU.' },
      { t: 'p', x: 'Orgány veřejné správy (včetně <b>obcí a krajů</b>) jsou povinny:' },
      { t: 'ul', items: [
        'zajistit <b>plnou účinnost a přednost</b> unijního práva',
        'vykládat vnitrostátní předpisy <b>eurokonformně</b>',
        'respektovat <b>judikaturu SDEU</b>',
        'předcházet <b>nesprávnému úřednímu postupu</b>, který by mohl založit odpovědnost státu nebo obce za škodu'
      ] }
    ] }
  ],
  mistakes: [
    'Zaměnit MPV (vztahy států) a MPS (soukromé vztahy s cizím prvkem).',
    'Mezinárodní obyčej není jen praxe – musí ji provázet <b>opinio iuris</b> (přesvědčení o právní povinnosti).',
    'Mezinárodní organizace mají subjektivitu <b>odvozenou</b>, jednotlivci jen omezenou; plnou mají státy.',
    'Zaměnit Brusel I bis (<b>který soud</b>) a Řím I / II (<b>které právo</b>).',
    'Řím I = <b>smluvní</b> závazky (volba práva), Řím II = <b>mimosmluvní</b> (místo škody).',
    'Nařízení platí <b>přímo</b>, směrnice se musí <b>transponovat</b>.',
    'Předběžnou otázku <b>musí</b> položit jen soud poslední instance; ostatní soudy mohou.',
    'Jednotlivec může podat žalobu na neplatnost jen při <b>přímém a osobním dotčení</b>.'
  ],
  qa: [
    { q: 'Jaké jsou hlavní prameny mezinárodního práva veřejného podle čl. 38 Statutu MSD?', a: 'Mezinárodní smlouvy, mezinárodní obyčej, obecné právní zásady uznávané civilizovanými národy; pomocně soudní rozhodnutí a nauka (doktrína).' },
    { q: 'Co je mezinárodní obyčej a jak se prokazuje opinio iuris?', a: 'Ustálená praxe států doprovázená přesvědčením, že jde o právní povinnost (opinio iuris). Nestačí, že státy něco dělají – musí to dělat proto, že se cítí právně vázány.' },
    { q: 'Co je jus cogens?', a: 'Kogentní, nepřekročitelné normy MPV, od nichž se nelze odchýlit – např. zákaz agrese, genocidy, otroctví a mučení.' },
    { q: 'Kdo jsou subjekty mezinárodního práva veřejného?', a: 'Státy (plná subjektivita), mezinárodní organizace (odvozená – OSN, Rada Evropy, EU) a jednotlivci a PO jen v omezeném rozsahu (mezinárodní trestní právo, ochrana lidských práv).' },
    { q: 'Jaké následky má porušení mezinárodního závazku státem?', a: 'Odpovědnost státu za protiprávní čin: povinnost ukončit protiprávní jednání a reparace (restituce, náhrada škody, satisfakce). Prosazuje se jednáním, mediací, arbitráží, před MSD, sankcemi RB OSN a krajně protiopatřeními.' },
    { q: 'Vysvětlete rozdíl mezi MPV a MPS na praktickém příkladu.', a: 'MPV upravuje vztahy států – např. odpovědnost státu, který bez náhrady znárodní majetek investora. MPS upravuje soukromé vztahy s cizím prvkem – např. který soud a podle jakého práva rozhodne spor českého spotřebitele s německým e-shopem.' },
    { q: 'Co určuje mezinárodní právo soukromé a kde je upraveno?', a: 'Mezinárodní příslušnost soudů, rozhodné právo a uznání a výkon cizích rozhodnutí. V ČR zákon č. 91/2012 Sb., o mezinárodním právu soukromém, doplněný nařízeními EU.' },
    { q: 'Jak se určuje mezinárodní příslušnost soudů v EU podle nařízení Brusel I bis?', a: 'Základně soud bydliště žalovaného; dále zvláštní příslušnosti (místo plnění smlouvy, místo škody), zvláštní ochrana spotřebitelů a zaměstnanců a možnost volby soudu prorogační doložkou. Rozsudky z jiného státu EU se uznávají a vykonávají bez exequatur.' },
    { q: 'Kdy se použije Řím I a kdy Řím II?', a: 'Řím I (593/2008) na smluvní závazky – rozhoduje zvolené právo, jinak právo obvyklého bydliště strany s charakteristickým plněním. Řím II (864/2007) na mimosmluvní závazky – zpravidla právo místa vzniku škody (lex loci damni).' },
    { q: 'Jaké jsou prameny práva EU?', a: 'Primární: SEU, SFEU, Listina základních práv EU, přístupové smlouvy. Sekundární: nařízení (přímo použitelná), směrnice (transpozice), rozhodnutí, doporučení a stanoviska.' },
    { q: 'Co znamená zásada přednosti a přímého účinku práva EU?', a: 'Přednost: unijní právo má přednost před rozporným vnitrostátním – obecní úřad aplikuje nařízení EU i proti českému zákonu. Přímý účinek: jednotlivec se může práva EU dovolat – např. spotřebitel jasného ustanovení směrnice vůči státu (vertikálně).' },
    { q: 'Jak funguje řízení o předběžné otázce podle čl. 267 SFEU?', a: 'Národní soud požádá SDEU o výklad nebo posouzení platnosti unijního aktu; soud poslední instance tak musí učinit. Odpověď SDEU je závazná a zajišťuje jednotný výklad.' },
    { q: 'Jaké žaloby lze podat u soudů EU podle SFEU?', a: 'Žalobu pro nesplnění povinnosti (čl. 258–260, Komise nebo stát proti státu; pokuta, penále), žalobu na neplatnost (čl. 263; jednotlivec jen při přímém a osobním dotčení), žalobu na nečinnost (čl. 265) a žalobu na náhradu škody proti EU (čl. 268/340).' },
    { q: 'Za jakých podmínek vzniká státní odpovědnost za porušení práva EU?', a: 'Podle rozsudků Francovich a Brasserie: norma přiznává práva jednotlivcům, porušení je závažné a existuje příčinná souvislost se škodou – typicky stát neprovedl směrnici.' },
    { q: 'Jaké povinnosti mají správní orgány a samosprávy při aplikaci práva EU?', a: 'Zajistit plnou účinnost a přednost unijního práva, vykládat vnitrostátní předpisy eurokonformně, respektovat judikaturu SDEU a předcházet nesprávnému úřednímu postupu, který by mohl založit odpovědnost státu nebo obce za škodu.' }
  ]
});
