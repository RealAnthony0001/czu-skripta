registerTopic({
  id: 'pravni-jednani', order: 6, sem: [2], icon: '✍️', title: 'Právní jednání a jeho vady', src: 'podklady', lec: [2], where: 'Přednáška 2 + Cvičení 2 (§ 545 an. OZ)',
  summary: 'Definice a náležitosti právního jednání, jeho druhy, forma a výklad, zdánlivé právní jednání, absolutní a relativní neplatnost, následky neplatnosti, konverze, konvalidace, ratihabice a relativní neúčinnost.',
  vocab: [
    { w: 'Strana smlouvy, smlouva', x: 'Smlouva je dohoda dvou či více stran (účastníků), např. kupující a prodávající.' },
    { w: 'Dobré mravy', x: 'Nepsaná pravidla slušnosti a poctivosti; jednání, které se jim příčí, je neplatné.' },
    { w: 'Veřejný pořádek', x: 'Základní pravidla, na nichž stojí fungování společnosti; nelze je obejít smlouvou.' },
    { w: 'Ex tunc × ex nunc', x: 'Ex tunc = od počátku, zpětně; ex nunc = až od nynějška, do budoucna.' },
    { w: 'Ex offo', x: 'Z moci úřední – soud jedná sám, bez návrhu účastníka.' },
    { w: 'Žaloba', x: 'Písemný návrh k soudu, kterým se někdo domáhá svého práva.' },
    { w: 'Věřitel × dlužník, pohledávka', x: 'Věřitel má pohledávku (právo na plnění) za dlužníkem, který dluh musí splnit.' },
    { w: 'Bezdůvodné obohacení', x: 'Získání majetkového prospěchu bez právního důvodu; příjemce ho musí vrátit.' }
  ],
  key: [
    '<b>§ 545 OZ:</b> právní jednání vyvolává právní následky v něm vyjádřené + následky plynoucí ze zákona, dobrých mravů, zvyklostí a zavedené praxe stran. Termín „právní úkon“ nahradilo „právní jednání“.',
    'Vůle musí být <b>svobodná, vážná, určitá a srozumitelná</b> (kumulativně); jednat lze <b>konáním i opomenutím</b>, <b>výslovně nebo konkludentně</b> (§ 546).',
    '<b>Výklad (§ 555 an.):</b> rozhoduje <b>obsah, ne název</b>. Nejdřív úmysl, který druhá strana znala nebo musela znát, jinak běžné chápání adresáta; teprve zbylá pochybnost jde <b>k tíži toho, kdo výraz použil první</b> (§ 557).',
    '<b>Zdánlivé jednání</b> (§ 551–554) = o právní jednání vůbec nejde, nepřihlíží se k němu – není to totéž co neplatnost.',
    '<b>Zásada favor negotii (§ 574):</b> spíše platné než neplatné. <b>Absolutní neplatnost</b> (§ 588): soud sám přihlédne ke zjevnému rozporu s dobrými mravy, k rozporu se zákonem, který zjevně narušuje veřejný pořádek, a k plnění od počátku nemožnému.',
    '<b>Relativní neplatnost:</b> namítnout ji smí jen chráněná osoba (§ 586). Dokud to neudělá, jednání platí; když to udělá, je neplatné <b>od počátku</b>. Právo se promlčuje (obecně 3 roky).',
    'Konverze (jiné platné jednání) × konvalidace (odpadnutí/zhojení vady) × ratihabice (dodatečné schválení).',
    '<b>Relativní neúčinnost (§ 589 an.):</b> věřitel se odpůrčí žalobou domáhá, aby jednání dlužníka, které zkracuje uspokojení jeho vykonatelné pohledávky, nebylo vůči němu účinné.'
  ],
  sections: [
    { title: 'Pojem, náležitosti a způsoby právního jednání', blocks: [
      { t: 'p', x: 'Právní jednání je způsob, jak si člověk vlastní vůlí zakládá práva a povinnosti: koupí jízdenku, vypoví smlouvu, sepíše závěť. Musí v něm být obojí, vůle i její projev. Nevyslovené přání právo nevidí a projev bez vůle, například ze žertu nebo při divadelní hře, nezavazuje. Většina jednání nepotřebuje zvláštní formu. I kývnutí nebo nastoupení do tramvaje může být projevem vůle, pokud je z okolností jasné, co znamená.' },
      { t: 'law', ref: '§ 545 OZ', x: '„Právní jednání vyvolává právní následky, které jsou v něm vyjádřeny, jakož i právní následky plynoucí ze zákona, dobrých mravů, zvyklostí a zavedené praxe stran.“' },
      { t: 'ul', items: [
        'Právní jednání je právní skutečnost: <b>vědomé, volní chování</b>, které se projeví navenek. Zákon ho přesně nedefinuje. Patří sem i rozhodnutí valné hromady či jediného společníka.',
        'Starší texty říkají místo „právní jednání“ „právní úkon“; myslí totéž.',
        'Zákon vychází z <b>autonomie vůle</b>: lidé si věci upraví sami a zákon zasáhne, až když je to nutné. Zásadu rovnosti stran výslovně neobsahuje.'
      ] },
      { t: 'icons', title: 'Náležitosti právního jednání', items: [
        { i: '🧑', h: 'Subjekt', x: 'právní osobnost + dostatečná <b>svéprávnost</b> (ne sdružení bez právní subjektivity)' },
        { i: '💭', h: 'Vůle', x: '<b>svobodná, vážná</b>, bez omylu, lsti a výhrůžky' },
        { i: '🗣️', h: 'Projev vůle', x: '<b>určitý, srozumitelný</b>, v požadované <b>formě</b>' },
        { i: '🎯', h: 'Předmět', x: '<b>dovolený a možný</b> (nelze prodat lidské orgány, drogy, vesmírná tělesa)' }
      ] },
      { t: 'tip', x: 'NOZ rozlišuje náležitosti pro <b>vznik</b> (vážná, určitá a srozumitelná vůle – jinak jednání jen zdánlivé) a pro <b>platnost</b> (svéprávnost, forma, bez omylu a nátlaku, dovolený a možný předmět – jinak neplatné).' },
      { t: 'tree', title: 'Způsoby právního jednání', root: { h: 'Právní jednání', x: '§ 546', kids: [
        { h: 'Podle chování', kids: [
          { h: 'Konání (komisivní)', x: '<i>dare</i> (dát), <i>facere</i> (dělat) – koupě věci' },
          { h: 'Opomenutí (omisivní)', x: '<i>pati</i> (strpět), <i>omittere</i> (zdržet se) – vědomá nečinnost, kterou zákon nebo dohoda bere jako projev vůle' }
        ] },
        { h: 'Podle vyjádření', kids: [
          { h: 'Výslovné', x: 'ústně nebo písemně' },
          { h: 'Konkludentní (mlčky)', x: 'kývnutí hlavou, roztržení listiny, nastoupení do tramvaje, koupě z automatu' }
        ] }
      ] } },
      { t: 'law', ref: '§ 546 OZ', x: 'Právně jednat lze konáním nebo opomenutím; výslovně nebo jiným způsobem nevzbuzujícím pochybnost o tom, co jednající osoba chtěla projevit.' },
      { t: 'ex', x: '<b>Opomenutí jako projev vůle:</b> Nájem bytu skončil, nájemce dál bydlí a pronajímatel ho tři měsíce písemně nevyzve, aby se vystěhoval. Nájem se tím obnoví (§ 2285). Samotné mlčení jinak souhlas neznamená. A pozor na záměnu: nezaplacený dluh není právní jednání, ale porušení povinnosti.' }
    ] },
    { title: 'Druhy právních jednání', blocks: [
      { t: 'p', x: 'Dělení odpovídá na praktické otázky. Stačí k výsledku vůle jednoho, nebo se musí shodnout víc osob? Nastanou účinky za života, nebo až po smrti? Dostane druhá strana něco na oplátku? Odpovědi rozhodují o tom, jaká pravidla se použijí: závěť lze kdykoli změnit, protože je jednostranná, kdežto smlouvu jedna strana sama měnit nemůže. Jedno jednání přitom patří do každého dělení zvlášť.' },
      { t: 'tree', title: 'Druhy podle tří hledisek', root: { h: 'Druhy právních jednání', kids: [
        { h: 'Počet stran', x: 'dvou- a vícestranné vznikají konsenzem (smlouva)', kids: [
          { h: 'Jednostranné', x: 'výpověď, závěť, vydědění' },
          { h: 'Dvoustranné', x: 'smlouva' },
          { h: 'Vícestranné', x: 'smlouva' }
        ] },
        { h: 'Doba účinku', kids: [
          { h: 'Inter vivos', x: 'mezi živými – kupní smlouva' },
          { h: 'Mortis causa', x: 'pro případ smrti – závěť' }
        ] },
        { h: 'Úplata', kids: [
          { h: 'Úplatné', x: 'kupní smlouva' },
          { h: 'Bezúplatné', x: 'darování' },
          { h: 'Smíšené', x: 'úplata nižší než obvyklá hodnota (symbolická cena)' }
        ] }
      ] } },
      { t: 'versus', title: 'Další dělení – dvojice protikladů', x: 'Tyto dvojice třídí právní jednání podle různých hledisek a každá stojí samostatně, takže jedno jednání se dá popsat několika z nich najednou. Kupní smlouva na dům je adresovaná (směřuje ke konkrétní druhé straně), synallagmatická (věc za peníze – kdo sám neplní, nemůže plnění chtít), kauzální (důvod plnění je zřejmý), formální (u nemovitosti zákon vyžaduje písemnou formu) a nominátní (zákon ji pojmenovává a upravuje). Naproti tomu veřejný příslib odměny za nalezení psa je neadresovaný. A smlouvu, kterou zákon nezná, si strany mohou vytvořit jako inominátní, pokud neodporuje zákonu a dobrým mravům.', cols: [
        { h: 'Varianta A', items: [
          '<b>Adresované</b> – návrh na uzavření smlouvy',
          '<b>Synallagmatické</b> – plnění se může domáhat jen ten, kdo sám plní nebo je ochoten plnit',
          '<b>Kauzální</b> – důvod je vyjádřen',
          '<b>Formální</b> – zákon předepisuje formu',
          '<b>Nominátní</b> (pojmenované) – kupní, nájemní, o dílo; mají zákonnou úpravu'
        ] },
        { h: 'Varianta B', items: [
          '<b>Neadresované</b> – veřejný příslib',
          '<b>Asynallagmatické</b> – bez vzájemnosti plnění',
          '<b>Abstraktní</b> – důvod není vyjádřen (závazky z cenných papírů)',
          '<b>Neformální</b> – zákon formu nepředepisuje',
          '<b>Inominátní</b> (nepojmenované) – strany je mohou uzavřít (§ 1746 odst. 2), nesmí odporovat zákonu a dobrým mravům'
        ] }
      ] },
      { t: 'tip', x: 'Nominátní = „má jméno“ v zákoně (kupní, nájem, dílo). Inominátní = vymyslí si strany, ale v mezích zákona (§ 1746 odst. 2).' }
    ] },
    { title: 'Forma a výklad právního jednání', blocks: [
      { t: 'p', x: 'Základním pravidlem je volnost formy – i ústní smlouva je platná. Písemnou formu zákon vyžaduje tam, kde je v sázce hodně nebo kde je třeba mít jistotu, typicky u nemovitostí. I když povinná není, vyplatí se, protože ústní dohodu se těžko prokazuje. Je-li obsah sporný, přichází na řadu výklad. Nehledá se při něm jen význam slov, ale především to, co jednající skutečně chtěl a co druhá strana musela vědět.' },
      { t: 'law', ref: '§ 559 OZ', x: 'Každý má právo zvolit si libovolnou formu (ústní, písemnou), není-li omezen zákonem nebo ujednáním stran. Zákonná forma je kogentní.' },
      { t: 'icons', title: 'Písemná forma – § 560 až 564', items: [
        { i: '🏠', h: '§ 560', x: 'písemně <b>zřízení, převod, změna i zrušení věcného práva k nemovité věci</b>; projevy všech na téže listině (§ 561 odst. 2)' },
        { i: '✍️', h: '§ 561', x: 'k písemné formě <b>podpis jednajícího</b>' },
        { i: '💻', h: '§ 562', x: 'zachována i elektronicky, lze-li zachytit obsah a určit, kdo jednal' },
        { i: '👁️', h: '§ 563', x: 'kdo neumí číst/psát: podpis, nebo vlastní znamení před <b>2 svědky</b>; jinak veřejná listina (§ 568–569)' },
        { i: '🔄', h: '§ 564', x: 'zákonnou formu měnit ve stejné nebo <b>přísnější</b>; u ujednané formy i jinak, nevylučuje-li to ujednání' }
      ] },
      { t: 'ul', items: [
        'Formy: <b>soukromé listiny</b>, <b>veřejné listiny</b> (osvědčují skutečnosti – rozhodnutí soudu), <b>notářský zápis</b> (povinný např. u smlouvy manželů o jiném režimu SJM, při založení s. r. o. nebo a. s.).'
      ] },
      { t: 'warn', x: 'Přednáška říká, že běžný e-mail písemnou formu nesplní a je třeba <b>uznávaný elektronický podpis</b>. Ten se ale povinně používá hlavně vůči úřadům. Mezi soukromými osobami může stačit i prostý podpis, třeba jméno pod e-mailem, pokud je jasný obsah i odesílatel. Spor o to, kdo zprávu psal, se ale s uznávaným podpisem vyhrává mnohem snáz.' },
      { t: 'flow', title: 'Výklad právního jednání (§ 555 an.)', steps: [
        { h: 'Obsah, ne název', x: 'zastřené jednání se posoudí podle pravé povahy (§ 555)' },
        { h: 'Úmysl', x: 'rozhoduje, znala-li ho druhá strana nebo o něm musela vědět (§ 556)' },
        { h: 'Pohled adresáta', x: 'jinak význam, jaký by projevu přikládal člověk v jeho postavení' },
        { h: 'Zbývá pochybnost', x: 'k tíži toho, kdo výraz použil první (§ 557)' }
      ] },
      { t: 'p', x: 'Úmysl, který si jednající nechal pro sebe, tedy nerozhoduje. Při výkladu pomáhá, co si strany psaly předtím, jak spolu obchodovaly dřív a jak se podle smlouvy chovaly potom. U smlouvy se spotřebitelem se nejasný výraz vyloží ve prospěch spotřebitele (§ 1812).' },
      { t: 'ex', x: 'Majitel auta napíše do smlouvy, že ho kamarádovi „půjčuje“ za 2 000 Kč na měsíc. Podle názvu by šlo o výpůjčku, ta je ale bezplatná. Podle obsahu je to nájem a použijí se pravidla o nájmu.' }
    ] },
    { title: 'Zdánlivé právní jednání', blocks: [
      { t: 'p', x: 'Některé projevy jednáním vůbec nejsou, jen tak vypadají. Chybí u nich základ: vůle, její vážnost nebo srozumitelný obsah. Podpis vynucený vedením ruky není projevem vůle a nabídka „prodám ti Měsíc“ není vážná. Rozdíl proti neplatnosti je zásadní. Neplatné jednání vzniklo, ale má vadu; zdánlivé nevzniklo, takže není co rušit a soud k němu nepřihlíží, aniž by to někdo musel navrhnout.' },
      { t: 'def', term: 'Zdánlivé (nicotné) právní jednání (§ 551–554)', x: 'O právní jednání vůbec nejde – chybí náležitost nutná pro jeho vznik.', items: ['hledí se na ně, jako by <b>jednáno nebylo</b>; nepřihlíží se k němu (§ 554)', 'odpovídá dřívější „nicotnosti“'] },
      { t: 'icons', title: 'Kdy je jednání jen zdánlivé', items: [
        { i: '🚫', h: '§ 551', x: 'chybí <b>vůle jednající osoby</b>' },
        { i: '🃏', h: '§ 552', x: 'nebyla <b>zjevně projevena vážná vůle</b>' },
        { i: '❓', h: '§ 553', x: '<b>neurčitost či nesrozumitelnost</b> – obsah nelze zjistit ani výkladem' },
        { i: '📜', h: 'Zákon stanoví', x: 'že se k jednání <b>nepřihlíží</b> (např. § 2898 – předběžné vyloučení náhrady újmy na zdraví, újmy úmyslné a z hrubé nedbalosti nebo jakékoli újmy slabší strany)' }
      ] },
      { t: 'law', ref: '§ 553 odst. 2', x: 'Byl-li projev vůle mezi stranami <b>dodatečně vyjasněn</b>, nepřihlíží se k vadě a hledí se, jako by právní jednání bylo platně učiněno <b>od počátku</b> (konvalidace).' },
      { t: 'warn', x: 'Zdánlivé jednání <b>není totéž co absolutní neplatnost</b>, i když slajdy obě věci slučují („nepřihlíží se“ = „absolutní neplatnost“). Zdánlivé jednání vůbec nevzniklo (chybí náležitost pro vznik), neplatné vzniklo, ale trpí vadou. Zdánlivé jednání nelze „namítat“ – prostě neexistuje.' }
    ] },
    { title: 'Neplatnost: absolutní × relativní', blocks: [
      { t: 'p', x: 'Jednání může vzniknout, a přesto mít vadu, kvůli které nemá mít zamýšlené následky. Zákon se k tomu staví zdrženlivě: kde to jde, snaží se jednání zachovat, aby lidé mohli na dohody spoléhat. Rozhodující otázka zní, koho porušené pravidlo chrání. Chrání-li všechny, například dobré mravy nebo veřejný pořádek, je jednání neplatné samo o sobě. Chrání-li jen určitou osobu, je na ní, zda se neplatnosti dovolá.' },
      { t: 'law', ref: '§ 574 an. – zásada favor negotii', x: 'Na právní jednání je třeba <b>spíše hledět jako na platné než neplatné</b>.' },
      { t: 'ul', items: [
        'Týká-li se vada jen <b>oddělitelné části</b>, je neplatná jen tato část, lze-li předpokládat, že by strany jednaly i bez ní (§ 576).',
        'Chyby v psaní a počtech nejsou na újmu, je-li význam nepochybný.',
        'Kdo způsobil neplatnost, nemůže ji namítat ani z ní mít výhodu a nahradí škodu straně, která o ní nevěděla (§ 579). Nikdo nemá těžit z vlastního bezpráví.',
        'Ne každý rozpor se zákonem znamená neplatnost. Soud se ptá, zda ji vyžaduje <b>smysl a účel</b> porušeného pravidla (§ 580).'
      ] },
      { t: 'versus', title: 'Absolutní × relativní neplatnost', x: 'Obě neplatnosti znamenají, že jednání nemá zamýšlené účinky, liší se tím, čí zájem chrání a kdo se jich může dovolat. Absolutní neplatnost chrání veřejný zájem, proto k ní soud přihlédne sám, namítnout ji může kdokoli a čas ji nezhojí – typicky jde o jednání, které se zjevně příčí dobrým mravům nebo narušuje veřejný pořádek, například úplatek. Relativní neplatnost chrání konkrétní osobu, třeba toho, koho druhá strana uvedla v omyl nebo ho k podpisu donutila výhrůžkou. Takové jednání platí, dokud chráněná osoba neplatnost nenamítne; potom je neplatné od počátku. Je jen na ní, zda to udělá, nebo vadu přejde.', cols: [
        { h: 'Absolutní', items: [
          '<b>Podstata:</b> jednání nevyvolává právní následky; chrání se <b>veřejný zájem</b>',
          '<b>Důvody:</b> zjevný rozpor s dobrými mravy; rozpor se zákonem, který zjevně narušuje veřejný pořádek; plnění od počátku nemožné (§ 588) – úplatek, prodej orgánů',
          '<b>Kdo namítá:</b> <b>kdokoli</b> (účastník, třetí osoba, orgán); soud přihlédne i bez návrhu (<i>ex offo</i>)',
          '<b>Jak:</b> netřeba aktivně uplatňovat; soud z úřední povinnosti (určovací žaloba / námitka)',
          '<b>Účinky:</b> <b>ex tunc</b> – od počátku, jako by jednání nebylo',
          '<b>Lhůta:</b> žádná – čas neplatnost nezhojí',
          '<b>Zhojení:</b> dohodou stran nelze'
        ] },
        { h: 'Relativní', items: [
          '<b>Podstata:</b> jednání platí, dokud se oprávněná osoba neplatnosti nedovolá; chrání se <b>zájem konkrétní osoby</b>',
          '<b>Důvody:</b> omyl vyvolaný druhou stranou (§ 583), lest (§ 584), výhrůžka (§ 587)',
          '<b>Kdo namítá:</b> jen <b>chráněná osoba</b> (§ 586); soud sám zásadně nepřihlíží',
          '<b>Jak:</b> <b>námitkou</b> vůči druhé straně, stačí i dopis; u soudu žalobou nebo na obranu',
          '<b>Účinky:</b> po námitce neplatné <b>od počátku (ex tunc)</b>; bez ní platí',
          '<b>Lhůta:</b> právo se promlčuje (obecně 3 roky, nejpozději 10 let); vada tím sama nezmizí, druhá strana ale může namítnout promlčení',
          '<b>Zhojení:</b> oprávněný neplatnost nenamítne nebo se vada odstraní'
        ] }
      ] },
      { t: 'svg', title: 'Zdánlivé, neplatné, nebo platné?', x: ZPN.defectsDiagram(), cap: 'Postupuj po číslech shora dolů a odpovídej ANO, nebo NE. Zdánlivé jednání vůbec nevzniklo, neplatné vzniklo, ale má vadu. Třetí otázka rozhoduje o druhu neplatnosti: chrání-li pravidlo veřejný zájem, je neplatnost absolutní, chrání-li určitou osobu, je relativní.' },
      { t: 'timeline', title: 'Osa relativní neplatnosti', items: [
        { when: 'Vznik', h: 'Jednání platí', x: 'vada (omyl, lest, výhrůžka) existuje, ale nikdo ji nenamítl' },
        { when: 'Běží lhůta', h: 'Chráněná osoba namítne neplatnost', x: 'obecně do 3 let od chvíle, kdy o důvodu věděla nebo vědět měla, nejdéle do 10 let' },
        { when: 'Po námitce', h: 'Jednání je neplatné od počátku', x: 'ex tunc, strany si vrátí plnění' },
        { when: 'Po promlčení', h: 'Opožděná námitka', x: 'nepomůže, pokud druhá strana namítne promlčení' }
      ] },
      { t: 'p', x: 'Zvláštní pozornost si zaslouží duševní porucha a tíseň. Kdo jednal v <b>duševní poruše</b>, která ho zbavila schopnosti právě takto jednat, toho soud chrání zásadně i bez námitky (§ 581). Jinak je tomu u člověka, kterému soud omezil svéprávnost: co udělal bez opatrovníka, lze zneplatnit, jen když mu to škodí, a opatrovník to může dodatečně schválit (§ 65). Samotná <b>tíseň</b> smlouvu nezneplatní. Zneužije-li ji ale někdo, aby získal plnění v hrubém nepoměru k tomu, co dává, jde o <b>lichvu</b> (§ 1796).' },
      { t: 'warn', x: 'V přednášce najdeš tři zjednodušení. (1) Relativní neplatnost prý působí ex nunc; po námitce je ale jednání neplatné <b>od počátku</b>. (2) Nový zákoník prý absolutní neplatnost opustil; ve skutečnosti ji jen <b>zúžil</b> na případy § 588. (3) Nezákonnou smlouvu prý zachrání silná společná vůle stran; shoda stran ale neplatnost podle § 588 <b>neodstraní</b>.' },
      { t: 'tree', title: 'Hlavní důvody neplatnosti (§ 580–588)', root: { h: 'Důvody neplatnosti', kids: [
        { h: '§ 580 odst. 1', x: 'příčí se dobrým mravům; odporuje zákonu, pokud to smysl a účel zákona vyžaduje' },
        { h: '§ 580 odst. 2', x: 'plnění nemožné' },
        { h: '§ 581', x: 'jednání osoby, která k němu není způsobilá (omezená svéprávnost, duševní porucha)' },
        { h: '§ 582', x: 'nedodržení formy; vadu lze zhojit dodatečně. U formy, kterou si sjednaly strany nebo ji žádá část o závazcích, už po plnění neplatnost namítnout nelze' },
        { h: '§ 583', x: 'omyl o rozhodující okolnosti vyvolaný druhou stranou' },
        { h: '§ 584', x: 'vedlejší omyl → platí, nárok na přiměřenou náhradu; při lsti lze namítnout neplatnost i kvůli vedlejší okolnosti' },
        { h: '§ 587', x: 'donucení hrozbou tělesného nebo duševního násilí' },
        { h: '§ 588', x: 'soud přihlédne i bez návrhu: zjevně se příčí dobrým mravům / odporuje zákonu a zjevně narušuje veřejný pořádek / plnění od počátku nemožné' }
      ] } }
    ] },
    { title: 'Následky neplatnosti, konverze, konvalidace, ratihabice, relativní neúčinnost', blocks: [
      { t: 'p', x: 'Z neplatného jednání nevznikne to, co strany chtěly. Často už ale něco proběhlo: peníze byly zaplaceny, věc předána. Základní následek proto je vrátit, co si strany daly, a nahradit škodu, pokud ji někdo zavinil. Zákon zároveň zná několik způsobů, jak vadné jednání zachránit. Může platit jako jiné jednání, jehož požadavky splňuje, vada se může dodatečně odstranit, nebo ho může schválit ten, kdo měl souhlas dát.' },
      { t: 'flow', title: 'Následky neplatnosti (§ 586 an.)', steps: [
        { h: 'Bez zamýšlených následků', x: 'neplatné jednání je nevyvolává' },
        { h: 'Vrácení plnění', x: 'zpravidla jako bezdůvodné obohacení (§ 2993); ne u pouhé vady formy (§ 2997)' },
        { h: 'Náhrada škody', x: 'hradí ten, kdo neplatnost způsobil, straně, která o ní nevěděla' }
      ] },
      { t: 'icons', title: 'Konverze × konvalidace × ratihabice', items: [
        { i: '🔀', h: 'Konverze', x: 'neplatné jednání má náležitosti <b>jiného platného jednání</b> a je zřejmé, že by ho jednající chtěl → platí toto jiné jednání (§ 575)' },
        { i: '✅', h: 'Konvalidace', x: '<b>odpadne důvod neplatnosti</b> → jednání je platné (též dodatečné vyjasnění u zdánlivého, § 553 odst. 2; zhojení formy)' },
        { i: '🤝', h: 'Ratihabice', x: 'dodatečné <b>schválení</b> jednání (zástupce bez oprávnění, osoba bez plné svéprávnosti)' }
      ] },
      { t: 'ex', items: ['<b>Konverze</b> = platí něco jiného: listina nesplňuje náležitosti kupní smlouvy, ale nájemní ano, a je zřejmé, že by strany chtěly aspoň nájem.', '<b>Konvalidace</b> = zmizí vada: dohodě o prodeji bytu chyběla písemná forma, strany ji dodatečně sepíšou a podepíšou.', '<b>Ratihabice</b> = někdo schválí: kamarád ti bez plné moci objedná zájezd a ty to bez zbytečného odkladu schválíš (§ 440).'], x: 'Tři záchrany na běžných situacích:' },
      { t: 'law', ref: 'Relativní neúčinnost (§ 589 an.)', x: 'Zkracuje-li dlužník svým právním jednáním uspokojení <b>vykonatelné pohledávky věřitele</b>, může se věřitel domáhat, aby soud určil, že jednání dlužníka <b>není vůči věřiteli právně účinné</b>.' },
      { t: 'p', x: 'Zákon tu míří na dlužníka, který se zbavuje majetku, aby neměl z čeho zaplatit. Soud může rozhodnout, že vůči poškozenému věřiteli se převod nepočítá. Věřitel musí mít <b>vykonatelnou pohledávku</b>, tedy takovou, kterou už lze vymáhat exekucí; typicky má pravomocný rozsudek a lhůta k zaplacení uplynula. Nejsnáze se napadají dary: stačí, že k nim došlo v posledních dvou letech (§ 591). Obvyklých příležitostných darů se to netýká.' },
      { t: 'flow', title: 'Odpůrčí žaloba', steps: [
        { h: 'Dlužník jedná', x: 'zkracuje uspokojení vykonatelné pohledávky' },
        { h: 'Věřitel podá odpůrčí žalobu', x: 'odporování jednání dlužníka' },
        { h: 'Soud určí neúčinnost', x: 'jednání není vůči věřiteli účinné' },
        { h: 'Jednání zůstává platné', x: 'jen nepůsobí vůči věřiteli' }
      ] },
      { t: 'ex', x: 'Eva má proti Karlovi pravomocný rozsudek na 500 000 Kč a může ho vymáhat. Karel před měsícem daroval bratrovi chatu, svůj jediný hodnotný majetek. Darování je mezi bratry platné. Eva ale podá odpůrčí žalobu proti bratrovi, a když uspěje, může se uspokojit z chaty, jako by stále patřila Karlovi.' },
      { t: 'versus', title: 'Neplatnost × neúčinnost', x: 'Podobně znějící instituty řeší úplně jiný problém. Relativní neplatnost se týká vady samotného jednání, například omylu nebo výhrůžky: když ji chráněná osoba namítne, jednání neplatí pro nikoho, a to od počátku. Relativní neúčinnost se týká jednání, které je samo o sobě v pořádku, ale poškozuje věřitele, protože jím dlužník zmenšuje majetek, z něhož by se věřitel uspokojil. Jednání proto mezi stranami platí dál, jen vůči věřiteli, který uspěl s odpůrčí žalobou, nepůsobí – věřitel se tak může uspokojit i z majetku, který dlužník převedl.', cols: [
        { h: 'Relativní neplatnost', items: ['Po námitce jednání neplatí vůbec (od počátku)', 'Namítá ji chráněná osoba', 'Důvod: vada vůle (omyl, lest, výhrůžka)'] },
        { h: 'Relativní neúčinnost', items: ['Jednání platí', 'Odpůrčí žalobou se domáhá věřitel dlužníka', 'Jednání nepůsobí jen vůči věřiteli'] }
      ] }
    ] },
    { title: 'Jednání fyzické a právnické osoby', blocks: [
      { t: 'p', x: 'Vždy si polož otázku, zda osoba, která projevila vůli, byla oprávněna se takto zavázat. U člověka záleží na svéprávnosti, u právnické osoby na tom, kdo za ni smí jednat. Firma sama nic nepodepíše, dělá to jednatel, člen představenstva nebo pověřený zaměstnanec. Druhá strana do vnitřních pravidel společnosti nevidí, a proto ji zákon chrání, pokud se spolehla na údaje ve veřejném rejstříku.' },
      { t: 'nums', title: 'Svéprávnost fyzické osoby', items: [
        { n: '18', u: 'let', x: 'plná svéprávnost' },
        { n: '16', u: 'let', x: 'od tohoto věku ji může výjimečně přiznat soud; plnou svéprávnost přináší i uzavření manželství' }
      ] },
      { t: 'tree', title: 'Kdo za koho jedná', root: { h: 'Právní jednání osoby', kids: [
        { h: 'Fyzická osoba', kids: [
          { h: 'Nezletilý', x: 'v rozsahu přiměřeném rozumové a volní vyspělosti' },
          { h: 'Omezený ve svéprávnosti', x: 'jen v rozsahu, který soud neomezil' },
          { h: 'Plná moc', x: 'za FO lze jednat zástupcem' }
        ] },
        { h: 'Právnická osoba', kids: [
          { h: 'Statutární orgán', x: 'veškerá působnost, kterou nesvěří jinému orgánu (§ 163); člen zastupuje ve všech záležitostech (§ 164)' },
          { h: 'Kolektivní orgán', x: 'každý člen samostatně, neurčí-li zakladatelské jednání jinak' },
          { h: 'Zaměstnanci', x: 'v rozsahu obvyklém vzhledem k zařazení nebo funkci' }
        ] }
      ] } },
      { t: 'ul', items: [
        '<b>Ochrana třetích osob</b> (§ 166): rozhoduje, jak se věc jeví veřejnosti; omezení vnitřním předpisem působí vůči třetí osobě jen, musela-li o něm vědět.',
        '<b>Odborná péče:</b> kdo se hlásí k odbornému výkonu povolání, dává najevo schopnost jednat s odpovídající znalostí a pečlivostí (§ 5); každý svéprávný se posuzuje podle rozumu průměrného člověka (§ 4).'
      ] }
    ] }
  ],
  mistakes: [
    'Zaměnit <b>zdánlivé</b> jednání (nevzniklo) a <b>neplatné</b> jednání (vzniklo, ale vadné). U zdánlivého se nepřihlíží vůbec.',
    'Tvrdit, že NOZ absolutní neplatnost zrušil. Jen ji <b>omezil</b>; soud sám přihlíží k případům § 588, včetně plnění od počátku nemožného.',
    'Říkat, že relativní neplatnost působí ex nunc. Po námitce oprávněné osoby je jednání neplatné <b>od počátku</b>.',
    'Myslet si, že relativní neplatnost může namítat kdokoli – smí jen <b>chráněná osoba</b>. Absolutní namítá kdokoli a soud přihlédne sám.',
    'Zaměnit <b>konverzi</b> (jiné platné jednání), <b>konvalidaci</b> (zhojení/odpadnutí vady) a <b>ratihabici</b> (dodatečné schválení).',
    'Zaměnit relativní <b>neplatnost</b> a relativní <b>neúčinnost</b>: neplatné jednání neplatí vůbec, relativně neúčinné platí, jen se věřitel může domáhat, aby vůči němu nepůsobilo (odpůrčí žaloba).',
    'Zapomenout, že výklad se řídí <b>obsahem, ne názvem</b>, a že nejasný výraz se vykládá k tíži toho, kdo jej použil první.',
    'Tvrdit, že na převod nemovitosti stačí ústní smlouva. Zákon žádá písemnou formu (§ 560) a vlastníkem se kupující stane až vkladem do katastru.',
    'Považovat samotnou tíseň za důvod neplatnosti. Tím je až její zneužití (lichva, § 1796) nebo výhrůžka (§ 587).'
  ],
  qa: [
    { q: 'Definujte právní jednání (§ 545 OZ).', a: 'Právní skutečnost – vědomý a volní projev vůle ve vnějším světě, který vyvolává právní následky v něm vyjádřené a také následky plynoucí ze zákona, dobrých mravů, zvyklostí a zavedené praxe stran. Musí být učiněno svobodně, vážně, určitě a srozumitelně.' },
    { q: 'Jaké náležitosti musí právní jednání mít?', a: 'Subjekt (právní osobnost a svéprávnost), vůle (svobodná, vážná, bez omylu a výhrůžky), projev (určitý, srozumitelný, v požadované formě), předmět (dovolený a možný).' },
    { q: 'Co je konkludentní právní jednání? Uveďte příklad.', a: 'Jednání jiným způsobem než výslovně, které nevzbuzuje pochybnost o vůli – např. kývnutí hlavou, koupě z automatu, nastoupení do tramvaje (smlouva o přepravě), roztržení listiny.' },
    { q: 'Rozlište nominátní a inominátní smlouvy.', a: 'Nominátní jsou pojmenované, v zákoně podrobně upravené (kupní, nájemní, o dílo). Inominátní jsou zákonem neupravené, atypické; strany je mohou uzavřít (§ 1746 odst. 2), ale nesmí odporovat zákonu ani dobrým mravům.' },
    { q: 'Jak se vykládá právní jednání?', a: 'Podle obsahu, ne podle názvu; zastřené jednání podle skutečné povahy (§ 555). Rozhoduje úmysl jednajícího, znala-li ho druhá strana nebo o něm musela vědět, jinak význam, jaký by projevu přikládala osoba v postavení adresáta (§ 556). Zůstane-li pochybnost, vyloží se výraz k tíži toho, kdo ho použil první (§ 557).' },
    { q: 'Kdy jde o zdánlivé právní jednání a jaký je jeho následek?', a: 'Chybí vůle, nebyla zjevně projevena vážná vůle, nebo pro neurčitost či nesrozumitelnost nelze zjistit obsah ani výkladem (§ 551–553); také když zákon stanoví, že se k jednání nepřihlíží. Následek: nepřihlíží se k němu, hledí se, jako by jednáno nebylo (§ 554). Dodatečné vyjasnění vůle však vadu zhojí zpětně (§ 553 odst. 2).' },
    { q: 'Porovnejte absolutní a relativní neplatnost.', a: 'Absolutní (§ 588) chrání veřejný zájem: zjevný rozpor s dobrými mravy, rozpor se zákonem zjevně narušující veřejný pořádek, plnění od počátku nemožné. Soud přihlédne sám a strany vadu dohodou neodstraní. Relativní (§ 586) chrání určitou osobu, například při omylu, lsti nebo výhrůžce. Namítnout ji smí jen ona; dokud to neudělá, jednání platí, po námitce je neplatné od počátku.' },
    { q: 'Je pravda, že relativní neplatnost působí ex nunc a je třeba ji namítnout do 3 let?', a: 'Ne zcela. Po námitce je jednání neplatné <b>od počátku (ex tunc)</b>. Právo namítnout neplatnost se promlčuje obecně za 3 roky od chvíle, kdy oprávněný o důvodu věděl nebo vědět měl a mohl, nejpozději za 10 let. Promlčením se vada nezhojí, druhá strana ale může promlčení namítnout.' },
    { q: 'Jaký je rozdíl mezi konverzí, konvalidací a ratihabicí?', a: 'Konverze – neplatné jednání splňuje náležitosti jiného jednání, které by strany zřejmě chtěly, a platí jako ono. Konvalidace – odpadne důvod neplatnosti, jednání se stane platným. Ratihabice – dodatečné schválení jednání (např. když zástupce překročil své oprávnění).' },
    { q: 'Co je relativní neúčinnost a kdo se jí může domáhat?', a: 'Věřitel s vykonatelnou pohledávkou se může odpůrčí žalobou domáhat, aby soud určil, že právní jednání dlužníka, které zkracuje uspokojení jeho pohledávky, není vůči němu právně účinné (§ 589 an.). Jednání je mezi dlužníkem a třetí osobou platné.' },
    { q: 'Pepa a Franta uzavřeli ústně smlouvu o prodeji pozemku za 1 mil. Kč. Je smlouva platná?', a: 'Ne. Převod vlastnického práva k nemovité věci vyžaduje <b>písemnou formu</b> (§ 560) s projevy a podpisy obou na téže listině (§ 561). Vlastníkem by se Franta stal až vkladem do katastru. Vadu lze zhojit tím, že strany smlouvu dodatečně sepíšou (§ 582); samotné zaplacení ji nezhojí.' },
    { q: 'Anička uzavřela kupní smlouvu, protože ji prodávající ubezpečil, že auto nebylo havarováno. Auto však havarované bylo. Co s tím?', a: 'Šlo o omyl o rozhodující okolnosti vyvolaný druhou stranou (§ 583), tedy o <b>relativní neplatnost</b>. Anička ji musí namítnout, soud k ní sám nepřihlíží. Potom je smlouva neplatná od počátku a strany si vrátí plnění. Kdyby šlo jen o vedlejší okolnost, smlouva by platila a Anička by měla právo na přiměřenou náhradu. Jestliže ji ale prodávající oklamal úmyslně (lest), může neplatnost namítnout i kvůli vedlejší okolnosti (§ 584).' },
    { q: 'Smlouva o prodeji lidských orgánů – o jaký druh neplatnosti jde?', a: 'O <b>absolutní</b> neplatnost: jednání se zjevně příčí dobrým mravům a narušuje veřejný pořádek (§ 580, § 588). Soud k ní přihlédne i bez návrhu, může ji namítat kdokoli a nelze ji zhojit. Navíc je předmět nedovolený.' },
    { q: 'Jak jedná právnická osoba a jak je chráněna třetí osoba?', a: 'Jedná statutární orgán (člen může zastupovat ve všech záležitostech; u kolektivního orgánu každý člen samostatně, nestanoví-li zakladatelské jednání jinak); zaměstnanci v rozsahu obvyklém pro jejich funkci. Omezení vnitřním předpisem působí vůči třetí osobě, jen pokud o něm musela vědět (§ 166).' }
  ]
});
