registerTopic({
  id: 'dedictvi', order: 19, sem: [5], icon: '⚰️', title: 'Dědické právo', src: 'podklady', where: 'Seminář 4 – dědické právo (30. 10. 2024) + V. seminář – dědické právo (JUDr. Cvik, JUDr. Kellner) + 5. seminární cvičení (Dodamgoda); § 1475 an. OZ',
  summary: 'Co je pozůstalost a kdo po zemřelém dědí: předpoklady dědění, závěť a její formy, dědická smlouva, šest dědických tříd s vypočtenými příklady, náhradní dědic a svěřenské nástupnictví, odkaz, povinný díl a vydědění, zřeknutí se, odmítnutí, vzdání se a zcizení dědictví, dluhy, výhrada soupisu a řízení o pozůstalosti.',
  vocab: [
    { w: 'Zůstavitel', x: 'Zemřelý, po kterém se dědí.' },
    { w: 'Pozůstalost × dědictví', x: 'Pozůstalost je celé přecházející jmění zůstavitele (majetek i dluhy); dědictví je to, co z ní připadne dědici.' },
    { w: 'Dědic × odkazovník', x: 'Dědic nabývá pozůstalost nebo její podíl i s dluhy; odkazovník má jen právo na určitou věc.' },
    { w: 'Dědický titul', x: 'Právní důvod, proč někdo dědí: dědická smlouva, závěť, nebo zákon.' },
    { w: 'Nepominutelný dědic', x: 'Dítě zůstavitele, a nedědí-li, jeho potomci. Mají právo na povinný díl (slajdy též: neopomenutelný dědic).' },
    { w: 'Povinný díl', x: 'Minimum, které musí nepominutelný dědic dostat, i když na něj závěť zapomněla.' },
    { w: 'Odúmrť', x: 'Dědictví, které připadne státu, protože nedědí nikdo jiný.' },
    { w: 'Veřejná listina', x: 'U dědění typicky notářský zápis.' },
    { w: 'Výhrada soupisu', x: 'Prohlášení dědice u soudu, díky kterému platí dluhy jen do ceny zděděného majetku.' },
    { w: 'Pořizovací způsobilost', x: 'Způsobilost platně sepsat závěť; zásadně ji má plně svéprávný člověk.' }
  ],
  key: [
    '<b>Čtyři předpoklady dědění</b>: smrt zůstavitele, pozůstalost, způsobilý dědic a dědický titul. Dědické právo vzniká okamžikem smrti.',
    '<b>Tři tituly</b>: dědická smlouva (nejsilnější), závěť, zákon. Mohou platit <b>vedle sebe</b>; co smlouva ani závěť nepokryjí, dědí se ze zákona.',
    '<b>Závěť</b> je odvolatelná a zpravidla písemná: celá vlastní rukou bez svědků, nebo psaná jinak s podpisem a <b>dvěma současně přítomnými svědky</b>, nebo u notáře. <b>Dědická smlouva</b> vyžaduje notářský zápis a <b>¼ pozůstalosti</b> nechává volnou.',
    '<b>Šest tříd</b> (§ 1635–1640 OZ), bližší vylučuje vzdálenější. V 1. třídě dědí děti a manžel stejným dílem; ve 2. třídě má manžel nejméně <b>½</b>.',
    '<b>Povinný díl</b>: nezletilý potomek <b>¾</b>, zletilý <b>¼</b> zákonného podílu, vyplácí se v penězích. Odejmout ho lze jen <b>vyděděním</b> ze zákonného důvodu.',
    '<b>Zřeknutí se</b> = smlouva za života zůstavitele. <b>Odmítnutí</b> = prohlášení soudu do <b>1 měsíce</b> od poučení. <b>Vzdání se</b> = přenechání jinému dědici, který souhlasí. <b>Zcizení</b> = prodej či darování dědictví po smrti zůstavitele.',
    '<b>Dluhy</b> přecházejí na dědice. Kdo si u soudu včas <b>vyhradí soupis</b>, platí jen do ceny nabytého dědictví; bez výhrady platí vše.',
    '<b>Odkazovník</b> není dědic a za dluhy neodpovídá.'
  ],
  sections: [
    { title: 'Pojmy a zásady dědického práva', blocks: [
      { t: 'p', x: 'Když člověk zemře, zůstane po něm byt, účet, auto, ale třeba i půjčka. Dědické právo určuje, komu to připadne, a navazuje přitom na Listinu, podle které se dědění zaručuje (čl. 11). Nejdřív se ptá, co si přál zemřelý, a teprve když svou vůli neprojevil, rozhodne zákon podle příbuznosti. Na nového vlastníka přechází majetek jako celek, takže si dědic nemůže vzít byt a půjčku odmítnout.' },
      { t: 'def', term: 'Pozůstalost', x: 'Celé jmění zůstavitele v době jeho smrti, tedy majetek i dluhy, které mohou přejít na jiného (§ 1475 OZ).', items: [
        'nepatří do ní práva a povinnosti vázané <b>jen na osobu</b> zemřelého, například závazek malíře namalovat obraz',
        'výjimka: patří do ní, pokud byly uznány jako dluh nebo uplatněny u orgánu veřejné moci, například zažalované bolestné',
        '<b>dědictví</b> je táž pozůstalost z pohledu konkrétního dědice, tedy to, co připadá jemu'
      ] },
      { t: 'icons', title: 'Zásady dědického práva', items: [
        { i: '🏛️', h: 'Zachování hodnot', x: 'majetek smrtí nezaniká, přechází dál' },
        { i: '👤', h: 'Přechod na jednotlivce', x: 'majetek má zůstat blízkým, státu připadne až nakonec' },
        { i: '⚖️', h: 'Rovnost dědiců', x: 'dědici téže třídy dědí zásadně stejným dílem' },
        { i: '🔁', h: 'Univerzální sukcese', x: 'dědic přebírá práva i dluhy jako celek' },
        { i: '✍️', h: 'Volnost zůstavitele', x: 'dědice si volí sám' },
        { i: '🛡️', h: 'Ochrana potomků', x: 'děti mají právo na povinný díl' },
        { i: '🙋', h: 'Volnost dědice', x: 'dědictví může odmítnout' },
        { i: '🏢', h: 'Účast veřejné moci', x: 'nabytí dědictví potvrzuje soud' }
      ] }
    ] },
    { title: 'Předpoklady dědění', blocks: [
      { t: 'p', x: 'Aby se určitá osoba stala dědicem, musí být splněno několik podmínek najednou: zůstavitel zemřel, něco po něm zůstalo, dědic je k dědění způsobilý a existuje důvod, proč má dědit právě on. Při řešení příkladu je procházej jednu po druhé, protože stačí, aby jedna chyběla. Dědění přitom není povinnost a dědic může dědictví odmítnout.' },
      { t: 'svg', title: 'Čtyři předpoklady dědění', x: ZPN.predpokladyDedeni(), cap: 'Horní řada: čtyři předpoklady, které musí platit zároveň; teprve pak dědic dědí. Červený box: dědická nezpůsobilost vyřadí jinak způsobilého dědice (3. předpoklad). Oranžový box: i dědic, který splní všechny předpoklady, může dědictví odmítnout.' },
      { t: 'ul', items: [
        '<b>1) Smrt zůstavitele</b> dokládá úmrtní list. Lékař prohlédne zemřelého, úmrtí se zapíše v matrice a pozůstalostní soud se o něm dozví úřední cestou. Nelze-li smrt prokázat prohlídkou těla, může soud člověka prohlásit za mrtvého.',
        '<b>2) Pozůstalost</b>: musí zůstat majetek nebo dluhy, které mohou přejít na dědice.',
        '<b>3) Způsobilý dědic</b>: <b>člověk</b>, <b>právnická osoba</b> (ze závěti i z dědické smlouvy, například nadace), nebo <b>stát</b>. Povolat lze i právnickou osobu, která teprve vznikne, stihne-li to do jednoho roku od smrti zůstavitele (§ 1478 OZ).',
        '<b>4) Dědický titul</b>: dědická smlouva, závěť, nebo zákon.'
      ] },
      { t: 'def', term: 'Dědická nezpůsobilost (§ 1481 OZ)', x: 'Ztráta dědického práva přímo ze zákona, protože se dědic zachoval vůči zůstaviteli zvlášť špatně. Nedědí, kdo se dopustil:', items: [
        '<b>činu povahy úmyslného trestného činu</b> proti zůstaviteli, jeho předku, potomku nebo manželu; odsouzení není podmínkou',
        '<b>zavrženíhodného činu proti poslední vůli</b>, například zůstavitele k závěti donutil nebo závěť zfalšoval, zatajil či zničil',
        'výjimka: zůstavitel mu čin <b>výslovně prominul</b>'
      ] },
      { t: 'p', x: 'Zákon pamatuje ještě na dva případy, v nichž se ztrácí jen dědění <b>ze zákona</b> (§ 1482 OZ). Manžel nedědí, pokud v den smrti běžel rozvod, který zůstavitel zahájil kvůli domácímu násilí manžela vůči němu. Po dítěti nedědí rodič zbavený rodičovské odpovědnosti, protože ji zneužíval nebo z vlastní viny závažně zanedbával.' }
    ] },
    { title: 'Závěť', blocks: [
      { t: 'p', x: 'Závěť dává zůstaviteli možnost rozhodnout o svém majetku jinak, než by to udělal zákon. Protože začne působit až ve chvíli, kdy se ho už nikdo nemůže zeptat, jak to myslel, klade zákon důraz na formu. Požadavky na podpis a svědky mají zaručit, že jde opravdu o jeho poslední vůli a že ji nikdo nepodstrčil. Jeho volnost omezuje hlavně právo potomků na povinný díl.' },
      { t: 'def', term: 'Závěť (§ 1494 OZ)', x: 'Odvolatelný projev vůle, kterým zůstavitel pro případ své smrti <b>osobně</b> zůstavuje jedné či více osobám alespoň podíl na pozůstalosti, případně i odkaz.', items: [
        'musí být <b>písemná</b>, ústně jen za mimořádných okolností',
        'zůstavitel ji může kdykoli <b>odvolat</b>, třeba i zničením listiny, nebo nahradit novou; starší závěť se ruší jen v rozsahu, v jakém vedle nové neobstojí',
        'může v ní jmenovat <b>vykonavatele závěti</b>, který dohlédne na její splnění'
      ] },
      { t: 'table', head: ['Forma závěti', 'Jak se pořizuje'], rows: [
        ['<b>Vlastnoruční</b> (holografní, § 1533)', 'zůstavitel ji <b>celou napíše vlastní rukou</b> a podepíše; svědci nejsou potřeba'],
        ['<b>Psaná jinak</b> (alografní, § 1534)', 'například na počítači; zůstavitel ji vlastní rukou <b>podepíše</b> a před <b>dvěma současně přítomnými svědky</b> výslovně prohlásí, že obsahuje jeho poslední vůli; podepíšou se i svědci'],
        ['<b>Pro osoby se smyslovým postižením</b> (§ 1535)', 'před <b>třemi</b> současně přítomnými svědky; listina se přečte nebo přetlumočí'],
        ['<b>Veřejná listina</b> (§ 1537)', 'notářský zápis; nejjistější forma, protože notář ověří vůli i obsah'],
        ['<b>S úlevami</b> (privilegovaná, § 1542–1545)', 'jen v mimořádné situaci, například při bezprostředním ohrožení života']
      ] },
      { t: 'p', x: '<b>Datum</b> zákon jako povinnou náležitost nepožaduje, vždy ho ale napiš. Závěť bez data je neplatná tehdy, když na době pořízení záleží, typicky proto, že existují dvě závěti, které si odporují, a neví se, která je novější. Lze-li pořadí zjistit, platí novější a starší jen v tom, co s ní není v rozporu. Podstatný <b>omyl</b> zůstavitele zneplatní pouze to ustanovení, kterého se týká, ne celou závěť (§ 1529 OZ).' },
      { t: 'def', term: 'Kdo může být svědkem', x: 'Svéprávná osoba, která rozumí jazyku závěti a nemá z ní prospěch. O tom, co se jí zanechává, nemůže svědčit:', items: [
        'dědic ani odkazovník,',
        'osoba jim blízká,',
        'jejich zaměstnanec.',
        'Jejich účast nezničí celou závěť. Neobstojí ta část, která je zvýhodňuje, ledaže ji zůstavitel napsal vlastní rukou nebo ji potvrdí tři svědci (§ 1540 OZ).'
      ] },
      { t: 'ex', x: 'Pepa napíše závěť na počítači, vytiskne ji a podepíše. Svědky nemá, a závěť je proto neplatná: není celá psaná jeho rukou a chybí dva současně přítomní svědci. Přizve-li podruhé souseda a syna, kterému v závěti odkazuje byt, nepomůže mu to. Syn nemůže svědčit o tom, co má sám dostat.' },
      { t: 'table', head: ['Kdo nemá plnou svéprávnost', 'Jak může pořídit závěť'], rows: [
        ['<b>Člověk od 15 let</b>', 'veřejnou listinou, souhlas rodičů nepotřebuje (§ 1526)'],
        ['<b>Člověk omezený ve svéprávnosti</b>', 'v rozsahu omezení jen veřejnou listinou; uzdravil-li se natolik, že dokáže projevit vlastní vůli, v jakékoli formě (§ 1527 a 1528)'],
        ['<b>Omezený kvůli závislosti</b> na alkoholu, drogách nebo hazardu', 'v jakékoli formě, ale v rozsahu omezení nejvýše o <b>polovině</b> pozůstalosti; zbytek dostanou zákonní dědici (§ 1528 odst. 2)']
      ] },
      { t: 'p', x: '<b>Závěť s úlevami</b> řeší situace, kdy na notáře není čas. Člověk v bezprostředním ohrožení života ji může vyslovit <b>ústně před třemi svědky</b>. Hrozí-li, že zemře dřív, než se dostane k notáři, zapíše jeho vůli <b>starosta</b> před dvěma svědky; obdobně velitel lodi, letadla nebo vojenské jednotky. Přežije-li zůstavitel, ústní závěť pozbývá platnosti za <b>2 týdny</b> a ostatní za <b>3 měsíce</b>. Doba ale neběží, dokud nemůže pořídit závěť u notáře (§ 1549 OZ).' },
      { t: 'table', head: ['Vedlejší doložka', 'Význam', 'Příklad'], rows: [
        ['<b>Podmínka</b>', 'právo závisí na události, která nastat může a nemusí', 'vnuk zdědí byt, pokud vystuduje vysokou školu'],
        ['<b>Doložení času</b>', 'právo vzniká nebo zaniká v určité době', 'neteř nabude chalupu v den svých 25. narozenin'],
        ['<b>Příkaz</b>', 'dědic má s dědictvím určitým způsobem naložit nebo něco udělat', 'dědic se postará o zůstavitelova psa']
      ] },
      { t: 'p', x: '<b>Ošetřující personál</b> je zvláštní případ. Povolá-li pacient za dědičku zdravotní sestru z nemocnice, která o něj právě pečuje, je toto povolání zásadně neplatné, protože mohl být pod tlakem. Platné bude, pořídil-li závěť u notáře, nebo mohl-li tak po skončení péče bez obtíží učinit, a přesto závěť nezměnil (§ 1493 OZ). Zbytek závěti zůstává v platnosti.' }
    ] },
    { title: 'Dědická smlouva', blocks: [
      { t: 'p', x: 'Závěť dědici žádnou jistotu nedává, zůstavitel ji může druhý den přepsat. Kdo chce jistotu, například výměnou za péči ve stáří, uzavře dědickou smlouvu, kterou zůstavitel sám jednostranně nezruší. Protože jde o silný závazek, vyžaduje zákon přísnější formu a nedovoluje takto rozhodnout o celé pozůstalosti. Za života může zůstavitel se svým majetkem v zásadě dál nakládat.' },
      { t: 'law', ref: '§ 1582 OZ', x: 'Dědickou smlouvou povolává zůstavitel druhou smluvní stranu nebo třetí osobu za dědice nebo odkazovníka a druhá strana to přijímá.' },
      { t: 'versus', title: 'Závěť × dědická smlouva', x: 'Závěť je jednostranná a zůstavitel ji může kdykoli odvolat, nikdo jiný ji nepřijímá. Dědická smlouva je dohoda dvou stran, takže ji zůstavitel sám zrušit nemůže. Proto zákon u smlouvy žádá notářský zápis, osobní jednání a plně svéprávného zletilého zůstavitele. Čtvrtina pozůstalosti musí zůstat volná; chce-li zůstavitel smluvnímu dědici nechat i ji, musí to napsat do závěti. Babička tedy může závětí zanechat byt komukoli a za rok to změnit. Když totéž sjedná dědickou smlouvou s vnukem, který se zaváže o ni pečovat, vnuk se na to může spolehnout.', cols: [
        { h: 'Závěť', items: ['Strany: rozhoduje sám zůstavitel', 'Zrušení: kdykoli jednostranně', 'Forma: soukromá i veřejná listina', 'Rozsah: celá pozůstalost'] },
        { h: 'Dědická smlouva', items: ['Strany: zůstavitel a druhá strana, která přijímá', 'Zrušení: zásadně jen dohodou', 'Forma: <b>veřejná listina</b>', 'Rozsah: nejvýše ¾, <b>¼ zůstává volná</b>'] }
      ] },
      { t: 'p', x: 'Dědickou smlouvu mohou uzavřít i manželé a povolat se navzájem. Rozvod ji sám neruší, rozvedený manžel ale může požádat soud o její zrušení. Ve smlouvě se dědic může také zavázat, že dědictví neodmítne.' }
    ] },
    { title: 'Dědění ze zákona – šest dědických tříd', blocks: [
      { t: 'p', x: 'Nenechal-li zůstavitel závěť ani dědickou smlouvu, nebo pokrývají-li jen část majetku, dědí se zbytek <b>ze zákona</b>. Zákon přitom odhaduje, komu by lidé svůj majetek obvykle nechali, a řadí příbuzné do <b>šesti tříd</b> od nejbližších. Dědí-li někdo v bližší třídě, vzdálenější třída už nedostane nic. Postup je proto vždy stejný: najdi první třídu, ve které někdo dědí, a teprve potom počítej podíly.' },
      { t: 'svg', title: 'Dědické třídy I–VI', x: ZPN.dedickeTridy(), cap: 'Každý řádek je jedna třída: vlevo číslo a paragraf, uprostřed kdo dědí, vpravo jak se dělí. Čte se shora: další třída přijde na řadu, jen když v předchozí nedědí nikdo. Hvězdička označuje osoby ze společné domácnosti (podmínky v poznámce dole).' },
      { t: 'law', ref: '§ 1635 OZ – první třída', x: '(1) V první třídě dědiců dědí zůstavitelovy děti a jeho manžel, každý z nich stejným dílem. (2) Nedědí-li některé dítě, nabývají jeho dědický podíl stejným dílem jeho děti; totéž platí o vzdálenějších potomcích téhož předka.' },
      { t: 'law', ref: '§ 1636 OZ – druhá třída', x: '(1) Nedědí-li zůstavitelovi potomci, dědí ve druhé třídě manžel, zůstavitelovi rodiče a dále ti, kteří žili se zůstavitelem nejméně po dobu jednoho roku před jeho smrtí ve společné domácnosti a kteří z tohoto důvodu pečovali o společnou domácnost nebo byli odkázáni výživou na zůstavitele. (2) Dědici druhé třídy dědí stejným dílem, manžel však vždy nejméně polovinu pozůstalosti.' },
      { t: 'law', ref: '§ 1637 OZ – třetí třída', x: '(1) Nedědí-li manžel ani žádný z rodičů, dědí ve třetí třídě stejným dílem zůstavitelovi sourozenci a ti, kteří žili se zůstavitelem nejméně po dobu jednoho roku před jeho smrtí ve společné domácnosti a kteří z tohoto důvodu pečovali o společnou domácnost nebo byli odkázáni výživou na zůstavitele. (2) Nedědí-li některý ze sourozenců zůstavitele, nabývají jeho dědický podíl stejným dílem jeho děti.' },
      { t: 'ul', items: [
        '<b>Čtvrtá třída</b> (§ 1638): prarodiče zůstavitele, každý stejným dílem.',
        '<b>Pátá třída</b> (§ 1639): jen prarodiče jeho rodičů. Polovina připadá na otcovu a polovina na matčinu stranu.',
        '<b>Šestá třída</b> (§ 1640): děti dětí sourozenců a děti prarodičů (strýcové a tety), každý stejným dílem; nedědí-li strýc nebo teta, jejich děti.'
      ] },
      { t: 'warn', x: 'Pravidlo „manžel nejméně polovinu“ platí <b>jen ve druhé třídě</b>. V první třídě má manžel stejný díl jako každé dítě, tedy vedle tří dětí ¼. Lidé ze společné domácnosti dědí jen ve <b>2. a 3. třídě</b>, a ve druhé nikdy sami: není-li manžel ani rodič, přechází se do třetí.' },
      { t: 'widget', name: 'dedeni', title: 'Kalkulačka dědických podílů ze zákona (třídy 1–4)',
        fig: ZPN.podily('Příklad ze semináře: paní E. + oba rodiče zesnulého manžela (2. třída)', [['paní E. (manželka)', 1, 2, 'fD'], ['otec zůstavitele', 1, 4, 'fW'], ['matka zůstavitele', 1, 4, 'fE']]),
        figcap: 'Šířka úseku odpovídá dílu pozůstalosti. Stejné díly by byly po ⅓, manželce však ve 2. třídě náleží vždy nejméně ½; zbylou polovinu si rovným dílem rozdělí rodiče.',
        how: ['Zadej, kdo zůstavitele přežil a dědí; nebo klikni na příklad ze semináře.', 'Kroky: hledá se první třída, ve které někdo dědí → díly stejným dílem → u manžela ve 2. třídě kontrola „nejméně ½“ → výsledné zlomky.', 'Dítě, které nedědí, do počtu nezapočítávej, pokud za ně nenastupují jeho děti. Zemřelo-li dřív, odmítlo-li dědictví nebo je dědicky nezpůsobilé, a má děti, započítej ho a jeho podíl jim rozděl. Za <b>žijícího vyděděného</b> jeho děti zásadně nenastupují.'],
        sol: '<b>Paní E.</b>, bezdětné manželství, bez závěti: potomci nejsou, takže dědí <b>2. třída</b>. Žijí-li oba rodiče zůstavitele, stejné díly by byly ⅓, manželka ale musí mít nejméně ½ → <b>manželka ½, každý z rodičů ¼</b>. Nežije-li žádný z rodičů, dědí manželka sama. <b>Tři děti, jedno vyděděné</b>: 1. třída, manželka a dvě zbývající děti mají <b>každý ⅓</b>, a to i tehdy, má-li vyděděné dítě vlastní děti. <b>Tetička</b>, která s rodinou aspoň rok žila a byla odkázaná na zůstavitelovu výživu: vedle dětí nedědí; v bezdětném případě dědí ve 2. třídě, manželka ½, tetička a oba rodiče po ⅙.' }
    ] },
    { title: 'Řešené příklady dědických podílů', blocks: [
      { t: 'p', x: 'Ve všech příkladech jde o dědění ze zákona a o pozůstalost po vypořádání společného jmění manželů. Byl-li zůstavitel ženatý, nejdřív se tedy určí, co ze společného majetku patří manželce jako její vlastní, a teprve zbytek se dědí. Výsledek si vždy ověř součtem: podíly musí dohromady dát celek.' },
      { t: 'ex', src: 'V. seminář (Kellner)', x: '<b>1. třída a odmítnutí.</b> Zůstavitel zanechal manželku, syna a dceru. Dědí-li všichni, má každý <b>⅓</b>. Syn ale dědictví odmítne a má dvě děti. Jeho třetina přejde na ně: ⅓ : 2 = ⅙. Výsledek: manželka <b>⅓</b>, dcera <b>⅓</b>, vnuk <b>⅙</b>, vnučka <b>⅙</b>. Kontrola: ⅓ + ⅓ + ⅙ + ⅙ = 1.' },
      { t: 'ex', src: 'V. seminář (Kellner)', x: '<b>2. třída a odloučená manželka.</b> Zůstavitel děti neměl. S manželkou už nežil, ale nerozvedli se, a víc než rok sdílel domácnost s přítelkyní, která se o ni starala. Žije i jeho matka. Tři stejné díly by byly po ⅓, manželka však musí mít aspoň polovinu. Výsledek: manželka <b>½</b>, matka <b>¼</b>, přítelkyně <b>¼</b>. Kdyby přítelkyně podmínky společné domácnosti nesplnila, dědily by manželka a matka po <b>½</b>.' },
      { t: 'ex', src: 'V. seminář (Kellner)', x: '<b>3. třída a odmítnutí.</b> Zůstavitel byl svobodný, bezdětný a bez rodičů. Zůstali po něm bratr a přítelkyně ze společné domácnosti. Bratr dědictví odmítne, jeho polovinu si rozdělí jeho dvě děti. Výsledek: přítelkyně <b>½</b>, synovec <b>¼</b>, neteř <b>¼</b>. Bez splněných podmínek společné domácnosti by synovec a neteř dostali po <b>½</b>.' },
      { t: 'tip', x: 'Sourozenci stačí <b>jeden společný rodič</b>. Dítě nového partnera rodiče, se kterým zůstavitel společného rodiče nemá, sourozencem v dědickém právu není. Žil-li sourozenec se zůstavitelem v jedné domácnosti, dostane přesto jen jeden podíl.' }
    ] },
    { title: 'Pořadí titulů, náhradní dědic a odkaz', blocks: [
      { t: 'p', x: 'Nejsilnější je <b>dědická smlouva</b>, po ní <b>závěť</b> a nakonec <b>zákon</b> (§ 1476 OZ). Neznamená to ale, že platí vždy jen jeden titul. Pokrývá-li dědická smlouva polovinu pozůstalosti a závěť čtvrtinu, zbylá čtvrtina se dědí ze zákona. Není-li ani zákonný dědic nebo dědictví nenabude, stanou se dědici <b>odkazovníci</b> v poměru hodnoty svých odkazů. Teprve když nedědí nikdo, připadne majetek státu jako <b>odúmrť</b> (§ 1633 a 1634 OZ).' },
      { t: 'svg', title: 'V jakém pořadí soud zkoumá tituly', x: ZPN.poradiTitulu(), cap: 'Zleva doprava: co soud v řízení o pozůstalosti zjišťuje postupně podle zákona o zvláštních řízeních soudních. Teprve když nenajde odkaz, dědickou smlouvu ani závěť (modře), rozhoduje o dědění ze zákona (oranžově). Pod řadou dvě pravidla, která se k prvním dvěma krokům vážou.' },
      { t: 'p', x: 'Zůstavitel může myslet i na to, že věci nepůjdou podle plánu. <b>Náhradníka</b> povolá pro případ, že první dědic dědictví vůbec nezíská, například zemře dřív nebo odmítne. Náhradníků může být víc za sebou a dědí ten, kdo je v pořadí nejblíž. Jiný cíl má <b>svěřenské nástupnictví</b>: majetek má projít přes dva dědice za sebou, nejdřív přes předního a po něm přes následného.' },
      { t: 'versus', title: 'Náhradní dědic × svěřenský nástupce', x: 'Rozhoduje, zda první dědic majetek skutečně nabyl. Náhradník nastupuje <b>místo</b> něj, svěřenský nástupce až <b>po</b> něm, zpravidla po jeho smrti. Otec napíše: „Chalupu zdědí Jana. Kdyby dědit nechtěla nebo nemohla, zdědí ji Pavel.“ Pavel je náhradník, a jakmile Jana dědictví nabude, nedostane nic. Napíše-li: „Chalupu zdědí Jana a po její smrti ji má dostat Pavel“, je Pavel svěřenský nástupce. Jana chalupu získá, ale nemůže s ní volně naložit tak, aby Pavla o jeho právo připravila. Není-li jasné, co měl zůstavitel na mysli, platí, že povolal náhradníka.', cols: [
        { h: 'Náhradní dědic (§ 1507 OZ)', items: ['Kdy dědí: první dědic dědictví <b>nenabyl</b>', 'Počet dědiců: nakonec dědí jen jeden z nich', 'Příklad: dcera odmítla, dědí neteř'] },
        { h: 'Svěřenský nástupce (§ 1512 OZ)', items: ['Kdy dědí: po smrti prvního dědice nebo při jiné určené události', 'Počet dědiců: dědí oba, <b>postupně</b>', 'Příklad: chatu má manželka a po ní syn'] }
      ] },
      { t: 'versus', title: 'Dědic × odkazovník', x: 'Dědic nabývá pozůstalost nebo její podíl jako celek, tedy i s dluhy. Odkazovník má jen pohledávku na vydání určité věci nebo zřízení určitého práva. Odkaz se hodí, když chce zůstavitel někomu zanechat věc na památku. Babička odkáže sousedce servis: sousedka po dědicích žádá jeho vydání, ale babiččin dluh u banky se jí netýká. Sousedka navíc není účastnicí řízení jako dědička, takže se ho nemusí kvůli servisu účastnit. Odkaz může i odmítnout.', cols: [
        { h: 'Dědic', items: ['Co dostane: pozůstalost nebo její <b>podíl</b>', 'Dluhy: hradí je', 'Odkazy: vydává je, zatěžují všechny dědice podle podílů'] },
        { h: 'Odkazovník', items: ['Co dostane: <b>jednotlivou věc</b> nebo právo', 'Dluhy: neodpovídá za ně', 'Odkazy: žádá vydání po dědici nebo jiném odkazovníkovi'] }
      ] },
      { t: 'ul', items: [
        'Zůstavitel může přikázat i vydání věci, která patří dědici. Jan je vlastníkem motocyklu, po kterém touží Petr. Zůstavitel povolá Jana za dědice a uloží mu motocykl Petrovi vydat. Jan si vybere: dědictví přijme a motocykl vydá, nebo odmítne a motocykl si nechá.',
        'Odkaz se považuje za <b>odvolaný</b>, když zůstavitel věc zničí, prodá nebo daruje a znovu nezíská, změní ji v jinou věc, nebo odkázanou pohledávku vybere.',
        'Právo na odkaz vzniká smrtí zůstavitele. Vlastníkem věci se odkazovník stává běžným způsobem, u nemovitosti tedy až zápisem do katastru.'
      ] }
    ] },
    { title: 'Povinný díl a vydědění', blocks: [
      { t: 'p', x: 'Zůstavitel si dědice volí svobodně, vůči vlastním dětem má ale omezení. Zákon jim zaručuje <b>povinný díl</b>, nezletilým větší, protože jsou na pomoci rodičů závislejší. Manžel ani rodiče takovou ochranu nemají. Závěť, která na dítě zapomněla, zůstává platná. Dítě se ale může u dědiců domáhat zaplacení svého povinného dílu <b>v penězích</b>, podíl na konkrétních věcech nedostane.' },
      { t: 'def', term: 'Nepominutelný dědic (§ 1643 OZ)', x: 'Dítě zůstavitele, a nedědí-li, jeho potomci. Náleží mu nejméně:', items: [
        '<b>nezletilému ¾</b> jeho zákonného podílu',
        '<b>zletilému ¼</b> jeho zákonného podílu',
        'dostat ho může i jako dědický podíl nebo odkaz bez omezení; do výše takto získané hodnoty už nemůže žádat peníze'
      ] },
      { t: 'ex', src: 'V. seminář (Kellner)', x: 'Zůstavitel zanechal manželku a dva syny, nezletilého Adama a zletilého Bořka. Závětí odkázal vše manželce. <b>1. krok – zákonný podíl:</b> ze zákona by dědili tři, každý ⅓. <b>2. krok – povinný díl:</b> Adam ¾ × ⅓ = <b>¼</b>, Bořek ¼ × ⅓ = <b>1/12</b>. Má-li pozůstalost čistou hodnotu 1 200 000 Kč, vyplatí manželka Adamovi 300 000 Kč a Bořkovi 100 000 Kč.' },
      { t: 'ex', src: 'Cvičení 5', x: 'Zůstavitel není ženatý, má nezletilého Adama a zletilou Báru a vše odkáže nadaci. Ze zákona by každé dítě dědilo <b>½</b>. Adam má nárok na <b>¾ × ½ = ⅜</b> a Bára na <b>¼ × ½ = ⅛</b> hodnoty pozůstalosti. Nadace dědí, ale oba díly musí vyplatit.' },
      { t: 'p', x: 'Na povinný díl se za podmínek zákona <b>započte</b> i to, co potomek od zůstavitele dostal zdarma v posledních třech letech před jeho smrtí. Obvyklé dárky, například k narozeninám, se nepočítají (§ 1660 OZ). Jediná cesta, jak dítě o povinný díl připravit proti jeho vůli, je vydědění.' },
      { t: 'def', term: 'Vydědění (§ 1646 a 1647 OZ)', x: 'Prohlášení zůstavitele, kterým nepominutelnému dědici povinný díl odejme nebo zkrátí. Činí se stejnou formou jako závěť a jen ze zákonného důvodu. Potomek:', items: [
        'neposkytl zůstaviteli potřebnou pomoc v nouzi,',
        'neprojevuje o něj opravdový zájem, jaký by projevovat měl,',
        'byl odsouzen za trestný čin svědčící o jeho zvrhlé povaze,',
        'vede trvale nezřízený život,',
        'je dědicky nezpůsobilý, nebo',
        'je tak zadlužený či marnotratný, že hrozí, že se pro jeho děti nezachová povinný díl; ten pak zůstavitel musí zanechat jim.'
      ] },
      { t: 'p', x: 'Důvod je rozumné do listiny napsat. Chybí-li, má potomek na povinný díl právo, ledaže ostatní zákonný důvod prokážou. Následky sahají dál než k vyděděnému: <b>přežije-li</b> zůstavitele, nedědí zásadně ani jeho děti. Manželka a dvě další děti si pak rozdělí pozůstalost po ⅓. <b>Zemřel-li</b> však vyděděný dřív než zůstavitel, jeho děti na jeho místo nastoupí. Dvě takové děti by si rozdělily ¼, tedy po ⅛, a manželka i obě další děti by měly po ¼.' },
      { t: 'versus', title: 'Vydědění × dědická nezpůsobilost', x: 'Obojí vede k tomu, že člověk nedědí, liší se tím, kdo o tom rozhodl. Vydědit musí sám zůstavitel a potřebuje k tomu zákonný důvod. Nezpůsobilost nastává přímo ze zákona a zůstavitel ji naopak může prominout. Syn, který se o otce dlouhodobě nezajímá, dědit bude, dokud ho otec nevydědí. Syn, který zfalšoval otcovu závěť, nedědí, i kdyby otec nic neudělal. Liší se i postavení vnoučat: za nezpůsobilého syna jeho děti nastupují, za žijícího vyděděného zpravidla ne.', cols: [
        { h: 'Vydědění', items: ['Jak nastává: prohlášením zůstavitele', 'Koho se týká: jen nepominutelného dědice', 'Děti vyloučeného: nedědí, pokud vyděděný žije'] },
        { h: 'Dědická nezpůsobilost', items: ['Jak nastává: přímo ze zákona', 'Koho se týká: kteréhokoli dědice', 'Děti vyloučeného: nastupují na jeho místo'] }
      ] },
      { t: 'p', x: 'Jiného zákonného dědice, třeba manžela nebo bratra, vydědit nelze, protože na povinný díl právo nemá. Zůstavitel ho může vyloučit jednodušeji: ve formě závěti prohlásí, že po něm dědit nebude, a důvod uvádět nemusí. Takovému prohlášení se říká <b>negativní závěť</b> (§ 1649 odst. 2 OZ).' }
    ] },
    { title: 'Zřeknutí se, odmítnutí, vzdání se a zcizení dědictví', blocks: [
      { t: 'p', x: 'Čtyři podobně znějící pojmy popisují různé situace, kdy dědic dědit nechce nebo svůj podíl převede. Rozlišíš je třemi otázkami: <b>kdy</b> k tomu dochází (před smrtí zůstavitele, nebo po ní), <b>s kým</b> dědic jedná a <b>komu</b> podíl připadne.' },
      { t: 'table', head: ['', 'Kdy', 'Jak', 'Komu podíl připadne'], rows: [
        ['<b>Zřeknutí se</b> (§ 1484)', '<b>před</b> smrtí zůstavitele', 'smlouva se zůstavitelem, notářský zápis', 'jako by zřeknuvší se dědic nebyl; zpravidla nedědí ani jeho potomci'],
        ['<b>Odmítnutí</b> (§ 1485–1489)', 'po smrti, do <b>1 měsíce</b> od poučení soudem', 'výslovné prohlášení vůči soudu', 'tomu, kdo by dědil, kdyby odmítající nebyl, například jeho dětem'],
        ['<b>Vzdání se</b> (§ 1490)', 'po smrti v řízení, pokud dědic neodmítl', 'prohlášení před soudem a <b>souhlas</b> druhého dědice', 'konkrétnímu <b>jinému dědici</b>'],
        ['<b>Zcizení</b> (§ 1714–1720)', 'po smrti zůstavitele', 'smlouva s nabyvatelem, notářský zápis', '<b>komukoli</b>, kdo dědictví koupí nebo dostane']
      ] },
      { t: 'p', x: '<b>Zřeknutí se</b> pomáhá předejít sporům. Otec tří synů daruje jednomu pozemek na dům a dohodne se s ním u notáře, že se za to dědického práva zřekne. Ostatní dva synové se pak o zbytek podělí sami. Kdo se zřekne dědického práva, ztrácí i povinný díl. Lze se ale zříct jen povinného dílu a dědění ze zákona si ponechat. Dohodu lze později zrušit i obyčejnou písemnou smlouvou.' },
      { t: 'p', x: '<b>Odmítnout</b> lze jen celé dědictví a bez podmínek; rozhodnutí už nejde vzít zpět. Má-li dědic jediné bydliště v zahraničí, má na odmítnutí <b>3 měsíce</b>, a z důležitých důvodů soud lhůtu prodlouží. K odmítnutí se nepřihlíží, pokud se dědic už jako dědic začal chovat, například prodal zůstavitelovo auto. Důvody uvádět nemusí, nejčastěji jde o obavu z dluhů.' },
      { t: 'p', x: '<b>Vzdání se</b> (slajdy ho nazývají také odevzdání dědictví) použije ten, kdo chce svůj podíl přenechat konkrétnímu dědici. Dcera, která nechce chatu a má vlastní děti, by odmítnutím podíl přesunula na ně. Vzdá-li se ho před soudem ve prospěch bratra a ten souhlasí, dostane ho bratr. Vzdá-li se nepominutelný dědic, přichází i o povinný díl, a to s účinky pro své potomky. Ve prospěch někoho, kdo dědicem není, se vzdát nelze.' },
      { t: 'p', x: '<b>Zcizení</b> se hodí, když dědic nechce čekat na konec řízení a dědictví prodá. Kupující vstoupí do jeho práv i povinností. Věřitelé o nic nepřijdou, protože za zůstavitelovy dluhy jim odpovídají <b>prodávající i kupující společně a nerozdílně</b>. Smlouva uzavřená ještě za života zůstavitele nemá účinky.' }
    ] },
    { title: 'Dluhy zůstavitele a výhrada soupisu', blocks: [
      { t: 'p', x: 'Dluhy smrtí dlužníka nezmizí, jinak by věřitelé riskovali s každou půjčkou starším lidem. Přecházejí na dědice, a to zásadně v plném rozsahu. Zdědí-li Eva majetek za 300 000 Kč a dluhy za 500 000 Kč, mohla by doplácet 200 000 Kč ze svého. Ochránit se může dvěma způsoby: dědictví odmítnout, nebo si včas vyhradit soupis pozůstalosti.' },
      { t: 'def', term: 'Výhrada soupisu pozůstalosti (§ 1674 a násl. OZ)', x: 'Prohlášení dědice vůči soudu, že žádá soupis zděděného majetku. Zůstavitel mu toto právo nemůže vzít.', items: [
        'lhůta: <b>1 měsíc</b> od chvíle, kdy soud dědice o tomto právu vyrozuměl; z důležitých důvodů ji soud prodlouží',
        '<b>s výhradou</b> hradí dluhy jen do ceny nabytého dědictví (§ 1706)',
        '<b>bez výhrady</b> hradí dluhy celé, i když se soupis nakonec kvůli někomu jinému udělal (§ 1704 a 1705)',
        'dědic, který majetek úmyslně zatají, o ochranu přijde (§ 1681)'
      ] },
      { t: 'p', x: 'Soupis zpravidla vyhotoví notář. Zjistí v něm majetek, dluhy a čistou hodnotu pozůstalosti ke dni smrti. V jednoduchých případech ho může soud nahradit společným prohlášením dědiců. Pozor na rozdíl mezi soupisem a výhradou: samotný soupis nikoho nechrání, rozhodující je, zda si ho dědic <b>vyhradil</b>. V Evině případě by s výhradou zaplatila nejvýše 300 000 Kč, tedy cenu toho, co zdědila.' },
      { t: 'warn', x: 'Podle slajdů dědice chrání „soupis pozůstalosti“. Zákon ochranu spojuje s <b>výhradou soupisu</b>; dědice, který ji neuplatnil, provedený soupis neochrání (§ 1705 OZ).' }
    ] },
    { title: 'Řízení o pozůstalosti (doplněno)', blocks: [
      { t: 'p', x: 'Kdo a co zdědil, se musí úředně potvrdit, jinak by například katastr nevěděl, koho zapsat jako vlastníka. Řízení vede soud, praktickou část ale provádí <b>notář jako soudní komisař</b> (zákon č. 292/2013 Sb.). Pozůstalý se proto nejčastěji setká právě s notářem, kterého nevybírá on, ale určí ho soud podle předem daných pravidel.' },
      { t: 'flow', title: 'Jak řízení probíhá', steps: [
        { h: 'Zahájení', x: 'Soud řízení zahájí sám, jakmile se o úmrtí dozví. Návrh může podat i ten, kdo o sobě tvrdí, že je dědic.' },
        { h: 'Předběžné šetření', x: 'Notář zjistí majetek a dluhy, hledá závěť nebo dědickou smlouvu a okruh dědiců.' },
        { h: 'Poučení dědiců', x: 'Dědici se dozví o právu dědictví odmítnout a vyhradit si soupis. Od té chvíle běží měsíční lhůty.' },
        { h: 'Vypořádání', x: 'Nejdřív se vypořádá společné jmění manželů. Dědici se pak mohou o rozdělení majetku dohodnout.' },
        { h: 'Usnesení', x: 'Soud potvrdí nabytí dědictví. Dědicové ho nabývají zpětně ke dni smrti zůstavitele.' }
      ] },
      { t: 'p', x: 'Je-li pozůstalost <b>předlužená</b>, může soud za podmínek zákona nařídit její <b>likvidaci</b>. Majetek se zpeněží a výtěžek rozdělí mezi věřitele. Jakmile usnesení nabude právní moci, dědická práva zanikají, a dědici tak nic nezískají, ale ani nemusí dluhy doplácet. Zbyl-li by výjimečně přebytek, právo na něj jim zůstává.' }
    ] },
    { title: 'Otázky ze semináře k zamyšlení', blocks: [
      { t: 'p', x: 'Otázky míří na to, jak pravidla fungují dohromady. Odpověď nezačínej paragrafem, ale zájmem: kdo chce čeho dosáhnout a kdo tím může být poškozen? Věřitel chce své peníze, potomek povinný díl a dědic nechce platit víc, než zdědil. Zkus si každou otázku nejdřív zodpovědět sám.' },
      { t: 'ex', x: '<b>Jak uplatníte pohledávku za dlužníkem, který zemřel?</b> Přihlásíte ji v řízení o pozůstalosti u notáře. Dokud soud dědictví nepotvrdí, můžete plnění vymáhat jen po tom, kdo <b>spravuje pozůstalost</b>, a jen z majetku, který do ní patří (§ 1703 OZ). Potom se obracíte na dědice. Jak velkou část zaplatí, závisí na tom, zda si vyhradili soupis.' },
      { t: 'ex', x: '<b>Jak převést nemovitost na třetí osobu, aby z ní potomkovi nevznikl podíl?</b> Zůstavitel ji může převést už za života, prodat nebo darovat. Do pozůstalosti pak nepatří. Chce-li ji nechat někomu až po smrti, napíše závěť, potomek ale získá právo na vyplacení povinného dílu. Nejjistější je dohoda: potomek se u notáře ještě za života zůstavitele zřekne dědického práva nebo aspoň povinného dílu.' },
      { t: 'ex', x: '<b>K čemu je prakticky dobrý soupis pozůstalosti?</b> Dědic, který neví, kolik dluhů zemřelý měl, si ho vyhradí a nemusí riskovat vlastní majetek. Dluhy zaplatí jen do ceny toho, co zdědil. Nepotřebuje ho ten, kdo zůstavitelovy poměry dobře zná a ví, že dluhy neměl, ani ten, kdo dědictví odmítne.' }
    ] }
  ],
  mistakes: [
    'Použít pravidlo „manžel nejméně ½“ v 1. třídě. Platí <b>jen ve 2. třídě</b>; vedle dětí má manžel stejný díl jako každé z nich.',
    'Nechat přítelkyni nebo tetičku ze společné domácnosti dědit vedle dětí. Spolužijící osoby dědí jen ve <b>2. a 3. třídě</b>.',
    'Tvrdit, že právnická osoba může dědit jen ze závěti. Povolat ji lze i <b>dědickou smlouvou</b>.',
    'Myslet si, že závěť bez data je vždy neplatná. Neplatná je, jen když na době pořízení <b>záleží</b>, například kvůli druhé, odporující závěti.',
    'Považovat vytištěnou a podepsanou závěť za platnou. Bez <b>dvou současně přítomných svědků</b> platí jen ta, která je <b>celá</b> psaná rukou.',
    'Nechat zdědit děti žijícího vyděděného potomka. Nastupují za toho, kdo <b>odmítl, zemřel dříve nebo je nezpůsobilý</b>, za žijícího vyděděného zpravidla ne.',
    'Zaměnit <b>odmítnutí</b> (podíl připadne dalším v pořadí), <b>vzdání se</b> (konkrétnímu jinému dědici) a <b>zřeknutí se</b> (smlouva ještě za života zůstavitele).',
    'Spoléhat na to, že dědice ochrání samotný soupis pozůstalosti. Musí si ho <b>včas vyhradit</b>.'
  ],
  qa: [
    { q: 'Jaké jsou čtyři předpoklady dědění?', a: 'Smrt zůstavitele (nebo prohlášení za mrtvého), existence pozůstalosti, způsobilý dědic a dědický titul.' },
    { q: 'Jaké jsou dědické tituly a v jakém jsou vztahu?', a: 'Dědická smlouva, závěť a zákon, v tomto pořadí podle síly. Mohou působit vedle sebe: co nepokryje smlouva ani závěť, dědí se ze zákona.' },
    { q: 'Kdo může být dědicem?', a: 'Člověk, právnická osoba povolaná závětí nebo dědickou smlouvou (i budoucí, vznikne-li do roka od smrti) a stát. Nedědí-li nikdo, připadne dědictví státu jako odúmrť.' },
    { q: 'Kdy je dědic nezpůsobilý?', a: 'Dopustil-li se činu povahy úmyslného trestného činu proti zůstaviteli, jeho předku, potomku nebo manželu, nebo zavrženíhodného činu proti jeho poslední vůli, a zůstavitel mu to výslovně neprominul (§ 1481 OZ).' },
    { q: 'Jaké formy může mít závěť?', a: 'Celá napsaná a podepsaná vlastní rukou bez svědků; psaná jinak, podepsaná a prohlášená před dvěma současně přítomnými svědky, kteří ji také podepíšou; veřejná listina; za mimořádných okolností závěť s úlevami.' },
    { q: 'Je závěť bez data platná?', a: 'Může být. Neplatná je, není-li datum zjistitelné a zároveň na něm závisí její účinky, typicky když existuje více závětí, které si odporují (§ 1494 OZ).' },
    { q: 'Kdo nemůže být svědkem závěti?', a: 'Dědic ani odkazovník o tom, co se jim zanechává, osoby jim blízké a jejich zaměstnanci. Svědek musí být svéprávný a rozumět jazyku závěti. Porušení zákazu postihuje dotčené ustanovení, ne celou závěť.' },
    { q: 'Kdo může pořídit závěť bez plné svéprávnosti?', a: 'Člověk od 15 let veřejnou listinou bez souhlasu zástupce. Omezený ve svéprávnosti zpravidla jen veřejnou listinou. Omezený kvůli závislosti v kterékoli formě, v rozsahu omezení však nejvýše o polovině pozůstalosti.' },
    { q: 'Jak dlouho platí závěť s úlevami?', a: 'Je-li zůstavitel naživu, ústní závěť před třemi svědky 2 týdny, závěť zaznamenaná starostou, velitelem lodi, letadla nebo vojenské jednotky 3 měsíce. Doba neběží, dokud nemůže pořídit závěť u notáře.' },
    { q: 'Co je dědická smlouva a jaká má omezení?', a: 'Zůstavitel v ní povolá druhou stranu nebo třetí osobu za dědice či odkazovníka a druhá strana to přijme. Vyžaduje veřejnou listinu, nelze ji jednostranně zrušit a čtvrtina pozůstalosti musí zůstat volná (§ 1582 a 1585 OZ).' },
    { q: 'Kdo dědí v první a ve druhé třídě?', a: 'První: děti a manžel stejným dílem, za dítě, které nedědí, jeho děti. Druhá, není-li potomek: manžel, rodiče a osoby, které aspoň rok žily se zůstavitelem ve společné domácnosti a proto o ni pečovaly nebo na něj byly odkázány výživou; manžel má nejméně polovinu.' },
    { q: 'Paní E. zemřel manžel, manželství bylo bezdětné a závěť nebyla. Žijí oba jeho rodiče. Kdo dědí?', a: 'Druhá třída: paní E. ½ a každý z rodičů ¼. Kdyby s nimi žila i tetička odkázaná na zůstavitelovu výživu, měla by manželka ½ a rodiče s tetičkou po ⅙.' },
    { q: 'Paní E. a její muž měli tři děti, jedno bylo vyděděno a žije. Jak se dědí? Změní něco, má-li vyděděné dítě vlastní děti?', a: 'Manželka a dvě zbývající děti dědí po ⅓. Děti žijícího vyděděného zpravidla nedědí, takže se nic nemění. Kdyby vyděděný zemřel dřív než zůstavitel, jeho děti by si rozdělily ¼ a manželka i ostatní děti by měly po ¼.' },
    { q: 'Zůstavitel zanechal manželku, syna a dceru. Syn dědictví odmítl a má dvě děti. Jaké jsou podíly?', a: 'Manželka ⅓, dcera ⅓ a synovy děti po ⅙. Za dítě, které dědictví odmítlo, nastupují jeho potomci.' },
    { q: 'Jak velký je povinný díl? Spočítejte ho pro nezletilého a zletilého syna vedle manželky.', a: 'Nezletilý má ¾, zletilý ¼ zákonného podílu. Zákonný podíl je tu ⅓, povinný díl tedy ¾ × ⅓ = ¼ a ¼ × ⅓ = 1/12 hodnoty pozůstalosti. Vyplácí se v penězích.' },
    { q: 'Z jakých důvodů lze vydědit a koho?', a: 'Jen nepominutelného dědice: neposkytl pomoc v nouzi, neprojevuje opravdový zájem, byl odsouzen za čin svědčící o zvrhlé povaze, vede trvale nezřízený život nebo je dědicky nezpůsobilý. Při zadlužení či marnotratnosti je nutné povinný díl zanechat jeho dětem.' },
    { q: 'Co je negativní závěť?', a: 'Prohlášení ve formě závěti, že určitý zákonný dědic, který není nepominutelný (například manžel nebo bratr), po zůstaviteli dědit nebude. Důvod není třeba uvádět.' },
    { q: 'Jaký je rozdíl mezi náhradním dědicem a svěřenským nástupcem?', a: 'Náhradník dědí místo prvního dědice, který dědictví nenabyl. Svěřenský nástupce dědí až po prvním dědici, zpravidla po jeho smrti, takže dědictví postupně nabudou oba.' },
    { q: 'Jaký je rozdíl mezi dědicem a odkazovníkem?', a: 'Dědic nabývá pozůstalost nebo její podíl včetně dluhů. Odkazovník má jen právo na vydání určité věci nebo zřízení práva, dědicem není a za dluhy neodpovídá.' },
    { q: 'Jak se liší zřeknutí se, odmítnutí, vzdání se a zcizení dědictví?', a: 'Zřeknutí: smlouva se zůstavitelem za jeho života. Odmítnutí: prohlášení soudu do měsíce od poučení. Vzdání se: dědic, který neodmítl, před soudem přenechá dědictví jinému souhlasícímu dědici. Zcizení: smlouva po smrti zůstavitele, kterou dědictví získá kdokoli; za dluhy pak odpovídají zcizitel i nabyvatel.' },
    { q: 'Odpovídá dědic za dluhy zůstavitele?', a: 'Ano. Bez výhrady soupisu v plném rozsahu, i ze svého majetku. Vyhradí-li si soupis do měsíce od vyrozumění soudem, hradí dluhy jen do ceny nabytého dědictví. Odmítne-li dědictví, nehradí nic.' },
    { q: 'Co se stane s předluženou pozůstalostí?', a: 'Soud může za zákonných podmínek nařídit likvidaci. Majetek se zpeněží a výtěžek rozdělí věřitelům; dědická práva zanikají právní mocí usnesení o nařízení likvidace.' }
  ]
});
