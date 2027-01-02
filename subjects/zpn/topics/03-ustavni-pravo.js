registerTopic({
  id: 'ustavni-pravo', order: 4, icon: '🏛️', title: 'Ústavní právo, Ústava a Listina', src: 'podklady', lec: [3], where: 'Přednáška 3',
  summary: 'Ústavní pořádek ČR, struktura Ústavy, tři moci (Parlament, prezident, vláda, soudy, Ústavní soud), NKÚ, ČNB, územní samospráva, Listina základních práv a svobod a veřejný ochránce práv – včetně přehledu čísel a lhůt.',
  vocab: [
    { w: 'Aktivní × pasivní volební právo', x: 'Aktivní = právo volit; pasivní = právo být zvolen (kandidovat).' },
    { w: 'Poměrný × většinový volební systém', x: 'Poměrný: mandáty podle podílu hlasů pro strany; většinový: vyhrává kandidát s nejvíce hlasy v obvodu.' },
    { w: 'Mandát', x: 'Pověření vykonávat funkci (poslance, senátora, zastupitele), které dostanete ve volbách.' },
    { w: 'Ratifikace', x: 'Závěrečné potvrzení mezinárodní smlouvy státem, aby pro něj byla závazná (u nás ji provádí prezident).' },
    { w: 'Veto', s: 'Moc výkonná', x: 'Právo prezidenta vrátit schválený zákon Parlamentu k novému projednání.' },
    { w: 'Velezrada', x: 'Nejtěžší jednání proti státu (např. proti jeho svrchovanosti a ústavnímu zřízení).' },
    { w: 'Presumpce neviny', x: 'Každý je považován za nevinného, dokud mu vinu nedokáže pravomocný rozsudek soudu.' },
    { w: 'Zastupitelstvo', x: 'Volený sbor zástupců obce nebo kraje, který o jejich záležitostech rozhoduje.' }
  ],
  key: [
    '<b>Ústava ČR</b> = ústavní zákon č. 1/1993 Sb., účinná od 1. 1. 1993; preambule + <b>8 hlav</b>, končí čl. 113. <b>Listina</b> je samostatná součást ústavního pořádku, vyhlášená pod č. 2/1993 Sb. Ústavní pořádek tvoří Ústava, Listina, ústavní zákony (čl. 112) – tzv. polylegální ústava.',
    '<b>Ústavní zákon</b> přijímá Parlament: souhlas <b>3/5 všech poslanců a 3/5 přítomných senátorů</b> (čl. 39 odst. 4). Ústavu lze měnit jen ústavním zákonem (čl. 9).',
    '<b>Poslanecká sněmovna</b>: 200 poslanců, 4 roky, poměrný systém, volit 18, být zvolen 21; prezident ji může rozpustit jen v případech podle čl. 35. <b>Senát</b>: 81 senátorů, 6 let, každé 2 roky obměna 1/3, většinový systém, volit 18, být zvolen 40; nelze rozpustit.',
    '<b>Prezident</b>: přímá volba, 5 let, max. 2 období po sobě, od 40 let; z výkonu funkce není odpovědný; po dobu funkce ho nelze zadržet ani stíhat trestně či za přestupek, možná je jen ústavní žaloba pro velezradu nebo hrubé porušení ústavního pořádku.',
    '<b>Vláda</b>: předseda, místopředsedové, ministři; odpovídá Poslanecké sněmovně; předsedu a členy jmenuje prezident. <b>Ústavní soud</b>: Brno, 15 soudců na 10 let, není součástí soustavy obecných soudů.',
    '<b>Listina</b>: 6 hlav – obecná ustanovení, lidská práva a svobody (občanská a politická), práva menšin, hospodářská, sociální a kulturní práva, právo na soudní a jinou ochranu, společná ustanovení. Práva jsou nezadatelná, nezrušitelná, nepromlčitelná, nezcizitelná.',
    '<b>Zásady</b>: každý může činit, co není zákonem zakázáno (čl. 2 odst. 4 Ústavy; čl. 2 odst. 3 Listiny); státní moc jen v případech, mezích a způsoby stanovenými zákonem. ČR je svrchovaný, jednotný a demokratický právní stát.',
    '<b>Veřejný ochránce práv</b> (ombudsman): volen PS na 6 let, max. 2 období po sobě, od 40 let; nemá rozhodovací pravomoc, jen doporučení.'
  ],
  sections: [
    { title: 'Ústavní právo a Ústava ČR', blocks: [
      { t: 'p', x: 'Ústavní právo určuje, které orgány vykonávají státní moc a jaké mají pravomoci. Při čtení Ústavy ČR proto sleduj, komu konkrétní rozhodnutí přísluší a které další orgány se na něm podílejí. Členění Ústavy pomáhá dohledat pravidla pro jednotlivé složky státní moci.' },
      { t: 'def', term: 'Ústavní právo', x: 'Soubor právních norem regulujících nejdůležitější právní vztahy ve státě:', items: ['uspořádání státu', 'rozdělení a výkon státní moci', 'základní práva a svobody občanů'] },
      { t: 'nums', title: 'Ústava ČR v číslech', items: [
        { n: '1/1993', u: 'Sb.', x: 'Ústava ČR' },
        { n: '8', u: 'hlav', x: '+ preambule' },
        { n: '113', u: 'číslo posledního článku', x: 'účinnost od 1. 1. 1993; vložené články mají písmeno, např. čl. 10a a 10b' },
        { n: '3/5', u: '+ 3/5', x: 'změna jen ústavním zákonem: 3/5 všech poslanců a 3/5 přítomných senátorů' }
      ] },
      { t: 'ul', items: [
        '<b>Ústavní pořádek</b> = Ústava ČR (základní zákon nejvyšší právní síly) + Listina + ostatní ústavní zákony.',
        'Ústavní zákony se liší způsobem přijímání – <b>kvalifikovaná většina</b>.',
        'Patří sem i ústavní zákony ČSR, Federálního shromáždění ČSSR a České národní rady o státních hranicích a ústavní zákony ČNR přijaté po 6. 6. 1992 (čl. 112).',
        '<b>Rigidní</b> ústava (změna složitější než u běžných zákonů) × flexibilní (mění se jako běžné zákony). V ČR je rigidní.',
        '<b>Polylegální ústava</b> – ústavní pořádek tvoří více právních předpisů (Ústava × ústava v širším smyslu).',
        'Všechny nižší normy (zákony, zákonná opatření, nařízení vlády, vyhlášky ministerstev i samosprávy) nesmí být s Ústavou v rozporu; o souladu dbá Ústavní soud.'
      ] },
      { t: 'tree', title: 'Členění Ústavy ČR', root: { h: 'Ústava ČR', x: 'preambule + 8 hlav, čl. 1–113', kids: [
        { h: 'Preambule', x: 'tradice české a československé státnosti, odhodlání budovat a chránit ČR, svoboda a demokracie' },
        { h: '1. Základní ustanovení', x: 'čl. 1–14: charakteristika státu, státní symboly' },
        { h: '2. Moc zákonodárná', x: 'čl. 15–53: Parlament (PS, Senát)' },
        { h: '3. Moc výkonná', x: 'čl. 54–80: prezident (54–66), vláda (67–80)' },
        { h: '4. Moc soudní', x: 'čl. 81–96: Ústavní soud (83–89), soudy (90–96)' },
        { h: '5. NKÚ', x: 'čl. 97' },
        { h: '6. ČNB', x: 'čl. 98' },
        { h: '7. Územní samospráva', x: 'čl. 99–105: obce a kraje' },
        { h: '8. Přechodná a závěrečná ustanovení', x: 'čl. 106–113: ústavní pořádek (112), účinnost 1. 1. 1993 (113)' }
      ] } },
      { t: 'p', x: '<b>Základní ustanovení (hlava 1)</b>:' },
      { t: 'ul', items: [
        'ČR je <b>svrchovaný, jednotný a demokratický právní stát</b> založený na úctě k právům a svobodám člověka a občana (čl. 1).',
        'Státní moc vykonává <b>lid</b> prostřednictvím moci zákonodárné, výkonné a soudní (zastupitelská demokracie); přímá demokracie = referendum (v praxi jen ústavní zákon k jednotlivému referendu, např. o přistoupení k EU).',
        'Čl. 2 odst. 4: každý občan může činit, co není zákonem zakázáno; nikdo nesmí být nucen činit, co zákon neukládá.',
        'Čl. 3: součástí ústavního pořádku je Listina. Čl. 7: ochrana přírodního bohatství.',
        'Čl. 9: Ústavu lze měnit jen ústavními zákony. Čl. 11: území je nedílný celek, hranice lze měnit jen ústavním zákonem.',
        'Čl. 12: nikdo nemůže být proti své vůli zbaven státního občanství. Čl. 13: hlavní město Praha.'
      ] },
      { t: 'svg', title: 'Tripartita – dělba státní moci', x: ZPN.powersDiagram(), cap: 'Nahoře: moc pochází od lidu a dělí se na tři složky. Dole vede od každé složky svislá čára a šipky ukazují, kdo do čí moci zasahuje. Například třetí šipka: prezident jmenuje soudce. Žádná složka tak nemá moc úplně bez kontroly.' },
      { t: 'icons', title: 'Státní symboly (čl. 14)', items: [
        { i: '🛡️', h: 'Velký státní znak', x: 'čtyřpolný štít: 1. a 4. pole stříbrný dvouocasý lev se zlatou korunou (Čechy); 2. pole červeno-stříbrně šachovaná orlice se zlatou korunou na modrém pozadí (Morava); 3. pole černá orlice s červenou zbrojí a zlatou korunou, stříbrný půlměsíc zakončený jetelovými lístky s křížkem na zlatém pozadí (Slezsko)' },
        { i: '🦁', h: 'Malý státní znak', x: 'stříbrný dvouocasý lev ve skoku, zlatá koruna, červené pozadí' },
        { i: '🏳️', h: 'Vlajka a státní barvy', x: 'bílá, červená, modrá; poměr šířky k délce 2:3; modrý klín; visí-li svisle, bílá vlevo, červená vpravo' },
        { i: '🔏', h: 'Státní pečeť', x: 'velký státní znak podložený lipovými ratolestmi, nápis ČESKÁ REPUBLIKA' },
        { i: '🚩', h: 'Vlajka prezidenta', x: 'čtvercová, bílý podklad s bílými, červenými a modrými plaménky; uprostřed velký státní znak, pod ním na červené stužce bílý nápis PRAVDA VÍTĚZÍ' },
        { i: '🎵', h: 'Státní hymna', x: '1. sloka písně „Kde domov můj“ z hry Fidlovačka (text J. K. Tyl, hudba F. Škroup)' }
      ] },
      { t: 'warn', x: 'Slajd uvádí, že modrý trojúhelník zasahuje „do 1/2 šířky“; podle zákona č. 3/1993 Sb. zasahuje modrý klín do <b>poloviny délky</b> vlajky.' }
    ] },
    { title: 'Moc zákonodárná – Parlament', blocks: [
      { t: 'p', x: 'Orgánem moci zákonodárné je <b>Parlament ČR</b> o dvou komorách – Poslanecká sněmovna (PS) a Senát (čl. 15). Nikdo nemůže být současně členem obou komor.' },
      { t: 'versus', title: 'Poslanecká sněmovna × Senát', x: 'Obě komory spolu tvoří Parlament, ale mají odlišnou roli. Poslanecká sněmovna má 200 poslanců volených na 4 roky poměrným systémem, takže zrcadlí rozložení sil politických stran; vláda odpovídá právě jí a Sněmovnu lze rozpustit. Senát má 81 senátorů volených na 6 let většinovým systémem v obvodech a každé 2 roky se obmění jen třetina z nich. Senát rozpustit nelze, a proto funguje i tehdy, když Sněmovna rozpuštěna je – v takové situaci může na návrh vlády přijímat zákonná opatření v neodkladných věcech (čl. 33). Vyšší věková hranice pro kandidaturu (40 let oproti 21) a postupná obměna mají přispívat ke stabilitě.', cols: [
        { h: 'Poslanecká sněmovna', items: ['<b>200</b> poslanců', '<b>4 roky</b>', 'Poměrné zastoupení (hlasy stranám)', 'Aktivní právo <b>18 let</b> (nejpozději druhý den voleb), jen občané ČR', 'Pasivní právo <b>21 let</b>', 'Lze rozpustit – prezident, jen v případech podle čl. 35'] },
        { h: 'Senát', items: ['<b>81</b> senátorů', '<b>6 let</b>; každé 2 roky se volí 1/3', 'Většinový (zvolen kandidát s nadpoloviční většinou v obvodu, případně 2. kolo)', 'Aktivní právo <b>18 let</b> (pro 2. kolo stačí dosáhnout 18 let do jeho druhého dne)', 'Pasivní právo <b>40 let</b>', '<b>Nelze</b> rozpustit'] }
      ] },
      { t: 'p', x: 'Obě komory: tajné hlasování, všeobecné, rovné a přímé volební právo.' },
      { t: 'nums', title: 'Kvóra a většiny (čl. 39)', items: [
        { n: '1/3', u: 'členů komory', x: 'usnášeníschopnost – přítomna alespoň 1/3' },
        { n: '> 1/2', u: 'přítomných', x: 'přijetí usnesení (prostá většina)' },
        { n: '3/5', u: 'všech poslanců', x: 'ústavní zákon a souhlas k ratifikaci podle čl. 10a (odst. 4)' },
        { n: '3/5', u: 'přítomných senátorů', x: 'totéž – kvalifikovaná většina v Senátu' }
      ] },
      { t: 'icons', title: 'Kdo má zákonodárnou iniciativu (čl. 41)', items: [
        { i: '🙋', h: 'Jednotliví poslanci' },
        { i: '👥', h: 'Skupina poslanců' },
        { i: '🏛️', h: 'Senát' },
        { i: '🏢', h: 'Vláda' },
        { i: '🗺️', h: 'Zastupitelstvo kraje', x: 'vyšší územní samosprávný celek' }
      ] },
      { t: 'ul', items: [
        'Schůze obou komor jsou <b>veřejné</b> (vyloučení veřejnosti za zákonných podmínek) – čl. 36.',
        '<b>Neslučitelnost funkcí</b> (čl. 21, 22): nelze být poslancem i senátorem; s mandátem je neslučitelný úřad prezidenta, funkce soudce a další funkce stanovené zákonem.',
        '<b>Imunita</b>: trestní stíhání poslance/senátora jen se souhlasem komory, jejímž je členem. Za hlasování ho nelze postihnout vůbec a za projev v komoře ho může potrestat jen komora.'
      ] },
      { t: 'tip', x: 'Hlavní úkol Parlamentu: projednávání a přijímání zákonů (legislativní činnost). Čísla: <b>200 / 4 / 21</b> (PS) × <b>81 / 6 / 40</b> (Senát); aktivní právo 18 let pro obě.' },
      { t: 'svg', title: 'Od návrhu zákona po jeho život po vyhlášení (doplněno mimo slajdy)', x: ZPN.legislativeProcess(), cap: 'Čti shora dolů: vlevo jsou zastávky zákona, vpravo, co se na nich může stát. Hlasy navíc (101) potřebuje Sněmovna, až když trvá na svém proti Senátu nebo prezidentovi. Pod čárkovanou čarou je zákon už vyhlášený (čl. 41–52 Ústavy; platnost a účinnost viz téma Právní normy).' },
      { t: 'p', x: 'Obrázek platí pro běžný zákon. Sněmovna má v něm silnější slovo: nesouhlas Senátu i prezidenta umí přehlasovat, potřebuje k tomu ale <b>101 hlasů</b>, tedy nadpoloviční většinu všech poslanců. Běžně přitom stačí většina přítomných. Přehlasování má být těžší, aby se Sněmovna nad námitkami opravdu zamyslela.' },
      { t: 'ul', items: [
        '<b>Senát zákon zamítne</b>: Sněmovna hlasuje znovu a potřebuje 101 hlasů.',
        '<b>Senát vrátí zákon se změnami</b>: Sněmovna nejdřív hlasuje o znění Senátu, kde stačí většina přítomných. Když ho nepřijme, hlasuje o svém původním znění a na to už potřebuje 101 hlasů (čl. 47).',
        '<b>Senát se do 30 dnů nevyjádří</b> nebo se zákonem odmítne zabývat: zákon je přijat.',
        '<b>Prezident vrátí zákon</b> do 15 dnů: Sněmovna ho potvrdí 101 hlasy, jinak zákon přijat není (čl. 50).'
      ] },
      { t: 'def', term: 'Kdy Sněmovna Senát přehlasovat nemůže', x: 'U nejdůležitějších zákonů musí souhlasit obě komory.', items: ['<b>ústavní zákony</b> (3/5 všech poslanců a 3/5 přítomných senátorů); prezident je nemůže vrátit', '<b>zákony podle čl. 40</b>: volební zákon, zákon o jednání obou komor mezi sebou a navenek a zákon o jednacím řádu Senátu', 'opačný případ je <b>státní rozpočet</b>: navrhuje ho vláda a rozhoduje o něm jen Sněmovna (čl. 42)'] }
    ] },
    { title: 'Moc výkonná – prezident, vláda, státní zastupitelství', blocks: [
      { t: 'p', x: 'Výkonná moc uvádí zákony přijaté Parlamentem do praxe a zajišťuje každodenní správu státu. Podle Ústavy ČR ji tvoří prezident republiky jako hlava státu, vláda jako vrcholný orgán výkonné moci a soustava státního zastupitelství.' },
      { t: 'nums', title: 'Prezident republiky', items: [
        { n: '5', u: 'let', x: 'funkční období (čl. 55, 57)' },
        { n: '2', u: 'období po sobě', x: 'nejvýše' },
        { n: '40', u: 'let', x: 'pasivní volební právo (čl. 57)' },
        { n: 'přímá', u: 'volba', x: 'zákon č. 275/2012 Sb., o volbě prezidenta' }
      ] },
      { t: 'ul', items: [
        'Postavení: <b>hlava státu</b>; z výkonu funkce není nikomu odpovědný (čl. 54).',
        'Slib: složí do rukou <b>předsedy Senátu</b> na společné schůzi obou komor (čl. 59).'
      ] },
      { t: 'icons', title: 'Pravomoci prezidenta (čl. 62, 63)', items: [
        { i: '🌐', h: 'Zastupuje stát navenek' },
        { i: '🧑‍💼', h: 'Jmenuje a odvolává vládu', x: 'předsedu a další členy' },
        { i: '🚪', h: 'Svolává a rozpouští PS', x: 'rozpustit ji může jen v případech podle čl. 35, např. když opakovaně nevysloví důvěru vládě; požádají-li o to 3/5 všech poslanců, rozpustit ji musí' },
        { i: '🖊️', h: 'Mezinárodní smlouvy', x: 'sjednává je (to může přenést na vládu) a ratifikuje, tedy závazně potvrzuje (to dělá vždy sám)' },
        { i: '🎖️', h: 'Vrchní velitel', x: 'ozbrojených sil; jmenuje a povyšuje generály' },
        { i: '👨‍⚖️', h: 'Jmenuje soudce', x: 'soudce ÚS se souhlasem Senátu; členy Bankovní rady ČNB' },
        { i: '🕊️', h: 'Amnestie', x: 'hromadné prominutí trestu, částečné nebo úplné' }
      ] },
      { t: 'p', x: 'Ne všechno může prezident rozhodnout sám. Pravomoci podle <b>čl. 62</b> vykonává samostatně, například jmenuje předsedu vlády, rozpouští Sněmovnu, vrací zákony nebo uděluje milost konkrétnímu člověku. Pravomoci podle <b>čl. 63</b> vyžadují <b>spolupodpis</b> předsedy vlády nebo pověřeného ministra a odpovídá za ně vláda. Patří sem ratifikace smluv, jmenování soudců obecných soudů, povyšování generálů i amnestie. Důvod je prostý: prezident se za svou funkci nikomu nezodpovídá, a tak za důležitá rozhodnutí nese odpovědnost někdo, koho může Sněmovna odvolat.' },
      { t: 'flow', title: 'Odpovědnost prezidenta (čl. 65)', steps: [
        { h: 'Po dobu funkce', x: 'nelze ho zadržet ani stíhat trestně či za přestupek; po skončení funkce tato ochrana zaniká' },
        { h: 'Senát se souhlasem PS', x: 'podá ústavní žalobu: 3/5 přítomných senátorů a 3/5 všech poslanců; neodpoví-li PS do 3 měsíců, souhlas nedala' },
        { h: 'Ústavní soud', x: 'rozhoduje o velezradě nebo hrubém porušení ústavního pořádku; může rozhodnout o ztrátě úřadu' }
      ] },
      { t: 'warn', x: 'Slajd uvádí, že slib se skládá „do rukou předsedy PS“ – podle čl. 59 Ústavy jej prezident skládá do rukou <b>předsedy Senátu</b>. Velezradou prezidenta se tu rozumí jednání proti svrchovanosti a celistvosti republiky a jejímu demokratickému řádu; řeší ji ústavní žaloba, ne běžný trestní soud.' },
      { t: 'ul', items: [
        '<b>Vláda</b> = vrcholný kolektivní orgán moci výkonné; řídí a kontroluje státní administrativní aparát.',
        'Složení (čl. 67 odst. 2): předseda vlády, místopředsedové, ministři.',
        'Akty: nařízení vlády (čl. 78 – k provedení zákona a v jeho mezích) a usnesení (čl. 76).',
        'Ministerstva lze zřizovat a jejich působnost stanovit jen zákonem (čl. 79); kompetenční zákon č. 2/1969 Sb.'
      ] },
      { t: 'flow', title: 'Vznik a odpovědnost vlády', steps: [
        { h: 'Prezident', x: 'jmenuje předsedu vlády (premiéra)' },
        { h: 'Premiér', x: 'navrhuje ostatní členy' },
        { h: 'Prezident', x: 'jmenuje členy vlády na návrh premiéra' },
        { h: 'Důvěra', x: 'vláda do 30 dnů po jmenování předstoupí před Poslaneckou sněmovnu a požádá o důvěru; té také odpovídá (čl. 68)' }
      ] },
      { t: 'p', x: '<b>Státní zastupitelství</b> (čl. 80, zákon č. 283/1993 Sb.): zejména zastupuje veřejnou žalobu v trestním řízení. Podle slajdů je řazeno k orgánům moci výkonné.' }
    ] },
    { title: 'Moc soudní a Ústavní soud', blocks: [
      { t: 'p', x: 'Soud rozhoduje spory a o vině, a proto na něj nikdo nesmí tlačit – ani vláda, ani parlament. Tomu slouží záruky nezávislosti: soudce je jmenován bez časového omezení, nelze ho kvůli rozhodnutí odvolat a nesmí zároveň zastávat jiné mocenské funkce. Ústavní soud stojí mimo soustavu obecných soudů. Nepřezkoumává, zda soudy správně použily běžný zákon, ale zda nebyla porušena ústava a základní práva.' },
      { t: 'ul', items: [
        'Ústavou zaručena <b>nezávislost</b> výkonu soudcovské funkce (čl. 81); při rozhodování je soudce vázán <b>zákonem a mezinárodní smlouvou</b>, která je součástí právního řádu (čl. 95). Narazí-li na zákon, který podle něj odporuje ústavnímu pořádku, předloží ho Ústavnímu soudu.',
        '<b>Kdo může být soudcem</b> (§ 60 zákona č. 6/2002 Sb.): plně svéprávný a bezúhonný občan ČR, kterému je aspoň 30 let, má magisterské právnické vzdělání z české vysoké školy, složil justiční (nebo jinou uznanou, např. advokátní) zkoušku, uspěl ve výběrovém řízení a jeho zkušenosti a morální vlastnosti dávají záruku řádného výkonu funkce.',
        'Soudce jmenuje <b>prezident</b> bez časového omezení. Nesmí být zároveň poslancem ani senátorem.'
      ] },
      { t: 'nums', title: 'Soudy a Ústavní soud v číslech', items: [
        { n: '30', u: 'let', x: 'minimální věk soudce' },
        { n: '4', u: 'druhy soudnictví', x: 'civilní, trestní, správní, ústavní' },
        { n: '15', u: 'soudců ÚS', x: 'jmenuje prezident se souhlasem Senátu' },
        { n: '10', u: 'let', x: 'funkční období soudce ÚS' }
      ] },
      { t: 'pyramid', title: 'Soustava soudů (čl. 91)', levels: [
        { h: 'Nejvyšší soud a Nejvyšší správní soud', x: 'oba Brno' },
        { h: 'Vrchní soudy', x: 'Praha, Olomouc' },
        { h: 'Krajské soudy' },
        { h: 'Okresní soudy', x: 'v Praze obvodní' }
      ] },
      { t: 'warn', x: 'Slajd uvádí „krajské soudy (14)“ – krajských soudů (vč. Městského soudu v Praze) je ve skutečnosti 8, ne 14 (14 je počet krajů). U zkoušky počítejte s uvedením soustavy bez čísla. Mezi podmínkami pro soudce uvádí slajd i praxi justičního čekatele; dnes ji zákon jako povinnou podmínku nevyžaduje.' },
      { t: 'ul', items: [
        '<b>Ústavní soud</b> (čl. 83–89, zákon č. 182/1993 Sb.): samostatný specializovaný nezávislý orgán soudní moci, orgán <b>ochrany ústavnosti</b>; sídlo <b>Brno</b>.',
        '<b>Není součástí soustavy obecných soudů</b> (čl. 91 odst. 1); nerozpustitelný a neodvolatelný.'
      ] },
      { t: 'icons', title: 'Pravomoci Ústavního soudu', items: [
        { i: '✂️', h: 'Ruší předpisy', x: 'na návrh ruší zákony v rozporu s ústavním pořádkem a jiné předpisy v rozporu s ústavním pořádkem nebo zákonem' },
        { i: '🌐', h: 'Mezinárodní smlouvy', x: 'rozhoduje o souladu s ústavním pořádkem' },
        { i: '📮', h: 'Ústavní stížnosti', x: 'proti pravomocnému rozhodnutí nebo jinému zásahu úřadu či soudu, který porušil ústavně zaručená práva' },
        { i: '📣', h: 'Ústavní žaloba', x: 'proti prezidentovi' }
      ] },
      { t: 'ul', items: [
        '<b>Nález</b> = rozhodnutí ve věci samé, například že se zákon ruší nebo že rozsudek porušil stěžovatelova práva. Ostatní věci řeší ÚS <b>usnesením</b>, třeba když stížnost odmítne pro opožděnost.',
        '<b>Odkdy nález působí</b>: o zrušení předpisu zpravidla dnem vyhlášení ve Sbírce zákonů (ÚS může určit pozdější den), o ústavní stížnosti doručením písemného nálezu účastníkům.',
        'Vykonatelná rozhodnutí ÚS zavazují <b>všechny orgány i osoby</b> (čl. 89).'
      ] },
      { t: 'icons', title: 'Ústavní principy soudnictví', items: [
        { i: '🏛️', h: 'Jménem republiky', x: 'výkon soudní moci' },
        { i: '🛡️', h: 'Nezávislost soudů a soudců' },
        { i: '⚖️', h: 'Nestrannost soudců' },
        { i: '👥', h: 'Senát a samosoudce', x: 'rozhoduje skupina soudců (soudní senát, nezaměňuj s komorou Parlamentu), nebo jeden soudce' },
        { i: '🙋', h: 'Účast lidu', x: 'přísedící = občan, který v některých věcech rozhoduje společně s profesionálním soudcem' },
        { i: '📖', h: 'Vázanost zákonem', x: 'a mezinárodní smlouvou' },
        { i: '🤝', h: 'Rovnost účastníků řízení' },
        { i: '🗣️', h: 'Ústnost a veřejnost jednání' }
      ] }
    ] },
    { title: 'NKÚ, ČNB, územní samospráva', blocks: [
      { t: 'p', x: 'Vedle tří klasických složek státní moci (zákonodárné, výkonné a soudní) vyčleňuje Ústava samostatné hlavy pro dvě nezávislé kontrolní a finanční instituce – Nejvyšší kontrolní úřad a Českou národní banku – a pro územní samosprávu obcí a krajů.' },
      { t: 'versus', title: 'Nejvyšší kontrolní úřad × Česká národní banka', x: 'Obě instituce jsou nezávislé a každá má v Ústavě vlastní hlavu, ale hlídají něco jiného. Nejvyšší kontrolní úřad kontroluje, jak stát hospodaří se svým majetkem a s penězi ze státního rozpočtu, aby se s prostředky daňových poplatníků nakládalo hospodárně. Česká národní banka je ústřední banka státu: hlídá, aby ceny nerostly příliš rychle (cenová stabilita), určuje měnovou politiku, vydává bankovky a mince a dohlíží na banky, pojišťovny a kapitálový trh. Zjednodušeně: NKÚ hlídá, jak stát utrácí, ČNB hlídá hodnotu peněz a stabilitu finančního systému.', cols: [
        { h: 'NKÚ (čl. 97)', items: ['Nezávislý orgán, nezávislost institucionální i finanční; v čele prezident NKÚ', 'Kontroluje hospodaření se státním majetkem, finanční prostředky vybírané podle zákona a plnění státního rozpočtu', 'Cíl: hospodárné nakládání s prostředky daňových poplatníků', 'Zákon č. 166/1993 Sb.; první kontrolní instituce u nás: Dvorská účetní komora (1761)'] },
        { h: 'ČNB (čl. 98)', items: ['Ústřední a emisní banka státu, sídlo Praha', 'Hlavní cíl: péče o <b>cenovou stabilitu</b>; pečuje i o finanční stabilitu, určuje měnovou politiku, vydává bankovky a mince, řídí peněžní oběh a platební styk', 'Dohlíží na bankovní sektor, kapitálový trh, pojišťovnictví, penzijní připojištění, družstevní záložny a další', 'Zákon č. 6/1993 Sb.'] }
      ] },
      { t: 'nums', title: 'Bankovní rada ČNB', items: [
        { n: '7', u: 'členů', x: 'guvernér, 2 viceguvernéři, 4 další členové' },
        { n: '6', u: 'let', x: 'funkční období' },
        { n: '2×', u: 'nejvýše', x: 'jmenuje je prezident' }
      ] },
      { t: 'warn', x: 'Přednáška uvádí jako hlavní úkol ČNB péči o stabilitu měny. Ústava (čl. 98) mluví o <b>cenové stabilitě</b>: cílem je nízká a stálá inflace, ne určitý kurz koruny k euru. Slajd uvádí u NKÚ zákon „č. 66/1993 Sb.“ – správně je to <b>zákon č. 166/1993 Sb.</b>, o Nejvyšším kontrolním úřadu. Informace o obsazení funkce prezidenta NKÚ a jména funkcionářů (NKÚ, ČNB, ombudsman) ve slajdech jsou zastaralé – ověřte aktuální stav.' },
      { t: 'def', term: 'Územní samospráva', x: 'Prostorově vymezený funkční celek nadaný právem sám rozhodovat o svých záležitostech.', items: ['územní samosprávné celky jsou územní společenství občanů s právem na samosprávu', 'spravuje je zastupitelstvo – volený orgán chráněný proti zásahům státní moci', 'může v mezích působnosti vydávat obecně závazné vyhlášky'] },
      { t: 'nums', title: 'Územní samospráva v číslech', items: [
        { n: '6 254', u: 'obcí', x: 'základní ÚSC (čl. 99; údaj slajdů); zákon č. 128/2000 Sb.' },
        { n: '14', u: 'krajů', x: 'vyšší ÚSC vč. Prahy; zákony č. 129/2000 a 131/2000 Sb. (hl. m. Praha)' },
        { n: '2', u: 'stupně', x: 'samospráva obce a kraje (čl. 99, čl. 100 odst. 2)' }
      ] },
      { t: 'p', x: '14 krajů: hl. m. Praha, Jihočeský, Jihomoravský, Karlovarský, Královéhradecký, Liberecký, Moravskoslezský, Olomoucký, Pardubický, Plzeňský, Středočeský, Ústecký, Vysočina, Zlínský.' },
      { t: 'tip', x: 'Přechodná a závěrečná ustanovení: čl. 112 (co tvoří ústavní pořádek a co se ruší), čl. 113 (Ústava účinná od 1. 1. 1993).' }
    ] },
    { title: 'Listina základních práv a svobod', blocks: [
      { t: 'p', x: 'Listina popisuje základní práva a svobody z pohledu jejich nositelů. Při čtení jednotlivých ustanovení si všimni, zda se v nich mluví o každém, nebo výslovně o občanovi. Toto rozlišení určuje, komu dané právo náleží.' },
      { t: 'p', x: 'Listina říká, co stát nesmí člověku vzít a co mu naopak musí zajistit. <b>Občanská práva</b> tě před státem chrání: policie ti zásadně nesmí prohledat byt bez příkazu soudce. <b>Politická práva</b> ti dovolují podílet se na veřejném životě: volit, demonstrovat, psát petice. <b>Hospodářská, sociální a kulturní práva</b> po státu něco chtějí: školu, zdravotní péči, podporu ve stáří. Jejich rozsah určují až zákony, a proto se většiny z nich lze u soudu domáhat jen v mezích těchto zákonů (čl. 41). <b>Právo na soudní ochranu</b> zajišťuje, aby ostatní práva nezůstala jen na papíře.' },
      { t: 'ul', items: [
        'Listina je <b>samostatná součást ústavního pořádku</b>. Původně ji přijal ústavní zákon č. 23/1991 Sb. ještě v československé federaci; pod <b>č. 2/1993 Sb.</b> ji znovu vyhlásilo předsednictvo České národní rady usnesením. Má stejnou, ústavní sílu jako Ústava.',
        'Vychází z Všeobecné deklarace lidských práv (1948) a Mezinárodních paktů o občanských a politických právech a o hospodářských, sociálních a kulturních právech (1966).',
        'Preambule + <b>6 hlav</b>; preambule vyjadřuje principy a zdroje základních práv jako přirozených a neporušitelných, je součástí Listiny a je závazná pro zákonodárce i Ústavní soud.',
        'Zaručují se všem bez rozdílu pohlaví, rasy, barvy pleti, jazyka, víry, politického názoru, původu, příslušnosti k menšině, majetku, rodu aj.; stát je garantuje a zajišťuje jejich dodržování.',
        'Ochrana: nezávislé obecné soudy a Ústavní soud; na mezinárodní úrovni např. Evropský soud pro lidská práva ve Štrasburku.',
        'Základní práva se zaručují <b>každému</b> (nejen občanům), pokud není výslovně řečeno jinak (např. právo zakládat politické strany nebo právo na bezplatné vzdělání).'
      ] },
      { t: 'warn', x: 'Přednáška označuje č. 2/1993 Sb. za ústavní zákon. Ve Sbírce je to <b>usnesení předsednictva ČNR</b>; ústavní síla Listiny plyne z čl. 3 a 112 Ústavy, takže na jejím významu se nic nemění.' },
      { t: 'icons', title: 'Lidská práva jsou přirozená', items: [
        { i: '🚫', h: 'Nezadatelná' },
        { i: '♾️', h: 'Nezrušitelná' },
        { i: '⏳', h: 'Nepromlčitelná' },
        { i: '🔒', h: 'Nezcizitelná' }
      ] },
      { t: 'p', x: 'Následující tabulka slouží k dohledání článků. K ústní zkoušce není potřeba znát všechna čísla; důležitější je umět ke každé skupině dva příklady a vysvětlit, čím se skupiny liší.' },
      { t: 'table', head: ['Hlava / skupina práv', 'Články', 'Obsah (příklady)'], rows: [
        ['<b>1. Obecná ustanovení</b>', 'čl. 1–4', 'rovnost v důstojnosti a právech (1); stát založen na demokratických hodnotách, nesmí se vázat na ideologii ani náboženství (2/1); co není zakázáno, je dovoleno (2/3); zákaz diskriminace a právo rozhodnout o své národnosti (3); povinnosti jen na základě zákona (4)'],
        ['<b>2. Lidská práva a základní svobody – základní práva a svobody</b> (občanská)', 'čl. 5–16', 'způsobilost mít práva (5); <b>život</b> (6; zákaz trestu smrti; ochrana i před narozením); osobní nedotknutelnost, zákaz mučení a nelidského zacházení (7); <b>osobní svoboda</b> (8); zákaz nucených prací (9); lidská důstojnost, čest, soukromí (10); <b>vlastnictví</b>, dědění, vlastnictví zavazuje, vyvlastnění jen za náhradu (11); nedotknutelnost obydlí (12); listovní tajemství (13); svoboda pohybu a pobytu (14); svoboda myšlení, svědomí, náboženství (15); projev náboženství a víry (16)'],
        ['<b>2. – politická práva</b>', 'čl. 17–23', 'svoboda projevu a právo na informace, zákaz cenzury (17); petiční právo (18); shromažďovací právo (19); sdružovací právo, politické strany (20); právo podílet se na správě veřejných věcí, volební právo (21); právo na odpor (23)'],
        ['<b>3. Práva národnostních a etnických menšin</b>', 'čl. 24–25', 'příslušnost k menšině nesmí být nikomu na újmu; právo na vlastní kulturu, informace a vzdělání v mateřském jazyce, sdružování'],
        ['<b>4. Hospodářská, sociální a kulturní práva</b>', 'čl. 26–35', 'svobodná volba povolání, právo podnikat (26); odbory a stávka (27); spravedlivá odměna a pracovní podmínky (28); zvýšená ochrana žen, mladistvých, zdravotně postižených při práci (29); hmotné zabezpečení ve stáří, při nezpůsobilosti k práci, ztrátě živitele (30); ochrana zdraví (31); ochrana rodiny, rodičovství, dětí (32); <b>vzdělání</b>, povinná školní docházka, bezplatnost pro občany (33); práva k výsledkům tvůrčí duševní činnosti (34); <b>příznivé životní prostředí</b> (35)'],
        ['<b>5. Právo na soudní a jinou právní ochranu</b>', 'čl. 36–40', 'spravedlivý proces, nezávislý a nestranný soud (36); právo odepřít výpověď, právní pomoc, rovnost účastníků, tlumočník (37); zákonný soudce, veřejné projednání, bez zbytečných průtahů (38); <i>nullum crimen</i> – jen zákon stanoví, co je trestným činem (39); <b>presumpce neviny</b>, obhajoba, právo obviněného mlčet, <i>ne bis in idem</i> (40)'],
        ['<b>6. Společná ustanovení</b>', 'čl. 41–44', 'vyjmenovaných práv, hlavně hospodářských a sociálních, se lze domáhat jen v mezích prováděcích zákonů (41); cizinci (42); azyl (43); omezení některých práv u soudců, státních zástupců, ozbrojených složek (44)']
      ] },
      { t: 'tree', title: 'Členění lidských práv do skupin', root: { h: 'Lidská práva', kids: [
        { h: '1. Občanská', x: 'historicky nejstarší: život, svobody, majetek, ochrana osobnosti' },
        { h: '2. Politická', x: 'volební právo, informace, shromažďování, sdružování' },
        { h: '3. Hospodářská, sociální a kulturní', x: 'rozmach po 2. světové válce' },
        { h: 'Moderní (nová) práva', x: 'příznivé životní prostředí, ochrana spotřebitele' }
      ] } },
      { t: 'nums', title: 'Osobní svoboda – lhůty (čl. 8)', items: [
        { n: '48', u: 'hodin', x: '<b>zadržený</b> (policie ho chytila pro podezření z trestného činu): do té doby propustit, nebo předat soudu' },
        { n: '24', u: 'hodin', x: '<b>zatčený</b> (na písemný příkaz soudce): do té doby předat soudu' },
        { n: '+ 24', u: 'hodin', x: 'v obou případech má soudce od převzetí na výslech a rozhodnutí o vazbě nebo propuštění' },
        { n: '24', u: 'hodin', x: 'převzetí do ústavní zdravotnické péče bez souhlasu: oznámit soudu' },
        { n: '7', u: 'dnů', x: 'soud o tomto umístění rozhodne' }
      ] },
      { t: 'p', x: 'Lhůty se sčítají. Zadrží-li policie podezřelého v pondělí v 8:00, musí ho nejpozději ve středu v 8:00 pustit, nebo předat soudu. Soudce pak má dalších nejvýše 24 hodin, takže nejpozději ve čtvrtek v 8:00 musí být jasno, zda jde člověk do vazby, nebo domů. Něco jiného je pouhé <b>předvedení ke zjištění totožnosti</b>, když třeba nemáš u sebe doklady. Trvá jen nezbytně nutnou dobu, nejvýše 24 hodin (§ 64 zákona o Policii ČR).' },
      { t: 'warn', x: 'Přednáška řadí zjišťování totožnosti k zadržení na 48 hodin. Čtyřicetiosmihodinová lhůta se ale týká jen člověka podezřelého nebo obviněného z trestného činu (čl. 8 odst. 3 Listiny).' },
      { t: 'nums', title: 'Na jak dlouho se volí (volební období)', items: [
        { n: '4', u: 'roky', x: 'Poslanecká sněmovna' },
        { n: '4', u: 'roky', x: 'zastupitelstva obcí a krajů' },
        { n: '5', u: 'let', x: 'Evropský parlament' },
        { n: '6', u: 'let', x: 'Senát (po 1/3 každé 2 roky)' }
      ] },
      { t: 'p', x: 'Volební právo je všeobecné (od 18 let), rovné (1 hlas), přímé, tajné.' },
      { t: 'p', x: 'Poslance, senátory a prezidenta volí jen občané ČR. V <b>obecních volbách</b> a ve volbách do <b>Evropského parlamentu</b> ale mohou za podmínek stanovených zákonem hlasovat i občané jiných států EU, kteří tu žijí. Slovenka přihlášená k pobytu v Brně tak může volit brněnské zastupitelstvo, ne však Poslaneckou sněmovnu.' },
      { t: 'ul', items: [
        '<b>Nucené práce</b> (čl. 9): zákaz; výjimky – výkon trestu odnětí svobody, vojenská služba, živelné pohromy, ochrana života a zdraví.',
        '<b>Vlastnictví</b> (čl. 11): právo vlastnit a dědit; vlastnictví zavazuje; vyvlastnění nebo omezení jen ve veřejném zájmu, na základě zákona a za náhradu.',
        '<b>Obydlí</b> (čl. 12): domovní prohlídka jen pro účely trestního řízení na písemný příkaz soudce; vstup bez příkazu při ochraně života a zdraví.',
        '<b>Petiční právo</b> (čl. 18): obracet se na státní orgány a samosprávu se žádostmi, návrhy, stížnostmi; právo na řádné řízení o petici a odpověď (ne na vyhovění); nesmí zasahovat do nezávislosti soudu.',
        '<b>Shromažďovací</b> (čl. 19) a <b>sdružovací</b> (čl. 20) právo: shromáždění zaručeno každému; politické strany smějí zakládat jen občané ČR. Členem strany ale může být i občan jiného státu EU starší 18 let, který je u nás přihlášen k pobytu, jen nesmí být v přípravném výboru ani ve statutárním orgánu. Strany jsou odděleny od státu (nenahrazují státní orgány).'
      ] },
      { t: 'ul', items: [
        '<b>Právo na soudní ochranu (čl. 36–40)</b> – prvky:',
        'nezávislý a nestranný soud; soudní přezkum rozhodnutí orgánů veřejné moci; náhrada škody způsobené nezákonným rozhodnutím',
        'právo odepřít výpověď: svědek jen tehdy, když by sobě nebo osobě blízké způsobil nebezpečí trestního stíhání (čl. 37), obviněný vždy a bez důvodu (čl. 40)', 'právní pomoc a tlumočník; zákonný soudce',
        'veřejné projednání bez zbytečných průtahů; o vině a trestu rozhoduje soud; presumpce neviny; čas a možnost k přípravě obhajoby',
        'trestné je jen to, co za trestný čin označuje zákon (čl. 39)',
        '<i>ne bis in idem</i>: nikdo nesmí být opětovně stíhán pro čin, pro který již byl odsouzen nebo zproštěn obžaloby'
      ] },
      { t: 'warn', x: 'Svoboda vyznání, projevu, shromažďování a sdružování nejsou neomezená – lze je omezit zákonem v případech stanovených Listinou (např. čl. 14 odst. 3 uvádí taxativní důvody pro omezení pohybu a pobytu). Povinnosti lze ukládat jen na základě zákona (čl. 4).' },
      { t: 'p', x: 'Co přesně je <b>trestný čin</b>, upřesňuje trestní zákoník (§ 13): protiprávní čin, který trestní zákon označuje za trestný a který má znaky v něm popsané. Zpravidla je nutný úmysl, nedbalost stačí jen tam, kde to zákon výslovně říká. Trestní právo má navíc zasahovat až u společensky škodlivých činů, na které nestačí mírnější prostředek, například pokuta nebo náhrada škody (§ 12).' },
      { t: 'warn', x: 'Přednáška uvádí dva znaky trestného činu, formální a materiální (společenskou nebezpečnost). Tak to bylo v trestním zákoně z roku 1961. Dnes společenská nebezpečnost znakem trestného činu není; škodlivost činu se posuzuje v rámci zásady, že trestní právo je krajní prostředek.' }
    ] },
    { title: 'Ochránce práv a subjekty ústavního práva', blocks: [
      { t: 'p', x: 'Člověk, kterému úřad neodpovídá nebo s ním zachází nespravedlivě, se vždy nemusí nebo nemůže soudit. Ochránce práv nabízí mírnější cestu: případ prošetří a úřadu doporučí nápravu. Rozhodnutí úřadu sám zrušit nemůže, jeho síla spočívá ve zveřejnění a v autoritě. Druhá část sekce ukazuje, kdo všechno v ústavním právu vystupuje. Vedle státu a jeho orgánů to jsou i jednotlivci, kteří jsou nositeli základních práv.' },
      { t: 'versus', title: 'Veřejný ochránce práv × Evropský veřejný ochránce práv', x: 'Oba ochránci pomáhají lidem proti špatně fungujícím úřadům, liší se tím, na které úřady dosáhnou. Český veřejný ochránce práv prošetřuje postup českých úřadů včetně jejich nečinnosti, dohlíží na zacházení s lidmi omezenými na svobodě a pomáhá obětem diskriminace. Evropský veřejný ochránce práv vyšetřuje stížnosti na nesprávný postup institucí a orgánů Evropské unie, například Evropské komise. Ani jeden nemůže rozhodnutí úřadu zrušit ani změnit – mají jen doporučovací pravomoc a jejich síla spočívá v autoritě a v tom, že úřady musí na jejich zjištění reagovat.', cols: [
        { h: 'Veřejný ochránce práv (ombudsman)', items: [
          'V ČR od roku 2000',
          'Volí <b>Poslanecká sněmovna</b> na <b>6 let</b>, nejvýše 2× po sobě; musí to být bezúhonný občan ČR, aspoň <b>40 let</b>, s magisterským vzděláním a nejméně 5 lety praxe v ochraně základních práv za posledních 10 let',
          'Chrání před jednáním úřadů i jejich nečinností; dohled nad právy osob omezených na svobodě; pomáhá obětem diskriminace',
          '<b>Nemá rozhodovací pravomoc</b>, jen doporučení; vstup do úřadů, nahlížení do spisů, vysvětlení a důkazy; jedná i z vlastní iniciativy',
          'Obrátit se může každý (FO i PO) ve věci spadající do působnosti'
        ] },
        { h: 'Evropský veřejný ochránce práv', items: [
          'Zřízen Maastrichtskou smlouvou (Smlouva o EU)',
          'Volí ho Evropský parlament na své volební období, tedy na <b>5 let</b> (i opakovaně)',
          'Vyšetřuje stížnosti na nesprávný úřední postup institucí a orgánů EU (Komise, Rada, Účetní dvůr aj.); nepodléhá mu Soudní dvůr EU, když rozhoduje jako soud',
          'Obrátit se může každý občan EU a každý, kdo má v EU bydliště nebo (jako právnická osoba) sídlo',
          'Sídlo: Štrasburk, budova Evropského parlamentu'
        ] }
      ] },
      { t: 'p', x: 'Vedle veřejného ochránce práv existuje v Česku i <b>ochránce práv dětí</b>. Je to samostatná funkce s vlastními podmínkami: stačí věk 35 let, ale je nutné právnické vzdělání a praxe v ochraně práv dětí (§ 2 zákona č. 349/1999 Sb.).' },
      { t: 'tree', title: 'Subjekty ústavního práva', root: { h: 'Subjekty ústavního práva', kids: [
        { h: 'Stát a jeho orgány', kids: [
          { h: 'Zákonodárné', x: 'Parlament, PS, Senát, výbory, komise, předsedové, poslanci, senátoři' },
          { h: 'Výkonné', x: 'prezident, vláda, správní úřady, státní zastupitelství, předseda a členové vlády' },
          { h: 'Soudní', x: 'Ústavní soud, soudy, soudci, přísedící, senáty' }
        ] },
        { h: 'Územní útvary', x: 'jednají za ně jejich orgány', kids: [
          { h: 'Územní korporace veřejného práva', x: 'stát, kraje, obce' },
          { h: 'Jiné územní útvary', x: 'volební kraje, volební obvody' }
        ] },
        { h: 'Fyzické osoby', x: 'státní občané, cizinci, osoby bez státního občanství, občané obce' },
        { h: 'Skupiny fyzických osob', kids: [
          { h: 'Organizované s právní subjektivitou', x: 'politické strany a hnutí, spolky, církve' },
          { h: 'Organizované bez právní subjektivity', x: 'přípravný výbor politické strany, petiční výbor' },
          { h: 'Neorganizované', x: 'lid v referendu, národnostní menšina' }
        ] }
      ] } }
    ] }
  ],
  mistakes: [
    'Zaměnit počty a věk: PS = 200 poslanců, 4 roky, pasivní právo <b>21</b>; Senát = 81 senátorů, 6 let, pasivní právo <b>40</b>; prezident 5 let, 40 let.',
    'Tvrdit, že Senát lze rozpustit – nelze; rozpustit lze jen Poslaneckou sněmovnu.',
    'Zaměnit většiny: prostá (nadpoloviční většina přítomných), usnášeníschopnost (1/3 členů), ústavní zákon (3/5 všech poslanců + 3/5 přítomných senátorů).',
    'Zaměnit volební systémy: PS = poměrné zastoupení, Senát = většinový.',
    'Zaměnit vládu a Poslaneckou sněmovnu: vláda odpovídá PS (ne Senátu ani prezidentovi), členy jmenuje prezident.',
    'Zaměnit Ústavní soud a Nejvyšší soud / soustavu obecných soudů – ÚS (Brno) <b>není</b> součástí soustavy obecných soudů a nerozhoduje o věcech jako odvolací soud.',
    'Tvrdit, že Listina je součástí Ústavy jako její kapitola – je samostatnou součástí ústavního pořádku (vyhlášena pod č. 2/1993 Sb.).',
    'Zaměnit právo na život, osobní svobodu a lhůty (zadržený 48 h × zatčený 24 h do předání soudu, v obou případech pak nejvýše 24 h pro soudce) a práva vyhrazená občanům (volby do Parlamentu, zakládání politických stran, bezplatné vzdělání).',
    'Tvrdit, že cizinec u nás nesmí volit nikdy – občan jiného státu EU může za zákonných podmínek volit obecní zastupitelstvo a Evropský parlament.'
  ],
  qa: [
    { q: 'Co tvoří ústavní pořádek ČR?', a: 'Ústava (1/1993 Sb.), Listina základních práv a svobod (2/1993 Sb.), ústavní zákony přijaté podle Ústavy, ústavní zákony ČSR/FS/ČNR upravující státní hranice a ústavní zákony ČNR přijaté po 6. 6. 1992 (čl. 112). Jde o tzv. polylegální ústavu.' },
    { q: 'Jak je členěna Ústava ČR?', a: 'Preambule + 8 hlav (končí čl. 113): 1. základní ustanovení, 2. moc zákonodárná, 3. moc výkonná (prezident, vláda), 4. moc soudní (ÚS, soudy), 5. NKÚ, 6. ČNB, 7. územní samospráva, 8. přechodná a závěrečná ustanovení.' },
    { q: 'Porovnejte Poslaneckou sněmovnu a Senát (počet, volební období, systém, věkové hranice).', a: 'PS: 200 poslanců, 4 roky, poměrný systém, aktivní právo 18, pasivní 21, lze rozpustit v případech podle čl. 35. Senát: 81 senátorů, 6 let (1/3 se obměňuje každé 2 roky), většinový systém, aktivní 18, pasivní 40, nelze rozpustit.' },
    { q: 'Jaká většina je potřeba ke schválení ústavního zákona?', a: '3/5 všech poslanců a 3/5 přítomných senátorů (čl. 39 odst. 4); stejná většina i k souhlasu s ratifikací mezinárodní smlouvy o přenosu pravomocí (čl. 10a). Běžný zákon: nadpoloviční většina přítomných (při přítomnosti alespoň 1/3 členů).' },
    { q: 'Senát vrátil Sněmovně zákon s pozměňovacími návrhy. Co bude dál?', a: 'Sněmovna nejprve hlasuje o znění Senátu; stačí většina přítomných. Neprojde-li, hlasuje o svém původním znění a k přijetí potřebuje nadpoloviční většinu všech poslanců (101 hlasů). U ústavních zákonů a zákonů podle čl. 40 (např. volební zákon) Senát přehlasovat nelze.' },
    { q: 'Kazuistika: Pepovi je 20 let a je občanem ČR. Může volit do Poslanecké sněmovny? Může kandidovat? A do Senátu?', a: 'Volit může (aktivní právo od 18 let). Kandidovat do PS nemůže (pasivní právo od 21 let) a do Senátu také ne (40 let).' },
    { q: 'Kdo může podat návrh zákona (zákonodárná iniciativa)?', a: 'Jednotliví poslanci, skupina poslanců, Senát, vláda a zastupitelstvo vyššího územního samosprávného celku (kraje) – čl. 41 Ústavy.' },
    { q: 'Jaké je postavení prezidenta republiky?', a: 'Hlava státu, volená přímo na 5 let, nejvýše 2 období po sobě, od 40 let; z výkonu funkce není nikomu odpovědný. Zastupuje stát navenek, jmenuje předsedu a členy vlády, soudce, členy Bankovní rady ČNB, v případech podle čl. 35 rozpouští PS, je vrchní velitel ozbrojených sil, ratifikuje smlouvy a uděluje amnestii (tyto akty podle čl. 63 se spolupodpisem předsedy vlády nebo pověřeného ministra). Po dobu funkce ho nelze stíhat trestně ani za přestupek; Senát se souhlasem PS může podat ústavní žalobu pro velezradu nebo hrubé porušení Ústavy či jiné součásti ústavního pořádku.' },
    { q: 'Jak se skládá vláda a komu odpovídá?', a: 'Z předsedy, místopředsedů a ministrů; odpovídá Poslanecké sněmovně. Předsedu jmenuje prezident, ostatní členy na návrh předsedy vlády. Do 30 dnů po jmenování žádá vláda Sněmovnu o důvěru. Vydává nařízení vlády k provedení zákona (čl. 78).' },
    { q: 'Co je Ústavní soud a čím se liší od obecných soudů?', a: 'Samostatný specializovaný nezávislý orgán soudní moci (Brno), ochránce ústavnosti, není součástí soustavy obecných soudů. 15 soudců na 10 let. Ruší zákony v rozporu s ústavním pořádkem a jiné předpisy v rozporu i se zákonem, rozhoduje o ústavních stížnostech proti pravomocným rozhodnutím a jiným zásahům veřejné moci a o souladu mezinárodních smluv s ústavním pořádkem. Ve věci samé rozhoduje nálezem, jinak usnesením; vykonatelná rozhodnutí zavazují všechny orgány a osoby.' },
    { q: 'Jakou funkci mají NKÚ a ČNB?', a: 'NKÚ je nezávislý orgán kontrolující hospodaření se státním majetkem a plnění státního rozpočtu (zákon č. 166/1993 Sb.). ČNB je ústřední a emisní banka, jejím hlavním cílem je cenová stabilita; pečuje i o finanční stabilitu a dohlíží na finanční trh; Bankovní rada má 7 členů jmenovaných prezidentem na 6 let (max. 2×).' },
    { q: 'Jak je organizována územní samospráva ČR?', a: 'Dvoustupňově: obce (základní ÚSC, cca 6 254; zákon 128/2000 Sb.) a kraje (vyšší ÚSC, 14 vč. Prahy; zákony 129/2000 a 131/2000 Sb.). Samosprávu vykonávají volená zastupitelstva, která mohou vydávat obecně závazné vyhlášky.' },
    { q: 'Jak se člení práva v Listině?', a: 'Obecná ustanovení (čl. 1–4); občanská práva a svobody (5–16); politická práva (17–23); práva menšin (24–25); hospodářská, sociální a kulturní práva (26–35); právo na soudní a jinou ochranu (36–40); společná ustanovení (41–44). Jde o 6 hlav s preambulí.' },
    { q: 'Kazuistika: Policie zadrží Pepu pro podezření z trestného činu. Dokdy ho musí propustit nebo předat soudu? Co když šlo o zatčení na příkaz soudce?', a: 'Zadrženého musí policie do <b>48 hodin</b> propustit, nebo předat soudu. Zatčeného na příkaz soudce musí předat soudu do <b>24 hodin</b>. V obou případech má soudce od převzetí nejvýše dalších <b>24 hodin</b> na to, aby ho vyslechl a rozhodl o vazbě nebo propuštění (čl. 8 Listiny).' },
    { q: 'Čím se liší občanská, politická a hospodářská, sociální a kulturní práva?', a: '<b>Občanská</b> chrání člověka před státem (život, svoboda, obydlí, vlastnictví). <b>Politická</b> umožňují podílet se na veřejném životě (projev, shromažďování, volby). <b>Hospodářská, sociální a kulturní</b> vyžadují, aby stát něco zajistil (vzdělání, zdravotní péče, zabezpečení ve stáří); většiny z nich se lze domáhat jen v mezích prováděcích zákonů (čl. 41).' },
    { q: 'Jaké jsou znaky lidských práv podle Listiny?', a: 'Jsou přirozená – nezadatelná, nezrušitelná, nepromlčitelná a nezcizitelná; zaručují se všem bez rozdílu a stát je musí garantovat a zajistit jejich dodržování.' },
    { q: 'Kdo je veřejný ochránce práv a jaké má pravomoci?', a: 'Ombudsman, volený Poslaneckou sněmovnou na 6 let (max. 2× po sobě; bezúhonný občan ČR od 40 let s magisterským vzděláním a pětiletou praxí v ochraně práv). Chrání před nezákonným jednáním či nečinností úřadů, dohlíží na místa omezení svobody, pomáhá obětem diskriminace. Nemá rozhodovací pravomoc, jen doporučení; může šetřit v úřadech, nahlížet do spisů a jednat i z vlastní iniciativy. Podnět může podat FO i PO.' }
  ]
});
