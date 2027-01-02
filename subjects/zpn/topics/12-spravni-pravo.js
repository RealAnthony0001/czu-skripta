registerTopic({
  id: 'spravni-pravo', order: 14, icon: '🏛️', title: 'Správní právo a správní řízení', src: 'podklady', lec: [9], where: 'Přednáška „Správní právo“ (Přednáška č. 10 ZPN – JUDr. Cvik, 10. 12. 2025); sylabus – přednáška 9',
  summary: 'Pojem správy, veřejná × soukromá správa, správní právo a jeho znaky, správněprávní vztahy, státní správa a samospráva, obec a kraj (působnost, orgány), systém, prameny a normy správního práva, formy veřejné správy, záruky zákonnosti, správní řízení (zásady, účastníci, stádia), správní rozhodnutí, opravné a dozorčí prostředky, správní exekuce.',
  vocab: [
    { w: 'FO a PO', x: 'Fyzická osoba (člověk) a právnická osoba (firma, spolek, obec…).' },
    { w: 'VS', x: 'Zkratka veřejné správy ve slajdech.' },
    { w: 'Podzákonný', x: 'Vykonávaný na základě a v mezích zákona; veřejná správa nesmí jít nad rámec zákona.' },
    { w: 'Subsidiární předpis', x: 'Obecný předpis (správní řád), který se použije jen tam, kde zvláštní zákon nemá vlastní úpravu.' },
    { w: 'Ex offo', x: 'Z moci úřední – orgán jedná sám, bez návrhu účastníka.' },
    { w: 'Úřední deska', x: 'Veřejně přístupná deska (i elektronická), kde obec zveřejňuje například oznámení o vyhlášení vyhlášky.' },
    { w: 'Exekuce', x: 'Nucené vymožení povinnosti, kterou povinný nesplnil dobrovolně.' },
    { w: 'Sistace', x: 'Pozastavení výkonu správního aktu.' }
  ],
  key: [
    '<b>Veřejná správa</b> = správa veřejných záležitostí ve veřejném zájmu, součást <b>výkonné moci</b>; tvoří ji <b>státní správa</b> a <b>samospráva</b>. Je <b>podzákonná</b>: orgán smí jen to, co mu dovolí zákon.',
    'Samospráva: <b>územní</b> (obce, kraje), <b>zájmová</b> (svazy, společenstva), <b>profesní</b> (komory). Obec a kraj mají působnost <b>samostatnou</b> a <b>přenesenou</b> (výkon státní správy).',
    '<b>Obec</b> (128/2000 Sb.): zastupitelstvo, rada (lichý počet 5–11), starosta; <b>kraj</b> (129/2000 Sb.): zastupitelstvo (max. 65), rada (9 / 11), hejtman, krajský úřad. ČR má <b>13 krajů + hl. m. Praha</b>.',
    'Obecní vyhláška platí vyhlášením ve <b>Sbírce právních předpisů územních samosprávných celků a některých správních úřadů</b>. Účinná je zpravidla <b>15. den po vyhlášení</b>.',
    '<b>Správní řád – zákon č. 500/2004 Sb.</b> je obecný a <b>subsidiární</b> předpis. Stádia: zahájení → podklady → rozhodnutí → přezkoumání → výkon.',
    'Rozhodnutí: výrok, odůvodnění (nemusí být, vyhoví-li se všem), poučení – <b>odvolání zpravidla do 15 dnů od oznámení</b>. <b>Autoremedura</b> (§ 87): orgán sám plně vyhoví odvolání.',
    '<b>Opravné prostředky</b> podává účastník (řádné: odvolání, rozklad, odpor; mimořádné: obnova na návrh); <b>dozorčí</b> uplatňuje orgán ex offo (přezkumné řízení, obnova z moci úřední).',
    '<b>Správní exekuci</b> na nepeněžité plnění lze nařídit do <b>5 let</b> a provést do <b>10 let</b> od uplynutí lhůty k dobrovolnému splnění. Výzva před exekučním příkazem je možná, nikoli povinná.'
  ],
  sections: [
    { title: 'Správa: pojem, veřejná × soukromá', blocks: [
      { t: 'p', x: 'Spravovat znamená soustavně se o něco starat: plánovat, rozhodovat, kontrolovat. Vlastník domu spravuje svůj majetek ve vlastním zájmu a může dělat vše, co zákon nezakazuje. Úřad spravuje věci veřejné v zájmu všech a smí dělat jen to, k čemu ho zákon výslovně zmocňuje. Tento rozdíl je klíčem k celému správnímu právu – úřad má nad občanem moc, a proto musí mít přesně stanovené hranice.' },
      { t: 'def', term: 'Správa', x: 'Záměrná a uvědomělá činnost sledující dosažení určitého cíle – vedení, řízení, péče o určité záležitosti (správa = administrativa).', items: [
        'sleduje krátkodobé i dlouhodobé tvůrčí úkoly a udržuje pořádek ve společnosti',
        'je výkonem určitého oprávnění, obstaráváním a řízením záležitostí'
      ] },
      { t: 'versus', title: 'Veřejná × soukromá správa', x: 'Obě jsou řízením určitých záležitostí, liší se tím, v čím zájmu se vykonávají a jak volně. Veřejná správa spravuje věci veřejné ve veřejném zájmu a státní moc smí uplatňovat jen v případech, mezích a způsobem, které stanoví zákon. Soukromá správa probíhá prakticky v každé firmě, slouží soukromému zájmu a je svázána méně – platí, že co není zákonem zakázáno, je dovoleno. Když finanční úřad vyměřuje daň, musí mít oporu v zákoně pro každý krok; když jednatel s.r.o. mění dodavatele, nepotřebuje k tomu zákonné zmocnění.', cols: [
        { h: 'Veřejná správa', items: ['správa věcí veřejných ve <b>veřejném zájmu</b>', 'státní moc jen v mezích a způsobem dle zákona', 'vykonává ji stát a subjekty zmocněné zákonem'] },
        { h: 'Soukromá správa', items: ['v <b>soukromém zájmu</b>, spojena s hospodářskou činností FO a PO', 'probíhá v každé PO soukromého práva', '„co není zákonem zakázáno, je dovoleno“'] }
      ] },
      { t: 'law', ref: 'Mates, Wokoun, s. 135 (citováno na slajdu)', x: 'Veřejná správa je správou veřejných záležitostí, která je uskutečňována ve veřejném zájmu, jakožto projev, resp. součást výkonné moci. Vzhledem k tomu, že jde o organizovanou činnost, musí být svěřena určitému subjektu, který zaručuje, že bude vykonávána. Tímto subjektem je v první řadě stát a dále jiné subjekty, které k tomu byly státem zákonem zmocněny… Veřejná správa je tvořena dvěma subsystémy, a to státní správou a samosprávou.' }
    ] },
    { title: 'Správní právo a správněprávní vztahy', blocks: [
      { t: 'p', x: 'Na rozdíl od soukromého práva, kde stojí účastníci v rovném postavení, řeší správní právo vztahy mezi úřady a občany či firmami při výkonu veřejné moci. Úřad v nich vystupuje z nadřazeného postavení, ale smí jednat jen v mezích zákona.' },
      { t: 'def', term: 'Správní právo', x: 'Odvětví <b>veřejného práva</b>, jehož normy upravují společenské vztahy vznikající v oblasti <b>veřejné správy</b> (při uskutečňování výkonné moci).', items: [
        'je <b>právním řádem veřejné správy</b>; má blízko k právu ústavnímu (to určuje místo výkonné moci v dělbě moci)',
        'vztah <b>nadřízenosti a podřízenosti</b>',
        'předmět: školství, zdravotnictví, kultura, bezpečnost, vnitřní věci, životní prostředí aj.'
      ] },
      { t: 'icons', title: 'Znaky správního práva', items: [
        { i: '🏛️', h: 'Veřejný zájem', x: 'chrání veřejný zájem' },
        { i: '⚖️', h: 'Nerovnost', x: 'nerovné postavení subjektů' },
        { i: '🚓', h: 'Donucení', x: 'možnost správního donucení' },
        { i: '📜', h: 'Úřední moc', x: 'konkrétní obsah vztahu určuje úřední moc' }
      ] },
      { t: 'p', x: '<b>Subjekty</b> správního práva: správní orgány veřejné správy (správní úřady) a osoby fyzické i právnické. <b>Správněprávní (administrativněprávní) vztahy</b> vznikají při výkonu veřejné správy mezi těmito subjekty; jejich obsah určuje převážně <b>jednostranně orgán veřejné správy</b> jako nositel veřejné moci – tzv. <b>administrativněprávní metoda</b> regulace.' },
      { t: 'ex', x: 'Správněprávní vztah vzniká mezi <b>stavebním úřadem a stavebníkem</b> při vydávání stavebního povolení nebo mezi <b>obcí a podnikatelem</b>, kterému ukládá pokutu za znečišťování prostředí. Obsah vztahu (povolení, výši pokuty) určí úřad, ne dohoda stran.' },
      { t: 'versus', title: 'Obecná × zvláštní část správního práva', x: 'Obecná část řeší to, co mají všechny oblasti veřejné správy společné – jak úřady postupují, jak vydávají rozhodnutí, jak se proti nim lze bránit. Zvláštní část upravuje jednotlivé oblasti, například živnosti nebo životní prostředí, a stanoví v nich konkrétní práva a povinnosti. Při žádosti o živnostenské oprávnění se tak použije živnostenský zákon (zvláštní část) a v tom, co neupravuje, správní řád (obecná část).', cols: [
        { h: 'Obecná část', items: ['co je jednotlivým oblastem VS společné', 'organizace, správní řízení, správní akty'] },
        { h: 'Zvláštní část', items: ['úprava jednotlivých oblastí', 'živnosti, životní prostředí, školství…'] }
      ] },
      { t: 'table', head: ['Systém správního práva', 'Obsah', 'Příklad'], rows: [
        ['<b>Organizační</b>', 'organizace veřejné správy', 'zákon o obcích, o krajích'],
        ['<b>Hmotné</b> (v užším smyslu)', 'práva a povinnosti adresátů v oblastech VS – těžiště SP', 'zákon o vysokých školách'],
        ['<b>Procesní</b>', 'postup orgánů a účastníků', 'správní řád'],
        ['<b>Trestní</b>', 'odpovědnost za správní delikty', 'zákon o přestupcích']
      ] }
    ] },
    { title: 'Veřejná správa: státní správa a samospráva', blocks: [
      { t: 'p', x: 'Veřejná správa zajišťuje chod veřejných záležitostí ve veřejném zájmu a dělí se na dvě základní větve: <b>státní správu</b> vykonávanou orgány státu a <b>samosprávu</b> vykonávanou veřejnoprávními korporacemi (zejména obcemi a kraji). Obě složky se přitom v praxi prolínají prostřednictvím přenesené působnosti.' },
      { t: 'svg', title: 'Struktura veřejné správy', x: ZPN.verejnaSprava(), cap: 'Veřejná správa (nahoře) se dělí na státní správu (červeně, vykonává ji stát – výčet orgánů pod boxem) a samosprávu (oranžově), kterou vykonávají veřejnoprávní korporace: územní, zájmové a profesní. Dole: obec a kraj mají vedle vlastní (samostatné) působnosti i přenesenou, v níž vykonávají státní správu.' },
      { t: 'p', x: 'Veřejná správa je <b>nejdůležitějším pojmem</b> správního práva. Vždy v ní vystupuje subjekt jako <b>nositel veřejné moci</b> (zásada nerovnosti) a vykonává ji na základě zákonů – jde o činnost <b>podzákonnou</b>.' },
      { t: 'icons', title: 'Funkce veřejné správy', items: [
        { i: '🧩', h: 'Organizující', x: 'regulativní – uspořádání subjektů VS a vztahů mezi nimi' },
        { i: '🛡️', h: 'Mocenská ochrana', x: 'bezporuchový chod státu, náprava tam, kde ochrana selhala' },
        { i: '🏗️', h: 'Dílčí správa', x: 'konkrétní činnosti ve veřejném zájmu' }
      ] },
      { t: 'ul', items: [
        '<b>Státní správa</b> je činností: <b>podzákonnou</b> (řídí se zákony), <b>výkonnou</b> (zákony uskutečňuje), <b>nařizovací</b> (vyhlášky ministerstev, individuální rozhodnutí) a <b>organizátorskou</b> (každodenní nenařizovací činnost – osvědčení, informace).',
        '<b>Stát</b> v užším pojetí = souhrn ústředních institucí; v širším = veřejná správa, která se člení na státní správu a územní samosprávu.',
        '<b>Veřejný sektor</b> zahrnuje vztahy, v nichž je jedním subjektem stát, město nebo obec.'
      ] },
      { t: 'table', head: ['Kdo zastupuje stát ve VS', 'Příklady'], rows: [
        ['<b>Vláda</b>', 'vrcholný orgán výkonné moci'],
        ['<b>Ministerstva</b> (v čele člen vlády)', 'financí; zahraničních věcí; školství, mládeže a tělovýchovy; práce a sociálních věcí; zdravotnictví; spravedlnosti; vnitra; průmyslu a obchodu; pro místní rozvoj; zemědělství; obrany; dopravy; životního prostředí; kultury'],
        ['<b>Jiné ústřední správní úřady</b> (v čele osoba jmenovaná vládou)', 'Český statistický úřad; Český úřad zeměměřický a katastrální; Český báňský úřad; Úřad průmyslového vlastnictví; Úřad pro ochranu hospodářské soutěže; Státní úřad pro jadernou bezpečnost; Národní bezpečnostní úřad; Energetický regulační úřad aj.'],
        ['<b>Úřady s celostátní působností</b>', 'Česká energetická inspekce; Česká obchodní inspekce (ČOI)'],
        ['<b>Specializované územní úřady</b>', 'úřady práce, finanční úřady, správy policie']
      ] },
      { t: 'warn', x: 'Slajd mezi ústředními úřady uvádí i <b>Komisi pro cenné papíry</b> – ta byla v roce 2006 zrušena a její působnost převzala <b>Česká národní banka</b>. Ostatní výčet ber jako ilustraci.' },
      { t: 'p', x: '<b>Samospráva</b> se uskutečňuje <b>veřejnoprávními korporacemi</b>: <b>územními</b> (obce, kraje), <b>zájmovými</b> (svazy, společenstva) a <b>profesními</b> (komory – Česká lékařská komora, Česká advokátní komora, Agrární komora). Územní samospráva je základním principem demokratického systému – představuje svobodnou účast občanů na správě veřejných záležitostí.' }
    ] },
    { title: 'Obec a kraj', blocks: [
      { t: 'p', x: 'Ústava rozlišuje dva stupně územní samosprávy: <b>obce</b> (základní územní samosprávné celky, zákon č. 128/2000 Sb.) a <b>kraje</b> (vyšší územní samosprávné celky, zákon č. 129/2000 Sb.).' },
      { t: 'icons', title: 'Základy obce', items: [
        { i: '🗺️', h: 'Územní', x: 'vlastní vymezené katastrální území' },
        { i: '👥', h: 'Personální', x: 'obyvatelstvo obce' },
        { i: '⚖️', h: 'Právní', x: 'právní subjektivita obce' },
        { i: '💰', h: 'Ekonomický', x: 'vlastní majetek a hospodaření podle vlastního rozpočtu' }
      ] },
      { t: 'versus', title: 'Samostatná × přenesená působnost obce', x: 'V samostatné působnosti obec spravuje své vlastní záležitosti – hospodaří s majetkem, vydává obecně závazné vyhlášky, zřizuje školky nebo hasiče – a stát jí do věcného rozhodování nemluví. V přenesené působnosti vykonává obec za stát státní správu, a proto je v ní podřízena a kontrolována orgány státní správy. Když zastupitelstvo rozhodne o prodeji obecního pozemku, jde o samostatnou působnost; když obecní úřad vede matriku nebo jako stavební úřad vydá povolení, jde o přenesenou.', cols: [
        { h: 'Samostatná', items: ['pravomoc vymezená zákonem – vlastní záležitosti', 'hospodaření s majetkem, rozpočet', 'správa školních zařízení, požární ochrana, místní poplatky', 'obecně závazné vyhlášky, zřizování PO'] },
        { h: 'Přenesená', items: ['výkon <b>státní správy</b> svěřený obci', 'orgány obce podřízeny a kontrolovány státní správou', 'živnostenská správa, evidence obyvatel, matriky', 'územní a stavební řízení'] }
      ] },
      { t: 'svg', title: 'Orgány obce a kraje', x: ZPN.obecKraj(), cap: 'Vlevo obec, vpravo kraj. V každém sloupci shora: volené zastupitelstvo, výkonná rada a monokratický představitel (starosta, hejtman s krajským úřadem). Šipky ukazují, kdo koho volí. Dole povinné výbory a hranice pro výbor pro národnostní menšiny.' },
      { t: 'table', head: ['Orgán obce', 'Postavení'], rows: [
        ['<b>Zastupitelstvo</b> (volené)', 'počet členů podle počtu obyvatel a velikosti obvodu; schvaluje program rozvoje, územní plán, rozpočet; zřizuje fondy, příspěvkové organizace a obecní policii; vydává obecně závazné vyhlášky; volí starostu, místostarostu a radu'],
        ['<b>Rada obce</b> (výkonná)', 'starosta, místostarosta a další radní. Volí se lichý počet 5–11 členů, nejvýše třetina zastupitelstva. Při <b>méně než 15</b> zastupitelích se rada nevolí, při 15 má právě 5 členů.'],
        ['<b>Starosta</b>', 'zastupuje obec navenek; volen s místostarostou z řad zastupitelstva'],
        ['<b>Výbory</b> (poradní a kontrolní)', '<b>finanční</b> a <b>kontrolní</b> se zřizují vždy (nejméně tříčlenné)']
      ] },
      { t: 'p', x: '<b>Majetek obcí</b>: nemovitosti (pozemky, budovy, komunikace), movité věci, majetková práva a pohledávky, peněžní prostředky, cenné papíry, nehmotná aktiva.' },
      { t: 'def', term: 'Kraj', x: 'Územní společenství občanů s právem na samosprávu – <b>veřejnoprávní korporace</b> (PO veřejného práva).', items: [
        'vytvořit nebo zrušit jej lze jen <b>ústavním zákonem</b>; hranice kraje lze měnit <b>zákonem</b>',
        'vykonává <b>samostatnou</b> i <b>přenesenou</b> působnost',
        'v ČR je <b>13 krajů</b> + postavení kraje má <b>hlavní město Praha</b>'
      ] },
      { t: 'table', head: ['Orgán kraje', 'Postavení'], rows: [
        ['<b>Zastupitelstvo</b>', 'rozhoduje v klíčových samosprávných otázkách (v přenesené působnosti jen dle zvláštního zákona); vydává obecně závazné vyhlášky; volební období 4 roky; <b>max. 65 členů</b>, schází se aspoň 1× za 3 měsíce, schvaluje nadpoloviční většinou'],
        ['<b>Rada kraje</b>', 'výkonný orgán v samostatné působnosti; hejtman, náměstci a další členové; <b>9 členů</b> v krajích do 600 tis. obyvatel, <b>11</b> nad 600 tis.; vydává nařízení; může zřídit komise (žádné nejsou povinné)'],
        ['<b>Hejtman</b>', 'monokratický představitel (funkci vykonává jeden člověk), zastupuje kraj navenek; volen zastupitelstvem z jeho členů a odpovědný mu; občan ČR; předseda bezpečnostní rady kraje'],
        ['<b>Krajský úřad</b>', 'orgán úředního typu – úřední agenda v samostatné a hlavně přenesené působnosti; člení se na odbory a oddělení'],
        ['<b>Ředitel krajského úřadu</b>', 'zaměstnanec kraje, jmenuje ho hejtman po souhlasu ministerstva vnitra'],
        ['<b>Výbory</b>', 'vždy finanční, kontrolní a pro výchovu, vzdělávání a zaměstnanost']
      ] },
      { t: 'def', term: 'Výbor pro národnostní menšiny', x: 'Zastupitelstvo jej musí zřídit při splnění obou podmínek (§ 117 zákona o obcích a § 78 zákona o krajích).', items: [
        'Podle posledního sčítání se k jiné než české národnosti hlásí alespoň <b>10 % občanů obce</b> nebo <b>5 % občanů kraje</b>.',
        'O zřízení písemně požádá spolek zastupující zájmy národnostní menšiny.'
      ] },
      { t: 'warn', x: 'Přednáška uvádí jen procentní hranice. Samy o sobě povinnost zřídit výbor nezakládají.' },
      { t: 'warn', x: 'Slajd o hejtmanovi uvádí, že úkony vyžadující schválení zastupitelstvem či radou „může <b>starosta</b> provést jen po předchozím schválení“ – jde o přepis z úpravy obce; u kraje platí totéž pro <b>hejtmana</b>. Bez schválení jsou takové úkony od počátku neplatné.' }
    ] },
    { title: 'Prameny a normy správního práva', blocks: [
      { t: 'p', x: 'Správní právo je rozptýlené v mnoha předpisech. Zákony, nařízení vlády a ministerské vyhlášky najdeš ve Sbírce zákonů a mezinárodních smluv. Pro vyhlášky a nařízení obcí a krajů slouží od 1. 1. 2022 <b>Sbírka právních předpisů územních samosprávných celků a některých správních úřadů</b> (sbirkapp.gov.cz). Náhradní postup při překážce zveřejnění upravuje § 2 odst. 4 zákona č. 35/2021 Sb.' },
      { t: 'nums', title: 'Vyhlášky a nařízení obce', items: [
        { n: 'Vyhlášení', u: '', x: 'zveřejněním ve Sbírce předpis nabývá platnosti' },
        { n: '15.', u: 'den', x: 'po vyhlášení zpravidla nastává účinnost' }
      ] },
      { t: 'warn', x: 'Přednáška popisuje dřívější vyhlašování vyvěšením na úřední desce. Dnes tam obec běžně vyvěšuje jen <b>oznámení</b> o vyhlášení, a to alespoň na 15 dnů ode dne, kdy se o vyhlášení dozvěděla z vyrozumění.' },
      { t: 'ul', items: [
        'Normy SP podle povahy: <b>zavazující</b> (přikazující a zakazující) a <b>zmocňující</b>; podle obsahu: kompetenční, organizačněprávní, hmotněprávní, procesněprávní.',
        '<b>Působnost norem</b>: <b>místní</b> (celý stát, okres, obec), <b>časová</b> (od účinnosti do zrušení), <b>osobní</b> (všichni občané, jen někteří – např. služba v ozbrojených silách, všechny osoby na území – přestupky), <b>věcná</b> (školství, zemědělství, vnitro…).'
      ] }
    ] },
    { title: 'Formy veřejné správy a záruky zákonnosti', blocks: [
      { t: 'p', x: 'Úřad nemůže svou vůli projevit libovolně, má k tomu jen určité formy. Jednou vydá pravidlo pro všechny, jindy rozhodne o právech konkrétní osoby nebo uzavře dohodu. Na formě záleží, protože určuje, jak se proti postupu úřadu bránit: rozhodnutí lze napadnout odvoláním, vyhlášku ne. Záruky zákonnosti jsou pak pojistky, které mají zajistit, že se nezákonný postup odhalí a napraví.' },
      { t: 'versus', title: 'Vnější × vnitřní formy realizace VS', x: 'Formy realizace jsou konečným výrazem činnosti správních orgánů. Vnější formy směřují ven ze systému veřejné správy, k občanům a firmám, a zakládají jim práva a povinnosti. Vnitřní formy míří dovnitř systému – adresátem je jiný orgán nebo úředník – a vnější formy jen podporují a doplňují. Povolávací rozkaz doručený občanovi je vnější forma; pokyn vedoucího úřadu, aby referát přijal nového zaměstnance, je vnitřní.', cols: [
        { h: 'Vnější', items: ['směřují navenek VS', 'např. povolávací rozkaz'] },
        { h: 'Vnitřní', items: ['adresát uvnitř systému VS', 'podpůrné a doplňující k vnějším', 'např. pokyn přednosty vedoucímu referátu'] }
      ] },
      { t: 'ul', items: [
        'Podle právní formy: <b>normativní správní akty</b>, <b>individuální správní akty</b>, <b>interní normativní akty</b>, <b>individuální služební akty</b>, <b>veřejnoprávní dohody</b>. Těžiště je ve <b>správních aktech</b>.',
        '<b>Zákonnost ve VS</b> = dodržování právních norem subjekty SP, výkon funkcí VS zákonnými metodami a formami a právní ochrana subjektů SP.'
      ] },
      { t: 'icons', title: 'Záruky zákonnosti ve veřejné správě', items: [
        { i: '🔎', h: 'Kontrola VS', x: 'soudy, NKÚ, správní orgány, podněty, stížnosti a petice občanů' },
        { i: '✂️', h: 'Náprava aktů', x: 'zrušení, změna a sistace (pozastavení) správních aktů' },
        { i: '⚖️', h: 'Odpovědnost', x: 'za porušení povinností; za škodu z nezákonného rozhodnutí' },
        { i: '🚓', h: 'Přímé donucení', x: 'bezprostřední zákrok a výkon správního rozhodnutí' }
      ] }
    ] },
    { title: 'Správní řízení: pojem, zásady, účastníci', blocks: [
      { t: 'p', x: 'Kdykoli úřad rozhoduje o konkrétním právu nebo povinnosti určité osoby – například o stavebním povolení nebo o pokutě za přestupek – postupuje podle pevně daných pravidel správního řízení.' },
      { t: 'def', term: 'Správní řízení', x: 'Postup, při němž vykonavatelé veřejné správy rozhodují o <b>právech a povinnostech</b> adresátů veřejné správy (FO a PO).', items: [
        'týká se <b>konkrétní věci</b> (stavba, přestupek) a <b>individuálně určených osob</b> (vlastník lesa J. P., podnikatel K. K.)',
        'je upraveno <b>správním řádem</b> a zvláštními zákony (právo nahlížet do spisu, povinnost postupovat hospodárně)',
        'výsledkem je <b>správní rozhodnutí</b> – individuální správní akt (pokuta, stavební povolení)',
        'vedou ho různé úřady: obecní, krajské, stavební, živnostenské, vodoprávní, katastrální, celní, policejní, finanční, i vysoké školy'
      ] },
      { t: 'versus', title: 'Obecné × zvláštní správní řízení', x: 'Správní řád (zákon č. 500/2004 Sb.) stanoví obecný postup úřadů. Zvláštní zákon, například stavební, může pro určitou věc stanovit vlastní pravidla. Nejprve proto zkontroluj zvláštní úpravu. Kde mlčí, použije se zpravidla správní řád. Tomu se říká subsidiarita.', cols: [
        { h: 'Obecné', items: ['správní řád – zákon č. <b>500/2004 Sb.</b>', 'subsidiární – zpravidla na to, co zvláštní předpis neupravuje'] },
        { h: 'Zvláštní', items: ['velký počet zvláštních předpisů', 'zpravidla upravují i hmotné vztahy (vodohospodářské, celní zákony)'] }
      ] },
      { t: 'warn', x: 'Přednáška vyřizování stížností z působnosti správního řádu vylučuje. Jeho § 175 ale upravuje stížnost na nevhodné chování úředníka nebo postup úřadu, pokud zákon neposkytuje jiný prostředek ochrany.' },
      { t: 'ul', items: [
        '<b>Zákonnost</b> znamená, že úřad smí jednat jen v mezích zákona a k účelu, pro který dostal pravomoc.',
        '<b>Materiální pravda</b> vyžaduje zjistit stav věci bez důvodných pochybností v rozsahu potřebném pro rozhodnutí. Při <b>volném hodnocení důkazů</b> úřad zvažuje každý důkaz i souvislosti mezi nimi.',
        '<b>Oficialita</b> znamená, že úřad vede řízení sám. Někdy ho i sám zahájí, jindy musí počkat na žádost (dispoziční zásada).',
        '<b>Součinnost a rovnost</b> znamenají, že úřady spolupracují a všichni účastníci mají stejnou možnost navrhovat důkazy a vyjádřit se k podkladům.',
        '<b>Rychlost a hospodárnost</b> ukládají úřadu postupovat bez průtahů a zbytečných nákladů.',
        '<b>Písemnost a neveřejnost</b> jsou pravidlem. Úřad může nařídit ústní jednání, ani to obvykle není veřejné.',
        '<b>Dvojinstančnost</b> umožňuje zpravidla požádat odvoláním vyšší úřad o nové posouzení. Oba stupně tvoří jeden celek (jednotnost řízení).'
      ] },
      { t: 'def', term: 'Účastníci správního řízení (§ 27–28)', x: 'Účastenství dává člověku, firmě nebo třeba obci právo ovlivnit průběh řízení.', items: [
        'U žádosti jde o žadatele a ty, na které se rozhodnutí musí vztahovat kvůli společným právům nebo povinnostem.',
        'V řízení z moci úřední jde o osoby, o jejichž právech nebo povinnostech úřad rozhoduje.',
        'V obou případech také o osoby, jejichž práv nebo povinností se může rozhodnutí <b>přímo</b> dotknout, a osoby určené zvláštním zákonem.',
        'V pochybnostech úřad jedná jako s účastníkem i s tím, kdo své účastenství tvrdí, dokud se neprokáže opak.'
      ] }
    ] },
    { title: 'Stádia správního řízení', blocks: [
      { t: 'p', x: 'Řízení může začít žádostí nebo z moci úřední. Úřad pak shromáždí podklady a rozhodne. Přezkum ani nucený výkon nenásledují automaticky. Záleží na tom, zda se někdo brání, zda zasáhne dozorčí orgán a zda vůbec zbývá nějaká nesplněná povinnost.' },
      { t: 'svg', title: 'Pět stádií správního řízení', x: ZPN.spravniStadia(), cap: 'Řízení postupuje zleva doprava: zahájení, zjišťování podkladů, vydání rozhodnutí (modře), přezkoumání opravnými či dozorčími prostředky (oranžově) a výkon rozhodnutí (červeně). Popisky pod boxy upozorňují na pravidla k jednotlivým stádiím; poslední dvě stádia nastat nemusí.' },
      { t: 'ex', x: 'Jana chce před kavárnu na obecní chodník postavit několik stolků.', items: [
        '<b>Zahájení.</b> Řízení začíná dnem, kdy příslušný obecní úřad dostane její žádost o povolení zvláštního užívání místní komunikace.',
        '<b>Podklady.</b> Z žádosti není jasná šířka průchodu. Úřad vyzve Janu k doplnění a Jana dodá plánek.',
        '<b>Rozhodnutí.</b> Úřad dá Janě možnost vyjádřit se k podkladům. Žádost pak zamítne, vysvětlí, proč by úzký průchod ohrozil chodce, a poučí ji o odvolání.',
        '<b>Přezkum.</b> Jana do 15 dnů od doručení podá u téhož úřadu odvolání. Namítá, že úřad přehlédl rozměry v plánku. Jestliže jí sám nevyhoví, věc předá krajskému úřadu.',
        '<b>Výkon.</b> Samotné zamítnutí Janě nic neukládá. Vymáhat by bylo možné až samostatnou vykonatelnou povinnost, třeba odstranit nepovolenou zahrádku, pokud by ji Jana včas neodstranila.'
      ] },
      { t: 'table', head: ['Způsob zahájení', 'Zásada', 'Příklad'], rows: [
        ['<b>Na návrh účastníka</b>', 'dispoziční', 'žádost o přijetí na školu'],
        ['<b>Z podnětu správního orgánu</b>', 'oficiality', 'zastavení provozu restaurace, nařízení nezbytných úprav'],
        ['<b>Oběma způsoby</b>', '—', 'pozemkové úpravy']
      ] },
      { t: 'ul', items: [
        'Návrh musí obsahovat náležitosti dle správního řádu (údaje o osobě, věci a co účastník požaduje). Pro posouzení podání <b>není rozhodující forma, ale obsah</b> (kdo je činí, čeho se týká, co navrhuje).',
        'Úřad pomůže žadateli odstranit vady žádosti na místě nebo ho vyzve k opravě v přiměřené lhůtě a poučí ho o následcích.'
      ] },
      { t: 'warn', x: 'Přednáška spojuje vady žádosti s automatickým přerušením řízení. Podle § 45 a § 64 správního řádu úřad při výzvě řízení přerušit může.' },
      { t: 'table', head: ['Zajištění průběhu a účelu řízení', 'Obsah'], rows: [
        ['<b>Ústní jednání</b>', 'není pravidlem; orgán pozve všechny účastníky a sepíše protokol; někdy spojeno s místním šetřením'],
        ['<b>Nahlížení do spisu</b>', 'právo účastníků'],
        ['<b>Lhůty</b>', 'počítání lhůt a prominutí jejich zmeškání'],
        ['<b>Doručování</b>', 'do vlastních rukou poštou, veřejnou vyhláškou, náhradní doručení'],
        ['<b>Podklady rozhodnutí</b>', 'podání, návrhy a vyjádření účastníků; důkazy a čestná prohlášení; skutečnosti všeobecně známé nebo známé z úřední činnosti'],
        ['<b>Procesní prostředky</b>', 'předvolání, předvedení, předběžná opatření, dožádání, pořádková opatření']
      ] },
      { t: 'def', term: 'Správní rozhodnutí', x: 'Individuální správní akt, který je <b>závazný</b> a <b>vynutitelný</b>.', items: [
        '<b>formální náležitosti</b>: označení orgánu, datum, příslušnost aj.',
        '<b>výrok</b>',
        '<b>odůvodnění</b> – nemusí být, vyhovuje-li se plně všem účastníkům',
        '<b>poučení o opravném prostředku</b> – <b>odvolací lhůta zpravidla 15 dnů od oznámení</b>'
      ] }
    ] },
    { title: 'Přezkoumání: opravné a dozorčí prostředky', blocks: [
      { t: 'p', x: 'Správní rozhodnutí nemusí být konečné – správní řád dává možnost jeho zákonnost i správnost přezkoumat u nadřízeného orgánu. Podle toho, zda přezkum vyvolá sám účastník, nebo úřad z moci úřední, rozlišujeme prostředky <b>opravné</b> a <b>dozorčí</b>.' },
      { t: 'svg', title: 'Opravné × dozorčí prostředky', x: ZPN.prezkumSpravni(), cap: 'Přezkoumání správního aktu vykonávají instančně vyšší orgány vůči nižším (víceinstanční princip). Vlevo opravné prostředky, které podává účastník, rozdělené na řádné a mimořádné; vpravo dozorčí prostředky, které orgán uplatňuje z moci úřední. Dole vpravo autoremedura.' },
      { t: 'versus', title: 'Opravné × dozorčí prostředky', x: 'Rozdíl je v tom, kdo přezkum spustí. Opravný prostředek je dispoziční úkon účastníka – je na něm, zda ho podá, a směřuje ke zrušení nebo změně rozhodnutí. Dozorčí prostředek uplatňuje správní orgán z moci úřední; účastník může dát jen podnět, ale nárok na zahájení nemá. Když Pepa nesouhlasí s pokutou, podá odvolání (opravný prostředek); když nadřízený úřad sám zjistí, že pravomocné rozhodnutí je nezákonné, zahájí přezkumné řízení (dozorčí prostředek).', cols: [
        { h: 'Opravné prostředky', items: ['podání <b>účastníka</b> (dispoziční úkon)', '<b>řádné</b> – proti nepravomocnému: odvolání, rozklad, odpor', '<b>mimořádné</b> – proti pravomocnému: obnova řízení na návrh účastníka'] },
        { h: 'Dozorčí prostředky', items: ['úkon orgánu <b>ex offo</b>', 'účastník může podat jen <b>podnět</b>', 'přezkumné řízení, obnova řízení zahájená orgánem'] }
      ] },
      { t: 'table', head: ['Řádný prostředek', 'Proti čemu'], rows: [
        ['<b>Odvolání</b>', 'proti správnímu rozhodnutí zpravidla do 15 dnů od oznámení (§ 83)'],
        ['<b>Odpor</b>', 'proti písemnému příkazu (§ 150), který může uložit i nepeněžitou povinnost. Podává se u vydávajícího úřadu do <b>8 dnů od oznámení</b>. Včasný přípustný odpor příkaz ruší a řízení pokračuje'],
        ['<b>Rozklad</b>', 'rozhodoval-li v 1. stupni <b>ústřední orgán</b> (např. územní odbor ministerstva zemědělství → o rozkladu rozhoduje ministr)'],
        ['<b>Námitky</b>', 'proti exekuci (jednotlivým exekučním úkonům)']
      ] },
      { t: 'warn', x: 'Přednáška zužuje odpor na platební příkaz a mezi mimořádné opravné prostředky řadí i přezkumné řízení a soudní přezkum. První je dozor z moci úřední, druhý je samostatná soudní ochrana.' },
      { t: 'def', term: 'Autoremedura (§ 87 správního řádu)', x: 'Orgán, který rozhodnutí vydal, ho může sám změnit nebo zrušit, jestliže:', items: [
        'tím <b>plně vyhoví odvolání</b>',
        'a nikomu z účastníků tím nevznikne újma (ledaže souhlasí všichni, kterých se to týká)',
        'proti novému rozhodnutí lze opět podat odvolání'
      ] }
    ] },
    { title: 'Správní exekuce', blocks: [
      { t: 'p', x: 'Uložené povinnosti je třeba plnit řádně a včas; nejsou-li plněny dobrovolně, nastupuje <b>exekuce</b> – další stádium řízení, k němuž nemusí dojít. Exekuční řízení je <b>samostatné nové řízení</b> směřující k faktickým donucovacím úkonům, ne k vydání rozhodnutí.' },
      { t: 'warn', x: 'K exekuci <b>nemůže dojít</b>, obsahuje-li rozhodnutí <b>jen práva</b> (stavební povolení, přijetí na školu), nebo byla-li povinnost <b>dobrovolně splněna</b>.' },
      { t: 'table', head: ['Způsob vymožení', 'Předpis', 'Kdo'], rows: [
        ['<b>Soudní výkon rozhodnutí</b>', 'občanský soudní řád', 'soud'],
        ['<b>Exekuce soudním exekutorem</b>', 'exekuční řád', 'exekutor pověřený soudem'],
        ['<b>Správní exekuce</b>', 'správní řád, daňový řád', 'exekuční správní orgán']
      ] },
      { t: 'def', term: 'Exekuční titul', x: '<b>Vykonatelné</b> rozhodnutí nebo jiná listina vydaná oprávněným orgánem, která je podkladem pro exekuci.', items: [
        'zpravidla pravomocné rozhodnutí po uplynutí lhůty k plnění, výjimečně i rozhodnutí vykonatelné před právní mocí (§ 74), případně vykonatelný schválený smír',
        'oprávněný ho musí uplatnit u <b>exekučního správního orgánu</b>',
        'podnět k exekuci dává orgán, který rozhodl v 1. stupni (nebo schválil smír), nebo osoba oprávněná z titulu'
      ] },
      { t: 'versus', title: 'Peněžité × nepeněžité plnění', x: 'Správní řád rozlišuje, zda se vymáhají peníze, nebo jiné plnění. Peníze se vymáhají z majetku a příjmů povinného – ze mzdy, z účtu nebo prodejem věcí v dražbě. U nepeněžitého plnění musí orgán dosáhnout určitého jednání: buď nechá práci udělat někoho jiného na náklady povinného, nebo věc přímo vynutí, anebo ukládá donucovací pokuty, dokud povinný nesplní. Nezaplacenou pokutu tak úřad strhne z účtu; nezbouranou černou stavbu nechá odstranit firmou na náklad stavebníka.', cols: [
        { h: 'Peněžité', items: ['srážky ze mzdy a jiných příjmů', 'přikázání pohledávky z účtu', 'prodej movitých a nemovitých věcí v dražbě'] },
        { h: 'Nepeněžité', items: ['<b>náhradní výkon</b> (zastupitelné plnění) – jiná osoba na náklad a nebezpečí povinného', '<b>přímé vynucení</b> – vyklizení, odejmutí věci, předvedení', '<b>donucovací pokuty</b> – jen pokud jiné způsoby nejsou možné nebo účelné. Nejvýše do nákladů náhradního výkonu, a pokud ten nelze provést, do 100 000 Kč'] }
      ] },
      { t: 'flow', title: 'Exekuce na nepeněžité plnění', steps: [
        { h: 'Exekuční titul', x: 'vykonatelné rozhodnutí nebo vykonatelný smír' },
        { h: 'Možná exekuční výzva', x: 'Nehrozí-li vážné nebezpečí zmaření účelu exekuce, úřad může dát náhradní lhůtu ke splnění. Proti této výzvě se nelze odvolat.' },
        { h: 'Exekuční příkaz', x: 'nařizuje exekuci; označení povinného, titulu a způsobu exekuce; usnesení – nelze se odvolat' },
        { h: 'Provedení', x: 'náhradní výkon, přímé vynucení nebo donucovací pokuty; proti úkonům lze podat námitky' }
      ] },
      { t: 'nums', title: 'Lhůty a částky správní exekuce', items: [
        { n: '5', u: 'let', x: 'nařídit exekuci na nepeněžité plnění lze nejpozději do 5 let od uplynutí lhůty k plnění' },
        { n: '10', u: 'let', x: 'provést (ukončit) ji lze nejpozději do 10 let od uplynutí téže lhůty' },
        { n: '5', u: 'dnů', x: 'předem se zpravidla oznamuje vyklizení objektu (minimální předstih)' },
        { n: '100 000', u: 'Kč', x: 'horní hranice donucovací pokuty (není-li vázána na náklady náhradního výkonu)' }
      ] },
      { t: 'warn', x: 'Přednáška uvádí pět dnů obecně u přímého vynucení. Podle § 121 správního řádu se tato lhůta týká vyklizení objektu.' },
      { t: 'p', x: '<b>Exekuční správní orgán</b> pro nepeněžité plnění je orgán, který vydal rozhodnutí v 1. stupni (popř. schválil smír) a je orgánem moci výkonné; jinak obecní úřad (rozhodl-li orgán obce), krajský úřad (rozhodl-li orgán kraje) nebo obecní úřad obce s rozšířenou působností.' }
    ] },
    { title: 'Lhůty a soudní přezkum (doplněno)', blocks: [
      { t: 'p', x: 'Lhůty chrání občana před tím, aby úřad rozhodoval donekonečna, a soudní přezkum před tím, aby úřad měl poslední slovo. Obrana má pevné pořadí: nejdřív se využijí prostředky uvnitř veřejné správy, tedy hlavně odvolání, a teprve potom se lze obrátit na nezávislý soud. Ten zpravidla nerozhoduje místo úřadu, ale nezákonné rozhodnutí zruší a věc mu vrátí.' },
      { t: 'ul', items: [
        'Úřad má rozhodnout <b>bez zbytečného odkladu</b>. Pokud to nejde, základem je <b>30 dnů od zahájení</b>. Ze zákonných důvodů, třeba pro zvláštní složitost, se přičte až 30 dnů. Navíc se počítá potřebná doba pro dožádání (pomoc jiného úřadu), znalecký posudek nebo doručování do ciziny (§ 71 správního řádu).',
        'Proti nečinnosti orgánu se lze bránit žádostí o <b>opatření proti nečinnosti</b> u nadřízeného orgánu (§ 80).',
        'Po vyčerpání řádných opravných prostředků lze rozhodnutí napadnout <b>žalobou ve správním soudnictví</b> (soudní řád správní, zákon č. 150/2002 Sb.) u krajského soudu zpravidla do <b>2 měsíců</b> od oznámení rozhodnutí; proti rozhodnutí krajského soudu <b>kasační stížnost</b> k Nejvyššímu správnímu soudu zpravidla do <b>2 týdnů</b> od doručení soudního rozhodnutí.'
      ] },
      { t: 'warn', x: 'Tato sekce není ze slajdů přednášky; čísla ověř v zákoně nebo u vyučujícího.' }
    ] }
  ],
  mistakes: [
    'Zaměnit <b>státní správu</b> a <b>samosprávu</b>: přenesená působnost obce je výkon <b>státní správy</b>, ne samosprávy.',
    'Myslet si, že ve veřejné správě platí „co není zakázáno, je dovoleno“ – to je soukromá správa; veřejná je <b>podzákonná</b>.',
    'Zaměnit <b>opravné</b> prostředky (podává účastník) a <b>dozorčí</b> (orgán ex offo, účastník jen podnět).',
    '<b>Rozklad</b> je obdoba odvolání proti rozhodnutí <b>ústředního orgánu</b> v 1. stupni; rozhoduje o něm ministr (vedoucí úřadu).',
    'Při autoremeduře rozhodnutí napraví sám původní úřad. Odvolání musí vyhovět v plném rozsahu.',
    'Exekuci nelze vést, když rozhodnutí obsahuje <b>jen práva</b> (stavební povolení) nebo byla povinnost splněna.',
    'Rada obce se nevolí v obcích s méně než 15 zastupiteli; rada kraje má 9 nebo 11 členů podle počtu obyvatel (600 tis.).',
    'U výboru pro národnostní menšiny nestačí podíl občanů podle sčítání (obec 10 %, kraj 5 %). Nutná je i písemná žádost spolku zastupujícího menšinu.',
    'Neodvozuj platnost obecní vyhlášky od data oznámení na úřední desce. Rozhoduje vyhlášení ve Sbírce.'
  ],
  qa: [
    { q: 'Co je veřejná správa a z čeho se skládá?', a: 'Správa veřejných záležitostí ve veřejném zájmu jako součást výkonné moci; vykonává ji stát a subjekty zmocněné zákonem. Tvoří ji státní správa a samospráva (územní, zájmová, profesní).' },
    { q: 'Jaký je rozdíl mezi veřejnou a soukromou správou?', a: 'Veřejná: ve veřejném zájmu, moc jen v mezích a způsobem dle zákona (podzákonnost). Soukromá: v soukromém zájmu, spojená s hospodářskou činností FO a PO, méně svázaná předpisy – co není zakázáno, je dovoleno.' },
    { q: 'Co je správní právo a jaké má znaky?', a: 'Odvětví veřejného práva upravující vztahy vznikající v oblasti veřejné správy (právní řád veřejné správy). Znaky: ochrana veřejného zájmu, nerovné postavení subjektů, možnost správního donucení, obsah vztahu určený úřední mocí.' },
    { q: 'Co je administrativněprávní metoda regulace?', a: 'Obsah správněprávních vztahů určuje převážně jednostranně orgán veřejné správy jako nositel veřejné moci – např. stavební úřad vůči stavebníkovi, obec vůči podnikateli při ukládání pokuty.' },
    { q: 'Jak se člení systém správního práva?', a: 'Organizační (organizace VS – zákony o obcích a krajích), hmotné (práva a povinnosti adresátů – těžiště), procesní (správní řád) a trestní (správní delikty – zákon o přestupcích).' },
    { q: 'Jaký je rozdíl mezi samostatnou a přenesenou působností obce?', a: 'Samostatná: vlastní záležitosti obce (hospodaření, rozpočet, vyhlášky, školy, požární ochrana, místní poplatky). Přenesená: výkon státní správy (živnostenská správa, matriky, evidence obyvatel, stavební řízení), v němž je obec podřízena a kontrolována státem.' },
    { q: 'Jaké orgány má obec?', a: 'Zastupitelstvo volí starostu a při alespoň 15 zastupitelích i radu (lichý počet 5–11, nejvýše třetina zastupitelů). Dalším orgánem je obecní úřad. Zastupitelstvo vždy zřizuje finanční a kontrolní výbor.' },
    { q: 'Jaké orgány má kraj?', a: 'Zastupitelstvo (max. 65 členů, 4 roky, vyhlášky), radu kraje (9 nebo 11 členů podle 600 tis. obyvatel; nařízení), hejtmana (zastupuje navenek), krajský úřad s ředitelem (jmenuje hejtman se souhlasem MV) a výbory (finanční, kontrolní, pro výchovu, vzdělávání a zaměstnanost).' },
    { q: 'Kdy musí zastupitelstvo zřídit výbor pro národnostní menšiny?', a: 'Podle posledního sčítání se k jiné než české národnosti hlásí alespoň 10 % občanů obce nebo 5 % občanů kraje a spolek zastupující zájmy národnostní menšiny o výbor písemně požádá.' },
    { q: 'Kdy je vyhláška obce platná a účinná?', a: 'Platí vyhlášením ve Sbírce právních předpisů územních samosprávných celků a některých správních úřadů. Účinná je zpravidla od počátku 15. dne po vyhlášení. Na úřední desce obec o vyhlášení informuje.' },
    { q: 'Co jsou záruky zákonnosti ve veřejné správě?', a: 'Právní prostředky k zajištění dodržování práva: kontrola VS (soudy, NKÚ, správní orgány, podněty, stížnosti a petice občanů), zrušení, změna a sistace aktů, odpovědnost za porušení povinností a za škodu z nezákonného rozhodnutí, přímé donucení.' },
    { q: 'Jaké jsou znaky správního řízení?', a: 'Týká se konkrétní věci a individuálně určených osob, je upraveno správním řádem a zvláštními zákony a jeho výsledkem je správní rozhodnutí – individuální správní akt.' },
    { q: 'Jaký je vztah správního řádu ke zvláštním předpisům?', a: 'Správní řád je obecný a subsidiární. Odlišná úprava ve zvláštním zákoně má přednost, jinak se zpravidla postupuje podle správního řádu.' },
    { q: 'Kdo je účastníkem správního řízení?', a: 'Žadatel a osoby se společnými právy či povinnostmi, na které se rozhodnutí musí vztahovat. Při zahájení z moci úřední ten, o jehož právech či povinnostech se rozhoduje. Dále osoby potenciálně přímo dotčené na právech či povinnostech a osoby podle zvláštního zákona. V pochybnostech stačí tvrzení o účastenství do prokázání opaku.' },
    { q: 'Jaká jsou stádia správního řízení?', a: '1. zahájení (na návrh / z moci úřední / oběma způsoby), 2. zjišťování podkladů a zajištění průběhu, 3. vydání rozhodnutí, 4. přezkoumání (opravné a dozorčí prostředky), 5. výkon rozhodnutí.' },
    { q: 'Co obsahuje správní rozhodnutí?', a: 'Formální náležitosti (orgán, datum, příslušnost), výrok, odůvodnění (lze vynechat, vyhovuje-li se plně všem účastníkům) a poučení o opravném prostředku – odvolání zpravidla do 15 dnů od oznámení.' },
    { q: 'Jaký je rozdíl mezi opravnými a dozorčími prostředky?', a: 'Opravné podává účastník (řádné proti nepravomocnému: odvolání, rozklad, odpor; mimořádné proti pravomocnému: obnova na návrh). Dozorčí uplatňuje orgán z moci úřední (přezkumné řízení, obnova z moci úřední); účastník dává jen podnět.' },
    { q: 'Jak se bránit proti písemnému příkazu podle § 150 správního řádu?', a: 'Do 8 dnů od oznámení podej odpor u úřadu, který příkaz vydal. Včasný přípustný odpor příkaz zruší a řízení pokračuje.' },
    { q: 'Co je autoremedura?', a: 'Podle § 87 správního řádu může orgán, který rozhodnutí vydal, sám rozhodnutí změnit nebo zrušit, jestliže tím plně vyhoví odvolání a nikomu nevznikne újma (ledaže souhlasí všichni, kterých se to týká). Proti novému rozhodnutí lze podat odvolání.' },
    { q: 'Jak probíhá exekuce na nepeněžité plnění?', a: 'Na základě vykonatelného titulu úřad vydá exekuční příkaz. Předem může dát náhradní lhůtu, pokud vážně nehrozí zmaření účelu. Použije náhradní výkon nebo přímé vynucení, a pokud nejsou možné či účelné, donucovací pokuty. Od uplynutí lhůty k plnění má 5 let na nařízení a 10 let na provedení.' },
    { q: 'Kazuistika: Stavební úřad Pepovi nařídil odstranit plot, Pepa ve lhůtě nic neudělal. Co může úřad dělat?', a: 'Je-li rozhodnutí vykonatelné, úřad může nařídit exekuci i bez předchozí výzvy. Plot lze odstranit náhradním výkonem. Úřad tím pověří souhlasící třetí osobu, která práci provede na Pepův náklad a nebezpečí.' }
  ]
});
