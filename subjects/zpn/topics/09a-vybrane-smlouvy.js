registerTopic({
  id: 'vybrane-smlouvy', order: 11, sem: [3], icon: '📝', title: 'Vybrané smlouvy: kupní, o dílo, nájem, darování, směna', src: 'podklady', lec: [6], where: 'Cvičení 3 (3. seminář 4. 11. 2024, III. seminář) + přednáška Mgr. Reichert (vlastnictví, smlouvy, katastr) + vzorové smlouvy a formulář návrhu na vklad',
  summary: 'Nominátní smlouvy z NOZ: kupní (vady, vedlejší ujednání, koupě nemovitosti a vklad do katastru), o dílo, nájem (obecný, bytu, prostoru sloužícího podnikání), pacht, darování, směna, půjčka a výpůjčka. Doplněno vzorovými smlouvami a návrhem na vklad.',
  vocab: [
    {w:'Nebezpečí škody',x:'Kdo nese ztrátu, když se věc náhodou zničí. Shoří-li auto po přechodu nebezpečí, kupující ho přesto musí zaplatit.'},
    {w:'Věc určená jednotlivě × druhově', s: 'Kupní smlouva',x:'Tohle konkrétní kolo × deset kilo brambor.'},
    {w:'Zastupitelná × nezuživatelná věc',x:'Dá se nahradit stejnou (peníze, mouka) × používáním se nespotřebuje (kolo, kniha).'},
    {w:'Vada věci',x:'Věc nemá ujednané nebo zákonem stanovené vlastnosti (jakost, množství, provedení) nebo byla dodána jiná věc.'},
    {w:'Záruka za jakost',x:'Dobrovolný slib prodávajícího nebo výrobce nad rámec zákona, že věc bude po určitou dobu v pořádku.'},
    {w:'Zhotovitel × objednatel',x:'Zhotovitel provede dílo na svůj náklad a nebezpečí; objednatel dílo převezme a zaplatí cenu.'},
    {w:'Pronajímatel × nájemce',x:'Pronajímatel přenechá věc k dočasnému užívání; nájemce platí nájemné. Pacht navíc zahrnuje požívání (výnosy) věci.'},
    {w:'Podnájem',x:'Nájemce dá byt nebo jeho část do užívání třetí osobě, obvykle se souhlasem pronajímatele.'},
    {w:'Vklad do katastru',x:'Zápis, kterým vlastnictví nemovitosti přechází na kupujícího; účinky má zpětně od doručení návrhu.'},
    {w:'Plomba',x:'Značka v katastru, že se u nemovitosti právě něco zapisuje.'}
  ],
  key: [
    '<b>Kupní smlouva</b> (§ 2079–2183): odevzdat věc a umožnit nabýt vlastnictví × převzít a zaplatit cenu; nebezpečí škody u movité věci přechází <b>převzetím</b>; u nemovitosti písemně + vklad do katastru.',
    '<b>Vady u spotřebitele</b>: vytknout lze vadu, která se projeví do <b>2 let</b>, do <b>1 roku</b> se má za to, že tu byla od začátku; po opravě 3 roky (smlouvy od 1. 1. 2027). Nejdřív oprava, nebo nová věc, teprve pak sleva či odstoupení. <b>Mimo spotřebitele</b> záleží na tom, zda jde o podstatné, nebo nepodstatné porušení.',
    '<b>Vedlejší ujednání</b> (§ 2132–2157) jsou dobrovolná: <b>prodávajícího</b> chrání výhrada vlastnictví, zpětná koupě a výhrada lepšího kupce, <b>kupujícího</b> zpětný prodej a koupě na zkoušku, <b>zájemce</b> předkupní právo; cenová doložka dělí riziko zdražení.',
    '<b>Smlouva o dílo</b> (§ 2586 an.): zhotovitel na svůj náklad a nebezpečí × objednatel převezme a zaplatí; dílo je provedeno, je-li <b>dokončeno a předáno</b>; skryté vady stavby oznámit bez zbytečného odkladu, nejpozději do 5 let.',
    '<b>Nájem</b> (§ 2201 an.): dočasné užívání za nájemné; výpověď nájmu na dobu neurčitou 1 měsíc (movitá) / 3 měsíce (nemovitá); <b>byt</b> § 2235–2301 (písemně, faktický nájem po 3 letech), <b>nebytový prostor</b> § 2302–2315.',
    '<b>Pacht</b> (§ 2332 an.): užívání i požívání věci; výpověď pachtu na dobu neurčitou 6 měsíců (pole a les 12 měsíců) ke konci pachtovního roku.',
    '<b>Darování</b> (§ 2055 an.): bezúplatně; písemně u věcí zapsaných ve veřejném seznamu; odvolání pro hrubý nevděk (1 rok) a nezaviněnou nouzi dárce.',
    '<b>Koupě nemovitosti</b>: prověřit list vlastnictví → písemná smlouva s ověřenými podpisy → úschova ceny → návrh na vklad (2 000 Kč) → vlastnictví vkladem zpětně k doručení návrhu → uvolnění ceny z úschovy.'
  ],
  sections: [
    { title: 'Kupní smlouva: základ', blocks: [
      { t: 'p', x: 'Kupní smlouva je nejčastější smluvní typ v každodenním životě i v podnikání – slouží k úplatnému převodu vlastnického práva k věci. Občanský zákoník ji upravuje jednotně pro podnikatele i běžné občany.' },
      { t: 'def', term: 'Kupní smlouva (§ 2079)', x: '<b>Prodávající</b> odevzdá kupujícímu věc a umožní mu nabýt vlastnické právo, <b>kupující</b> věc převezme a zaplatí kupní cenu.', items: ['neplyne-li ze smlouvy nebo zvyklostí něco jiného, plní strany současně', 'předmětem je <b>věc</b> (vlastnické právo k věci), ne činnost – úplatná činnost je smlouva příkazního typu, pracovní apod.', 'jedna úprava pro podnikatele i nepodnikatele (§ 2079–2183)'] },
      { t: 'ul', items: [
        '<b>Rozsah úpravy:</b> obecná ustanovení o koupi; koupě movité věci; koupě nemovité věci; vedlejší ujednání; zvláštní ustanovení o prodeji zboží v obchodě; zvláštní ustanovení o koupi závodu.',
        '<b>Podstatné náležitosti:</b> označení stran, dostatečně určité označení předmětu a vůle prodávajícího předmět odevzdat a převést vlastnictví × vůle kupujícího převzít a zaplatit dohodnutou cenu.'
      ] },
      { t: 'table', head: ['Téma', 'Pravidlo'], rows: [
        ['Kupní cena', 'nemusí být ujednána předem – stačí <b>způsob jejího určení</b> (znalecký posudek, cena obvyklá); nebyla-li určena, platí cena, za niž se týž nebo srovnatelný předmět obvykle prodává (§ 2085 an.)'],
        ['Jakost, množství, provedení', 'dle ujednání; jinak vhodné pro účel patrný ze smlouvy, jinak pro účel obvyklý; podle smluveného vzorku; přibližné množství – odchylka nejvýše 5 %'],
        ['Náklady', 'odevzdání v místě plnění nese prodávající, převzetí kupující'],
        ['Doba plnění', 'běží ode dne účinnosti smlouvy; dodá-li prodávající větší množství, smlouva je uzavřena i na přebytek, ledaže ho kupující bez zbytečného odkladu odmítl'],
        ['Povinnosti prodávajícího', 'odevzdat věc s doklady a umožnit nabytí vlastnictví; povinnost splní, umožní-li kupujícímu nakládat s věcí v místě plnění a včas mu to oznámí; upozorní na vady, o nichž ví'],
        ['Povinnosti kupujícího', 'zaplatit cenu a převzít věc; nemusí platit, dokud si nemohl věc prohlédnout (ledaže předání prohlídku vylučuje)'],
        ['Prodlení kupujícího', 'prodávající musí věc uchovat a má právo ji zadržet, dokud kupující neuhradí účelně vynaložené náklady'],
        ['<b>Nebezpečí škody</b> (kdo nese ztrátu, když se věc náhodou zničí)', 'u <b>movité</b> věci přechází <b>převzetím</b>, i když ji kupující bezdůvodně nepřevezme (§ 2121); u <b>nemovité</b> v době ujednané pro převzetí (§ 2130). Jinak platí obecné pravidlo: s nabytím vlastnictví (§ 2082)'],
        ['Koupě movité věci (§ 2085)', 'každá koupě, jejímž předmětem není nemovitá věc; koupě součásti nemovité věci k oddělení (plody, materiál); dodání spotřebního zboží, které je nutné sestavit nebo vytvořit; dodání věci, která se teprve vyrobí'],
        ['Přechod vlastnictví', '<b>konkrétní věc</b> (toto kolo): účinností smlouvy, není-li ujednáno jinak (§ 1099); <b>věc určená druhem</b> (deset kilo brambor): nejdřív jejím oddělením od ostatních (§ 1101); věc ve veřejném seznamu: zápisem'],
        ['Forma', 'movité věci i ústně (písemně je vhodné pro jistotu); <b>nemovitost</b> vždy písemně, podpisy všech stran na téže listině, písemně i změna a zrušení smlouvy']
      ] },
      { t: 'ex', x: 'Firma koupí od jiné firmy ojeté auto, zaplatí a domluví se, že si ho vyzvedne v pátek. Ve čtvrtek auto bez cizí viny shoří. Firma už je vlastníkem, protože vlastnictví ke konkrétní věci přešlo smlouvou, ale nebezpečí škody nese ještě prodávající. Kdyby auto shořelo v sobotu, po převzetí, kupující by ho musel zaplatit, i kdyby si prodávající vyhradil vlastnictví.' },
      { t: 'p', x: '<b>Koupě nemovité věci:</b> nemá-li pozemek výměru uvedenou ve smlouvě, může kupující žádat přiměřenou slevu (není-li výměra ani ve veřejném seznamu, jen bylo-li to ujednáno). <b>Skrytou vadu stavby</b> musí kupující vytknout bez zbytečného odkladu poté, co ji mohl zjistit, a nejpozději do <b>pěti let od nabytí</b> (§ 2129). Pět let je tedy krajní mez, ne čas na rozmyšlenou. Pozdní vytčení vadí, jen když ho prodávající namítne a o vadě sám nevěděl. Je-li kupující spotřebitel a vada se projeví do dvou let, má se za to, že tu byla už při přechodu nebezpečí škody.' },
      { t: 'p', x: '<b>Prodej spotřebiteli v obchodě</b> (§ 2160): vlastnictví kupující nabývá převzetím věci, v samoobsluze <b>zaplacením</b>. Do té doby může zboží vrátit do regálu. Objednané zboží je odevzdáno, až ho předá dopravce, kterého prodejce nabídl (§ 2159).' },
      { t: 'warn', x: 'Přednáška uvádí jen obecné pravidlo, že nebezpečí škody přechází <b>s vlastnictvím</b> (§ 2082). Pro koupi movité věci má ale zákon zvláštní pravidlo a rozhoduje <b>převzetí</b> (§ 2121).' }
    ] },
    { title: 'Vady a záruka', blocks: [
      { t: 'p', x: 'Koupená věc nemusí být taková, jak bylo slíbeno. Zákon pak dává kupujícímu <b>práva z vadného plnění</b>: může chtít nápravu, slevu, nebo peníze zpět. Nejdřív si ale vždy polož otázku, <b>kdo kupuje</b>. Kupuje-li spotřebitel od podnikatele, má silnější ochranu podle § 2158–2174. Koupě mezi dvěma podnikateli nebo dvěma sousedy se řídí obecnými pravidly (§ 2099–2112). Obě úpravy mají jiné lhůty i jiné pořadí práv, proto je nemíchej.' },
      { t: 'def', term: 'Vada věci (§ 2099)', x: 'Věc nemá ujednané množství, jakost nebo provedení, a nebyly-li ujednány, nehodí se k účelu ze smlouvy či k účelu obvyklému.', items: ['vadou je i dodání <b>jiné věci</b> a vady dokladů nutných k užívání', 'rozhoduje, zda tu vada byla <b>při přechodu nebezpečí škody</b>, i když se projeví později', 'vadou není menší počet kusů, přiznal-li ho prodávající v dokladu o předání: zbytek prostě ještě dluží'] },
      { t: 'p', x: '<b>Obecná pravidla (ne pro spotřebitele).</b> Kupující musí věc prohlédnout a vadu oznámit bez zbytečného odkladu, skrytou nejpozději do <b>dvou let</b> od odevzdání; u pozdního oznámení mu soud právo nepřizná, pokud to prodávající namítne (§ 2112). Co může chtít, záleží na tom, jak vážná vada je.' },
      { t: 'versus', title: 'Podstatné × nepodstatné porušení smlouvy', x: 'Podstatné je takové porušení, kvůli kterému by kupující smlouvu vůbec neuzavřel, a prodávající to věděl nebo musel vědět. Kupující si pak vybírá ze všech práv včetně odstoupení. U nepodstatného porušení musí nejdřív dát prodávajícímu šanci vadu odstranit, nebo se spokojit se slevou; odstoupit může, až když náprava včas nepřijde. Příklad: firma koupí od jiné firmy tiskárnu, která vůbec netiskne – porušení je podstatné. Má-li jen poškrábaný kryt, je nepodstatné.', cols: [
        { h: 'Podstatné porušení (§ 2106)', items: ['nová věc, oprava, přiměřená sleva, nebo odstoupení', 'vybírá kupující', 'volbu sdělí při oznámení vady nebo hned po něm; měnit ji bez souhlasu prodávajícího zásadně nemůže'] },
        { h: 'Nepodstatné porušení (§ 2107)', items: ['odstranění vady, nebo přiměřená sleva', 'způsob odstranění vybírá prodávající', 'neodstraní-li vadu včas nebo to odmítne: sleva, nebo odstoupení'] }
      ] },
      { t: 'def', term: 'Práva spotřebitele z vad (§ 2161–2174)', x: 'Platí, když spotřebitel kupuje hmotnou movitou věc od podnikatele.', items: ['<b>2 roky</b> od převzetí: v této době se vada musí projevit, aby ji šlo vytknout', '<b>1. rok</b>: projeví-li se vada do roka, má se za to, že tu byla už při převzetí, a opak dokazuje prodejce; později dokazuje kupující', '<b>nejdřív náprava</b>: kupující si vybere <b>opravu, nebo novou věc</b>, ledaže je zvolený způsob nemožný nebo nepřiměřeně nákladný', '<b>pak sleva, nebo odstoupení</b>: když prodejce vadu odmítne či neodstraní, vada se opakuje nebo je podstatným porušením smlouvy; pro nevýznamnou vadu odstoupit nelze', 'reklamace se vyřizuje do <b>30 dnů</b>, není-li dohodnuta delší doba; po jejich marném uplynutí lze žádat slevu, nebo odstoupit'] },
      { t: 'p', x: 'U smluv uzavřených <b>od 1. 1. 2027</b> se opravou prodlužuje doba z dvou na <b>tři roky</b> od převzetí (§ 2165 odst. 4). Má to motivovat k opravám místo vyhazování a prodejce na to musí při reklamaci upozornit. U <b>použité věci</b> lze dobu zkrátit až na rok; první opravou se takto zkrácená doba prodlouží o rok. Doba, po kterou věc kvůli oprávněné reklamaci nemůžeš používat, se do lhůt nepočítá.' },
      { t: 'ex', x: 'Student převzal nový notebook 10. ledna 2027. V březnu 2028 přestane svítit displej. Dva roky ještě neuplynuly, takže vadu vytknout může. Rok už ale uplynul, a proto musí doložit, že displej byl vadný už při převzetí. Vybere si opravu. Protože byla vada odstraněna opravou, může další vady vytýkat do tří let od převzetí, tedy do ledna 2030 (a o dobu opravy déle).' },
      { t: 'def', term: 'Záruka za jakost (§ 2113)', x: 'Dobrovolný slib nad rámec zákonných práv: prodávající nebo výrobce prohlásí, že věc po určitou dobu bude mít dané vlastnosti, a jinak vrátí peníze, vymění ji nebo opraví.', items: ['vznikne i slibem v reklamě („záruka 5 let“)', 'nekryje vadu, kterou po předání způsobila vnější událost (upuštění na zem)', 'zákonná práva z vad platí i bez ní a záruka je nemůže zkrátit'] },
      { t: 'warn', x: 'Přednášky vycházejí ze staršího znění: domněnka vady jen <b>6 měsíců</b>, výměna věci před opravou a záruka vznikající už uvedením doby použitelnosti na obalu. Dnes platí <b>1 rok</b>, volba mezi opravou a novou věcí a záruka jen na základě prohlášení.' }
    ] },
    { title: 'Vedlejší ujednání v kupní smlouvě', blocks: [
      { t: 'p', x: 'Kupní smlouva platí i bez vedlejších ujednání. Strany je přidávají, když chtějí některé riziko přesunout na druhého nebo si nechat zadní vrátka. Prodejce na splátky se například bojí, že zákazník přestane platit, a proto si ponechá vlastnictví až do poslední splátky. Kdo prodává rodinný obraz jen z nouze, může chtít právo koupit ho zpět. Platí jen to, na čem se strany opravdu dohodly. Zákon (§ 2132–2157) pak doplňuje hlavně lhůty pro případ, že na ně zapomněly.' },
      { t: 'table', head: ['Ujednání', 'K čemu je', 'Na co si dát pozor'], rows: [
        ['<b>Výhrada vlastnického práva</b> (§ 2132–2134)', 'chrání prodávajícího. Televize na splátky patří prodejci, dokud nezaplatíš <b>celou cenu</b>', 'riziko, že se věc zničí, neseš už <b>od převzetí</b>. Proti tvým věřitelům výhrada platí, jen má-li formu veřejné listiny nebo písemnou s ověřenými podpisy; u věci ve veřejném seznamu musí být zapsaná'],
        ['<b>Zpětná koupě</b> (§ 2135–2138)', 'chrání prodávajícího. Prodáš rodinný obraz, ale na požádání ti ho kupující musí za kupní cenu <b>vrátit</b>', 'bez ujednané lhůty 3 roky (movitá věc) / 10 let (nemovitá); zavazuje i dědice'],
        ['<b>Zpětný prodej</b> (§ 2139)', 'chrání kupujícího. Knihkupec si ujedná, že dodavatel neprodané knihy <b>vezme zpět</b>', 'platí obdobně pravidla zpětné koupě'],
        ['<b>Předkupní právo</b> (§ 2140–2149)', 'chrání toho, kdo má o věc zájem. Až soused najde kupce na pole, musí ho za stejných podmínek <b>nejdřív nabídnout tobě</b>', 'zaplatit musíš v ujednané lhůtě, jinak do 8 dnů (movitá) / 3 měsíců (nemovitá) od nabídky, jinak právo zanikne. Nabídka nemovitosti musí být písemná. Nového vlastníka právo váže, je-li sjednáno jako věcné'],
        ['<b>Koupě na zkoušku</b> (§ 2150–2151)', 'chrání kupujícího. Matraci si vyzkoušíš a koupě platí, jen když ji <b>schválíš</b>', 'bez ujednání 3 dny (movitá) / 1 rok (nemovitá). Máš-li věc u sebe a včas ji neodmítneš, <b>je schválená</b>; nemáš-li ji, mlčení znamená opak'],
        ['<b>Výhrada lepšího kupce</b> (§ 2152–2153)', 'chrání prodávajícího. Prodá ti auto, ale může dát přednost <b>výhodnějšímu zájemci</b>, který se přihlásí včas', '3 dny (movitá) / 1 rok (nemovitá) od uzavření smlouvy. Kdo je lepší, rozhoduje prodávající, klidně i při nižší ceně'],
        ['<b>Cenová doložka</b> (§ 2154–2156)', 'dělí riziko zdražení. Cena stroje se <b>upraví</b>, když do dodání zdraží ocel', 'vychází se z výrobních nákladů; právo je nutné uplatnit bez zbytečného odkladu po dodání']
      ] },
      { t: 'tip', x: 'Zpětná koupě × předkupní právo: u zpětné koupě si o věc řekneš sám, kdy chceš. Předkupní právo čeká, až se vlastník rozhodne prodávat.' }
    ] },
    { title: 'Koupě nemovitosti: katastr a vklad', blocks: [
      { t: 'p', x: 'U koupě rohlíku se zaplacení a předání stane v jednu chvíli. U bytu ne: smlouvu podepíšeš v pondělí, ale vlastníkem jsi, až když vlastnictví zapíše katastrální úřad. Mezitím hrozí riziko oběma stranám. Kupující by mohl zaplatit a byt nezískat, prodávající by mohl převést byt a peníze nedostat. Proto cenu po tu dobu drží někdo třetí v úschově a uvolní ji až po zápisu.' },
      { t: 'svg', title: 'Koupě nemovitosti krok za krokem', x: ZPN.koupeNemovitosti(), cap: 'Šest kroků zleva doprava. Cena čeká v úschově (3) a prodávající ji dostane, až když je splněno, co si strany ujednaly, obvykle po vkladu. Šipka pod kroky 4 a 5: úřad vklad povolí nejdřív po 20 dnech, jeho účinky se ale vracejí k okamžiku, kdy návrh úřadu došel.' },
      { t: 'def', term: 'Katastr nemovitostí', x: 'Veřejný seznam k evidenci nemovitých věcí na území ČR a právních vztahů k nim.', items: ['eviduje soupis, popis, geometrické zobrazení a polohu nemovitostí podle katastrálních území', 'vedou ho správní orgány: ČÚZK (ústřední správní úřad), zeměměřický úřad, zeměměřické a katastrální inspektoráty a katastrální úřady', 'zákon č. 256/2013 Sb. o katastru nemovitostí a prováděcí vyhlášky (357/2013, 358/2013; vzor formuláře návrhu: 359/2013 Sb.)'] },
      { t: 'table', head: ['Zásada katastru', 'Obsah'], rows: [
        ['Materiální publicita', 'má se za to, že zápis odpovídá skutečnosti, ale opak lze prokázat (§ 980). Kdo koupí za úplatu a v dobré víře od zapsané osoby, je chráněn, i když zapsaný prodávající vlastníkem nebyl (§ 984). Skutečný vlastník se brání poznámkou spornosti'],
        ['Intabulační', 'při převodu vzniká vlastnictví až <b>vkladem</b> do katastru, ne podpisem smlouvy'],
        ['Priority', 'kdo dřív přijde: pořadí určuje okamžik doručení návrhu (den, hodina a minuta). K tomuto okamžiku také působí povolený vklad zpětně (§ 10)'],
        ['Dispoziční (návrhová)', 'vkladové řízení se zahajuje na návrh, který lze podat i elektronicky; návrhem je i rozhodnutí, které úřadu pošle soud nebo exekutor'],
        ['Legality', 'úřad zkoumá jen to, co mu ukládá katastrální zákon (§ 17), např. podpisy, určitost a oprávnění nakládat s věcí. Neřídí se tím, zda je cena výhodná'],
        ['Formální publicity', 'co je zapsáno, je veřejně přístupné (nově i ceny nemovitostí)']
      ] },
      { t: 'ul', items: [
        '<b>Převod</b> (koupě, dar) i <b>přechod</b> (dědění, dražba, rozhodnutí soudu) se dnes zapisují <b>vkladem</b> (§ 11). Rozdíl je v tom, že u převodu vlastnictví vkladem teprve vzniká, kdežto dědic je vlastníkem už smrtí zůstavitele a vklad to jen zachytí.',
        '<b>Poplatek</b> za návrh na vklad je 2 000 Kč, při použití elektronického formuláře 1 600 Kč. Pošle-li listinu soud nebo exekutor, neplatí se.',
        '<b>Průběh:</b> úřad vyznačí plombu, informuje vlastníka a vklad povolí nejdříve po 20 dnech. Ta doba chrání vlastníka před podvodným převodem. Podpisy na smlouvě mají být úředně ověřené; jinak se jejich pravost musí prokázat do 30 dnů od podání návrhu (§ 7).',
        '<b>Nezapisují se</b> např. podzemní a dočasné stavby (vinné sklepy); budova je nadzemní stavba prostorově soustředěná, navenek převážně uzavřená obvodovými stěnami a střešní konstrukcí.',
        'Zásada <b>superficies solo cedit</b> (§ 506): stavba je součástí pozemku, kromě dočasných staveb; stroj (montážní linka) není součástí pozemku.'
      ] },
      { t: 'p', x: '<b>Vzorová kupní smlouva k nemovitosti – části:</b>' },
      { t: 'ul', items: [
        'hlavička: označení smluvních stran',
        'I. Předmět převodu – definice předmětu koupě a označení nemovitých věcí podle katastrálního zákona',
        'II. Prohlášení k předmětu převodu (jeden vlastník × více, SJM, rozestavěná budova, věcná břemena…)',
        'III. Kupní cena – výše a způsob zaplacení',
        'IV. Převzetí nemovité věci',
        'V. Další prohlášení a závazky stran (vůči závazkům, břemenům, dluhům, bydlišti)',
        'VI. Vklad do katastru – prohlášení k podmínkám podání návrhu',
        'VII. Trvání smlouvy, odstoupení, smluvní pokuty',
        'VIII. Závěrečná ustanovení'
      ] },
      { t: 'table', head: ['Část formuláře návrhu na vklad (§ 14 zák. 256/2013 Sb.)', 'Co obsahuje'], rows: [
        ['I. Účastníci řízení', 'fyzické osoby (jméno, rodné číslo, adresy, zástupce, podpis) a právnické osoby (název, IČO, sídlo, ID datové schránky, jednající osoba)'],
        ['II. Označení práv', 'II.A práva ke stavbám a pozemkům; II.B jednotky podle zákona o vlastnictví bytů; II.C jednotky podle občanského zákoníku'],
        ['III. Sdělení pro katastrální úřad', 'volitelné kontaktní údaje (i pro informaci o zaplombování); žádost o zápis poznámek (např. výhrada přednostního pořadí, závazek nezajistit zástavním právem v lepším pořadí)'],
        ['IV. Listy formuláře', 'počet samostatných listů jednotlivých částí'],
        ['V. Přílohy', 'stručný název a počet příloh (smlouva, plná moc…)']
      ] },
      { t: 'ex', src: 'Cvičení 3', x: '<b>Modelové řešení – koupě bytu za 6,5 mil. Kč</b> (zadání III. semináře): prodávající chce peníze hned na svůj účet, žije v manželství, na LV je zástavní právo banky a byt užívá nájemce.', items: [
        '<b>Prověření:</b> list vlastnictví v nahlížení do katastru (vlastník, zástavy, plomby, věcná břemena). Zápis do katastru není „formalita“ – vlastníkem se kupující stane až vkladem.',
        '<b>Smlouva:</b> písemná, podpisy na téže listině, úředně ověřené pro katastr; nemovitost přesně označená podle katastru (parcela, LV, katastrální území).',
        '<b>Cena:</b> neplatit předem na účet prodávajícího, ale do <b>úschovy</b> (advokátní, notářské, bankovní) s uvolněním <b>až po povolení vkladu</b>. Samotné podání návrhu nestačí, protože úřad ho může zamítnout. Část ceny se použije na výmaz zástavy banky – vzor smlouvy dává kupujícímu právo odstoupit, pokud zástava není vymazána do 60 dnů.',
        '<b>Rizika:</b> manželství prodávajícího (SJM – nutný souhlas manžela <b>(doplněno)</b>), zástavní právo banky (výmaz, přípis banky o zůstatku úvěru), nájem (při změně vlastníka přechází práva a povinnosti z nájmu na nového vlastníka; prohlášení o nájemních vztazích do smlouvy).',
        '<b>Vklad:</b> návrh se podepisuje současně se smlouvou; poplatek 2 000 Kč (elektronický formulář 1 600 Kč); účinky zpětně k okamžiku doručení návrhu.',
        '<b>Závěr:</b> pokud prodávající odmítne úschovu a trvá na platbě před podáním návrhu, smlouvu <b>nepodepsat</b>. Bezpečná je jen platba přes úschovu, uvolněná po vkladu.'
      ] },
      { t: 'ex', src: 'Cvičení 3', x: '<b>Navazující úkol – darování bytu rodičů dceři</b> s doživotním bydlením a ochranou před prodejem:', items: [
        'darovací smlouva písemně (věc zapsaná ve veřejném seznamu, § 2057), vklad do katastru',
        'rodiče zůstanou chráněni <b>služebností bytu</b> (doživotní užívání) a ujednáním o <b>zákazu zcizení a zatížení</b>; obojí lze zapsat do katastru, jinak nepůsobí vůči třetím osobám',
        'daňové souvislosti ze zadání jsou mimo podklady <b>(doplněno)</b> – ověř v zákoně o daních z příjmů'
      ] }
    ] },
    { title: 'Smlouva o dílo', blocks: [
      { t: 'p', x: 'Podstatou smlouvy o dílo je výsledek. Objednatel neplatí za to, že někdo pracuje, ale za opravené auto nebo postavený plot, a zhotovitel nese riziko, že to bude trvat déle nebo stát víc, než čekal. Tím se liší od pracovní smlouvy. Od kupní smlouvy se liší tím, že věc teprve vzniká nebo se upravuje podle přání objednatele. Nejčastější spory se týkají ceny a kvality, proto je dobré obojí popsat co nejpřesněji.' },
      { t: 'def', term: 'Smlouva o dílo (§ 2586)', x: '<b>Zhotovitel</b> provede na svůj náklad a nebezpečí pro objednatele dílo, <b>objednatel</b> dílo převezme a zaplatí cenu.', items: ['dílem je zhotovení určité věci (nespadá-li pod kupní smlouvu), údržba, oprava nebo úprava věci, nebo činnost s jiným výsledkem (§ 2587); vždy i zhotovení, údržba, oprava nebo úprava stavby', 'písemná forma se nevyžaduje', 'zhotovitel je nově oprávněn zhotovenou věc prodat, jestliže ji objednatel včas nepřevezme'] },
      { t: 'ul', items: [
        '<b>Podstatné náležitosti:</b> označení stran, vymezení díla, závazek provést dílo na vlastní náklad a nebezpečí, závazek objednatele dílo převzít a zaplatit cenu.',
        '<b>Cena</b> se určí pevnou částkou, odkazem na rozpočet nebo odhadem. U pevné ceny a běžného rozpočtu platí: kolik se ujednalo, tolik se platí, i když práce stála zhotovitele víc (§ 2620). Jen zcela mimořádná nepředvídatelná okolnost dovolí soudu cenu spravedlivě zvýšit nebo smlouvu zrušit.',
        '<b>Rozpočet s výhradou</b> (§ 2621–2622): jen když si zhotovitel vyhradil, že rozpočet není úplný nebo závazný, může chtít víc za práce, které nešlo předvídat, nebo za nutné a účelné náklady. Zvýšení musí oznámit bez zbytečného odkladu, jinak na něj nemá nárok. Jde-li o více než <b>10 %</b>, může objednatel odstoupit a zaplatí jen poměrnou část ceny.'
        ] },
        { t: 'ex', x: 'Oprava koupelny má rozpočet 100 000 Kč. Není-li v něm výhrada, řemeslník dostane 100 000 Kč, i kdyby ho práce stála víc. S výhradou může za skryté prasklé potrubí chtít třeba 9 000 Kč navíc a objednatel je zaplatí. Kdyby chtěl navíc 15 000 Kč, tedy přes 10 %, může objednatel od smlouvy odstoupit.' },
      { t: 'table', head: ['Téma', 'Pravidlo'], rows: [
        ['Provádění', 'zhotovitel příkazům objednatele nepodléhá, objednatel má právo <b>kontroly</b> provádění díla'],
        ['Provedení a převzetí', 'dílo je provedeno, je-li <b>dokončeno a předáno</b> (§ 2604); dokončeno je, je-li předvedena jeho způsobilost sloužit účelu. Objednatel převezme dokončené dílo s výhradami nebo bez (§ 2605) – musí je převzít'],
        ['Vlastnictví a nebezpečí', 'převzetím nabývá objednatel vlastnictví a přechází na něj nebezpečí škody, nestalo-li se tak dříve'],
        ['Vady díla', 'dílo má vadu, neodpovídá-li smlouvě (§ 2615); práva objednatele z vad se řídí obdobně kupní smlouvou, objednatel však nemůže žádat náhradní dílo, jestliže předmět nelze vrátit nebo předat'],
        ['Stavba', 'objednatel nemůže odmítnout převzetí pro ojedinělé drobné vady, které nebrání užívání ani ho podstatně neomezují (§ 2628); skrytou vadu je třeba oznámit bez zbytečného odkladu po zjištění, nejpozději do <b>5 let</b> od převzetí (§ 2629); stejně vadu projektové dokumentace; zhotovitel se zprostí, způsobila-li vadu jen chyba v dokumentaci od osoby zvolené objednatelem (§ 2630 odst. 2)']
      ] },
      { t: 'table', head: ['Kupní smlouva', 'Smlouva o dílo'], rows: [
        ['předmět je věc (převod vlastnictví)', 'předmět je výsledek činnosti (zhotovení, oprava, úprava)'],
        ['nebezpečí škody u movité věci přechází převzetím, vlastnictví může přejít už dřív, smlouvou', 'nebezpečí škody i vlastnictví přecházejí zpravidla převzetím díla'],
        ['kupní cena', 'cena určená pevně, rozpočtem nebo odhadem'],
        ['spotřební zboží k sestavení se považuje za koupi', 'zhotovení věci, pokud nespadá pod kupní smlouvu']
      ] },
      { t: 'tip', x: 'Hotovou věc koupím → kupní smlouva. Věc nechám zhotovit, opravit nebo upravit → smlouva o dílo. Opravím auto = dílo; koupím auto = koupě.' },
      { t: 'ex', src: 'Cvičení 3', x: '<b>Vzorová smlouva o dílo</b> (dřevostavba): objednatel předá stavební povolení a staveniště; cena podle rozpočtu s fakturací zálohou, měsíčními soupisy a konečnou fakturou; záruka za jakost 60 měsíců od předání; smluvní pokuta objednatele 0,5 % z dlužné částky za den prodlení, zhotovitele 500 Kč za den prodlení s dokončením; vyšší moc posouvá termín nejdéle o 30 dní. Jde o příklad ujednání, ne o zákonné hodnoty.' }
    ] },
    { title: 'Nájem a pacht', blocks: [
      { t: 'p', x: 'Když nechceme věc koupit do vlastnictví, ale jen ji po určitou dobu užívat za úplatu, uzavíráme nájemní smlouvu. Pokud má nájemce právo věc nejen užívat, ale i brát z ní užitky (například úrodu ze zemědělského pozemku), jde o pacht.' },
      { t: 'def', term: 'Nájemní smlouva (§ 2201)', x: '<b>Pronajímatel</b> přenechá nájemci věc k dočasnému užívání, <b>nájemce</b> za to platí nájemné.', items: ['lze pronajmout věc nemovitou, nezuživatelnou věc movitou, část nemovité věci i věc, která teprve vznikne, lze-li ji dostatečně určit (§ 2202)', 'je-li věc zapsána ve veřejném seznamu, zapíše se i nájemní právo, navrhne-li to vlastník nebo s jeho souhlasem nájemce (§ 2203)', 'neujednají-li strany dobu, jde o nájem na <b>dobu neurčitou</b>; u nájmu na dobu delší než 50 let se má za to, že je na dobu neurčitou; prvních 50 let ho ale lze vypovědět jen z ujednaných důvodů a v ujednané výpovědní době (§ 2204)'] },
      { t: 'table', head: ['Téma', 'Pravidlo'], rows: [
        ['Povinnosti pronajímatele', 'přenechat věc k ujednanému nebo obvyklému účelu; udržovat ji ve stavu k užívání; zajistit nerušené užívání. Odevzdá věc v ujednané době, jinak den po vyzvání, se vším potřebným'],
        ['Údržba', 'běžnou údržbu provádí nájemce, ostatní údržbu a nezbytné opravy pronajímatel (ledaže se zavázal jinak)'],
        ['Povinnosti nájemce', 'užívat věc jako řádný hospodář k ujednanému či obvyklému účelu, platit nájemné, oznámit vadu hned po zjištění'],
        ['Užívací právo třetí osoby', 'se souhlasem pronajímatele (při písemné smlouvě písemně); bez souhlasu hrubé porušení; jen na dobu nájmu; nájemce odpovídá za třetí osobu jako za sebe'],
        ['Změna vlastníka', 'práva a povinnosti z nájmu přejdou na nového vlastníka; nájem nelze vypovědět jen kvůli změně vlastníka (§ 2222), ledaže si to strany ujednaly; pak náleží druhé straně přiměřené odstupné (§ 2223)'],
        ['Výpověď nájmu na dobu neurčitou', 'výpovědní doba <b>1 měsíc</b> (movitá věc) / <b>3 měsíce</b> (nemovitá); výpověď nemusí být odůvodněna ani spojena s odstupným'],
        ['Výpověď bez výpovědní doby', 'zvlášť závažné porušení povinností, které působí značnou újmu (§ 2232); zaniká-li věc zčásti nebo je nepoužitelná (nájemce)'],
        ['Konec nájmu', 'nájemce odevzdá věc tam, kde ji převzal, ve stavu při převzetí (s obvyklým opotřebením); vezme si, co vložil; nemovitost vyklizenou. Užívá-li dál a pronajímatel ho do 1 měsíce nevyzve k odevzdání, nájem se obnoví (nejvýše na 1 rok)']
      ] },
      { t: 'table', head: ['Nájem prostoru sloužícího k podnikání (§ 2302–2315)', 'Pravidlo'], rows: [
        ['Pojem', 'prostor, jehož účelem a převážným využitím je podnikání (bez ohledu na vyjádření v smlouvě); jinak obecná ustanovení o nájmu'],
        ['Předčasná výpověď nájemcem (doba určitá)', 'ztratí způsobilost k činnosti; prostor přestane být objektivně způsobilý a pronajímatel nezajistí náhradní; pronajímatel hrubě porušuje povinnosti'],
        ['Předčasná výpověď pronajímatelem (doba určitá)', 'budova má být odstraněna či přestavěna a nešlo to předvídat; nájemce hrubě porušuje povinnosti (např. štíty bez souhlasu, prodlení s nájmem či službami déle než 1 měsíc)'],
        ['Výpověď nájmu na dobu určitou', 'jen s uvedeným důvodem, jinak je neplatná; výpovědní doba 3 měsíce (§ 2310)'],
        ['Výpověď nájmu na dobu neurčitou', 'výpovědní doba 6 měsíců, při vážném důvodu 3 měsíce. Trvá-li nájem déle než 5 let a druhá strana nemohla výpověď čekat, vždy 6 měsíců (§ 2312)']
      ] },
      { t: 'def', term: 'Pacht (§ 2332)', x: '<b>Propachtovatel</b> přenechá pachtýři věc k dočasnému užívání <b>a požívání</b>, pachtýř platí pachtovné nebo poskytne poměrnou část výnosu.', items: ['pachtýř (na rozdíl od nájemce) má právo požívací; předmětem je plodonosná věc (např. pozemek, les)', 'při smlouvě o více věcech se posoudí podle povahy hlavní věci', 'do veřejného seznamu se pachtovní právo zapíše jen na návrh vlastníka, nebo pachtýře s jeho souhlasem (§ 2333)', 'bez souhlasu propachtování, přenechání užívání nebo změna hospodářského určení umožňuje výpověď bez výpovědní doby', 'pacht na dobu neurčitou lze vypovědět v <b>6měsíční</b> výpovědní době ke konci pachtovního roku, obvykle kalendářního (§ 2339)', 'u <b>zemědělského pachtu</b> (pole, les) je výpovědní doba <b>12 měsíců</b> (§ 2347) a pachtovní rok běží od 1. 10. do 30. 9.; pacht na víc než 2 roky bez písemné smlouvy se má za sjednaný na dobu neurčitou (§ 2345)', 'pacht na ≥ 3 roky: strana může nejméně 6 měsíců před koncem vyzvat k potvrzení pokračování; souhlas do 3 měsíců prodlouží pacht o původní dobu'] }
    ] },
    { title: 'Nájem bytu', blocks: [
      { t: 'p', x: 'Nájem bytu má přísnější pravidla než nájem auta nebo vrtačky, protože nájemce může přijít o domov. Zákon ho proto chrání jako slabší stranu a ujednání, která jeho zákonná práva zkracují, zásadně neplatí (§ 2235). V praxi jde hlavně o tři věci. Pronajímatel smí dát výpověď jen ze zákonného důvodu, písemně a s poučením. Kauce a smluvní pokuta nesmějí dohromady přesáhnout tři měsíční nájmy. A po smrti nájemce může nájem přejít na člena domácnosti.' },
      { t: 'table', head: ['Nájem bytu (§ 2235–2301)', 'Pravidlo'], rows: [
        ['Byt', 'místnost nebo soubor místností, které jsou částí domu, tvoří obytný prostor a jsou určeny a užívány k bydlení (§ 2236); platný je i pronájem bytu vhodného a zdravotně způsobilého, který nemá rozhodnutí stavebního úřadu. Lze pronajmout i celý dům, houseboat či obytný vůz; na krátkodobé ubytování se úprava nevztahuje'],
        ['Forma', 'písemná; pronajímatel však <b>nemůže namítat neplatnost</b> pro nedostatek formy (§ 2237)'],
        ['<b>Faktický nájem</b> (§ 2238)', 'užívá-li nájemce byt 3 roky v dobré víře, že nájem je po právu, považuje se smlouva za řádně uzavřenou'],
        ['Nájemné', 'pevnou částkou, za měsíc; neujednáno-li, v místě obvyklé; platí se předem, nejpozději do 5. dne období; strany mohou ujednat roční zvyšování (§ 2248). Nezbytné služby: voda, odvod odpadních vod, teplo, odpad, osvětlení a úklid společných částí, příjem TV a rozhlasu, komíny, výtah'],
        ['Úpravy bytu', 'nájemce strpí jen úpravy, které nesníží hodnotu bydlení, nebo je nařídil orgán, nebo hrozí závažná újma; jinak souhlas. Vyžaduje-li to vyklizení, pronajímatel sdělí povahu prací nejméně 3 měsíce předem a zaplatí přiměřenou zálohu'],
        ['<b>Jistota</b> (kauce) a smluvní pokuta', 'dohromady nejvýše <b>trojnásobek měsíčního nájemného</b>; kauci pronajímatel po skončení nájmu vrátí i s úroky a smí si z ní strhnout jen to, co nájemce dluží (§ 2254)'],
        ['Nepřiměřené povinnosti', 'k ujednání, které nájemci ukládá zjevně nepřiměřenou povinnost, se nepřihlíží (§ 2239), např. zákaz návštěv'],
        ['<b>Podnájem</b>', 'bydlí-li nájemce v bytě trvale, může <b>část</b> bytu podnajmout i bez souhlasu (§ 2274). Nebydlí-li tam, potřebuje písemný souhlas; mlčí-li pronajímatel na písemnou žádost měsíc, platí to jako souhlas, ledaže byl podnájem ve smlouvě zakázán (§ 2275)'],
        ['Nový člen domácnosti', 'nájemce ho oznámí bez zbytečného odkladu; neudělá-li to ani do 2 měsíců, má se za to, že závažně porušil povinnost (§ 2272). Pronajímatel si může ve smlouvě vyhradit souhlas, ne však u osoby blízké'],
        ['Zvíře', 'nájemce ho smí chovat bez souhlasu, neobtěžuje-li nepřiměřeně ostatní; zvýší-li se kvůli němu náklady na společné prostory, uhradí je (§ 2258)'],
        ['<b>Přechod nájmu</b> (§ 2279–2280)', 'po smrti nájemce přejde nájem na člena domácnosti, který v bytě žil a nemá vlastní byt; přednost mají <b>potomci</b>. Kdo není manžel, partner, rodič, sourozenec, zeť, snacha, dítě ani vnuk, potřebuje souhlas pronajímatele. Trvá nejdéle 2 roky; to neplatí pro osobu starší 70 let, nezletilému skončí nejpozději ve 20 letech. Nájem lze do měsíce písemně odmítnout. Byl-li nájem společný (např. manželů), pokračuje v něm ten, kdo zůstal'],
        ['Odevzdání bytu', 'v den konce nájmu; odevzdán je, obdrží-li pronajímatel klíče a nic mu nebrání v užívání. Opustí-li nájemce byt zjevně definitivně, je byt odevzdán ihned'],
        ['<b>Zánik</b>', 'uplynutím doby, odstoupením, výpovědí. Pokračuje-li nájemce 3 měsíce po konci nájmu a pronajímatel ho písemně nevyzve k opuštění, nájem se obnoví na stejnou dobu, nejvýše na 2 roky']
      ] },
      { t: 'flow', title: 'Výpověď nájmu bytu pronajímatelem', steps: [
        { h: 'Zvolit důvod', x: 'jen zákonný důvod (viz níže)' },
        { h: 'Písemná výpověď', x: 's uvedením důvodu; musí dojít druhé straně a výpovědní doba běží od 1. dne následujícího měsíce' },
        { h: 'Poučení', x: 'o právu vznést námitky a navrhnout přezkoumání soudem – jinak je výpověď neplatná' },
        { h: 'Výpovědní doba 3 měsíce', x: 'nájemce může do 2 měsíců navrhnout soudu, aby přezkoumal, zda je výpověď oprávněná (§ 2290)' }
      ] },
      { t: 'ul', items: [
        '<b>Důvody výpovědi s 3měsíční dobou (nájem na dobu určitou i neurčitou, § 2288 odst. 1):</b> hrubé porušení povinností nájemce; odsouzení nájemce pro úmyslný trestný čin spáchaný na pronajímateli, členu jeho domácnosti, osobě bydlící v domě nebo proti cizímu majetku v domě; byt má být vyklizen z důvodu veřejného zájmu, protože s domem je nutné naložit tak, že ho nebude možné užívat; jiný obdobně závažný důvod.',
        '<b>Navíc u nájmu na dobu neurčitou (§ 2288 odst. 2):</b> byt má užívat pronajímatel nebo jeho manžel, který hodlá opustit rodinnou domácnost (návrh na rozvod nebo rozvedeno); pronajímatel potřebuje byt pro svého příbuzného nebo příbuzného manžela v přímé linii či vedlejší linii ve druhém stupni.',
        '<b>Bez výpovědní doby (§ 2291):</b> zvlášť závažné porušení – nezaplacení nájemného a služeb za alespoň 3 měsíce, závažné či nenapravitelné poškozování bytu nebo domu, závažné obtíže pronajímateli či sousedům, neoprávněné užívání bytu k jinému účelu. Pronajímatel ve výpovědi uvede, v čem porušení spatřuje, a před doručením vyzve nájemce k nápravě – jinak se k výpovědi nepřihlíží. Byt nájemce odevzdá bez zbytečného odkladu, nejpozději do 1 měsíce od konce nájmu.',
        '<b>Nájemce</b> může nájem na dobu neurčitou vypovědět i bez důvodu, na dobu určitou jen tehdy, změnily-li se okolnosti tak, že po něm nelze rozumně chtít pokračování (§ 2287).'
      ] }
    ] },
    { title: 'Darování, směna a další smlouvy', blocks: [
      { t: 'p', x: 'Ne každý převod věci je prodej. Kdo dává věc zadarmo, daruje. Kdo ji mění za jinou, směňuje. A kdo ji jen půjčí, chce ji po čase zpátky. Smlouvy v této sekci se dají rozlišit dvěma otázkami: platí se za věc něco a vrací se? U darování je navíc důležité, že je to smlouva. Nestačí, že chce dárce dát, obdarovaný musí dar přijmout.' },
      { t: 'def', term: 'Darovací smlouva (§ 2055)', x: 'Dárce projevuje štědrost, <b>bezplatně</b> převádí vlastnictví věci, nebo se k tomu zavazuje, a obdarovaný dar <b>přijímá</b>.', items: ['lze darovat i veškerý současný majetek; budoucího majetku jen polovinu (§ 2058 odst. 1)', 'darování věci, kterou dárce ještě nemá, vyžaduje závazek, že ji nabude (§ 2058 odst. 2)', 'společenská úsluha není darování (§ 2055 odst. 2), protože se strany nechtějí právně zavázat, např. pozveš kamaráda na kávu', 'pouhý ústní slib daru nelze vymáhat', 'dárce se může vyvázat z nesplněného slibu při nepředvídatelné změně poměrů (§ 2059)'] },
      { t: 'ul', items: [
        '<b>Forma:</b> písemná u věci zapsané ve veřejném seznamu (§ 2057 odst. 1), tj. zpravidla u nemovitostí; také když nedojde k odevzdání věci zároveň s projevem vůle (§ 2057 odst. 2).',
        '<b>Darování podpory</b> (§ 2062): dárce se zaváže pravidelně obdarovaného podporovat; právo i povinnost mohou přejít na dědice, bylo-li to výslovně ujednáno.',
        '<b>Odvolání daru pro nevděk</b> (§ 2072): obdarovaný dárci úmyslně nebo z hrubé nedbalosti ublížil tak, že zjevně porušil dobré mravy, např. ho napadl. Dar lze odvolat do 1 roku od chvíle, kdy se dárce o ublížení dozvěděl.',
        '<b>Odvolání daru pro nouzi</b> (§ 2068): dárce po darování bez vlastní viny nemá ani na nutnou výživu svou nebo osob, které musí živit. Práva odvolat dar se nelze vzdát předem (§ 2076).',
        '<b>Darování pro případ smrti</b> (§ 2063): dar má platit, jen když obdarovaný dárce přežije. Zpravidla se posoudí jako odkaz v závěti, který lze zrušit. Jako darování platí jen tehdy, když obdarovaný dar přijal a dárce se výslovně vzdal práva ho odvolat a vydal mu o tom listinu.'
      ] },
      { t: 'ex', src: 'Cvičení 3', x: '<b>Vzorová darovací smlouva (nemovitost):</b> dárkyně prohlašuje, že vlastní pozemky, převádí je bezplatně do výlučného vlastnictví obdarovaného; na předmětu neváznou dluhy, zástavy, břemena ani nájmy; obdarovaný nabude vlastnictví <b>vkladem</b> do katastru (účinky zpětně ke dni doručení návrhu); správní poplatky hradí na základě dohody obdarovaný; podpisy ověřené, jedno vyhotovení pro katastr.' },
      { t: 'p', x: '<b>Směnná smlouva</b> (§ 2184 an.): každá strana převádí na druhou vlastnictví své věci. Vzor (výměna dvou pozemků) obsahuje definici věcí (parcela, LV, katastrální území), prohlášení každé strany, že je výlučným vlastníkem a věc je bez právních vad (zástavy, břemena, nájmy, exekuce, plomby), převod vlastnictví a odevzdání, konstatování, že ceny věcí jsou stejné (strany jsou vyrovnány) a že si vystaví daňové doklady, a přechod nebezpečí škody <b>převzetím</b> věci.' },
      { t: 'table', head: ['Smlouva', 'Podstata'], rows: [
        ['<b>Smlouva o úvěru</b>', 'věřitel na požádání poskytne dlužníkovi peněžní prostředky do určité částky, dlužník je vrátí a zaplatí úroky; je uzavřena už dohodou, ne až poskytnutím peněz'],
        ['<b>Smlouva o zápůjčce</b>', 'zapůjčitel přenechá vydlužiteli zastupitelnou věc (peníze i jiné věci), po čase se vrací věc stejného druhu; vzniká až přenecháním věci. Příklad: půjčka 5 000 Kč od kamaráda, vracíš jiné bankovky'],
        ['<b>Výpůjčka</b>', 'bezplatné užívání <b>nezuživatelné</b> věci na ujednanou dobu; vrací se tatáž věc. Příklad: kolo na víkend'],
        ['<b>Výprosa</b>', 'bezplatné přenechání věci k užívání, aniž je ujednána doba nebo účel; půjčitel ji může chtít zpět kdykoli. Příklad: deštník „až ho budu potřebovat, řeknu si“'],
        ['<b>Inominátní smlouvy</b>', 'výčet smluvních typů je demonstrativní – např. leasingová smlouva'],
        ['Pojistná, příkazní, komise, přeprava <i>(doplněno)</i>', 'pojistitel poskytne plnění při pojistné události; příkazník obstará záležitost pro příkazce; komisionář jedná vlastním jménem na účet komitenta; dopravce přepraví osobu či věc']
      ] }
    ] }
  ],
  mistakes: [
    'Vlastnictví a nebezpečí škody nepřecházejí vždy současně: u movité věci přechází nebezpečí <b>převzetím</b>, a to i při výhradě vlastnictví, kdy se kupující stane vlastníkem až doplacením.',
    'U nemovitosti nestačí podpis smlouvy: vlastnictví vzniká <b>vkladem</b> do katastru, zpětně k okamžiku, kdy návrh úřadu došel.',
    'Dědění a dražba se nezapisují záznamem, jak uvádí přednáška podle starší úpravy, ale také <b>vkladem</b>.',
    'Podpisy všech stran musí být u smlouvy o nemovitosti na téže listině; pro katastr jsou nutné úředně ověřené podpisy.',
    'Podstatné × nepodstatné porušení se použije <b>jen mimo spotřebitelskou koupi</b>. Spotřebitel má vlastní pravidla: nejdřív oprava nebo výměna, pak sleva či odstoupení.',
    'Zákonná práva z vad (2 roky) nejsou totéž co <b>záruka</b>. Ta je dobrovolná a jen přidává něco navíc.',
    'Kupní smlouva × smlouva o dílo: u díla se výsledek vytváří na zakázku; vlastnictví a nebezpečí škody přechází <b>převzetím díla</b>.',
    'Nájem bytu: nedostatek písemné formy nemůže namítat pronajímatel; po 3 letech v dobré víře je smlouva řádně uzavřena (faktický nájem).',
    'Výpověď nájmu bytu pronajímatelem bez poučení o námitkách (přezkum soudem) je neplatná; u zvlášť závažného porušení musí nájemce předtím dostat výzvu k nápravě.',
    'Ústní slib daru nelze vymáhat; darování věci ve veřejném seznamu (nemovitost) vyžaduje písemnou formu.'
  ],
  qa: [
    { q: 'Jaké jsou podstatné náležitosti kupní smlouvy a kdy přechází vlastnictví a nebezpečí škody?', a: 'Označení stran, dostatečně určený předmět, vůle odevzdat a převést vlastnictví × převzít a zaplatit cenu. Vlastnictví: u jednotlivě určené věci účinností smlouvy, u nemovitosti vkladem do katastru. Nebezpečí škody přechází u movité věci <b>převzetím</b> (§ 2121), u nemovité v ujednané době převzetí.' },
    { q: 'Jakou formu musí mít kupní smlouva k nemovitosti?', a: 'Písemnou, podpisy všech stran na téže listině; písemně i změna a zrušení. Pro vklad do katastru musí být podpisy úředně ověřené.' },
    { q: 'Jaká práva má kupující při vadě věci?', a: '<b>Spotřebitel</b>: nejdřív si vybere opravu, nebo novou věc; slevu nebo odstoupení má, když prodejce vadu neodstraní, vada se opakuje nebo je podstatným porušením (§ 2169–2171). <b>Jiný kupující</b>: při podstatném porušení si volí výměnu, opravu, slevu, nebo odstoupení (§ 2106); při nepodstatném odstranění vady nebo slevu a teprve po neúspěchu odstoupení (§ 2107).' },
    { q: 'Jak dlouho může spotřebitel uplatnit vady zboží?', a: 'Vytknout může vadu, která se projeví do <b>2 let</b> od převzetí. Projeví-li se do <b>1 roku</b>, má se za to, že existovala už při převzetí. U smluv od 1. 1. 2027 se po opravě doba prodlužuje na <b>3 roky</b>; u použité věci lze dobu zkrátit až na rok. Přednáška uvádí starší domněnku 6 měsíců.' },
    { q: 'Vyjmenujte vedlejší ujednání ke kupní smlouvě.', a: 'Výhrada vlastnického práva, zpětná koupě, zpětný prodej, předkupní právo, koupě na zkoušku, výhrada lepšího kupce a cenová doložka (§ 2132–2157). Kupní smlouva platí i bez nich; strany jimi přesouvají riziko, např. prodejce na splátky si vyhradí vlastnictví do zaplacení.' },
    { q: 'Jak funguje výhrada vlastnického práva?', a: 'Kupující se stane vlastníkem až úplným zaplacením ceny; ztrátu či zničení věci nese už od převzetí. Proti věřitelům kupujícího působí při veřejné listině či ověřených podpisech; u věci ve veřejném seznamu po zápisu.' },
    { q: 'Jaké jsou lhůty u předkupního práva, koupě na zkoušku a výhrady lepšího kupce?', a: 'Předkupník platí do 8 dnů (movitá) / 3 měsíců (nemovitá) po nabídce. Zkušební lhůta i lhůta lepšího kupce: 3 dny (movitá) / 1 rok (nemovitá).' },
    { q: 'Čím se liší smlouva o dílo od kupní smlouvy?', a: 'Kupní: předmětem je věc a převod vlastnictví za cenu. Dílo: zhotovitel na svůj náklad a nebezpečí provede výsledek (zhotovení, oprava, úprava); vlastnictví a nebezpečí škody přecházejí převzetím díla.' },
    { q: 'Kdy je dílo provedeno a jak je to s vadami u stavby?', a: 'Dílo je provedeno, je-li dokončeno (předvedena způsobilost sloužit účelu) a předáno. Skrytou vadu stavby je třeba oznámit bez zbytečného odkladu po zjištění, nejpozději do 5 let od převzetí; ojedinělé drobné vady nejsou důvodem odmítnout převzetí stavby.' },
    { q: 'Za jakých podmínek lze změnit cenu díla?', a: 'Pevnou cenu a běžný rozpočet zvýšit nelze, jen soud ji může upravit při zcela mimořádné nepředvídatelné okolnosti (§ 2620). U rozpočtu s výhradou neúplnosti nebo nezávaznosti lze žádat víc za nepředvídatelné práce či nutné náklady, oznámí-li je zhotovitel bez zbytečného odkladu. Při zvýšení o více než 10 % může objednatel odstoupit (§ 2622).' },
    { q: 'Jaké jsou výpovědní doby u nájmu na dobu neurčitou?', a: 'U nájmu věci movité 1 měsíc, nemovité 3 měsíce; výpověď nemusí být odůvodněna. U bytu pronajímatel jen ze zákonných důvodů, písemně, s poučením a ve 3měsíční době. U prostoru k podnikání 6 měsíců, při vážném důvodu 3.' },
    { q: 'Kdy může pronajímatel vypovědět nájem bytu bez výpovědní doby?', a: 'Při zvlášť závažném porušení, např. nezaplacení nájemného a služeb za alespoň 3 měsíce, závažné poškozování bytu nebo domu, závažné obtíže sousedům. Před výpovědí musí nájemce vyzvat k nápravě a ve výpovědi uvést důvod.' },
    { q: 'Je pro podnájem bytu potřeba souhlas pronajímatele?', a: 'Bydlí-li nájemce v bytě trvale, může část bytu podnajmout bez souhlasu (§ 2274). Nebydlí-li tam, potřebuje písemný souhlas; měsíční mlčení na žádost platí jako souhlas, není-li podnájem zakázán smlouvou (§ 2275).' },
    { q: 'Co je faktický nájem a co přechod nájmu?', a: 'Faktický nájem: po 3 letech užívání v dobré víře se smlouva považuje za řádně uzavřenou (§ 2238). Přechod: po smrti nájemce na člena domácnosti bez vlastního bytu, přednostně na potomka (vzdálenější osoba jen se souhlasem pronajímatele), obvykle nejdéle na 2 roky.' },
    { q: 'Rozdíl mezi nájmem a pachtem.', a: 'Nájemce věc jen užívá, pachtýř ji i požívá (bere výnosy, proto plodonosná věc); platí pachtovné nebo poměrnou část výnosu. Pacht na dobu neurčitou se vypovídá 6 měsíců (pole a les 12 měsíců) předem ke konci pachtovního roku.' },
    { q: 'Kdy lze odvolat dar?', a: 'Pro hrubý nevděk (do 1 roku) a při nezaviněné nouzi dárce, který nemá na nutnou výživu. Ústní slib daru nelze vymáhat; darování nemovitosti vyžaduje písemnou smlouvu a vklad.' },
    { q: 'Rozdíl mezi úvěrem, zápůjčkou, výpůjčkou a výprosou.', a: 'Úvěr: peníze do určité částky, smlouva vzniká dohodou. Zápůjčka: zastupitelná věc se vrací stejného druhu. Výpůjčka: bezplatné užívání nezuživatelné věci. Výprosa: bezplatné užívání bez ujednané doby a účelu.' },
    { q: 'Kupujete byt za 6,5 mil. Kč, prodávající chce platit hned na svůj účet. Co uděláte?', a: 'Neplatím předem na jeho účet. Ověřím list vlastnictví (zástava, břemena, plomby), zajistím výmaz zástavy, souhlas manžela a informace o nájemci. Cenu uložím do úschovy a podepíšu smlouvu s ověřenými podpisy i návrh na vklad. Peníze se uvolní až po povolení vkladu; vlastníkem jsem zpětně k okamžiku doručení návrhu.' }
  ]
});
