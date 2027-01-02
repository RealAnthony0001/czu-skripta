registerTopic({
  id: 'pravni-vztahy', order: 5, sem: [2], icon: '🔗', title: 'Právní vztahy, subjekty a objekty', src: 'podklady', lec: [2], where: 'Přednáška 2 + Cvičení 2 (zpn_sem2, Dodamgoda A2)',
  summary: 'Pojem právního vztahu, jeho předpoklady a prvky (subjekt, objekt, obsah), členění právních skutečností, fyzické a právnické osoby, zastoupení a věci v právním smyslu.',
  vocab: [
    { w: 'Věřitel × dlužník', x: 'Věřitel má právo (pohledávku) žádat plnění; dlužník má povinnost (dluh) plnit.' },
    { w: 'Smlouva', x: 'Dohoda dvou či více stran, kterou vznikají práva a povinnosti (kupní, nájemní smlouva…).' },
    { w: 'Vlastnictví', x: 'Nejsilnější právo k věci: vlastník ji smí držet, užívat, nakládat s ní a vyloučit ostatní.' },
    { w: 'Katastr nemovitostí', x: 'Veřejný seznam pozemků a staveb s údaji o vlastnících; vlastnictví převáděné smlouvou se nabývá až zápisem do něj.' },
    { w: 'Veřejný rejstřík', x: 'Veřejně přístupný seznam firem, spolků a nadací (např. obchodní rejstřík); právnická osoba zpravidla vzniká zápisem do něj.' },
    { w: 'Zmocnitel × zmocněnec', x: 'Zmocnitel dává plnou moc; zmocněnec (zástupce) jedná jeho jménem.' },
    { w: 'Dobrá víra', s: 'Zastoupení', x: 'Přesvědčení, že jednám správně a bez vědomí o vadě (zákonem je dobrá víra chráněna).' },
    { w: 'Třetí osoba', x: 'Ten, kdo není stranou právního vztahu nebo smlouvy, ale může se jí dotknout.' }
  ],
  key: [
    '<b>Právní vztah = společenský vztah upravený právní normou.</b> Předpoklady: <b>právní norma + právní skutečnost</b>. Prvky: <b>subjekt, objekt, obsah</b>.',
    '<b>4 druhy právních skutečností:</b> právní jednání, protiprávní jednání (závislé na vůli) × právní událost, protiprávní stav (nezávislé na vůli). K tomu <b>konstitutivní rozhodnutí</b> orgánu.',
    '<b>Právní osobnost</b> (§ 15) = od narození do smrti, nelze se jí vzdát. <b>Svéprávnost</b> = způsobilost právně jednat; plná od <b>18 let</b>, výjimečně i před 18. rokem: přizná-li ji soud, nebo uzavřením manželství. <b>Omezit</b> ji lze jen soudem, zpravidla nejdéle na 3 roky (nelze-li čekat zlepšení, až na 5 let); úplně zbavit nelze.',
    '<b>Škoda způsobená dítětem</b>: do 13 let odpovídá hlavně ten, kdo zanedbal dohled; od 13 let dítě samo, bylo-li schopné své jednání ovládnout a posoudit následky.',
    '<b>Nezvěstnost</b> (§ 66) a <b>prohlášení za mrtvého</b> (§ 71 an.): rozhoduje soud na návrh. Nejdříve 5 let od konce roku, kdy byl člověk prohlášen za nezvěstného, bez prohlášení 7 let a u hromadného neštěstí 3 roky od konce roku poslední zprávy.',
    '<b>Právnická osoba</b> vzniká zpravidla zápisem do veřejného rejstříku (zřízená zákonem jeho účinností); typy: <b>korporace, fundace, ústavy</b>. Za PO jedná statutární orgán. Změnit se může <b>přeměnou</b>: fúzí, rozdělením nebo změnou právní formy; dluhy přitom nezaniknou.',
    '<b>Zastoupení:</b> smluvní (plná moc, <b>prokura</b> – jen podnikatel, nikdy PO), zákonné (rodiče, poručník) a opatrovnictví (jmenuje soud).',
    '<b>Věc (§ 489)</b> = vše, co je rozdílné od osoby a slouží potřebě lidí, i nehmotné (pohledávka). <b>Živé zvíře a lidské tělo nejsou věc.</b> Součást věci ≠ příslušenství.',
    'Obsah právního vztahu = práva a povinnosti (dát, konat, zdržet se, strpět); jsou vzájemně podmíněné.'
  ],
  sections: [
    { title: 'Právní vztah, předpoklady a prvky', blocks: [
      { t: 'p', x: 'Lidé mezi sebou mají mnoho vztahů, ale jen některé jsou právní. Přátelství právo neupravuje; půjčíš-li však kamarádovi peníze, vznikne vztah, ve kterém máš právo na jejich vrácení a on povinnost je vrátit. K jeho vzniku jsou potřeba dvě věci: pravidlo, které na situaci pamatuje, a událost, která pravidlo „spustí“. Při rozboru příkladu se proto vždy ptej, kdo jsou účastníci, čeho se vztah týká a jaká práva a povinnosti z něj plynou.' },
      { t: 'def', term: 'Právní vztah', x: 'Společenský vztah mezi nejméně dvěma konkrétně určenými subjekty, upravený právní normou.', items: ['účastníci jsou nositeli vzájemně spjatých subjektivních práv a povinností', 'veškeré vztahy mezi subjekty jsou společenské; teprve regulace právní normou z nich dělá právní'] },
      { t: 'tree', title: 'Předpoklady a prvky právního vztahu', root: { h: 'Právní vztah', kids: [
        { h: '2 předpoklady', kids: [
          { h: 'Právní norma', x: 'platná a účinná, vztah upravuje (např. OZ – převod nemovitosti)' },
          { h: 'Právní skutečnost', x: 'norma s ní spojuje vznik, změnu nebo zánik konkrétního vztahu' }
        ] },
        { h: '3 prvky (SOO)', kids: [
          { h: 'Subjekt', x: 'účastníci – fyzické a právnické osoby' },
          { h: 'Objekt', x: 'k čemu práva a povinnosti směřují – věci, práva, vynálezy, ochrana osobnosti' },
          { h: 'Obsah', x: 'práva a povinnosti (vzájemně podmíněné)' }
        ] }
      ] } },
      { t: 'svg', title: 'Právní vztah na příkladu převodu nemovitosti', x: ZPN.relationDiagram(), cap: 'Vlevo jsou dva předpoklady: norma a právní skutečnost, tady kupní smlouva a vklad do katastru. Z nich vznikne právní vztah vpravo a ten má tři prvky. Prodávající a kupující jsou subjekty, nemovitost je objekt a obsahem je povinnost převést vlastnictví a zaplatit cenu.' },
      { t: 'icons', title: 'Obsah vztahu: právo (oprávnění) + povinnost', items: [
        { i: '🎁', h: 'Dát' },
        { i: '🔨', h: 'Konat' },
        { i: '🚫', h: 'Zdržet se' },
        { i: '🤝', h: 'Strpět' }
      ] },
      { t: 'tip', x: 'Zapamatuj si: <b>SOO</b> = Subjekt, Objekt, Obsah. Předpoklady jsou dva: norma + skutečnost. Právu jedné strany odpovídá povinnost druhé.' },
      { t: 'ex', x: 'Převod nemovitosti: norma = občanský zákoník, skutečnost = uzavření kupní smlouvy (a zápis do katastru), subjekty = prodávající a kupující, objekt = nemovitost, obsah = povinnost předat a převést vlastnictví × povinnost zaplatit cenu.' }
    ] },
    { title: 'Právní skutečnosti a jejich členění', blocks: [
      { t: 'p', x: 'Samotný zákon nikomu konkrétní právo nedá, musí se něco stát. Právní skutečnost je právě taková událost, se kterou norma spojuje následek: podpis smlouvy, narození, škoda, uplynutí času. Třídí se podle dvou otázek – závisela na vůli člověka a byla v souladu s právem? Z odpovědi plynou různé následky: z dovoleného jednání vznikají práva a povinnosti, které si strany zvolily, z protiprávního povinnost nést následky.' },
      { t: 'def', term: 'Právní skutečnost', x: 'Okolnost právně významná – právní norma s ní spojuje vznik, změnu nebo zánik právního vztahu.', items: ['tj. subjektivních práv a právních povinností'] },
      { t: 'svg', title: 'Právní skutečnosti: vůle × soulad s právem', x: ZPN.factsDiagram(), cap: 'Řádek říká, zda skutečnost závisela na vůli člověka, sloupec, zda je v souladu s právem. Průsečík dává jeden ze čtyř druhů. Zvláštní skupinou je konstitutivní rozhodnutí soudu nebo úřadu.' },
      { t: 'tree', title: 'Čtyři druhy + konstitutivní rozhodnutí', root: { h: 'Právní skutečnosti', kids: [
        { h: 'Závislé na vůli (subjektivní)', kids: [
          { h: 'Právní jednání', x: 'projev vůle v souladu s právem + individuální právní akty; smlouva, výpověď, závěť, odvolání' },
          { h: 'Protiprávní jednání', x: 'v rozporu s právem, sankcionováno; trestný čin, přestupek, porušení smlouvy' },
          { h: 'Konstitutivní rozhodnutí', x: 'soudu či jiného orgánu zakládá, mění, ruší vztah; přikázání pohledávky, omezení svéprávnosti' }
        ] },
        { h: 'Nezávislé na vůli (objektivní)', kids: [
          { h: 'Právní událost', x: 'mimovolní, v souladu s právem; narození, smrt, čas (nárok na starobní důchod)' },
          { h: 'Protiprávní stav', x: 'mimovolní, v rozporu s právem, často objektivní odpovědnost; živelní pohroma, nemoc, pracovní úraz, havárie vodovodu' }
        ] }
      ] } },
      { t: 'def', term: 'Konstitutivní × deklaratorní rozhodnutí', x: 'Rozdíl je v tom, zda rozhodnutí něco nového vytváří, nebo jen potvrzuje, co už platilo.', items: ['<b>konstitutivní</b> tvoří: manželství trvá, dokud ho soud nerozvede, a teprve rozsudkem končí', '<b>deklaratorní</b> potvrzuje: soud určí, kdo je vlastníkem pozemku – vlastníkem byl už předtím, rozsudek jen odstranil spor'] },
      { t: 'ul', items: [
        '<b>Protiprávní jednání</b> může být konání i <b>opomenutí</b>; zaviněné (úmysl přímý/nepřímý, nedbalost) × nezaviněné.',
        'Právní události: <b>přirozené</b> (vichřice, narození) × <b>společenské</b> (hyperinflace); <b>předvídatelné</b> (zletilost) × <b>nepředvídatelné</b> (úder blesku). Zvláštní případy: <b>náhoda a vyšší moc</b>.',
        'Právní událost může být příčinou protiprávního stavu (prasklé potrubí → vytopené byty).',
        'Protiprávnost vylučuje <b>nutná obrana</b> a <b>krajní nouze</b>.',
        'Uplynutí času je právní událostí, jen pokud s ním norma spojuje následky (promlčení, prekluze, vydržení, dosažení věku).'
      ] },
      { t: 'warn', x: 'Záměna: <b>protiprávní jednání</b> (projev vůle, vědomé chování) × <b>protiprávní stav</b> (nezávislý na vůli). Smrt a narození jsou <b>právní události</b>, ne právní jednání. Rozhodnutí soudu je samostatný druh (konstitutivní), ne právní jednání účastníků.' }
    ] },
    { title: 'Fyzické osoby (subjekt)', blocks: [
      { t: 'p', x: 'Fyzická osoba je každý člověk a právo u ní rozlišuje, co může mít a co může sama udělat. Vlastnit dům může i novorozenec, ale prodat ho sám nemůže, protože nedokáže posoudit následky. Schopnost samostatně jednat proto přichází postupně s věkem a rozumovou vyspělostí. Omezit ji u dospělého smí jedině soud, a to jen v jeho zájmu a v nezbytném rozsahu. Za toho, kdo sám jednat nemůže, jedná zástupce.' },
      { t: 'versus', title: 'Způsobilosti fyzické osoby', x: 'Tři způsobilosti odpovídají na tři různé otázky. Právní osobnost: může člověk vůbec mít práva a povinnosti? Ano, každý od narození do smrti – i novorozenec může být vlastníkem nebo dědicem. Svéprávnost: může je sám vlastním jednáním získávat a zavazovat se? Plně zpravidla od 18 let; nezletilý jedná sám jen v záležitostech přiměřených svému věku, jinak za něj jednají rodiče. Deliktní způsobilost: odpovídá za škodu nebo protiprávní čin, který způsobil? U škody rozhoduje, zda byl schopen ovládnout své jednání a posoudit jeho následky; u dětí do 13 let platí zvláštní pravidla. Novorozenec tak má právní osobnost, ale není svéprávný ani deliktně způsobilý.', cols: [
        { h: 'Právní osobnost (§ 15 odst. 1)', items: ['způsobilost mít práva a povinnosti', 'od narození do smrti', 'nelze omezit, odejmout ani se jí vzdát', 'na počaté dítě se hledí jako na narozené, vyhovuje-li to jeho zájmům; nenarodí-li se živé, jako by nikdy nebylo (§ 25)'] },
        { h: 'Svéprávnost (§ 15 odst. 2)', items: ['způsobilost nabývat práva a zavazovat se vlastním právním jednáním', 'plná od 18 let (zletilost)', 'výjimečně už před 18. rokem: přizná-li ji soud (§ 37), nebo uzavřením manželství (§ 30)', 'nezletilý svéprávný k jednáním přiměřeným rozumové a volní vyspělosti'] },
        { h: 'Deliktní způsobilost', items: ['způsobilost nést odpovědnost za protiprávní jednání (škodu, delikt)', 'u škody rozhoduje schopnost ovládat jednání a posoudit následky (od 13 let)', 'dítě do 13 let: nejdřív se zkoumá dohled (§ 2920–2921)', 'slajdy uvádějí „15 let“ – to je věk trestní odpovědnosti, ne obecná občanskoprávní hranice'] }
      ] },
      { t: 'p', x: '<b>Počaté dítě</b> právo chrání ještě před narozením. Zemře-li otec dva měsíce před porodem, dítě po něm dědí, jako by už bylo na světě. Předpokládá se, že se narodilo živé. Kdyby se živé nenarodilo, hledí se na ně, jako by nikdy nebylo, a dědictví získají ostatní dědici (§ 25 OZ).' },
      { t: 'def', term: 'Plná svéprávnost před 18. rokem', x: 'Zákon zná i dnes dvě cesty, jak se člověk stane plně svéprávným ještě před zletilostí (§ 30 odst. 2 OZ).', items: ['<b>Přiznání soudem na návrh nezletilého</b> (§ 37): je mu aspoň 16 let, umí se sám živit a obstarat si své záležitosti a zákonný zástupce souhlasí – pak soud návrhu vyhoví', '<b>Jiné případy</b>: soud svéprávnost přizná, je-li to z vážných důvodů v zájmu nezletilého; navrhnout to může i zákonný zástupce, pokud nezletilý souhlasí', '<b>Uzavření manželství</b>: soud může výjimečně z důležitých důvodů povolit sňatek od 16 let (§ 672); svéprávnost zůstane i po rozvodu'] },
      { t: 'ex', x: 'Šestnáctiletá Jana bydlí sama, pracuje a platí si nájem. Navrhne soudu, aby jí přiznal svéprávnost, a rodiče s tím souhlasí. Soud jí vyhoví a Jana si od té chvíle může sama vzít třeba úvěr. Volit ale ještě nesmí, protože volební právo je vázané na věk 18 let.' },
      { t: 'p', x: '<b>Kdo zaplatí škodu, kterou způsobí dítě?</b> Malé dítě následky domyslet neumí, a proto zákon u dětí <b>do 13 let</b> nejdřív hledá toho, kdo měl dávat pozor. Nemusí to být rodič, může to být prarodič, učitel nebo vedoucí tábora. Kdo zanedbal náležitý dohled, ten škodu nahradí. <b>Od 13 let</b> už se zkoumá samo dítě: chápalo, co dělá, a dokázalo se ovládnout? Pak platí ono, a pokud navíc někdo zanedbal dohled, platí společně s ním (§ 2920–2921 OZ).' },
      { t: 'ex', x: 'Tři příklady škody způsobené dítětem:', items: ['<b>Šestiletý Tomáš</b> rozbije sousedovi okno, zatímco ho babička nechala bez dozoru házet kameny. Škodu hradí <b>babička</b>, protože zanedbala dohled. Rodiče neplatí jen proto, že jsou rodiče.', '<b>Šestiletý Tomáš</b> rozbije okno, i když babička dohled nezanedbala. Tomáš by platil jen výjimečně: kdyby šlo o čin povahy úmyslného trestného činu, nebo bylo-li by to spravedlivé podle majetku obou stran (například je dědicem velkého majetku). Není-li povinen Tomáš, může škodu nést rodič, který má a vykonává plnou rodičovskou odpovědnost, ale zase jen tehdy, je-li to podle majetkových poměrů spravedlivé. Jinak škoda zůstane sousedovi.', '<b>Čtrnáctiletá Ema</b> z legrace poškrábe cizí auto. Ví, co dělá, a umí se ovládnout, takže škodu hradí <b>sama</b>. Zanedbal-li někdo dohled, hradí ji s ní <b>společně a nerozdílně</b>: poškozený může celou částku chtít po kterémkoli z nich.'] },
      { t: 'nums', title: 'Věky a lhůty u fyzických osob', items: [
        { n: '18', u: 'let', x: 'plná svéprávnost (zletilost)' },
        { n: '16', u: 'let', x: 'od tohoto věku může nezletilý za podmínek § 37 získat svéprávnost u soudu' },
        { n: '15', u: 'let', x: 'trestní odpovědnost – ne občanskoprávní hranice' },
        { n: '13', u: 'let', x: 'od tohoto věku se u škody posuzuje vyspělost dítěte; u mladších nejdřív dohled' },
        { n: '3', u: 'roky', x: 'zpravidla nejdelší omezení svéprávnosti; zjevně trvalý stav až 5 let' },
        { n: '3 / 5 / 7', u: 'let', x: 'nejkratší doby pro prohlášení za mrtvého (podrobně na časové ose níže)' },
        { n: '25', u: 'let', x: 'zmizel před 18. rokem: ne před koncem roku, kdy by mu bylo 25' }
      ] },
      { t: 'ul', items: [
        'Právní osobnosti ani svéprávnosti se nikdo nemůže vzdát (ani zčásti) – takové vzdání se neplatí.',
        'Práva může mít a vykonávat jen osoba (fyzická nebo právnická); povinnost lze uložit jen osobě.',
        '<b>Osoba blízká</b> (§ 22): příbuzný v řadě přímé, sourozenec, manžel nebo partner; jiné osoby v poměru rodinném či obdobném, pokud by újmu druhého důvodně pociťovaly jako vlastní.',
        '<b>Změna pohlaví</b> (§ 29): za den změny se má den uvedený v potvrzení poskytovatele zdravotních služeb. Osobní a majetkové poměry zůstávají, manželství nebo registrované partnerství ale zaniká.'
      ] },
      { t: 'warn', x: 'Přednáška uvádí, že změna pohlaví nastává chirurgickým zákrokem při současném znemožnění reprodukční funkce. Tuto podmínku zrušil Ústavní soud (nález Pl. ÚS 52/23); od 1. 7. 2025 se pro úřední změnu operace nevyžaduje.' },
      { t: 'flow', title: 'Omezení svéprávnosti (§ 55 an.) – podmínky', steps: [
        { h: 'Vážná duševní porucha', x: 'ne jen přechodná; obtíže s dorozumíváním samy nestačí' },
        { h: 'Hrozí závažná újma', x: 'a nestačí mírnější opatření (nápomoc při rozhodování)' },
        { h: 'Rozhodne soud', x: 'člověka zhlédne a vymezí rozsah omezení' },
        { h: 'Určí dobu', x: 'dobu nutnou pro určitou záležitost, nebo nejdéle 3 roky; je-li zjevné, že se stav nezlepší, až 5 let' }
      ] },
      { t: 'law', ref: 'Omezení svéprávnosti (§ 55 an.)', x: 'Po uplynutí doby účinky zanikají – při zahájeném řízení o prodloužení trvají do nového rozhodnutí, nejdéle 1 rok. Při změně okolností soud rozhodnutí změní či zruší i bez návrhu. <b>Úplné zbavení svéprávnosti už neexistuje.</b>' },
      { t: 'p', x: 'Omezení nikdy neznamená, že člověk nesmí nic. <b>Běžné záležitosti každodenního života</b> si vyřizuje vždy sám (§ 64 OZ): koupí si oběd, jízdenku nebo noviny. Soud proto přesně napíše, co už samostatně nesmí, například uzavírat smlouvy nad 5 000 Kč nebo brát si půjčky. V ostatním jedná dál sám.' },
      { t: 'warn', x: 'Přednáška uvádí jen tříletou hranici. Zákon dovoluje omezení <b>až na 5 let</b>, pokud je zjevné, že se stav člověka do tří let nezlepší (§ 59 odst. 1 OZ), typicky u pokročilé demence.' },
      { t: 'ul', items: [
        '<b>Mírnější instituty:</b> nápomoc při rozhodování (§ 45 – asistent nejedná za člověka, jen mu pomáhá), zastoupení členem domácnosti, předběžné prohlášení, opatrovník.',
        'Opatrovníka soud jmenuje a vymezí mu rozsah práv a povinností (kdo je opatrovanec, viz zastoupení).'
      ] },
      { t: 'p', x: 'Když člověk zmizí, jeho blízcí nemohou řešit dědictví ani nové manželství, dokud není jasné, zda žije. Zákon proto nabízí dva kroky. <b>Prohlášení za nezvěstného</b> usnadní správu věcí, ke kterým by byl potřeba jeho souhlas. <b>Prohlášení za mrtvého</b> má stejné následky jako smrt: otevře se dědictví a zanikne manželství. Nic z toho nenastane samo uplynutím času. Vždy rozhoduje <b>soud na návrh</b> osoby, která na tom má právní zájem, a zkoumá, zda lze důvodně předpokládat, že člověk zemřel.' },
      { t: 'timeline', title: 'Nezvěstnost (§ 66) a domněnka smrti (§ 71 an.)', items: [
        { when: 'Zmizení', h: 'Nezvěstný', x: 'svéprávný člověk opustil bydliště, nepodal zprávu a není známo, kde je' },
        { when: 'Rozhodnutí soudu', h: 'Prohlášení za nezvěstného', x: 'soud uvede den účinků; navrátí-li se, prohlášení pozbývá účinků' },
        { when: '+3 roky od konce roku poslední zprávy', h: 'Hromadné neštěstí (§ 75)', x: 'člověk zmizel při události, která ohrozila život více lidí, např. při ztroskotání lodi' },
        { when: '+5 let od konce roku prohlášení', h: 'Už prohlášený nezvěstným (§ 73)', x: 'jen pokud se mezitím neobjeví zpráva, že žije' },
        { when: '+7 let od konce roku poslední zprávy', h: 'Nezvěstným neprohlášený (§ 74)', x: 'kdo zmizel před 18. rokem – ne před koncem roku, kdy by mu bylo 25' }
      ] },
      { t: 'ex', x: 'Petr odešel na horskou túru a naposledy se ozval v květnu 2020. Za nezvěstného ho nikdo prohlásit nedal. Sedm let se počítá od <b>konce roku 2020</b>, manželka tedy může dosáhnout prohlášení za mrtvého nejdříve po 31. 12. 2027. Kdyby zmizel při potopení trajektu, stačily by tři roky, tedy po 31. 12. 2023.' },
      { t: 'law', ref: 'Prohlášení za mrtvého (§ 71 a § 76)', x: 'Soud určí den, který se pokládá za den smrti. Ukáže-li se, že člověk žije, k prohlášení se nepřihlíží; zaniklé manželství se ale neobnoví.' },
      { t: 'icons', title: 'Osobnostní práva', items: [
        { i: '🛡️', h: 'Ochrana osobnosti (§ 81 an.)', x: 'chráněn život, důstojnost, zdraví, vážnost, čest, soukromí, projevy osobní povahy, příznivé ŽP; nárok na upuštění od zásahu a odstranění následků; přednost omluva, nestačí-li, peněžité zadostiučinění; po smrti osoby blízké' },
        { i: '📷', h: 'Podoba a soukromí', x: 'zachytit a šířit podobu jen se svolením; bez svolení nelze narušit soukromé prostory, sledovat život, pořizovat či šířit záznamy; svolení netřeba k výkonu a ochraně jiných práv' },
        { i: '🩺', h: 'Integrita (§ 91 an.)', x: 'zásah jen s informovaným souhlasem (povaha, následky, alternativy); písemně u odnětí neobnovitelné části těla, pokusu a zákroku nevyžadovaného zdravotním stavem (výjimka: kosmetické bez trvalých následků); souhlas se závažnou újmou se nepřihlíží, ledaže jde o záchranu života' },
        { i: '⚰️', h: 'Části těla a tělo po smrti', x: 's odňatou částí se nesmí zacházet nedůstojně; lze ji použít k zdravotnickým, výzkumným, vědeckým účelům se souhlasem; vlasy a obnovitelné části i za odměnu (věc movitá); o těle a pohřbu rozhoduje člověk, jinak manžel, děti, rodiče, sourozenci…, nakonec obec' },
        { i: '🏥', h: 'Zadržení ve zdravotnickém zařízení (§ 104–109)', x: 'zvláštní práva zadrženého – zásah do svobody, proto úprava v OZ' }
      ] }
    ] },
    { title: 'Právnické osoby (subjekt)', blocks: [
      { t: 'p', x: 'Právnická osoba je výtvor práva: zákon umožňuje, aby se na organizaci hledělo, jako by byla osobou. Má vlastní majetek, uzavírá smlouvy svým jménem a trvá, i když se její členové vymění. Praktický důsledek je velký – za dluhy společnosti odpovídá především společnost, ne automaticky lidé, kteří za ní stojí. Protože sama nemá vůli ani ruce, jednají za ni lidé v jejích orgánech.' },
      { t: 'def', term: 'Právnická osoba (§ 20)', x: 'Organizovaná jednotka, o níž zákon stanoví, že má právní osobnost (nebo jejíž právní osobnost uznává).', items: ['umělý útvar vytvořený právem, aby sloužil zájmům lidí – soukromým (běžná banka) nebo veřejným (ČNB)', 'právnickou osobou je i <b>stát</b> (§ 21)', 'PO veřejného práva se řídí hlavně zvláštními zákony (obce, ČNB, veřejné vysoké školy)'] },
      { t: 'tree', title: 'Typy právnických osob', root: { h: 'Právnická osoba', kids: [
        { h: 'Korporace (§ 210 an.)', x: 'základ = osobní složka, členové (corpus)', kids: [
          { h: 'Spolky' }, { h: 'Obchodní společnosti', x: 'a.s., s.r.o., k.s., v.o.s.' }, { h: 'Družstva' }, { h: 'Obce, kraje, komory' }
        ] },
        { h: 'Fundace (§ 303 an.)', x: 'základ = majetek k účelu (fundus), bez členů', kids: [
          { h: 'Nadace' }, { h: 'Nadační fondy' }
        ] },
        { h: 'Ústav (§ 402 an.)', x: 'osobní + majetková složka; bez členů, má zaměstnance; majetek méně chráněn než u fundace', kids: [
          { h: 'Veřejnoprávní ústavy' }, { h: 'Soukromé ústavy', x: 'např. sociální a zdravotní služby' }
        ] }
      ] } },
      { t: 'tip', x: 'Korporace = lidé (corpus), fundace = peníze/majetek (fundus), ústav = oboje propojené, ale bez členů.' },
      { t: 'flow', title: 'Životní cyklus právnické osoby', steps: [
        { h: 'Ustavení', x: 'zakladatelské jednání (písemně), zákon nebo rozhodnutí orgánu veřejné moci (OVM)' },
        { h: 'Vznik', x: 'zápis do veřejného rejstříku (některé ze zákona)' },
        { h: 'Činnost', x: 'jedná statutární orgán' },
        { h: 'Případná změna', x: 'přeměna: fúze, rozdělení, změna právní formy' },
        { h: 'Zrušení', x: 'zpravidla likvidace; při fúzi a rozštěpení bez ní, vše převezme nástupce' },
        { h: 'Zánik', x: 'výmaz z rejstříku' }
      ] },
      { t: 'ul', items: [
        '<b>Ustavení:</b> zakladatelským právním jednáním, zákonem, rozhodnutím orgánu veřejné moci nebo jiným způsobem podle zákona. Zakladatelské jednání (<b>písemná forma</b>) určí alespoň název, sídlo, předmět činnosti, statutární orgán a jeho první členy. Více zakladatelů: stanovy nebo smlouva.',
        '<b>Vznik:</b> zpravidla dnem <b>zápisu do veřejného rejstříku</b> (§ 126 odst. 1). Osoba zřízená přímo zákonem, například Česká televize, vzniká dnem jeho účinnosti nebo pozdějším dnem, který zákon určí. Další výjimky stanoví jednotlivé zákony.', '<b>Obecně prospěšné společnosti</b> (o.p.s.) nové už zakládat nelze. Ty dosavadní fungují dál podle starého zákona a mohou, ale nemusejí změnit formu na ústav, nadaci nebo nadační fond (§ 3050).',
        '<b>Jednání před vznikem</b> jménem PO: jednající je zavázán a oprávněn sám (více osob společně a nerozdílně); PO může účinky do <b>3 měsíců od vzniku</b> převzít.',
        '<b>Jednání:</b> statutární orgán má veškerou působnost, kterou nesvěří jinému orgánu (§ 163); člen může zastupovat PO ve všech záležitostech (§ 164). Kolektivní orgán – neurčí-li zakladatelské jednání jinak, zastupuje <b>každý člen samostatně</b>. Podpis: kdo za PO podepisuje, připojí k jejímu názvu svůj podpis, případně i údaj o funkci (§ 161).',
        '<b>Ochrana třetích osob</b> (§ 166): rozhoduje, jak se věc jeví veřejnosti; omezení vnitřním předpisem působí vůči třetí osobě jen tehdy, musela-li o něm vědět.',
        '<b>Zrušení:</b> právním jednáním, uplynutím doby, rozhodnutím orgánu veřejné moci, dosažením účelu, ze zákonných důvodů. Zpravidla následuje <b>likvidace</b> (ledaže celé jmění přechází na právního nástupce); neplyne-li z rozhodnutí, jak se ruší, platí, že <b>s likvidací</b>. Zánik vymazáním z rejstříku.'
      ] }
    ] },
    { title: 'Změna osoby: člověk a právnická osoba (doplněno)', blocks: [
      { t: 'p', x: 'Osoba nemusí mezi svým vznikem a zánikem zůstat stejná. Člověk se ožení, dospěje nebo změní jméno, firma se spojí s jinou nebo přejde na jinou právní formu. U každé změny se ptej na dvě věci: <b>je to pořád tatáž osoba</b> a <b>co se stane s jejími právy a dluhy</b>? Na tom záleží hlavně věřitelům, protože nikdo se nesmí zbavit dluhu jen tím, že se přejmenuje nebo přemění.' },
      { t: 'p', x: '<b>Člověk</b> je od narození do smrti stále tatáž osoba a jeho právní osobnost se nemění. Měnit se může jeho <b>svéprávnost</b> (dosáhne 18 let, soud mu ji dříve přizná, nebo ji dospělému omezí), <b>osobní stav</b> (sňatek, rozvod, osvojení), <b>jméno</b> a <b>bydliště</b>, případně úřední údaj o pohlaví. Dluhy i majetek mu přitom zůstávají: kdo si půjčil jako Nováková a po svatbě se jmenuje Dvořáková, musí peníze vrátit stejně.' },
      { t: 'def', term: 'Přeměna právnické osoby (§ 174 OZ)', x: 'Změna uspořádání právnické osoby, při které její práva a povinnosti nezmizí, ale pokračují dál.', items: ['<b>fúze</b>: nejméně dvě osoby se spojí v jednu', '<b>rozdělení</b>: jedna osoba se rozdělí nebo se z ní část oddělí', '<b>změna právní formy</b>: osoba zůstává, mění se jen její typ'] },
      { t: 'tree', title: 'Druhy přeměny', root: { h: 'Přeměna', kids: [
        { h: 'Fúze (§ 178)', kids: [
          { h: 'Sloučení', x: 'A + B → A; B zanikne a její práva i dluhy převezme A' },
          { h: 'Splynutí', x: 'A + B → C; obě zaniknou a nahradí je nová osoba C' }
        ] },
        { h: 'Rozdělení (§ 179)', kids: [
          { h: 'Rozštěpení', x: 'A → B + C; původní osoba zanikne' },
          { h: 'Odštěpení', x: 'A → A + B; původní osoba trvá a část majetku a dluhů přejde na jinou' }
        ] },
        { h: 'Změna právní formy (§ 183)', x: 'např. s.r.o. → a.s.; nikdo nezaniká, jde o tutéž osobu' }
      ] } },
      { t: 'p', x: 'Přeměna se liší od běžného zrušení firmy. Při <b>likvidaci</b> se majetek rozprodá, zaplatí se dluhy a firma skončí bez pokračovatele. Při <b>přeměně</b> žádná likvidace neprobíhá, protože všechno převezme nástupce, případně pokračuje tatáž osoba. Změnit právní formu jde jen tehdy, když to zákon dovoluje. Podrobná pravidla pro obchodní společnosti obsahuje zákon č. 125/2008 Sb., o přeměnách obchodních společností a družstev.' },
      { t: 'ex', x: 'Pekárna Klas s.r.o. dluží dodavateli mouky 200 000 Kč. Kdo bude platit?', items: ['<b>Sloučí se</b> s firmou Chléb a.s., která jako jediná zůstane: dluh přejde na Chléb a.s.', '<b>Splyne</b> s Chlebem a.s. v novou společnost Pečivo a.s.: dluh má Pečivo a.s.', '<b>Změní právní formu</b> na akciovou společnost: dlužníkem je stále Klas, jen jako a.s.', 'Dodavatel tedy o pohledávku v žádném z těchto případů nepřijde.'] },
      { t: 'warn', x: 'Změna společníka, jednatele, sídla nebo názvu <b>není přeměna</b>. Prodá-li majitel svůj podíl v s.r.o., společnost je pořád tatáž osoba se stejnými smlouvami i dluhy.' }
    ] },
    { title: 'Zastoupení a opatrovnictví', blocks: [
      { t: 'p', x: 'Ne všechno můžeme nebo chceme vyřídit sami. Zástupce jedná místo zastoupeného a následky jeho jednání dopadají přímo na zastoupeného, jako by jednal sám. Proto je důležité, odkud oprávnění pochází a jak daleko sahá: může ho dát zastoupený sám plnou mocí, zákon (rodiče za dítě), nebo soud. Kdo se zástupcem jedná, měl by si rozsah oprávnění ověřit, protože jeho překročení vyvolává otázku, kdo je vlastně vázán.' },
      { t: 'def', term: 'Zastoupení', x: 'Kdo je oprávněn právně jednat jménem jiného, je jeho zástupcem.', items: ['práva a povinnosti z jednání vznikají <b>přímo zastoupenému</b>', 'kdo má zájmy v rozporu se zájmy zastoupeného, zastupovat ho nesmí', 'výjimka: u smluvního zastoupení to jde, pokud zastoupený o rozporu věděl nebo musel vědět (§ 437)'] },
      { t: 'icons', title: 'Druhy zastoupení', items: [
        { i: '📝', h: 'Smluvní (plná moc)', x: 'strany se ujednají; zmocnitel vymezí rozsah' },
        { i: '🏢', h: 'Prokura', x: 'zvláštní smluvní zmocnění podnikatele' },
        { i: '👨‍👩‍👧', h: 'Zákonné', x: 'rodiče, poručník, opatrovník' },
        { i: '⚖️', h: 'Opatrovnictví', x: 'opatrovníka jmenuje soud' }
      ] },
      { t: 'versus', title: 'Plná moc × prokura', x: 'Obojí je smluvní zastoupení, liší se rozsahem a tím, kdo ho může udělit. Plnou moc může udělit kterákoli osoba a sama v ní vymezí, k čemu zástupce zmocňuje – třeba jen k podpisu jedné smlouvy. Prokuru smí udělit jen podnikatel zapsaný v obchodním rejstříku a jen fyzické osobě; její rozsah stanoví zákon a je velmi široký – prokurista smí činit všechna jednání při provozu závodu, jen nemovitost smí zcizit nebo zatížit, pokud je to výslovně uvedeno. Plná moc se tedy šije na míru, prokura je obecné zmocnění pro běžný chod firmy.', cols: [
        { h: 'Plná moc (smluvní)', items: ['uděluje zmocnitel; rozsah vymezí v plné moci', 'písemně, má-li platit pro víc než jedno určité jednání; i u jediného jednání musí mít stejnou zvláštní formu jako toto jednání (§ 441)', 'zmocnitel se nemůže vzdát práva odvolat', 'zanikne vykonáním jednání, odvoláním, výpovědí, smrtí (zánikem) zmocnitele či zmocněnce, ledaže ujednáno jinak', 'zmocnění PO – působnost statutárního orgánu'] },
        { h: 'Prokura (§ 450 an.)', items: ['uděluje podnikatel zapsaný v obchodním rejstříku prokuristovi', 'jednání při provozu závodu či pobočky (i ta, pro něž se jinak žádá zvláštní plná moc)', 'musí být výslovně označena jako prokura; nelze ji udělit právnické osobě, přenést ani udělit další prokuru', 'zcizit či zatížit nemovitost jen výslovně', 'podpis: firma + podpis + dodatek „prokura“; zaniká převodem či pachtem závodu, smrtí podnikatele nezaniká'] }
      ] },
      { t: 'ul', items: [
        '<b>Zákonné zastoupení:</b> rodiče, poručník, opatrovník. Zástupce nemůže jednat o vzniku a zániku manželství, výkonu rodičovských práv, pořízení pro případ smrti a vydědění. Při <b>střetu zájmů</b> jmenuje soud <b>kolizního opatrovníka</b>. Běžná správa jmění náleží zástupci, ostatní záležitosti schvaluje soud. Odměnu za zastoupení nelze požadovat (za správu jmění ji soud může přiznat).',
        '<b>Opatrovnictví:</b> opatrovníka jmenuje <b>soud</b> a vymezí jeho práva (omezený ve svéprávnosti, nezvěstný, neznámý účastník jednání, osoba s obtížemi při správě jmění). Soud jmenuje osobu navrženou opatrovancem, jinak příbuzného/blízkého, jinak jinou vhodnou osobu či veřejného opatrovníka. Opatrovník dbá o zdraví, názory a přání opatrovance. Opatrovnictví PO – soud jmenuje, má-li PO obtíže (obnova činnosti statutárního orgánu).'
      ] },
      { t: 'p', x: '<b>Formu plné moci</b> si pamatuj takhle: na vyzvednutí jednoho balíku stačí ústní dohoda, trvalé zastupování ve více věcech už musí být písemně. Vyžaduje-li zákon pro samotné jednání zvláštní formu, musí ji mít i plná moc: kdo za tebe podepisuje kupní smlouvu na byt, potřebuje plnou moc písemnou. Je-li pro jednání nutný notářský zápis (veřejná listina), stačí písemná plná moc s úředně ověřeným podpisem.' },
      { t: 'p', x: '<b>Co když zástupce udělá něco, k čemu oprávnění nemá?</b> Rozliš dvě situace, protože mlčení zastoupeného v nich znamená opak. Buď dotyčný plnou moc <b>nikdy nedostal</b>, nebo ji má, ale <b>překročil</b> ji. V prvním případě nemá zastoupený s jednáním nic společného, dokud ho sám neschválí. Ve druhém si zástupce vybral sám, a proto se musí ozvat, když s překročením nesouhlasí.' },
      { t: 'versus', title: 'Jednání bez oprávnění × překročení plné moci', x: 'Rozhoduje, zda zastoupený zástupce vůbec zmocnil. Nezmocněný člověk ho svým jednáním nezaváže a zastoupený nemusí nic dělat. Kdo však dal plnou moc a dozví se, že ji zmocněnec překročil, nesmí vyčkávat: neohlásí-li bez zbytečného odkladu druhé straně nesouhlas, platí, že jednání schválil. Chrání se tím protistrana, která viděla skutečnou plnou moc. Ochrana jí nenáleží, mohla-li bez pochybností poznat, že zmocněnec své oprávnění zjevně překračuje.', cols: [
        { h: 'Bez oprávnění (§ 440)', items: ['Plná moc: nikdy nebyla udělena', 'Mlčení zastoupeného: jednání ho nezavazuje', 'Aby ho zavázalo: musí ho bez zbytečného odkladu schválit', 'Neschválí-li: zavázán je ten, kdo jednal; protistrana v dobré víře může chtít splnění nebo náhradu škody'] },
        { h: 'Překročení plné moci (§ 446)', items: ['Plná moc: existuje, ale zástupce šel za její hranici', 'Mlčení zastoupeného: platí, že překročení schválil', 'Aby ho nezavázalo: musí druhé straně bez zbytečného odkladu oznámit nesouhlas', 'Ohlásí-li nesouhlas: zavázán je zástupce; zjevné překročení zastoupeného nezaváže ani mlčením'] }
      ] },
      { t: 'ex', x: 'Novák dá Pepovi plnou moc ke koupi auta do 200 000 Kč a Pepa podepíše koupi za 220 000 Kč.', items: ['Novák se o tom dozví a <b>mlčí</b>: platí, že koupi schválil, a musí zaplatit 220 000 Kč.', 'Novák prodejci <b>hned napíše</b>, že nesouhlasí: smlouva ho nezavazuje a prodejce se může obrátit na Pepu.', 'Byla-li hranice 200 000 Kč napsaná v plné moci, kterou prodejce četl, věděl, že ji Pepa překračuje, a Nováka smlouva bez schválení nezavazuje.'] },
      { t: 'ul', items: [
        'Více zástupců pro tutéž věc: má se za to, že každý jedná samostatně. Dalšího zástupce lze pověřit jen ujednáním nebo při nutné potřebě (odpovědnost za výběr).',
        'Kdo vlastní vinou vyvolá u třetí osoby domněnku o udělení plné moci, nemůže se dovolat nedostatku zmocnění, pokud byla třetí osoba v dobré víře a mohla rozumně předpokládat, že zmocnění existuje (§ 444).'
      ] }
    ] },
    { title: 'Objekt právního vztahu – věci', blocks: [
      { t: 'p', x: 'Každý právní vztah směřuje k určitému předmětu – k tomu, čeho se práva a povinnosti stran týkají. V majetkových vztazích je nejčastějším objektem věc, kterou občanský zákoník vymezuje podstatně šířeji než běžná řeč.' },
      { t: 'def', term: 'Věc v právním smyslu (§ 489)', x: 'Vše, co je rozdílné od osoby a slouží potřebě lidí.' },
      { t: 'versus', title: 'Věc × není věc', x: 'Občanský zákoník chápe věc velmi široce: věcí je vše, co je odlišné od člověka a slouží potřebě lidí – nejen hmotné předměty, ale i práva. Hmotná věc musí být navíc ovladatelná a samostatná: židle ano, mrak nebo Měsíc ne. Nehmotnou věcí jsou práva, jejichž povaha to připouští, například pohledávka, kterou lze prodat. Zákon však výslovně vyjímá lidské tělo a jeho části a živé zvíře, které je smysly nadanou živou bytostí. Na zvířata se pravidla o věcech použijí jen obdobně a jen tehdy, pokud to jejich povaha připouští – psa tedy koupit lze, ale zacházet s ním jako s předmětem ne.', cols: [
        { h: 'Věc – znaky', items: ['odlišnost od osoby', 'užitečnost', 'ovladatelnost a samostatnost (jen u věci hmotné, § 496)'] },
        { h: 'Věcí není', items: ['<b>lidské tělo a jeho části</b>, ani po oddělení (§ 493); výjimka: na vlasy a podobné části, které dorůstají a lze je odejmout bezbolestně, se hledí jako na movitou věc (§ 112)', '<b>živé zvíře</b> (§ 494) – smysly nadaná živá bytost; ustanovení o věcech se užijí obdobně, připouští-li to povaha', 'objektem právního vztahu přesto může být i to, co věcí není, např. čest a soukromí'] }
      ] },
      { t: 'tree', title: 'Členění věcí', root: { h: 'Věci', kids: [
        { h: 'Hmotné × nehmotné', kids: [
          { h: 'Hmotná', x: 'ovladatelná část vnějšího světa jako samostatný předmět (židle, pozemek)' },
          { h: 'Nehmotná', x: 'práva (věcná i obligační), zaknihované cenné papíry, investiční nástroje, obchodní tajemství' }
        ] },
        { h: 'Nemovité (§ 498)', kids: [
          { h: 'Pozemky' }, { h: 'Podzemní stavby se samostatným účelovým určením', x: 'tubus metra, vinný sklep, hrobka' }, { h: 'Věcná práva k nim', x: 'věcné břemeno, zástavní právo' }, { h: 'Co za nemovité prohlásí zákon', x: 'právo stavby (§ 1242), jednotka = byt spojený s podílem na společných částech domu (§ 1159)' }
        ] },
        { h: 'Movité', x: 'všechno ostatní' }
      ] } },
      { t: 'p', x: 'Některé věci zákon ze součástí pozemku vyjímá, například vodovod vedoucí přes desítky pozemků. Taková věc je sama nemovitá jen tehdy, <b>nelze-li ji přenést bez porušení její podstaty</b> (§ 498 odst. 1). Nemovité zůstávají i starší stavby, které mají jiného vlastníka než pozemek: z doby před rokem 2014 takových zbylo dost a součástí pozemku se stanou, až budou obojí patřit téže osobě.' },
      { t: 'versus', title: 'Součást věci × příslušenství', x: 'Obojí souvisí s hlavní věcí, ale jinak pevně. Součást k věci patří natolik, že ji nelze oddělit, aniž by se věc znehodnotila – jako okno domu. Sama o sobě věcí není, nelze s ní samostatně nakládat a vždy sdílí osud celku. Příslušenství je samostatná věc, kterou vlastník určil k tomu, aby se s věcí hlavní trvale užívala – ovladač k televizi nebo technický průkaz k autu. Zákon předpokládá, že při prodeji hlavní věci jde příslušenství s ní, ale jde jen o vyvratitelnou domněnku, takže se strany mohou dohodnout jinak.', cols: [
        { h: 'Součást věci (§ 505)', items: ['vše, co k věci podle povahy náleží a nelze oddělit bez hospodářského, estetického či jiného znehodnocení', 'není samostatnou věcí', 'nelze s ní samostatně nakládat', 'příklad: okno domu'] },
        { h: 'Příslušenství (§ 510)', items: ['samostatná vedlejší věc vlastníka u věci hlavní, užívaná trvale společně s ní (funkční vazba + vůle vlastníka)', 'vyvratitelná domněnka, že sdílí právní osud věci hlavní', 'dočasné odnětí povahu neruší', 'příklad: ovladač k televizi, technický průkaz'] }
      ] },
      { t: 'versus', title: 'Plody × užitky', x: 'Plody i užitky jsou to, co věc „vynáší“, liší se původem. Plody věc dává ze své přirozené povahy – strom ovoce, zvíře mládě, pole úrodu. Užitky věc poskytuje pravidelně ze své právní povahy – úroky z peněz nebo dividendy z akcií. Plody zpravidla patří vlastníkovi věci, která je přinesla.', cols: [
        { h: 'Plody', items: ['co věc poskytuje ze své přirozené povahy', 'ovoce, mláďata, úroda'] },
        { h: 'Užitky', items: ['co věc pravidelně poskytuje ze své právní povahy', 'úroky, dividenda'] }
      ] },
      { t: 'p', x: 'Vlastník plodonosné věci je zpravidla vlastníkem plodů.' },
      { t: 'law', ref: 'Součást pozemku (§ 506–509)', x: 'Součástí pozemku je prostor nad i pod povrchem, stavba zřízená na pozemku (obnovena zásada <b>superficies solo cedit</b> – „stavba následuje pozemek“), rostlinstvo, objekty zapuštěné do pozemku. <b>Výjimky:</b> dočasná stavba (§ 506 odst. 1), stroj podle výhrady vlastnictví zapsané v katastru (§ 508), inženýrské sítě (§ 509).' },
      { t: 'warn', x: 'Podle OZ je <b>stavba zpravidla součástí pozemku</b> a není samostatnou nemovitostí (na rozdíl od staré úpravy). Samostatnou nemovitou věcí je například právo stavby, jednotka, podzemní stavba se samostatným účelem nebo starší stavba na cizím pozemku.' }
    ] }
  ],
  mistakes: [
    'Zaměnit <b>právní osobnost</b> (od narození, nelze omezit) a <b>svéprávnost</b> (plná od 18 let, lze omezit soudem). Svéprávnosti nelze člověka zbavit – jen ji omezit, zpravidla nejdéle na 3 roky, výjimečně na 5.',
    'Tvrdit, že škodu za dítě platí vždy rodiče – do 13 let platí ten, kdo zanedbal dohled (třeba učitel nebo babička), rodič bez zanedbání jen výjimečně, je-li to spravedlivé.',
    'Tvrdit, že 15 let je deliktní způsobilost podle občanského práva – 15 let je věková hranice trestní odpovědnosti; v občanském právu rozhoduje od 13 let schopnost ovládnout se a posoudit následky, u mladších dětí nejdřív dohled.',
    'Zaměnit <b>protiprávní jednání</b> (projev vůle) a <b>protiprávní stav</b> (živelní pohroma, pracovní úraz – bez vůle).',
    'Tvrdit, že prokuru lze udělit právnické osobě – <b>nelze</b>; uděluje ji jen podnikatel zapsaný v obchodním rejstříku a musí být výslovně označena.',
    'Považovat zvíře za věc – živé zvíře věcí <b>není</b> (§ 494), jen se na ně obdobně užijí ustanovení o věcech; lidské tělo a jeho části také ne (výjimka: odstřižené vlasy a podobné dorůstající části).',
    'Zaměnit <b>součást věci</b> (není samostatná věc, nelze s ní nakládat zvlášť) a <b>příslušenství</b> (samostatná věc, sdílí osud věci hlavní jen jako domněnka).',
    'Zaměnit korporaci a fundaci: korporace = členové (spolek, s.r.o.), fundace = majetek (nadace).',
    'Považovat za vznik PO už podpis zakladatelské listiny – zapisovaná osoba vzniká až <b>zápisem do veřejného rejstříku</b> a kdo za ni jednal předtím, je zavázán sám. Výjimkou jsou hlavně osoby zřízené zákonem.'
  ],
  qa: [
    { q: 'Co je právní vztah a jaké jsou jeho předpoklady a prvky?', a: 'Společenský vztah upravený právní normou. Předpoklady: <b>právní norma</b> a <b>právní skutečnost</b>, s níž se spojuje vznik, změna nebo zánik vztahu. Prvky: <b>subjekt</b> (osoby), <b>objekt</b> (věci, práva…), <b>obsah</b> (práva a povinnosti – dát, konat, zdržet se, strpět).' },
    { q: 'Rozdělte právní skutečnosti a uveďte příklady.', a: 'Závislé na vůli: <b>právní jednání</b> (smlouva, výpověď, závěť), <b>protiprávní jednání</b> (trestný čin, porušení smlouvy), konstitutivní rozhodnutí (přikázání pohledávky). Nezávislé na vůli: <b>právní událost</b> (narození, smrt, čas), <b>protiprávní stav</b> (živelní pohroma, pracovní úraz).' },
    { q: 'Jaký je rozdíl mezi právní osobností a svéprávností?', a: '<b>Právní osobnost</b> je způsobilost mít práva a povinnosti – od narození do smrti, nelze ji omezit ani se jí vzdát. <b>Svéprávnost</b> je způsobilost právně jednat – plná od 18 let, výjimečně už dříve: přizná-li ji soud (§ 37 OZ), nebo uzavřením manželství; lze ji omezit rozhodnutím soudu.' },
    { q: 'Za jakých podmínek lze omezit svéprávnost?', a: 'Jen rozhodnutím <b>soudu</b>, v zájmu člověka, po jeho zhlédnutí, při vážné nepřechodné duševní poruše, hrozí-li závažná újma a nestačí mírnější opatření (např. nápomoc při rozhodování). Rozsah soud vymezí; doba zpravidla nejdéle <b>3 roky</b>; je-li zjevné, že se stav nezlepší, až <b>5 let</b> (lze rozhodnout znovu). Běžné záležitosti každodenního života vyřizuje člověk vždy sám. Úplné zbavení svéprávnosti není možné.' },
    { q: 'Kazuistika: Šestiletý Tomáš rozbije sousedovi okno. Kdo nahradí škodu?', a: 'Nejdřív se zkoumá dohled: škodu nahradí ten, kdo nad Tomášem <b>zanedbal náležitý dohled</b> (§ 2920 odst. 3 OZ), ať je to rodič, babička, nebo učitel. Nebyl-li dohled zanedbán, hradí Tomáš jen při činu povahy úmyslného trestného činu nebo je-li to spravedlivé podle majetku jeho a poškozeného. Není-li povinen, může za stejné podmínky spravedlnosti platit rodič s plnou rodičovskou odpovědností (§ 2921 odst. 2).' },
    { q: 'Kazuistika: Čtrnáctiletá Ema úmyslně poškrábe cizí auto. Platí ona, nebo rodiče?', a: 'Ema už dovršila 13 let, proto se zkoumá, zda dokázala své jednání ovládnout a posoudit následky. U takového jednání zpravidla ano, škodu tedy hradí <b>sama</b>. Zanedbal-li někdo nad ní dohled, hradí ji s ní společně a nerozdílně (§ 2921 odst. 1 OZ).' },
    { q: 'Kdy lze prohlásit člověka za mrtvého?', a: 'Soud na návrh osoby s právním zájmem a určí den smrti. Po prohlášení za nezvěstného nejdříve po <b>5 letech</b> od konce roku prohlášení; bez prohlášení za nezvěstného nejdříve po <b>7 letech</b> od konce roku poslední zprávy o životě; u hromadného neštěstí po <b>3 letech</b> od konce roku poslední zprávy; u osoby nezvěstné před 18. rokem ne před koncem roku, v němž by dovršila 25 let.' },
    { q: 'Jak vzniká právnická osoba a kdo za ni jedná?', a: 'Ustavením zakladatelským právním jednáním (písemně), zákonem nebo rozhodnutím orgánu veřejné moci; vzniká zpravidla dnem <b>zápisu do veřejného rejstříku</b>, osoba zřízená zákonem dnem jeho účinnosti, není-li určen den pozdější. Jedná <b>statutární orgán</b>; u kolektivního orgánu každý člen samostatně, neurčí-li zakladatelské jednání jinak. Při podpisu se k názvu PO připojí podpis, popřípadě i údaj o funkci.' },
    { q: 'Jak se může změnit fyzická a právnická osoba?', a: '<b>Člověk</b> je od narození do smrti stále tatáž osoba; mění se jeho svéprávnost (zletilost, přiznání nebo omezení soudem), osobní stav, jméno nebo bydliště. <b>Právnická osoba</b> se mění přeměnou (§ 174 OZ): <b>fúzí</b> (sloučení, splynutí), <b>rozdělením</b> (rozštěpení, odštěpení) nebo <b>změnou právní formy</b>, při které osoba nezaniká. Práva a dluhy přecházejí na nástupce, nebo zůstávají téže osobě.' },
    { q: 'Kazuistika: Firma A dluží peníze firmě B a pak se sloučí s firmou C, která jako jediná zůstane. Zanikl dluh?', a: 'Ne. Při sloučení zaniká firma A, ale její práva a povinnosti přecházejí na nástupnickou firmu C (§ 178 odst. 2 OZ). Firma B proto požaduje zaplacení po firmě C.' },
    { q: 'Rozlište korporaci, fundaci a ústav.', a: '<b>Korporace</b> – základem členové (spolek, obchodní společnost, družstvo). <b>Fundace</b> – základem majetek určený k účelu (nadace, nadační fond). <b>Ústav</b> – spojení osobní a majetkové složky, nemá členy, ale zaměstnance.' },
    { q: 'Co je prokura a komu ji lze udělit?', a: 'Zvláštní druh zmocnění: <b>podnikatel zapsaný v obchodním rejstříku</b> zmocní prokuristu k jednáním při provozu závodu či pobočky (i k těm, pro něž je jinak třeba zvláštní plná moc). Musí být výslovně označena jako prokura; nelze ji udělit právnické osobě, přenést ani substituovat; zcizení či zatížení nemovitosti jen je-li výslovně uvedeno.' },
    { q: 'Pepa, zástupce bez plné moci pro koupi auta, koupil auto za firmu Novák. Zavazuje to Nováka?', a: 'Ne, pokud Novák jednání <b>bez zbytečného odkladu neschválí</b> (§ 440 OZ). Jinak je zavázán sám Pepa a prodejce v dobré víře po něm může chtít splnění nebo náhradu škody. Výjimka: vyvolal-li Novák vlastní vinou dojem, že Pepu zmocnil, a prodejce tomu rozumně věřil, nemůže se bránit tím, že plná moc neexistuje (§ 444).' },
    { q: 'Jak by se odpověď změnila, kdyby Pepa plnou moc měl, ale překročil ji?', a: 'Novák pak nesmí mlčet. Neoznámí-li prodejci bez zbytečného odkladu nesouhlas, platí, že překročení <b>schválil</b>, a smlouva ho zavazuje (§ 446 OZ). Neplatí to, jen když prodejce mohl bez pochybností poznat, že Pepa oprávnění zjevně překračuje.' },
    { q: 'Co je věc v právním smyslu a co věcí není?', a: 'Vše, co je rozdílné od osoby a slouží potřebě lidí (§ 489), hmotné i nehmotné. Věcí není <b>lidské tělo a jeho části</b> (§ 493; na vlasy a podobné dorůstající části se ale hledí jako na movitou věc, § 112) ani <b>živé zvíře</b> (§ 494 – obdobně se použijí ustanovení o věcech, připouští-li to povaha).' },
    { q: 'Rozlište součást věci a příslušenství. Uveďte příklady.', a: '<b>Součást</b> (§ 505): vše, co k věci patří a nelze to oddělit bez znehodnocení – <b>není samostatnou věcí</b> (okno domu). <b>Příslušenství</b> (§ 510): samostatná vedlejší věc, kterou vlastník trvale užívá společně s hlavní věcí (ovladač k televizi, technický průkaz); vyvratitelná domněnka, že sdílí osud věci hlavní; dočasné odnětí povahu neruší.' },
    { q: 'Jaké věci jsou podle OZ nemovité? Je stavba samostatnou nemovitostí?', a: 'Pozemky, podzemní stavby se samostatným účelovým určením, věcná práva k nim, právo stavby, jednotka (byt s podílem na společných částech) a věci, které zákon ze součástí pozemku vyjímá, pokud je nelze přenést bez porušení podstaty. Obecně je <b>stavba součástí pozemku</b> (superficies solo cedit), výjimky: dočasné stavby, inženýrské sítě, stroje s výhradou vlastnictví zapsané v katastru.' },
    { q: 'Pepa vyfotil na ulici Aničku a fotku zveřejnil na webu bez jejího souhlasu. Je to v pořádku?', a: 'Ne. Zachytit podobu člověka tak, že je možné určit totožnost, i ji rozšiřovat, lze jen s jeho <b>svolením</b> (ochrana osobnosti, podoby a soukromí). Anička se může domáhat upuštění od zásahu a odstranění následků, případně zadostiučinění (omluva, popř. peněžité). Výjimkou je zákonný důvod nebo výkon a ochrana jiných práv.' }
  ]
});
