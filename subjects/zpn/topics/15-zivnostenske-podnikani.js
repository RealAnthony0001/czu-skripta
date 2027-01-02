registerTopic({
  id: 'zivnostenske-podnikani', order: 17, sem: [4], icon: '🏪', title: 'Podnikání a živnostenské právo', src: 'podklady', where: 'IV. seminář – veřejnoprávní úprava podnikání (JUDr. Cvik) + 4. seminární cvičení (Dodamgoda) + seznam oborů volné živnosti + domácí úloha k IV. semináři + Cvičení č. 5 – právní úprava podnikání (Mgr. Duxová) + V. seminář – podnikání a živnosti (Mgr. Reichert)',
  summary: 'Pojmy podnikání, podnikatel, obchodní závod, obchodní firma, živnost; prameny; všeobecné a zvláštní podmínky a překážky provozování živnosti; ohlašovací (řemeslné, vázané, volné) a koncesované živnosti; vznik, rozsah a zánik oprávnění; živnostenská kontrola a přestupky; živnostenské úřady a rejstřík; svobodná povolání a zemědělské podnikání; podnikání × zaměstnání.',
  vocab: [
    { w: 'OZ, ŽZ, ŽÚ, ŽR', x: 'Občanský zákoník (89/2012 Sb.), živnostenský zákon (455/1991 Sb.), živnostenský úřad, živnostenský rejstřík.' },
    { w: 'OSVČ', x: 'Osoba samostatně výdělečně činná: fyzická osoba s příjmy ze samostatné činnosti. Patří sem živnostník, ale i advokát, umělec nebo zemědělec.' },
    { w: 'IČO', x: 'Identifikační číslo osoby – jedinečný identifikátor podnikatele nebo jiné právnické osoby.' },
    { w: 'Koncese', x: 'Správní rozhodnutí, kterým úřad povolí provozovat koncesovanou živnost.' },
    { w: 'Příloha ŽZ', x: 'Seznam živností v zákoně: příloha 1 řemeslné, 2 vázané, 3 koncesované, 4 obory volné živnosti.' },
    { w: 'Odpovědný zástupce', x: 'Člověk s potřebnou odborností, kterého podnikatel ustanoví, aby odpovídal za řádný provoz živnosti. Smí to dělat nejvýš pro čtyři podnikatele.' },
    { w: 'Přenesená působnost', x: 'Obec nebo kraj vykonává státní správu svěřenou zákonem (např. živnostenský úřad) – ne vlastní samosprávu.' },
    { w: 'Bezúhonnost', x: 'Osoba nebyla pravomocně odsouzena pro úmyslný trestný čin spáchaný v souvislosti s podnikáním či předmětem podnikání.' },
    { w: 'Lex specialis', x: 'Zvláštní předpis, který má přednost před obecným (např. zákon o advokacii před živnostenským zákonem).' }
  ],
  key: [
    '<b>Podnikání</b> (§ 420 odst. 1 OZ): činnost vykonávaná <b>samostatně, na vlastní účet a odpovědnost, soustavně, za účelem dosažení zisku</b>. Podnikatel může být FO (OSVČ) i PO (s.r.o., a.s.).',
    '<b>Živnost</b>: soustavná činnost provozovaná samostatně, vlastním jménem, na vlastní odpovědnost, za účelem zisku a <b>za podmínek ŽZ</b>; provozovat ji lze jen na základě <b>živnostenského oprávnění</b>. Živností není činnost lékařů, advokátů, soudních exekutorů aj.',
    '<b>Všeobecné podmínky</b>: <b>plná svéprávnost</b> a <b>bezúhonnost</b>. <b>Zvláštní</b>: odborná nebo jiná způsobilost (řemeslné, vázané, koncesované).',
    '<b>Ohlašovací</b> živnosti: <b>řemeslné</b> (př. 1), <b>vázané</b> (př. 2), <b>volné</b> (př. 4, bez odborné způsobilosti); <b>koncesované</b> (př. 3) potřebují koncesi.',
    '<b>Vznik oprávnění</b>: ohlašovací – <b>dnem ohlášení</b>; koncesované – <b>dnem právní moci rozhodnutí o koncesi</b>; založené, ale ještě nezapsané s.r.o. nejdřív <b>zápisem do obchodního rejstříku</b>. Zápis do ŽR do <b>5 pracovních dnů</b>.',
    '<b>Překážky</b>: konkurs, ale až od prodeje závodu nebo soudem nařízeného konce provozu; 3 roky po insolvenčním řízení, které skončilo pro <b>nedostatek majetku</b> (ŽÚ může prominout); uložený <b>zákaz činnosti</b>.',
    '<b>Úřady</b>: obecní ŽÚ → krajský ŽÚ → MPO (působnost Živnostenského úřadu ČR, správce ŽR); obecní a krajské ŽÚ v přenesené působnosti.',
    '<b>Mimo ŽZ</b>: svobodná povolání (zvláštní zákony, komory) a zemědělské podnikání (evidence na ORP podle zákona č. 252/1997 Sb.).'
  ],
  sections: [
    { title: 'Základní pojmy podnikání', blocks: [
      { t: 'p', x: 'Ne každý, kdo si přivydělá, je podnikatel. Zákon vyžaduje několik znaků najednou: samostatnost, vlastní účet a odpovědnost, soustavnost a snahu o zisk. Prodej starého kola znakem soustavnosti neprojde a práce podle pokynů nadřízeného není samostatná. Na určení záleží, protože podnikatel má jiné povinnosti než běžný občan a ve vztahu ke spotřebiteli se na něj kladou přísnější nároky.' },
      { t: 'table', head: ['Pojem', 'Význam'], rows: [
        ['<b>Podnikání</b>', 'činnost vykonávaná samostatně, na vlastní účet a odpovědnost, soustavně, za účelem dosažení zisku (§ 420 odst. 1 OZ)'],
        ['<b>Podnikatel</b>', 'osoba, která podnikání vykonává – fyzická (např. živnostník) nebo právnická (např. s.r.o., a.s.)'],
        ['<b>Obchodní závod</b> (dříve podnik)', 'vše, co podnikatel dal dohromady, aby mohl podnikat: stroje, zásoby, pohledávky i dluhy; zákon říká „organizovaný soubor jmění“ (§ 502 OZ)'],
        ['<b>Obchodní firma</b>', 'jméno, pod kterým je podnikatel zapsán v <b>obchodním rejstříku</b> („Pekárna Novák s.r.o.“). Kdo v něm zapsaný není, firmu nemá a jedná pod vlastním jménem'],
        ['<b>Spotřebitel</b>', 'každý člověk, který <b>mimo rámec své podnikatelské činnosti</b> uzavírá smlouvu s podnikatelem nebo s ním jinak jedná'],
        ['<b>Provozovna</b>', 'prostor, ve kterém se podnikatelská činnost vykonává (prodejna, kancelář, dílna, restaurace)'],
        ['<b>Obchodní rejstřík</b>', 'veřejný rejstřík vedený soudy, do kterého se zapisují zejména obchodní společnosti a některé další osoby'],
        ['<b>OSVČ</b>', 'označení z daňových a pojistných předpisů pro fyzickou osobu s příjmy ze samostatné činnosti. Patří sem <b>živnostník</b>, který podniká na živnostenské oprávnění, ale i samostatný zemědělec, umělec, advokát nebo znalec'],
        ['<b>Neoprávněné podnikání</b>', 'soustavné provozování výdělečné činnosti <b>bez příslušného oprávnění</b> – přestupek proti ŽZ, popřípadě trestný čin']
      ] },
      { t: 'law', ref: '§ 421 OZ', x: '(1) Za podnikatele se považuje osoba zapsaná v obchodním rejstříku. Za jakých podmínek se osoby zapisují do obchodního rejstříku, stanoví jiný zákon. (2) Má se za to, že podnikatelem je osoba, která má k podnikání živnostenské nebo jiné oprávnění podle jiného zákona.' },
      { t: 'tip', x: 'Tři cesty, jak být podnikatelem podle OZ: <b>skutečně podnikat</b> (§ 420 – samostatně, soustavně, za účelem zisku), být <b>zapsán v obchodním rejstříku</b> (§ 421 odst. 1 – vždy), nebo mít <b>živnostenské či jiné oprávnění</b> (§ 421 odst. 2 – jen vyvratitelná domněnka „má se za to“). Obchodní firma nesmí být <b>zaměnitelná</b> ani <b>klamavá</b> (§ 424).' },
      { t: 'table', head: ['Právní úprava podnikání', 'Obsah'], rows: [
        ['Zákon č. 89/2012 Sb., občanský zákoník', 'podnikatel, obchodní firma, závazky'],
        ['Zákon č. 90/2012 Sb., o obchodních korporacích', 'obchodní společnosti a družstva – viz téma <a href="#/obchodni-korporace">Obchodní korporace</a>'],
        ['Zákon č. 455/1991 Sb., živnostenský zákon', 'podmínky živnostenského podnikání a jejich kontrola'],
        ['Zákon č. 304/2013 Sb., o veřejných rejstřících', 'obchodní rejstřík a další veřejné rejstříky']
      ] }
    ] },
    { title: 'Správa živností: prameny a pojem živnosti', blocks: [
      { t: 'p', x: 'Právo podnikat patří k ústavně zaručeným svobodám, stát ho ale může zákonem omezit, když je třeba chránit zákazníky, zdraví nebo bezpečnost. Živnostenský zákon je právě takovým omezením: stanoví, které činnosti jsou živností a co je potřeba k jejich provozování splnit. Některé činnosti z něj vyjímá, protože mají vlastní přísnější nebo odlišnou úpravu. U každé činnosti proto nejdřív zjisti, zda živností vůbec je.' },
      { t: 'law', ref: 'Listina základních práv a svobod, čl. 26', x: 'Každý má právo na svobodnou volbu povolání a přípravu k němu, jakož i právo podnikat a provozovat jinou hospodářskou činnost.' },
      { t: 'ul', items: [
        '<b>Prameny</b>: zákon č. 455/1991 Sb., o živnostenském podnikání; zákon č. 570/1991 Sb., o živnostenských úřadech; zákon č. 18/2004 Sb., o uznávání odborné kvalifikace; nařízení vlády č. 278/2008 Sb. (obsahové náplně jednotlivých živností); zákon č. 500/2004 Sb., správní řád; zákon č. 250/2016 Sb., o odpovědnosti za přestupky; občanský zákoník.',
        '<b>Předmět ŽZ</b>: podmínky provozování živnostenského podnikání a kontrola nad jejich dodržováním.',
        '<b>Podnikatel podle ŽZ</b>: FO nebo PO, která provozuje živnost a splnila podmínky ŽZ.',
        'Živnostenské podnikání je specifická oblast podnikání ve <b>výrobě, obchodu a službách</b>.'
      ] },
      { t: 'def', term: 'Živnost', x: 'Soustavná činnost provozovaná za podmínek stanovených živnostenským zákonem:', items: ['<b>samostatně</b>', '<b>vlastním jménem</b>', '<b>na vlastní odpovědnost</b>', '<b>za účelem dosažení zisku</b>', 'provozovat ji lze <b>jen na základě živnostenského oprávnění</b>', 'živností <b>není</b> např. činnost lékařů, advokátů, soudních exekutorů'] }
    ] },
    { title: 'Podmínky a překážky provozování živnosti', blocks: [
      { t: 'p', x: 'Podmínky jsou odstupňované podle rizika. Prodávat knihy může skoro každý, protože chybou nikoho neohrozí, kdežto elektrikář musí prokázat, že své práci rozumí. Všeobecné podmínky proto platí pro všechny, zvláštní jen pro náročnější živnosti. Překážky fungují opačně: brání podnikat tomu, kdo by jinak podmínky splnil, ale v minulosti závažně selhal nebo by ohrozil věřitele či děti.' },
      { t: 'versus', title: 'Všeobecné × zvláštní podmínky', x: 'Všeobecné podmínky musí splnit každý, kdo chce provozovat jakoukoli živnost: být plně svéprávný a bezúhonný. Zvláštní podmínky přistupují jen u některých živností – řemeslných, vázaných a koncesovaných – a spočívají v odborné nebo jiné způsobilosti. Proto si volnou živnost (např. maloobchod) může ohlásit každý svéprávný a bezúhonný člověk, kdežto na řeznictví už potřebuje doklad o odbornosti. Tím je nejčastěji výuční list, stačit ale může i šest let praxe v oboru (§ 22). Chybí-li odbornost samotnému podnikateli, může ustanovit <b>odpovědného zástupce</b>, který ji má: cukrárnu tak smí vlastnit i ekonom, pokud za její provoz odpovídá vyučený cukrář.', cols: [
        { h: 'Všeobecné', items: ['<b>plná svéprávnost</b> – lze ji nahradit přivolením soudu k souhlasu zákonného zástupce nezletilého se samostatným podnikáním', '<b>bezúhonnost</b>'] },
        { h: 'Zvláštní', items: ['<b>odborná způsobilost</b> – znalosti a dovednosti ze vzdělání, praxe, jejich kombinace nebo zkoušky', '<b>jiná způsobilost</b> – jiné než všeobecné podmínky a odborná způsobilost', 'vyžaduje ji ŽZ nebo zvláštní předpis'] }
      ] },
      { t: 'def', term: 'Bezúhonnost pro účely ŽZ', x: 'Za bezúhonnou se <b>nepovažuje</b> osoba, která byla pravomocně odsouzena:', items: ['pro trestný čin spáchaný <b>úmyslně</b>,', 'jestliže byl spáchán <b>v souvislosti s podnikáním</b> nebo s předmětem podnikání, o který žádá či který ohlašuje,', 'pokud se na ni nehledí, jako by nebyla odsouzena.'] },
      { t: 'table', head: ['Překážka (člověk i firma)', 'Odkdy a jak dlouho'], rows: [
        ['<b>konkurs</b> na majetek podnikatele', 'ne hned od prohlášení: až od <b>prodeje celého závodu</b> jedinou smlouvou, nebo od chvíle, kdy soud pravomocně <b>ukončil provoz</b> závodu (§ 8 odst. 1)'],
        ['insolvenční návrh byl zamítnut, řízení zastaveno nebo konkurs zrušen, protože dlužník <b>nemá dost majetku</b>', '<b>3 roky</b> od právní moci rozhodnutí (§ 8 odst. 2)'],
        ['soud nebo úřad uložil <b>zákaz činnosti</b>', 'po dobu zákazu; u volné živnosti jen pro zakázanou činnost, ostatní obory zůstávají (§ 8 odst. 5)'],
        ['úřad <b>zrušil oprávnění</b> za závažné porušení povinností', '<b>3 roky</b> pro stejnou živnost (§ 8 odst. 6)'],
        ['záznam v <b>evidenci skutečností důležitých pro práci s dětmi</b>', 'jen u živností z přílohy 7: péče o dítě do 3 let, tělovýchovné a sportovní služby, psychologické poradenství, masérské služby (§ 8b)']
      ] },
      { t: 'p', x: 'První dva řádky se snadno pletou. Samotný konkurs podnikání nezakazuje, protože fungující závod může vydělávat na splátky věřitelům. Teprve když se závod prodá nebo soud provoz ukončí, není už co provozovat. Tříletá překážka naopak postihuje toho, kdo neměl ani na náklady insolvenčního řízení. Jen tuto tříletou překážku může živnostenský úřad <b>prominout</b>, když dlužník prokáže, že dokáže řádně plnit své povinnosti.' },
      { t: 'warn', x: 'Semináře uvádějí, že živnost nemůže provozovat ten, na jehož majetek byl prohlášen konkurs. Podle § 8 odst. 1 ŽZ prohlášení samo nestačí.' },
      { t: 'versus', title: 'Konkurs × úpadek', x: 'Úpadek je stav, konkurs je jeden ze způsobů, jak ho řešit. Kavárnice, která dluží nájem i dodavatelům, je déle než 30 dnů po splatnosti a nemá z čeho platit, je v úpadku. Soud pak rozhodne, co s tím: v konkursu se její majetek prodá a výnos se rozdělí mezi věřitele, při oddlužení dluhy splácí podle určených pravidel a větší firma může projít reorganizací. Samotný úpadek proto ještě neznamená konec podnikání.', cols: [
        { h: 'Konkurs', items: ['Co to je: způsob řešení úpadku', 'Kdy nastává: soud ho <b>prohlásí</b> v insolvenčním řízení', 'Důsledek: majetek se prodá a výnos se rozdělí věřitelům'] },
        { h: 'Úpadek', items: ['Co to je: finanční stav dlužníka', 'Kdy nastává: <b>platební neschopnost</b> (více věřitelů, dluhy déle než 30 dnů po splatnosti, nemá na ně) nebo u podnikatelů a právnických osob <b>předlužení</b>', 'Důsledek: řeší se konkursem, reorganizací nebo oddlužením'] }
      ] }
    ] },
    { title: 'Druhy živností', blocks: [
      { t: 'p', x: 'Živnostenský zákon rozlišuje živnosti podle toho, jak přísné podmínky stát pro jejich provozování vyžaduje. Základní hranice vede mezi živnostmi <b>ohlašovacími</b> (volné, řemeslné, vázané) a <b>koncesovanými</b>, u nichž je nutné výslovné povolení státu.' },
      { t: 'svg', title: 'Rozdělení živností', x: ZPN.zivnostiStrom(), cap: 'Živnosti se dělí na ohlašovací a koncesované. Ohlašovací se dál dělí na řemeslné, vázané (obě s odbornou způsobilostí, oranžově) a volné (bez ní, modře). U každé větve je příloha ŽZ, kde jsou vyjmenované, a okamžik vzniku oprávnění.' },
      { t: 'table', head: ['Druh', 'Podmínka', 'Příklady'], rows: [
        ['<b>Řemeslná</b> (příloha 1)', 'odborná způsobilost – např. doklad o středním vzdělání s výučním listem v oboru, doklad o uznání odborné kvalifikace', 'řeznictví, uzenářství, pekařství, cukrářství'],
        ['<b>Vázaná</b> (příloha 2, taxativně)', 'odborná způsobilost stanovená v příloze', 'geologické práce, zpracování tabáku, provádění staveb, projektová činnost ve výstavbě'],
        ['<b>Volná</b> (příloha 4)', 'odborná ani jiná způsobilost se <b>neprokazuje</b>; předmět je „výroba, obchod a služby neuvedené v přílohách 1–3“', 'zprostředkování obchodu a služeb, velkoobchod, maloobchod'],
        ['<b>Koncesovaná</b> (příloha 3, taxativně)', 'odborná způsobilost + <b>koncese</b> (povolení)', 'výroba a zpracování paliv a maziv, distribuce pohonných hmot, vnitrozemská vodní doprava, ostraha majetku a osob, provozování střelnic, taxislužba, prodej zbraní a střeliva, pyrotechnika']
      ] },
      { t: 'p', x: '<b>Volná živnost</b> je u podnikatelů nejrozšířenější. Je to jediná živnost s mnoha <b>obory činnosti</b>, takže kdo prodává přes e-shop a zároveň doučuje, má pořád jednu živnost a v ní dva obory. Příloha 4 ŽZ vyjmenovává <b>80 oborů</b>, například velkoobchod a maloobchod, ubytovací služby, poskytování softwaru a IT poradenství, reklamní činnost, překladatelství nebo pořádání kurzů. Poslední obor „výroba, obchod a služby jinde nezařazené“ zachytí vše, co v seznamu chybí. Obory podnikatel uvede při ohlášení a později je může doplňovat.' },
      { t: 'warn', x: 'Čísla oborů v příloze 4 končí <b>82</b>, ale čísla 54 a 81 jsou vypuštěná, proto je oborů 80. Starší formulář MPO v podkladech ještě uvádí obor 81 „Služby spojené s virtuálním aktivem“. Už neplatí.' },
      { t: 'p', x: 'Zvláštní režim má obor <b>služby pro právnické osoby a svěřenské fondy</b>, tedy například poskytování sídla pro cizí firmy. Smí ho vykonávat jen ten, kdo ho výslovně ohlásil. Ohlašuje-li ho právnická osoba, musí být bezúhonní i členové jejího vedení a <b>skutečný majitel</b>, tedy člověk, který za firmou ve skutečnosti stojí. Totéž platí pro vedení účetnictví. Má to bránit tomu, aby se přes nastrčené firmy praly peníze (§ 8a a příloha 6).' },
      { t: 'warn', x: 'Slajd IV. semináře uvádí, že všechny ohlašovací živnosti (kromě volných) „nepodléhají udělení povolení, resp. regulaci ze strany státu“. Přesněji: <b>nevyžadují povolení (koncesi)</b>, ale stát je reguluje požadavkem odborné způsobilosti.' }
    ] },
    { title: 'Vznik, rozsah a zánik živnostenského oprávnění', blocks: [
      { t: 'p', x: 'Kdy přesně smím začít? Záleží na tom, zda živnost stačí ohlásit, nebo je potřeba povolení. Kdo začne dřív, podniká neoprávněně a hrozí mu pokuta. Podnikatel navíc smí dělat jen to, co spadá do rozsahu oprávnění, a o oprávnění může později přijít ze zákona i zásahem úřadu.' },
      { t: 'versus', title: 'Ohlášení × žádost o koncesi', x: 'U ohlašovací živnosti stačí úřadu oznámit, že ji budu provozovat, a oprávnění vzniká už dnem ohlášení; úřad jen zkontroluje podmínky a do pěti pracovních dnů podnikatele zapíše do živnostenského rejstříku. U koncesované živnosti se žádá o povolení a oprávnění vzniká až právní mocí rozhodnutí o koncesi; je-li třeba souhlas jiného orgánu státní správy, ten má na stanovisko zpravidla 30 dnů a úřad je jím vázán. Kdo chce otevřít e-shop (volná živnost), může začít hned po ohlášení; kdo chce provozovat taxislužbu, musí počkat na koncesi.', cols: [
        { h: 'Ohlašovací (ohlašovatel)', items: ['ohlásí živnost ŽÚ a <b>dostatečně určitě</b> vymezí předmět podnikání', 'u volné živnosti uvede <b>obory činnosti</b>; řemeslné a vázané v souladu s přílohami 1 a 2', 'na <b>Jednotném registračním formuláři</b>', 'oprávnění vzniká <b>dnem ohlášení</b>', 'splní-li podmínky, ŽÚ zapíše do ŽR do <b>5 pracovních dnů</b> a vydá <b>výpis</b>, kterým podnikatel prokazuje oprávnění'] },
        { h: 'Koncesovaná (žadatel)', items: ['podá u ŽÚ <b>žádost o koncesi</b>', 'je-li nutné oprávnění, souhlas či vyjádření orgánu státní správy, ŽÚ mu žádost předloží; orgán zaujme stanovisko do <b>30 dnů</b> od doručení (příloha 3 může určit jinak) a ŽÚ je jím <b>vázán</b>', 'splní-li podmínky, ŽÚ vydá <b>rozhodnutí o udělení koncese</b>', 'oprávnění vzniká <b>právní mocí</b> rozhodnutí', 'zápis do ŽR do <b>5 pracovních dnů</b> od právní moci'] }
      ] },
      { t: 'p', x: '<b>Nově zakládaná s.r.o.</b> má zvláštní postavení. Živnost může ohlásit už po podpisu společenské smlouvy, oprávnění jí ale vznikne nejdřív dnem <b>zápisu do obchodního rejstříku</b>, protože dřív společnost neexistuje. Na zápis má 90 dnů od ohlášení nebo žádosti o koncesi, jinak úřad rozhodne, že podmínky nesplnila (§ 10 odst. 4 a 5).' },
      { t: 'ex', x: 'Pekařka chce péct chleba a zároveň prodávat hrnky a dárky. Ohlásí dvě živnosti: řemeslnou <b>pekařství, cukrářství</b> a <b>volnou</b>.', items: ['Podá-li obě ohlášení najednou, zaplatí dohromady <b>1 000 Kč</b>. Každé pozdější ohlášení další živnosti stojí <b>500 Kč</b>.', 'Přes elektronický formulář je to o pětinu méně, tedy 800 a 400 Kč.', 'Když si do volné živnosti později přidá další obor, neplatí nic.'] },
      { t: 'warn', x: 'V. seminář uvádí poplatek 1 000 Kč za každou živnost. Podle zákona o správních poplatcích (položka 24) se při současném ohlášení více živností platí jen jednou.' },
      { t: 'p', x: '<b>Rozsah oprávnění</b> vymezuje u každé živnosti soubor činností, které jsou jí vlastní (např. pekařství, cukrářství); podrobně <b>nařízení vlády o obsahových náplních jednotlivých živností</b>. <b>Překročení rozsahu</b> oprávnění je přestupkem podle ŽZ.' },
      { t: 'versus', title: 'Pozastavení a zrušení × zánik oprávnění', x: 'Živnostenský úřad může do oprávnění zasáhnout: pozastavit provozování živnosti (celé nebo jen v provozovně) nebo oprávnění zrušit, například když podnikatel závažně poruší podmínky koncese. Vedle toho oprávnění zaniká samo z objektivních důvodů – smrtí podnikatele, zánikem právnické osoby nebo uplynutím doby, na kterou bylo omezeno. Když živnostník zemře, oprávnění zanikne bez rozhodnutí, ledaže v živnosti pokračuje rodina: dědicové nebo pozůstalý manžel to mohou úřadu oznámit do 3 měsíců a vést třeba pekárnu dál do konce dědického řízení (§ 13). Když naopak živnostník závažně porušuje své povinnosti, musí úřad vést správní řízení a oprávnění zrušit rozhodnutím.', cols: [
        { h: 'Zásah úřadu', items: ['pozastavení provozování živnosti', 'pozastavení provozování živnosti v provozovně', 'zrušení oprávnění (např. závažné porušení podmínek koncese)'] },
        { h: 'Zánik oprávnění', items: ['smrt podnikatele, nepokračuje-li nikdo podle § 13', 'zánik právnické osoby', 'uplynutí doby, bylo-li oprávnění omezeno na dobu', 'výmaz zahraniční osoby nebo jejího předmětu podnikání z OR', 'stanoví-li to zvláštní předpis', 'rozhodnutí ŽÚ o zrušení (ve správním řízení)'] }
      ] }
    ] },
    { title: 'Kontrola, přestupky, úřady a rejstřík', blocks: [
      { t: 'p', x: 'Povolení podnikat by nemělo smysl, kdyby nikdo nezjišťoval, zda se pravidla dodržují. Živnostenské úřady proto vedou evidenci podnikatelů, přijímají ohlášení, kontrolují provozovny a za porušení ukládají pokuty. Pro běžného zákazníka je nejužitečnější rejstřík: může si v něm ověřit, že ten, komu svěřuje zakázku, má příslušné oprávnění.' },
      { t: 'ul', items: [
        '<b>Živnostenská kontrola</b>: provádějí ji živnostenské úřady podle zákona č. 255/2012 Sb., o kontrole; fakticky zpravidla obecní ŽÚ, jejichž zaměstnanci se musí prokázat pověřením nebo průkazem.',
        'ŽÚ kontrolují plnění povinností podle <b>ŽZ i jiných předpisů</b> vztahujících se k živnostenskému podnikání; kontrolují podnikatele i osoby, které podnikají <b>bez oprávnění</b>.',
        'Na kontrolu navazuje oprávnění ŽÚ uložit podnikateli rozhodnutím <b>povinnost odstranit nedostatky</b>.',
        '<b>Správní trestání</b>: povinnostem ze ŽZ odpovídají skutkové podstaty přestupků FO, podnikajících FO a PO – např. provozování živnosti <b>bez oprávnění</b>. Sankcí může být i <b>pozastavení</b> práva provozovat živnost nebo <b>zrušení</b> oprávnění.'
      ] },
      { t: 'svg', title: 'Živnostenské úřady', x: ZPN.zivnostUrady(), cap: 'Tři úrovně státní správy na úseku živností, zdola nahoru: obecní ŽÚ, krajský ŽÚ a ministerstvo. Šipka „odvolání“ ukazuje, kdo rozhoduje o odvolání proti rozhodnutí nižšího úřadu. Vpravo hlavní úkoly každé úrovně.' },
      { t: 'ul', items: [
        '<b>Obecní a krajské ŽÚ</b> vykonávají státní správu v <b>přenesené působnosti</b>. <b>Živnostenský úřad ČR</b> dosud nebyl zřízen – jeho působnost vykonává Odbor živností <b>Ministerstva průmyslu a obchodu</b>.',
        '<b>Obecní ŽÚ</b> jako <b>centrální registrační místo</b> přijímá přihlášky k registraci a oznámení pro správce daně, oznámení pro sociální zabezpečení a zdravotní pojišťovny a oznámení o volných pracovních místech.',
        '<b>Krajský ŽÚ</b>: řídící, koordinační, kontrolní a metodická činnost vůči obecním ŽÚ; může nařídit kontrolu; rozhoduje o odvoláních proti obecním ŽÚ; spolupracuje s úřady, komorami a svazy; provozuje rejstřík.',
        '<b>MPO</b>: koncepce živnostenského podnikání; řízení a kontrola krajských ŽÚ; odvolání proti krajským ŽÚ; v zákonem stanovených případech rozhoduje v 1. stupni; <b>správce</b> živnostenského rejstříku.'
      ] },
      { t: 'def', term: 'Živnostenský rejstřík', x: 'Informační systém veřejné správy (zákon č. 365/2000 Sb.).', items: ['správce: Živnostenský úřad ČR – jeho působnost vykonává MPO; provozovatelé: obecní a krajské ŽÚ', 'vede se elektronicky; z velké většiny je <b>veřejným seznamem</b> – dálkový přístup na www.rzp.cz', '<b>neveřejné</b> jsou údaje o bydlišti a pobytu, rodná čísla, pokuty a jiné sankce a adresy pro doručování; sídlo podnikatele veřejné je, i když je stejné jako bydliště', 'čtyři roky po zániku posledního oprávnění se do neveřejné části přesunou i ostatní údaje'] }
    ] },
    { title: 'Podnikání mimo živnostenský zákon', blocks: [
      { t: 'p', x: 'Živnostenský zákon neupravuje všechno podnikání. Lékaři, advokáti nebo architekti mají vlastní zákony, protože se od nich vyžaduje vysoká odbornost a dohled profesní komory, a vlastní režim má i zemědělství. Neznamená to volnější podmínky, často je tomu naopak. Znaky podnikání zůstávají stejné, liší se jen předpis, podle kterého oprávnění vzniká, a úřad nebo komora, které na ně dohlížejí.' },
      { t: 'def', term: 'Svobodná povolání', x: 'Podnikání fyzické osoby na základě <b>jiného než živnostenského zákona</b>.', items: [
        'nejčastěji příjmy podle autorského zákona nebo zvláštních předpisů',
        'vykonávají je jen <b>fyzické osoby, přímo</b>; formou PO jen za stanovených podmínek, kdy rozhoduje výkon FO (např. advokacie formou obchodní společnosti)',
        'zákony o těchto povoláních jsou <b>lex specialis</b> vůči ŽZ a mají přednost',
        'pro většinu svobodných povolání jsou na základě čl. 26 odst. 2 LZPS zřízeny <b>komory</b> – veřejnoprávní korporace (podobně jako obce)'
      ] },
      { t: 'def', term: 'Zemědělské podnikání', x: 'Evidence zemědělských podnikatelů podle § 2e až 2ha zákona č. 252/1997 Sb., o zemědělství.', items: [
        'kdo hodlá provozovat zemědělskou výrobu soustavně, samostatně, vlastním jménem, na vlastní odpovědnost a za účelem zisku, musí se <b>zaevidovat jako zemědělský podnikatel</b>',
        'na <b>jakémkoli obecním úřadu obce s rozšířenou působností</b> (ORP); ORP jsou provozovateli, správcem systému je <b>Ministerstvo zemědělství</b>',
        '<b>nemusí</b> se evidovat člověk, který jen drobně pěstuje či chová nebo prodává nezpracované výrobky, například přebytky ze zahrady (§ 2e odst. 2)',
        'evidence je veřejná v části se jménem / firmou, bydlištěm či sídlem, IČO a datem zápisu'
      ] }
    ] },
    { title: 'Podnikání × zaměstnání (domácí úloha k IV. semináři)', blocks: [
      { t: 'p', x: 'K semináři se připravuje písemné srovnání (asi 1 strana A4) samostatného podnikání (zejména OSVČ) a zaměstnání v pracovním poměru a vlastní argumentované stanovisko. Hodnotí se kvalita argumentace, kritické uvažování a odůvodnění – ne to, co si vyberete. U každé výhody a nevýhody je třeba vysvětlit, <b>proč</b> to výhoda či nevýhoda je.' },
      { t: 'table', head: ['Hledisko', 'Podnikání (OSVČ)', 'Zaměstnání'], rows: [
        ['Příjmy a jejich stabilita', 'neomezený, ale kolísavý zisk; riziko ztráty', 'sjednaná mzda, pravidelná výplata'],
        ['Pracovní doba, samostatnost', 'sám si určuje čas i postup; pracuje <b>samostatně, vlastním jménem</b>', 'práce <b>podle pokynů</b>, v pracovní době, ve vztahu podřízenosti'],
        ['Odpovědnost a riziko', 'na <b>vlastní účet a odpovědnost</b>; OSVČ odpovídá za dluhy <b>celým svým majetkem</b>', 'práce <b>na náklady a odpovědnost zaměstnavatele</b>'],
        ['Úprava vztahu', 'živnostenský zákon, OZ; vztahy s odběrateli smlouvami mezi podnikateli', 'zákoník práce – ochranná funkce pracovního práva'],
        ['Administrativa', 'ohlášení živnosti, registrace přes centrální registrační místo (daně, sociální a zdravotní pojištění)', 'odvody a daň zajišťuje zaměstnavatel']
      ] },
      { t: 'tip', x: 'Tabulka shrnuje rozdíly, které plynou z podkladů (znaky podnikání a závislé práce, odpovědnost OSVČ za dluhy, centrální registrační místo). Další hlediska ze zadání – nemocenské, dovolená, výše odvodů – si doplň sám z aktuálních předpisů; to je součást úlohy.' }
    ] }
  ],
  mistakes: [
    'Všeobecné podmínky jsou jen <b>plná svéprávnost a bezúhonnost</b>; odborná způsobilost je podmínka <b>zvláštní</b>.',
    'Bezúhonnost neztrácí každý odsouzený – jen za <b>úmyslný</b> TČ spáchaný v souvislosti s podnikáním nebo s ohlašovaným předmětem podnikání.',
    'Oprávnění k ohlašovací živnosti vzniká <b>dnem ohlášení</b>, ne zápisem do živnostenského rejstříku; ke koncesované <b>právní mocí</b> rozhodnutí o koncesi. Zakládaná s.r.o. navíc čeká na zápis do obchodního rejstříku.',
    'Volná živnost = <b>příloha 4</b>, bez odborné způsobilosti; řemeslná (př. 1) a vázaná (př. 2) s odbornou způsobilostí; koncesovaná = <b>příloha 3</b>.',
    'Prohlášení <b>konkursu</b> samo podnikání nezakazuje; překážkou je až prodej závodu nebo soudem nařízený konec provozu.',
    'Lékař, advokát nebo soudní exekutor <b>nepodniká na živnost</b> – jde o svobodná povolání podle zvláštních zákonů. OSVČ proto není totéž co živnostník.',
    'Zemědělský podnikatel se neohlašuje na ŽÚ, ale <b>eviduje na obecním úřadu obce s rozšířenou působností</b>.',
    'Živnostenský úřad ČR neexistuje – jeho působnost vykonává <b>MPO</b>, které je správcem živnostenského rejstříku.'
  ],
  qa: [
    { q: 'Jak OZ definuje podnikání a kdo je podnikatel?', a: 'Podnikání je činnost vykonávaná samostatně, na vlastní účet a odpovědnost, soustavně, za účelem dosažení zisku (§ 420 odst. 1 OZ). Podnikatel je osoba, která ji vykonává – FO (např. živnostník) nebo PO (s.r.o., a.s.).' },
    { q: 'Co je obchodní závod, obchodní firma a provozovna?', a: 'Závod (dříve podnik) je organizovaný soubor jmění, který podnikatel vytvořil k provozování činnosti (§ 502 OZ). Obchodní firma je jméno, pod kterým je podnikatel zapsán v obchodním rejstříku; kdo zapsaný není, jedná pod vlastním jménem. Provozovna je prostor, kde se činnost vykonává.' },
    { q: 'Co je živnost a co živností není?', a: 'Soustavná činnost provozovaná samostatně, vlastním jménem, na vlastní odpovědnost, za účelem zisku a za podmínek ŽZ; jen na základě živnostenského oprávnění. Živností není např. činnost lékařů, advokátů a soudních exekutorů.' },
    { q: 'Jaké jsou všeobecné a zvláštní podmínky provozování živnosti?', a: 'Všeobecné: plná svéprávnost (lze nahradit přivolením soudu k souhlasu zákonného zástupce nezletilého) a bezúhonnost. Zvláštní: odborná nebo jiná způsobilost, vyžaduje-li ji ŽZ nebo zvláštní předpis.' },
    { q: 'Kdo není bezúhonný podle ŽZ?', a: 'Osoba pravomocně odsouzená pro úmyslný trestný čin spáchaný v souvislosti s podnikáním nebo s předmětem podnikání, o který žádá či který ohlašuje – pokud se na ni nehledí, jako by nebyla odsouzena.' },
    { q: 'Které překážky brání provozování živnosti?', a: 'Konkurs, ale až od prodeje závodu jedinou smlouvou nebo od pravomocného ukončení jeho provozu soudem. Dále 3 roky po zamítnutí insolvenčního návrhu, zastavení řízení nebo zrušení konkursu pro nedostatek majetku (ŽÚ může prominout), uložený zákaz činnosti, 3 roky po zrušení oprávnění za závažné porušení povinností a u živností s dětmi záznam v příslušné evidenci.' },
    { q: 'Jaký je rozdíl mezi úpadkem a konkursem?', a: 'Úpadek je stav: platební neschopnost (více věřitelů, dluhy déle než 30 dnů po splatnosti, dlužník je neumí platit), u podnikatelů a právnických osob i předlužení. Konkurs je jeden ze způsobů jeho řešení – majetek se prodá a výnos se rozdělí věřitelům. Dalšími způsoby jsou reorganizace a oddlužení.' },
    { q: 'Jak se dělí živnosti?', a: 'Na ohlašovací – řemeslné (příloha 1, odborná způsobilost, např. pekařství), vázané (příloha 2, odborná způsobilost, např. provádění staveb) a volné (příloha 4, bez odborné způsobilosti, např. maloobchod) – a koncesované (příloha 3, koncese, např. ostraha majetku a osob, taxislužba).' },
    { q: 'Kdy vzniká živnostenské oprávnění?', a: 'U ohlašovacích živností dnem ohlášení, u koncesovaných dnem nabytí právní moci rozhodnutí o koncesi. Založené, ale nezapsané s.r.o. nejdřív dnem zápisu do obchodního rejstříku, na který má 90 dnů. ŽÚ zapíše podnikatele do ŽR do 5 pracovních dnů a vydá výpis.' },
    { q: 'Jak probíhá řízení o koncesi?', a: 'Žadatel podá žádost u ŽÚ. Je-li třeba oprávnění, souhlas nebo vyjádření jiného orgánu státní správy, ŽÚ mu žádost předloží; orgán zaujme stanovisko zpravidla do 30 dnů od doručení a ŽÚ je jím vázán. Splní-li žadatel podmínky, ŽÚ vydá rozhodnutí o udělení koncese.' },
    { q: 'Čím je vymezen rozsah živnostenského oprávnění?', a: 'Souborem činností vlastních dané živnosti, podrobně nařízením vlády o obsahových náplních jednotlivých živností (č. 278/2008 Sb.). Překročení rozsahu je přestupek podle ŽZ.' },
    { q: 'Kdy živnostenské oprávnění zaniká?', a: 'Smrtí podnikatele (pokud v živnosti nepokračují např. dědicové podle § 13), zánikem PO, uplynutím doby (bylo-li omezeno na dobu), výmazem zahraniční osoby či jejího předmětu podnikání z OR, stanoví-li to zvláštní předpis, a rozhodnutím ŽÚ o zrušení ve správním řízení.' },
    { q: 'Kdo provádí živnostenskou kontrolu a co může uložit?', a: 'Živnostenské úřady (prakticky obecní ŽÚ) podle zákona o kontrole č. 255/2012 Sb.; kontrolují podnikatele i osoby podnikající bez oprávnění. Mohou rozhodnutím uložit odstranění nedostatků; za přestupky i pozastavení nebo zrušení oprávnění.' },
    { q: 'Jaká je soustava živnostenských úřadů?', a: 'Obecní ŽÚ (přenesená působnost; centrální registrační místo, rejstřík, kontroly), krajský ŽÚ (řízení a kontrola obecních, odvolání proti nim) a MPO, které vykonává působnost nezřízeného Živnostenského úřadu ČR (koncepce, odvolání proti krajským ŽÚ, správce ŽR).' },
    { q: 'Co je živnostenský rejstřík a co v něm není veřejné?', a: 'Elektronický informační systém veřejné správy (zákon č. 365/2000 Sb.), převážně veřejný (www.rzp.cz). Neveřejné jsou údaje o bydlišti a pobytu, rodná čísla, sankce a adresy pro doručování; čtyři roky po zániku posledního oprávnění i ostatní údaje.' },
    { q: 'Co jsou svobodná povolání?', a: 'Podnikání FO podle jiného než živnostenského zákona (např. podle autorského zákona nebo zvláštních předpisů). Vykonávají je FO přímo, formou PO jen za zákonných podmínek; tyto zákony jsou lex specialis k ŽZ a pro většinu povolání existují profesní komory (čl. 26 odst. 2 LZPS).' },
    { q: 'Jak se stane člověk zemědělským podnikatelem?', a: 'Zaeviduje se jako zemědělský podnikatel podle § 2e až 2ha zákona č. 252/1997 Sb. o zemědělství na kterémkoli obecním úřadu obce s rozšířenou působností; správcem evidence je Ministerstvo zemědělství. Nemusí to udělat ten, kdo jen drobně pěstuje či chová nebo prodává nezpracované výrobky.' }
  ]
});
