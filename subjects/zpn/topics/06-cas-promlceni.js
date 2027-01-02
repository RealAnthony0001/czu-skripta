registerTopic({
  id: 'cas-promlceni', order: 7, sem: [2], icon: '⏳', title: 'Čas, lhůty, promlčení a prekluze', src: 'podklady', lec: [2], where: 'Cvičení 2 + Přednáška 2 (§ 605–608, § 609 an. OZ)',
  summary: 'Čas jako právní událost, doba a lhůta, počítání lhůt podle § 605–608 s příklady, právní domněnky a fikce, promlčení (3 / 10 let, námitka, naturální obligace, stavění a nová lhůta) a prekluze včetně srovnávací tabulky.',
  vocab: [
    { w: 'Věřitel × dlužník', x: 'Věřitel má právo žádat plnění (pohledávku); dlužník je povinen dluh splnit.' },
    { w: 'Nárok', x: 'Právo požadovat po někom určité plnění (zaplatit, vydat věc, nahradit škodu).' },
    { w: 'Splatnost', x: 'Den, od kterého lze po dlužníkovi plnění požadovat a od kterého zpravidla běží promlčecí lhůta.' },
    { w: 'Žaloba', x: 'Písemný návrh k soudu, kterým se věřitel domáhá svého práva.' },
    { w: 'Pravomocné rozhodnutí', s: 'Promlčení (§ 609', x: 'Rozhodnutí soudu, které už nelze řádným opravným prostředkem (odvoláním) napadnout.' },
    { w: 'Bezdůvodné obohacení', x: 'Získání prospěchu bez právního důvodu; příjemce ho musí vrátit.' },
    { w: 'Ujednání', x: 'Dohoda stran ve smlouvě (např. o delší či kratší promlčecí lhůtě).' },
    { w: 'Vydržení', x: 'Nabytí vlastnictví dlouhodobou poctivou držbou cizí věci.' }
  ],
  key: [
    '<b>Doba</b> = časový úsek, jehož uplynutím právo/povinnost zaniká samo. <b>Lhůta</b> = časový úsek k uplatnění práva (pořádková, promlčecí, prekluzivní).',
    '<b>§ 605:</b> lhůta ve dnech počíná dnem <b>následujícím</b> po rozhodné skutečnosti; konec lhůty v týdnech/měsících/letech připadá na den <b>stejného označení</b>; není-li ho, na poslední den měsíce.',
    '<b>§ 606:</b> polovina měsíce = 15 dnů, střed měsíce = 15. den; část měsíce se počítá naposled. <b>§ 607:</b> konec v So/Ne/svátek → nejbližší pracovní den. <b>§ 608:</b> lhůta v hodinách od okamžiku do okamžiku.',
    '<b>Promlčení</b>: právo nezaniká, jen ho dlužník může odepřít splnit – <b>soud k němu přihlédne jen na námitku dlužníka</b>; zbývá <b>naturální obligace</b>; dobrovolné plnění není bezdůvodným obohacením.',
    '<b>Obecná promlčecí lhůta je 3 roky</b> od chvíle, kdy věřitel mohl právo uplatnit a věděl o něm nebo vědět měl (subjektivní); nejpozději <b>10 let</b> od dospělosti práva (objektivní). Ujednat lze 1 až 15 let, ne však v neprospěch slabší strany. Nepromlčuje se vlastnické právo ani výživné (jednotlivé splátky ano).',
    '<b>Prekluze</b>: zaniká samo právo, a to jen tam, kde to zákon výslovně stanoví; soud přihlíží <b>z úřední povinnosti</b>. Kdo omylem plnil po prekluzi, může zpravidla žádat vrácení jako bezdůvodné obohacení.',
    '<b>Domněnka</b> („má se za to“) je vyvratitelná, nevyvratitelná domněnka („platí“); <b>fikce</b> („hledí se“, „považuje se“) – víme, že skutečnost není, ale tváříme se, že je.'
  ],
  sections: [
    { title: 'Čas jako právní událost', blocks: [
      { t: 'p', x: 'Čas je <b>právní událost</b> nezávislá na lidské vůli. Plynutí času nebo dosažení časové hranice je právně významné, jen pokud s ním norma spojuje následky: promlčení, prekluze, vydržení, dosažení věku (zletilost, důchodový věk).' },
      { t: 'versus', title: 'Doba × lhůta', x: 'Doba i lhůta jsou časové úseky, rozdíl je v tom, zda musíš něco udělat. Doba prostě uplyne a s jejím koncem zanikne právo nebo povinnost samo od sebe, bez dalšího jednání – nájem sjednaný na dobu určitou skončí uplynutím této doby. Lhůta je čas, během něhož musíš sám aktivně něco udělat u druhé strany, soudu nebo úřadu, například podat odvolání, žalobu nebo reklamaci. Když lhůtu nevyužiješ, nese to následky podle jejího druhu – u pořádkové lhůty malé, u promlčecí ztratíš vymahatelnost, u prekluzivní celé právo.', cols: [
        { h: 'Doba', items: ['časový úsek, jehož uplynutím zaniká právo nebo povinnost bez dalšího, bez projevu vůle', 'Nájem na dobu určitou skončí uplynutím doby.'] },
        { h: 'Lhůta', items: ['časový úsek stanovený k uplatnění práva u druhé strany, u soudu či jiného orgánu', 'Lhůta k podání žaloby, k odvolání, k reklamaci.'] }
      ] },
      { t: 'tree', title: 'Druhy lhůt', root: { h: 'Lhůta', kids: [
        { h: 'Pořádková', x: 'zmeškání není fatální' },
        { h: 'Promlčecí', x: 'právo trvá, ztrácí vymahatelnost' },
        { h: 'Prekluzivní', x: 'právo zaniká' }
      ] } },
      { t: 'ul', items: [
        'Právo získané „k určitému dni“ vzniká <b>počátkem</b> toho dne, zaniká naopak až jeho <b>koncem</b>. Navazuje-li vznik jednoho práva na zánik druhého, nastane obojí naráz koncem dne (§ 601).',
        'Práva se vykonávají a povinnosti plní v <b>obvyklou denní dobu</b>, neplyne-li z okolností něco jiného.',
        'Poslední den lhůty trvá až do půlnoci; když ale něco vyřizuješ osobně, musíš to stihnout v obvyklou denní dobu.'
      ] }
    ] },
    { title: 'Počítání času a lhůt (§ 605–608 OZ)', blocks: [
      { t: 'p', x: 'Čas v právu rozhoduje o tom, zda ještě můžeš něco udělat, nebo už je pozdě, a chyba o jediný den může znamenat prohru. Pravidla proto musejí být stejná pro všechny. Začátek se počítá až následujícím dnem, aby nezáleželo na hodině, kdy k události došlo. Konec, který připadne na víkend nebo svátek, se posouvá, protože tehdy by se nedalo nic vyřídit. U každého příkladu nejdřív urči, co lhůtu spustilo, a teprve potom počítej.' },
      { t: 'flow', title: 'Postup při počítání lhůty', steps: [
        { h: 'Rozhodná skutečnost', x: 'najdi událost, od které se počítá' },
        { h: 'Začátek', x: 'lhůta začne dnem následujícím' },
        { h: 'Konec', x: 'stejné číslo dne / týdne / měsíce' },
        { h: 'Neexistující den', x: 'poslední den měsíce' },
        { h: 'So / Ne / svátek', x: 'u lhůty nejbližší pracovní den' }
      ] },
      { t: 'law', ref: '§ 605', x: '(1) Lhůta nebo doba určená podle dnů počíná dnem, který následuje po skutečnosti rozhodné pro její počátek. (2) Konec lhůty nebo doby určené podle týdnů, měsíců nebo let připadá na den, který se pojmenováním nebo číslem shoduje se dnem, na který připadá rozhodná skutečnost. Není-li takový den v posledním měsíci, připadne konec na <b>poslední den měsíce</b>.' },
      { t: 'law', ref: '§ 606', x: '(1) Polovinou měsíce se rozumí <b>15 dnů</b>, středem měsíce jeho <b>15. den</b>. (2) Je-li lhůta určena na jeden či více měsíců a část měsíce, počítá se <b>část měsíce naposled</b>.' },
      { t: 'law', ref: '§ 607', x: 'Připadne-li poslední den lhůty na sobotu, neděli nebo svátek, je posledním dnem lhůty <b>nejblíže následující pracovní den</b>.' },
      { t: 'law', ref: '§ 608', x: 'Lhůta nebo doba určená v kratších jednotkách než dny (hodiny) se počítá <b>od okamžiku, kdy začne, do okamžiku, kdy skončí</b>. Lhůta 48 hodin tedy není lhůtou dvou dnů.' },
      { t: 'nums', title: 'Pravidla v číslech', items: [
        { n: '1', u: 'den po', x: 'lhůta ve dnech počíná dnem následujícím (§ 605)' },
        { n: '15', u: 'dnů', x: 'polovina měsíce; střed měsíce = 15. den (§ 606)' },
        { n: '48', u: 'hodin', x: 'od okamžiku do okamžiku, ne 2 dny (§ 608)' }
      ] },
      { t: 'warn', x: 'Rozlišuj <b>lhůtu</b> (posun na pracovní den podle § 607) a <b>konkrétně určený den</b> plnění (termín) – tam se plnění musí stihnout právě v tento den. Stejně tak se neposouvá <b>doba</b>: nájem na rok skončí i v neděli.' },
      { t: 'svg', title: 'Příklad 1 (cvičení): lhůta 8 dnů, 1. den 21. 10. 2024', x: ZPN.calendarDiagram(), cap: 'Růžově je den události, který se do lhůty nepočítá. Lhůta má osm dnů (21. až 28. 10.), ale 28. 10. je státní svátek, a proto končí až v úterý 29. 10. 2024.' },
      { t: 'ex', src: 'Cvičení 2', x: '<b>Poznámky k příkladu 1:</b> Počítá-li se 21. 10. jako rozhodná skutečnost, lhůta začne 22. 10. a skončí 29. 10. – stejný výsledek. Verze 2021: 21. 10. 2021 čtvrtek, 28. 10. svátek → pátek 29. 10. 2021.' },
      { t: 'timeline', title: 'Příklad 2 (cvičení): doba 13 měsíců od 31. 1. 2024', items: [
        { when: '31. 1. 2024', h: 'Rozhodná skutečnost' },
        { when: '31. 2. 2025', h: 'Vypočtený konec', x: 'takový den není (§ 605 odst. 2)' },
        { when: 'Pá 28. 2. 2025', h: 'Skutečný konec', x: 'poslední den měsíce; u doby se víkend neposouvá' }
      ] },
      { t: 'ex', src: 'Cvičení 2', x: '<b>Poznámka k příkladu 2:</b> Verze 2021: konec 28. 2. 2022 (pondělí).' },
      { t: 'ex', src: 'Cvičení 2', x: '<b>Další příklady:</b> a) Lhůta 1 měsíc od 31. 3. → konec 30. 4. (v dubnu není 31.). b) Lhůta 1 a půl měsíce od 10. 1. 2024 → měsíc uplyne 10. 2., dalších 15 dnů (část měsíce naposled) 25. 2. To je neděle, lhůta proto končí v pondělí <b>26. 2. 2024</b>. c) Lhůta 2 týdny od úterý 5. 3. 2024 → úterý 19. 3. d) Doba 48 hodin začala 5. 3. ve 14:30 → skončí 7. 3. ve 14:30 (§ 608).' },
      { t: 'widget', name: 'lhuty', how: ['Zadej rozhodnou skutečnost (datum), délku lhůty a jednotku; nebo klikni na příklad ze skript.', 'Kroky: rozhodná skutečnost → začátek (den následující) → konec podle jednotky → posun při volném dnu → výsledek.', 'U měsíců lze přidat „polovinu měsíce“ (15 dnů, počítá se naposled); u hodin zadáš i čas.'], title: 'Kalkulačka lhůt (§ 605–608) krok za krokem', cap: 'Zadej rozhodnou skutečnost a délku lhůty; příklady ze skript jsou předvolby. Svátky jsou doplněny mimo podklady.' },
      { t: 'ul', items: [
        '<b>Procesní lhůty (správní právo procesní):</b> rozlišují se lhůty stanovené zákonem a lhůty stanovené orgánem; do běhu lhůty se nezapočítává den události.',
        'Lhůty podle týdnů/měsíců/let končí uplynutím dne shodného označení; připadne-li konec na So/Ne/svátek, je posledním dnem nejbližší příští pracovní den.',
        'Lhůta je zachována, když podání poslední den doručíš příslušnému úřadu nebo mu ho ten den pošleš <b>poštou</b>. Podání u nadřízeného úřadu stačí jen výjimečně, když ti v podání u příslušného úřadu bránily vážné důvody (§ 40 správního řádu).'
      ] }
    ] },
    { title: 'Právní domněnky a fikce', blocks: [
      { t: 'p', x: 'Některé věci se před soudem těžko dokazují. Zákon proto soudu předepíše, z čeho má vyjít. <b>Domněnka</b> říká: berme to tak, protože to tak obvykle je. <b>Fikce</b> říká: berme to tak, i když víme, že to tak není. U domněnky je ještě důležité, zda smíš dokázat opak. Většinou ano, a důkazní břemeno pak nese ten, kdo domněnce oponuje.' },
      { t: 'versus', title: 'Domněnka × fikce', x: 'Domněnky i fikce zákon používá tam, kde by bylo obtížné nebo zbytečné všechno dokazovat. Vyvratitelná domněnka („má se za to“) vychází z toho, co obvykle bývá pravda – manžel matky je otcem dítěte –, ale kdo tvrdí opak, může ho dokázat. Nevyvratitelná domněnka („platí, že“) také vychází z pravděpodobného stavu, důkaz opaku však zákon nepřipouští. Fikce („hledí se“, „považuje se“) jde ještě dál: zákon vědomě pracuje s něčím, o čem ví, že tak není, protože je to prakticky užitečné – kdo nemá bydliště, tomu se za bydliště považuje místo, kde žije.', cols: [
        { h: 'Vyvratitelná domněnka', items: ['signál: „má se za to“', 'přípustný důkaz opaku; skutečnost bývá obvykle taková', 'domněnka otcovství (manžel matky); příslušenství sdílí osud věci hlavní'] },
        { h: 'Nevyvratitelná domněnka', items: ['signál: „platí, že“', 'důkaz opaku není přípustný', 'rozvedení manželé si do 3 let společné jmění nerozdělí ani nepodají návrh soudu: platí, že byt mají napůl (§ 741)'] },
        { h: 'Právní fikce', items: ['signál: „hledí se“, „považuje se“', 'skutečnost neexistuje, přesto se z praktických důvodů přihlíží, jako by existovala', '§ 80 odst. 2: nemá-li člověk bydliště, považuje se za ně místo, kde žije'] }
      ] }
    ] },
    { title: 'Promlčení (§ 609 an.)', blocks: [
      { t: 'p', x: 'Po letech se ztrácejí doklady a svědci zapomínají, takže by soud těžko zjišťoval pravdu. Právo proto motivuje věřitele, aby svůj nárok uplatnil včas. Promlčený dluh nezmizí. Dlužník ho může dobrovolně zaplatit a peníze pak nedostane zpět. Pokud ale platit nechce, stačí mu u soudu namítnout promlčení a věřitel neuspěje. Všimni si, že aktivní musí být dlužník – soud ho na promlčení sám neupozorní.' },
      { t: 'def', term: 'Promlčení (§ 609)', x: 'Oslabení práva, které věřitel neuplatnil včas: právo dál existuje, ale dlužník může plnění odmítnout.', items: ['<b>promlčecí lhůta</b> je čas, ve kterém má věřitel právo uplatnit u soudu; promlčení nastane jejím marným uplynutím', 'nevynutitelný zbytek dluhu se označuje jako <b>naturální obligace</b>'] },
      { t: 'ol', items: [
        '<b>Námitka dlužníka:</b> soud k promlčení přihlédne <b>jen na námitku</b> osoby, které se týká (zpravidla žalovaný). Nenamítne-li, soud právo žalobci přizná.',
        '<b>Plnění z promlčeného dluhu</b> není bezdůvodným obohacením – kdo dobrovolně plnil, nemůže plnění požadovat zpět.',
        'Promlčují se <b>všechna majetková práva</b>, nestanoví-li zákon jinak; jiná práva jen tehdy, stanoví-li to zákon.'
      ] },
      { t: 'p', x: 'Obvykle běží dvě lhůty vedle sebe. <b>Subjektivní</b> závisí na tom, co oprávněný ví: začne, až může právo uplatnit a o rozhodných okolnostech se dozví nebo dozvědět měl a mohl. <b>Objektivní</b> na jeho vědomosti nezávisí a staré věci jednou uzavře. Příklad: podle smlouvy máš dostat podíl z prodeje obrazu, ale o prodeji se nedozvíš a nemáš jak to zjistit. Tříletá lhůta čeká, po deseti letech od splatnosti se ale právo promlčí i tak. Rozhoduje vždy lhůta, která skončí dřív.' },
      { t: 'nums', title: 'Promlčecí lhůty', items: [
        { n: '3', u: 'roky', x: 'obecná subjektivní lhůta (§ 629 odst. 1)' },
        { n: '10', u: 'let', x: 'objektivní lhůta od dospělosti (splatnosti) majetkového práva (§ 629 odst. 2)' },
        { n: '1–15', u: 'let', x: 'rozmezí, ve kterém si strany mohou lhůtu ujednat (§ 630)' },
        { n: '10', u: 'let', x: 'právo přiznané rozhodnutím (ode dne, kdy se mělo plnit) a uznaný dluh (od uznání)' }
      ] },
      { t: 'p', x: 'Volnost ujednání má dvě meze. K odchylné lhůtě v neprospěch slabší strany, například spotřebitele, se nepřihlíží. Zkrátit nelze ani lhůtu u práv z újmy na životě, zdraví či svobodě a u práv z úmyslného porušení povinnosti. Náhrada škody má vlastní objektivní lhůty, najdeš je v tématu <b>Odpovědnost za újmu a bezdůvodné obohacení</b>.' },
      { t: 'icons', title: 'Nepromlčují se (demonstrativně)', items: [
        { i: '🏠', h: 'Právo vlastnické' },
        { i: '👶', h: 'Právo na výživné', x: 'jednotlivé splátky ano' },
        { i: '✂️', h: 'Rozdělení společné věci' },
        { i: '🛤️', h: 'Zřízení nezbytné cesty' },
        { i: '🔓', h: 'Vykoupení reálného břemene' }
      ] },
      { t: 'versus', title: 'Stavění × nová lhůta', x: 'Obojí mění běh promlčecí lhůty, ale jinak. Stavění je pauza: jakmile věřitel podá žalobu a v řízení řádně pokračuje, nebo se strany dohodnou na mimosoudním jednání, lhůta neběží. Po odpadnutí překážky doběhne zbytek, nejméně však šest měsíců. Nová lhůta naopak začíná od nuly a je delší: když dlužník dluh uzná nebo ho přizná soud, promlčí se až za deset let. Samotná žaloba tedy novou lhůtu nespouští, tu přinese teprve rozhodnutí.', cols: [
        { h: 'Stavění', items: ['lhůta se zastaví a potom běží dál', 'žaloba a řádné pokračování v řízení (§ 648), dohoda o mimosoudním jednání (§ 647), trvání manželství (§ 646)', 'po překážce zbývá původní zbytek, nejméně 6 měsíců (§ 652)'] },
        { h: 'Nová lhůta', items: ['začíná běžet nová lhůta 10 let', 'uznání dluhu (§ 639), přiznání práva rozhodnutím (§ 640)', 'u uznání běží od uznání nebo od konce v něm slíbené doby, u rozhodnutí ode dne, kdy se mělo plnit'] }
      ] },
      { t: 'timeline', title: 'Příklad: půjčka splatná 15. 5. 2022', items: [
        { when: '15. 5. 2022', h: 'Splatnost dluhu', x: 'začíná běžet 3letá lhůta' },
        { when: 'Čt 15. 5. 2025', h: 'Konec promlčecí lhůty', x: '§ 605 odst. 2' },
        { when: '20. 5. 2025', h: 'Žaloba věřitele', x: 'dlužník namítne promlčení → žaloba zamítnuta; nenamítne → soud vyhoví' },
        { when: 'Po zaplacení', h: 'Dobrovolné plnění', x: 'dlužník nemůže peníze požadovat zpět' }
      ] },
      { t: 'ex', x: 'Strany ve smlouvě ujednaly promlčecí lhůtu 6 měsíců. To nejde, nejkratší dovolená je 1 rok. Použije se proto obecná tříletá.' },
      { t: 'warn', x: 'Přednáška říká, že po nenamítnutém promlčení je nárok „vymahatelný dalších 10 let“. Těch 10 let běží až z <b>rozhodnutí soudu</b>, který právo přiznal, ne z mlčení dlužníka.' }
    ] },
    { title: 'Prekluze', blocks: [
      { t: 'p', x: 'U některých práv nestačí, že se časem oslabí, po uplynutí lhůty mají zaniknout úplně. Důvodem je potřeba rychlé jistoty: když se většina spoluvlastníků rozhodne opravit střechu, nemůže čekat roky, zda to někdo nenapadne. Protože právo už neexistuje, soud k tomu přihlédne sám. Prekluze je výjimka, nastává jen tam, kde ji zákon výslovně stanoví.' },
      { t: 'def', term: 'Prekluze (§ 654)', x: '<b>Zánik samotného práva</b> tím, že nebylo vykonáno ve stanovené lhůtě.', items: ['nastává jen v případech, které zákon výslovně stanoví', 'soud k ní přihlédne <b>z úřední povinnosti</b>, tedy i bez námitky', 'lhůtě se říká prekluzivní nebo propadná'] },
      { t: 'p', x: 'Kdo plnil po zániku práva, zaplatil něco, co už nedlužil. Může to proto zpravidla žádat zpět jako <b>bezdůvodné obohacení</b>. Neplatí to ale pro toho, kdo věděl, že nic nedluží, a přesto zaplatil (§ 2997). Příkladem prekluzivní lhůty je šest týdnů na žalobu kvůli rušení držby (§ 1008) nebo třicet dnů, ve kterých se spoluvlastník může u soudu bránit rozhodnutí ostatních (§ 1128–1130).' },
      { t: 'timeline', title: 'Příklad: spoluvlastník, kterého se nikdo nezeptal', items: [
        { when: '1. 6. 2026', h: 'Havarijní oprava střechy', x: 'Anna s Borisem o ní rozhodnou hned, Cyrilovi nic neřeknou' },
        { when: '10. 6. 2026', h: 'Cyril se o opravě dozví', x: 'od této chvíle má 30 dnů na návrh soudu (§ 1128 odst. 3)' },
        { when: '10. 7. 2026', h: 'Konec lhůty', x: 'Cyrilovo právo podat návrh zaniká' },
        { when: '20. 7. 2026', h: 'Opožděný návrh', x: 'soud ho zamítne, i kdyby Anna s Borisem nic nenamítali' }
      ] },
      { t: 'ex', x: '<b>Reklamace není totéž.</b> Pepa koupil jako spotřebitel 10. 3. 2024 nový notebook. Dva roky od převzetí znamenají dobu, ve které se vada musí <b>projevit</b> (§ 2165), ne poslední den pro reklamaci. Projeví-li se vada 1. 3. 2026, může ji Pepa vytknout ještě v květnu 2026, jen by pak mohl hůř dokazovat, kdy se objevila. Projeví-li se poprvé až v květnu 2026, je pozdě.' },
      { t: 'warn', x: 'U věcí koupených od 1. 1. 2027 se dvouletá doba po odstranění vady <b>opravou</b> prodlužuje na <b>tři roky</b> od převzetí (§ 2165 odst. 4). Seminář ještě uvádí jen 24 měsíců.' }
    ] },
    { title: 'Promlčení × prekluze', blocks: [
      { t: 'p', x: 'Obě úpravy trestají nečinnost, ale různě přísně, a záměna je častou chybou. Pomůže jednoduchá otázka: existuje právo ještě po uplynutí doby? U promlčení ano, jen ho nelze proti vůli dlužníka vynutit. U prekluze ne. Z toho se dají odvodit všechny ostatní rozdíly – zda je nutná námitka a zda si věřitel smí nechat, co dostal opožděně.' },
      { t: 'svg', title: 'Co zbude po uplynutí doby', x: ZPN.promlceniDiagram(), cap: 'Každý řádek je jedna úprava, čas běží zleva doprava. Po promlčení právo trvá (čárkovaně), jen se dlužník může bránit námitkou. Po prekluzi právo zaniklo a soud k tomu přihlédne sám. Plnění po prekluzi se zpravidla vrací jako bezdůvodné obohacení, ne však tomu, kdo věděl, že nic nedluží, a přesto zaplatil (§ 2997).' },
      { t: 'versus', title: 'Promlčení × prekluze', x: 'Obě instituce dopadají na toho, kdo své právo dlouho neuplatňuje, ale s různou přísností. Promlčením právo nezanikne, jen se oslabí: dlužník může odmítnout plnit, pokud promlčení u soudu namítne; když nenamítne, soud věřiteli vyhoví, a když dlužník promlčený dluh dobrovolně zaplatí, nemůže peníze chtít zpět. Prekluzí právo zanikne úplně: soud k tomu přihlédne sám, i když to nikdo nenamítá, a kdo po ní omylem plnil, může zpravidla žádat vrácení. Promlčení tedy dává dlužníkovi možnost bránit se, prekluze rychle a definitivně uzavírá právní stav.', cols: [
        { h: 'Promlčení', items: ['Právo trvá, ztrácí vymahatelnost (naturální obligace).', 'Soud přihlíží jen na námitku dlužníka.', 'Co dlužník zaplatil po uplynutí lhůty, nemůže chtít zpět.', 'Obecně 3 roky, objektivně 10 let; lze ujednat 1–15 let.', 'Lhůta se může stavět, například po dobu soudního řízení.', 'Cíl: ochrana dlužníka a právní jistoty; věřitel nesmí být pasivní.'] },
        { h: 'Prekluze', items: ['Právo zaniká úplně.', 'Soud přihlíží z úřední povinnosti.', 'Omylem poskytnuté plnění je zpravidla bezdůvodné obohacení – vrací se.', 'Délku stanoví zákon u jednotlivých práv.', 'Pravidla o běhu promlčecí lhůty platí obdobně, i stavění (§ 654 odst. 2).', 'Cíl: rychlé a definitivní vyjasnění právního stavu.'] }
      ] },
      { t: 'tip', x: '<b>Promlčení</b>: dluh žije dál, ale dlužník se může bránit námitkou; když u soudu mlčí, prohraje. <b>Prekluze</b>: právo zaniklo a soud si toho všimne sám.' }
    ] }
  ],
  mistakes: [
    'Říkat, že promlčením právo zaniká – <b>nezaniká</b>, jen se stává nevymahatelným (naturální obligace). Zaniká až při prekluzi.',
    'Myslet si, že soud promlčení zohlední sám – <b>jen na námitku dlužníka</b>; prekluzi naopak z úřední povinnosti.',
    'Chybně počítat lhůtu od dne události – lhůta ve dnech začíná <b>dnem následujícím</b> (§ 605 odst. 1).',
    'Zapomenout posunout konec lhůty na pracovní den (§ 607) – a také si všimnout státních svátků (28. 10.!).',
    'Zaměnit 15 dnů (polovina měsíce) a 14 dnů, nebo zapomenout, že část měsíce se počítá <b>naposled</b>.',
    'Tvrdit, že lhůta 48 hodin = 2 dny. Podle § 608 se počítá od okamžiku do okamžiku.',
    'Zaměnit subjektivní (3 roky, záleží na vědomosti) a objektivní (10 let, na vědomosti nezáleží) promlčecí lhůtu.',
    'Myslet si, že žaloba spustí novou promlčecí lhůtu. Po dobu řízení lhůta jen <b>neběží</b>; novou desetiletou přinese uznání dluhu nebo rozhodnutí.',
    'Brát dva roky u reklamace jako poslední den pro reklamaci. Je to doba, ve které se vada musí projevit.',
    'Zaměnit vyvratitelnou domněnku („má se za to“), nevyvratitelnou („platí“) a fikci („hledí se“).'
  ],
  qa: [
    { q: 'Co je doba a co lhůta?', a: '<b>Doba</b> – časový úsek, jehož uplynutím právo nebo povinnost zaniká bez dalšího. <b>Lhůta</b> – časový úsek k uplatnění práva u druhé strany, u soudu či jiného orgánu; pořádková, promlčecí, prekluzivní.' },
    { q: 'Jak se podle OZ počítá lhůta určená podle dnů a podle měsíců?', a: 'Ve dnech počíná dnem následujícím po rozhodné skutečnosti (§ 605 odst. 1). U týdnů, měsíců a let připadá konec na den, který se pojmenováním nebo číslem shoduje se dnem rozhodné skutečnosti; není-li takový den v posledním měsíci, na poslední den měsíce (§ 605 odst. 2). Konec na sobotu, neděli či svátek se posouvá na nejbližší následující pracovní den (§ 607).' },
    { q: 'Lhůta 8 dnů, prvním dnem je 21. 10. 2024. Kdy končí?', a: 'Dny 21.–28. 10. 2024 – konec by byl pondělí 28. 10., ale to je státní svátek, proto podle § 607 končí lhůta v <b>úterý 29. 10. 2024</b>.' },
    { q: 'Doba 13 měsíců začala 31. 1. 2024. Kdy uplyne?', a: 'Konec by připadl na 31. 2. 2025, takový den není → poslední den měsíce, tedy <b>28. 2. 2025</b> (pátek).' },
    { q: 'Co znamená polovina a střed měsíce? A lhůta „2 měsíce a polovina měsíce“?', a: 'Polovina měsíce = 15 dnů, střed měsíce = 15. den (§ 606 odst. 1). Při kombinaci měsíců a části měsíce se část měsíce počítá naposled (odst. 2): nejprve 2 celé měsíce, pak 15 dnů.' },
    { q: 'Jak se počítá lhůta 48 hodin?', a: 'Podle § 608 od okamžiku, kdy začne, do okamžiku, kdy skončí; nejde o lhůtu dvou dnů (nezkracuje se na půlnoc).' },
    { q: 'Rozlište vyvratitelnou domněnku, nevyvratitelnou domněnku a fikci.', a: 'Vyvratitelná („má se za to“) – lze důkazem opaku vyvrátit. Nevyvratitelná („platí“) – opak nelze dokazovat. Fikce („hledí se“, „považuje se“) – víme, že skutečnost neexistuje, přesto se jí z praktických důvodů přiznávají účinky (např. bydliště tam, kde člověk žije, nemá-li bydliště).' },
    { q: 'Co je promlčení a jaké má účinky?', a: 'Oslabení práva, které nebylo uplatněno v promlčecí lhůtě. Právo nezaniká, ale dlužník může plnění odmítnout (zbývá naturální obligace). Soud přihlédne jen na námitku dlužníka. Co dlužník po promlčení zaplatil, nemůže chtít zpět.' },
    { q: 'Jak dlouhá je promlčecí lhůta a lze ji změnit?', a: 'Obecně 3 roky od chvíle, kdy bylo možné právo uplatnit a oprávněný o rozhodných okolnostech věděl nebo vědět měl a mohl (subjektivní), nejpozději 10 let od dospělosti práva (objektivní). Ujednat lze 1 až 15 let. Ujednání v neprospěch slabší strany se nepoužije; lhůtu nelze zkrátit ani u újmy na životě, zdraví a svobodě nebo u úmyslného porušení povinnosti.' },
    { q: 'Co udělá s promlčecí lhůtou žaloba a co uznání dluhu?', a: 'Po podání žaloby lhůta neběží, pokud věřitel v řízení řádně pokračuje (stavění, § 648). Uznáním dluhu začne běžet nová desetiletá lhůta (§ 639), stejně tak po přiznání práva rozhodnutím ode dne, kdy se mělo plnit (§ 640).' },
    { q: 'Které právo se nepromlčuje?', a: 'Např. právo vlastnické, právo na výživné (splátky ano), právo domáhat se rozdělení společné věci, právo požadovat zřízení nezbytné cesty, právo na vykoupení reálného břemene.' },
    { q: 'Čím se liší promlčení od prekluze?', a: 'Promlčení: právo trvá, soud přihlíží jen k námitce, zaplacené nelze žádat zpět. Prekluze: právo zaniká, ale jen v případech výslovně stanovených zákonem, a soud přihlíží sám. Kdo po prekluzi omylem plnil, může zpravidla žádat vrácení jako bezdůvodné obohacení.' },
    { q: 'Na notebooku koupeném před 26 měsíci se projeví vada. Může ji spotřebitel reklamovat?', a: 'Záleží, kdy se vada projevila. Musí to být do 2 let od převzetí (§ 2165); vytknout ji pak lze i později. Projevila-li se poprvé až po 26 měsících, běžná doba už uplynula. U věcí koupených od 1. 1. 2027 činí doba 3 roky, byla-li vada dříve odstraněna opravou.' },
    { q: 'Pepa dluží Frantovi 10 000 Kč splatných 1. 3. 2021. Franta podal žalobu až 10. 5. 2025. Pepa promlčení nenamítl. Rozhodne soud ve prospěch Franty?', a: 'Ano. Obecná 3letá promlčecí lhůta skončila v březnu 2024, ale soud k promlčení přihlédne <b>jen na námitku dlužníka</b>; ta nebyla vznesena, proto soud žalobě vyhoví. Kdyby Pepa promlčení namítl, žaloba by byla zamítnuta.' },
    { q: 'Pepa po promlčení dobrovolně zaplatil dluh. Může peníze požadovat zpět?', a: 'Ne. Plnění z promlčeného dluhu není bezdůvodným obohacením (naturální obligace). Jinak je tomu u prekluze: kdo omylem splnil právo, které už zaniklo, může zpravidla žádat vrácení.' }
  ]
});
