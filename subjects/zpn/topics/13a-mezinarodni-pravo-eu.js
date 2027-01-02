registerTopic({
  id: 'mezinarodni-pravo-eu', order: 15.5, icon: '🇪🇺', title: 'Mezinárodní právo a právo EU', src: 'podklady', lec: [10], where: 'Přednáška 10. 12. 2025 – Mezinárodní právo veřejné a soukromé, právo EU (OSR, slajdy 34–46, JUDr. Cvik)',
  summary: 'Mezinárodní právo veřejné (pojem, prameny podle čl. 38 Statutu MSD, jus cogens, subjekty, odpovědnost států a prosazování), mezinárodní právo soukromé (příslušnost soudů – Brusel I bis, rozhodné právo – Řím I a Řím II), právo EU (prameny, zásady přednosti a přímého účinku), soudní ochrana v EU (předběžná otázka, žaloby podle SFEU, odpovědnost státu) a dopady na veřejnou správu.',
  vocab: [
    { w: 'MPV × MPS', x: 'Mezinárodní právo veřejné (vztahy států a mezinárodních organizací) × mezinárodní právo soukromé (soukromé vztahy s cizím prvkem).' },
    { w: 'MSD', x: 'Mezinárodní soudní dvůr – soudní orgán OSN; článek 38 jeho Statutu vyjmenovává prameny mezinárodního práva.' },
    { w: 'Opinio iuris', x: 'Přesvědčení států, že určitá praxe je právní povinností; spolu s ustálenou praxí tvoří mezinárodní obyčej.' },
    { w: 'Jus cogens', x: 'Kogentní (nepřekročitelné) normy mezinárodního práva, od nichž se nelze odchýlit ani smlouvou.' },
    { w: 'Rozhodné právo', x: 'Právo, podle kterého se posoudí soukromý vztah s cizím prvkem (např. české nebo německé).' },
    { w: 'Nařízení × směrnice', x: 'Nařízení EU je přímo použitelné. Směrnice zavazuje stát k výsledku, formu a prostředky provedení si volí stát.' },
    { w: 'SEU, SFEU', x: 'Smlouva o Evropské unii a Smlouva o fungování EU – základní (primární) smlouvy EU.' },
    { w: 'SDEU', x: 'Soudní dvůr Evropské unie – zajišťuje jednotný výklad a platnost práva EU.' }
  ],
  key: [
    '<b>Prameny MPV (čl. 38 Statutu MSD)</b>: mezinárodní smlouvy, mezinárodní obyčej (praxe + <i>opinio iuris</i>), obecné právní zásady; pomocné – soudní rozhodnutí a doktrína.',
    '<b>Jus cogens</b>: zákaz agrese, genocidy, otroctví, mučení. <b>Subjekty</b>: státy (plná subjektivita), mezinárodní organizace (odvozená), jednotlivci a PO (omezeně).',
    'Porušení mezinárodního závazku jednáním přičitatelným státu → <b>odpovědnost státu</b>: ukončit protiprávní jednání + reparace (restituce, náhrada škody, satisfakce).',
    '<b>MPS</b> = soukromé vztahy s <b>cizím prvkem</b>; určuje příslušný soud, rozhodné právo, uznání a výkon cizích rozhodnutí. ČR: <b>zákon 91/2012 Sb.</b> + nařízení EU.',
    '<b>Brusel I bis (1215/2012)</b> určuje příslušnost soudu, zpravidla podle bydliště žalovaného. Rozsudek se uznává bez zvláštního řízení, o výkon je třeba požádat.',
    '<b>Řím I (593/2008)</b> – smluvní závazky, přednost má <b>volba práva</b>; <b>Řím II (864/2007)</b> – mimosmluvní závazky, zpravidla právo místa přímé škody (<i>lex loci damni</i>).',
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
      { t: 'def', term: 'Odpovědnost státu', x: 'Stát odpovídá za jednání, které mu lze přičíst a které porušuje jeho mezinárodní závazek.', items: [
        'následek: <b>ukončení</b> protiprávního jednání',
        'a <b>reparace</b>: restituce, náhrada škody, satisfakce'
      ] },
      { t: 'p', x: 'Způsoby řešení sporu nejsou povinné kroky v pevném pořadí. Státy mohou jednat přímo nebo přizvat prostředníka. Předložení sporu rozhodcům či Mezinárodnímu soudnímu dvoru vyžaduje souhlas stran, který mohly dát už dříve ve smlouvě. Sankce Rady bezpečnosti OSN a protiopatření jsou formy donucení.' },
      { t: 'ex', x: 'Stát znárodní továrnu zahraničního investora bez náhrady. Nejprve ověř, zda tím porušil závazek třeba ze smlouvy o ochraně investic. Pak zvlášť zkoumej, kdo smí spor rozhodnout. Pro arbitráž u <b>ICSID</b> podle čl. 25 Washingtonské úmluvy musí jít o právní spor přímo z investice mezi smluvním státem a investorem jiného smluvního státu. Oba musí písemně souhlasit. Nabídku souhlasu může stát učinit už v investiční smlouvě mezi státy.' },
      { t: 'warn', x: 'Přednáška ze znárodnění bez náhrady rovnou dovozuje odpovědnost i možnost arbitráže. Samotné znárodnění ani jednu z těchto otázek nerozhodne.' }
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
        'rozhodnutí v působnosti nařízení se v jiném členském státě <b>uznává bez zvláštního řízení</b>. Je-li vykonatelné ve státě původu, nepotřebuje další prohlášení vykonatelnosti (exequatur)',
        'o výkon musí oprávněný požádat a předložit vyhotovení rozhodnutí a osvědčení soudu původu. Za podmínek nařízení lze uznání či výkon odepřít (čl. 36, 39, 42, 45–46 a 53)'
      ] },
      { t: 'warn', x: 'Přednáška označuje výkon za automatický. Odpadá jen další prohlášení vykonatelnosti. Také u smluv bez volby práva přednáška přeskakuje pravidla pro jednotlivé typy smluv.' },
      { t: 'versus', title: 'Řím I × Řím II', x: 'Nejdřív se ptej, odkud povinnost pochází. Zaplacení zboží vyplývá ze smlouvy. Při běžné koupi mezi podnikateli bez volby práva se zpravidla použije právo obvyklého bydliště prodávajícího. Když někdo poškodí cizí zboží mimo smluvní vztah, bývá rozhodující místo přímé škody.', cols: [
        { h: 'Řím I – (ES) č. 593/2008', items: ['<b>smluvní</b> závazky', 'při absenci volby práva nejdřív zvláštní pravidla a pravidla pro typ smlouvy (čl. 4–8)', 'u nezařazených nebo smíšených smluv zpravidla obvyklé bydliště strany poskytující <b>charakteristické plnění</b>'] },
        { h: 'Řím II – (ES) č. 864/2007', items: ['<b>mimosmluvní</b> závazky', 'u škody zpravidla právo místa přímé škody (<i>lex loci damni</i>)', 'pozor na výjimky a přednost mezinárodních úmluv (čl. 4 a 28)'] }
      ] },
      { t: 'ex', x: 'Bydlíš a obvykle žiješ v ČR. Pro sebe si objednáš zboží z nabídky německého e-shopu cílené na český trh. Prodejce můžeš žalovat u soudu svého bydliště v ČR nebo v Německu (Brusel I bis, čl. 17–18). Bez volby práva platí české právo. Ani volba německého práva tě nepřipraví o českou ochranu, od které se nelze smluvně odchýlit (Řím I, čl. 6).' },
      { t: 'ex', x: 'U silniční nehody v Rakousku český soud nejprve ověří, zda se použije Haagská úmluva (č. 130/1976 Sb.). V rozsahu své působnosti má před Římem II přednost. Obvykle rozhoduje místo nehody, v některých případech stát registrace vozidla.' }
    ] },
    { title: 'Právo Evropské unie', blocks: [
      { t: 'p', x: 'Aby na společném trhu platila stejná pravidla, nemohou si je státy měnit každý po svém. Právo EU proto má ve své oblasti přednost před právem členských států a části z něj se lze dovolat přímo před českým soudem. Základem jsou smlouvy, na kterých se státy dohodly, a z nich odvozené předpisy. U těch je důležité rozlišovat nařízení, které platí rovnou, a směrnici, která určí cíl a způsob provedení nechá na státech.' },
      { t: 'svg', title: 'Prameny a zásady práva EU', x: ZPN.pravoEU(), cap: 'Vlevo hierarchie pramenů: primární právo (smlouvy) nad sekundárním (akty orgánů EU); pod nimi rozdíl mezi nařízením, směrnicí a nezávaznými akty. Vpravo pět základních zásad a dva příklady ze slajdů – přednost a přímý účinek. Dole dva pilíře soudní ochrany.' },
      { t: 'versus', title: 'Primární × sekundární právo EU', x: 'Primární právo tvoří smlouvy, na nichž Unie stojí – určují, co EU smí a jak funguje. Sekundární právo jsou akty, které orgány EU vydávají na základě těchto smluv. Nejdůležitější rozdíl uvnitř sekundárního práva je mezi nařízením, které platí přímo ve všech státech stejně jako zákon, a směrnicí, která stanoví cíl a stát zvolí, jak ho ve svém právu zajistí. GDPR je nařízení – platí v ČR přímo; pravidla o právech spotřebitelů přicházejí ze směrnic, a proto je najdeme převzatá v občanském zákoníku.', cols: [
        { h: 'Primární právo', items: ['Smlouva o EU (SEU)', 'Smlouva o fungování EU (SFEU)', 'Listina základních práv EU', 'přístupové smlouvy'] },
        { h: 'Sekundární právo', items: ['<b>nařízení</b> – přímo použitelná', '<b>směrnice</b> – vyžadují transpozici', 'rozhodnutí', 'doporučení a stanoviska'] }
      ] },
      { t: 'table', head: ['Zásada', 'Význam pro praxi'], rows: [
        ['<b>Přednost</b> (primacy)', 'právo EU má přednost před vnitrostátním; <b>obecní úřad musí aplikovat nařízení EU i proti rozpornému českému zákonu</b>'],
        ['<b>Přímý účinek</b> (direct effect)', 'jednotlivec se může před soudem přímo opřít o unijní ustanovení, i když ho stát nepřevzal do svého práva'],
        ['<b>Loajalita</b>', 'povinnost státu plnit závazky z práva EU'],
        ['<b>Ekvivalence a efektivita</b>', 'ochrana práv z EU nesmí být horší než u obdobných vnitrostátních nároků a nesmí být prakticky znemožněna']
      ] },
      { t: 'ex', x: 'Stát směrnici ve lhůtě neprovedl nebo ji provedl chybně. Po uplynutí lhůty se vůči němu můžeš dovolávat ustanovení, které je <b>bezpodmínečné a dostatečně přesné</b> (vertikální přímý účinek). Ve sporu se soukromým prodejcem mu ale samotná směrnice nemůže uložit povinnost.' }
    ] },
    { title: 'Soudní ochrana v EU', blocks: [
      { t: 'p', x: 'Soudní ochrana v EU má <b>dva pilíře</b>: <b>vnitrostátní soudy</b>, které unijní právo aplikují, a <b>Soudní dvůr EU (SDEU)</b>, který zajišťuje jednotný výklad a platnost práva EU.' },
      { t: 'svg', title: 'Řízení před soudy EU podle SFEU', x: ZPN.zalobyEU(), cap: 'Každý řádek je jedno řízení: vlevo článek SFEU, pak název, kdo se obrací na koho a podstatná podmínka nebo následek. Modře zvýrazněná předběžná otázka je jediná, kterou zahajuje národní soud. Dole státní odpovědnost, o které rozhoduje vnitrostátní soud.' },
      { t: 'def', term: 'Předběžná otázka (čl. 267 SFEU)', x: 'Dotaz národního soudu na SDEU k <b>výkladu</b> nebo <b>platnosti</b> unijních aktů.', items: [
        'Potřebuje-li soud k rozhodnutí výklad unijního práva, může otázku předložit. Pokud už v dané věci proti jeho rozhodnutí není opravný prostředek, musí se zeptat, ledaže odpověď plyne z judikatury nebo o ní není rozumná pochybnost.',
        'Žádný vnitrostátní soud nesmí sám prohlásit akt EU za neplatný. Chce-li i soud prvního stupně založit rozsudek na neplatnosti aktu, musí věc předložit Soudnímu dvoru.',
        'Odpověď je pro předkládající soud závazná. Samotný spor pak rozhodne tento soud.'
      ] },
      { t: 'ul', items: [
        '<b>Žaloba pro nesplnění povinnosti</b> (čl. 258–260): Komise nebo jiný členský stát žaluje stát, který porušil právo EU; SDEU určí porušení, a nevyhoví-li stát, může mu uložit <b>pokutu nebo penále</b>.',
        '<b>Žaloba na neplatnost</b> (čl. 263) slouží ke kontrole zákonnosti aktů EU. Státy, Parlament, Rada a Komise nemusí prokazovat vlastní dotčení. Základní lhůta je dva měsíce od vyhlášení, oznámení, případně ode dne, kdy se žalobce o aktu dozvěděl.',
        '<b>Žaloba na nečinnost</b> (čl. 265) vyžaduje nejprve výzvu orgánu EU, aby splnil povinnost jednat. Nezaujme-li do dvou měsíců postoj, má žalobce další dva měsíce na podání žaloby.',
        '<b>Odpovědnost EU za škodu</b> (čl. 268/340): škodu způsobenou orgány EU; podmínky – porušení normy přiznávající práva jednotlivcům, porušení <b>dostatečně závažné</b>, <b>příčinná souvislost</b>.'
      ] },
      { t: 'def', term: 'Žaloba jednotlivce na neplatnost', x: 'Člověk nebo firma může podle čl. 263 SFEU napadnout kterýkoli z těchto tří druhů aktů.', items: [
        'Akt určený přímo žalobci, třeba když firma napadá rozhodnutí o pokutě uložené právě jí.',
        'Akt, který se žalobce <b>bezprostředně a osobně</b> dotýká.',
        'Nelegislativní akt s obecnou působností, který se žalobce <b>bezprostředně</b> dotýká a nevyžaduje prováděcí opatření.'
      ] },
      { t: 'warn', x: 'Přednáška uvádí jen druhou možnost žaloby. Také povinnost položit předběžnou otázku zjednodušuje na stupeň soudu. Záleží i na tom, zda jde o výklad, nebo o platnost aktu.' },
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
    'Řím I = <b>smluvní</b> závazky (volba práva), Řím II = <b>mimosmluvní</b> (u škody zpravidla místo přímé škody).',
    'Nařízení platí <b>přímo</b>, směrnice se musí <b>transponovat</b>.',
    'I soud prvního stupně se musí zeptat, pokud chce rozhodnout na základě neplatnosti aktu EU. U výkladu může i poslední instance využít jasnou odpověď z judikatury.',
    'Bezprostřední a osobní dotčení je jen jedna ze tří možností, jak může jednotlivec napadnout akt EU.'
  ],
  qa: [
    { q: 'Jaké jsou hlavní prameny mezinárodního práva veřejného podle čl. 38 Statutu MSD?', a: 'Mezinárodní smlouvy, mezinárodní obyčej, obecné právní zásady uznávané civilizovanými národy; pomocně soudní rozhodnutí a nauka (doktrína).' },
    { q: 'Co je mezinárodní obyčej a jak se prokazuje opinio iuris?', a: 'Ustálená praxe států doprovázená přesvědčením, že jde o právní povinnost (opinio iuris). Nestačí, že státy něco dělají – musí to dělat proto, že se cítí právně vázány.' },
    { q: 'Co je jus cogens?', a: 'Kogentní, nepřekročitelné normy MPV, od nichž se nelze odchýlit – např. zákaz agrese, genocidy, otroctví a mučení.' },
    { q: 'Kdo jsou subjekty mezinárodního práva veřejného?', a: 'Státy (plná subjektivita), mezinárodní organizace (odvozená – OSN, Rada Evropy, EU) a jednotlivci a PO jen v omezeném rozsahu (mezinárodní trestní právo, ochrana lidských práv).' },
    { q: 'Jaké následky má porušení mezinárodního závazku státem?', a: 'Je-li jednání přičitatelné státu a porušuje jeho závazek, musí trvající porušování ukončit a napravit způsobenou újmu. Možnost arbitráže závisí na souhlasu stran.' },
    { q: 'Vysvětlete rozdíl mezi MPV a MPS na praktickém příkladu.', a: 'MPV upravuje vztahy států – např. odpovědnost státu, který znárodněním porušil investiční smlouvu. MPS upravuje soukromé vztahy s cizím prvkem – např. který soud a podle jakého práva rozhodne spor českého spotřebitele s německým e-shopem.' },
    { q: 'Co určuje mezinárodní právo soukromé a kde je upraveno?', a: 'Mezinárodní příslušnost soudů, rozhodné právo a uznání a výkon cizích rozhodnutí. V ČR zákon č. 91/2012 Sb., o mezinárodním právu soukromém, doplněný nařízeními EU.' },
    { q: 'Jak se určuje mezinárodní příslušnost soudů v EU podle nařízení Brusel I bis?', a: 'Základním pravidlem je bydliště žalovaného. Existují zvláštní pravidla například pro spotřebitele a zaměstnance i možnost sjednat soud. Uznání nevyžaduje zvláštní řízení. O výkon rozhodnutí vykonatelného v zemi původu je třeba požádat a předložit rozhodnutí a osvědčení.' },
    { q: 'Kdy se použije Řím I a kdy Řím II?', a: 'Řím I řeší smlouvy. Bez volby práva se zkoumají zvláštní pravidla a typ smlouvy, až poté charakteristické plnění. Řím II řeší mimosmluvní závazky, u škody zpravidla rozhoduje místo přímé škody. Přednost může mít mezinárodní úmluva.' },
    { q: 'Jaké jsou prameny práva EU?', a: 'Primární: SEU, SFEU, Listina základních práv EU, přístupové smlouvy. Sekundární: nařízení (přímo použitelná), směrnice (transpozice), rozhodnutí, doporučení a stanoviska.' },
    { q: 'Co znamená zásada přednosti a přímého účinku práva EU?', a: 'Při rozporu má použitelné unijní právo přednost. Přímý účinek umožňuje dovolat se ustanovení před soudem. U chybně nebo vůbec neprovedené směrnice musí být ustanovení bezpodmínečné a dostatečně přesné a lhůta k provedení musí uplynout. Jednotlivec se ho může dovolat proti státu, nikoli k uložení povinnosti soukromému prodejci.' },
    { q: 'Jak funguje řízení o předběžné otázce podle čl. 267 SFEU?', a: 'Soud bez možnosti dalšího opravného prostředku musí předložit nezbytnou otázku výkladu, pokud odpověď neplyne z judikatury ani není bez rozumných pochybností jasná. Na neplatnosti aktu EU nesmí bez předložení otázky založit rozhodnutí ani nižší soud. Odpověď je závazná.' },
    { q: 'Jaké žaloby lze podat u soudů EU podle SFEU?', a: 'Pro nesplnění povinnosti státem, na neplatnost aktu, na nečinnost po předchozí výzvě a na náhradu škody proti EU. Jednotlivec může napadnout akt určený jemu, akt s bezprostředním a osobním dopadem na něj nebo obecně působící nelegislativní akt s bezprostředním dopadem na něj bez prováděcích opatření.' },
    { q: 'Za jakých podmínek vzniká státní odpovědnost za porušení práva EU?', a: 'Podle rozsudků Francovich a Brasserie: norma přiznává práva jednotlivcům, porušení je závažné a existuje příčinná souvislost se škodou – typicky stát neprovedl směrnici.' },
    { q: 'Jaké povinnosti mají správní orgány a samosprávy při aplikaci práva EU?', a: 'Zajistit plnou účinnost a přednost unijního práva, vykládat vnitrostátní předpisy eurokonformně, respektovat judikaturu SDEU a předcházet nesprávnému úřednímu postupu, který by mohl založit odpovědnost státu nebo obce za škodu.' }
  ]
});
