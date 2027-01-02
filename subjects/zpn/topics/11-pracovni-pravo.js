registerTopic({
  id: 'pracovni-pravo', order: 13, icon: '👷', title: 'Pracovní právo', src: 'podklady', lec: [8], where: 'Přednáška Pracovní právo I. (JUDr. Cvik, 10. 12. 2025); sekce označené „doplněno“ jsou mimo podklady',
  summary: 'Pojem, funkce a prameny pracovního práva, vztah k občanskému právu, pracovněprávní vztahy a jejich účastníci, závislá práce, vznik pracovního poměru, pracovní smlouva a zkušební doba; doplněno: doba určitá, dohody, skončení pracovního poměru, pracovní doba, dovolená, mzda, odpovědnost za škodu, BOZP a diskriminace.',
  vocab: [
    {w:'ZP',x:'Zákoník práce – zákon č. 262/2006 Sb., základní předpis pracovního práva.'},
    {w:'Subsidiarita',x:'Obecný předpis (občanský zákoník) se použije jen tam, kde zvláštní předpis (zákoník práce) nic neurčuje (§ 4 ZP).'},
    {w:'Kogentní × dispozitivní norma',x:'Kogentní norma platí vždy a nelze ji smlouvou obejít; od dispozitivní se lze dohodou odchýlit.'},
    {w:'OSVČ, „práce na IČO“',x:'Podnikající fyzická osoba; pokud ve skutečnosti vykonává závislou práci, jde o tzv. švarcsystém.'},
    {w:'Esenciální náležitost',x:'Podstatná část smlouvy, bez které smlouva nevznikne (u pracovní smlouvy druh práce, místo, den nástupu).'},
    {w:'Kolektivní smlouva',x:'Dohoda odborů se zaměstnavatelem o podmínkách platných pro zaměstnance; je pramenem pracovního práva.'},
    {w:'Průměrný výdělek',x:'Průměr mzdy zaměstnance za předchozí čtvrtletí; základ pro odstupné, náhrady a limit odpovědnosti za škodu.'},
    {w:'BOZP',x:'Bezpečnost a ochrana zdraví při práci – pravidla, jak předcházet pracovním úrazům a nemocem.'}
  ],
  key: [
    '<b>Pracovní právo</b>: soubor právních norem upravujících vztahy vznikající nebo související s výkonem <b>závislé práce</b>; samostatné odvětví řazené k „sociálním právům“ – individuální, kolektivní pracovní právo a úprava zaměstnanosti.',
    '<b>Funkce</b>: <b>ochranná</b> (nejdůležitější), organizační, výchovná. <b>Prameny</b>: Ústava a LZPS, mezinárodní smlouvy, zákony (ZP 262/2006 Sb.), vyhlášky a nařízení, <b>kolektivní smlouvy</b>, právo EU. Občanský zákoník se použije až <b>podpůrně</b> (§ 4 ZP).',
    '<b>Zaměstnavatel</b> = FO nebo PO; <b>zaměstnanec</b> = jen FO. ZP se nevztahuje na OSVČ, výkon veřejné funkce ani „práci na IČO“.',
    '<b>Závislá práce</b> (§ 2): čtyři znaky – nadřízenost a podřízenost, jménem zaměstnavatele, podle jeho pokynů, osobně. Podmínky: za mzdu, na náklady a odpovědnost zaměstnavatele, v pracovní době, na pracovišti.',
    '<b>Základní pracovněprávní vztahy</b> (§ 3): <b>pracovní poměr</b> a <b>dohody</b> o pracích mimo pracovní poměr (DPP, DPČ). Pracovní poměr vzniká <b>pracovní smlouvou</b> nebo <b>jmenováním</b> (§ 33).',
    '<b>Pracovní smlouva</b> (§ 34): povinně <b>druh práce, místo výkonu práce, den nástupu</b>. Bez sjednané doby = <b>doba neurčitá</b> (§ 39). Chybějící údaje sdělí zaměstnavatel písemně do <b>7 dnů</b>.',
    '<b>Zkušební doba</b>: písemně, nejvýše <b>4 měsíce</b> (vedoucí <b>8</b>) a nejvýše polovina doby určité. Přednáška uvádí starší 3 a 6 měsíců.',
    '<b>Skončení</b>: dohoda, výpověď (zaměstnavatel jen z důvodů § 52; zpravidla 2 měsíce od doručení), okamžité zrušení, zrušení ve zkušební době, uplynutí doby, smrt. V ochranné době zaměstnavatel výpověď zpravidla dát nesmí.'
  ],
  sections: [
    { title: 'Pojem, funkce a prameny pracovního práva', blocks: [
      { t: 'p', x: 'Zaměstnanec a zaměstnavatel uzavírají smlouvu, ale nejsou ve stejném postavení. Zaměstnanec na výdělku obvykle závisí, pracuje podle pokynů a jednotlivě má malou vyjednávací sílu. Kdyby platila úplná smluvní volnost, horší podmínky by mu mohly být snadno vnuceny. Pracovní právo proto stanoví minimum, pod které se strany dohodou dostat nesmějí. Odtud plyne i to, že je jeho nejdůležitější funkcí ochrana.' },
      { t: 'def', term: 'Pracovní právo', x: 'Soubor právních norem upravujících společenské vztahy vznikající nebo související s <b>výkonem závislé práce</b>.', items: ['samostatné právní odvětví, řazené k tzv. „sociálním právům“', 'upravuje tři oblasti: <b>individuální</b> pracovní právo, <b>kolektivní</b> pracovní právo a <b>právní úpravu zaměstnanosti</b>'] },
      { t: 'icons', title: 'Funkce pracovního práva', items: [
        { i: '🛡️', h: 'Ochranná', x: 'nejdůležitější a převažující – chrání zaměstnance' },
        { i: '🗂️', h: 'Organizační', x: 'rámec a podmínky pracovního procesu: míra práce, odměny, pravidla trhu práce' },
        { i: '🎓', h: 'Výchovná', x: 'přispívá ke zvyšování kultury výkonu práce' }
      ] },
      { t: 'table', head: ['Pramen pracovního práva', 'Poznámka'], rows: [
        ['Ústava a Listina základních práv a svobod', 'ústavní základ'],
        ['Mezinárodní smlouvy', ''],
        ['Zákony, vyhlášky, nařízení vlády', 'zejm. zákon č. 262/2006 Sb., zákoník práce'],
        ['<b>Kolektivní smlouvy</b>', 'specifický pramen pracovního práva'],
        ['Evropské (komunitární) právo', '']
      ] },
      { t: 'ul', items: [
        '<b>Základní předpisy</b>: zákon č. 262/2006 Sb., zákoník práce; zákon č. 2/1991 Sb., o kolektivním vyjednávání; zákon č. 198/2009 Sb., antidiskriminační zákon; zákon č. 89/2012 Sb., občanský zákoník (účinnost 1. 1. 2014); zákon č. 373/2011 Sb., o specifických zdravotních službách; zákon č. 309/2006 Sb., o zajištění dalších podmínek BOZP; nařízení vlády č. 590/2006 Sb. (jiné důležité osobní překážky v práci).',
        '<b>Vztah k občanskému právu</b>: princip <b>subsidiarity</b> vyjádřený v <b>§ 4 ZP</b> – občanský zákoník se použije, neupravuje-li věc zákoník práce. Možnosti <b>odchýlit se</b> od ZP upravuje <b>§ 4a ZP</b>.'
      ] }
    ] },
    { title: 'Pracovněprávní vztahy a závislá práce', blocks: [
      { t: 'p', x: 'Zákoník práce chrání toho, kdo pracuje pod cizím vedením. Proto je nejdůležitější otázkou, zda jde o <b>závislou práci</b>. Pokud ano, vzniká <b>pracovněprávní vztah</b> mezi zaměstnancem a zaměstnavatelem a zákoník platí celý, ať smlouvu strany nazvou jakkoli. Pokud ne, například když si firma objedná malíře, který pracuje po svém a pro řadu dalších zákazníků, řídí se vztah občanským zákoníkem.' },
      { t: 'def', term: 'Závislá práce (§ 2)', x: 'Práce, která má současně čtyři znaky:', items: ['zaměstnavatel je <b>nadřízený</b> a zaměstnanec podřízený', 'koná se <b>jménem zaměstnavatele</b>', 'koná se <b>podle jeho pokynů</b>', 'zaměstnanec ji koná <b>osobně</b>, nemůže za sebe poslat někoho jiného', 'z toho plynou podmínky: za mzdu, plat nebo odměnu, na náklady a odpovědnost zaměstnavatele, v pracovní době a na pracovišti'] },
      { t: 'versus', title: 'Zaměstnavatel × zaměstnanec', x: 'Subjekty individuálních pracovněprávních vztahů jsou osoby fyzické a právnické, ale ne v obou rolích stejně. Zaměstnavatelem může být firma (s.r.o., a.s.) i člověk, například živnostník, který si najme pomocníka. Zaměstnancem může být jen fyzická osoba, protože závislou práci vykonává výlučně osobně – firma nemůže být „zaměstnancem“ jiné firmy; když spolu firmy spolupracují, jde o obchodní vztah mezi podnikateli, ne o pracovní poměr.', cols: [
        { h: 'Zaměstnavatel', items: ['právnická osoba', 'fyzická osoba', 'zaměstnává FO v pracovněprávním vztahu'] },
        { h: 'Zaměstnanec', items: ['<b>pouze fyzická osoba</b>', 'vykonává závislou práci osobně'] }
      ] },
      { t: 'svg', title: 'Znaky a podmínky závislé práce', x: ZPN.zavislaPrace(), cap: 'Uprostřed pojem závislé práce. Vlevo modře tři znaky podle § 2 odst. 1, vpravo oranžově čtyři podmínky výkonu podle § 2 odst. 2; teprve všechny dohromady tvoří závislou práci. Dole: závislou práci lze konat jen v základním pracovněprávním vztahu.' },
      { t: 'warn', x: '<b>Švarcsystém</b>: kurýr má živnostenský list a vystavuje faktury, ale jezdí v určené směny, podle pokynů a pod značkou firmy. Ve skutečnosti koná závislou práci a tu lze konat jen v základním pracovněprávním vztahu (§ 3). „Práce na IČO“ je pak nelegální. Skutečný podnikatel, který pracuje samostatně a vlastním jménem, pod zákoník práce nespadá.' },
      { t: 'svg', title: 'Základní pracovněprávní vztahy', x: ZPN.pracVztahy(), cap: 'Strom § 3 ZP: základní pracovněprávní vztahy jsou pracovní poměr (vzniká pracovní smlouvou nebo jmenováním, § 33) a právní vztahy z dohod o pracích konaných mimo pracovní poměr – dohoda o provedení práce (DPP) a dohoda o pracovní činnosti (DPČ).' }
    ] },
    { title: 'Vznik pracovního poměru a pracovní smlouva', blocks: [
      { t: 'p', x: 'Pracovní poměr vzniká nejčastěji <b>pracovní smlouvou</b>. U některých vedoucích míst, hlavně ve státní správě a u ředitelů veřejných institucí, vzniká <b>jmenováním</b> (§ 33 ZP). Smlouva nemusí být dlouhá, ale tři věci v ní chybět nesmějí: co budeš dělat, kde a odkdy. Všechno ostatní, například mzdu, dovolenou nebo pracovní dobu, může určit zákon, mzdový výměr nebo informace, kterou ti zaměstnavatel předá.' },
      { t: 'def', term: 'Pracovní smlouva', x: 'Dvoustranné právní jednání mezi zaměstnancem a zaměstnavatelem, na jehož základě vzniká pracovní poměr.', items: ['obsah a náležitosti: <b>§ 34 ZP</b>', 'povinné (podstatné, esenciální) náležitosti: <b>a) druh práce, b) místo výkonu práce, c) den nástupu do práce</b>'] },
      { t: 'def', term: 'Zkušební doba (§ 35)', x: 'Začátek pracovního poměru, během kterého si obě strany ověřují, zda jim spolupráce vyhovuje, a mohou ji rychle ukončit.', items: ['nejvýše <b>4 měsíce</b>, u vedoucího zaměstnance <b>8 měsíců</b> ode dne vzniku pracovního poměru', 'u doby určité navíc nejvýše <b>polovina</b> sjednané doby: u smlouvy na šest měsíců tedy tři měsíce', 'sjednává se <b>písemně</b> a nejpozději v den vzniku pracovního poměru, zpětně to nejde', 'do těchto mezí ji lze písemnou dohodou prodloužit; sama se prodlužuje o celé směny, které zaměstnanec neodpracoval (nemoc, dovolená)'] },
      { t: 'ul', items: [
        '<b>Doba trvání</b> (§ 39): není-li ve smlouvě písemně sjednána doba určitá, trvá pracovní poměr po <b>dobu neurčitou</b>.',
        '<b>Informace</b> (§ 37): co ve smlouvě chybí (dovolená, pracovní doba, mzda, výpověď), sdělí zaměstnavatel písemně do <b>7 dnů</b> od vzniku pracovního poměru.'
      ] },
      { t: 'warn', x: 'Přednáška uvádí starší čísla: zkušební dobu nejvýše <b>3 měsíce</b> (vedoucí 6) a informaci do <b>1 měsíce</b>. Zkušební dobu prodloužila novela účinná od 1. 6. 2025 (zák. č. 120/2025 Sb.).' },
      { t: 'ex', x: 'Pepa podepíše smlouvu „programátor, Praha, nástup 1. 3.“ a o době trvání v ní nic není. Smlouva má všechny tři podstatné náležitosti, takže pracovní poměr vznikne 1. 3., a to na <b>dobu neurčitou</b>. Zkušební dobu má, jen byla-li písemně sjednána nejpozději 1. 3. Údaje o dovolené a pracovní době mu zaměstnavatel sdělí písemně do 8. 3.' }
    ] },
    { title: 'Doba určitá, dohody a změny pracovního poměru (doplněno)', blocks: [
      { t: 'p', x: 'Zaměstnanec chce jistotu, zaměstnavatel pružnost. Nejvíc jistoty dává pracovní poměr na dobu neurčitou, protože ho zaměstnavatel může ukončit jen ze zákonných důvodů. Doba určitá a dohody jsou pružnější, a proto jim zákon dává meze. Kdyby je neměly, zaměstnavatelé by stálou práci zakrývali řetězem krátkých smluv.' },
      { t: 'def', term: 'Pracovní poměr na dobu určitou (§ 39)', x: 'Skončí sám uplynutím sjednané doby. Platí pro něj pravidlo „3 × 3“:', items: ['jeden pracovní poměr nejdéle na <b>3 roky</b>', 'opakovat nebo prodloužit ho lze nejvýše <b>dvakrát</b>, celkem tedy nejvýše 9 let', 'záskok za mateřskou, otcovskou nebo rodičovskou: počet opakování není omezen, celkem ale také nejvýše 9 let', 'po přestávce 3 let se počítá znovu od začátku', 'jiná pravidla lze zavést jen pro vážné provozní důvody nebo zvláštní povahu práce, a to písemnou dohodou s odbory'] },
      { t: 'p', x: 'Pracuje-li zaměstnanec po uplynutí doby dál a zaměstnavatel o tom ví, mění se poměr na dobu neurčitou (§ 65). Pracovní poměr může být i na <b>kratší úvazek</b>, než je plná týdenní doba. Zvláštním typem je <b>agenturní zaměstnávání</b>: zaměstnavatelem je agentura, práci ale přiděluje firma, ke které zaměstnance dočasně poslala.' },
      { t: 'table', head: ['', 'DPP – dohoda o provedení práce (§ 75)', 'DPČ – dohoda o pracovní činnosti (§ 76)'], rows: [
        ['Rozsah', 'nejvýše <b>300 hodin za kalendářní rok</b> u jednoho zaměstnavatele, všechny DPP se sčítají', 'v průměru nejvýše <b>polovina</b> týdenní pracovní doby, počítáno nejdéle za 52 týdnů'],
        ['Typické použití', 'jednorázová nebo občasná práce, brigáda', 'pravidelná práce na malý úvazek'],
        ['Forma', 'písemná', 'písemná'],
        ['Dovolená', 'ano, trvá-li dohoda v roce aspoň 28 dnů a odpracuje-li se aspoň 80 hodin', 'ano, za stejných podmínek'],
        ['Výpověď', 'bez důvodu, 15 dnů od doručení, není-li sjednáno jinak', 'stejně'],
        ['Odstupné', 'ne', 'ne']
      ] },
      { t: 'ex', x: 'Studentka odpracuje na DPP v kavárně od ledna do června 200 hodin. Ve stejném roce může u téže kavárny na DPP odpracovat už jen 100 hodin. U jiného zaměstnavatele má vlastních 300 hodin. Chce-li v kavárně zůstat na dva dny v týdnu celý rok, hodí se DPČ.' },
      { t: 'warn', x: 'Dřívější poučka „na DPP není dovolená ani výpověď“ už <b>neplatí</b>, dovolená se na dohody vztahuje od roku 2024. Hranice odměny, od které se platí sociální a zdravotní pojištění, se každý rok mění.' },
      { t: 'p', x: '<b>Změny pracovního poměru.</b> Obsah smlouvy se mění zásadně jen písemnou <b>dohodou</b> (dodatkem). Bez souhlasu lze zaměstnance <b>převést na jinou práci</b> jen ze zákonných důvodů (§ 41), např. když podle lékaře nesmí dosavadní práci dělat. K <b>přeložení</b> do jiného místa je souhlas potřeba vždy (§ 43). Přejde-li podnik na nového majitele, přecházejí na něj i zaměstnanci (§ 338).' }
      ] },
      { title: 'Skončení pracovního poměru (doplněno)', blocks: [
      { t: 'p', x: 'Zaměstnanec může odejít kdykoli a důvod uvádět nemusí. Zaměstnavatel takovou volnost nemá, protože ztráta práce znamená ztrátu příjmu. Může dát výpověď jen z důvodů, které zákon vyjmenovává, musí ji dát písemně a v některých životních situacích ji dát nesmí vůbec. Při každém případu si proto polož tři otázky: kdo poměr končí, z jakého důvodu a zda zaměstnanec není v ochranné době.' },
      { t: 'table', head: ['Způsob skončení', 'Kdo / jak', 'Poznámky'], rows: [
        ['<b>Dohoda</b> (§ 49)', 'oba společně, písemně', 'kdykoli a k jakémukoli dni'],
        ['<b>Výpověď</b> (§ 50–52)', 'zaměstnavatel jen z <b>důvodů v § 52</b>, zaměstnanec <b>i bez důvodu</b>; písemně a doručit', 'výpovědní doba nejméně <b>2 měsíce</b>; u důvodů na straně zaměstnance (§ 52 písm. f–h) nejméně <b>1 měsíc</b>. Běží <b>ode dne doručení</b>'],
        ['<b>Okamžité zrušení zaměstnavatelem</b> (§ 55)', 'jen pro zvlášť hrubé porušení povinností nebo odsouzení k vězení za úmyslný trestný čin', 'do <b>3 měsíců</b> od zjištění důvodu, nejpozději do <b>15 měsíců</b> od jeho vzniku (§ 58)'],
        ['<b>Okamžité zrušení zaměstnancem</b> (§ 56)', 'nevyplacená mzda 15 dnů po splatnosti, nebo práce vážně ohrožuje jeho zdraví a jinou nedostal', 'do <b>2 měsíců</b> od zjištění, nejpozději do <b>1 roku</b> (§ 59)'],
        ['<b>Zrušení ve zkušební době</b> (§ 66)', 'obě strany, písemně, bez důvodu', 'končí dnem doručení; zaměstnavatel nesmí zrušit poměr v prvních <b>14 dnech</b> pracovní neschopnosti'],
        ['<b>Uplynutí doby</b>', 'u poměru na dobu určitou', 'pracuje-li zaměstnanec s vědomím zaměstnavatele dál, mění se na dobu neurčitou'],
        ['<b>Smrt zaměstnance</b> (§ 328)', 'zaniká přímo ze zákona', 'nevyplacená mzda do trojnásobku průměrného výdělku připadne postupně manželovi nebo partnerovi, dětem a rodičům ze společné domácnosti; zbytek se dědí']
      ] },
      { t: 'def', term: 'Výpovědní důvody zaměstnavatele (§ 52)', x: 'Jiný důvod použít nelze. Ve výpovědi musí být popsán tak, aby nešel zaměnit, a později se nesmí měnit.', items: ['<b>organizační</b> (a–c): zaměstnavatel nebo jeho část se ruší, stěhuje, nebo je zaměstnanec nadbytečný', '<b>zdravotní</b> (d, e): podle posudku nesmí dlouhodobě dělat svou práci, nebo dosáhl nejvyšší přípustné dávky škodlivin', '<b>nesplňování předpokladů nebo požadavků</b> (f): u špatných výsledků jen po písemné výzvě v posledních 12 měsících', '<b>porušení povinností</b> (g): závažné; méně závažné jen soustavné a po písemném upozornění v posledních 6 měsících', '<b>hrubé porušení režimu na nemocenské</b> (h)'] },
      { t: 'ex', x: 'Zaměstnavatel doručí Evě výpověď pro nadbytečnost 10. března. Dvouměsíční výpovědní doba skončí 10. května. Kdyby šlo o soustavné porušování povinností, stačil by měsíc a poměr by skončil 10. dubna. Dříve se čekalo na první den následujícího měsíce.' },
      { t: 'table', head: ['Kdy', 'Kolik (násobek průměrného měsíčního výdělku)'], rows: [
        ['<b>Odstupné</b> z organizačních důvodů (výpověď nebo dohoda), poměr trval méně než 1 rok', 'nejméně <b>1násobek</b>'],
        ['– aspoň 1 rok, ale méně než 2 roky', 'nejméně <b>2násobek</b>'],
        ['– aspoň 2 roky', 'nejméně <b>3násobek</b>'],
        ['<b>Odstupné</b> při dosažení nejvyšší přípustné dávky škodlivin', 'nejméně <b>12násobek</b>'],
        ['Ztráta způsobilosti kvůli <b>pracovnímu úrazu nebo nemoci z povolání</b>', '<b>12násobek</b>; nejde už o odstupné, ale o jednorázovou náhradu (§ 271ca)'],
        ['Ztráta způsobilosti kvůli běžné nemoci, porušení povinností, výpověď daná zaměstnancem', 'nic']
      ] },
      { t: 'def', term: 'Ochranná doba (§ 53)', x: 'Období, kdy zaměstnavatel nesmí dát výpověď, protože by zaměstnance zasáhla ve zvlášť zranitelné chvíli.', items: ['pracovní neschopnost', '<b>těhotenství</b>, mateřská, otcovská a rodičovská dovolená', 'vojenské cvičení, výkon veřejné funkce, ošetřování dítěte do 10 let'] },
      { t: 'p', x: '<b>Výjimky</b> (§ 54): výpověď v ochranné době dát lze, když se ruší zaměstnavatel nebo jeho část. Přestěhování zaměstnavatele je výjimkou jen u některých zaměstnanců, ne u těhotných a rodičů na mateřské. Nemocný zaměstnanec není chráněn ani při porušení povinností. Těhotné lze jinak dát výpověď jen pro porušení, které by jinak stačilo k okamžitému zrušení, a na mateřské ani to ne. <b>Nadbytečnost výjimkou není.</b> Okamžitě zrušit poměr s těhotnou nebo s rodičem na rodičovské dovolené nelze nikdy. Zaměstnanec sám může výpověď dát kdykoli.' },
      { t: 'ex', x: 'Pepa pracuje u firmy 3 roky a firma při reorganizaci zruší jeho pozici. Dostane výpověď pro nadbytečnost s výpovědní dobou 2 měsíce a odstupné ve výši 3 průměrných výdělků. Kdyby byl v den doručení výpovědi v pracovní neschopnosti, byla by výpověď neplatná: nadbytečnost z ochranné doby výjimku nedává. Výjimkou by bylo zrušení celé firmy nebo její části, ve které pracuje.' },
      { t: 'warn', x: 'Neplatná výpověď nezmizí sama. Zaměstnanec má písemně oznámit, že trvá na dalším zaměstnávání, a do <b>2 měsíců</b> ode dne, kdy měl poměr skončit, podat <b>žalobu</b> (§ 69, 72). Když to neudělá, pracovní poměr skončí.' }
    ] },
    { title: 'Pracovní doba, odpočinek, dovolená, mzda (doplněno)', blocks: [
      { t: 'p', x: 'Unavený člověk dělá chyby a ničí si zdraví. Zákoník práce proto určuje, kolik hodin se smí pracovat, kdy musí přijít odpočinek a kolik dovolené dostane každý. Kdo pracuje přesčas, v noci nebo ve svátek, má za to dostat něco navíc. Odměna se jmenuje mzda u soukromých firem a plat u státu a obcí, a nejde jen o jiné slovo: plat určuje hlavně zákon a tabulky, mzdu dohoda.' },
      { t: 'table', head: ['Téma', 'Pravidlo'], rows: [
        ['<b>Stanovená týdenní pracovní doba</b> (§ 79)', '<b>40 hodin</b>; ve dvousměnném provozu 38,75, v třísměnném a nepřetržitém 37,5 hodiny. Kratší úvazek lze písemně sjednat'],
        ['<b>Přesčas</b> (§ 93)', '<b>nařízený</b>: nejvýše 8 hodin týdně a 150 hodin ročně; víc jen po dohodě. <b>Celkem</b> průměrně nejvýše 8 hodin týdně, tj. 208 hodin za 26 týdnů (v kolektivní smlouvě 416 hodin za 52 týdnů). Přesčas vybraný jako náhradní volno se do limitu nepočítá. Příplatek ke mzdě nejméně <b>25 %</b>, nebo náhradní volno'],
        ['<b>Noční práce</b>', '22:00–6:00; příplatek ke mzdě 10 %, lze sjednat i jinak; k platu 20 %'],
        ['<b>Doba odpočinku</b>', 'mezi směnami min. <b>11 hodin</b> (§ 90); týdenní nepřetržitý odpočinek min. <b>35 hodin</b> (§ 92); přestávka na jídlo a oddech <b>30 min</b> po max. 6 hodinách (§ 88)'],
        ['<b>Práce ve svátek</b>', 'mzda a k ní <b>placené náhradní volno</b>; místo volna lze dohodnout příplatek nejméně 100 % průměrného výdělku'],
        ['<b>Dovolená</b> (§ 211 an.)', 'nejméně <b>4 týdny</b>; zaměstnanci, kteří dostávají plat (stát, obce), <b>5 týdnů</b>; pedagogičtí a akademičtí pracovníci <b>8 týdnů</b>. Nevybraná se <b>proplácí</b> jen při skončení pracovního poměru'],
        ['Pracovní volno', 'překážky v práci (návštěva lékaře, svatba, pohřeb, očekávaný porod)'],
        ['<b>Práce na dálku</b> (§ 317)', 'jen na základě <b>písemné dohody</b>; nařídit ji lze pouze tehdy, stanoví-li to opatření úřadu (např. při epidemii). Dohodu lze vypovědět s 15denní dobou, není-li sjednáno jinak. Náklady se hradí podle skutečnosti nebo paušálem, dohoda může náhradu předem vyloučit']
      ] },
      { t: 'table', head: ['', 'Mzda (soukromá sféra)', 'Plat (veřejná sféra)'], rows: [
        ['Zdroj', 'sjednaná ve smlouvě / výměr mzdy / mzdový předpis', 'stanoví zákon (platové tarify) – stát, kraje, obce, příspěvkové org.'],
        ['Zaměstnavatel', 'podnikatelé, soukromé PO, veřejné vysoké školy a další', 'stát, územní samosprávné celky, příspěvkové a rozpočtové organizace'],
        ['Splatnost', 'do konce měsíce následujícího po měsíci, za který náleží (§ 141)', 'stejně'],
        ['Dolní hranice', 'minimální mzda', 'platové tarify, zaručený plat']
      ] },
      { t: 'p', x: '<b>Minimální mzda</b> je pro rok 2027 při 40 hodinách týdně <b>24 900 Kč</b> měsíčně, nebo 148,30 Kč za hodinu. Každý rok ji vyhlašuje ministerstvo práce (sdělení č. 171/2026 Sb.). <b>Srážky ze mzdy</b> smí zaměstnavatel sám provést jen v zákonných případech, hlavně na daň a pojistné. Náhradu škody si strhnout nesmí, pokud s tím zaměstnanec v dohodě nesouhlasil. Při exekuci musí zaměstnanci zbýt <b>nezabavitelná částka</b>.' },
      { t: 'tip', x: 'Práce přesčas je jen ta, kterou zaměstnavatel <b>nařídí</b> nebo s ní <b>souhlasí</b>. Zůstaneš-li déle, protože sis při pružné době přišel později, přesčas to není.' }
    ] },
    { title: 'Odpovědnost za škodu v pracovním právu (doplněno)', blocks: [
      { t: 'p', x: 'Kdo pracuje s drahými stroji, může jedinou chybou způsobit škodu, kterou by splácel celý život. Zákoník práce proto zaměstnance chrání: za běžnou nedbalost platí jen do určité hranice a zavinění mu musí prokázat zaměstnavatel. Zaměstnavatel naopak odpovídá přísněji, často i bez zavinění, protože práci organizuje a má z ní zisk. Podmínky náhrady jsou jinak stejné jako v občanském právu: porušení povinnosti, škoda a příčinná souvislost.' },
      { t: 'table', head: ['', 'Zaměstnanec', 'Zaměstnavatel'], rows: [
        ['<b>Obecná odpovědnost</b>', 'za <b>zaviněné porušení povinností</b> při plnění pracovních úkolů nebo v přímé souvislosti (§ 250)', '<b>objektivní</b> – za škodu při plnění pracovních úkolů nebo v přímé souvislosti (§ 265)'],
        ['Rozsah (limit)', 'u nedbalosti max. <b>4,5násobek průměrného měsíčního výdělku</b> před porušením; při <b>úmyslu</b>, v opilosti nebo po návykových látkách <b>bez omezení</b>, při úmyslu i ušlý zisk (§ 257)', 'plná náhrada skutečné škody; <b>ušlý zisk</b> jen při úmyslu (§ 268)'],
        ['Zavinění', 'nedbalost se <b>nepředpokládá</b> – zaměstnavatel musí prokázat', 'neprokazuje se (objektivní)'],
        ['Zproštění', 'nehradí škodu, kterou přiměřeně způsobil při odvracení větší škody nebo nebezpečí (§ 251)', 'u pracovního úrazu zcela, jen když prokáže, že jedinou příčinou bylo zaviněné porušení bezpečnostních předpisů zaměstnancem, nebo jeho opilost; byla-li to jen jedna z příčin, zčásti (§ 270)'],
        ['Spoluzavinění', 'poškozený se podílí → poměrné snížení náhrady', 'obdobně'],
        ['Zvláštní případy', '<b>schodek</b> na svěřených penězích nebo zboží (prodavač, pokladník): celý, má-li od 18 let písemnou dohodu o odpovědnosti (§ 252); <b>ztráta svěřených věcí</b> (notebook, nářadí): celá, převzal-li je na písemné potvrzení, věc nad 50 000 Kč jen s dohodou (§ 255). V obou případech se zprostí, prokáže-li, že nic nezavinil', 'za <b>pracovní úraz a nemoc z povolání</b> odpovídá objektivně (odškodnění, bolestné, ztížení společenského uplatnění, ztráta výdělku); za <b>škodu na odložených věcech</b> zaměstnance']
      ] },
      { t: 'warn', x: 'Limit 4,5násobku platí <b>jen</b> pro obecnou odpovědnost z nedbalosti. Neplatí při úmyslu, v opilosti, u schodku a u ztráty svěřených věcí. Nedohodnou-li se na náhradě, musí zaměstnavatel podat žalobu. <b>Strhnout škodu ze mzdy bez dohody nesmí.</b>' },
      { t: 'ex', x: 'Prodavačka v obchodě, která podepsala dohodu o hmotné odpovědnosti, má při inventuře schodek 40 000 Kč. Hradí celý schodek (schodek na svěřených hodnotách, plná odpovědnost), limit 4,5násobku neplatí; zprostí se jen důkazem, že schodek vznikl bez jejího zavinění. Skladník, který z nedbalosti rozbije vysokozdvižný vozík za 500 000 Kč, platí nejvýše 4,5násobek svého průměrného výdělku (např. 4,5 × 30 000 = 135 000 Kč).' },
      { t: 'table', head: ['Škoda zaměstnance', 'Řešení'], rows: [
        ['Pracovní úraz, nemoc z povolání', 'odškodnění (bolestné, ztížení společenského uplatnění, ztráta na výdělku) hradí zaměstnavatel'],
        ['Ztráta nebo poškození odložených věcí', 'věci, které se do práce běžně nosí (bunda, telefon): celá škoda, byly-li na obvyklém místě (§ 267). Ostatní (drahý šperk): do <b>10 000 Kč</b>; celá, převzal-li je zaměstnavatel do úschovy nebo škodu způsobil jiný zaměstnanec (§ 268). Škodu je nutné ohlásit do <b>15 dnů</b>'],
        ['Regres po zaměstnanci', 'zaměstnavatel, který nahradil škodu třetí osobě, ji může po zaměstnanci vymáhat jen v rámci limitu']
      ] }
    ] },
    { title: 'BOZP, diskriminace, věk, ochrana zvláštních skupin (doplněno)', blocks: [
      { t: 'p', x: '<b>BOZP</b> je zkratka pro bezpečnost a ochranu zdraví při práci (§ 101 an. ZP a zák. č. 309/2006 Sb.). Hlavní odpovědnost nese zaměstnavatel, protože pracoviště zařizuje a práci řídí. Musí vyhledávat rizika, školit, zajistit pracovnělékařské prohlídky, bezplatně dát osobní ochranné pracovní prostředky (<b>OOPP</b>, např. přilbu) a evidovat úrazy. Zaměstnanec musí předpisy dodržovat a ochranné prostředky používat. Dodržování kontrolují oblastní inspektoráty práce, které řídí Státní úřad inspekce práce.' },
      { t: 'table', head: ['Diskriminace (zák. 198/2009 Sb., § 16 ZP)', 'Popis'], rows: [
        ['<b>Přímá</b>', 'méně příznivé zacházení z důvodu pohlaví, rasy, věku, zdravotního postižení, náboženství, sexuální orientace apod.'],
        ['<b>Nepřímá</b>', 'zdánlivě neutrální pravidlo, které znevýhodňuje určitou skupinu'],
        ['<b>Obtěžování / sexuální obtěžování</b>', 'nežádoucí chování, které vytváří nepřátelské prostředí'],
        ['<b>Pronásledování</b>', 'postih za uplatnění práv'],
        ['Právní následky', 'žaloba na zdržení se jednání, odstranění následků, zadostiučinění, <b>peněžitá náhrada nemajetkové újmy</b>; důkazní břemeno přechází na žalovaného (zaměstnavatele)']
      ] },
      { t: 'table', head: ['Skupina', 'Ochrana'], rows: [
        ['Mladiství (do 18 let)', 'žádné <b>přesčasy</b> ani <b>noční práce</b> (výjimka: nejvýše 1 hodina při přípravě na povolání od 16 let); nejvýše 8 hodin denně a 40 týdně za všechny práce dohromady; přestávka po 4,5 hodinách; odpočinek 12 hodin denně a 48 hodin týdně'],
        ['Mladší 15 let nebo bez ukončené povinné školní docházky', 'od <b>14 let</b> jen <b>lehké práce o hlavních prázdninách</b> s písemným souhlasem zákonného zástupce, nejvýše 7 hodin denně a 35 týdně, odpočinek 14 hodin denně (§ 244a)'],
        ['Děti', 'jinak pracovat nesmějí; výjimkou je umělecká, kulturní, sportovní a reklamní činnost s povolením úřadu práce'],
        ['Těhotné ženy, matky, rodiče', 'zákaz prací poškozujících zdraví, přeložení, ochranná doba; mateřská a rodičovská dovolená. Na <b>původní práci a pracoviště</b> se vrací po mateřské a po rodičovské ukončené dřív, než dítě dosáhne 2 let; později nebo při zrušení místa práce podle smlouvy (§ 47)'],
        ['Zdravotně postižení', 'zvýšená ochrana, kvóta zaměstnávání, rehabilitace'],
        ['Cizinci', 'povolení k zaměstnání / zaměstnanecká karta, evidence; zaměstnavatel odpovídá za nelegální práci']
      ] },
      { t: 'tip', x: 'Smlouvu lze uzavřít <b>od 15 let</b>, nastoupit ale až po ukončení povinné školní docházky. Od června 2025 přibyla výjimka: letní brigáda už od <b>14 let</b>.' }
    ] }
  ],
  mistakes: [
    'Odpovědnost zaměstnance: limit <b>4,5násobek</b> průměrného měsíčního výdělku platí pro nedbalost – ne pro úmysl, alkohol, schodek, ztrátu svěřených předmětů.',
    'DPP: <b>300 hodin ročně</b> u jednoho zaměstnavatele; DPČ: v průměru polovina týdenní doby. U <b>obou</b> dnes vzniká dovolená a platí 15denní výpověď.',
    'Zaměstnancem může být <b>jen fyzická osoba</b>; zaměstnavatelem FO i PO.',
    'Práce „na IČO“ (švarcsystém) <b>není pracovněprávní vztah</b> – závislou práci lze konat jen v základním pracovněprávním vztahu (§ 3).',
    'Není-li ve smlouvě sjednána doba trvání, je pracovní poměr na <b>dobu neurčitou</b> (§ 39).',
    'Výpovědní doba běží ode <b>dne doručení</b>, ne od prvního dne dalšího měsíce. Nejméně 2 měsíce; u důvodů na straně zaměstnance jen 1 měsíc.',
    'Pracovní smlouva: povinně druh práce, místo výkonu, den nástupu (mzda nemusí být v pracovní smlouvě; zkušební doba nepovinná).',
    'Zkušební dobu nelze sjednat ústně ani dodatečně; nejvýše 4 měsíce (vedoucí 8), ne 3 a 6 podle přednášky.',
    'Lhůty pro okamžité zrušení se liší: zaměstnavatel 3 měsíce od zjištění a 15 měsíců od vzniku důvodu, zaměstnanec 2 měsíce a 1 rok.',
    '<b>Nadbytečnost</b> není výjimkou z ochranné doby. Tou je zrušení zaměstnavatele nebo jeho části.',
    'Mzda × plat: mzda v soukromé sféře, plat ve veřejné. Dovolená se proplácí jen při skončení pracovního poměru.',
    'Zaměstnavatel odpovídá za pracovní úraz i bez zavinění. U zaměstnance musí zavinění <b>prokázat zaměstnavatel</b>, jen u schodku a ztráty svěřených věcí je to obráceně.'
  ],
  qa: [
    { q: 'Co je pracovní právo a jaké oblasti upravuje?', a: 'Soubor právních norem upravujících vztahy vznikající nebo související s výkonem závislé práce; samostatné odvětví řazené k sociálním právům. Oblasti: individuální pracovní právo, kolektivní pracovní právo a právní úprava zaměstnanosti.' },
    { q: 'Jaké jsou funkce pracovního práva?', a: 'Ochranná (nejdůležitější, převažující), organizační (rámec pracovního procesu, míra práce, odměny, pravidla trhu práce) a výchovná (kultura výkonu práce).' },
    { q: 'Jaké jsou prameny pracovního práva?', a: 'Ústava a LZPS, mezinárodní smlouvy, zákony, vyhlášky a nařízení vlády (zejm. zákoník práce 262/2006 Sb.), kolektivní smlouvy a evropské právo.' },
    { q: 'Jaký je vztah zákoníku práce a občanského zákoníku?', a: 'Princip subsidiarity (§ 4 ZP): občanský zákoník se použije, neupravuje-li věc zákoník práce. Možnosti odchýlit se od ZP upravuje § 4a.' },
    { q: 'Kdo může být zaměstnavatelem a kdo zaměstnancem?', a: 'Zaměstnavatelem fyzická i právnická osoba; zaměstnancem pouze fyzická osoba.' },
    { q: 'Jaké jsou základní pracovněprávní vztahy a jak vzniká pracovní poměr?', a: 'Pracovní poměr a právní vztahy z dohod o pracích konaných mimo pracovní poměr – DPP a DPČ (§ 3). Pracovní poměr vzniká pracovní smlouvou nebo jmenováním (§ 33).' },
    { q: 'Co je závislá práce a jak se liší od podnikání?', a: 'Závislá práce (§ 2 ZP): osobně, ve vztahu nadřízenosti a podřízenosti, jménem zaměstnavatele, podle pokynů, za mzdu, v pracovní době, na náklady a odpovědnost zaměstnavatele. Podnikatel pracuje samostatně, vlastním jménem a na vlastní odpovědnost.' },
    { q: 'Povinné náležitosti pracovní smlouvy.', a: 'Druh práce, místo výkonu práce a den nástupu do práce (§ 34). Neobsahuje-li smlouva údaje o právech a povinnostech, zaměstnavatel o nich zaměstnance písemně informuje do 7 dnů od vzniku pracovního poměru (přednáška: 1 měsíc).' },
    { q: 'Jak dlouhá může být zkušební doba?', a: 'Nejvýše 4 měsíce od vzniku pracovního poměru, u vedoucího zaměstnance 8 měsíců, a zároveň nejvýše polovina doby určité. Musí být sjednána písemně, nejpozději v den vzniku poměru. Přednáška uvádí starší úpravu 3 a 6 měsíců.' },
    { q: 'Jak dlouho může trvat pracovní poměr na dobu určitou?', a: 'Jeden nejdéle 3 roky, opakovat nebo prodloužit ho lze dvakrát, celkem nejvýše 9 let (§ 39). Pracuje-li zaměstnanec s vědomím zaměstnavatele i po uplynutí doby, mění se na dobu neurčitou.' },
    { q: 'Rozdíl mezi DPP a DPČ.', a: 'DPP: nejvýše 300 hodin za rok u jednoho zaměstnavatele. DPČ: v průměru nejvýše polovina týdenní pracovní doby, počítáno nejdéle za 52 týdnů. Obě písemně, u obou vzniká dovolená (aspoň 28 dnů trvání a 80 hodin) a platí 15denní výpovědní doba, není-li sjednáno jinak. Odstupné nenáleží.' },
    { q: 'Jak lze ukončit pracovní poměr?', a: 'Dohodou, výpovědí (zaměstnavatel jen z důvodů § 52; zaměstnanec bez důvodu), okamžitým zrušením, zrušením ve zkušební době, uplynutím doby (u určité doby), smrtí zaměstnance.' },
    { q: 'Jaká je výpovědní doba a kdy začíná? (doplněno)', a: 'Nejméně 2 měsíce, při výpovědi kvůli nesplňování požadavků nebo porušení povinností nejméně 1 měsíc. Běží ode dne doručení a končí dnem se stejným číslem: výpověď doručená 10. března končí 10. května.' },
    { q: 'Kdy má zaměstnanec nárok na odstupné a v jaké výši?', a: 'Při výpovědi nebo dohodě z organizačních důvodů: poměr kratší než 1 rok 1násobek průměrného výdělku, od 1 roku do 2 let 2násobek, od 2 let 3násobek. Při dosažení nejvyšší přípustné dávky škodlivin 12násobek. Po pracovním úrazu nebo nemoci z povolání náleží 12násobek jako jednorázová náhrada, ne odstupné.' },
    { q: 'Kdy nelze dát zaměstnanci výpověď?', a: 'V ochranné době: pracovní neschopnost, těhotenství, mateřská, otcovská a rodičovská dovolená, vojenské cvičení aj. (§ 53). Hlavní výjimkou je zrušení zaměstnavatele nebo jeho části (§ 54); nadbytečnost výjimkou není.' },
    { q: 'Jaká je maximální pracovní doba a doba odpočinku?', a: 'Stanovená týdenní doba 40 h (dvousměnný provoz 38,75, třísměnný a nepřetržitý 37,5); přesčas průměrně nejvýše 8 h týdně, nařízený 150 h ročně; mezi směnami min. 11 h odpočinku, týdenní 35 h, přestávka 30 min po 6 hodinách.' },
    { q: 'Jak dlouhá je dovolená?', a: 'Nejméně 4 týdny za kalendářní rok; 5 týdnů u zaměstnanců, kteří dostávají plat; 8 týdnů u pedagogických a akademických pracovníků. Dovolená se nahrazuje penězi jen při skončení pracovního poměru.' },
    { q: 'Jak odpovídá zaměstnanec za škodu zaměstnavateli?', a: 'Za zaviněné porušení povinnosti: z nedbalosti max. 4,5násobek průměrného měsíčního výdělku; z úmyslu nebo v opilosti bez omezení. Za schodek (písemná dohoda) a ztrátu věcí svěřených na písemné potvrzení hradí celou škodu, neprokáže-li, že ji nezavinil.' },
    { q: 'Pepa, skladník, nedopatřením (nedbalostí) rozbil techniku za 800 000 Kč. Jeho průměrný výdělek je 30 000 Kč. Kolik zaplatí?', a: 'Obecná odpovědnost z nedbalosti: max. 4,5 × 30 000 = 135 000 Kč. Pokud by jednal úmyslně nebo pod vlivem alkoholu, platil by celou škodu.' },
    { q: 'Marie je těhotná; zaměstnavatel jí dal výpověď kvůli nadbytečnosti. Je výpověď platná?', a: 'Ne – těhotná žena je v ochranné době. Nadbytečnost výjimkou není, tou by bylo <b>zrušení zaměstnavatele nebo jeho části</b>. Marie má zaměstnavateli písemně oznámit, že trvá na dalším zaměstnávání, a neplatnost uplatnit žalobou do 2 měsíců ode dne, kdy měl poměr skončit.' },
    { q: 'Od kolika let lze pracovat?', a: 'Smlouvu lze uzavřít od 15 let, den nástupu nesmí předcházet ukončení povinné školní docházky. Od 14 let jsou o hlavních prázdninách možné lehké práce se souhlasem zákonného zástupce. Mladší děti jen umělecká, kulturní, sportovní nebo reklamní činnost s povolením úřadu práce.' }
  ]
});
