registerTopic({
  id: 'obcanske-pravo', order: 8, icon: '📕', title: 'Občanský zákoník: zásady a absolutní majetková práva', src: 'podklady', lec: [2,4], where: 'Přednáška 2 (úvod do NOZ) + Přednáška 4 (absolutní majetková práva, 23. 10. 2024)',
  summary: 'Cíle, struktura a zásady nového občanského zákoníku (89/2012 Sb.), nové termíny, zrušené a nově přijaté předpisy; věcná práva: vlastnictví a jeho omezení, spoluvlastnictví, nabytí a zánik, držba, věcná práva k věci cizí a ochrana vlastnictví.',
  vocab: [
    {w:'Sb.',x:'Sbírka zákonů – oficiální věstník, ve kterém se zákony vyhlašují; „89/2012 Sb.“ = zákon č. 89 z roku 2012.'},
    {w:'§ a odst.',x:'Paragraf (§) je základní jednotka zákona, odstavec (odst.) jeho část; „§ 1 odst. 2“ = druhý odstavec prvního paragrafu.'},
    {w:'Kodifikace',x:'Sepsání celé oblasti práva do jednoho ucelného zákona; rekodifikace = jeho nahrazení novým (zde starého OZ novým).'},
    {w:'Platnost × účinnost',x:'Zákon je platný, když je vyhlášen; účinný (závazný) je až od data stanoveného v něm, zde od 1. 1. 2014.'},
    {w:'Fyzická a právnická osoba',x:'Fyzická osoba (FO) je člověk, právnická osoba (PO) je organizace s vlastní právní subjektivitou (firma, spolek, obec).'},
    {w:'Svéprávnost',x:'Způsobilost osoby sama svými úkony nabývat práva a brát na sebe povinnosti; plná od 18 let.'},
    {w:'Věc movitá × nemovitá',x:'Nemovitý je pozemek (i se stavbou, která je zpravidla jeho součástí), podzemní stavba se samostatným účelem a věcná práva k nim, třeba právo stavby; movité je vše ostatní (auto, kolo, telefon).'},
    {w:'Dispozitivní × kogentní norma',x:'Dispozitivní pravidlo platí jen tehdy, když se strany nedohodnou jinak; kogentní platí vždy a odchýlit se nelze.'},
    {w:'Erga omnes',x:'„Vůči všem“ – absolutní práva (vlastnictví) musí respektovat každý.'},
    {w:'Vklad × záznam',x:'Vkladem se do katastru zapisuje vlastnictví, zástava nebo věcné břemeno, ať vzniklo smlouvou, děděním, nebo rozsudkem; záznamem jen správa majetku státu, obcí a krajů.'}
  ],
  key: [
    '<b>NOZ = zákon č. 89/2012 Sb., účinnost 1. 1. 2014</b>, nahradil OZ 40/1964 Sb.; 5 částí, končí § 3081. Současně přijaty <b>90/2012 Sb.</b> (o obchodních korporacích) a <b>91/2012 Sb.</b> (o mezinárodním právu soukromém).',
    '<b>Struktura:</b> 1. obecná část (§ 1–654), 2. rodinné právo (§ 655–975), 3. absolutní majetková práva (§ 976–1720 – věcná práva + dědictví), 4. relativní majetková práva (§ 1721–3014), 5. společná, přechodná a závěrečná (§ 3015–3081).',
    '<b>Zásady:</b> autonomie vůle (§ 1 odst. 2 – dispozitivnost), poctivost a dobrá víra (§ 6–7), zákaz zneužití práva (§ 8), ochrana slabší strany, právní jistota, ochrana osobnosti, pacta sunt servanda, zákaz těžit z vlastního bezpráví.',
    '<b>Věcná práva</b> (§ 976 an.) působí proti všem (erga omnes) a jejich výčet určuje jen zákon. <b>Vlastnictví</b> (§ 1011) je nejsilnější z nich a nepromlčuje se; omezuje ho zákon (sousedská práva, imise, vyvlastnění za náhradu) – <b>vlastnictví zavazuje</b>.',
    '<b>Spoluvlastnictví</b>: podíl určuje váhu hlasu. Běžná správa víc než polovina, významná záležitost aspoň dvě třetiny, zatížení věci všichni. Kdo chce odejít, může: dohodou, jinak soudem.',
    '<b>Nabytí</b>: originární × derivativní; <b>převod</b> (z vůle vlastníka) × <b>přechod</b> (dědění, rozhodnutí). Nemovitost se při převodu nabývá <b>vkladem</b> do katastru, jednotlivě určená movitá věc už účinností smlouvy. <b>Vydržení</b>: movitá 3 roky, nemovitá 10 let (mimořádné 6 / 20).',
    '<b>Věcná práva k věci cizí</b>: právo stavby, věcná břemena (služebnost × reálné břemeno), zástavní právo, zadržovací právo. Patří někomu jinému než vlastníkovi a zavazují i dalšího vlastníka. <b>Držba</b> = výkon práva pro sebe (má se za to, že je řádná, poctivá a pravá).',
    '<b>Ochrana vlastnictví</b>: vlastnická (reivindikační) žaloba o vydání věci (§ 1040), zápůrčí (negatorní) proti jinému rušení (§ 1042), publiciánská pro poctivého držitele (§ 1043), určovací při naléhavém právním zájmu (§ 80 o. s. ř.).'
  ],
  sections: [
    { title: 'Cíle, struktura a rekodifikace', blocks: [
      { t: 'p', x: 'Občanský zákoník upravuje běžný život: vlastnictví, rodinu, dědění i smlouvy. Předchozí zákoník vznikl v době, která soukromému vlastnictví a svobodě jednotlivce příliš nepřála, a i po mnoha změnách zůstával nesourodý. Nový zákoník se proto vrátil ke starší evropské tradici a soustředil roztříštěnou úpravu na jedno místo. Uspořádání do částí jde od obecného ke zvláštnímu: nejdřív pravidla společná všem, potom jednotlivé oblasti.' },
      { t: 'nums', title: 'NOZ v číslech', items: [
        { n: '89/2012', u: 'Sb.', x: 'zákon č. 89/2012 Sb. – nový občanský zákoník' },
        { n: '1. 1. 2014', u: '', x: 'účinnost (přijat byl už v roce 2012)' },
        { n: '§ 3081', u: '', x: 'poslední paragraf (novely vkládají i čísla s písmeny, třeba § 899a)' },
        { n: '5', u: 'částí', x: 'struktura NOZ' },
        { n: '90/2012', u: 'Sb.', x: 'zákon o obchodních korporacích (přijat současně)' },
        { n: '91/2012', u: 'Sb.', x: 'zákon o mezinárodním právu soukromém (přijat současně)' }
      ] },
      { t: 'timeline', title: 'Od starých kodexů k NOZ', items: [
        { when: '1937', h: 'Vládní návrh občanského zákoníku', x: 'nikdy nezačal platit, ale nový zákoník z něj převzal hodně pojmů a uspořádání' },
        { when: '40/1964 Sb.', h: 'Dosavadní občanský zákoník', x: 'nahrazen NOZ' },
        { when: '2012', h: 'Přijetí 89/2012, 90/2012, 91/2012 Sb.', x: 'NOZ + zákon o obchodních korporacích + MPS' },
        { when: '1. 1. 2014', h: 'Účinnost NOZ', x: 'zrušeny OZ, obchodní zákoník, zákon o rodině aj. (§ 3080)' }
      ] },
      { t: 'ul', items: [
        '<b>Cíle:</b> modernizovat, sjednotit a zpřehlednit soukromé právo (občanské, rodinné i obchodní právo v jednom kodexu).',
        'Posílit <b>smluvní autonomii</b> a <b>ochranu slabší strany</b>.',
        'Reflektovat hodnoty (lidská důstojnost, osobnost) a navázat na tradici (vládní návrh zákoníku z roku 1937).'
      ] },
      { t: 'tree', title: 'Struktura NOZ (5 částí)', root: { h: 'NOZ – 89/2012 Sb.', x: '§ 1–3081', kids: [
        { h: '1. Obecná část', x: '§ 1–654: základní ustanovení, osoby, právní jednání, zastoupení, věci, čas, promlčení' },
        { h: '2. Rodinné právo', x: '§ 655–975: manželství, příbuzenství, rodičovství, poručenství a jiné formy péče' },
        { h: '3. Absolutní majetková práva', x: '§ 976–1720', kids: [
          { h: 'Věcná práva', x: '§ 976–1474: vlastnictví, držba, věcná práva k věci cizí…' },
          { h: 'Dědické právo', x: '§ 1475–1720' }
        ] },
        { h: '4. Relativní majetková práva', x: '§ 1721–3014: závazky ze smluv, z deliktů (náhrada újmy), bezdůvodné obohacení' },
        { h: '5. Společná, přechodná a závěrečná', x: '§ 3015–3081: přechodná úprava, zrušovací ustanovení (§ 3080)' }
      ] } },
      { t: 'svg', title: 'NOZ v poměru počtu paragrafů', x: ZPN.nozBar(), cap: 'Čím delší pruh, tím víc čísel paragrafů část má. Dědické právo (Děd.) patří s věcnými právy do třetí části, absolutních majetkových práv. Poslední paragraf je § 3081; přesný počet je jiný, protože novely vkládají i paragrafy s písmenem.' },
      { t: 'warn', x: 'Slajdy uvádějí část 1 jako „§ 1–302“ a dědictví řadí do relativních práv – to je nepřesné. Podle zákona je obecná část § 1–654 a <b>dědické právo je součástí třetí části</b> (absolutní majetková práva), nikoli relativních práv. (Ve slajdech také „91/212“ – správně 91/2012 Sb.)' },
      { t: 'ul', items: [
        'Členění: části → hlavy → díly → oddíly. Zásada: <b>jeden paragraf nejvýše dva odstavce, odstavec nejvýše dvě věty</b> (ne vždy dodržena).',
        'Příbuzné instituty od jednodušších ke složitějším a od obecných ke zvláštním (ne podle důležitosti).',
        'Terminologie: návrat k tradiční češtině (svéprávnost, právní jednání, osoba místo účastník, nabídka místo návrhu na uzavření smlouvy; „zapsaný“ místo „registrovaný“, „nakládat“ místo „disponovat“), ale ponechány zdomácnělé termíny (orgán, forma, prekluze, detence).',
        'Převzal řadu pravidel ze zrušených zákonů a doplnil ta, která dosavadní právo neřešilo nebo řešilo stroze.'
      ] },
      { t: 'versus', title: 'Zrušeno × nově přijato', x: 'Rekodifikace z roku 2012 neznamenala jen nový občanský zákoník, ale výměnu celého základu soukromého práva. Místo mnoha samostatných předpisů – starého občanského zákoníku, obchodního zákoníku, zákona o rodině nebo zákona o vlastnictví bytů – vznikl jeden kodex, doplněný zákonem o obchodních korporacích a zákonem o mezinárodním právu soukromém, které byly přijaty současně. Rodinné právo, spolky nebo bytové jednotky proto dnes hledáš přímo v občanském zákoníku. Původní předpisy byly k 1. lednu 2014 zrušeny.', cols: [
        { h: 'Zrušeno (příklady, § 3080)', items: [
          '40/1964 Sb. občanský zákoník',
          '513/1991 Sb. obchodní zákoník',
          '94/1963 Sb. zákon o rodině',
          '116/1990 Sb. o nájmu a podnájmu nebytových prostor',
          '83/1990 Sb. o sdružování občanů',
          '248/1995 Sb. o obecně prospěšných společnostech',
          '591/1992 Sb. o cenných papírech',
          '72/1994 Sb. o vlastnictví bytů'
        ] },
        { h: 'Nově přijato', items: [
          '<b>89/2012 Sb.</b> občanský zákoník',
          '<b>90/2012 Sb.</b> o obchodních korporacích',
          '<b>91/2012 Sb.</b> o mezinárodním právu soukromém',
          '+ doprovodný zákon novelizující desítky předpisů (živnostenský, stavební zákon, zákoník práce, správní řád, autorský zákon, o ochraně spotřebitele, o veřejných zakázkách aj.)'
        ] }
      ] },
      { t: 'warn', x: 'Slajdy uvádějí různé počty zrušených předpisů („238“ i „více než 100“). Počet si nezapamatovávej – důležité je vědět, které klíčové předpisy NOZ nahradil (občanský a obchodní zákoník, zákon o rodině, o vlastnictví bytů, o sdružování občanů, o o.p.s.).' }
    ] },
    { title: 'Zásady soukromého práva (§ 1–9 NOZ)', blocks: [
      { t: 'p', x: 'Zásady jsou základní myšlenky, na kterých zákoník stojí. Mají i praktický význam: pomáhají vyložit nejasné ustanovení a řešit situaci, na kterou zákon výslovně nepamatuje. Hlavní myšlenkou je svoboda – co není zakázáno, je dovoleno a lidé si své vztahy uspořádají sami. Ostatní zásady tuto svobodu vyvažují, aby ji nikdo nezneužíval: chrání slabší stranu, poctivost, dobré mravy a důvěru v dané slovo.' },
      { t: 'law', ref: '§ 1 NOZ', x: 'Soukromé právo tvoří ustanovení upravující vzájemná práva a povinnosti osob; jeho uplatňování je nezávislé na uplatňování práva veřejného. <b>Nezakazuje-li to zákon výslovně, mohou si osoby ujednat práva a povinnosti odchylně od zákona.</b> Zakázána jsou ujednání porušující <b>dobré mravy, veřejný pořádek nebo právo týkající se postavení osob</b> (včetně ochrany osobnosti).' },
      { t: 'icons', title: 'Základní zásady NOZ', items: [
        { i: '🤝', h: 'Autonomie vůle', x: 'smluvní svoboda; základ je <b>konsenzus</b>, zákon je <i>ultima ratio</i>; omezení jen zákonem (ochrana slabší strany)' },
        { i: '💎', h: 'Poctivost a dobrá víra', x: '§ 6–7: kdo jedná poctivě, požívá důvěry; dobrá víra se presumuje; <b>zákaz zneužití práva</b> (§ 8)' },
        { i: '⚖️', h: 'Dobré mravy a veřejný pořádek', x: 'jednání jim nesmí odporovat; soud přihlíží i bez návrhu (§ 588)' },
        { i: '🛡️', h: 'Ochrana slabší strany', x: 'spotřebitelé, nájemci, zaměstnanci, nezletilí, osoby s omezenou schopností právně jednat; výklad v jejich prospěch' },
        { i: '🏛️', h: 'Právní jistota', x: 'stabilita právního řádu, předvídatelný výklad' },
        { i: '🧑‍🤝‍🧑', h: 'Ochrana osobnosti', x: 'život, zdraví, svoboda, čest, soukromí, rodinný život' },
        { i: '📃', h: 'Pacta sunt servanda', x: 'smlouvy se mají dodržovat' },
        { i: '🚷', h: 'Nikdo netěží z bezpráví', x: 'kdo způsobí neplatnost, nemůže se jí dovolávat; kdo poruší povinnost, nahradí újmu' }
      ] },
      { t: 'svg', title: 'Pořadí použití pravidel', x: ZPN.rulesOrder(), cap: 'Červený rámec tvoří pravidla, od kterých se odchýlit nelze. Uvnitř něj má přednost dohoda stran (modře). Dispozitivní zákon se použije jen tam, kde si strany nic neujednaly.' },
      { t: 'tip', x: 'Hierarchie: nejdřív dohoda stran (autonomie), pokud ji není, použije se dispozitivní zákon; kogentní normy a dobré mravy vždy platí. Odborník = vyšší standard péče (§ 5).' },
      { t: 'law', ref: '§ 4 NOZ', x: '<b>Průměrný člověk:</b> každá svéprávná osoba má rozum průměrného člověka i schopnost užívat jej s běžnou péčí a opatrností. Kdo se jeví jako průměrný člověk, může se spolehnout, že i ostatní tak jednají. Posuzování, co osoba měla a mohla vědět, je objektivizováno.' },
      { t: 'law', ref: '§ 5 NOZ', x: '<b>Odborná péče:</b> kdo se veřejně nebo ve styku s jinou osobou přihlásí k odbornému výkonu jako příslušník určitého povolání nebo stavu, dává najevo, že je schopen jednat se znalostí a pečlivostí s povoláním spojenou. Významné hlavně pro <b>náhradu škody</b> (odborná péče se vyžaduje, jakmile se někdo za odborníka vydává).' },
      { t: 'warn', x: 'Slajdy zdůrazňují, že NOZ <b>výslovně neobsahuje zásadu rovnosti stran</b> (dřívější absolutizace rovnosti zastírala přirozenou nerovnost). Zákon vychází z autonomie vůle a ochrany slabší strany.' }
    ] },
    { title: 'Nové pojmy NOZ', blocks: [
      { t: 'p', x: 'Nový zákoník přinesl pojmy, které starší úprava neznala nebo na ně zapomněla. Většina z nich řeší konkrétní potíž: co s plotem na hranici pozemků, jak postavit dům na cizí půdě, jak vyčlenit majetek pro vnuky. Nauč se je proto vždy spolu se situací, pro kterou vznikly. Definici si pak snadno odvodíš, kdežto samotný název často mnoho nenapoví.' },
      { t: 'icons', title: 'Nemovitosti a sousedství', items: [
        { i: '🧱', h: 'Rozhrady', x: 'ploty, zdi, meze, strouhy na hranici pozemků' },
        { i: '🪹', h: 'Přivlastnění', x: 'nabytí věci, která nikomu nepatří (opuštěná movitá věc), nebrání-li tomu zákon nebo právo jiného (§ 1045)' },
        { i: '🏠', h: 'Přestavek', x: 'trvalá stavba na vlastním pozemku přesahuje malou částí na malou část sousedova pozemku' },
        { i: '🏗️', h: 'Právo stavby', x: 'právo mít na cizím pozemku stavbu (i teprve ji postavit), nejdéle na 99 let; samo je nemovitou věcí' },
        { i: '🚪', h: 'Služebnost', x: '(věcné břemeno) vlastník zatížené věci něco strpí nebo se něčeho zdrží: okap, pastva, voda, sítě, cesta' }
      ] },
      { t: 'tree', title: 'Svěřenský fond', root: { h: 'Svěřenský fond', x: 'majetek vyčleněný zakladatelem k určitému účelu; nepatří zakladateli, správci ani příjemci a spravuje ho svěřenský správce', kids: [
        { h: 'Beneficient', x: 'ten, v jehož prospěch je majetek spravován' },
        { h: 'Obmyšlený', x: 'možný příjemce plnění z fondu' }
      ] } },
      { t: 'icons', title: 'Smlouvy a dary', items: [
        { i: '🔐', h: 'Závdavek', x: 'potvrzuje uzavření smlouvy, jistota splnění závazku' },
        { i: '🎁', h: 'Odvolání daru pro nouzi', x: 'dárce v nouzi může žádat vrácení nebo náhradu v penězích' },
        { i: '🙏', h: 'Výprosa', x: 'bezplatné a bezúčelné přenechání věci k užívání na neurčitou dobu' },
        { i: '🌾', h: 'Pacht', x: 'dočasné užívání <b>i požívání</b> věci: pachtýř sklízí a prodává úrodu, platí pachtovné nebo část výnosu' },
        { i: '👵', h: 'Výměnek', x: 'práva vyhrazená vlastníkem nemovitosti při prodeji (užívání části, péče)' },
        { i: '🎲', h: 'Odvážné smlouvy', x: 'prospěch / neprospěch závisí na nejisté události (pojištění, sázka)' }
      ] },
      { t: 'versus', title: 'Závdavek × záloha', x: 'Obojí je peněžní částka předaná při uzavírání smlouvy, ale s jiným účelem. Záloha je jen dřívější zaplacení části ceny – platba „na účet“ budoucího plnění, která nic nezajišťuje. Závdavek navíc potvrzuje, že smlouva byla uzavřena, a slouží jako jistota jejího splnění: když smlouvu nesplní ten, kdo závdavek dal, druhá strana si ho může nechat. Nesplní-li příjemce, může po něm druhý chtít dvojnásobek, nebo splnění smlouvy (§ 1808). Závdavek musí být odevzdán nejpozději při uzavření smlouvy.', cols: [
        { h: 'Závdavek', items: ['Potvrzuje uzavření smlouvy', 'Je jistotou, že závazek bude splněn'] },
        { h: 'Záloha', items: ['Předčasné plnění části ceny', 'Platba na účet ceny, není zajištění'] }
      ] }
    ] },
    { title: 'Věcná práva a vlastnické právo', blocks: [
      { t: 'p', x: 'Na rozdíl od smluv, které zavazují jen konkrétní smluvní strany, dávají věcná práva přímou moc nad určitou věcí a musí je respektovat úplně každý. Nejsilnějším a nejúplnějším věcným právem je vlastnické právo.' },
      { t: 'def', term: 'Věcná práva (absolutní majetková práva)', x: 'Práva k věci, která dávají úplné nebo částečné právní panství nad určitou věcí.', items: ['úprava v OZ (§ 976–1720); předmětem je věc (hmotná, nehmotná i věcná práva, pokud to jejich povaha připouští), určená individuálně', 'působí <b>proti všem</b> (erga omnes) – ostatní se musí zdržet zásahu nebo strpět výkon práva', 'které právo k majetku je absolutní, určuje jen zákon (taxativní výčet)', 'vážou se na věc: zástava nebo věcné břemeno zavazuje i dalšího vlastníka'] },
      { t: 'tree', title: 'Struktura věcných práv v OZ', root: { h: 'Věcná práva', x: '§ 976 an.', kids: [
        { h: 'Obecná ustanovení', x: '§ 976–986' },
        { h: 'Držba', x: '§ 987–1010' },
        { h: 'Vlastnictví', x: '§ 1011–1114' },
        { h: 'Spoluvlastnictví', x: '§ 1115–1157; bytové § 1158–1222; přídatné § 1223–1235' },
        { h: 'Věcná práva k cizím věcem', kids: [
          { h: 'Právo stavby', x: '§ 1240–1256' },
          { h: 'Věcná břemena', x: '§ 1257–1308 (služebnosti, reálná břemena)' },
          { h: 'Zástavní právo', x: '§ 1309–1394' },
          { h: 'Zadržovací právo', x: '§ 1395–1399' }
        ] },
        { h: 'Správa cizího majetku', x: '§ 1400–1474' }
      ] } },
      { t: 'p', x: 'Věc a její třídění (hmotná × nehmotná, movitá × nemovitá, součást × příslušenství) je v tématu <b>Právní vztahy, subjekty a objekty</b>.' },
      { t: 'warn', x: 'Přednáška říká, že se věcná práva nepromlčují. Platí to o <b>vlastnictví</b> (§ 614). Věcné břemeno se promlčet může: brání-li povinný vlastník ve výkonu a oprávněný se tři roky neozve (§ 633).' },
      { t: 'law', ref: 'Čl. 11 Listiny', x: '„Každý má právo vlastnit majetek. Vlastnické právo všech vlastníků má stejný zákonný obsah a ochranu. Dědění se zaručuje.“ Vyvlastnění nebo nucené omezení vlastnického práva je možné ve veřejném zájmu, na základě zákona a za náhradu. Vlastnictví zavazuje – nesmí být zneužito na újmu práv druhých ani v rozporu se zákonem chráněnými obecnými zájmy.' },
      { t: 'def', term: 'Vlastnické právo (§ 1011)', x: 'Přímé a výlučné právní panství individuálně určené osoby nad konkrétní věcí – nejsilnější a nejrozsáhlejší věcné právo.', items: ['vlastnictvím osoby je vše, co jí patří – věci hmotné i nehmotné, pokud to jejich povaha připouští', 'vlastník může se svým vlastnictvím v mezích právního řádu libovolně nakládat a vyloučit jiné osoby', 'všichni ostatní jsou povinni vlastníka nerušit'] },
      { t: 'table', head: ['Druh', 'Obsah'], rows: [
        ['Výlučné', 'všechna práva vykonává jeden vlastník'],
        ['Podílové spoluvlastnictví', 'věc patří více lidem podle podílů; podrobně v sekci Spoluvlastnictví. Zvláštním druhem je bytové spoluvlastnictví: byt vlastníš sám, společné části domu se sousedy'],
        ['Společné jmění manželů', 'manželé v něm nemají předem dané podíly; vzniká zpravidla uzavřením manželství a končí jeho zánikem, smlouvou nebo rozhodnutím soudu ho lze upravit či zrušit i dřív (téma Rodinné právo)']
      ] },
      { t: 'tip', x: 'Vlastnictví = právo k věci (věc ti patří), absolutní. Pohledávka z kupní smlouvy je naopak relativní – působí jen vůči prodávajícímu. Proto se vlastnictví hájí vůči komukoli, pohledávka jen vůči dlužníkovi.' }
    ] },
    { title: 'Omezení vlastnického práva a sousedská práva', blocks: [
      { t: 'p', x: 'Vlastník smí s věcí nakládat podle svého, ale ne bez hranic. Jeho svoboda končí tam, kde začíná právo souseda nebo důležitý zájem všech. Typickým příkladem jsou hluk, kouř nebo stín, které se přes hranici pozemku šíří samy. Právo tady hledá míru: běžné obtěžování musí soused snést, nepřiměřené ne. Zásah ve veřejném zájmu je možný také, ale jen za přísných podmínek a za náhradu.' },
      { t: 'ul', items: [
        '<b>Se souhlasem vlastníka:</b> věc přenechá na přechodnou dobu jinému nebo k ní zřídí věcné břemeno.',
        '<b>Ze zákona:</b> jen ve veřejném zájmu, který nelze uspokojit jinak, na nezbytnou dobu a v nezbytné míře, za <b>plnou náhradu</b> odpovídající míře dotčení (zpravidla v penězích, lze i jinak, ujednají-li strany). Ve stavu nouze či naléhavého veřejného zájmu lze vlastníkovu věc použít, nelze-li cíle dosáhnout jinak.',
        '<b>Vlastnictví zavazuje:</b> zákaz zneužití práva, zákaz rozporu se zákonem chráněnými obecnými zájmy, zákaz obtěžování jiného nad míru přiměřenou poměrům a činů, jejichž hlavním účelem je jiného obtěžovat či poškodit (generální klauzule).'
      ] },
      { t: 'p', x: 'Všechno, co k tobě proniká od souseda, označuje zákon slovem <b>imise</b>: hluk, kouř, pach, stín i zatoulané slepice. Snášet musíš jen to, co je v daném místě běžné. Kokrhání na vesnici ano, každonoční disko v řadovém domku ne. Aby ses mohl bránit, musí být obtěžování nepřiměřené místním poměrům a zároveň podstatně omezovat obvyklé užívání tvého pozemku.' },
      { t: 'table', head: ['Sousedské omezení', 'Pravidlo'], rows: [
        ['<b>Imise</b> (§ 1013)', 'vlastník nesmí obtěžovat souseda nad míru přiměřenou místním poměrům. Přímo přivádět imise, třeba svést okap na jeho zahradu, nesmí vůbec, nemá-li k tomu zvláštní právo. Ruší-li úředně schválený provoz, má soused jen právo na peněžní náhradu; překročí-li provoz povolený rozsah, může žádat i zdržení'],
        ['Cizí věc na pozemku', 'vlastník pozemku ji bez zbytečného odkladu vydá vlastníku nebo mu umožní ji vyhledat a odnést; vlastník smí stíhat na cizím pozemku zvíře nebo roj včel; vletí-li roj do cizího obsazeného úlu, nabývá vlastník úlu roj bez náhrady. Škodu způsobenou věcí, zvířetem či rojem může vlastník pozemku požadovat'],
        ['Plody ze sousedního pozemku', 'plody spadlé na zem ze stromů a keřů na sousední pozemek náleží jeho vlastníku (ne na veřejný statek)'],
        ['Ohrožení stavby nebo pozemku', 'nelze zbavit sousedovu stavbu opory zbouráním vlastní zdi ani dělat výkopy vyvolávající sesuv. Má-li soused rozumný důvod, může chtít, aby vlastník nesázel stromy těsně u hranice nebo je odstranil'],
        ['Vzdálenost stromů (§ 1017)', '<b>3 m</b> u stromů obvykle vyšších než 3 m, <b>1,5 m</b> u ostatních, neurčuje-li předpis nebo místní zvyklost jinak; neplatí pro les, sad, rozhradu a chráněný strom'],
        ['Vstup na pozemek', 'vlastník umožní sousedovi vstup v době, rozsahu a způsobem nezbytným k údržbě nebo hospodaření, nelze-li cíle dosáhnout jinak; soused nahradí újmu'],
        ['Rozhrady', 'ploty, zdi, meze apod. mezi sousedními pozemky se považují za společné; společnou zeď každý užívá na své straně do poloviny tloušťky a nesmí ji ohrozit'],
        ['Nezbytná cesta', 'nemá-li nemovitost dostatečné spojení s veřejnou cestou, může vlastník žádat, aby mu soused za náhradu povolil cestu přes svůj pozemek; soud ji povolí jen v potřebném rozsahu a s co nejmenší zátěží souseda, i jako služebnost. Pouhé pohodlí nestačí (§ 1032)']
      ] }
    ] },
    { title: 'Spoluvlastnictví (doplněno)', blocks: [
      { t: 'p', x: 'Jedna věc může patřit víc lidem najednou: sourozenci zdědí chalupu, kamarádi si společně koupí loď. Každému pak nepatří určitý pokoj nebo kus paluby, ale <b>podíl</b> na celé věci vyjádřený zlomkem nebo procentem. Všichni smějí věc užívat, jen musí respektovat stejné právo ostatních. Zákon proto řeší tři otázky: kdo rozhoduje, co se děje při prodeji podílu a jak ze spoluvlastnictví odejít.' },
      { t: 'def', term: 'Podílové spoluvlastnictví (§ 1115 an.)', x: 'Vlastnické právo k jedné věci, které náleží společně více osobám podle podílů.', items: ['podíl určuje <b>váhu hlasu</b> i účast na výnosech a nákladech', 'má se za to, že podíly jsou <b>stejné</b>, neplyne-li z kupní smlouvy nebo dědění něco jiného', 'navenek jsou spoluvlastníci zavázáni <b>společně a nerozdílně</b>: opravář může chtít celou cenu po kterémkoli z nich (§ 1127)'] },
      { t: 'p', x: 'O společné věci se hlasuje a hlasy se počítají podle velikosti podílů, ne podle počtu lidí. Čím větší zásah, tím silnější souhlas je potřeba. O hlasování musejí všichni vědět předem, jinak rozhodnutí vůči všem nepůsobí; výjimkou je havárie, která nepočká.' },
      { t: 'table', head: ['O čem se rozhoduje', 'Kolik hlasů'], rows: [
        ['Běžná správa (§ 1128): drobná oprava, pojištění, volba správce', 'více než polovina'],
        ['Významná záležitost (§ 1129): přestavba, změna účelu', 'alespoň dvě třetiny'],
        ['Zatížení celé věci nebo omezení spoluvlastníků na víc než 10 let (§ 1132)', 'všichni'],
        ['Zástava kvůli úvěru na zlepšení nebo obnovu společné věci (§ 1133)', 'alespoň dvě třetiny']
      ] },
      { t: 'ex', x: 'Anna má polovinu chalupy, Boris třetinu a Cyril šestinu. V šestinách mají 3, 2 a 1 hlas.', items: ['Anna sama (3/6) neprosadí ani opravu okapu. Má přesně polovinu, potřebuje víc.', 'Anna s Cyrilem (4/6) mají přesně dvě třetiny, takže schválí i přestavbu na penzion.', 'Anna s Borisem (5/6) nemohou zřídit sousedovi služebnost cesty přes zahradu. K tomu potřebují i Cyrila.', 'Z nájemného 60 000 Kč dostane Anna 30 000 Kč, Boris 20 000 Kč a Cyril 10 000 Kč.'] },
      { t: 'svg', title: 'Kolik hlasů je potřeba', x: ZPN.spoluvlVetsiny(), cap: 'Šířka úseku odpovídá podílu, vybarvení jsou ti, kdo hlasují pro. Červená čára je hranice, na kterou musí vybarvená část dosáhnout; u běžné správy ji musí překročit.' },
      { t: 'p', x: 'Přehlasovaný není bez ochrany. U významné záležitosti, nebo když mu rozhodnutí hrozí těžkou újmou, se může obrátit na soud. Má na to jen <b>30 dnů</b> od přijetí rozhodnutí, potom jeho právo zaniká. Nevěděl-li o rozhodování, běží lhůta, až se o něm dozvěděl nebo dozvědět mohl. Soud rozhodne na návrh i tehdy, když se potřebná většina vůbec nenajde, třeba při patu dvou polovičních vlastníků (§ 1139).' },
      { t: 'def', term: 'Prodej podílu a předkupní právo (§ 1123–1124)', x: 'Svůj podíl smí každý prodat nebo darovat bez souhlasu ostatních.', items: ['předkupní právo mají ostatní jen tehdy, když vznik spoluvlastnictví <b>nemohli ovlivnit</b>, typicky po zdědění', 'trvá <b>6 měsíců</b> od vzniku spoluvlastnictví a platí i pro darování; tehdy podíl vykoupí za obvyklou cenu', 'neplatí při převodu jinému spoluvlastníkovi, manželovi, sourozenci nebo příbuznému v řadě přímé'] },
      { t: 'p', x: 'Kdo si loď společně koupil, předkupní právo tedy ze zákona nemá, spoluvlastníky si přece vybral. Dědicové si je nevybrali, a proto jim zákon dává půl roku na to, aby mezi sebe nemuseli pustit cizího člověka.' },
      { t: 'p', x: 'Ve spoluvlastnictví nemusí nikdo zůstat proti své vůli (§ 1140). Jen nesmí žádat o zrušení v nevhodnou dobu nebo proto, aby ostatním uškodil. Nejjednodušší je <b>dohoda všech</b>: věc si rozdělí, prodají ji a rozdělí si peníze, nebo si ji jeden nechá a ostatní vyplatí. U nemovitosti musí být dohoda písemná. Když se nedohodnou, rozhodne na návrh kohokoli z nich soud a drží se pevného pořadí.' },
      { t: 'flow', title: 'Jak soud spoluvlastnictví vypořádá', steps: [
        { h: 'Rozdělení věci', x: 'jde-li to bez podstatného snížení hodnoty (louku ano, dům obvykle ne)' },
        { h: 'Přikázání za náhradu', x: 'věc dostane jeden nebo více spoluvlastníků a ostatní vyplatí' },
        { h: 'Dražba', x: 'nechce-li věc nikdo, prodá se a výtěžek se rozdělí' }
      ] },
      { t: 'ex', x: 'Chalupa Anny, Borise a Cyrila má cenu 1 200 000 Kč a rozdělit ji nejde. Nechá-li si ji Anna, vyplatí Borisovi za jeho třetinu 400 000 Kč a Cyrilovi za šestinu 200 000 Kč. Výlučnou vlastnicí se stane vkladem do katastru.' },
      { t: 'warn', x: 'Přednáška zmiňuje jen rozhodování většinou podílů. Ta stačí pro běžnou správu, ne pro významné záležitosti a zatížení věci.' }
    ] },
    { title: 'Nabytí a zánik vlastnictví', blocks: [
      { t: 'p', x: 'Vlastnické právo k věci lze nabýt různými právními způsoby – klíčové je rozlišit, zda vzniká nově a nezávisle na komkoli dřívějším (originárně), nebo zda přechází od předchozího vlastníka (derivativně), a v jakém okamžiku k nabytí dochází.' },
      { t: 'versus', title: 'Originární × derivativní nabytí', x: 'Rozdíl je v tom, odkud nabyvatel své právo má. Při originárním (původním) nabytí nezáleží na tom, jestli a komu věc patřila dřív: vyrobíš novou věc, přivlastníš si věc, která nikomu nepatří, nebo ji vydržíš. Patří sem i zabavení věci státem, protože stát své právo neodvozuje od vůle dosavadního vlastníka. Při derivativním (odvozeném) nabytí získáš jen takové právo, jaké měl předchůdce: koupíš kolo, zdědíš dům.', cols: [
        { h: 'Originární (původní)', items: ['právo vzniká poprvé nebo nezávisle na předchůdci', 'nově vyrobená věc, zkonfiskovaná věc', 'přivlastnění, přírůstek, vydržení'] },
        { h: 'Derivativní (odvozené)', items: ['nabyvatel odvozuje právo od předchůdce', 'kupní či darovací smlouva, dědění', 'převod × přechod'] }
      ] },
      { t: 'versus', title: 'Převod × přechod', x: 'V obou případech vlastníka vystřídá někdo další. Rozdíl je v tom, zda to vlastník chtěl. Do katastru se v obou případech zapisuje <b>vkladem</b>. Při koupi bytu se kupující stane vlastníkem teprve vkladem, a to zpětně k okamžiku, kdy úřad dostal návrh. Při dědění vlastnictví přešlo už smrtí a vklad ho jen zapíše. Za návrh na vklad se platí 2 000 Kč, při podání na elektronickém formuláři o 20 % méně.', cols: [
        { h: 'Převod', items: ['Důvod: vlastník <b>chce</b> věc předat', 'Příklad: koupě, darování', 'Nemovitost: vlastnictví vznikne vkladem'] },
        { h: 'Přechod', items: ['Důvod: jiná skutečnost než vůle vlastníka', 'Příklad: smrt, příklep v dražbě, rozhodnutí soudu', 'Nemovitost: vklad zapíše změnu, která už nastala'] }
      ] },
      { t: 'warn', x: 'Přednáška uvádí u přechodu „záznam zdarma“. Podle dnešního katastrálního zákona se vlastnictví zapisuje vkladem vždy; záznam slouží jen pro správu majetku státu, obcí a krajů (§ 11 a § 19).' },
      { t: 'tree', title: 'Nabývací tituly (právní skutečnosti, z jejichž účinků se nabývá)', root: { h: 'Nabytí vlastnictví', kids: [
        { h: 'Smlouva', kids: [
          { h: 'Movitá věc', x: 'jednotlivě určená (tohle kolo) účinností smlouvy; druhově určená (10 kg jablek) až oddělením od ostatních' },
          { h: 'Nemovitá věc', x: 'smlouva + vklad do katastru (účinky zpětně k podání návrhu)' }
        ] },
        { h: 'Dědictví', x: 'okamžikem smrti zůstavitele' },
        { h: 'Rozhodnutí orgánu veřejné moci', x: 'dnem určeným v rozhodnutí, jinak dnem právní moci (§ 1114)' },
        { h: 'Jiné skutečnosti stanovené zákonem', kids: [
          { h: 'Přivlastnění a nález' }, { h: 'Přírůstek', x: 'přirozený, umělý, smíšený' }, { h: 'Vydržení' }, { h: 'Nabytí od neoprávněného' }
        ] }
      ] } },
      { t: 'ex', x: 'V pondělí podepíšeš smlouvu o koupi konkrétního kola z bazaru, vyzvedneš si ho v pátek. Vlastníkem jsi už od pondělí, pokud sis s prodávajícím nedomluvil něco jiného. Přednáška sice uvádí převzetí věci, zákon ale spojuje převod s účinností smlouvy (§ 1099).' },
      { t: 'p', x: '<b>Přivlastnění a nález:</b> věc, která nikomu nepatří, si může každý přivlastnit, nebrání-li tomu zákon nebo právo jiného. Opuštěná movitá věc nepatří nikomu, opuštěná nemovitost připadá státu. <b>Ztracená věc není opuštěná:</b> vlastníkem zůstává ten, kdo ji ztratil, a nálezce ji musí vrátit nebo nález oznámit obci. Náleží mu nálezné, zpravidla desetina ceny. Nepřihlásí-li se vlastník, stane se nálezce po třech letech od vyhlášení nálezu vlastníkem (§ 1057).' },
      { t: 'p', x: '<b>Přírůstek:</b> k tvé věci něco přibude a patří ti to s ní – jablka na stromě, hříbě tvé klisny, dům postavený na tvém pozemku. <b>Nabytí od neoprávněného (doplněno):</b> prodávající vlastníkem nebyl, přesto se jím staneš ty, pokud jsi byl v dobré víře a koupil jsi například v běžném obchodě nebo od někoho, komu vlastník věc svěřil (§ 1109). U věci ztracené nebo ukradené zákon chrání spíš původního vlastníka.' },
      { t: 'def', term: 'Vydržení (§ 1089–1095)', x: 'Nabytí vlastnictví dlouhou, nepřerušenou a poctivou držbou.', items: ['držitel je poctivý, držba je <b>pravá</b> a opírá se o právní důvod, který by stačil, kdyby převodce byl vlastníkem', 'movitá věc <b>3 roky</b>, nemovitá <b>10 let</b>; započte se i poctivá a řádná držba předchůdce', 'držba se přeruší, když ji držitel nevykonává <b>déle než rok</b>', '<b>mimořádné vydržení</b> po dvojnásobné době (6 / 20 let): právní důvod se už neprokazuje, prokázaný nepoctivý úmysl ho ale vylučuje'] },
      { t: 'ex', x: 'Karel koupil louku a prodávající mu ukázal i pruh, který podle katastru patří sousedovi. Karel ho v dobré víře deset let kosil. Když se omyl při měření ukáže, je Karel vlastníkem pruhu: vydržel ho. Kdyby od začátku věděl, že pruh jeho není, nevydržel by nic.' },
      { t: 'p', x: 'S vydržením se pletou lhůty pro <b>opuštění</b>. Nevykonává-li vlastník své právo k movité věci tři roky nebo k nemovité deset let, má se za to, že ji opustil. Věc nepatrné hodnoty odložená na veřejném místě, třeba plechovka na lavičce, se za opuštěnou považuje hned.' },
      { t: 'tree', title: 'Zánik vlastnictví', root: { h: 'Zánik vlastnického práva', kids: [
        { h: 'Absolutní', x: 'vlastnictví zaniká a nikdo jiný ho nenabývá', kids: [
          { h: 'Z vůle vlastníka', x: 'opuštění věci, spotřebování, zničení' },
          { h: 'Nezávisle na vůli', x: 'zánik věci (povodeň, zemětřesení)' }
        ] },
        { h: 'Relativní', x: 'právo nabývá jiný subjekt', kids: [
          { h: 'Z vůle vlastníka', x: 'smlouva (prodej)' },
          { h: 'Nezávisle na vůli', x: 'smrt (dědění), vydržení jinou osobou, rozhodnutí státního orgánu' }
        ] }
      ] } }
    ] },
    { title: 'Držba', blocks: [
      { t: 'p', x: 'Držba je něco jiného než vlastnictví. Vlastnictví je právo, držba skutečnost: kdo s věcí zachází jako se svou. Obvykle je vlastník i držitelem, ale zloděj je držitelem také, jen vlastníkem není. Nájemce naopak věc sice má u sebe, ale ví, že je cizí, a proto ji jako vlastník nedrží. Rozlišovat to má smysl, protože právo pokojný stav chrání a poctivému držiteli dovolí stát se po určité době vlastníkem.' },
      { t: 'def', term: 'Držba', x: 'Faktický výkon práva pro sebe (§ 987).', items: ['dva prvky: faktická moc + vůle vykonávat právo pro sebe', 'držitel vlastnického práva zachází s věcí jako s vlastní', 'držet lze i jiné právo, například služebnost cesty', 'objektem je právo, které lze převést na jiného a které připouští trvalý nebo opakovaný výkon; osobní právo předmětem držby ani vydržení není'] },
      { t: 'table', head: ['Znak držby', 'Obsah'], rows: [
        ['<b>Řádná</b>', 'zakládá se na platném právním důvodu; kdo se ujme držby bezprostředně bez rušení cizí držby, z vůle předchozího držitele nebo na základě výroku orgánu veřejné moci'],
        ['<b>Poctivá</b>', 'držitel má z přesvědčivého důvodu za to, že mu právo náleží; nepoctivě drží ten, kdo ví nebo musí z okolností zjevně vědět, že mu právo nenáleží'],
        ['<b>Pravá</b>', 'nezískaná svémocně, potají nebo lstí, ani neproměňuje v trvalé právo to, co bylo jen vyprošeno']
      ] },
      { t: 'tip', x: 'Má se za to, že držba je <b>řádná, poctivá a pravá</b> – opak je třeba prokázat.' },
      { t: 'versus', title: 'Poctivý × nepoctivý držitel', x: 'Poctivý držitel věří, že mu věc právem náleží, například když koupil kolo od někoho, kdo se tvářil jako vlastník. Zákon ho chrání: smí věc užívat, brát plody a není nikomu odpovědný, a dokonce má nárok na úhradu nákladů, které na věc účelně vynaložil. Nepoctivý držitel ví (nebo musí vědět), že mu věc nepatří, a proto musí vydat vše, co z držby získal, a nahradit škodu. Nárok na úhradu nutných nákladů potřebných k zachování podstaty věci ale má i on.', cols: [
        { h: 'Poctivý držitel', items: ['smí věc držet, užívat, zničit i jinak s ní nakládat v mezích právního řádu a není nikomu odpovědný', 'náleží mu plody po oddělení a vybrané užitky', 'hradí se mu nutné a účelně vynaložené náklady (do výše přítomné hodnoty); běžné udržovací náklady ne'] },
        { h: 'Nepoctivý držitel', items: ['vydá veškerý užitek z držby a nahradí i ten, který by získala zkrácená osoba', 'nahradí veškerou škodu z držby', 'je mu uhrazena náhrada nutných nákladů na zachování podstaty věci'] }
      ] },
      { t: 'versus', title: 'Vlastnictví × držba × detence (detence doplněno)', x: 'Tři pojmy popisují tři různé vztahy k věci. Vlastnictví je právo: věc ti patří, i když ji právě nemáš u sebe, třeba když jsi kolo půjčil. Držba je faktický stav, kdy někdo vykonává právo pro sebe, jako by mu věc patřila – i ten, kdo kolo koupil od zloděje, je držitel, přestože vlastníkem není; poctivý řádný držitel se může stát vlastníkem vydržením. Detence je držení věci pro někoho jiného: kamarád, kterému jsi kolo půjčil, je detentor – kolo má u sebe, ale ví, že je tvoje, a proto ho nikdy nevydrží.', cols: [
        { h: 'Vlastnictví', items: ['Právo k věci', 'Věc patří vlastníkovi', 'Nejširší věcné právo'] },
        { h: 'Držba', items: ['Skutečný stav – výkon práva pro sebe', 'Držitel drží jako vlastník či jiný oprávněný', 'Poctivá a pravá držba s právním důvodem vede k vydržení'] },
        { h: 'Detence', items: ['Držení věci pro někoho jiného', 'Detentor (nájemce, vypůjčitel) nedrží pro sebe', 'Bez vydržení'] }
      ] }
    ] },
    { title: 'Věcná práva k věci cizí', blocks: [
      { t: 'p', x: 'Věc může patřit tobě, a přesto k ní může mít určité právo někdo jiný: soused smí chodit přes tvou zahradu, banka má v zástavě tvůj byt. Takovým právům se říká věcná práva k věci cizí. Zákon zná čtyři: právo stavby, věcná břemena, zástavní právo a zadržovací právo.' },
      { t: 'def', term: 'Věcné právo k věci cizí', x: 'Právo, které dává oprávněnému omezenou moc nad věcí patřící někomu jinému.', items: ['vlastníka <b>omezuje</b>, ale vlastnictví mu nebere', 'působí <b>vůči všem</b>, ne jen vůči tomu, kdo ho zřídil', 'vázne na věci: když se pozemek prodá, zavazuje i <b>nového vlastníka</b>'] },
      { t: 'p', x: 'Podle účelu se dělí na dvě skupiny. <b>Právo stavby</b> a <b>věcná břemena</b> umožňují cizí věc používat nebo z ní něco dostávat. <b>Zástavní</b> a <b>zadržovací právo</b> zajišťují dluh: věřitel věc neužívá, ale může se z ní uspokojit, když dlužník nezaplatí. Při koupi nemovitosti se proto vždy dívej do katastru, co na ní vázne.' },
      { t: 'tree', title: 'Čtyři věcná práva k věci cizí', root: { h: 'Věcná práva k věci cizí', kids: [
        { h: 'Právo stavby', x: 'mít na cizím pozemku nebo pod ním stavbu, i teprve ji postavit; nejdéle 99 let; samo je nemovitou věcí' },
        { h: 'Věcná břemena', x: 'omezují vlastníka zatížené věci ve prospěch jiného', kids: [
          { h: 'Služebnost', x: 'vlastník je pasivní: něco strpí nebo se něčeho zdrží (nechá souseda chodit přes pozemek)' },
          { h: 'Reálné břemeno', x: 'vlastník musí být aktivní: něco dává nebo koná (každý rok dodá dřevo); jen u věci ve veřejném seznamu' }
        ] },
        { h: 'Zástavní právo', x: 'při nezaplacení se věřitel uspokojí z výtěžku prodeje zástavy' },
        { h: 'Zadržovací právo', x: 'věřitel nevydá cizí movitou věc, dokud nedostane zaplaceno' }
      ] } },
      { t: 'warn', x: 'Slajd označuje služebnosti jako „in personam“ a reálná břemena jako „in rem“. Obojí je ale <b>věcné právo</b> a zavazuje i dalšího vlastníka. Rozdíl je jen v tom, zda je vlastník pasivní, nebo aktivní.' },
      { t: 'p', x: '<b>Služebnost</b> může patřit k pozemku (pozemková: kdokoli vlastní chatu vzadu, smí jezdit přes přední pozemek) nebo určitému člověku (osobní: babička smí dožít v bytě, který darovala vnukovi). Zákon popisuje například služebnost inženýrské sítě, opory cizí stavby, okapu, vody, pastvy, stezky a cesty. <b>Stezka</b> slouží k chůzi a jízdě na kole, <b>cesta</b> i k jízdě autem. Pevnou šířku zákon neurčuje, rozhoduje místo a potřeba; rozměry z přednášky (60 cm a 3 m) ber jen jako orientační.' },
      { t: 'p', x: '<b>Zástavní právo</b> zajišťuje dluh i s příslušenstvím, smluvní pokutu jen při zvláštním ujednání. Zástavou může být každá věc, s níž lze obchodovat, i ta, kterou zástavce teprve získá. Věřitel si zástavu nesmí před splatností prostě nechat; když dlužník nezaplatí, prodá se a věřitel dostane peníze do výše pohledávky. Zbytek patří tomu, kdo zástavu dal.' },
      { t: 'p', x: '<b>Zadržovací právo</b> má ten, kdo má cizí movitou věc u sebe oprávněně a měl by ji vydat svému dlužníkovi. Dluh musí být zpravidla <b>splatný</b>. Před splatností smí věc zadržet jen výjimečně, třeba když dlužník prohlásí, že nezaplatí (§ 1395). Zadržení musí dlužníkovi oznámit a o věc se starat. Kdo věc získal násilím nebo lstí, zadržet ji nesmí.' }
    ] },
    { title: 'Vznik a zánik věcných práv k věci cizí (doplněno)', blocks: [
      { t: 'p', x: 'Protože tato práva působí vůči všem, musí být poznat, že existují. U nemovitosti proto nestačí podepsat smlouvu: právo vznikne až <b>zápisem do katastru</b>. U movité věci plní stejnou úlohu to, že ji má věřitel u sebe. Zápis se vyžaduje i při zrušení dohodou, jinak by se na katastr nedalo spolehnout.' },
      { t: 'table', head: ['Právo', 'Příklad', 'Vznik', 'Zánik'], rows: [
        ['<b>Právo stavby</b> (§ 1240 an.)', 'na obecním pozemku si postavíš garáž', 'smlouvou a zápisem do katastru; vydržením; rozhodnutím úřadu, stanoví-li to zákon', 'uplynutím doby (nejdéle 99 let), dohodou'],
        ['<b>Služebnost</b> (§ 1257 an.)', 'soused smí chodit přes tvou zahradu', 'smlouvou (u nemovitosti se zápisem), závětí, vydržením, ze zákona, rozhodnutím', 'trvalou změnou, kvůli níž věc už neslouží; dohodou a výmazem; uplynutím doby; osobní smrtí oprávněného'],
        ['<b>Reálné břemeno</b> (§ 1303 an.)', 'vlastník statku dodává rodičům mléko a dřevo', 'smlouvou a zápisem do katastru', 'stejně jako služebnost; časově neomezené musí jít vykoupit'],
        ['<b>Zástavní právo</b> (§ 1309 an.)', 'banka má v zástavě byt kvůli hypotéce', 'zástavní smlouvou a zápisem (nemovitost) nebo odevzdáním věci (movitá)', 'zaplacením dluhu, zánikem zástavy, vzdáním se, vrácením zástavy, složením její ceny, uplynutím doby'],
        ['<b>Zadržovací právo</b> (§ 1395 an.)', 'autoservis nevydá auto, dokud nezaplatíš opravu', 'jednostranně: věřitel věc zadrží', 'zánikem dluhu nebo věci, vzdáním se, trvalou ztrátou věci z moci věřitele, poskytnutím jistoty']
      ] },
      { t: 'p', x: 'Zástava i zadržení jsou závislé na dluhu: zaplatíš-li ho, zaniknou samy a v katastru se jen vymaže zápis. Služebnost naproti tomu nezanikne ani tehdy, když oba pozemky koupí jeden člověk (§ 1301). Vydržené právo stavby trvá 40 let, soud může dobu ze spravedlivých důvodů změnit. Po skončení práva stavby připadne stavba vlastníkovi pozemku a stavebník dostane, není-li dohodnuto jinak, polovinu její hodnoty (§ 1255).' },
      { t: 'ex', x: 'Petr si koupí chalupu a v katastru najde dva zápisy: služebnost cesty pro souseda a zástavní právo banky za dluh prodávajícího. Obojí by přešlo s chalupou na něj. Soused by přes dvůr jezdil dál a banka by mohla chtít chalupu prodat, kdyby prodávající nesplácel. Petr proto trvá na tom, aby se z kupní ceny nejdřív doplatil úvěr a zástava se vymazala. Služebnost zůstane, leda by se soused vzdal svého práva dohodou.' },
      { t: 'p', x: 'Smlouva o zástavě movité věci musí být písemná, pokud věc zůstává u toho, kdo ji zastavil. Zvláštní přísnost platí u nemovitosti, která se do katastru nezapisuje: smlouva musí mít podobu veřejné listiny a zástavní právo vzniká zápisem do rejstříku zástav. Jako věcné právo lze sjednat i <b>předkupní právo</b> k nemovitosti, zapsané v katastru – viz téma Vybrané smlouvy.' }
    ] },
    { title: 'Ochrana vlastnictví', blocks: [
      { t: 'p', x: 'Někdo ti odmítne vrátit půjčené kolo. Jindy soused parkuje na tvém pozemku. V obou případech se můžeš bránit, ale pokaždé potřebuješ něco jiného. Nejdřív si proto ujasni, zda chceš věc zpět, zastavit rušení, nebo odstranit nejistotu o tom, kdo je vlastník. Podle toho zvolíš žalobu.' },
      { t: 'tree', title: 'Čím se bránit', root: { h: 'Ochrana vlastnického práva', x: 'soukromé žaloby, ochrana držby a svépomoc', kids: [
        { h: 'Věc neprávem zadržena', kids: [
          { h: 'Vlastnická (reivindikační, vindikační) žaloba', x: '§ 1040–1041 – vydání věci, vyklizení bytu' }
        ] },
        { h: 'Rušení jinak než zadržením', kids: [
          { h: 'Zápůrčí (negatorní) žaloba', x: '§ 1042 – zdržet se zásahů (imise, parkování, cizí stavba)' }
        ] },
        { h: 'Vlastnictví neumím dokázat', kids: [
          { h: 'Publiciánská žaloba', x: '§ 1043 – poctivý držitel se brání jako vlastník' }
        ] },
        { h: 'Nejistota o právu', kids: [
          { h: 'Žaloba na určení', x: '§ 80 o. s. ř. – soud určí, zda právo existuje' }
        ] }
      ] } },
      { t: 'ul', items: [
        '<b>Vlastnická žaloba:</b> musíš doložit, že věc je tvoje, a popsat ji tak, aby se nedala zaměnit. U kola pomůže číslo rámu, doklad o koupi a fotografie. Neuspěješ, má-li druhý právo věc držet, třeba podle výpůjčky, která ještě neskončila.',
        '<b>Zápůrčí žaloba:</b> přesně popíšeš rušení, kterého se má soused zdržet. Nepomůže, má-li k němu soused právo, například služebnost cesty.',
        '<b>Publiciánská žaloba:</b> kolo sis poctivě koupil v bazaru, doklad nemáš a soused si ho vezme. Nemusíš dokazovat, komu patřilo dřív. Stačí, že jsi držbu nabyl poctivě, řádně a pravým způsobem a soused má slabší důvod nebo žádný.',
        '<b>Určovací žaloba:</b> v katastru je zapsán někdo jiný než skutečný vlastník. Musíš mít na určení <b>naléhavý právní zájem</b>, tedy vysvětlit, k čemu ti samotný výrok soudu bude. Vydat věc takový rozsudek nikomu nenařídí.'
      ] },
      { t: 'warn', x: 'Seminář uvádí u publiciánské žaloby § 1044. Domnělého vlastníka chrání <b>§ 1043</b>; § 1044 dovoluje bránit se i tomu, kdo má věc jen u sebe, třeba vypůjčiteli.' },
      { t: 'p', x: 'Vedle žalob o vlastnictví existují dvě rychlejší cesty <i>(doplněno)</i>. <b>Ochrana držby</b> vrací věci do původního stavu a neřeší, kdo je vlastník. Kdo tě z držby vypudil, toho můžeš žalovat na její obnovení, ale musíš to stihnout do <b>šesti týdnů</b> od chvíle, kdy ses o zásahu a rušiteli dozvěděl, nejdéle do roka (§ 1007–1008). Vlastnická žaloba takovou lhůtu nemá, protože vlastnictví se nepromlčuje.' },
      { t: 'p', x: '<b>Svépomoc</b> (§ 14) znamená, že si své právo výjimečně uhájíš sám. Musí být ohrožené, pomoc úřadů by zjevně přišla pozdě a prostředky musí být přiměřené. Zloději smíš kolo vytrhnout přímo při krádeži. Jít si pro něj za týden k němu domů už ne, to je úkol policie a soudu.' },
      { t: 'ex', x: 'Kamarád odmítá vrátit půjčené kolo, ačkoli výpůjčka skončila: podáš <b>vlastnickou žalobu</b> na vydání. Soused bez dovolení parkuje na tvé zahradě: <b>zápůrčí žalobou</b> chceš, aby toho nechal. Postaví-li tam bez práva i garáž, můžeš navrhnout, aby soud nařídil její odstranění na sousedovy náklady (§ 1085). Soud přitom přihlédne k tomu, zda stavěl v dobré víře.' }
    ] }
  ],
  mistakes: [
    'Uvést, že NOZ má 5 částí s dědictvím v relativních právech. Správně: <b>dědické právo je součást 3. části</b> (absolutní majetková práva, § 976–1720), relativní práva jsou § 1721–3014.',
    'Zaměnit <b>závdavek</b> (jistota uzavření smlouvy) a <b>zálohu</b> (část ceny předem).',
    'Zaměnit účinnost NOZ (1. 1. 2014) s datem přijetí (zákon 89/2012 Sb. byl přijat v roce 2012).',
    'Tvrdit, že NOZ obsahuje zásadu rovnosti stran – výslovně ji neobsahuje, je postaven na autonomii vůle a ochraně slabší strany.',
    'Zaměnit § 4 (průměrný člověk, běžná péče) a § 5 (odborná péče při výkonu povolání).',
    'Zaměnit <b>držbu</b> a <b>vlastnictví</b>; <b>detentora</b> (drží pro jiného) a držitele (drží pro sebe).',
    'Zaměnit <b>vlastnickou (vindikační)</b> žalobu (vydání věci) a <b>negatorní</b> (zdržení se rušení jinak než zadržením).',
    'Myslet si, že při dědění stačí „záznam“ nebo že movitou věc nabudeš až převzetím. Vlastnictví se do katastru píše vkladem a u konkrétní movité věci rozhoduje účinnost smlouvy.',
    'Myslet si, že právo stavby = stavba: je to <b>právo</b> mít na cizím pozemku stavbu (a samo je nemovitou věcí).'
  ],
  qa: [
    { q: 'Co je NOZ a kdy nabyl účinnosti?', a: 'Zákon č. 89/2012 Sb., občanský zákoník, účinný od <b>1. 1. 2014</b>; nahradil občanský zákoník 40/1964 Sb. a obchodní zákoník. Sjednotil soukromé právo (občanské, rodinné, obchodní) a navázal na tradici (vládní návrh zákoníku z roku 1937).' },
    { q: 'Jaké jsou cíle nového občanského zákoníku?', a: 'Kodifikace a sjednocení soukromého práva, posílení smluvní autonomie, ochrana slabší strany (spotřebitelé, nezletilí, osoby se sníženou způsobilostí), ochrana lidské důstojnosti a osobnosti, návrat k tradičním principům a terminologii.' },
    { q: 'Jak je NOZ strukturován?', a: 'Pět částí: obecná (§ 1–654), rodinné právo (§ 655–975), absolutní majetková práva (§ 976–1720, tj. věcná práva a dědictví), relativní majetková práva (§ 1721–3014), společná, přechodná a závěrečná ustanovení (§ 3015–3081). Zákon končí § 3081.' },
    { q: 'Které předpisy byly přijaty současně s NOZ a které zrušeny?', a: 'Přijaty: 89/2012 (NOZ), 90/2012 (zákon o obchodních korporacích), 91/2012 (o mezinárodním právu soukromém). Zrušeny např. občanský zákoník 40/1964, obchodní zákoník 513/1991, zákon o rodině 94/1963, zákon o vlastnictví bytů, o sdružování občanů, o o.p.s.' },
    { q: 'Jaké jsou základní zásady NOZ?', a: 'Autonomie vůle (smluvní svoboda) a dispozitivnost, poctivost a dobrá víra, zákaz zneužití práva, ochrana dobrých mravů a veřejného pořádku, ochrana slabší strany, právní jistota, ochrana osobnosti, pacta sunt servanda, nikdo nesmí těžit z vlastního bezpráví.' },
    { q: 'Co říká § 4 a § 5 NOZ?', a: '§ 4: každá svéprávná osoba má rozum průměrného člověka i schopnost jej užívat s běžnou péčí a opatrností – lze to od ní očekávat. § 5: kdo se přihlásí k odbornému výkonu (profesi), dává najevo, že jedná se znalostí a pečlivostí, která je s povoláním spojena (odborná péče, významné pro náhradu škody).' },
    { q: 'Jaký je rozdíl mezi závdavkem a zálohou?', a: 'Závdavek potvrzuje uzavření smlouvy a je jistotou, že závazek bude splněn. Nesplní-li ten, kdo ho dal, druhá strana si ho může ponechat; nesplní-li příjemce, lze po něm chtít dvojnásobek, nebo splnění dluhu, a není-li už možné, náhradu škody. Záloha je předem poskytnutá část plnění (ceny) – není to zajištění.' },
    { q: 'Vysvětlete pojmy beneficient a obmyšlený.', a: 'Svěřenský fond: majetek je vyčleněn k určitému účelu, i jen na omezenou dobu, a spravuje ho svěřenský správce. Beneficient je osoba, v jejíž prospěch je majetek spravován; obmyšlený je možný příjemce plnění z fondu.' },
    { q: 'Co je vlastnictví a jak se nabývá?', a: 'Vlastnictví (§ 1011) je přímé a výlučné právní panství nad věcí, nejsilnější věcné právo; vlastník s věcí v mezích práva libovolně nakládá a vylučuje ostatní. Nabytí <b>originární</b> (přivlastnění, nález, přírůstek, vydržení, nová věc) nebo <b>derivativní</b> (smlouva, dědění). Smlouvou se nemovitost nabývá vkladem do katastru, jednotlivě určená movitá věc už účinností smlouvy, neujednají-li si strany něco jiného.' },
    { q: 'Jak se rozhoduje ve spoluvlastnictví a jak se ruší?', a: 'Hlasuje se podle velikosti podílů: běžná správa více než polovina, významná záležitost alespoň dvě třetiny, zatížení věci zásadně všichni. Nikdo nemůže být nucen ve spoluvlastnictví setrvat. Zrušit ho lze dohodou všech, jinak rozhodne soud v pořadí: rozdělení věci, přikázání za náhradu, dražba.' },
    { q: 'Mají spoluvlastníci předkupní právo?', a: 'Jen výjimečně: nemohli-li vznik spoluvlastnictví ovlivnit (typicky dědění), a to 6 měsíců od jeho vzniku. Neplatí při převodu jinému spoluvlastníkovi, manželovi, sourozenci nebo příbuznému v řadě přímé (§ 1124).' },
    { q: 'Co mají společného věcná práva k věci cizí a jak se dělí?', a: 'Patří někomu jinému než vlastníkovi, vlastníka omezují, působí vůči všem a zavazují i nového vlastníka. Užívat cizí věc nebo z ní něco dostávat umožňuje právo stavby a věcná břemena (služebnost – vlastník trpí nebo se zdrží; reálné břemeno – vlastník něco dává nebo koná). Dluh zajišťuje zástavní právo (uspokojení z výtěžku zástavy) a zadržovací právo (zadržení cizí movité věci).' },
    { q: 'Jak věcná práva k věci cizí vznikají a zanikají?', a: 'K nemovitosti smluvně až zápisem do katastru, zástava movité věci jejím odevzdáním, zadržovací právo jednostranným zadržením. Služebnost a právo stavby lze i vydržet. Zanikají hlavně dohodou a uplynutím doby; osobní služebnost smrtí oprávněného, zástavní a zadržovací právo zánikem dluhu nebo poskytnutím jistoty u zadržení. Právo stavby trvá nejdéle 99 let.' },
    { q: 'Čím se liší držba od vlastnictví a držitel od detentora?', a: 'Držba je faktický výkon práva pro sebe (faktická moc + vůle mít věc jako vlastní); vlastnictví je právo. Má se za to, že držba je řádná, poctivá a pravá. Detentor (nájemce, vypůjčitel) drží věc pro jiného, <i>(doplněno)</i> a proto nevydrží. Poctivá a pravá držba s právním důvodem vede po 3 / 10 letech k vydržení.' },
    { q: 'Pepovi někdo zadržuje jeho jízdní kolo a na jeho zahradě bez dovolení parkuje soused. Jakou žalobou se bude bránit?', a: 'Kolo vymáhá vlastnickou (reivindikační) žalobou o vydání věci (§ 1040); musí doložit vlastnictví a kolo přesně popsat. Proti parkování podá zápůrčí (negatorní) žalobu, aby se ho soused zdržel (§ 1042).' },
    { q: 'Komu pomůže publiciánská žaloba a co je ochrana držby?', a: 'Publiciánská žaloba (§ 1043) chrání toho, kdo nabyl držbu poctivě, řádně a pravým způsobem, ale vlastnictví neumí dokázat: proti tomu, kdo má slabší důvod nebo žádný, se na něj hledí jako na vlastníka. Ochrana držby (§ 1003–1008) obnoví pokojný stav bez ohledu na vlastnictví, žalovat je ale nutné do 6 týdnů od zjištění zásahu a rušitele, nejdéle do 1 roku.' },
    { q: 'Jaké jsou lhůty a podmínky pro vydržení? A kdy se má věc za opuštěnou?', a: 'Řádné vydržení: poctivá, pravá a nepřerušená držba s právním důvodem po 3 roky (movitá) nebo 10 let (nemovitá). Mimořádné: 6 / 20 let, právní důvod se neprokazuje, ale nesmí být prokázán nepoctivý úmysl. Držbu přeruší nevykonávání delší než rok. Opuštění se předpokládá, když vlastník právo nevykonává 3 roky u movité a 10 let u nemovité věci.' },
    { q: 'Rozdíl mezi převodem a přechodem vlastnického práva.', a: '<b>Převod</b> = nabytí z vůle vlastníka (kupní, darovací smlouva). <b>Přechod</b> = nabytí na základě jiné skutečnosti (dědění, příklep v dražbě, rozhodnutí orgánu). Do katastru se obojí zapisuje vkladem: při převodu teprve vkladem vlastnictví vznikne, při dědění vklad jen zapíše změnu, která nastala smrtí.' },
    { q: 'Jak lze omezit vlastnické právo a co je imise?', a: 'Se souhlasem vlastníka (přenechání věci, věcné břemeno) nebo ze zákona – ve veřejném zájmu, jen na nezbytnou dobu a v nezbytné míře, za plnou náhradu. Imise jsou odpad, kouř, prach, pach, hluk, otřesy apod. vnikající na sousední pozemek. Zakázané jsou, jsou-li nepřiměřené místním poměrům a podstatně omezují obvyklé užívání; přímo je přivádět nelze bez zvláštního práva vůbec.' },
    { q: 'Pepa má na pozemku souseda přestavek. Co to znamená a jak se s tím naloží?', a: 'Pepa postavil trvalou stavbu na svém pozemku a ta malou částí přesahuje na malou část sousedova pozemku. Stavěl-li v dobré víře, stane se zastavěná část pozemku ze zákona jeho a sousedovi za ni zaplatí obvyklou cenu (§ 1087). Bez dobré víry to neplatí. Jiný případ je celá stavba na cizím pozemku: ta připadá vlastníkovi pozemku a soud může nařídit její odstranění (§ 1084–1085). <i>(doplněno)</i>' }
  ]
});
