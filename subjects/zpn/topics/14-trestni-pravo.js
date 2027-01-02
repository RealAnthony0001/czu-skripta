registerTopic({
  id: 'trestni-pravo', order: 16, icon: '🚔', title: 'Trestní právo', src: 'podklady', lec: [11], where: 'Přednáška 11 – Základy trestního práva (JUDr. Ing. Eva Daniela Cvik); trestní zákoník, trestní řád a zákon č. 418/2011 Sb.',
  summary: 'K čemu slouží trestní právo, co je trestný čin a skutková podstata, přečiny a zločiny, zavinění a příčetnost, tresty, průběh trestního řízení, vazba a zadržení, zneužití pravomoci úřední osoby, úplatkářství, porušení povinnosti při správě cizího majetku a trestní odpovědnost právnických osob.',
  vocab: [
    { w: 'Skutková podstata', x: 'Zákonný popis konkrétního trestného činu: co je chráněno, co se stalo, kdo to udělal a s jakým zaviněním.' },
    { w: 'Trestní zákoník (TZ) × trestní řád', x: 'Zákoník (č. 40/2009 Sb.) říká, co je trestné a jaký trest hrozí; řád (č. 141/1961 Sb.) popisuje, jak se trestný čin vyšetřuje a soudí.' },
    { w: 'Orgány činné v trestním řízení', x: 'Policejní orgán, státní zástupce (zastupuje obžalobu) a soud.' },
    { w: 'Pachatel × poškozený', x: 'Pachatel čin spáchal; poškozenému čin ublížil na zdraví, majetku nebo jiných právech.' },
    { w: 'Trestní sazba', x: 'Zákonné rozpětí trestu odnětí svobody, například 1 až 5 let. Konkrétní trest v něm vybírá soud.' },
    { w: 'Vazba', x: 'Dočasné omezení svobody obviněného, které má zajistit průběh řízení. Není to trest.' },
    { w: 'Hlavní líčení', x: 'Jednání soudu, při kterém se provádějí důkazy a zpravidla se rozhoduje o vině a trestu.' },
    { w: 'Úřední osoba', x: 'Například soudce, policista nebo odpovědný úředník, pokud při činu používá svěřenou pravomoc.' },
    { w: 'Úplatek', x: 'Neoprávněná výhoda, na kterou není nárok: peníze, dar, služba i protislužba.' },
    { w: 'Compliance', x: 'Vnitřní pravidla a kontroly, kterými organizace předchází porušování zákona.' }
  ],
  key: [
    '<b>Trestný čin</b> (§ 13 TZ) je protiprávní čin, který trestní zákon označuje za trestný a který vykazuje znaky uvedené v zákoně. Trestní odpovědnost přichází až tam, kde nestačí mírnější odpovědnost (<b>subsidiarita</b>, § 12 odst. 2).',
    '<b>Skutková podstata</b> má čtyři části: <b>objekt</b>, <b>objektivní stránku</b>, <b>subjekt</b> a <b>subjektivní stránku</b> (zavinění). Chybí-li jediný znak, o daný trestný čin nejde.',
    '<b>Přečin</b>: každý nedbalostní trestný čin a úmyslný se sazbou do 5 let. <b>Zločin</b>: všechny ostatní; <b>zvlášť závažný</b> je úmyslný čin s horní hranicí nejméně 10 let.',
    '<b>Postavení stíhaného</b>: podezřelý → <b>obviněný</b> (zahájeno stíhání) → <b>obžalovaný</b> (nařízeno hlavní líčení) → <b>odsouzený</b> (odsouzení nabylo právní moci). Do pravomocného odsouzení platí presumpce neviny.',
    '<b>Vazba</b>: útěková, koluzní, předstižná. Rozhoduje o ní jen <b>soud</b>. Zadrženého je třeba do <b>48 hodin</b> odevzdat soudu a soudce má dalších <b>24 hodin</b> na rozhodnutí.',
    '<b>Zneužití pravomoci úřední osoby</b> (§ 329) vyžaduje úmysl způsobit škodu či jinou závažnou újmu, nebo získat neoprávněný prospěch; základní sazba je 1–5 let.',
    '<b>Přijetí úplatku</b> (§ 331) postihuje toho, kdo bere, <b>podplacení</b> (§ 332) toho, kdo dává, <b>nepřímé úplatkářství</b> (§ 333) obchod s vlivem. Stačí i slib nebo nabídka.',
    '<b>Právnická osoba</b> (zákon č. 418/2011 Sb.) odpovídá za čin spáchaný v jejím zájmu nebo v rámci její činnosti, je-li jí přičitatelný. Zprostí se, když vynaložila <b>veškeré spravedlivě požadovatelné úsilí</b>, aby mu zabránila.'
  ],
  sections: [
    { title: 'K čemu je trestní právo', blocks: [
      { t: 'p', x: 'Trestní právo je nejtvrdší nástroj, který stát vůči lidem má. Používá ho až tehdy, když nestačí náhrada škody, výpověď smlouvy ani pokuta za přestupek. Kdo nevrátí půjčené peníze, toho věřitel obvykle zažaluje u civilního soudu; kdo si je půjčil s falešnými doklady a od začátku je vrátit nechtěl, může skončit u soudu trestního. Protože trest může člověka připravit o svobodu, platí přísná pravidla: trestné je jen to, co zákon za trestné označil dřív, než se to stalo, a vinu musí prokázat stát.' },
      { t: 'def', term: 'Trestní právo', x: 'Odvětví veřejného práva, které chrání společnost, stát i práva lidí před trestnými činy a určuje následky jejich spáchání.', items: [
        '<b>hmotné</b>: co je trestným činem, kdo za něj odpovídá a jaký trest hrozí (trestní zákoník č. 40/2009 Sb.)',
        '<b>procesní</b>: jak postupují policie, státní zástupce a soud a jaká práva má obviněný (trestní řád č. 141/1961 Sb.)'
      ] },
      { t: 'p', x: 'Rozdíl poznáš podle otázky. „Je krádež kola za 15 000 Kč trestný čin?“ je otázka na hmotné právo. „Smí policie zloděje zadržet a na jak dlouho?“ míří na právo procesní. Trestní zákoník má <b>obecnou část</b> s pravidly společnými pro všechny trestné činy (věk, zavinění, druhy trestů), <b>zvláštní část</b> s jednotlivými trestnými činy a závěrečnou část s přechodnými a závěrečnými ustanoveními.' },
      { t: 'icons', title: 'Čtyři funkce trestního práva', items: [
        { i: '🛡️', h: 'Ochranná', x: 'chrání společnost před nejzávažnějšími útoky' },
        { i: '🚧', h: 'Preventivní', x: 'předchází trestné činnosti, například hrozbou trestu' },
        { i: '⚖️', h: 'Represivní', x: 'reaguje na spáchaný čin trestem a vede pachatele k nápravě' },
        { i: '📏', h: 'Regulativní', x: 'přesně vymezuje, co trestné je a co už ne' }
      ] },
      { t: 'ul', items: [
        '<b>Žádný trestný čin ani trest bez zákona</b> (čl. 39 Listiny): soud nesmí v neprospěch pachatele použít podobný paragraf (analogii) ani pozdější přísnější zákon.',
        '<b>Subsidiarita trestní represe</b>: trestně se postihují jen společensky škodlivé činy, u nichž nepostačí odpovědnost podle jiného předpisu.',
        '<b>Presumpce neviny</b> (čl. 40 Listiny): dokud soud člověka pravomocně neodsoudí, hledí se na něj jako na nevinného.',
        '<b>Ne dvakrát v téže věci</b> (<i>ne bis in idem</i>): po pravomocném odsouzení nebo zproštění nelze člověka za stejný čin stíhat znovu.'
      ] }
    ] },
    { title: 'Trestný čin a jeho znaky', blocks: [
      { t: 'p', x: 'Aby soud mohl někoho odsoudit, nestačí, že se zachoval špatně. Musí najít v trestním zákoníku konkrétní popis činu a ověřit, že se skutečnost s tímto popisem shoduje ve všech bodech. Popisu se říká <b>skutková podstata</b>. Představ si ji jako kontrolní seznam: teprve když jsou odškrtnuté všechny položky, jde o daný trestný čin.' },
      { t: 'def', term: 'Trestný čin', x: 'Protiprávní čin, který trestní zákon označuje za trestný a který vykazuje znaky uvedené v takovém zákoně (§ 13 odst. 1 TZ).', items: [
        'k trestnosti je třeba <b>úmysl</b>; nedbalost stačí, jen když to zákon u daného činu výslovně říká',
        'splněný popis ještě nemusí znamenat trest: soud zvažuje i společenskou škodlivost a to, zda nestačí jiná odpovědnost (§ 12 odst. 2)'
      ] },
      { t: 'table', head: ['Část skutkové podstaty', 'Otázka', 'Krádež kola za 15 000 Kč'], rows: [
        ['<b>Objekt</b>', 'Jaký zájem zákon chrání?', 'cizí majetek'],
        ['<b>Objektivní stránka</b>', 'Co se stalo? (jednání, následek a příčinná souvislost mezi nimi)', 'zloděj kolo odvezl, a majitel tak o ně přišel'],
        ['<b>Subjekt</b>', 'Kdo to udělal?', 'dvacetiletý příčetný člověk'],
        ['<b>Subjektivní stránka</b>', 'Chtěl to, nebo jen zanedbal opatrnost?', 'věděl, že kolo je cizí, a chtěl si ho nechat']
      ] },
      { t: 'p', x: 'Kdyby si stejný člověk v tmavé kolárně omylem odvezl cizí kolo, které vypadá jako jeho, chyběl by úmysl, a o krádež by nešlo. U krádeže hraje roli i výše škody: základní hranice je <b>10 000 Kč</b>. Pod ní je odcizení obvykle přestupek, trestným činem se stane například tehdy, když se zloděj k věci vloupal (§ 138 a § 205 TZ).' },
      { t: 'versus', title: 'Přečin × zločin', x: 'Zákon dělí trestné činy podle závažnosti, aby mohl s lehčími zacházet mírněji. Rozhoduje zavinění a horní hranice sazby, kterou zákon u činu uvádí, ne trest, který nakonec soud uloží. Krádež kola se sazbou až dva roky je proto přečin, i kdyby zloděj dostal jen podmínku. Dopravní nehoda s ublížením na zdraví z nedbalosti je přečin vždy, protože přečiny jsou všechny nedbalostní trestné činy. Na dělení navazují další pravidla, například domácí vězení a obecně prospěšné práce lze uložit jen za přečin.', cols: [
        { h: 'Přečin', items: ['Zavinění: každý nedbalostní čin a méně závažný úmyslný', 'Sazba: u úmyslných činů nejvýše 5 let', 'Příklad: krádež věci za 15 000 Kč'] },
        { h: 'Zločin', items: ['Zavinění: vždy úmysl', 'Sazba: horní hranice nad 5 let; <b>zvlášť závažný zločin</b> nejméně 10 let', 'Příklad: loupež, vražda'] }
      ] },
      { t: 'p', x: 'Zvláštní část trestního zákoníku řadí trestné činy do <b>13 hlav</b> podle toho, co chrání. Patří sem činy proti životu a zdraví (vražda), proti svobodě (vydírání, loupež), proti majetku (krádež, podvod), hospodářské (padělání peněz), obecně nebezpečné (ohrožení pod vlivem návykové látky), proti životnímu prostředí (týrání zvířat) nebo proti pořádku ve věcech veřejných. Do poslední jmenované skupiny spadá úplatkářství i zneužití pravomoci, kterým je věnována druhá polovina tématu.' }
    ] },
    { title: 'Zavinění, věk a příčetnost (doplněno)', blocks: [
      { t: 'p', x: 'Trestat má smysl jen člověka, který mohl jednat jinak a rozuměl tomu, co dělá. Proto zákon nezkoumá jen následek, ale i to, co se dělo v pachatelově hlavě, kolik mu bylo let a zda netrpěl duševní poruchou. Stejný následek tak může být vraždou, usmrcením z nedbalosti, nebo vůbec žádným trestným činem.' },
      { t: 'table', head: ['Zavinění (§ 15 a 16 TZ)', 'Co se pachateli honí hlavou', 'Řidič a chodec'], rows: [
        ['<b>Úmysl přímý</b>', '„Chci to způsobit.“', 'namíří auto na souseda, protože ho chce zranit'],
        ['<b>Úmysl nepřímý</b>', '„Vím, že se to může stát, a smířím se s tím.“', 'ujíždí policii přes plný přechod a zranění lidí je mu jedno'],
        ['<b>Nedbalost vědomá</b>', '„Může se to stát, ale určitě to zvládnu.“', 'předjíždí před přechodem a bez důvodu spoléhá, že nikdo nevejde'],
        ['<b>Nedbalost nevědomá</b>', '„Vůbec mě to nenapadlo“, ač mělo a mohlo.', 'píše zprávu a chodce si nevšimne']
      ] },
      { t: 'tip', x: 'Hranice mezi nepřímým úmyslem a vědomou nedbalostí: pachatel v obou případech ví, že se něco může stát. U úmyslu je s tím <b>srozuměn</b>, u nedbalosti <b>spoléhá</b>, že se to nestane.' },
      { t: 'ul', items: [
        '<b>Věk</b>: kdo v době činu nedovršil <b>15 let</b>, není trestně odpovědný (§ 25 TZ). Soud pro mládež mu ale může uložit opatření.',
        '<b>Mladistvý</b> (15 až 18 let): odpovídá, jen pokud byl dostatečně rozumově a mravně vyspělý. Jeho čin se nazývá <b>provinění</b> a řeší se podle zákona č. 218/2003 Sb.',
        '<b>Nepříčetnost</b> (§ 26 TZ): kdo kvůli duševní poruše nemohl rozpoznat protiprávnost činu nebo se ovládat, za čin neodpovídá. Soud mu může uložit ochranné léčení.',
        '<b>Opilost není omluva</b>: kdo se alkoholem nebo drogou přivede do nepříčetnosti a spáchá v ní čin jinak trestný, zpravidla odpovídá za trestný čin <b>opilství</b> (§ 360 TZ). Opil-li se právě proto, aby čin spáchal, odpovídá přímo za tento čin.'
      ] },
      { t: 'ex', x: 'Pepa schválně rozbije cizí výlohu a způsobí škodu 15 000 Kč. <b>Ve 14 letech</b> není trestně odpovědný, soud pro mládež mu může uložit opatření. <b>V 16 letech</b> jde u dostatečně vyspělého mladistvého o provinění, <b>v 19 letech</b> o trestný čin poškození cizí věci (§ 228 TZ). Náhrada škody je samostatná otázka občanského práva. Rodiče neplatí automaticky, záleží hlavně na tom, zda zanedbali dohled (§ 2920 a 2921 OZ).' }
    ] },
    { title: 'Příprava, pokus a účastníci', blocks: [
      { t: 'p', x: 'Stát nemusí čekat, až se trestný čin povede. Kdo střílí na člověka a mine, je nebezpečný stejně jako ten, kdo se trefí. Proto je za podmínek zákona trestné i jednání před dokonáním a také pomoc druhých lidí. Čím dál je ale čin od dokonání, tím opatrnější zákon je: samotná myšlenka trestná není nikdy.' },
      { t: 'flow', title: 'Od nápadu k dokonání (podrobnosti doplněny podle § 20 a 21 TZ)', steps: [
        { h: 'Myšlenka', x: 'Samotný úmysl bez jednání trestný není.' },
        { h: 'Příprava', x: 'Úmyslné vytváření podmínek, například opatření zbraně. Je trestná jen u zvlášť závažných zločinů, u kterých to zákon výslovně uvádí.' },
        { h: 'Pokus', x: 'Úmyslné jednání, které bezprostředně směřuje k dokonání, ale dokonání nenastalo. Trestá se podle stejné sazby jako dokonaný čin.' },
        { h: 'Dokonání', x: 'Jsou splněny všechny znaky skutkové podstaty.' }
      ] },
      { t: 'p', x: 'Pachatel se může trestu za pokus vyhnout, když si to včas rozmyslí. Nestačí ale jen přestat. Musí <b>dobrovolně upustit</b> od dalšího jednání a zároveň <b>odstranit nebezpečí</b>, které už vzniklo, nebo pokus včas oznámit policii či státnímu zástupci, dokud se nebezpečí dá odstranit. Kdo nastražil výbušninu a pak odešel domů, tedy beztrestný není. Za jiný čin, který už mezitím dokonal, odpovídá dál.' },
      { t: 'ul', items: [
        '<b>Organizátor</b> spáchání činu zosnoval nebo řídil.',
        '<b>Návodce</b> vzbudil v jiném rozhodnutí čin spáchat.',
        '<b>Pomocník</b> čin umožnil nebo usnadnil: opatřil nástroj, hlídal, poradil.',
        'Všichni tři musí jednat úmyslně a hrozí jim stejná sazba jako pachateli (§ 24 TZ).'
      ] }
    ] },
    { title: 'Okolnosti vylučující protiprávnost (doplněno)', blocks: [
      { t: 'p', x: 'Někdy čin navenek vypadá jako trestný, ale společnosti neškodí: napadený se ubránil útočníkovi, kolemjdoucí rozbil okno auta, ve kterém se dusilo dítě. Zákon takové jednání dovoluje, a proto trestným činem vůbec není. Nejde o odpuštění trestu, čin je od začátku v pořádku. Nejčastěji se používají nutná obrana a krajní nouze a každá má jiný test.' },
      { t: 'versus', title: 'Nutná obrana × krajní nouze', x: 'U nutné obrany stojí proti sobě útočník a obránce. Zákon je na straně obránce, proto mu dovoluje způsobit útočníkovi i větší škodu, než jaká hrozila jemu. Obrana jen nesmí být zcela zjevně nepřiměřená způsobu útoku a obránce nemusí nejdřív zkoušet utéct. U krajní nouze nebezpečí obvykle nezavinil ten, kdo je odvrací, a škodu často nese někdo nezúčastněný. Proto je test přísnější: nesmí existovat jiné řešení a způsobený následek nesmí být zřejmě stejně závažný nebo závažnější než ten, který hrozil. Kdo odkopne psa, aby zachránil dítě před pokousáním, jedná v krajní nouzi; kdo odstrčí člověka, který na něj útočí nožem, v nutné obraně.', cols: [
        { h: 'Nutná obrana (§ 29 TZ)', items: ['Co odvracím: přímo hrozící nebo trvající <b>útok člověka</b>', 'Mez: obrana nesmí být <b>zcela zjevně nepřiměřená</b> způsobu útoku', 'Jiné řešení: nemusím utíkat ani čekat'] },
        { h: 'Krajní nouze (§ 28 TZ)', items: ['Co odvracím: přímo hrozící <b>nebezpečí</b> (požár, zvíře, povodeň)', 'Mez: následek nesmí být <b>zřejmě stejně závažný nebo závažnější</b>', 'Jiné řešení: nebezpečí nešlo odvrátit jinak'] }
      ] },
      { t: 'p', x: 'Zákon uvádí i další případy: <b>svolení poškozeného</b> (majitel dovolil svou věc rozebrat; k ublížení na zdraví mimo lékařský zákrok však svolení nestačí), <b>přípustné riziko</b> při společensky prospěšné činnosti (lékařský výzkum podle pravidel) a <b>oprávněné použití zbraně</b> podle zvláštního zákona (policista). Kdo meze překročí, není odsouzen automaticky. Teprve se zkoumá, zda jeho čin splňuje všechny znaky trestného činu včetně zavinění.' }
    ] },
    { title: 'Tresty a ochranná opatření', blocks: [
      { t: 'p', x: 'Trest není pomsta. Má ochránit společnost, odradit od dalších činů a dát pachateli šanci na nápravu. Proto zákon nabízí celou škálu trestů od peněz až po doživotí a soud vybírá podle závažnosti činu a poměrů pachatele. Uložit trest smí <b>jedině soud</b>. U přečinu může dokonce od potrestání upustit, pokud pachatel lituje, snaží se vše napravit a k nápravě postačí samotné projednání věci (§ 46 TZ).' },
      { t: 'table', head: ['Trest', 'Jak funguje'], rows: [
        ['<b>Nepodmíněné odnětí svobody</b>', 'vězení, obecně nejvýše 20 let; vykonává se ve věznici s ostrahou, nebo se zvýšenou ostrahou'],
        ['<b>Podmíněné odsouzení</b>', 'trest do 3 let včetně, jehož výkon soud odloží na zkušební dobu 1–5 let, nejméně však na délku odloženého trestu; může přidat dohled probačního úředníka'],
        ['<b>Výjimečný trest</b>', 'vězení nad 20 až do 30 let, nebo doživotí; jen za nejzávažnější zločiny'],
        ['<b>Domácí vězení</b>', 'jen za přečin, nejvýše 2 roky; odsouzený se ve stanovené době zdržuje doma'],
        ['<b>Obecně prospěšné práce</b>', 'jen za přečin, 50–300 hodin zdarma; při neplnění může soud každou započatou neodpracovanou hodinu změnit v den vězení'],
        ['<b>Peněžitý trest</b>', 'za jakýkoli trestný čin, zejména když šlo o majetkový prospěch; neuloží se, je-li zřejmě nedobytný'],
        ['<b>Propadnutí</b>', 'majetku, nebo jednotlivé věci'],
        ['<b>Zákazy</b>', 'činnosti (například řízení); držení a chovu zvířat; plnění veřejných zakázek nebo účasti ve veřejné soutěži; přijímání dotací a subvencí; pobytu; vstupu na sportovní, kulturní a jiné společenské akce'],
        ['<b>Ostatní</b>', 'vyhoštění cizince, ztráta čestných titulů nebo vyznamenání, ztráta vojenské hodnosti']
      ] },
      { t: 'p', x: 'Vedle trestů existují <b>ochranná opatření</b>. Ta nemají trestat, ale chránit společnost, a lze je uložit i člověku, který kvůli nepříčetnosti trestně neodpovídá. Patří sem ochranné léčení, zabezpečovací detence, zabrání věci, zabrání části majetku a ochranná výchova.' },
      { t: 'warn', x: 'Přednáška uvádí výjimečný trest jako 20–30 let. Přesně 20 let je ale ještě běžný trest, výjimečný začíná až <b>nad 20 let</b> (§ 54 TZ).' },
      { t: 'p', x: '<b>Zahlazení odsouzení</b> (doplněno): po určité době řádného života se na člověka hledí, jako by odsouzen nebyl, což mu usnadní například hledání práce. U vězení o tom rozhoduje soud a čekací doba závisí na délce trestu. U obecně prospěšných prací nastává stejný účinek přímo jejich vykonáním.' }
    ] },
    { title: 'Trestní řízení a postavení stíhané osoby', blocks: [
      { t: 'p', x: 'Mezi oznámením trestného činu a rozsudkem leží řada kroků, které mají odhalit pachatele, ale také ochránit nevinného. Trestní řízení se totiž může vést i proti člověku, který nic nespáchal. Proto se postup drží trestního řádu a proto se mění i označení stíhané osoby: každý název říká, jak daleko se řízení dostalo.' },
      { t: 'flow', title: 'Průběh trestního řízení', steps: [
        { h: 'Prověřování', x: 'Policejní orgán zjišťuje, zda se trestný čin stal a kdo ho mohl spáchat. Tím začíná přípravné řízení, nad kterým dozoruje státní zástupce.' },
        { h: 'Zahájení trestního stíhání', x: 'Policejní orgán vydá usnesení, ve kterém popíše skutek, a doručí ho obviněnému. Následuje vyšetřování.' },
        { h: 'Obžaloba', x: 'Má-li státní zástupce dost důkazů, podá obžalobu k soudu. Jinak může stíhání zastavit nebo věc postoupit jinému orgánu.' },
        { h: 'Hlavní líčení', x: 'Soud provede důkazy a rozhodne o vině a trestu.' },
        { h: 'Opravné řízení', x: 'Proti rozsudku lze podat odvolání. Právní mocí trestní stíhání končí; skončit může i jiným pravomocným rozhodnutím, například zastavením.' },
        { h: 'Výkon rozhodnutí', x: 'Odsouzený nastoupí trest nebo splní jiné uložené povinnosti.' }
      ] },
      { t: 'table', head: ['Označení', 'Od kdy', 'Příklad: Karel a vykradený obchod'], rows: [
        ['<b>Podezřelý</b>', 'existuje podezření, stíhání ještě nezačalo', 'policie si Karla všimla na kamerovém záznamu'],
        ['<b>Obviněný</b>', 'bylo proti němu zahájeno trestní stíhání', 'Karel dostal usnesení o zahájení stíhání'],
        ['<b>Obžalovaný</b>', 'bylo nařízeno <b>hlavní líčení</b>', 'soud určil termín, kdy bude věc projednávat'],
        ['<b>Odsouzený</b>', 'odsuzující rozhodnutí nabylo <b>právní moci</b>', 'odvolací soud rozsudek potvrdil']
      ] },
      { t: 'svg', title: 'Jak se v řízení mění označení člověka', x: ZPN.trestniRizeni(), cap: 'Čti zleva doprava. Nahoře jsou fáze řízení, pod nimi to, jak se stíhanému člověku říká. Označení se změní jen v bodech 1, 3 a 4; samotná obžaloba (2) z obviněného obžalovaného neudělá. Skončí-li řízení dřív, třeba zastavením nebo zproštěním, k odsouzení nedojde.' },
      { t: 'tip', x: 'Obviněný se nestává obžalovaným už podáním obžaloby, ale až <b>nařízením hlavního líčení</b>. A odsouzeným není hned po vyhlášení rozsudku, dokud se může odvolat.' },
      { t: 'p', x: '<b>Orgány činné v trestním řízení</b> jsou tři: policejní orgán, státní zástupce a soud. Na druhé straně stojí obviněný, který má právo na obhájce a nemusí vypovídat. <b>Poškozený</b>, kterému trestný čin způsobil újmu, může v trestním řízení žádat její náhradu, a nemusí se tak vždy soudit zvlášť.' }
    ] },
    { title: 'Vazba, zatčení a zadržení', blocks: [
      { t: 'p', x: 'Osobní svobodu lze omezit jen na základě zákona. Po pravomocném odsouzení jde o výkon trestu. Někdy je ale nutné zasáhnout dřív, protože by obviněný utekl nebo zastrašil svědky. K tomu slouží vazba. Člověk ve vazbě není odsouzený a stále se na něj hledí jako na nevinného, proto zákon hlídá důvody i každou hodinu, kterou stráví zavřený bez rozhodnutí soudce.' },
      { t: 'def', term: 'Vazba', x: 'Dočasné omezení osobní svobody obviněného rozhodnutím soudu, které má zajistit průběh trestního řízení (§ 67 a násl. trestního řádu).', items: [
        'jen <b>obviněný</b>, tedy člověk, proti kterému už bylo zahájeno trestní stíhání',
        'rozhoduje vždy <b>soud</b>; v přípravném řízení soudce na návrh státního zástupce',
        'zjištěné skutečnosti nasvědčují tomu, že trestný čin spáchal právě on, a stejného účelu nelze dosáhnout mírněji',
        'je dán aspoň jeden ze tří důvodů vazby (níže)'
      ] },
      { t: 'table', head: ['Důvod vazby', 'Čeho se soud obává', 'Příklad'], rows: [
        ['<b>Útěková</b>', 'obviněný uprchne nebo se bude skrývat', 'nemá stálé bydliště a koupil si letenku'],
        ['<b>Koluzní</b>', 'bude působit na svědky či spoluobviněné nebo jinak mařit vyšetřování', 'volá svědkům, co mají říct'],
        ['<b>Předstižná</b>', 'bude v trestné činnosti pokračovat nebo čin dokončí', 'po propuštění znovu vyhrožuje oběti']
      ] },
      { t: 'p', x: 'Obava se musí opírat o konkrétní skutečnosti, nestačí obecná nedůvěra. Všechny orgány navíc průběžně zkoumají, zda důvod vazby trvá. Útěkovou a předstižnou vazbu lze nahradit mírnějším řešením: <b>peněžitou zárukou</b>, zárukou důvěryhodné osoby, písemným <b>slibem</b> obviněného nebo <b>dohledem</b> probačního úředníka. O vzetí do vazby se bez průtahů vyrozumí někdo z rodiny, pokud s tím obviněný souhlasí.' },
      { t: 'table', head: ['', 'Zatčení', 'Zadržení'], rows: [
        ['<b>Koho se týká</b>', 'obviněného, kterého nelze předvolat, předvést ani zadržet', 'obviněného, a v naléhavých případech i <b>podezřelého</b>, proti kterému stíhání ještě nezačalo'],
        ['<b>Na základě čeho</b>', 'písemný <b>příkaz soudce</b> (v přípravném řízení na návrh státního zástupce)', 'policie zasáhne sama, je-li dán důvod vazby; u podezřelého je zásadně nutný <b>předchozí souhlas státního zástupce</b>'],
        ['<b>Lhůta policie</b>', 'do <b>24 hodin</b> dodat soudu, jehož soudce příkaz vydal, nebo na místo videovýslechu', 'do <b>48 hodin</b> od zadržení musí být osoba s návrhem na vazbu odevzdána soudu'],
        ['<b>Lhůta soudce</b>', '24 hodin od dodání na místo výslechu', '24 hodin od doručení návrhu státního zástupce'],
        ['<b>Co když se lhůta nestihne</b>', 'propuštění na svobodu', 'propuštění na svobodu']
      ] },
      { t: 'ex', x: 'Policisté přistihnou Petra v pondělí v 10:00 při vloupání. Nemá doklady ani bydliště, a hrozí proto útěk. Nejpozději ve středu v 10:00 musí být odevzdán soudu s návrhem na vazbu, jinak ho policie propustí. Dorazí-li návrh k soudu ve středu v 9:00, soudce ho musí vyslechnout a rozhodnout do čtvrtka 9:00.' },
      { t: 'warn', x: 'Podle přednášky policie dodá zatčeného „nejbližšímu soudu“. Zákon dnes vyžaduje <b>soud, jehož soudce příkaz vydal</b>; k jinému příslušnému soudu lze obviněného dodat jen výjimečně (§ 69 odst. 5 trestního řádu).' }
    ] },
    { title: 'Úřední osoba a zneužití pravomoci', blocks: [
      { t: 'p', x: 'Úředník, policista nebo starosta nerozhoduje sám za sebe, ale za stát či obec. Lidé jeho rozhodnutí musí respektovat, a proto musí mít jistotu, že moc nepoužívá pro sebe nebo své známé. Trestní zákoník proto trestá úřední osoby za činy, kterých se běžný člověk dopustit nemůže, a u dalších činů jim hrozí vyšší trest. Zároveň je víc chrání, například před násilím při výkonu služby.' },
      { t: 'def', term: 'Úřední osoba (§ 127 TZ)', x: 'Osoba z výčtu v zákoně, pokud plní úkoly státu nebo společnosti a používá při tom svěřenou pravomoc.', items: [
        'soudce, státní zástupce, prezident, poslanec, senátor, člen vlády',
        'člen zastupitelstva a <b>odpovědný úředník</b> státní správy nebo samosprávy',
        'policista, voják, strážník obecní policie',
        'soudní exekutor při exekuci a notář, když v dědickém řízení jedná jako soudní komisař',
        'čin musí souviset s její pravomocí a odpovědností'
      ] },
      { t: 'p', x: 'Nestačí tedy pracovat na úřadě. Vrátný ani uklízečka o právech lidí nerozhodují. A policista, který ve volnu ukradne v obchodě boty, spáchal krádež, ne zneužití pravomoci, protože svou pravomoc k ničemu nepoužil.' },
      { t: 'warn', x: 'Přednáška řadí mezi úřední osoby každého zaměstnance úřadu a také znalce. Zákon vyžaduje <b>odpovědného úředníka</b> se svěřenou pravomocí a <b>znalce</b> ve výčtu nemá.' },
      { t: 'def', term: 'Zneužití pravomoci úřední osoby (§ 329 TZ)', x: 'Úřední osoba v úmyslu způsobit jinému škodu či jinou závažnou újmu, nebo opatřit sobě či jinému neoprávněný prospěch:', items: [
        'vykonává svou pravomoc v rozporu s jiným právním předpisem,',
        'svou pravomoc překročí, nebo',
        'nesplní povinnost, která z pravomoci vyplývá'
      ] },
      { t: 'p', x: 'Klíčový je <b>úmysl</b>. Úředník, který se v zákoně spletl, trestný čin zneužití pravomoci nespáchal. Naopak se nečeká na to, zda škoda nebo prospěch opravdu vznikne. Skutečný výsledek rozhoduje až o přísnější sazbě: základ je <b>1–5 let</b> nebo zákaz činnosti, při značné škodě či prospěchu (od 1 milionu Kč) <b>3–10 let</b> a při velkém rozsahu (od 10 milionů Kč) <b>5–12 let</b> nebo propadnutí majetku.' },
      { t: 'ex', x: 'Starosta podepíše prodej obecního pozemku známému hluboko pod obvyklou cenou a zastupitelstvo o něm vůbec nerozhodlo. O prodeji nemovitosti přitom smí rozhodnout jen zastupitelstvo (§ 85 zákona o obcích), takže smlouva je neplatná. Trestným činem podle § 329 je to tehdy, když starosta pravidla porušil <b>v úmyslu</b> zvýhodnit známého nebo poškodit obec. Samotný chybějící souhlas úmysl nedokazuje.' },
      { t: 'p', x: '<b>Maření úkolu úřední osoby z nedbalosti</b> (§ 330 TZ, doplněno) je mírnější sourozenec předchozího činu. Úřední osoba tu nechce škodit, ale z nedbalosti zmaří nebo podstatně ztíží splnění důležitého úkolu. Hrozí jí až rok vězení nebo zákaz činnosti, při vážných následcích víc.' }
    ] },
    { title: 'Úplatkářství', blocks: [
      { t: 'p', x: 'Úplatek kupuje rozhodnutí, které má být nestranné. Poškozuje tím všechny, kdo čekají ve frontě poctivě nebo nabídli lepší cenu. Proto se trestají <b>obě strany</b>, ten, kdo bere, i ten, kdo dává. A protože dohoda škodí už sama o sobě, nemusí peníze vůbec změnit majitele: stačí nabídka, slib nebo žádost.' },
      { t: 'def', term: 'Úplatek (§ 334 TZ)', x: 'Neoprávněná výhoda, na kterou není nárok, ať jde o majetkové obohacení, nebo jiné zvýhodnění.', items: [
        'peníze, dárek, dovolená zdarma, práce pro příbuzného, protislužba',
        'může ji dostat uplácený, nebo s jeho souhlasem někdo jiný',
        'týká se <b>obstarávání věcí obecného zájmu</b> (úřad, soud, veřejné zakázky), ale také <b>podnikání</b>, například když nákupčí bere peníze za výběr dodavatele'
      ] },
      { t: 'table', head: ['Trestný čin', 'Kdo a co', 'Základní sazba', 'Účast úřední osoby'], rows: [
        ['<b>Přijetí úplatku</b> (§ 331)', 'úplatek přijme, nebo si ho dá slíbit', 'až 4 roky nebo zákaz činnosti; kdo o úplatek <b>žádá</b>, 6 měsíců až 5 let', 'přijímá úřední osoba: 3–10 let; chce-li získat značný prospěch: 5–12 let'],
        ['<b>Podplacení</b> (§ 332)', 'úplatek poskytne, nabídne nebo slíbí', 'až 2 roky', 'vůči úřední osobě: 1–6 let'],
        ['<b>Nepřímé úplatkářství</b> (§ 333)', 'bere či dává úplatek za to, že někdo svým vlivem zapůsobí na úřední osobu', 'příjemce až 3 roky, poskytovatel až 2 roky', '–']
      ] },
      { t: 'p', x: 'Přímé a nepřímé úplatkářství rozlišíš otázkou, <b>za co</b> se platí. Platí-li se člověku za jeho vlastní rozhodnutí nebo činnost, jde o § 331. Platí-li se mu za to, že se přimluví u někoho, kdo rozhoduje, jde o obchod s vlivem podle § 333. Zaměstnanec kraje, který vezme peníze za vlastní hodnocení nabídek, tedy přijímá úplatek. Jeho kolega, který slíbí „promluvit s komisí“, obchoduje s vlivem.' },
      { t: 'ex', x: 'Referent stavebního úřadu vezme od stavebníka 20 000 Kč za rychlejší povolení. Referent jako úřední osoba spáchal <b>přijetí úplatku</b> (3–10 let), stavebník <b>podplacení</b> úřední osoby (1–6 let). Nic by nezměnilo, kdyby povolení vydal správně, protože trestné je už samo placení. Vydal-li by ho navíc vědomě v rozporu se zákonem, aby stavebníka zvýhodnil, připadá v úvahu i <b>zneužití pravomoci</b>.' },
      { t: 'warn', x: 'Přednáška uvádí u přijetí úplatku i podplacení společně „typicky 1–10 let“. Sazby se ve skutečnosti liší podle tabulky: základní podplacení má nejvýše 2 roky, přijetí úplatku úřední osobou může dosáhnout 12 let.' }
    ] },
    { title: 'Porušení povinnosti při správě cizího majetku', blocks: [
      { t: 'p', x: 'Kdo hospodaří s cizími penězi, má snadnou příležitost je rozházet, a majitel se to často dozví pozdě. Týká se to starosty a obecního rozpočtu, jednatele a majetku firmy nebo opatrovníka a úspor člověka, o kterého pečuje. Trestné není samo špatné hospodaření. Musí být porušena konkrétní povinnost a z ní vzejít dostatečně velká škoda.' },
      { t: 'versus', title: 'Úmyslné × nedbalostní porušení povinnosti', x: 'Obě varianty vyžadují, aby pachatel podle zákona nebo smlouvy měl cizí majetek opatrovat nebo spravovat a aby tuto povinnost porušil. Liší se zaviněním a výší škody. U úmyslu stačí škoda od 50 000 Kč. U nedbalosti je zákon shovívavější: musí jít o <b>hrubou</b> nedbalost, o <b>důležitou</b> povinnost a o škodu alespoň milion korun. Úředník, který vědomě proplatí známému práci, která se neudělala, a připraví obec o 80 000 Kč, spadá do první varianty. Kdyby obec o stejnou částku přišla jen kvůli jeho lajdáctví, trestný čin by to nebyl, ale může po něm žádat náhradu škody.', cols: [
        { h: 'Úmyslně (§ 220 TZ)', items: ['Škoda: nejméně 50 000 Kč', 'Základní sazba: až 2 roky nebo zákaz činnosti', 'Vyšší sazba: škoda od 1 mil. Kč 6 měsíců až 5 let, od 10 mil. Kč 2–8 let'] },
        { h: 'Z hrubé nedbalosti (§ 221 TZ)', items: ['Škoda: nejméně 1 000 000 Kč', 'Základní sazba: až 6 měsíců nebo zákaz činnosti', 'Vyšší sazba: škoda od 10 mil. Kč až 3 roky'] }
      ] },
      { t: 'ex', x: 'Úředník obce schválí výdaj bez krytí v rozpočtu a bez řádného výběrového řízení. Porušení pravidel je jasné, ale k trestnému činu je třeba ještě vyčíslit <b>škodu obce</b>, například že stejnou práci šlo pořídit o 300 000 Kč levněji. Pokud obec zaplatila obvyklou cenu a nic neztratila, tento trestný čin spáchán nebyl.' },
      { t: 'warn', x: 'Podle přednášky hrozí až 8 let už při značné škodě. Zákon tuto sazbu spojuje až se škodou <b>velkého rozsahu</b>, tedy od 10 milionů Kč (§ 220 odst. 3 TZ).' }
    ] },
    { title: 'Trestní odpovědnost právnických osob (TOPO)', blocks: [
      { t: 'p', x: 'Firmu nelze zavřít do vězení, přesto může mít z trestného činu největší užitek. Kdyby byl potrestán jen jednatel, který uplatil úředníka, společnost by si zakázku v klidu nechala. Zákon č. 418/2011 Sb., účinný od roku 2012, proto umožňuje stíhat i samotnou právnickou osobu, tedy společnost, spolek nebo obec. Odpovědnost firmy a konkrétního člověka stojí vedle sebe: potrestání jednoho nezbavuje viny druhého a řízení se může vést proti oběma společně.' },
      { t: 'flow', title: 'Kdy právnická osoba trestně odpovídá', steps: [
        { h: 'Jde o osobu, kterou lze stíhat?', x: 'Česká republika neodpovídá nikdy. Obec a kraj neodpovídají při výkonu veřejné moci; při běžném hospodaření ano.' },
        { h: 'Jde o trestný čin, který může spáchat?', x: 'Téměř všechny, kromě vyjmenovaných výjimek, například rvačky nebo dvojího manželství (§ 7).' },
        { h: 'Stal se v jejím zájmu nebo v rámci její činnosti?', x: 'Firma z činu měla mít prospěch, nebo k němu došlo při její činnosti.' },
        { h: 'Lze jí ho přičítat?', x: 'U jednatele či jiného člena vedení stačí jeho vlastní jednání. U zaměstnance jen tehdy, když jednal na pokyn nebo se souhlasem vedení, nebo když vedení zanedbalo potřebnou kontrolu (§ 8).' },
        { h: 'Udělala vše, aby činu zabránila?', x: 'Pokud vynaložila veškeré úsilí, které po ní lze spravedlivě požadovat, odpovědnosti se zprostí.' }
      ] },
      { t: 'ex', x: 'Jednatel s.r.o. podplatí úředníka, aby firma získala zakázku. Jednatel odpovídá za podplacení. Firma také, protože čin se stal v jejím zájmu a spáchal ho člen jejího vedení. Kdyby úředníka podplatil řadový obchodní zástupce z vlastní hlavy a přes jasná pravidla, školení a skutečně prováděnou kontrolu, firma by se odpovědnosti mohla zprostit.' },
      { t: 'p', x: '<b>Tresty pro právnické osoby</b> míří na majetek, činnost a pověst: zrušení právnické osoby, propadnutí majetku nebo věci, peněžitý trest, zákaz činnosti, zákaz držení a chovu zvířat, zákaz plnění veřejných zakázek nebo účasti ve veřejné soutěži, zákaz přijímání dotací a subvencí a uveřejnění rozsudku (§ 15).' },
      { t: 'p', x: '<b>Prevence (compliance)</b> se vyplatí dvakrát: snižuje riziko, že k činu dojde, a pomáhá organizaci ukázat, že pro jeho zabránění něco udělala. Pouhý etický kodex v šuplíku nestačí, pravidla musí fungovat v praxi. Obec nebo firma může například zavést:' },
      { t: 'ul', items: [
        'směrnici o přijímání darů a povinné oznamování střetu zájmů,',
        'rozdělení pravomocí, aby zakázku nezadával, neschvaloval a neproplácel jeden člověk,',
        'kontrolu veřejných zakázek a interní audit,',
        'pravidelné školení zaměstnanců,',
        'bezpečný způsob, jak protiprávní jednání oznámit (zákon č. 171/2023 Sb., o ochraně oznamovatelů).'
      ] }
    ] }
  ],
  mistakes: [
    'Zaměnit <b>trestní zákoník</b> (co je trestné) a <b>trestní řád</b> (jak se trestný čin vyšetřuje a soudí).',
    'Říkat, že obviněný se stává obžalovaným podáním obžaloby. Rozhoduje až <b>nařízení hlavního líčení</b>.',
    'Považovat vazbu za trest. Má jen zajistit průběh řízení a člověk ve vazbě ještě není odsouzený.',
    'Zapomenout, že <b>všechny nedbalostní</b> trestné činy jsou přečiny, i když mají těžký následek.',
    'U nutné obrany poměřovat škody jako u krajní nouze. Obrana smí být i silnější než útok, jen ne <b>zcela zjevně nepřiměřená</b>.',
    'Tvrdit, že opilý pachatel není trestný, protože „nevěděl, co dělá“. Zpravidla odpovídá za trestný čin opilství.',
    'Myslet si, že úplatek musí být předán. Trestný je už <b>slib, nabídka i žádost</b>.',
    'Tvrdit, že firma odpovídá za vše, co se stane jejím jménem. Čin jí musí být <b>přičitatelný</b> a může se odpovědnosti zprostit. Jednatele její odpovědnost nezbavuje viny.'
  ],
  qa: [
    { q: 'Co je trestný čin a co skutková podstata?', a: 'Trestný čin je protiprávní čin, který trestní zákon označuje za trestný a který vykazuje znaky v něm uvedené (§ 13 TZ). Skutková podstata je zákonný popis konkrétního činu: objekt, objektivní stránka (jednání, následek, příčinná souvislost), subjekt a subjektivní stránka (zavinění).' },
    { q: 'Jaké funkce má trestní právo a které zásady ho ovládají?', a: 'Funkce: ochranná, preventivní, represivní a regulativní. Zásady: žádný trestný čin ani trest bez zákona, zákaz analogie a zpětné účinnosti v neprospěch pachatele, subsidiarita trestní represe, presumpce neviny a zákaz dvojího stíhání za stejný čin.' },
    { q: 'Jaký je rozdíl mezi přečinem, zločinem a zvlášť závažným zločinem?', a: 'Přečin je každý nedbalostní trestný čin a úmyslný čin s horní hranicí sazby do 5 let. Všechny ostatní jsou zločiny. Zvlášť závažný zločin je úmyslný čin s horní hranicí nejméně 10 let (§ 14 TZ).' },
    { q: 'Čím se liší nepřímý úmysl a vědomá nedbalost?', a: 'V obou případech pachatel ví, že může způsobit následek. U nepřímého úmyslu je s tím srozuměn, u vědomé nedbalosti bez přiměřených důvodů spoléhá, že následek nenastane.' },
    { q: 'Pepa ukradne v obchodě zboží za 15 000 Kč. Jak se věc posoudí ve 14 a jak v 16 letech?', a: 'Ve 14 letech není trestně odpovědný; soud pro mládež mu může uložit opatření. V 16 letech jde o provinění podle zákona č. 218/2003 Sb., byl-li dostatečně rozumově a mravně vyspělý a příčetný. Škoda překročila hranici 10 000 Kč; u menší by musel přistoupit jiný znak, například vloupání.' },
    { q: 'Pepa se opije do nepříčetnosti a někoho zbije. Může se vymluvit na to, že o sobě nevěděl?', a: 'Ne. Zpravidla odpovídá za trestný čin opilství (§ 360 TZ). Kdyby se opil právě v úmyslu oběť zbít, odpovídal by přímo za ublížení na zdraví.' },
    { q: 'Pepa napadne Járu nožem, Jára se ubrání a Pepu zraní. Je Jára trestně odpovědný?', a: 'Není, pokud jednal v nutné obraně (§ 29 TZ): odvracel trvající útok a obrana nebyla zcela zjevně nepřiměřená způsobu útoku. Nemusel utíkat ani vážit, zda Pepovi nezpůsobí větší újmu. Při překročení mezí by se teprve zkoumalo, zda jsou splněny znaky trestného činu včetně zavinění.' },
    { q: 'Kdy zaniká trestnost pokusu?', a: 'Když pachatel dobrovolně upustí od dalšího jednání a zároveň odstraní vzniklé nebezpečí, nebo pokus oznámí policii či státnímu zástupci v době, kdy ho ještě lze odstranit (§ 21 TZ). Za jiný už dokonaný čin odpovídá dál.' },
    { q: 'Které tresty zná trestní zákoník?', a: 'Odnětí svobody (nepodmíněné, podmíněné, s dohledem a výjimečný trest nad 20 až 30 let či doživotí), domácí vězení, obecně prospěšné práce, peněžitý trest, propadnutí majetku nebo věci, zákaz činnosti, chovu zvířat, veřejných zakázek, dotací, pobytu a vstupu na akce, vyhoštění, ztrátu čestných titulů a vojenské hodnosti. Ochranné léčení, detence, zabrání věci či části majetku a ochranná výchova tresty nejsou, jde o ochranná opatření.' },
    { q: 'Jak se liší podezřelý, obviněný, obžalovaný a odsouzený?', a: 'Podezřelý: stíhání ještě nezačalo. Obviněný: bylo proti němu usnesením zahájeno trestní stíhání. Obžalovaný: bylo nařízeno hlavní líčení. Odsouzený: odsuzující rozhodnutí nabylo právní moci.' },
    { q: 'Jaké jsou důvody vazby a kdo o ní rozhoduje?', a: 'Útěková (obviněný uteče nebo se bude skrývat), koluzní (bude působit na svědky nebo mařit vyšetřování) a předstižná (bude v trestné činnosti pokračovat). Rozhoduje soud, v přípravném řízení soudce na návrh státního zástupce. Do vazby lze vzít jen obviněného.' },
    { q: 'Jak dlouho může být člověk zadržen?', a: 'Policie ho musí propustit, nebo zařídit, aby byl do 48 hodin od zadržení odevzdán soudu s návrhem na vazbu. Soudce pak do 24 hodin od doručení návrhu rozhodne o vazbě, nebo o propuštění.' },
    { q: 'Kdo je úřední osoba?', a: 'Osoba z výčtu v § 127 TZ, například soudce, státní zástupce, poslanec, člen zastupitelstva, odpovědný úředník nebo policista, pokud plní úkoly státu či společnosti a používá při tom svěřenou pravomoc. Čin musí s touto pravomocí souviset.' },
    { q: 'Jaké znaky má zneužití pravomoci úřední osoby?', a: 'Úřední osoba vykonává pravomoc v rozporu s právním předpisem, překročí ji, nebo nesplní povinnost z ní plynoucí, a to v úmyslu způsobit škodu či jinou závažnou újmu, nebo opatřit sobě či jinému neoprávněný prospěch (§ 329 TZ). Zamýšlený výsledek nemusí nastat. Základní sazba je 1–5 let nebo zákaz činnosti.' },
    { q: 'Jak se liší přijetí úplatku, podplacení a nepřímé úplatkářství a co za ně hrozí?', a: 'Přijetí (§ 331): úplatek přijme, dá si slíbit nebo o něj žádá; základ až 4 roky, při žádosti 6 měsíců až 5 let, u úřední osoby 3–10 let, při úmyslu získat značný prospěch 5–12 let. Podplacení (§ 332): úplatek dá, nabídne nebo slíbí; až 2 roky, vůči úřední osobě 1–6 let. Nepřímé úplatkářství (§ 333): úplatek za působení na úřední osobu; příjemce až 3, poskytovatel až 2 roky.' },
    { q: 'Co chrání a kdo může spáchat porušení povinnosti při správě cizího majetku?', a: 'Chrání majetek svěřený do správy jinému, například majetek obce nebo firmy. Pachatelem může být jen ten, kdo má podle zákona nebo smlouvy povinnost cizí majetek opatrovat či spravovat. Při úmyslu stačí škoda 50 000 Kč (§ 220), při hrubé nedbalosti 1 milion Kč (§ 221).' },
    { q: 'Starosta zadá zakázku bez výběrového řízení firmě svého bratra a bratr mu dá 100 000 Kč. Které trestné činy přicházejí v úvahu?', a: 'Starosta: přijetí úplatku a podle úmyslu i zneužití pravomoci. Bratr: podplacení. Porušení povinnosti při správě cizího majetku jen tehdy, vznikla-li obci dostatečná škoda; samotná výše úplatku ji nedokazuje. Firma odpovídá, pokud byl čin spáchán v jejím zájmu nebo v rámci její činnosti a lze jí ho přičítat, například protože bratr je její jednatel.' },
    { q: 'Za jakých podmínek odpovídá právnická osoba a jak se může odpovědnosti zprostit?', a: 'Čin se stal v jejím zájmu nebo v rámci její činnosti a lze jí ho přičítat: spáchal ho člen vedení, nebo zaměstnanec na pokyn či se souhlasem vedení nebo kvůli zanedbané kontrole. Zprostí se, pokud vynaložila veškeré úsilí, které po ní lze spravedlivě požadovat, aby činu zabránila. Stát neodpovídá vůbec, obce a kraje ne při výkonu veřejné moci.' },
    { q: 'Jaké tresty lze uložit právnické osobě?', a: 'Zrušení, propadnutí majetku, peněžitý trest, propadnutí věci, zákaz činnosti, zákaz držení a chovu zvířat, zákaz plnění veřejných zakázek nebo účasti ve veřejné soutěži, zákaz přijímání dotací a subvencí a uveřejnění rozsudku.' },
    { q: 'Jak může obec nebo firma snížit riziko trestní odpovědnosti?', a: 'Pravidly pro dary a střet zájmů, rozdělením pravomocí, kontrolou zakázek, interním auditem, školením a bezpečným systémem oznamování. Opatření musí fungovat i v praxi, samotný etický kodex nestačí.' }
  ]
});
