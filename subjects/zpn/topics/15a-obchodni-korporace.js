registerTopic({
  id: 'obchodni-korporace', order: 18, sem: [4], icon: '🏢', title: 'Obchodní korporace a formy podnikání', src: 'podklady', where: 'IV. seminář – veřejnoprávní úprava podnikání (JUDr. Cvik) + 4. seminární cvičení (Dodamgoda) + vzor společenské smlouvy s.r.o. + vzor smlouvy o výkonu funkce jednatelky + Cvičení č. 5 – právní úprava podnikání (Mgr. Duxová) + V. seminář – podnikání a živnosti (Mgr. Reichert)',
  summary: 'Právní formy podnikání (OSVČ, v.o.s., k.s., s.r.o., a.s., družstvo) a jejich srovnání; zákon o obchodních korporacích a prameny obchodního práva; osobní × kapitálové společnosti; založení × vznik, zrušení × zánik; základní kapitál, vklady, podíl; společenská smlouva, zakladatelská listina, stanovy; s.r.o. podle vzorové smlouvy; smlouva o výkonu funkce, péče řádného hospodáře, střet zájmů a ručení členů orgánů.',
  vocab: [
    { w: 'ZOK', x: 'Zákon č. 90/2012 Sb., o obchodních společnostech a družstvech (zákon o obchodních korporacích), účinný od 1. 1. 2014.' },
    { w: 'Obchodní korporace', x: 'Společný název pro obchodní společnosti (v.o.s., k.s., s.r.o., a.s.) a družstva.' },
    { w: 'Společník × akcionář × člen', x: 'Společník má podíl ve v.o.s., k.s. či s.r.o.; akcionář vlastní akcie a.s.; člen je účastníkem družstva.' },
    { w: 'Statutární orgán', x: 'Zastupuje korporaci navenek: společníci (v.o.s.), komplementář (k.s.), jednatel (s.r.o.), představenstvo nebo správní rada (a.s.).' },
    { w: 'Nejvyšší orgán', x: 'Rozhoduje o zásadních věcech: valná hromada (s.r.o., a.s.), členská schůze (družstvo), společníci (v.o.s., k.s.).' },
    { w: 'Základní kapitál (ZK)', x: 'Peněžní vyjádření souhrnu vkladů všech společníků; zapisuje se do obchodního rejstříku.' },
    { w: 'Veřejná listina (notářský zápis)', x: 'Listina sepsaná notářem; vyžaduje se u společenské smlouvy kapitálové společnosti.' },
    { w: 'Ručení', x: 'Povinnost zaplatit cizí dluh, když ho dlužník sám nezaplatí. Společník ručí za dluh společnosti, společnost sama za svůj dluh odpovídá celým majetkem.' },
    { w: 'Péče řádného hospodáře', x: 'Standard jednání člena orgánu: s potřebnou loajalitou, znalostmi a pečlivostí, informovaně a v obhajitelném zájmu korporace.' }
  ],
  key: [
    '<b>Obchodní korporace</b> (ZOK 90/2012 Sb.): <b>v.o.s., k.s., s.r.o., a.s.</b> a <b>družstvo</b> (+ evropská společnost, EHZS, evropská družstevní společnost).',
    '<b>Ručení společníků</b>: v.o.s. všichni neomezeně; k.s. komplementář neomezeně, komanditista do nesplaceného vkladu nebo komanditní sumy; s.r.o. společně do výše <b>nesplacených vkladů</b>; akcionář a člen družstva neručí. Společnost sama odpovídá <b>celým majetkem</b>.',
    '<b>Minimální ZK</b>: <b>a.s. 2 000 000 Kč</b> (80 000 EUR) – jediná forma se zákonným minimem; <b>s.r.o.</b> vklad min. <b>1 Kč</b>; v.o.s. ZK nevytváří; k.s. ZK z vkladů komanditistů.',
    '<b>Založení ≠ vznik</b>: založení = společenská smlouva (u kapitálových veřejná listina); <b>vznik = zápis do obchodního rejstříku</b>. Návrh na zápis do <b>6 měsíců</b>, neurčí-li smlouva jinak. U s.r.o. musí být předtím splaceno aspoň <b>30 %</b> každého peněžitého vkladu.',
    '<b>Zrušení ≠ zánik</b>: zrušení (dohoda, uplynutí doby, splnění účelu…) s likvidací nebo bez ní; <b>zánik = výmaz z OR</b>.',
    '<b>Vklad</b> (§ 15 ZOK): peněžitý nebo nepeněžitý; vkladem <b>nesmí být práce nebo služba</b> (kromě v.o.s.); vklad nelze za trvání společnosti žádat zpět (§ 16).',
    '<b>Smlouva o výkonu funkce</b>: v kapitálové společnosti písemně, schvaluje <b>nejvyšší orgán</b>; bez odměny sjednané podle ZOK je výkon funkce <b>bezplatný</b>. Odstoupení účinkuje, jakmile ho příslušný orgán <b>projedná nebo měl projednat</b>.',
    '<b>Člen orgánu</b> jedná s <b>péčí řádného hospodáře</b> (pravidlo podnikatelského úsudku); důkazní břemeno nese on. Přispěje-li porušením povinností k úpadku, může mu soud uložit, aby doplatil, co věřitelům chybí.'
  ],
  sections: [
    { title: 'Právní formy podnikání', blocks: [
      { t: 'p', x: 'Volba formy je hlavně rozhodnutí o riziku. Živnostník začne rychle a levně, ale za dluhy odpovídá vším, co má. Společnost s ručením omezeným osobní majetek chrání lépe, zato přináší více formalit. Osobní společnosti stojí na důvěře mezi společníky, kteří za dluhy ručí sami, kapitálové na vloženém majetku. Při srovnávání si proto všímej tří věcí: kdo ručí, kolik je třeba vložit a kdo rozhoduje.' },
      { t: 'svg', title: 'Formy podnikání v ČR', x: ZPN.formyPodnikani(), cap: 'Čti po řádcích. Každá společnost odpovídá za své dluhy celým majetkem, formy se liší tím, zda vedle ní ručí i společníci. Ručení společníka s.r.o. skončí, jakmile jsou všechny vklady splacené a zapsané v rejstříku.' },
      { t: 'table', head: ['Forma', 'Statutární orgán', 'Nejvyšší orgán', 'Kontrolní orgán', 'Fakultativní orgány'], rows: [
        ['<b>OSVČ</b> (živnostník)', 'podnikatel', 'podnikatel', 'není', 'nejsou'],
        ['<b>v.o.s.</b>', 'každý společník', 'společníci', 'není', 'lze sjednat ve společenské smlouvě'],
        ['<b>k.s.</b>', 'komplementář(i)', 'společníci', 'není', 'lze sjednat ve společenské smlouvě'],
        ['<b>s.r.o.</b>', 'jednatel(é)', 'valná hromada', 'dozorčí rada (není povinná)', 'dozorčí rada, poradní orgány'],
        ['<b>a.s.</b>', 'představenstvo, nebo správní rada', 'valná hromada', 'dozorčí rada; v monistickém systému dohlíží správní rada', 'auditní výbor a další výbory'],
        ['<b>družstvo</b>', 'představenstvo (příp. předseda)', 'členská schůze', 'kontrolní komise (pod 50 členů nemusí být)', 'další orgány dle stanov']
      ] },
      { t: 'warn', x: 'Tabulka ze 4. semináře uvádí u k.s. „minimální základní kapitál 5 000 Kč“. To odpovídá dřívějšímu obchodnímu zákoníku (minimální vklad komanditisty); <b>ZOK minimum pro k.s. nestanoví</b> – IV. seminář uvádí, že ZK v k.s. tvoří vklady komanditistů a zákonné minimum ZK má <b>jen a.s.</b>' },
      { t: 'ul', items: [
        '<b>OSVČ</b>: fyzická osoba, která podniká na vlastní účet a odpovědnost (živnostník, umělec, advokát).',
        '<b>Sdružení podnikatelů</b>: několik OSVČ fakturujících pod jedním jménem, jinak převážně samostatných; zájmové sdružení právnických osob (na úrovni EU <b>evropské hospodářské zájmové sdružení</b>).',
        '<b>v.o.s.</b>: nejméně dva společníci podnikají pod společnou firmou a za její dluhy ručí celým majetkem; <b>k.s.</b>: dva druhy společníků, <b>komplementáři</b> a <b>komanditisté</b>; <b>s.r.o.</b>: společnost, jejíž společníci za dluhy ručí jen omezeně; <b>a.s.</b>: základní kapitál je rozdělen na akcie.',
        '<b>Družstvo</b>: sdružení fyzických i právnických osob; nejvyšším orgánem členská schůze (na úrovni EU evropská družstevní společnost).',
        '<b>Nadace, neziskové organizace</b>: zvláštní typy subjektů podle zvláštních zákonů, často se sociální a humanitární funkcí. Ne každá PO musí podnikat – může být např. akcionářem nebo členem družstva.'
      ] },
      { t: 'def', term: 'Ručení společníka', x: 'Povinnost společníka zaplatit dluh společnosti, když ho nezaplatí ona sama. Rozsah závisí na formě:', items: [
        '<b>v.o.s.</b>: každý společník společně s ostatními a celým svým majetkem',
        '<b>k.s.</b>: komplementář celým majetkem, komanditista jen omezeně',
        '<b>s.r.o.</b>: všichni společníci společně, ale jen do součtu vkladů, které podle obchodního rejstříku ještě nejsou splacené, když je věřitel vyzve k placení (§ 132 ZOK)',
        '<b>a.s. a družstvo</b>: akcionář ani člen za dluhy neručí'
      ] },
      { t: 'p', x: 'Slovo „omezené“ v názvu s.r.o. tedy mluví o společnících, ne o společnosti. Ta za své dluhy odpovídá <b>vším, co má</b>. Omezené je jen to, co může věřitel chtít od lidí za ní. Jakmile jsou všechny vklady splacené a splacení je zapsané v rejstříku, společníci neručí vůbec.' },
      { t: 'ex', x: 'Tři společníci s.r.o. se zavázali vložit po 34 000 Kč. Dva zaplatili celý vklad, třetímu chybí doplatit 10 000 Kč a rejstřík to tak ukazuje. Společnost nezaplatí dodavateli.', items: ['Dodavatel může chtít až <b>10 000 Kč</b> od <b>kteréhokoli</b> společníka, tedy i od toho, kdo svůj vklad splatil. Ten se pak vyrovná s ostatními.', 'Kdyby bylo splaceno všech 102 000 Kč, od společníků nedostane nic a zůstane mu jen majetek společnosti.'] },
      { t: 'warn', x: 'V. seminář popisuje s.r.o. jako právnickou osobu „ručící určitou upsanou částkou“ a družstvo jako osoby „ručící členskými podíly“. Přesně vzato tak odpovídají jen vklady společníků; sama korporace odpovídá za dluhy celým majetkem.' },
      { t: 'versus', title: 'Osobní × kapitálové společnosti', x: 'Osobní společnost stojí na lidech. Společníci ji obvykle sami vedou a věřitel spoléhá na to, že se může obrátit přímo na ně. Kapitálová společnost stojí na vložených penězích a společník riskuje zásadně jen to, co vložil. Když v.o.s. dvou truhlářů neuhradí dodavateli fakturu, může dodavatel chtít celou částku po kterémkoli z nich. Komanditní společnost je na pomezí: komplementář se chová jako společník v.o.s., komanditista spíš jako investor v s.r.o.', cols: [
        { h: 'Osobní (v.o.s., k.s.)', items: ['Základ: osobní účast na podnikání', 'Vklad: ve v.o.s. a u komplementáře jen podle smlouvy, u komanditisty <b>povinný</b>', 'Ručení: neomezené, jen u komanditisty omezené', 'Forma smlouvy: písemná s úředně ověřenými podpisy'] },
        { h: 'Kapitálové (s.r.o., a.s.)', items: ['Základ: vložený kapitál', 'Vklad: <b>povinný</b> pro každého', 'Ručení: u s.r.o. do nesplacených vkladů, u a.s. žádné', 'Forma smlouvy: veřejná listina (notářský zápis)'] }
      ] }
    ] },
    { title: 'Obchodní právo a zákon o obchodních korporacích', blocks: [
      { t: 'p', x: '<b>Rekodifikace</b>: obchodní zákoník z roku 1991 (inspirovaný zákoníkem mezinárodního obchodu, prvorepublikovou a německou úpravou) byl nesourodý a často novelizovaný. Rekodifikací soukromého práva vznikl <b>občanský zákoník č. 89/2012 Sb.</b> jako středobod soukromého práva (část obchodního zákoníku – obchodní tajemství, firma, některé smluvní typy, zajištění závazků – přešla do něj) a pro obchodní společnosti a družstva zvláštní <b>zákon č. 90/2012 Sb., o obchodních korporacích</b>, účinný od 1. 1. 2014. ZOK není pokračovatelem obchodního zákoníku – upravuje jen korporace.' },
      { t: 'warn', x: 'Slajd uvádí, že občanský zákoník „se stane s účinností od 1. 1. 2013 středobodem soukromého práva“. Správně je občanský zákoník (stejně jako ZOK) účinný od <b>1. 1. 2014</b>.' },
      { t: 'ol', items: [
        '<b>Psané právo</b>: ZOK (90/2012 Sb.), občanský zákoník (89/2012 Sb.)',
        '<b>Speciální předpisy</b>: živnostenský zákon (455/1991 Sb.), zákon o ochraně hospodářské soutěže (143/2001 Sb., nahradil 63/1991 Sb.), zákon o účetnictví (563/1991 Sb.)',
        '<b>Obchodní zvyklosti a dobré mravy hospodářské soutěže</b> – normy vzniklé živelně, nezávisle na státu',
        '<b>Obecné právní zásady</b>',
        '<b>Právo EU</b> – přímo aplikovatelné'
      ] },
      { t: 'tree', title: 'Struktura ZOK', root: { h: 'Zákon o obchodních korporacích', x: '3 části, 8 hlav', kids: [
        { h: '1. Obchodní korporace', x: 'hlava I obecná ustanovení (založení, vklady, ZK, podíly, orgány, koncerny, zrušení a zánik); II v.o.s.; III k.s.; IV s.r.o.; V a.s.; VI družstvo (i bytové a sociální)' },
        { h: '2. Závěrečná a přechodná ustanovení', x: 'hlava I odkaz na předpisy EU; hlava II přechodná ustanovení' },
        { h: '3. Účinnost', x: '' }
      ] } },
      { t: 'p', x: '<b>Úrovně úpravy</b> podle obecnosti: obecná ustanovení OZ o právnických osobách (§ 118–209) a korporacích (§ 210–213) → obecná úprava obchodních korporací v ZOK (§ 1–94) → konkrétní formy (např. s.r.o. § 132–242). ZOK se oproti dřívější úpravě podrobněji věnuje výkonu funkce, odměňování, kontrole rozhodování manažerů a jejich odpovědnosti.' }
    ] },
    { title: 'Založení a vznik, zrušení a zánik', blocks: [
      { t: 'p', x: 'Společnost se nerodí v jediném okamžiku. Založením se zakladatelé dohodnou, že ji chtějí a jaká bude, vznikem, tedy zápisem do rejstříku, se z ní stane samostatná osoba. Mezitím ještě neexistuje, takže kdo jejím jménem jedná, zavazuje se zatím sám. Stejná dvojice je i na konci: zrušením se rozhodne, že má skončit, a zaniká teprve výmazem, až jsou vypořádány její dluhy a majetek.' },
      { t: 'svg', title: 'Založení × vznik obchodní společnosti', x: ZPN.zalozeniVznik(), cap: 'Časová osa zleva doprava: založení (modře) je podpis společenské smlouvy, vznik (červeně) zápis do obchodního rejstříku. Oranžově je lhůta 6 měsíců na podání návrhu. Pod osou je, co v daném okamžiku platí.' },
      { t: 'ul', items: [
        '<b>Založení</b> = uzavření <b>společenské smlouvy</b> (nebo zakladatelské listiny) podle obecných pravidel o smlouvách – konsensus všech společníků; podpisy <b>úředně ověřené</b>. U s.r.o. a a.s. forma <b>notářského zápisu</b>.',
        'Před zápisem je založená společnost jen <b>smluvním závazkovým vztahem</b>, který působí mezi stranami a nemá účinky vůči třetím osobám.',
        '<b>Vznik</b>: dnem zápisu do obchodního rejstříku. Není-li návrh podán do <b>6 měsíců</b> od založení, nastávají <b>tytéž účinky jako při odstoupení od smlouvy</b>; společenská smlouva může tuto lhůtu změnit (§ 9).',
        'Úkony týkající se založení, vzniku, změny, zrušení nebo zániku vyžadují písemnou formu s úředně ověřenými podpisy; vyžaduje-li zákon pro založení notářský zápis, vyžaduje ho i pro změny.',
        '<b>Obecně u PO</b> (OZ): lze ji ustavit zakladatelským právním jednáním, zákonem, rozhodnutím orgánu veřejné moci aj.; zakladatelské jednání (písemně) určí alespoň <b>název, sídlo, předmět činnosti, statutární orgán</b> a jeho první členy. Více zakladatelů zakládá PO přijetím stanov nebo uzavřením jiné smlouvy; PO vzniká dnem zápisu do veřejného rejstříku.'
      ] },
      { t: 'versus', title: 'Zrušení × zánik společnosti', x: 'Zrušení a zánik nejsou totéž: zrušení je důvod a začátek konce, zánik je okamžik, kdy společnost přestane existovat. Společnost se zrušuje na základě určité skutečnosti – dohodou společníků, uplynutím doby, na kterou byla založena, splněním účelu – a pak buď proběhne likvidace (majetek se zpeněží a vyrovnají dluhy), nebo, přechází-li jmění na právního nástupce, se likvidace nekoná. Zaniká teprve výmazem z obchodního rejstříku. Když valná hromada rozhodne o zrušení s likvidací, společnost dál existuje, dokud likvidátor nedokončí práci a firmu nevymažou z rejstříku.', cols: [
        { h: 'Zrušení', items: ['dohoda společníků, uplynutí doby, splnění účelu apod.', 's likvidací, nebo bez ní (jmění na právního nástupce)'] },
        { h: 'Zánik', items: ['dnem <b>výmazu z obchodního rejstříku</b>', 'zánik právní osobnosti'] }
      ] }
    ] },
    { title: 'Základní kapitál, vklady, podíl', blocks: [
      { t: 'p', x: 'Aby obchodní korporace mohla začít podnikat a nést finanční závazky, vkládají do ní společníci majetkové hodnoty. Z těchto vkladů vzniká základní kapitál a podle jejich poměru se zpravidla odvíjí podíl společníka na řízení i zisku.' },
      { t: 'def', term: 'Základní kapitál (ZK)', x: 'Peněžní vyjádření souhrnu peněžitých i nepeněžitých vkladů všech společníků; vyjadřuje se v české měně.', items: ['povinně se vytváří v <b>k.s., s.r.o. a a.s.</b>; výše se zapisuje do OR, stanoví-li to zákon', 'je součástí <b>vlastního kapitálu</b> (vlastní zdroje na straně pasiv: ZK, fondy, zisk a ztráta)'] },
      { t: 'table', head: ['ZK podle ZOK', 'Pravidlo'], rows: [
        ['<b>v.o.s.</b>', 'ze zákona ZK nevytváří'],
        ['<b>k.s.</b>', 'ZK tvoří vklady komanditistů'],
        ['<b>s.r.o.</b>', 'minimální vklad společníka <b>1 Kč</b>, neurčí-li smlouva víc (§ 142); vklady mohou být různé. Do konce roku 2013 musel být ZK aspoň 200 000 Kč a jednotlivý vklad aspoň 20 000 Kč'],
        ['<b>a.s.</b>', 'jediná forma, která musí ZK vytvořit ze zákona v minimální výši (<b>2 000 000 Kč / 80 000 EUR</b>)']
      ] },
      { t: 'ul', items: [
        '<b>Funkce ZK</b>: primárně <b>ochrana věřitelů</b> (garance majetku) – fakticky jen účetní položka, protože se aktuální majetek do ZK nepromítá; ukazatel kapitálové účasti společníků; měřítko zisku a ztráty; „startovné“.',
        '<b>Zásada zachování ZK</b>: povinnost tvořit ZK (nově jen a.s.); vkladová povinnost a pravidla splácení, zákaz žádat vrácení vkladu; zákaz vyplácet podíly na zisku na úkor ZK; zákonné postupy zvyšování a snižování ZK.',
        '<b>Zvýšení ZK</b> novými vklady: u <b>s.r.o.</b> je účinné, jakmile jsou vklady převzaty a vneseny nebo splacena jejich určená část, nejpozději zápisem do OR (§ 216 ZOK); u <b>a.s.</b> zpravidla až zápisem do OR (§ 464 ZOK). <b>Snížení</b> je účinné až <b>zápisem do OR</b>.'
      ] },
      { t: 'versus', title: 'Peněžitý × nepeněžitý vklad', x: 'Vklad (§ 15 ZOK) je peněžní vyjádření předmětu vkladu do základního kapitálu. Peněžitý vklad je částka v korunách nebo v cizí měně s korunovým ekvivalentem; ocenit ho je snadné. Nepeněžitý vklad je cokoli jiného ocenitelného – věc, právo užívat věc, nehmotný statek, know-how; u s.r.o. ho ocení znalec ze seznamu znalců. Vkladem ale nesmí být práce nebo služba, protože by šlo snadno o fiktivní vklad (výjimkou je v.o.s., pokud to připouští společenská smlouva a souhlasí všichni). Pozor: vložená směnka, dluhopis nebo pohledávka v nominální hodnotě nejsou peněžitým vkladem, i když se na peníze vztahují.', cols: [
        { h: 'Peněžitý', items: ['peněžitá částka v Kč nebo v cizí měně (s korunovým ekvivalentem)', 'oceněn nominální výší', 'u kapitálových společností se splácí na zvláštní účet, ze kterého nejde do vzniku společnosti vybírat; s.r.o. ho nepotřebuje, jsou-li peněžité vklady dohromady nejvýš 20 000 Kč (§ 23)'] },
        { h: 'Nepeněžitý', items: ['převod vlastnictví k věci, právo užívat věc, nehmotné statky, know-how', '<b>nesmí</b> být práce ani služba (§ 17 odst. 3) – kromě v.o.s.', 'musí být vyjádřitelný v Kč; u s.r.o. ocení <b>znalec</b> (náklady hradí společnost)'] }
      ] },
      { t: 'ul', items: [
        'Společník (i akcionář a člen družstva) <b>nemůže po dobu existence korporace žádat vklad zpět</b> ani z něj úroky (§ 16 ZOK). Vkladová povinnost vzniká při <b>vzniku</b> společnosti a při <b>zvyšování ZK</b>.',
        '<b>Splácení</b>: nepeněžité vklady se musí splatit před zápisem do OR jen u kapitálových společností; vlastnické právo přejde na společnost až jejím <b>vznikem</b> (§ 25 odst. 1); u nemovitosti až zápisem do katastru na základě prohlášení (§ 25 odst. 2).',
        'Nepřejde-li vlastnické právo k vkladu, uhradí vkladatel jeho cenu v penězích podle ocenění ve společenské smlouvě a korporace vrátí předmět vkladu (§ 26 odst. 1).',
        'Nemovitost se splácí předáním <b>správci vkladu</b> spolu s písemným prohlášením s úředně ověřeným podpisem; movité věci předáním, nehmotné v dokumentaci či na nosiči.',
        '<b>Správce vkladu</b> (§ 18–24): před vznikem přijímá a spravuje vklady; určuje ho společenská smlouva; může jím být zakladatel, banka i jiná odborně způsobilá osoba (advokát, notář…); jedná podle písemné smlouvy (příkaz), s péčí řádného hospodáře a mlčenlivostí – odpovědnost <b>nelze omezit</b>.'
      ] },
      { t: 'def', term: 'Podíl v obchodní společnosti', x: 'Míra účasti společníka ve společnosti a z ní plynoucí práva a povinnosti.', items: ['<b>kvalitativní stránka</b>: souhrn práv a povinností (i míra, v níž lze s podílem disponovat)', '<b>kvantitativní stránka</b>: <b>výše</b> podílu (rozsah práv a povinností, např. hlasovací právo) a <b>hodnota</b> podílu (mění se s hospodařením a čistým obchodním majetkem)', 'je-li podíl ve spoluvlastnictví, jsou spoluvlastníci <b>společným společníkem</b> a vůči společnosti ho spravuje jen správce společné věci (§ 32 ZOK)'] },
      { t: 'p', x: '<b>Rezervní fond</b> je část zisku odložená na horší časy. Obecná povinnost ho tvořit už neplatí, společnost si ho ale může zavést sama. Zákon ho vyžaduje jen zvlášť, například když a.s. vlastní své vlastní akcie (§ 316 ZOK).' },
      { t: 'warn', x: 'Semináře uvádějí, že kapitálové společnosti tvoří rezervní fond povinně. To platilo podle obchodního zákoníku do konce roku 2013.' }
    ] },
    { title: 'Společenská smlouva, zakladatelská listina, stanovy', blocks: [
      { t: 'p', x: 'Zakladatelský dokument je „ústavou“ společnosti: určuje, jak se jmenuje, co dělá, kdo do ní co vložil a jak se rozhoduje. Název se liší podle počtu zakladatelů a druhu korporace, účel zůstává stejný. Protože dokument zavazuje i budoucí společníky a spoléhají na něj obchodní partneři, vyžaduje se u něj přísnější forma a ukládá se ve veřejně přístupné sbírce listin.' },
      { t: 'table', head: ['Dokument', 'Kdy a v jaké formě'], rows: [
        ['<b>Společenská smlouva</b>', 'jí zakládají korporaci <b>alespoň dva</b> společníci; písemně s úředně ověřenými podpisy všech zakladatelů; u <b>kapitálové společnosti veřejná listina</b>; místo ní mají a.s. a družstvo <b>stanovy</b>'],
        ['<b>Zakladatelská listina</b>', 'jediný zakladatel; forma notářského zápisu; stejné podstatné části jako společenská smlouva; v praxi hlavně u s.r.o.; v.o.s. ani družstvo jeden člověk založit nemůže'],
        ['<b>Stanovy</b>', 'u <b>a.s. a družstva</b> je to sám zakladatelský dokument ve formě veřejné listiny. U <b>s.r.o.</b> jde jen o nepovinný vnitřní předpis, který rozvádí společenskou smlouvu; při rozporu má přednost smlouva'],
      ] }
    ] },
    { title: 'S.r.o. podle vzorové společenské smlouvy', blocks: [
      { t: 'p', x: 'S.r.o. je nejběžnější společnost v Česku, protože spojuje omezené riziko s jednoduchým řízením. Stačí jeden společník a vklad od 1 Kč. Společníci rozhodují o zásadních věcech na <b>valné hromadě</b>, běžný chod vede <b>jednatel</b>, který za společnost podepisuje smlouvy. V malé firmě to bývají titíž lidé, jejich role se ale nesmí plést: peníze společnosti nepatří společníkovi ani jednateli.' },
      { t: 'p', x: 'Vzorová smlouva (přijatá podle § 8 odst. 2 a § 146 an. ZOK) ukazuje, co v praxi obsahuje společenská smlouva s.r.o.: <b>založení a vznik</b> (zápis do OR u Městského soudu v Praze, doba neurčitá), <b>obchodní firmu</b>, <b>sídlo</b>, <b>předmět podnikání</b> (zde „Výroba, obchod a služby neuvedené v přílohách 1 až 3 živnostenského zákona“ – tedy volná živnost), <b>společníky</b>, <b>ZK, vklady a podíly</b>, práva a povinnosti společníků, <b>orgány</b> (valná hromada a jednatel), podíl na zisku, zánik účasti, zrušení a zánik společnosti.' },
      { t: 'grid', head: ['Společník', 'Vklad', 'Splaceno', 'Podíl', 'Hlasy (1 hlas / 1 000 Kč)'], rows: [
        ['Společník 1', '34 000 Kč', '34 000 Kč', '⅓ (33,33 %)', '34'],
        ['Společník 2', '34 000 Kč', '34 000 Kč', '⅓ (33,33 %)', '34'],
        ['Společník 3', '34 000 Kč', '34 000 Kč', '⅓ (33,33 %)', '34'],
        ['<b>Celkem</b>', '<b>102 000 Kč</b> = ZK', '100 %', '100 %', '<b>102</b>']
      ] },
      { t: 'table', head: ['Valná hromada (vzor)', 'Pravidlo'], rows: [
        ['O čem rozhoduje', 'změna společenské smlouvy a základního kapitálu; volba a odvolání jednatele; schválení účetní závěrky a rozdělení zisku; zrušení společnosti; prodej závodu'],
        ['Kdy smí jednat', 'je usnášeníschopná, jsou-li přítomni společníci s <b>alespoň polovinou všech hlasů</b>'],
        ['Běžné rozhodnutí', '<b>prostá většina hlasů přítomných</b>'],
        ['Kvalifikovaná většina', '<b>⅔ hlasů všech společníků</b>: změna společenské smlouvy, připuštění nepeněžitého vkladu či započtení, zrušení s likvidací; osvědčuje se veřejnou listinou'],
        ['Svolání', 'jednatel aspoň 1× za účetní období (a hned při hrozícím úpadku); pozvánka písemně <b>nejméně 15 dnů</b> předem s návrhem usnesení; kvalifikovaný společník (≥ 10 % ZK) může žádat svolání a po 1 měsíci svolat sám'],
        ['Mimo zasedání', 'rozhodování per rollam (§ 175 an. ZOK) písemně']
      ] },
      { t: 'ex', src: 'Cvičení 4', x: 'Na valnou hromadu podle vzoru přijdou jen společníci 1 a 2 (68 ze 102 hlasů). Usnášeníschopná je (potřeba ≥ 51 hlasů). O běžné věci rozhodne prostá většina přítomných, tedy 35 hlasů. Změna společenské smlouvy ale potřebuje ⅔ hlasů <b>všech</b> společníků: ⅔ × 102 = <b>68</b>. Každý z přítomných má jen 34 hlasů, takže v obou případech musí být pro oba.', items: ['Zasáhne-li změna smlouvy do práv jen některých společníků, musí souhlasit i oni. Zasáhne-li do práv všech, je potřeba souhlas všech, tedy i nepřítomného společníka 3 (§ 171 odst. 2).'] },
      { t: 'ul', items: [
        '<b>Převod podílu</b>: podle vzoru bez souhlasu valné hromady na společníka i třetí osobu; vůči společnosti účinný doručením účinné smlouvy s úředně ověřenými podpisy; převodce ručí za dluhy spojené s podílem. <b>Podíl se dědí</b>; u PO přechází na právního nástupce.',
        '<b>SJM</b>: stane-li se manžel společníkem <b>za trvání manželství</b>, patří podíl do <b>společného jmění</b>, tedy i druhému z manželů jako hodnota. Druhý manžel se tím ale nestává společníkem a nehlasuje. Podíl získaný před svatbou, darem nebo děděním do společného jmění nepatří (§ 709 OZ).',
        '<b>Prodlení se splacením vkladu</b>: úrok z prodlení (ve vzoru dvojnásobek zákonné sazby); valná hromada může společníka vyloučit.',
        '<b>Zánik účasti</b>: smrt, zánik společnosti, převod podílu, vystoupení (§ 202), dohoda (§ 203), vyloučení (§ 204), zrušení účasti soudem (§ 205), insolvence či exekuce na podíl.',
        '<b>Jednatel</b>: jmenuje a odvolává valná hromada; jedná samostatně (k firmě připojí podpis); péče řádného hospodáře; obchodní vedení, účetnictví, seznam společníků, svolávání VH, úplné znění smlouvy do sbírky listin; <b>zákaz konkurence</b> (viz níže); může požádat VH o pokyn k obchodnímu vedení.',
        '<b>Likvidační zůstatek</b> a podíl na zisku se vyplácejí v penězích v poměru vkladů.'
      ] }
    ] },
    { title: 'Komanditní společnost', blocks: [
      { t: 'p', x: 'Komanditní společnost se hodí, když jeden člověk chce podnikat a druhý chce jen vložit peníze a nést omezené riziko. Kuchař otevírá restauraci a vede ji jako <b>komplementář</b>: jedná za společnost a za dluhy ručí celým majetkem. Jeho strýc vloží 100 000 Kč jako <b>komanditista</b>: firmu nevede a víc než sjednanou částku neriskuje. Jeho vklad je povinný, zatímco komplementář vkládat nemusí, pokud to neurčí smlouva.' },
      { t: 'def', term: 'Ručení komanditisty', x: 'Komanditista ručí společně s ostatními společníky, ale jen do určité výše:', items: [
        'bez zvláštního ujednání do výše svého <b>nesplaceného vkladu</b> podle zápisu v obchodním rejstříku (§ 122 ZOK)',
        'určí-li to společenská smlouva, do výše <b>komanditní sumy</b>, tedy částky zapsané v rejstříku; nesmí být nižší než vklad (§ 129)',
        'je-li jeho jméno ve firmě společnosti, ručí <b>neomezeně</b> jako komplementář (§ 118)'
      ] },
      { t: 'ex', x: 'Strýc má vklad i komanditní sumu 100 000 Kč a zatím splatil 40 000 Kč. Komanditní suma se o splacenou část snižuje, ručí tedy ještě za <b>60 000 Kč</b>. Až doplatí celý vklad, klesne na nulu. Kdyby se ale restaurace jmenovala po něm, mohl by věřitel chtít celý dluh.' }
    ] },
    { title: 'S.r.o.: splácení vkladů a rozhodování', blocks: [
      { t: 'p', x: 'Společník může slíbit vysoký vklad a zaplatit ho postupně. Věřitelé by ale neměli narazit na prázdnou společnost, proto zákon určuje, kolik musí být splaceno hned a kdy nejpozději zbytek. Důležitý je okamžik: peníze musí být na účtu dřív, než se vůbec podá <b>návrh na zápis</b> do obchodního rejstříku.' },
      { t: 'nums', title: 'Vkladová povinnost u s.r.o.', items: [
        { n: '1', u: 'Kč', x: 'minimální vklad společníka' },
        { n: '30 %', u: '', x: 'každého peněžitého vkladu a celé vkladové ážio (příplatek nad vklad) před podáním návrhu na zápis (§ 148 ZOK)' },
        { n: '100 %', u: '', x: 'nepeněžitých vkladů, oceněných znalcem, před vznikem společnosti' },
        { n: '5', u: 'let', x: 'od vzniku je nejpozdější lhůta pro zbytek peněžitých vkladů' }
      ] },
      { t: 'ex', x: 'Tři společníci mají vklad po 34 000 Kč. Před podáním návrhu musí každý zaplatit aspoň 30 %, tedy <b>10 200 Kč</b>, dohromady 30 600 Kč. Nestačí, aby jeden zaplatil 30 600 Kč za všechny tři, protože hranice platí pro každý vklad zvlášť.' },
      { t: 'ul', items: [
        'Společenská smlouva může tato pravidla <b>zpřísnit, ne zmírnit</b>. Kdo nesplácí včas, platí úrok z prodlení a valná hromada ho může <b>vyloučit</b> (tzv. kaduční řízení).',
        '<b>Kmenový list</b>: určí-li tak společenská smlouva, je podíl představován cenným papírem – vždy na řad, jen listinný, nesmí být obchodován na veřejném trhu (tím se liší od akcie).',
        '<b>Kumulativní hlasování</b> (nově umožněno) při volbě do orgánů: hlasy společníka se vynásobí počtem volených členů a společník je může rozdělit mezi kandidáty – menšinový společník tak může prosadit svého kandidáta.',
        '<b>Per rollam</b>: návrh se zašle všem společníkům s lhůtou; schvaluje se většinou <b>všech</b> hlasů a <b>nereagování znamená nesouhlas</b>.',
        '<b>Neplatnost usnesení</b>: společník, který chce usnesení valné hromady napadnout u soudu, musel proti němu podat <b>odůvodněný protest</b>. Neplatí to, měl-li závažný důvod protest nepodat nebo společenská smlouva protest nevyžaduje (§ 192).',
        '<b>Zákaz konkurence</b>: jednatel nesmí podnikat ve stejném oboru jako společnost, být ve statutárním orgánu podobné firmy (výjimkou je koncern) ani neomezeně ručícím společníkem v ní. Společenská smlouva může určit něco jiného (§ 199).'
      ] }
    ] },
    { title: 'Akciová společnost a družstvo', blocks: [
      { t: 'p', x: 'Akciová společnost je stavěná na velké podniky: základní kapitál se rozdělí na akcie, které se dají prodávat, aniž by se měnilo cokoli na společnosti samé. Akcionář obvykle firmu neřídí, a proto je důležité, kdo ji vede a kdo vedení hlídá. Družstvo má jiný smysl. Lidé se v něm sdružují, aby si navzájem pomohli, například aby společně vlastnili bytový dům, a noví členové mohou přicházet a odcházet bez změny stanov.' },
      { t: 'versus', title: 'Dualistický × monistický systém a.s.', x: 'Zakladatelé si vyberou, zda budou vedení a dohled ve dvou orgánech, nebo v jednom. V dualistickém systému vede firmu představenstvo a dozorčí rada na něj dohlíží zvenku. V monistickém systému dělá obojí jediná správní rada, takže v ní sedí lidé, kteří firmu řídí, i ti, kdo je hlídají. Velká společnost s mnoha akcionáři často ocení oddělenou kontrolu, menší a.s. s jedním vlastníkem jednodušší uspořádání.', cols: [
        { h: 'Dualistický (§ 435 an. ZOK)', items: ['Nejvyšší orgán: valná hromada', 'Vedení: <b>představenstvo</b> (statutární orgán)', 'Dohled: <b>dozorčí rada</b>'] },
        { h: 'Monistický (§ 456 an. ZOK)', items: ['Nejvyšší orgán: valná hromada', 'Vedení: <b>správní rada</b> (statutární orgán)', 'Dohled: <b>tatáž správní rada</b>'] }
      ] },
      { t: 'warn', x: 'Cvičení 5 uvádí v monistickém systému ještě <b>statutárního ředitele</b>. Tato funkce byla od 1. 1. 2021 zrušena.' },
      { t: 'ul', items: [
        '<b>Akcie</b>: stanovy určí druhy akcií – kmenové i se zvláštními právy (jiný podíl na zisku, váha hlasu), v mezích rovného zacházení a dobrých mravů. <b>Kusové akcie</b> nemají jmenovitou hodnotu (§ 257 ZOK).',
        'Základní kapitál a.s. je alespoň <b>2 000 000 Kč</b> nebo <b>80 000 EUR</b> (vede-li účetnictví v eurech). Zakládá se <b>přijetím stanov</b> a úpisem akcií.',
        '<b>Družstvo</b> má nejméně <b>3 členy</b>. Založit ho lze na ustavující schůzi, nebo jednodušeji dohodou všech zakladatelů na stanovách ve formě veřejné listiny (§ 561a). Vzniká zápisem do OR a základní kapitál tvoří <b>základní členské vklady</b>.',
        '<b>Orgány družstva</b>: členská schůze (nejvyšší), představenstvo (statutární) a kontrolní komise. Družstvo <b>s méně než 50 členy</b> může mít podle stanov místo představenstva jen předsedu a kontrolní komisi nezřizuje, neurčí-li stanovy jinak (§ 726).',
        '<b>Bytové družstvo</b> – vzájemná podpora členů při uspokojování bytové potřeby; <b>sociální družstvo</b> – obecně prospěšná činnost, pracovní a sociální integrace znevýhodněných osob.'
      ] }
    ] },
    { title: 'Veřejné rejstříky a jejich publicita', blocks: [
      { t: 'p', x: 'Zákon č. <b>304/2013 Sb.</b>, o veřejných rejstřících právnických a fyzických osob, upravuje <b>spolkový</b>, <b>nadační</b> rejstřík, <b>rejstřík ústavů</b>, <b>rejstřík společenství vlastníků jednotek</b>, <b>obchodní</b> rejstřík a <b>rejstřík obecně prospěšných společností</b>. Jsou informačním systémem veřejné správy, vedou se elektronicky a vede je <b>rejstříkový soud</b>.' },
      { t: 'versus', title: 'Formální × materiální publicita', x: 'Formální publicita znamená, že rejstřík je veřejně přístupný: soud zveřejní údaje a listiny ve sbírce listin dálkově a vydá ověřený elektronický opis. Materiální publicita říká, jaké má zápis právní účinky. Pozitivně: co je zapsáno a zveřejněno, působí vůči třetím osobám. Negativně: kdo jedná v dobré víře v zápis, tomu nelze namítat, že zápis neodpovídá skutečnosti. Když s.r.o. odvolá jednatele, ale nedá to zapsat, a ten pak podepíše smlouvu s dodavatelem, který spoléhal na rejstřík, společnost se nemůže bránit tím, že už jednatelem nebyl. Změnu by mohla namítat až od zveřejnění, ledaže o ní dodavatel prokazatelně věděl. Ještě <b>15 dnů</b> po zveřejnění je chráněn ten, kdo prokáže, že se o změně nemohl dozvědět (§ 8 zákona o veřejných rejstřících).', cols: [
        { h: 'Formální publicita', items: ['údaje a sbírka listin dálkově přístupné', 'úředně ověřený elektronický opis'] },
        { h: 'Materiální publicita', items: ['<b>pozitivní</b>: zapsané účinné vůči třetím osobám ode dne zveřejnění, s výjimkou prvních 15 dnů pro toho, kdo o změně nemohl vědět', '<b>negativní</b>: proti tomu, kdo jedná v dobré víře v rejstřík, nelze namítat nesoulad zápisu se skutečností'] }
      ] },
      { t: 'tip', x: 'Kde hledat: obchodní a další veřejné rejstříky – <b>justice.cz</b>; živnostenský rejstřík – <b>rzp.cz</b>; evidence zemědělských podnikatelů – <b>eagri.cz</b>; ARES (MF).' }
    ] },
    { title: 'Členové orgánů: smlouva o výkonu funkce a odpovědnost', blocks: [
      { t: 'p', x: 'Obchodní korporace je právnická osoba, a proto za ni jednají lidé v jejích volených orgánech. Jejich vztah ke společnosti, odměňování i přísné povinnosti při řízení upravuje smlouva o výkonu funkce a zákonná pravidla péče řádného hospodáře.' },
      { t: 'def', term: 'Smlouva o výkonu funkce (kapitálová společnost)', x: 'Smlouva mezi korporací a členem orgánu o právech a povinnostech při výkonu funkce.', items: [
        'sjednává se <b>písemně</b>; ji i její změny <b>schvaluje nejvyšší orgán</b>',
        'není-li odměna sjednána v souladu se ZOK, je výkon funkce <b>bezplatný</b>',
        'je-li smlouva nebo ujednání o odměně neplatné z důvodu na straně korporace, náleží <b>odměna obvyklá</b> v době uzavření',
        'obsahuje údaje o odměňování: všechny složky odměn (i věcné plnění, penzijní připojištění), výši nebo způsob výpočtu, pravidla zvláštních odměn a podílu na zisku, výhody v podobě účastnických cenných papírů'
      ] },
      { t: 'p', x: '<b>Vzorová smlouva o výkonu funkce jednatelky</b> (§ 59 an. ZOK): jednatelka vykonává funkci statutárního orgánu za měsíční odměnu (měnit ji může valná hromada) a paušální náhrady výdajů; je povinna jednat <b>osobně, s péčí řádného hospodáře, s loajalitou, znalostmi a pečlivostí</b> – zajišťovat obchodní vedení, účetnictví a seznam společníků, informovat společníky, ukládat úplné znění společenské smlouvy do sbírky listin a zachovávat <b>mlčenlivost</b> i po skončení funkce. Bez svolení společníků nesmí <b>konkurovat</b> (podnikat v předmětu činnosti společnosti, být ve statutárním orgánu PO s obdobným předmětem, být společníkem s neomezeným ručením či ovládající osobou). Na vztah se přiměřeně použijí ustanovení OZ o <b>příkazu</b>, na náhrady výdajů zákoník práce.' },
      { t: 'def', term: 'Odstoupení z funkce (§ 58 ZOK)', x: 'Člen orgánu může odstoupit i bez souhlasu společnosti. Kdy funkce skončí, závisí na tom, jak to oznámí:', items: [
        'doručí-li odstoupení společnosti, končí dnem, kdy ho orgán, který ho zvolil, <b>projednal nebo měl projednat</b>; musí to udělat bez zbytečného odkladu, nejpozději na nejbližším zasedání',
        'oznámí-li ho přímo na zasedání nebo jedinému společníkovi, končí za <b>2 měsíce</b>, neschválí-li mu orgán jiný den',
        'v družstvu končí nejpozději <b>3 měsíce</b> od doručení'
      ] },
      { t: 'p', x: 'Pravidlo brání oběma krajnostem. Jednatelka nemůže odejít ze dne na den a nechat firmu bez vedení, společnost ji ale ani nemůže držet tím, že její odstoupení nechá ležet v šuplíku. Jakmile ho valná hromada měla projednat, funkce skončí i bez projednání.' },
      { t: 'warn', x: 'Semináře uvádějí, že funkce končí uplynutím jednoho měsíce od doručení a že odstoupit nelze v nevhodné době. To je starší znění zákona.' },
      { t: 'def', term: 'Péče řádného hospodáře', x: 'Měřítko jednání člena orgánu:', items: [
        '<b>pravidlo podnikatelského úsudku</b>: pečlivě a s potřebnými znalostmi jedná, kdo mohl při podnikatelském rozhodování v dobré víře rozumně předpokládat, že jedná <b>informovaně a v obhajitelném zájmu</b> korporace',
        'přihlédne se k péči, kterou by v obdobné situaci vynaložila jiná rozumně pečlivá osoba v postavení člena obdobného orgánu',
        'v soudním řízení nese <b>důkazní břemeno člen orgánu</b>, ledaže soud rozhodne, že to po něm nelze spravedlivě požadovat',
        'člen statutárního orgánu kapitálové společnosti může požádat nejvyšší orgán o <b>pokyn</b> k obchodnímu vedení'
      ] },
      { t: 'ul', items: [
        '<b>Porušení péče</b>: kdo péči porušil, vydá korporaci <b>prospěch</b>, který tím získal (není-li to možné, v penězích), a nahradí způsobenou škodu. Vypořádat ji lze i <b>smlouvou</b>, kterou schválí nejvyšší orgán dvěma třetinami hlasů všech společníků.',
        '<b>Střet zájmů</b>: hrozí-li střet zájmu člena orgánu (nebo osob jemu blízkých či jím ovládaných) se zájmem korporace, informuje bez zbytečného odkladu ostatní členy orgánu a kontrolní orgán (jinak nejvyšší orgán). Totéž, chce-li s korporací <b>uzavřít smlouvu</b> – uvede i podmínky.',
        '<b>Úpadek korporace</b> (§ 66 ZOK): přispěl-li k němu člen statutárního orgánu <b>porušením svých povinností</b>, může insolvenční správce po rozhodnutí o způsobu řešení úpadku žádat soud o dvojí postih. Člen vrátí odměnu a jiný prospěch až za <b>2 roky</b> před zahájením řízení, pokud řízení nenavrhla sama společnost. Je-li prohlášen konkurs, může mu soud uložit doplatit až celý <b>rozdíl mezi dluhy a majetkem</b> společnosti.',
        '<b>Nenahrazená škoda</b> (§ 159 odst. 3 OZ): dokud člen orgánu neuhradí společnosti škodu, kterou jí způsobil, ručí v tomto rozsahu i jejím věřitelům, nemohou-li dostat peníze od společnosti.',
        'Dává-li ZOK společníkovi možnost domáhat se práva za korporaci nebo proti ní, nese povinná osoba <b>důkazní břemeno</b>, že se protiprávního jednání nedopustila.'
      ] }
    ] }
  ],
  mistakes: [
    'Minimální ZK ze zákona má <b>jen a.s.</b> (2 mil. Kč / 80 000 EUR); u s.r.o. stačí vklad 1 Kč, v.o.s. ZK nevytváří.',
    '„Ručení omezené“ se týká <b>společníků</b>, ne společnosti. S.r.o. odpovídá za dluhy celým svým majetkem.',
    '<b>Založení ≠ vznik</b>: společnost vzniká až zápisem do obchodního rejstříku; návrh do 6 měsíců od založení.',
    '<b>Zrušení ≠ zánik</b>: zaniká se až výmazem z OR; zrušení mu předchází (s likvidací nebo bez).',
    'Vkladem do obchodní korporace <b>nesmí být práce nebo služba</b> (výjimka v.o.s. při souhlasu všech).',
    'Společenská smlouva = alespoň 2 zakladatelé; jediný zakladatel = <b>zakladatelská listina</b>; a.s. a družstvo mají <b>stanovy</b>.',
    'Bez odměny sjednané ve smlouvě o výkonu funkce v souladu se ZOK je funkce <b>bezplatná</b>; smlouvu schvaluje nejvyšší orgán.',
    'Funkce člena orgánu nekončí doručením odstoupení, ale až když ho orgán <b>projednal nebo měl projednat</b>; po oznámení na zasedání za 2 měsíce.',
    'Prokázat, že jednal s péčí řádného hospodáře, musí <b>člen orgánu</b>, ne žalobce.'
  ],
  qa: [
    { q: 'Jak ručí komanditista a co je komanditní suma?', a: 'Komanditista ručí do výše svého nesplaceného vkladu podle obchodního rejstříku. Smlouva může místo toho určit komanditní sumu – částku zapsanou v rejstříku, ne nižší než vklad, která se snižuje o splacenou část vkladu (100 000 − 40 000 = 60 000 Kč). Je-li jeho jméno ve firmě, ručí neomezeně.' },
    { q: 'Kolik a kdy musí společník s.r.o. splatit z vkladu?', a: 'Minimální vklad je 1 Kč. Před podáním návrhu na zápis musí být splaceno nejméně 30 % každého peněžitého vkladu a celé vkladové ážio, nepeněžité vklady celé před vznikem; zbytek peněžitých do 5 let od vzniku. Společenská smlouva to může zpřísnit, ne zmírnit.' },
    { q: 'Jaký je rozdíl mezi dualistickým a monistickým systémem a.s.?', a: 'Dualistický: vede představenstvo, dohlíží dozorčí rada. Monistický: vedení i dohled má správní rada, která je statutárním orgánem (statutární ředitel od roku 2021 neexistuje). Nejvyšším orgánem je vždy valná hromada.' },
    { q: 'Jaké orgány musí mít družstvo a kolik členů?', a: 'Nejméně 3 členy. Členskou schůzi (nejvyšší orgán), představenstvo (statutární) a kontrolní komisi. Má-li méně než 50 členů, mohou stanovy místo představenstva určit předsedu a kontrolní komise se nezřizuje, neurčí-li stanovy jinak. Počet členů není uzavřen.' },
    { q: 'Co je formální a materiální publicita veřejného rejstříku?', a: 'Formální: údaje a sbírka listin jsou dálkově přístupné, lze získat ověřený opis. Materiální: zapsané údaje jsou účinné vůči třetím osobám od zveřejnění (pozitivní; prvních 15 dnů je chráněn ten, kdo o nich nemohl vědět) a tomu, kdo jedná v dobré víře v zápis, nelze namítat jeho nesoulad se skutečností (negativní).' },
    { q: 'Které právnické osoby jsou obchodními korporacemi?', a: 'Obchodní společnosti – v.o.s., k.s., s.r.o., a.s. (a evropská společnost a EHZS) – a družstva (i bytové, sociální a evropská družstevní společnost). Upravuje je zákon č. 90/2012 Sb.' },
    { q: 'Kdo odpovídá za dluhy u jednotlivých forem podnikání?', a: 'OSVČ celým svým majetkem. Korporace vždy celým svým majetkem; vedle ní ručí ve v.o.s. všichni společníci neomezeně, v k.s. komplementáři neomezeně a komanditisté omezeně, v s.r.o. společníci společně do výše nesplacených vkladů podle rejstříku. Akcionáři a členové družstva neručí.' },
    { q: 'Jaký je minimální základní kapitál?', a: 'A.s. 2 000 000 Kč nebo 80 000 EUR (jediná forma se zákonným minimem); s.r.o. vklad společníka min. 1 Kč, minimum ZK neuvedeno; v.o.s. ZK nevytváří; v k.s. ZK tvoří vklady komanditistů.' },
    { q: 'Jaké jsou orgány s.r.o. a a.s.?', a: 'S.r.o.: jednatel(é) jako statutární orgán, valná hromada jako nejvyšší, dozorčí rada nepovinně. A.s.: valná hromada a k ní buď představenstvo s dozorčí radou (dualistický systém), nebo jen správní rada (monistický systém).' },
    { q: 'Čím se liší osobní a kapitálové společnosti?', a: 'Osobní (v.o.s., k.s.) stojí na osobní účasti: společníci v.o.s. a komplementáři ručí neomezeně a vklad mají jen podle smlouvy; komanditista vklad mít musí a ručí omezeně. Kapitálové (s.r.o., a.s.) stojí na povinných vkladech; společníci s.r.o. ručí jen do nesplacených vkladů, akcionáři vůbec.' },
    { q: 'Jaký je rozdíl mezi založením a vznikem společnosti?', a: 'Založení = uzavření společenské smlouvy (u kapitálových veřejná listina); do zápisu je to jen smluvní vztah mezi zakladateli. Vznik = dnem zápisu do OR. Není-li návrh podán do 6 měsíců (smlouva může lhůtu změnit), nastávají účinky jako při odstoupení od smlouvy.' },
    { q: 'Jaký je rozdíl mezi zrušením a zánikem?', a: 'Zrušení nastává na základě určité skutečnosti (dohoda, uplynutí doby, splnění účelu) a vede s likvidací nebo bez ní (přechod jmění na nástupce) k zániku. Zánik nastává výmazem z obchodního rejstříku.' },
    { q: 'Co je základní kapitál a jaké má funkce?', a: 'Peněžní vyjádření souhrnu vkladů společníků. Má chránit věřitele (fakticky spíš účetní položka), ukazuje kapitálovou účast společníků, slouží jako měřítko zisku a ztráty a „startovné“.' },
    { q: 'Co může být vkladem?', a: 'Peněžitý vklad (Kč nebo cizí měna s korunovým ekvivalentem) a nepeněžitý – věc, právo užívat věc, nehmotný statek, know-how, vyjádřitelný v Kč. Práce ani služba vkladem být nesmí (kromě v.o.s. se souhlasem všech). Vklad nelze za trvání žádat zpět.' },
    { q: 'Kdy přechází vlastnictví k nepeněžitému vkladu na společnost?', a: 'Až vznikem společnosti (§ 25 odst. 1); u nemovitosti zapsané v katastru až zápisem do katastru na základě prohlášení (§ 25 odst. 2). Nepřejde-li, uhradí vkladatel cenu v penězích.' },
    { q: 'Co je podíl a jaké má stránky?', a: 'Míra účasti společníka a z ní plynoucí práva a povinnosti. Kvalitativní stránka = souhrn práv a povinností; kvantitativní = výše podílu (rozsah práv, hlasování) a hodnota (podle hospodaření).' },
    { q: 'Čím se liší společenská smlouva, zakladatelská listina a stanovy?', a: 'Společenskou smlouvou zakládají korporaci aspoň dva společníci (u kapitálových veřejná listina). Zakladatelská listina je notářský zápis jediného zakladatele. Stanovy jsou u a.s. a družstva samotný zakladatelský dokument; u s.r.o. jen nepovinný vnitřní předpis, při rozporu má přednost smlouva.' },
    { q: 'V s.r.o. podle vzoru má každý ze 3 společníků 34 hlasů. Jaká většina je potřeba ke změně společenské smlouvy?', a: 'Dvoutřetinová většina hlasů všech společníků: ⅔ × 102 = 68 hlasů – tedy alespoň dva společníci. Zasahuje-li změna do práv některých nebo všech společníků, musí souhlasit i oni. Běžná rozhodnutí: prostá většina přítomných při kvóru alespoň poloviny všech hlasů.' },
    { q: 'Co platí o smlouvě o výkonu funkce?', a: 'V kapitálové společnosti písemně, schvaluje ji i její změny nejvyšší orgán. Bez odměny sjednané v souladu se ZOK je funkce bezplatná; při neplatnosti z důvodu na straně korporace náleží odměna obvyklá. Musí obsahovat složky a výši odměny, pravidla zvláštních odměn a výhody v cenných papírech.' },
    { q: 'Jak může člen orgánu odstoupit z funkce a kdy funkce končí?', a: 'Oznámí odstoupení; funkce končí dnem, kdy ho orgán, který ho zvolil, projednal nebo měl projednat. Oznámí-li ho na zasedání orgánu nebo jedinému společníkovi, končí za 2 měsíce, neschválí-li orgán jiný den. V družstvu nejpozději 3 měsíce od doručení (§ 58 ZOK).' },
    { q: 'Co je péče řádného hospodáře a kdo ji dokazuje?', a: 'Jednání s potřebnou loajalitou, znalostmi a pečlivostí; pečlivě jedná, kdo mohl v dobré víře rozumně předpokládat, že jedná informovaně a v obhajitelném zájmu korporace. Měřítkem je jiná rozumně pečlivá osoba. Důkazní břemeno nese člen orgánu.' },
    { q: 'Co hrozí členovi statutárního orgánu při úpadku korporace?', a: 'Přispěl-li k úpadku porušením povinností, může soud na návrh insolvenčního správce rozhodnout, že vydá prospěch z funkce až za 2 roky zpět (nezahájila-li řízení sama korporace) a v konkursu doplatí až rozdíl mezi dluhy a majetkem korporace (§ 66 ZOK). Ručí také věřitelům do výše škody, kterou korporaci nenahradil (§ 159 odst. 3 OZ).' }
  ]
});
