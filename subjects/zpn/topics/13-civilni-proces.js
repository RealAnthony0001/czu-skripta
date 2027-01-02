registerTopic({
  id: 'civilni-proces', order: 15, icon: '🧑‍⚖️', title: 'Procesní předpisy, občanské soudní řízení', src: 'podklady', lec: [10], where: 'Přednáška „Občanský soudní řád, zákon o zvláštních řízeních soudních“ (Prezentace č. 9 – OSŘ, JUDr. Cvik) + přednáška 10. 12. 2025 (OSR – procesní předpisy, rozhodčí řízení)',
  summary: 'Pojem a prameny občanského práva procesního, soustava soudů, nalézací (sporné × nesporné), zajišťovací a vykonávací řízení, zásady, pravomoc a příslušnost, podmínky řízení, žaloba a její druhy, průběh řízení a dokazování, rozsudek, usnesení a platební rozkaz, opravné prostředky, výkon rozhodnutí a exekuce, rozhodčí řízení.',
  vocab: [
    { w: 'Sb. (Sbírka zákonů)', x: 'Úřední sbírka, v níž se vyhlašují zákony; „č. 99/1963 Sb.“ = zákon číslo 99 z roku 1963.' },
    { w: 'OSŘ × ZŘS', x: 'Občanský soudní řád (99/1963 Sb.) upravuje sporná řízení; zákon o zvláštních řízeních soudních (292/2013 Sb.) nesporná a jiná zvláštní řízení.' },
    { w: 'Žalobce × žalovaný', x: 'Strany sporného řízení: kdo žalobu podal a proti komu směřuje (u návrhů navrhovatel a odpůrce).' },
    { w: 'Petit', x: 'Žalobní návrh na konci žaloby – „znění rozsudku“, jak má soud podle žalobce rozhodnout.' },
    { w: 'Meritum', x: 'Věc sama (předmět sporu); rozhodnutí ve věci samé = meritorní rozhodnutí (rozsudek).' },
    { w: 'Právní moc', x: 'Stav, kdy rozhodnutí už nelze napadnout řádným opravným prostředkem; je závazné a nezměnitelné.' },
    { w: 'Exekuční titul', x: 'Vykonatelné rozhodnutí (např. rozsudek), na jehož základě lze povinnost vymáhat.' },
    { w: 'Litispendence × res iudicata', x: 'Překážka věci zahájené (o téže věci už běží řízení) × překážka věci rozhodnuté (o téže věci mezi týmiž účastníky už bylo pravomocně rozhodnuto).' }
  ],
  key: [
    'Prameny: <b>OSŘ – zákon č. 99/1963 Sb.</b> (sporné řízení) a <b>ZŘS – zákon č. 292/2013 Sb.</b> (nesporné řízení, účinný od 1. 1. 2014); dále Ústava čl. 81 an., LZPS čl. 36 an., exekuční řád 120/2001 Sb., zákon o rozhodčím řízení 216/1994 Sb. aj.',
    'Druhy řízení: <b>nalézací</b> (sporné × nesporné), <b>zajišťovací</b> (předběžné opatření…) a <b>vykonávací</b> (výkon rozhodnutí, exekuce).',
    '<b>Sporné</b>: zásada dispoziční, projednací, formální pravdy; zahajuje se vždy návrhem. <b>Nesporné</b>: oficialita, vyhledávací zásada, materiální pravda; lze zahájit i bez návrhu.',
    '<b>Příslušnost</b>: věcná (zpravidla okresní soud v 1. stupni) a místní – obecná (bydliště/sídlo žalovaného), na výběr, výlučná.',
    '<b>Žaloba</b>: obecné náležitosti (soud, kdo, věc, co sleduje, podpis, datum) + označení účastníků, vylíčení skutečností s důkazy, <b>petit</b>. Druhy: na plnění, určovací, právotvorná.',
    '<b>Rozhodnutí</b>: rozsudek (věc sama), usnesení (procesní otázky), rozhodnutí ve zkráceném řízení (<b>platební rozkaz</b> – odpor, u směnky či šeku námitky, obojí do 15 dnů).',
    'Přípustné <b>odvolání</b> se podává zpravidla do 15 dnů od doručení. Mimořádné prostředky zahrnují <b>dovolání</b> (2 měsíce), žalobu na obnovu řízení a žalobu pro zmatečnost.',
    'Běžný vykonatelný dluh lze vymáhat <b>soudním výkonem</b> nebo přes <b>soudního exekutora</b>, kterého pověří soud.'
  ],
  sections: [
    { title: 'Pojem a prameny občanského práva procesního', blocks: [
      { t: 'p', x: 'Hmotné právo říká, kdo má jaká práva a povinnosti, ale teprve procesní právo určuje, jak se jich domoci u soudu, když je druhá strana dobrovolně nesplní. V soukromoprávních sporech tento postup upravuje občanské právo procesní.' },
      { t: 'def', term: 'Občanské právo procesní', x: 'Soubor právních norem upravujících postup soudů a účastníků, příp. jiných osob v řízení.', items: [
        'cílem je <b>ochrana porušených či ohrožených subjektivních práv</b>',
        'rozhoduje se o věcech <b>soukromého</b> hmotného práva – občanského, obchodního, rodinného a pracovního – pokud je podle zákona neprojednávají jiné orgány',
        'občanské soudní řízení je jednou ze <b>záruk zákonnosti</b>; každý má právo domáhat se ochrany u soudu (LZPS)'
      ] },
      { t: 'p', x: 'Pravomoc rozhodovat spory může vyplývat <b>ze zákona</b> (soudy, výjimečně rozhodčí komise v pracovněprávních sporech) nebo z <b>dohody stran</b> (mimosoudní rozhodování rozhodci, smírčími orgány). Spory z občanskoprávních vztahů rozhodují zpravidla soudy.' },
      { t: 'table', head: ['Předpis', 'Co upravuje'], rows: [
        ['Ústava ČR (čl. 81 an.), LZPS (čl. 36 an.)', 'soudní moc, právo na soudní ochranu'],
        ['<b>Občanský soudní řád</b> – zákon č. 99/1963 Sb.', 'sporné řízení; ostatním řízením slouží subsidiárně'],
        ['<b>Zákon o zvláštních řízeních soudních</b> – č. 292/2013 Sb.', 'nesporná a jiná zvláštní řízení (taxativní výčet)'],
        ['Soudní řád správní – č. 150/2002 Sb.', 'správní soudnictví'],
        ['Zákon o soudech a soudcích – č. 6/2002 Sb.', 'organizace soudů'],
        ['Zákon o soudních poplatcích – č. 549/1991 Sb.', 'poplatky za řízení'],
        ['Exekuční řád – č. 120/2001 Sb.', 'exekuce soudními exekutory'],
        ['Insolvenční zákon – č. 182/2006 Sb.', 'úpadek a jeho řešení'],
        ['Zákon o rozhodčím řízení – č. 216/1994 Sb.', 'rozhodčí řízení a výkon rozhodčích nálezů'],
        ['Zákon o mezinárodním právu soukromém – č. 91/2012 Sb.', 'vztahy s cizím prvkem'],
        ['Zákon č. 254/2019 Sb.', 'znalci, znalecké kanceláře a znalecké ústavy'],
        ['Zákon č. 354/2019 Sb.', 'soudní tlumočníci a překladatelé']
      ] },
      { t: 'warn', x: 'Přednáška odkazuje na zrušený zákon č. 36/1967 Sb. Znalce a soudní tlumočníky dnes upravují dva různé zákony.' }
    ] },
    { title: 'Soustava soudů', blocks: [
      { t: 'p', x: 'Soudů je víc stupňů proto, aby chybu jednoho mohl napravit jiný. Většina sporů začíná u okresního soudu, odvolání řeší soud krajský; složitější věci začínají rovnou u krajského a odvolání pak patří soudu vrchnímu. Nejvyšší soud už znovu nezjišťuje, co se stalo, ale dbá na to, aby soudy rozhodovaly jednotně. Spory s úřady mají vlastní větev, v jejímž čele stojí Nejvyšší správní soud.' },
      { t: 'svg', title: 'Soustava soudů ČR', x: ZPN.soustavaSoudu(), cap: 'Každý sloupec je jedna cesta, čti ho zdola nahoru. Většina věcí začíná u okresního soudu a o odvolání rozhoduje krajský. Složitější věci začínají u krajského a odvolání řeší vrchní. Dovolání míří v obou případech k Nejvyššímu soudu, vrchní soud se tedy v první cestě vůbec neobjeví.' },
      { t: 'ul', items: [
        '<b>Nejvyšší soud</b> a <b>Nejvyšší správní soud</b> – oba v Brně.',
        '<b>Vrchní soudy</b> – v Praze a v Olomouci.',
        '<b>Krajské soudy</b> – v Praze působnost krajského soudu vykonává <b>Městský soud v Praze</b>.',
        '<b>Okresní soudy</b> – v Praze <b>obvodní soudy</b>, v Brně <b>Městský soud v Brně</b>.',
        'Zvláštní příslušnost: <b>Obvodní soud pro Prahu 2</b> – trestné činy v dopravě (silniční, železniční, letecký, plavební provoz, metro) vč. ohrožení pod vlivem návykové látky; <b>Obvodní soud pro Prahu 6</b> – výkon rozhodnutí cizozemského soudu podle mezinárodní smlouvy v trestních věcech občanů ČR.'
      ] }
    ] },
    { title: 'Druhy řízení: nalézací, zajišťovací, vykonávací', blocks: [
      { t: 'p', x: 'Občanské soudní řízení neslouží jen k samotnému rozhodování sporů, ale pokrývá celý proces od zjištění práva přes jeho prozatímní ochranu až po nucený výkon rozhodnutí. Následující schéma rozděluje civilní proces na tři základní druhy řízení.' },
      { t: 'svg', title: 'Druhy občanského soudního řízení', x: ZPN.druhyRizeni(), cap: 'Čti shora dolů. Nalézací řízení (modře) zjišťuje, kdo má pravdu, zajišťovací (oranžově) chrání práva prozatím a vykonávací (červeně) vynucuje splnění. Jen nalézací se dál dělí na sporné a nesporné.' },
      { t: 'def', term: 'Řízení nalézací', x: 'Řízení, v němž soud zjišťuje (nalézá), co je právem nebo povinností, nebo co právo tvoří.', items: [
        'výsledkem je autoritativní rozhodnutí: <b>rozsudek</b>, <b>usnesení</b>, nebo rozhodnutí ve zkráceném řízení (<b>platební rozkaz</b>, směnečný a šekový platební rozkaz)'
      ] },
      { t: 'versus', title: 'Sporné × nesporné řízení', x: 'Ve sporném řízení stojí proti sobě žalobce a žalovaný a soud mezi nimi rozhoduje jako nestranný „rozhodčí“ – jde o ochranu už porušeného nebo ohroženého práva (funkce reparační). Řízení vždy zahajuje žalobce a soud vychází z toho, co strany tvrdí a dokážou. V nesporném řízení nejde o spor dvou stran, ale o úpravu poměrů do budoucna (funkce preventivní); soud je sám aktivní, může řízení zahájit i bez návrhu a musí zjistit skutečný stav. Když Pepa žaluje souseda o náhradu škody, jde o sporné řízení; když zemře jeho babička, soud sám zahájí řízení o pozůstalosti, které je nesporné.', cols: [
        { h: 'Sporné (OSŘ)', items: ['žalobce × žalovaný (kontradiktorní)', 'zahajuje se vždy návrhem – žalobou', 'zásada dispoziční, projednací, formální pravdy', 'ochrana porušeného práva – <b>reparační</b>', 'např. žaloba o náhradu škody'] },
        { h: 'Nesporné (ZŘS)', items: ['okruh účastníků podle druhu řízení, i jen jeden', 'na návrh i bez návrhu (z podnětu soudu)', 'oficialita, vyhledávací zásada, materiální pravda', 'úprava vztahů do budoucna – <b>preventivní</b>', 'např. osvojení, dědictví, prohlášení za mrtvého, zápis do OR'] }
      ] },
      { t: 'p', x: '<b>ZŘS</b> nabyl účinnosti s rekodifikací soukromého práva <b>1. 1. 2014</b> a nesporná řízení vyčlenil z OSŘ (na našem území platil obdobný zákon už v letech 1855–1950). Téměř všechna meritorní rozhodnutí v nesporném řízení jsou <b>konstitutivní</b>. Zákon má tři části: obecnou, druhou s nespornými řízeními v hlavách I–V (fyzické osoby; právnické osoby a svěřenský fond; <b>pozůstalost</b>; úschovy, soudní prodej zástav, umoření listin; <b>rodinněprávní věci</b>) a závěrečnou.' },
      { t: 'ul', items: [
        '<b>Druhy nesporných řízení</b> (výběr): o podpůrných opatřeních a ve věcech svéprávnosti; nezvěstnosti a smrti; přivolení k zásahu do integrity; přípustnosti převzetí nebo držení v ústavech; právnické osoby a svěřenský fond; <b>pozůstalost</b>; úschovy; umoření listin; soudní prodej zástavy; věci manželské a partnerské; ochrana proti domácímu násilí; určení a popření rodičovství; <b>osvojení</b>; péče soudu o nezletilé.',
        'Nové instituty NOZ, které musely dostat procesní úpravu: <b>podpůrná opatření</b> při narušení schopnosti zletilého právně jednat, <b>nezvěstnost</b>, <b>zásah do integrity</b>, <b>svěřenský fond</b>.',
        'Řízení o rozvod manželství bývá považováno za sporné, ale ZŘS je upravuje s výjimkami. Věci manželského majetkového práva a výživného mezi zletilými probíhají čistě sporně.'
      ] },
      { t: 'def', term: 'Řízení zajišťovací', x: 'Zvláštní druh civilního řízení, v němž soud <b>předběžně</b> chrání porušené nebo ohrožené zájmy – o samotném právu ale nerozhoduje (prozatímní rozhodnutí).', items: [
        '<b>předběžná opatření</b> (obecná a zvláštní – ve věcech nezletilých dětí, domácího násilí)',
        'smírčí řízení (<b>prétorský smír</b>) – soud pomůže stranám dohodnout se ještě před žalobou. Schválený smír má účinky pravomocného rozsudku. Dalším příkladem je určení otcovství souhlasným prohlášením rodičů',
        '<b>zajištění důkazů</b>, zřízení soudcovského a exekutorského zástavního práva na nemovitostech, <b>ochrana pokojného stavu</b>'
      ] },
      { t: 'nums', title: 'Předběžné opatření (§ 74–77a OSŘ)', items: [
        { n: '7', u: 'dnů', x: 'soud (předseda senátu) rozhodne o návrhu bezodkladně, nejpozději do 7 dnů, bez slyšení účastníků' },
        { n: '10 000', u: 'Kč', x: 'obvyklá jistota na případnou újmu, kterou navrhovatel složí nejpozději v den podání návrhu' },
        { n: '50 000', u: 'Kč', x: 'jistota ve věcech mezi podnikateli z podnikatelské činnosti' }
      ] },
      { t: 'p', x: 'Předběžným opatřením soud <b>dočasně upraví poměry účastníků</b> do rozhodnutí ve věci samé, hrozí-li poškození práv. Může uložit, aby účastník nenakládal s určitými právy, něco vykonal, něčeho se zdržel, něco snášel nebo složil peníze či věc do úschovy. Rozhoduje <b>usnesením</b>, vykonatelným vyhlášením (jinak doručením povinnému).' },
      { t: 'def', term: 'Dočasná ochrana dítěte podle ZŘS', x: 'Od roku 2026 záleží především na naléhavosti zásahu. Obecné částky jistoty uvedené výše se tu automaticky neuplatní.', items: [
        'Při vážném ohrožení dítěte (§ 452) soud o <b>předběžném opatření</b> rozhodne bezodkladně. Překročí-li 24 hodin od zahájení, musí vysvětlit proč.',
        'Je-li v zájmu dítěte upravit třeba rozsah péče rodičů zatímně i bez takového ohrožení, soud vydá <b>prozatímní rozhodnutí</b> bez zbytečného odkladu, nejpozději do tří měsíců. Platí zpravidla nejvýše tři měsíce od vykonatelnosti, lze je prodloužit (§ 465a a § 465g).'
      ] },
      { t: 'warn', x: 'Přednáška uvádí u dětí 24 hodin nebo tři dny. Tyto údaje nelze použít jako obecné lhůty pro oba postupy.' },
      { t: 'def', term: 'Řízení vykonávací', x: 'Řízení, ve kterém se vynucuje povinnost z vykonatelného rozhodnutí (<b>exekučního titulu</b>), kterou povinný nesplnil dobrovolně.', items: [
        'zahajuje se <b>u běžného dluhu na návrh oprávněného</b>; <b>není další fází nalézacího řízení</b>',
        'výkon rozhodnutí <b>soudem</b> (část šestá OSŘ) nebo <b>soudními exekutory</b> (exekuční řád) – podrobně níže'
      ] }
    ] },
    { title: 'Subjekty řízení a zásady', blocks: [
      { t: 'p', x: 'V civilním řízení vystupují různé subjekty s odlišným procesním postavením – od soudu s rozhodovací pravomocí přes účastníky až po svědky a znalce. Průběh řízení se přitom řídí procesními zásadami, které se zásadně liší mezi sporným a nesporným řízením.' },
      { t: 'table', head: ['Subjekt', 'Postavení'], rows: [
        ['<b>Soud</b>', 'nadán rozhodovací pravomocí → <b>nadřazené</b> postavení'],
        ['<b>Účastníci</b> (žalobce a žalovaný / navrhovatel a odpůrce)', 'k soudu podřazení, ale na jejich vůli záleží, zda a jak proces postupuje; <b>obligatorní</b> v každém řízení'],
        ['<b>Osoby zúčastněné na řízení</b> (svědci, znalci)', 'nejsou obligatorní; vystupují jen v části řízení, mají procesní povinnosti, příp. práva']
      ] },
      { t: 'versus', title: 'Způsobilost být účastníkem × procesní způsobilost', x: 'Způsobilost být účastníkem znamená, že někdo vůbec může mít v řízení procesní práva a povinnosti – má ji každý, kdo má právní osobnost, jinak jen ten, komu ji přizná zákon. Procesní způsobilost je schopnost před soudem samostatně jednat vlastním jménem, a to v rozsahu svéprávnosti. Kdo ji nemá, jedná za něj zákonný zástupce. Desetileté dítě tak může být žalobcem (je účastníkem), ale žalobu za něj podává a v řízení jedná rodič.', cols: [
        { h: 'Způsobilost být účastníkem', items: ['být nositelem procesních práv a povinností', 'má ji, kdo má <b>právní osobnost</b>', 'jinak jen komu ji přizná zákon'] },
        { h: 'Procesní způsobilost', items: ['samostatně jednat před soudem vlastním jménem', 'v rozsahu <b>svéprávnosti</b>', 'kdo ji nemá → zákonný zástupce (rodič, opatrovník)'] }
      ] },
      { t: 'p', x: 'Účastníci se mohou nechat zastoupit i <b>smluvně na základě plné moci</b> (obecný zmocněnec, advokát, komerční právník).' },
      { t: 'versus', title: 'Zásady sporného × nesporného řízení', x: 'Ve sporném řízení nese odpovědnost za průběh hlavně strany: samy rozhodnou, zda řízení zahájí (dispoziční zásada), musí soudu dodat skutečnosti a důkazy (projednací) a soud rozhodne podle toho, co prokázaly (formální pravda). V nesporném řízení jde o veřejný zájem, a proto je aktivní soud: zahájí řízení i bez návrhu (oficialita), provádí důkazy, které uzná za potřebné (vyhledávací zásada), a nesmí se spokojit ani se shodnými tvrzeními účastníků (materiální pravda). Ve sporu o dluh soud nehledá důkazy za věřitele; v řízení o osvojení si soud sám ověří, zda je to v zájmu dítěte.', cols: [
        { h: 'Sporné řízení', items: ['<b>dispoziční</b> – iniciativa v rukou účastníků', '<b>projednací</b> – účastníci dodají údaje a důkazy', '<b>formální (procesní) pravda</b> – podle tvrzení a důkazů stran', 'rovnost účastníků, volné hodnocení důkazů', 'veřejnost, ústnost, přímost; jednotnost; rychlost a hospodárnost'] },
        { h: 'Nesporné řízení', items: ['<b>oficialita</b> – soud jedná z úřední povinnosti', '<b>vyhledávací (inkviziční)</b> – soud provádí důkazy, které uzná za potřebné', '<b>materiální pravda</b> – přesné a úplné zjištění skutkového stavu'] }
      ] },
      { t: 'def', term: 'Důkazní břemeno', x: 'Když podstatná skutečnost zůstane neprokázaná, následky zpravidla nese strana, která ji měla prokázat.' },
      { t: 'ex', x: 'Pepa žaluje Járu o zaplacení kupní ceny. Neprokáže-li Pepa vznik dluhu, zpravidla prohraje. Prokáže-li ho a Jára tvrdí, že už zaplatil, je na Járovi, aby platbu doložil třeba výpisem z účtu.' },
      { t: 'warn', x: 'Přednáška používá trestní zásadu <i>in dubio pro reo</i>. V civilním sporu pochybnosti automaticky neprospívají žalovanému.' }
    ] },
    { title: 'Pravomoc, příslušnost a podmínky řízení', blocks: [
      { t: 'p', x: '<b>Pravomoc</b> (§ 7 OSŘ): soudy v občanském soudním řízení projednávají a rozhodují spory a jiné právní věci z poměrů <b>soukromého práva</b>, pokud je podle zákona nerozhodují jiné orgány. <b>Příslušnost</b> pak určuje, který konkrétní soud věc rozhodne.' },
      { t: 'table', head: ['Příslušnost', 'Co určuje'], rows: [
        ['<b>Věcná</b> (§ 9–12 OSŘ)', 'který soud rozhoduje v <b>prvním stupni</b>: ve většině případů <b>okresní (obvodní)</b> soud; krajský soud jen v případech § 9 odst. 2 OSŘ'],
        ['<b>Místní – obecná</b> (§ 84 an.)', 'zpravidla <b>bydliště či sídlo žalovaného</b>'],
        ['<b>Místní – na výběr</b>', 'navrhovatel si může vybrat jiný soud dle OSŘ, např. místo pracoviště odpůrce nebo místo, kde došlo k újmě'],
        ['<b>Místní – výlučná</b> (§ 88)', 'vylučuje obecnou příslušnost i možnost výběru. Spor o vlastnictví pozemku řeší soud v místě pozemku.'],
        ['<b>Dohoda o příslušnosti</b>', 'podnikatelé se ve sporech z podnikání mohou <b>písemně</b> dohodnout, který soud bude místně příslušný']
      ] },
      { t: 'p', x: 'U <b>rozvodu</b> se společným nezletilým dítětem rozhoduje soud podle § 467 ZŘS, zpravidla obecný soud dítěte. Jinak má přednost soud posledního společného bydliště manželů v ČR, pokud v jeho obvodu jeden z nich dosud bydlí. Následuje obecný soud manžela, který návrh nepodal, a nakonec obecný soud navrhovatele (§ 383 ZŘS).' },
      { t: 'def', term: 'Podmínky řízení', x: 'Podmínky, které musí být splněny, aby civilní řízení vůbec mohlo proběhnout:', items: [
        '<b>pravomoc a příslušnost</b> soudu',
        '<b>způsobilost být účastníkem</b>, popřípadě zastoupení (např. nezletilého)',
        'návrh na zahájení řízení, vyžaduje-li ho zákon',
        'není překážka <b>věci rozhodnuté</b> (<i>rei iudicatae</i>) – o stejném předmětu mezi stejnými účastníky už bylo pravomocně rozhodnuto',
        'není překážka <b>věci zahájené</b> (<i>litispendence</i>) – tatáž věc už probíhá v jiném řízení'
      ] },
      { t: 'def', term: 'Věcná legitimace', x: 'Soud při rozhodování o věci samé zkoumá, zda žalobci skutečně svědčí právo (aktivní legitimace) a žalovanému odpovídající povinnost (pasivní legitimace).' },
      { t: 'warn', x: 'Přednáška řadí věcnou legitimaci mezi podmínky řízení. Žaluje-li Pepa místo kupujícího jeho bratra, soud věc může projednat, ale pro chybějící pasivní legitimaci žalobu zamítne.' }
    ] },
    { title: 'Žaloba a její druhy', blocks: [
      { t: 'p', x: 'Druh žaloby poznáš podle toho, jakého rozhodnutí se žalobce domáhá. Požadavek na zaplacení dlužné částky směřuje k uložení povinnosti něco splnit. U určovací žaloby má soud naopak vyslovit, zda tu určité právo nebo právní vztah je, či není.' },
      { t: 'p', x: 'Řízení je <b>zahájeno dnem, kdy soudu došel návrh</b> na zahájení řízení (žaloba).' },
      { t: 'versus', title: 'Obecné náležitosti podání × náležitosti žaloby', x: 'Každé podání soudu musí obsahovat základní údaje, aby bylo jasné, komu je určeno, od koho je a o co jde. Žaloba k nim přidává to, co soud potřebuje k rozhodnutí sporu: přesně označené strany, popis rozhodných skutečností s důkazy a petit – přesnou formulaci toho, co má soud výrokem rozhodnout. Žaloba „ať soused zaplatí, co dluží“ nestačí; petit musí znít např. „Žalovaný je povinen zaplatit žalobci 50 000 Kč do tří dnů od právní moci rozsudku“.', cols: [
        { h: 'Obecné (§ 42 odst. 4 OSŘ)', items: ['kterému soudu je určeno', 'kdo je činí', 'které věci se týká a co sleduje', 'podpis a datum'] },
        { h: 'Navíc u žaloby (§ 79 OSŘ)', items: ['přesné označení účastníků (jméno, bydliště, popř. RČ / IČ; u PO firma, sídlo, IČ), příp. zástupců', 'vylíčení rozhodných skutečností s označením <b>důkazů</b> (připojit písemné důkazy)', '<b>žalobní petit</b>', 'soudní poplatek (na výzvu soudu; lze žádat o prominutí či snížení)'] }
      ] },
      { t: 'ex', x: 'Kupní cena byla splatná 1. března 2027. <b>Petit</b> může znít „Žalovaný je povinen zaplatit žalobci 120 000 Kč se zákonným úrokem z prodlení od 2. března 2027 do zaplacení, a to do tří dnů od právní moci rozsudku.“' },
      { t: 'warn', x: 'Přednáška počítá úrok už ode dne splatnosti. Dlužník má ještě celý tento den na zaplacení, do prodlení se zpravidla dostane až další den.' },
      { t: 'table', head: ['Druh žaloby', 'Obsah', 'Příklad'], rows: [
        ['<b>Na plnění</b>', 'splnění povinnosti ze zákona nebo právního vztahu: <b>dát</b> (dare), <b>konat</b> (facere), <b>zdržet se</b> (omittere), <b>strpět</b> (pati); rozsudek má reparační povahu a je <b>exekučním titulem</b>', 'žaloba na zaplacení 50 000 Kč; <b>reivindikační</b> žaloba na vydání věci'],
        ['<b>Určovací</b> (§ 80 OSŘ)', 'zda právo či právní vztah existuje. Žalobce musí mít <b>naléhavý právní zájem</b>', 'určení vlastnictví pozemku, pokud odstraní nejistotu při sporném zápisu v katastru'],
        ['<b>Negatorní</b>', 'zdržení se určité činnosti', 'rušení sousedských práv hlukem, popílkem nad míru přiměřenou poměrům'],
        ['<b>Statusová</b>', 'taxativně určené žaloby o osobním stavu', 'rozvod, neplatnost manželství, určení otcovství, zrušení partnerství'],
        ['<b>Právotvorná</b>', '<b>zakládá, mění nebo ruší</b> právní vztah', 'zrušení a vypořádání podílového spoluvlastnictví']
      ] },
      { t: 'warn', x: 'Slajdy řadí <b>negatorní žalobu</b> k určovacím; svým obsahem (zdržet se rušení) je to ale žaloba na <b>plnění</b> – soud žalovanému ukládá povinnost <i>omittere</i>. U žaloby na plnění slajd uvádí „deklaratorní účinek“ – rozsudek osvědčuje stav, ale hlavně ukládá vymahatelnou povinnost.' },
      { t: 'versus', title: 'Procesní × hmotněprávní účinky podání žaloby', x: 'Jakmile žaloba dojde soudu, stejný spor už nemůže probíhat podruhé. Pro Pepu je důležité i to, zda se jeho nárok během sporu nepromlčí. Uplatní-li právo včas a v řízení řádně pokračuje, čas strávený u soudu se do promlčecí lhůty nepočítá (§ 648 občanského zákoníku).', cols: [
        { h: 'Procesní účinek', items: ['vzniká <b>litispendence</b> – překážka věci zahájené', 'v téže věci se stejnými účastníky nelze zahájit jiné řízení'] },
        { h: 'Hmotněprávní účinek', items: ['při včasném uplatnění a řádném pokračování v řízení <b>promlčecí lhůta neběží</b>', 'obdobně u prekluze, kdy by uplynutím lhůty právo zaniklo (§ 654 odst. 2)'] }
      ] }
    ] },
    { title: 'Průběh řízení v prvním stupni a dokazování', blocks: [
      { t: 'p', x: 'Sporné řízení před soudem prvního stupně postupuje v pevně daném sledu od doručení žaloby přes přípravu a ústní jednání s dokazováním až po vyhlášení rozhodnutí. Klíčovou roli hraje včasné předložení všech důkazů, které vynucuje zásada koncentrace řízení.' },
      { t: 'flow', title: 'Sporné řízení krok za krokem', steps: [
        { h: 'Žaloba', x: 'řízení je zahájeno dnem, kdy žaloba došla soudu' },
        { h: 'Příprava jednání', x: 'soud vyzve žalovaného k vyjádření, ustanoví znalce, zajistí důkazy – aby šlo rozhodnout při jediném jednání; vždy se pokusí o smírné řešení' },
        { h: 'Jednání a dokazování', x: 'jednání je vždy ústní; dokazováním se prokazují tvrzené skutečnosti (§ 120–136 OSŘ)' },
        { h: 'Závěrečné návrhy', x: 'po skončení dokazování shrnou žalobce i žalovaný své návrhy a vyjádří se ke skutkové a právní stránce' },
        { h: 'Porada a vyhlášení', x: 'soud se odebere k poradě; rozhodnutí se vyhlašuje veřejně' }
      ] },
      { t: 'def', term: 'Koncentrace řízení', x: 'Zákonná povinnost předložit všechny důkazy k tvrzeným skutečnostem do určitého stadia řízení.', items: [
        'do skončení <b>přípravného jednání</b> (koná-li se)',
        'jinak do <b>konce prvního jednání</b> ve věci',
        'výjimečně lze stanovit lhůtu po jednání, nejdéle <b>30 dnů</b>'
      ] },
      { t: 'icons', title: 'Důkazní prostředky', items: [
        { i: '📄', h: 'Listiny', x: 'listinné důkazy' },
        { i: '🗣️', h: 'Svědci', x: 'svědecké výpovědi' },
        { i: '🔍', h: 'Ohledání', x: 'ohledání místa' },
        { i: '🏢', h: 'Zprávy', x: 'zprávy a vyjádření orgánů, FO a PO' },
        { i: '🧪', h: 'Znalci', x: 'znalecké posudky' },
        { i: '✍️', h: 'Notářské zápisy', x: 'a jiné prostředky, které soud připustí' }
      ] },
      { t: 'p', x: 'Soud hodnotí důkazy <b>podle své úvahy</b> – každý jednotlivě i všechny ve vzájemné souvislosti a přihlíží ke všemu, co vyšlo za řízení najevo (zásada volného hodnocení důkazů). Ve sporném nalézacím řízení je soud <b>vázán návrhy účastníků</b>.' }
    ] },
    { title: 'Rozhodnutí: rozsudek, usnesení, platební rozkaz', blocks: [
      { t: 'p', x: 'Výsledkem soudního řízení je rozhodnutí soudu, jehož forma závisí na tom, zda soud řeší podstatu samotného sporu, procesní otázku v průběhu řízení, nebo zkráceně rozhoduje o zaplacení peněžité částky.' },
      { t: 'def', term: 'Rozsudek', x: 'Rozhodnutí <b>ve věci samé</b> (v meritu).', items: [
        'obsahuje: určení soudu, účastníků, označení věci (č. j., sp. zn.), <b>výrok</b>, <b>odůvodnění</b>, <b>poučení o opravném prostředku</b> a o možnosti výkonu rozhodnutí',
        'nelze-li jej napadnout řádným opravným prostředkem, je v <b>právní moci</b>; uplyne-li marně lhůta k plnění, je i <b>vykonatelný</b>'
      ] },
      { t: 'warn', x: 'Slajd uvádí, že když uplyne lhůta k plnění, „stává se rozsudek vykonatelným, jinými slovy je v právní moci“. To jsou <b>dva různé okamžiky</b>: <b>právní moc</b> nastává, když už nelze podat odvolání (např. marným uplynutím 15denní lhůty); <b>vykonatelnost</b> až poté, co marně uplyne lhůta k plnění (v petitu typicky 3 dny od právní moci).' },
      { t: 'table', head: ['Hledisko', 'Druhy rozsudků'], rows: [
        ['<b>Podle účinků</b>', '<b>konstitutivní</b> – zakládá, mění, ruší právní vztah; <b>deklaratorní</b> – potvrzuje existenci či neexistenci práva nebo povinnosti'],
        ['<b>Podle vztahu k žalobě</b>', 'na plnění; určovací; o osobním stavu; na založení, změnu nebo zrušení právního vztahu'],
        ['<b>Podle vztahu k předmětu řízení</b>', '<b>částečný</b> (jen o části předmětu); <b>mezitímní</b> (jen o základu věci – např. zda škoda vznikla); <b>pro uznání</b> (žalovaný nárok uznal, nebo se bez vážného důvodu nevyjádřil na písemnou výzvu soudu ve lhůtě); <b>pro zmeškání</b> (kontumační)']
      ] },
      { t: 'p', x: '<b>Rozsudek pro zmeškání</b> (§ 153b) může soud vydat na návrh přítomného žalobce, pokud žalovaný bez včasné a důvodné omluvy zmešká první jednání. Žalobu i předvolání s poučením o následcích musí dostat do vlastních rukou nejméně deset dnů předem. Tento postup je vyloučen tam, kde nelze schválit smír, kde by rozsudek založil, změnil či zrušil právní poměr nebo kde byl žalovaný při zahájení či vstupu do řízení nezletilý bez plné svéprávnosti.' },
      { t: 'p', x: '<b>Usnesením</b> soud rozhoduje tam, kde nerozhoduje rozsudkem – hlavně v procesních otázkách (zahájení řízení, podmínky řízení, odmítnutí, změna nebo zpětvzetí návrhu, přerušení a zastavení řízení, náklady řízení). Usnesením se také schvaluje soudní smír nebo nařizuje exekuce.' },
      { t: 'versus', title: 'Platební rozkaz × směnečný (šekový) platební rozkaz', x: 'Soud může o peněžitém nároku rozhodnout i bez jednání. U obou rozkazů má žalovaný od doručení 15 dnů na zaplacení nebo obranu. Proti běžnému rozkazu třeba za nezaplacenou fakturu stačí podat odpor bez odůvodnění. U směnky musí žalovaný ve lhůtě uvést všechny důvody obrany, například že už zaplatil.', cols: [
        { h: 'Platební rozkaz', items: ['Soud jej může vydat i bez výslovného návrhu, plyne-li nárok z tvrzení v žalobě.', 'Doručuje se do vlastních rukou. Zákaz náhradního doručení má výjimku pro datovou schránku.', 'Včasný přípustný <b>odpor</b> rozkaz ruší a soud nařídí jednání.'] },
        { h: 'Směnečný a šekový', items: ['Soud jej vydá na návrh po předložení prvopisu směnky či šeku bez důvodných pochybností o pravosti a dalších potřebných listin.', 'Doručuje se do vlastních rukou bez náhradního doručení.', '<b>Námitky</b> rozkaz samy neruší. Soud rozhodne, zda a v jakém rozsahu jej ponechá v platnosti.'] }
      ] },
      { t: 'warn', x: 'Přednáška uvádí u směnky tři dny a připouští náhradní doručení. Podle § 175 OSŘ je lhůta 15 dnů a náhradní doručení je vyloučeno.' }
    ] },
    { title: 'Opravné prostředky', blocks: [
      { t: 'p', x: 'Klíčovým okamžikem je právní moc. Do té doby rozhodnutí není konečné a účastník se může bránit řádným opravným prostředkem, typicky odvoláním. Po právní moci se na rozhodnutí musí dát spolehnout, takže ho lze zpochybnit jen výjimečně a z přísně vymezených důvodů. U každého prostředku se proto ptej na tři věci: proti čemu směřuje, v jaké lhůtě se podává a kdo o něm rozhoduje.' },
      { t: 'svg', title: 'Řádné × mimořádné opravné prostředky', x: ZPN.opravneCivil(), cap: 'Osa začíná doručením rozsudku. V oranžovém úseku lze podat řádný prostředek. Nepodá-li ho nikdo, nastane právní moc (červeně) a potom zbývají jen mimořádné prostředky. Dva měsíce na dovolání běží až od doručení rozhodnutí odvolacího soudu.' },
      { t: 'table', head: ['Řádný prostředek', 'Proti čemu'], rows: [
        ['<b>Odvolání</b>', 'proti rozsudku nebo usnesení prvního stupně, pokud zákon odvolání nevylučuje'],
        ['<b>Odpor</b>', 'proti platebnímu rozkazu'],
        ['<b>Námitky</b>', 'proti směnečnému (šekovému) platebnímu rozkazu']
      ] },
      { t: 'warn', x: 'Přednáška uvádí proti usnesení stížnost. V civilním řízení podle OSŘ je obecným prostředkem odvolání.' },
      { t: 'def', term: 'Odvolání (§ 201–226 OSŘ)', x: 'Řádný opravný prostředek proti nepravomocnému rozhodnutí soudu prvního stupně.', items: [
        'lhůta <b>15 dnů od doručení</b> rozhodnutí (fikce doručení, datové schránky); lhůta je zachována i podáním na poštu v poslední den',
        'proti rozsudku o peněžitém plnění do <b>10 000 Kč včetně</b> bez příslušenství zpravidla odvolání není přípustné. Výjimkou jsou rozsudky pro uznání a pro zmeškání (§ 202)',
        '<b>odkladný účinek</b> – včasné přípustné odvolání oprávněné osoby zpravidla brání právní moci. Výživné i pracovní odměnu za poslední tři měsíce před vyhlášením rozsudku však lze vymáhat už před právní mocí (§ 162)',
        'podává se soudu druhého stupně <b>prostřednictvím soudu, který rozhodoval v prvním stupni</b>',
        'obsah: v jakém rozsahu se rozhodnutí napadá, v čem je nesprávné (<b>odvolací důvod</b>), čeho se odvolatel domáhá (petit) a jak rozhodnout o nákladech'
      ] },
      { t: 'ul', items: [
        'Odvolací soud: odvolání <b>odmítne</b> (opožděné), <b>potvrdí</b> rozhodnutí, <b>změní</b> ho, nebo ho <b>zruší</b> a vrátí soudu 1. stupně (ten je vázán jeho právním názorem).',
        'Proti rozhodnutí odvolacího soudu už odvolání podat nelze – soudnictví je <b>dvouinstanční</b>.'
      ] },
      { t: 'table', head: ['Mimořádný prostředek', 'Kdy a lhůta', 'Kdo rozhoduje'], rows: [
        ['<b>Dovolání</b> (§ 236–243g)', 'do <b>2 měsíců</b> od doručení rozhodnutí odvolacího soudu. Namítá se nesprávné právní posouzení věci.', '<b>Nejvyšší soud</b> může odložit vykonatelnost či právní moc. Samotné podání je neodkládá.'],
        ['<b>Žaloba na obnovu řízení</b> (§ 228 an.)', 'nové skutečnosti, rozhodnutí či důkazy, které účastník bez své viny nemohl použít a které mohou přivodit příznivější rozhodnutí; <b>3 měsíce</b> od zjištění (subjektivní), objektivně zásadně <b>3 roky</b>', 'soud 1. stupně – nejprve povolí obnovu, pak věc znovu projedná'],
        ['<b>Žaloba pro zmatečnost</b>', 'závažná procesní vada, např. rozhodoval vyloučený soudce. Zpravidla <b>3 měsíce</b> od doručení, odchylky v § 234.', 'zpravidla soud prvního stupně, u § 229 odst. 3 a 4 zásadně soud, jehož rozhodnutí se napadá (výjimka v § 235a)']
      ] },
      { t: 'def', term: 'Přípustnost dovolání', x: 'Rozhodnutí, kterým odvolací řízení končí, musí záviset na právní otázce splňující § 237 OSŘ.', items: [
        'Odvolací soud se odchýlil od ustálené praxe Nejvyššího soudu, nebo Nejvyšší soud otázku dosud neřešil, rozhoduje ji rozdílně či ji má posoudit jinak.',
        'Dovolání nesmí vylučovat § 238. Samotný nesouhlas s hodnocením svědků nestačí.',
        'Dovolatele zpravidla zastupuje advokát, v rozsahu svého oprávnění i notář. Výjimkou je například člověk s právnickým vzděláním (§ 241).'
      ] },
      { t: 'warn', x: 'Slajd o dovolání uvádí lhůtu „od doručení rozhodnutí odvolacího soudu prvního stupně“ – správně běží <b>2 měsíce od doručení rozhodnutí odvolacího soudu</b> (soudu druhého stupně).' }
    ] },
    { title: 'Výkon rozhodnutí a exekuce', blocks: [
      { t: 'p', x: 'Jára nezaplatil kupní cenu ani ve lhůtě stanovené rozsudkem. Pepa jako oprávněný může navrhnout soudní výkon nebo zvolit soudního exekutora. K návrhu zpravidla přiloží stejnopis rozsudku s <b>doložkou vykonatelnosti</b>, tedy úřední vyhotovení s potvrzením soudu, že už lze povinnost vymáhat.' },
      { t: 'versus', title: 'Soudní výkon rozhodnutí × exekuce exekutorem', x: 'U běžné peněžité pohledávky má věřitel na výběr. Při soudním výkonu sám navrhne způsob vymáhání, třeba srážky ze mzdy. Při exekuci jej podle zjištěného majetku dlužníka vybere exekutor. Za dluh z koupě však nemůže pozastavit řidičské oprávnění.', cols: [
        { h: 'Soudní výkon (§ 251 OSŘ)', items: ['Věřitel podá návrh soudu.', 'Soud nařídí výkon usnesením.', 'Soud také výkon provede.'] },
        { h: 'Exekuce (§ 35 a násl. exekučního řádu)', items: ['Řízení začne doručením návrhu zvolenému exekutorovi.', 'Exekutor zpravidla do 15 dnů požádá exekuční soud o pověření a nařízení exekuce.', 'Po pověření určí způsob provedení exekučním příkazem.'] }
      ] },
      { t: 'warn', x: 'Přednáška uvádí, že od roku 2013 už soud exekutora nepověřuje. Soudní pověření je nadále nutné (§ 43a exekučního řádu).' },
      { t: 'tip', x: '<b>Autoremedura</b> znamená, že v zákonem dovolených případech může exekutor sám změnit své usnesení, pokud odvolání plně vyhoví. Proti samotnému exekučnímu příkazu odvolání přípustné není.' },
      { t: 'table', head: ['Plnění', 'Způsoby výkonu'], rows: [
        ['<b>Peněžité</b> (§ 258 OSŘ)', 'srážky ze mzdy a jiných příjmů; přikázání pohledávky; správa nemovité věci; prodej movitých věcí; prodej nemovitých věcí; postižení závodu; zřízení soudcovského zástavního práva k nemovitostem'],
        ['<b>Nepeněžité</b> (§ 340–351 OSŘ)', 'vyklizení, odebrání věci nebo provedení prací. U zastupitelných prací může soud dovolit oprávněnému zajistit je na náklad povinného. U jiných povinností podle § 351 může uložit pokutu do 100 000 Kč.']
      ] },
      { t: 'warn', x: 'Přednáška uvádí u vyklizení pět dnů. Při soudním výkonu musí soud povinného vyrozumět nejméně <b>15 dnů předem</b> (§ 340 OSŘ). Vyrozumí i oprávněného a příslušný orgán obce.' },
      { t: 'p', x: 'U <b>cizího rozhodnutí</b> nejprve ověř pravidla uznání a vykonatelnosti. Samotné datum vstupu ČR do EU nestačí. Například v režimu Brusel I bis není třeba nové prohlášení vykonatelnosti. Věřitel ale žádá o výkon a předkládá rozhodnutí a osvědčení.' },
      { t: 'ex', x: 'Pepa má vykonatelný rozsudek na 120 000 Kč. Zná-li Járova zaměstnavatele, může soudu navrhnout srážky ze mzdy. Může se také obrátit na exekutora, který po pověření soudem zjistí, že Jára má dost peněz na účtu, a postihne pohledávku vůči bance.' }
    ] },
    { title: 'Rozhodčí řízení', blocks: [
      { t: 'p', x: 'Majetkové spory nemusí vždy rozhodovat jen státní soud – strany se mohou dohodnout, že spor svěří nezávislým rozhodcům. Rozhodčí řízení bývá rychlejší a neveřejné, ale má svá zákonná omezení.' },
      { t: 'def', term: 'Rozhodčí řízení (arbitráž)', x: 'Mimosoudní způsob řešení <b>majetkových sporů</b> nezávislými a nestrannými rozhodci jako alternativa civilního procesu.', items: [
        'upraveno zákonem č. <b>216/1994 Sb.</b>, o rozhodčím řízení a o výkonu rozhodčích nálezů (účinnost 1. 1. 1995)',
        'je <b>neveřejné</b>, zpravidla jednoinstanční a může být rychlejší než řízení před soudem',
        'strany mohou sjednat přezkum jinými rozhodci. O přezkum pak lze požádat zpravidla do 30 dnů od doručení nálezu (§ 27)',
        'účinky pravomocného rozsudku má doručený nález, který už nelze takto přezkoumat nebo u něhož lhůta k žádosti marně uplynula (§ 28). Pro nucený výkon musí uplynout i lhůta k plnění',
        'od <b>1. 12. 2016</b> nelze uzavřít platnou rozhodčí smlouvu ve sporech ze smluv <b>se spotřebitelem</b>'
      ] },
      { t: 'versus', title: 'Rozhodčí doložka × smlouva o rozhodci', x: 'Obě jsou druhem rozhodčí smlouvy, kterou strany vyjímají spor z pravomoci obecných soudů. Rozhodčí doložka je součástí hlavní smlouvy a strany ji sjednávají dopředu „pro případ sporu“. Smlouvu o rozhodci uzavírají samostatně až ve chvíli, kdy spor už vznikl. V obou případech je platná jen v písemné formě. Dva podnikatelé tak mohou rozhodčí doložku vložit rovnou do kupní smlouvy, nebo se na rozhodce dohodnout až po sporu o vady zboží.', cols: [
        { h: 'Rozhodčí doložka', items: ['součást hlavní smlouvy', 'sjednává se předem, pro budoucí spory', 'stálý rozhodčí soud nebo rozhodci ad hoc'] },
        { h: 'Smlouva o rozhodci', items: ['samostatná smlouva', 'uzavírá se po vzniku sporu', 'obojí jen <b>písemně</b>'] }
      ] },
      { t: 'ex', x: 'Rozhodčí soud při Hospodářské komoře ČR a Agrární komoře ČR účtuje u tuzemských sporů do 100 milionů Kč <b>5 % hodnoty sporu, nejméně 15 000 Kč</b>. U sporu o 120 000 Kč vychází 5 % na 6 000 Kč, zaplatí se tedy minimum 15 000 Kč.' },
      { t: 'warn', x: 'Přednáška uvádí starší minimum 11 000 Kč a hranici 50 milionů Kč. Také samotné doručení nálezu ještě nezaručuje možnost okamžitě vymáhat plnění.' }
    ] },
    { title: 'Terminologie po rekodifikaci', blocks: [
      { t: 'p', x: 'Nový občanský zákoník změnil řadu zavedených slov, ale ve starších učebnicích, rozsudcích i v běžné řeči se s dřívějšími výrazy dál setkáš. U většiny dvojic se změnil hlavně název, význam zůstal podobný. Tabulku používej jako slovníček a v odpovědích se drž nových pojmů.' },
      { t: 'table', head: ['Nový pojem (NOZ)', 'Dříve'], rows: [
        ['<b>právní osobnost</b>', 'způsobilost k právům a povinnostem'],
        ['<b>svéprávnost</b>', 'způsobilost k právním úkonům'],
        ['<b>právní jednání</b>', 'právní úkon'],
        ['<b>pozůstalost</b>', 'dědictví; dnes je <b>pozůstalost</b> celé jmění zemřelého, které může přejít na právní nástupce, a <b>dědictví</b> jen ta její část, která připadne dědici (§ 1475 OZ)'],
        ['<b>obchodní korporace</b>', 'obchodní společnosti a družstva'],
        ['<b>veřejný rejstřík</b>', 'obchodní, nadační rejstřík a rejstřík obecně prospěšných společností']
      ] }
    ] }
  ],
  mistakes: [
    'Zaměnit <b>OSŘ</b> (99/1963 Sb., sporné řízení) a <b>ZŘS</b> (292/2013 Sb., nesporné řízení); OSŘ se na nesporná řízení použije jen subsidiárně.',
    'Přiřadit nespornému řízení zásadu dispoziční a projednací – tam platí <b>oficialita, vyhledávací zásada a materiální pravda</b>.',
    'Myslet si, že vykonávací řízení je pokračováním nalézacího – je to <b>samostatné</b> řízení a u běžného dluhu se zahajuje na návrh oprávněného.',
    'Zaměnit <b>právní moc</b> (nelze podat odvolání) a <b>vykonatelnost</b> (marně uplynula lhůta k plnění).',
    'Odvolání se nepodává přímo odvolacímu soudu, ale <b>prostřednictvím soudu prvního stupně</b>.',
    'Na odpor proti běžnému platebnímu rozkazu i na námitky proti směnečnému či šekovému rozkazu je <b>15 dnů od doručení</b>.',
    'Včasný přípustný odpor platební rozkaz <b>ruší</b>, námitky směnečný platební rozkaz <b>neruší</b>.',
    'Obecná místní příslušnost se řídí bydlištěm/sídlem <b>žalovaného</b>, ne žalobce.',
    'Dovolání samo neodkládá právní moc ani vykonatelnost. O odkladu může rozhodnout Nejvyšší soud.',
    'Rozhodčí smlouvu se spotřebitelem nelze od 1. 12. 2016 platně uzavřít.'
  ],
  qa: [
    { q: 'Co je občanské právo procesní?', a: 'Soubor norem upravujících postup soudů a účastníků (příp. dalších osob) v řízení, jehož cílem je ochrana porušených či ohrožených subjektivních práv. Rozhoduje se o věcech soukromého práva (občanského, obchodního, rodinného, pracovního), pokud je nerozhodují jiné orgány.' },
    { q: 'Které předpisy upravují civilní řízení před soudy?', a: 'Zákon č. 99/1963 Sb., občanský soudní řád (sporné řízení), a zákon č. 292/2013 Sb., o zvláštních řízeních soudních (nesporné řízení). Dále mj. Ústava, LZPS, exekuční řád 120/2001 Sb., zákon o soudních poplatcích 549/1991 Sb., zákon o rozhodčím řízení 216/1994 Sb.' },
    { q: 'Jaká je soustava obecných soudů?', a: 'Okresní soudy (v Praze obvodní, v Brně Městský soud), krajské soudy (v Praze Městský soud), vrchní soudy v Praze a Olomouci, Nejvyšší soud v Brně; vedle nich Nejvyšší správní soud v Brně.' },
    { q: 'Na jaké druhy se dělí občanské soudní řízení?', a: 'Nalézací (soud zjišťuje, co je právem; dělí se na sporné a nesporné), zajišťovací (prozatímní ochrana – předběžné opatření, zajištění důkazů…) a vykonávací (vynucení povinnosti z exekučního titulu).' },
    { q: 'Jaký je rozdíl mezi sporným a nesporným řízením?', a: 'Sporné: žalobce × žalovaný, zahajuje se vždy žalobou, zásady dispoziční, projednací a formální pravdy, funkce reparační. Nesporné (ZŘS): účastníci nejsou odpůrci, lze zahájit i bez návrhu, zásady oficiality, vyhledávací a materiální pravdy, funkce preventivní (např. dědictví, osvojení, zápis do OR).' },
    { q: 'Vyjmenuj zásady sporného řízení.', a: 'Rovnost účastníků, dispoziční, projednací, volné hodnocení důkazů, veřejnost, ústnost a přímost, jednotnost řízení, rychlost a hospodárnost, formální (procesní) pravda.' },
    { q: 'Co je předběžné opatření?', a: 'Dočasná úprava poměrů nebo ochrana před ohrožením výkonu rozhodnutí. Podle OSŘ soud rozhoduje bezodkladně, nejpozději do 7 dnů. Při vážném ohrožení dítěte rozhoduje bezodkladně a překročení 24 hodin odůvodní. Pro jinou potřebnou zatímní úpravu poměrů dítěte slouží prozatímní rozhodnutí do tří měsíců.' },
    { q: 'Jaké druhy příslušnosti rozlišujeme?', a: 'Věcnou (stupeň soudu) a místní (který soud daného stupně). Místní může být obecná podle žalovaného, na výběr nebo výlučná, například podle polohy sporného pozemku. Rozvod rodičů společného nezletilého dítěte zpravidla řeší obecný soud dítěte.' },
    { q: 'Jaké jsou podmínky řízení?', a: 'Například pravomoc a příslušnost soudu, způsobilost účastníků a potřebné zastoupení, návrh tam, kde je nutný, a absence překážky věci zahájené či rozhodnuté. Chybějící věcná legitimace vede k zamítnutí žaloby.' },
    { q: 'Co musí obsahovat žaloba?', a: 'Obecné náležitosti podání (soud, kdo ji činí, věc, co sleduje, podpis, datum) a dále přesné označení účastníků, vylíčení rozhodných skutečností s označením důkazů a žalobní petit (§ 79 OSŘ).' },
    { q: 'Jaké druhy žalob znáš?', a: 'Na plnění (dát, konat, zdržet se, strpět – např. zaplacení, vydání věci), určovací (existence práva či vztahu při naléhavém právním zájmu, např. určení vlastnictví), statusové (rozvod, určení otcovství) a právotvorné (zrušení podílového spoluvlastnictví). Negatorní žaloba směřuje ke zdržení se rušení.' },
    { q: 'Jaké účinky má podání žaloby?', a: 'Vznikne překážka věci zahájené. Uplatní-li věřitel právo včas a řádně v řízení pokračuje, promlčecí lhůta neběží. Obdobně to platí pro prekluzi.' },
    { q: 'Co je koncentrace řízení?', a: 'Povinnost předložit všechny důkazy do skončení přípravného jednání, jinak do konce prvního jednání; výjimečně lze stanovit lhůtu nejvýše 30 dnů.' },
    { q: 'Jaké náležitosti má rozsudek?', a: 'Určení soudu, účastníků, označení věci (č. j., sp. zn.), výrok, odůvodnění, poučení o opravném prostředku a o možnosti výkonu rozhodnutí.' },
    { q: 'Jaké druhy rozsudků rozlišujeme podle vztahu k předmětu řízení?', a: 'Částečný (jen o části předmětu), mezitímní (jen o základu věci), pro uznání (žalovaný nárok uznal / nevyjádřil se na výzvu) a pro zmeškání (žalovaný se bez omluvy nedostavil k prvnímu jednání, žalobce přítomen a navrhl to).' },
    { q: 'Jaký je rozdíl mezi platebním a směnečným platebním rozkazem?', a: 'V obou případech má žalovaný 15 dnů od doručení na zaplacení nebo obranu. Včasný přípustný odpor běžný rozkaz ruší. U směnky či šeku musejí námitky obsahovat celou obranu a rozkaz samy neruší. Náhradní doručení je zde vyloučeno, u běžného rozkazu má zákaz výjimku pro datovou schránku.' },
    { q: 'Jaké jsou opravné prostředky v civilním řízení?', a: 'Řádné (proti nepravomocnému): odvolání, odpor, námitky. Mimořádné (proti pravomocnému): dovolání, žaloba na obnovu řízení, žaloba pro zmatečnost.' },
    { q: 'Jak se podává odvolání a jak může odvolací soud rozhodnout?', a: 'Zpravidla do 15 dnů od doručení, prostřednictvím soudu 1. stupně; včasné přípustné odvolání oprávněné osoby zpravidla brání právní moci. Odvolací soud odvolání odmítne (opožděné), rozhodnutí potvrdí, změní, nebo zruší a vrátí soudu 1. stupně, který je vázán jeho názorem.' },
    { q: 'Kdy lze podat dovolání?', a: 'Zpravidla do dvou měsíců od doručení rozhodnutí odvolacího soudu. Musí záviset na právní otázce řešené odchylně od praxe Nejvyššího soudu, dosud neřešené, rozhodované rozdílně nebo vyžadující jiné posouzení. Platí výluky § 238 a zpravidla povinné zastoupení podle § 241.' },
    { q: 'Kdo dnes provádí výkon rozhodnutí?', a: 'U běžného vykonatelného peněžitého dluhu lze navrhnout soudní výkon nebo podat návrh zvolenému exekutorovi. Exekuci nařizuje soud a pověřuje exekutora. Ten volí způsob provedení.' },
    { q: 'Jaké jsou výhody rozhodčího řízení?', a: 'Je neveřejné, strany si mohou vybrat rozhodce a řízení může být rychlejší. Nižší cena není zaručena. Před výkonem nálezu zkontroluj, zda ještě připadá v úvahu sjednaný přezkum jinými rozhodci a zda uplynula lhůta k plnění.' },
    { q: 'Rozsudek na 120 000 Kč byl oběma stranám doručen v pondělí 1. 3. 2027. Nikdo se neodvolal. Jára má zaplatit do tří dnů od právní moci. Kdy lze dluh vymáhat?', a: 'Odvolací lhůta běží od 2. do 16. března. Právní moc nastane 17. března. Třetí den k zaplacení vychází na sobotu 20. března, takže lhůta skončí v pondělí 22. března (§ 57 OSŘ). Nezaplatí-li Jára, rozsudek je vykonatelný od <b>23. 3. 2027</b>.' }
  ]
});
