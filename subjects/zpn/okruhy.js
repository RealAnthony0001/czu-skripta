// Okruhy ke zkoušce (podle „Otázky studenti -zkouska“): text se nekopíruje, vkládají se sekce témat.
// parts[].from / see = [id tématu, začátek názvu sekce]; from se zobrazí celá (smí být ve více okruzích), see je jen odkaz na související sekci.
// qa = { id tématu: [začátky otázek] }. Odkazy kontroluje `node tools/okruhy.js`.
window.OKRUHY = [
  { id: '1', title: 'Právo a jeho význam ve společnosti',
    plan: ['Začni smyslem: k čemu společnost právo potřebuje a čím se liší od morálky.', 'Rozliš objektivní a subjektivní právo a vymez právní řád.', 'Vyjmenuj prameny práva a řekni, které platí v ČR.', 'Seřaď předpisy podle právní síly a ukaž, co se stane, když si odporují.', 'Popiš ústavní pořádek: Ústava určuje stát a jeho moci, Listina práva lidí.', 'Zakonči dualismem: soukromé × veřejné právo na jednom příkladu.'],
    parts: [
      { h: 'Význam práva', from: [['pravo-system', 'Co je právo a jaký má význam'], ['pravo-system', 'Pojem a historie práva']] },
      { h: 'Právní řád a stupně právní síly', from: [['pravo-system', 'Právní řád ČR']] },
      { h: 'Prameny práva', from: [['pravo-system', 'Prameny práva']], see: [['pravo-system', 'Mezinárodní právo a právo EU']] },
      { h: 'Ústavní pořádek a Ústava České republiky', from: [['ustavni-pravo', 'Ústavní právo a Ústava ČR']], see: [['ustavni-pravo', 'Moc zákonodárná'], ['ustavni-pravo', 'Moc výkonná'], ['ustavni-pravo', 'Moc soudní'], ['ustavni-pravo', 'NKÚ']] },
      { h: 'Listina základních práv a svobod', from: [['ustavni-pravo', 'Listina základních práv']] },
      { h: 'Právní dualismus', from: [['pravo-system', 'Dualismus práva']] }
    ],
    qa: { 'pravo-system': ['Jaký význam má právo', 'Vymezte objektivní', 'Čím se liší soukromé', 'Vysvětlete absolutní', 'Jaké jsou základní prameny', 'Vyjmenujte předpisy', 'Dvě normy si odporují', 'Kazuistika: Obec vydala'] } },
  { id: '2', title: 'Právní normy',
    plan: ['Vymez právní normu a její čtyři znaky.', 'Na jedné větě zákona ukaž hypotézu, dispozici a sankci.', 'Rozliš kogentní a dispozitivní normy – kdy se lze odchýlit.', 'Vysvětli platnost a účinnost; řekni, kde a v jaké formě se předpisy vyhlašují.', 'Přidej působnost normy a co dělat, když přímé pravidlo chybí (analogie).', 'Zakonči zásadami, na kterých stojí soukromé právo.'],
    parts: [
      { h: 'Pojem, struktura a druhy norem', from: [['pravni-normy', 'Pojem, mody'], ['pravni-normy', 'Struktura právní normy'], ['pravni-normy', 'Druhy právních norem'], ['pravni-normy', 'Působnost']] },
      { h: 'Publikace, forma, platnost a účinnost předpisů', from: [['pravni-normy', 'Platnost, účinnost'], ['jak-vypada-zakon', 'Členění'], ['jak-vypada-zakon', 'Jak se zákon cituje']], see: [['jak-vypada-zakon', 'Zákon od hlavičky'], ['ustavni-pravo', 'Moc zákonodárná']] },
      { h: 'Použití normy v praxi', from: [['pravni-normy', 'Aplikace, analogie']] },
      { h: 'Zásady soukromého práva', from: [['obcanske-pravo', 'Zásady soukromého práva']], see: [['smlouvy', 'Zásady smluvního práva']] }
    ],
    qa: { 'pravni-normy': ['Co je právní norma', 'Popište strukturu', 'Určete hypotézu, dispozici a sankci: „Kdo', 'Rozdíl mezi kogentní', 'Jaké jsou roviny', 'Rozdíl mezi platností', 'Kde a jak se publikují', 'Kazuistika: Pro vzniklou'], 'obcanske-pravo': ['Jaké jsou základní zásady NOZ'] } },
  { id: '3', title: 'Občanský zákoník',
    plan: ['Představ zákon: č. 89/2012 Sb., účinný od 1. 1. 2014, základ soukromého práva.', 'Řekni, proč vznikl a co nahradil.', 'Projdi pět částí a ke každé přidej jeden příklad obsahu.', 'Vysvětli hlavní zásady, nejdřív autonomii vůle a poctivost.', 'Doplň vztah ke zvláštním zákonům, například k zákonu o obchodních korporacích.'],
    parts: [
      { h: 'Obecné informace, struktura a části úpravy', from: [['obcanske-pravo', 'Cíle, struktura']] },
      { h: 'Principy', from: [['obcanske-pravo', 'Zásady soukromého práva']] },
      { h: 'Nové pojmy', from: [['obcanske-pravo', 'Nové pojmy NOZ']] }
    ],
    qa: { 'obcanske-pravo': ['Co je NOZ', 'Jaké jsou cíle', 'Jak je NOZ strukturován', 'Které předpisy', 'Jaké jsou základní zásady', 'Co říká § 4', 'Pepa má na pozemku'] } },
  { id: '4', title: 'Osoby v právním smyslu',
    plan: ['Rozděl osoby na fyzické a právnické.', 'Odliš právní osobnost (mít práva) od svéprávnosti (sám jednat).', 'U člověka popiš vznik, omezení svéprávnosti a zánik včetně prohlášení za mrtvého.', 'U právnické osoby popiš založení × vznik, přeměnu a zrušení × zánik.', 'Vysvětli, kdo jedná za koho: statutární orgán, zástupce, prokurista, opatrovník.'],
    parts: [
      { h: 'Dělení osob, právní osobnost a svéprávnost', from: [['pravni-vztahy', 'Fyzické osoby'], ['pravni-vztahy', 'Právnické osoby']] },
      { h: 'Vznik, změna a zánik osoby', from: [['pravni-vztahy', 'Změna osoby']], see: [['obchodni-korporace', 'Založení a vznik']] },
      { h: 'Jednání za osobu', from: [['pravni-vztahy', 'Zastoupení a opatrovnictví'], ['pravni-jednani', 'Jednání fyzické a právnické']] }
    ],
    qa: { 'pravni-vztahy': ['Jaký je rozdíl mezi právní osobností', 'Za jakých podmínek lze omezit', 'Kdy lze prohlásit', 'Jak vzniká právnická', 'Jak se může změnit', 'Kazuistika: Firma A', 'Rozlište korporaci', 'Co je prokura', 'Pepa, zástupce'], 'pravni-jednani': ['Jak jedná právnická'] } },
  { id: '5', title: 'Právní skutečnosti',
    plan: ['Definuj právní skutečnost: okolnost, se kterou právo spojuje následek.', 'Rozděl ji podle vůle a podle souladu s právem na čtyři druhy.', 'U právního jednání vysvětli náležitosti vůle a formu.', 'Rozliš zdánlivé, absolutně neplatné a relativně neplatné jednání.', 'Přejdi k času: doba × lhůta a jak se lhůta počítá.', 'Zakonči rozdílem promlčení (jen na námitku) a prekluze (právo zaniká).'],
    parts: [
      { h: 'Rozlišení a typy', from: [['pravni-vztahy', 'Právní skutečnosti'], ['pravni-jednani', 'Pojem, náležitosti'], ['pravni-jednani', 'Druhy právních jednání'], ['pravni-jednani', 'Forma a výklad'], ['pravni-jednani', 'Zdánlivé'], ['pravni-jednani', 'Neplatnost'], ['pravni-jednani', 'Následky neplatnosti']] },
      { h: 'Čas v právu a jeho význam', from: [['cas-promlceni', 'Čas jako právní událost'], ['cas-promlceni', 'Počítání času'], ['cas-promlceni', 'Právní domněnky'], ['cas-promlceni', 'Promlčení (§ 609'], ['cas-promlceni', 'Prekluze'], ['cas-promlceni', 'Promlčení × prekluze']] }
    ],
    qa: { 'pravni-vztahy': ['Rozdělte právní skutečnosti'], 'pravni-jednani': ['Definujte právní jednání', 'Jaké náležitosti', 'Kdy jde o zdánlivé', 'Porovnejte absolutní', 'Jaký je rozdíl mezi konverzí'], 'cas-promlceni': ['Co je doba', 'Jak se podle OZ počítá', 'Rozlište vyvratitelnou', 'Co je promlčení', 'Jak dlouhá je', 'Čím se liší promlčení', 'Pepa dluží Frantovi'] } },
  { id: '6', title: 'Věcná práva',
    plan: ['Zařaď věcná práva: absolutní, působí vůči všem a jejich výčet dává jen zákon.', 'Popiš, co smí vlastník (držet, užívat, požívat, nakládat).', 'Ukaž meze: sousedská práva, imise, vyvlastnění za náhradu.', 'U spoluvlastnictví vysvětli podíl, hlasování a možnost odejít.', 'Zakonči ochranou: kdy žádat vydání věci a kdy zdržení se rušení.'],
    parts: [
      { h: 'Práva vlastníka', from: [['obcanske-pravo', 'Věcná práva a vlastnické']] },
      { h: 'Omezení vlastníka', from: [['obcanske-pravo', 'Omezení vlastnického']] },
      { h: 'Spoluvlastnictví', from: [['obcanske-pravo', 'Spoluvlastnictví']] },
      { h: 'Ochrana vlastnického práva', from: [['obcanske-pravo', 'Ochrana vlastnictví']] }
    ],
    qa: { 'obcanske-pravo': ['Jak se rozhoduje ve spoluvlastnictví', 'Mají spoluvlastníci', 'Jak lze omezit', 'Pepovi někdo zadržuje', 'Komu pomůže publiciánská'] } },
  { id: '7', title: 'Společné jmění manželů',
    plan: ['Definuj SJM: jmění manželů bez podílů, které vzniká a zaniká s manželstvím.', 'Řekni, co do něj patří a co ne.', 'Vysvětli, které dluhy jsou společné a na co dosáhne věřitel.', 'Popiš režimy: zákonný, smluvený, založený soudem.', 'Projdi vypořádání: dohoda, soud, po třech letech domněnka zákona.', 'Spočítej krátký příklad.'],
    parts: [
      { h: 'Součásti a dluhy', from: [['rodinne-pravo', 'Společné jmění manželů']] },
      { h: 'Vypořádání', from: [['rodinne-pravo', 'Vypořádání SJM']] },
      { h: 'Souvislosti', see: [['rodinne-pravo', 'Rodinný závod'], ['rodinne-pravo', 'Zánik manželství'], ['dedictvi', 'Řešené příklady']] }
    ],
    qa: { 'rodinne-pravo': ['Co tvoří SJM', 'Které dluhy', 'Jaké jsou režimy', 'Jak lze vypořádat', 'Co stanoví domněnka', 'Co se stane se SJM'] } },
  { id: '8', title: 'Vlastnictví',
    plan: ['Vymez vlastnictví a rozliš převod (z vůle) a přechod (bez vůle).', 'Řekni, kdy se stanu vlastníkem: movitá věc × nemovitost v katastru.', 'Přidej další způsoby: vydržení, přírůstek, nález.', 'Přejdi ke smlouvám jako nejčastějšímu důvodu nabytí a k relativním právům z nich.', 'Porovnej kupní smlouvu, dílo, nájem, darování.', 'Zakonči vedlejšími ujednáními: koho které chrání.'],
    parts: [
      { h: 'Pojem a obsah vlastnictví', from: [['obcanske-pravo', 'Věcná práva a vlastnické']] },
      { h: 'Nabytí vlastnického práva', from: [['obcanske-pravo', 'Nabytí a zánik vlastnictví'], ['obcanske-pravo', 'Držba'], ['vybrane-smlouvy', 'Koupě nemovitosti']] },
      { h: 'Relativní majetková práva', from: [['smlouvy', 'Závazkové právo a závazek']] },
      { h: 'Smluvní typy', from: [['vybrane-smlouvy', 'Kupní smlouva: základ'], ['vybrane-smlouvy', 'Vady a záruka'], ['vybrane-smlouvy', 'Smlouva o dílo'], ['vybrane-smlouvy', 'Nájem a pacht'], ['vybrane-smlouvy', 'Nájem bytu'], ['vybrane-smlouvy', 'Darování, směna']] },
      { h: 'Vedlejší ujednání v kupní smlouvě', from: [['vybrane-smlouvy', 'Vedlejší ujednání']] }
    ],
    qa: { 'obcanske-pravo': ['Co je vlastnictví', 'Čím se liší držba', 'Jaké jsou lhůty a podmínky pro vydržení', 'Rozdíl mezi převodem'], 'vybrane-smlouvy': ['Jaké jsou podstatné náležitosti', 'Jakou formu musí mít', 'Vyjmenujte vedlejší', 'Jak funguje výhrada', 'Jaké jsou lhůty u předkupního', 'Čím se liší smlouva o dílo', 'Rozdíl mezi nájmem', 'Rozdíl mezi úvěrem'] } },
  { id: '9', title: 'Věcná práva k věci cizí',
    plan: ['Řekni společný znak: cizí věc, omezený vlastník a účinek i vůči dalšímu vlastníkovi.', 'Rozděl je na užívací (právo stavby, věcná břemena) a zajišťovací (zástava, zadržení).', 'Ke každému přidej jeden běžný příklad.', 'Popiš vznik: smlouva, pořízení pro případ smrti, zákon, rozhodnutí; u nemovitosti zápis.', 'Zakonči zánikem.'],
    parts: [
      { h: 'Obecná úprava a obsah', from: [['obcanske-pravo', 'Věcná práva k věci cizí']] },
      { h: 'Vznik a zánik', from: [['obcanske-pravo', 'Vznik a zánik věcných práv']] },
      { h: 'Souvislosti', see: [['smlouvy', 'Zajištění a utvrzení dluhu']] }
    ],
    qa: { 'obcanske-pravo': ['Co mají společného věcná práva', 'Jak věcná práva k věci cizí'] } },
  { id: '10', title: 'Dědické právo',
    plan: ['Vymez dědické právo a rozliš pozůstalost a dědictví.', 'Vyjmenuj čtyři předpoklady dědění.', 'Popiš tři tituly podle síly: dědická smlouva, závěť, zákon.', 'U zákona projdi první dvě třídy a spočítej podíly na příkladu.', 'Vysvětli povinný díl a vydědění.', 'Zakonči odmítnutím dědictví a odpovědností za dluhy.'],
    parts: [
      { h: 'Základ a předpoklady', from: [['dedictvi', 'Pojmy a zásady'], ['dedictvi', 'Předpoklady dědění']] },
      { h: 'Dědické tituly', from: [['dedictvi', 'Závěť'], ['dedictvi', 'Dědická smlouva'], ['dedictvi', 'Dědění ze zákona'], ['dedictvi', 'Řešené příklady'], ['dedictvi', 'Pořadí titulů']] },
      { h: 'Povinný díl, odmítnutí a dluhy', from: [['dedictvi', 'Povinný díl'], ['dedictvi', 'Zřeknutí se'], ['dedictvi', 'Dluhy zůstavitele']] },
      { h: 'Řízení a procvičení', from: [['dedictvi', 'Řízení o pozůstalosti']], see: [['dedictvi', 'Otázky ze semináře']] }
    ],
    qa: { 'dedictvi': ['Jaké jsou čtyři', 'Jaké jsou dědické tituly', 'Kdo může být dědicem', 'Jaké formy', 'Je závěť bez data', 'Co je dědická smlouva', 'Kdo dědí v první', 'Zůstavitel zanechal', 'Jak velký je povinný', 'Z jakých důvodů', 'Jak se liší zřeknutí', 'Odpovídá dědic'] } },
  { id: '11', title: 'Závazkové právo',
    plan: ['Definuj závazek: věřitel má právo na plnění, dlužník povinnost ho poskytnout.', 'Odliš ho od věcných práv – působí jen mezi stranami.', 'Vyjmenuj důvody vzniku: smlouva, škoda, obohacení a další.', 'Vysvětli hlavní zásady, zejména že smlouvy se mají plnit.', 'Popiš změny: v osobě věřitele, dlužníka a v obsahu.', 'Zakonči zánikem, prodlením a zajištěním dluhu.'],
    parts: [
      { h: 'Závazek a jeho vznik', from: [['smlouvy', 'Závazkové právo a závazek']], see: [['smlouvy', 'Uzavření smlouvy']] },
      { h: 'Zásady', from: [['smlouvy', 'Zásady smluvního práva']] },
      { h: 'Změna', from: [['smlouvy', 'Změny závazku']] },
      { h: 'Zánik', from: [['smlouvy', 'Zánik závazku']] },
      { h: 'Zajištění dluhu', from: [['smlouvy', 'Zajištění a utvrzení dluhu']] }
    ],
    qa: { 'smlouvy': ['Rozdíl mezi absolutními', 'Co je závazek', 'Vyjmenujte základní zásady', 'Jak lze závazek změnit', 'Proč lze věřitele', 'Jak zanikne', 'Jaké podmínky musí splnit', 'Co je prodlení', 'Čím se liší zajišťovací', 'Smluvní pokuta'] } },
  { id: '12', title: 'Smlouvy',
    plan: ['Vymez smlouvu jako shodný projev vůle, který zakládá závazek.', 'Popiš uzavření: nabídka, přijetí a co udělá přijetí se změnou.', 'Vysvětli obsah: bez čeho smlouva nevznikne a co doplní zákon.', 'Vysvětli formu: zásadně volná, kdy musí být písemná a co se stane bez ní.', 'Přidej odpovědnost za jednání před uzavřením.'],
    parts: [
      { h: 'Uzavření smlouvy', from: [['smlouvy', 'Uzavření smlouvy'], ['smlouvy', 'Před uzavřením']] },
      { h: 'Obsah a forma smlouvy', from: [['smlouvy', 'Obsah a forma'], ['pravni-jednani', 'Forma a výklad']] },
      { h: 'Souvislosti', see: [['vybrane-smlouvy', 'Kupní smlouva: základ'], ['pravni-jednani', 'Neplatnost']] }
    ],
    qa: { 'smlouvy': ['Jak vzniká smlouva', 'Kdy je projev vůle', 'Co je předsmluvní', 'Co je neúplná', 'Co tvoří obsah', 'Jakou formu může', 'Pepa se s Annou'], 'pravni-jednani': ['Rozlište nominátní', 'Jak se vykládá', 'Pepa a Franta uzavřeli'] } },
  { id: '13', title: 'Odpovědnost, náhrada škody',
    plan: ['Vymez odpovědnost jako následek porušení povinnosti.', 'Projdi předpoklady v pořadí: porušení povinnosti, újma, příčinná souvislost, zavinění.', 'Rozliš majetkovou škodu a nemajetkovou újmu.', 'Porovnej subjektivní a objektivní odpovědnost a vysvětli liberaci.', 'Uveď, kdy škůdce neplatí: nutná obrana, krajní nouze a další.', 'Vše ukaž na jednom případu.'],
    parts: [
      { h: 'Odpovědnost za újmu (škodu)', from: [['odpovednost', 'Pojem a druhy'], ['odpovednost', 'Objektivní × subjektivní']] },
      { h: 'Předpoklady vzniku odpovědnosti', from: [['odpovednost', 'Předpoklady vzniku']] },
      { h: 'Náhrada majetkové a nemajetkové újmy', from: [['odpovednost', 'Škoda, újma'], ['odpovednost', 'Náhrada při újmě']] },
      { h: 'Okolnosti vylučující protiprávnost', from: [['odpovednost', 'Okolnosti vylučující']] }
    ],
    qa: { 'odpovednost': ['Jaké jsou předpoklady', 'Rozlište skutečnou', 'Co je nemajetková', 'Porovnejte nutnou', 'Co je liberace', 'Čím se liší objektivní', 'Pepa najal', 'Co je obecná prevenční'] } },
  { id: '14', title: 'Způsob a rozsah náhrady škody',
    plan: ['Řekni způsob: uvedení do předešlého stavu, nebo peníze.', 'Řekni rozsah: skutečná škoda a ušlý zisk; u nemajetkové újmy jen kde to dovolí zákon.', 'V soukromém právu rozliš smluvní a mimosmluvní odpovědnost.', 'Ve veřejném právu vysvětli odpovědnost státu podle zákona č. 82/1998 Sb.', 'Uveď zvláštní případy, například provoz vozidla, zvíře a škodu způsobenou dítětem.', 'Odliš bezdůvodné obohacení a zakonči promlčecími lhůtami 3, 10 a 15 let.'],
    parts: [
      { h: 'Způsob a rozsah', from: [['odpovednost', 'Škoda, újma']], see: [['odpovednost', 'Náhrada při újmě']] },
      { h: 'Náhrada škody ve veřejném právu', from: [['odpovednost', 'Náhrada škody ve veřejném']], see: [['odpovednost', 'Trestání ve veřejném']] },
      { h: 'Náhrada škody v soukromém právu', from: [['odpovednost', 'Smluvní × mimosmluvní']] },
      { h: 'Zvláštní případy povinnosti k náhradě škody', from: [['odpovednost', 'Zvláštní případy']] },
      { h: 'Bezdůvodné obohacení', from: [['odpovednost', 'Bezdůvodné obohacení']] },
      { h: 'Promlčení u náhrady škody', from: [['odpovednost', 'Promlčení náhrady']], see: [['cas-promlceni', 'Promlčení (§ 609']] }
    ],
    qa: { 'odpovednost': ['Jaký je způsob', 'Které zvláštní', 'Smluvní × mimosmluvní', 'Co je bezdůvodné', 'Eva omylem', 'Kdy se promlčí', 'Jak odpovídá stát', 'Šestiletý Tomáš'] } }
];
