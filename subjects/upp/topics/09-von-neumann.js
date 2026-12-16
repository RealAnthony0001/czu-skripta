registerTopic({
  id: 'von-neumann', order: 9, icon: '🏗️', title: 'Architektura počítače von Neumannova typu', src: 'podklady', lec: [3],
  summary: 'Von Neumannovo a harvardské schéma, činnost počítače, procesor a jeho registry, členění programového vybavení (systémový SW, aplikační SW, firmware).',
  vocab: [
    { w: 'ALU', x: 'Aritmeticko-logická jednotka – provádí jednotlivé kroky výpočtu.' },
    { w: 'Řadič', x: 'Řídí ALU a ostatní moduly počítače, dekóduje instrukce.' },
    { w: 'Operační paměť (HP)', x: 'Hlavní paměť; uchovává program i data.' },
    { w: 'Registr', x: 'Rychlé paměťové místo uvnitř procesoru.' },
    { w: 'Firmware', x: 'Programové vybavení, které je součástí hardwaru; uživatel ho (až na výjimky) nemění.' }
  ],
  key: [
    '<b>Von Neumann:</b> jedna paměť pro program <b>i</b> data. <b>Harvard:</b> oddělená paměť pro program a pro data.',
    'Schéma: <b>vstupní zařízení → procesor (řadič + ALU + registry) ↔ operační paměť → výstupní zařízení</b>.',
    'Řadič řídí ALU; mezivýsledky jdou do <b>registrů</b> nebo do operační paměti.',
    'Registry: <b>IP</b> (čítač instrukcí), <b>RI</b> (registr instrukcí), <b>Flag</b> (příznaky), <b>S</b> (střadač), <b>IND</b> (indexregistr).',
    'Koncepce byla publikována roku <b>1945</b> v „First Draft of a Report on the EDVAC“ (John von Neumann, 1903–1957).'
  ],
  sections: [
    { title: 'Koncepce konstrukce počítače', blocks: [
      { t: 'p', x: 'Procesor potřebuje při výpočtu získat instrukci i údaje, se kterými bude pracovat. Obě schémata se liší v tom, kde je hledá. U von Neumannovy koncepce sdílejí program a data jednu paměť, u harvardské má každý z nich paměť vlastní.' },
      { t: 'versus', cols: [
        { h: 'Von Neumannovo schéma', items: ['jedna elektronická paměť pro <b>program i data</b>', 'publikováno 1945 (EDVAC)'] },
        { h: 'Harvardské schéma', items: ['<b>oddělená paměť</b> pro data a pro program'] }
      ] },
      { t: 'svg', title: 'Von Neumannovo schéma', x: UPP.vnDiagram(), cap: 'Procesor (řadič a ALU s registry) je spojen s operační pamětí, kde je program i data, a se vstupními a výstupními zařízeními. Šipky rozlišují datový tok a řídicí signály; řadič dekóduje instrukce a řídí, ALU s registry počítá.' },
      { t: 'p', x: 'Mezi komponenty proudí <b>datový tok</b>, <b>řídicí signály</b> (z řadiče) a <b>stavová hlášení</b> (zpět do řadiče).' }
    ] },
    { title: 'Princip činnosti', blocks: [
      { t: 'p', x: 'Klíčová myšlenka von Neumannova počítače je, že program leží ve stejné paměti jako data. Aby stroj dělal něco jiného, nemusí se přestavovat, stačí do paměti nahrát jiný program. Řadič pak čte instrukce jednu po druhé a říká ostatním částem, co mají udělat. Z toho plyne i slabina tohoto uspořádání: instrukce i data putují po stejné cestě, a ta proto omezuje rychlost celého počítače.' },
      { t: 'ol', items: [
        'Do operační paměti se pomocí vstupních zařízení umístí <b>program</b>.',
        'Stejným způsobem se do paměti umístí <b>data</b>, která program zpracovává.',
        'Proběhne <b>výpočet</b>: jednotlivé kroky provádí <b>ALU</b>, řízená společně s ostatními moduly <b>řadičem</b>. Mezivýsledky se ukládají do registrů nebo operační paměti.',
        'Po skončení se výsledky pošlou na <b>výstupní zařízení</b>.'
      ] }
    ] },
    { title: 'Procesor a jeho registry', blocks: [
      { t: 'p', x: '<b>Procesor (CPU)</b> je řídicí a výpočetní jádro počítače. V architektuře von Neumannova typu se skládá ze tří hlavních částí, které neustále spolupracují: <b>řadiče</b>, <b>aritmeticko-logické jednotky (ALU)</b> a <b>registrů</b>. Protože je operační paměť oproti procesoru pomalá, drží procesor právě zpracovávanou instrukci, adresy i mezivýsledky přímo ve svých interních registrech.' },
      { t: 'versus', title: 'Tři části procesoru', cols: [
        { h: 'Řadič (Control Unit)', items: ['řídí celý procesor i ostatní moduly počítače', 'čte instrukce z paměti a <b>dekóduje</b> je', 'vysílá <b>řídicí signály</b>, přijímá <b>stavová hlášení</b>', 'sám nepočítá – jen organizuje, co se kdy provede'] },
        { h: 'ALU (aritmeticko-logická jednotka)', items: ['provádí vlastní <b>aritmetické operace</b> (+, −, posuvy …)', 'provádí <b>logické operace</b> (AND, OR, XOR, NOT, porovnání)', 'výsledek ukládá do <b>střadače (S)</b>', 'nastavuje příznaky ve <b>stavovém slově (Flag)</b>'] },
        { h: 'Registry', items: ['velmi rychlá paměťová místa přímo uvnitř procesoru', 'uchovávají aktuální instrukci, adresy a mezivýsledky', 'některé jsou obecné, jiné mají pevně danou funkci', 'přístup k nim je řádově rychlejší než do operační paměti'] }
      ] },
      { t: 'svg', title: 'Registry procesoru', x: UPP.cpuRegisters(), cap: 'Šipky ukazují hlavní vazby uvnitř procesoru: čítač instrukcí (IP) určuje adresu v paměti, načtená instrukce jde do registru instrukcí (RI), ALU ukládá výsledek do střadače (S) a vlastnosti výsledku do stavového slova (Flag Register).' },
      { t: 'p', x: 'Každý z pěti základních registrů má při zpracování instrukce přesně vymezenou úlohu – bez některých by procesor nevěděl, kde v programu je, bez jiných by neuměl vyhodnotit podmínku nebo projít pole dat:' },
      { t: 'table', head: ['Registr', 'Zkratka', 'Co uchovává a k čemu slouží'], rows: [
        ['<b>Čítač instrukcí</b>', '<code>IP</code> (Instruction Pointer)', 'Drží <b>adresu</b> prováděné instrukce v operační paměti. Po načtení instrukce se automaticky zvýší o 1; <b>skok</b> v programu znamená zapsat do IP novou adresu.'],
        ['<b>Registr instrukcí</b>', '<code>RI</code>', 'Drží samotnou <b>instrukci</b> načtenou z paměti po dobu, kdy ji řadič dekóduje a řídí její provedení (IP = <i>kde</i> instrukce je, RI = <i>co</i> je to za instrukci).'],
        ['<b>Střadač</b>', '<code>S</code>', 'Pracovní registr, do kterého ALU ukládá <b>výsledek</b> provedené operace (často slouží i jako jeden ze vstupních operandů).'],
        ['<b>Stavové slovo procesoru</b>', '<code>Flag Register</code>', 'Registr <b>příznaků</b> – jednotlivé bity se nastavují podle výsledku poslední operace (např. nulový výsledek, záporné znaménko, přenos, přetečení). Podle nich se rozhodují <b>podmíněné skoky</b> (větvení, cykly).'],
        ['<b>Indexregistr</b>', '<code>IND</code>', 'Slouží k <b>modifikaci adresy</b> – jeho hodnota se přičítá k adrese v instrukci. Umožňuje například projít prvky pole v paměti stejnou instrukcí jen změnou hodnoty IND.']
      ] },
      { t: 'ex', x: '<b>Spolupráce procesoru na jedné instrukci:</b> řadič pošle adresu z <b>IP</b> do paměti, načte instrukci do <b>RI</b> a zvýší <b>IP</b> na další řádek programu. Instrukci v <b>RI</b> dekóduje (při modifikaci adresy přičte <b>IND</b>), načte data a spustí <b>ALU</b>. Ta spočítá výsledek do střadače <b>S</b> a podle výsledku nastaví bity ve <b>Flag Register</b> (např. že výsledek je 0). Následující podmíněný skok se podívá do <b>Flag</b> – a buď nechá <b>IP</b> pokračovat dál, nebo do něj zapíše adresu cíle skoku. Podrobný dvoufázový cyklus instrukce je v následující kapitole.' },
      { t: 'tip', x: 'Zapamatuj si: <b>IP ukazuje kam, RI drží co, S drží výsledek, Flag říká jak dopadl, IND posouvá adresu</b>.' }
    ] },
    { title: 'Programové vybavení počítače', blocks: [
      { t: 'p', x: 'Programové vybavení se skládá z programů; program je posloupnost instrukcí vyššího či nižšího programovacího jazyka, nebo instrukcí procesoru (strojového kódu). Instrukce určuje, co se má se zpracovávanými informacemi udělat.' },
      { t: 'tree', title: 'Členění programového vybavení', root: { h: 'Programové vybavení', kids: [
        { h: 'Systémový software', x: 'úroveň operačního systému a programovacích jazyků' },
        { h: 'Aplikační software', x: 'obecné funkční a aplikační programy' },
        { h: 'Firmware', x: 'součást hardwaru; až na výjimky nemodifikovatelný uživatelem' }
      ] } }
    ] }
  ],
  mistakes: [
    'Plést von Neumannovu (jedna paměť) a harvardskou (dvě paměti) architekturu.',
    'Tvrdit, že řadič provádí výpočty – ty dělá ALU, řadič je pouze řídí.',
    'Zaměnit registr instrukcí (RI = <i>instrukce</i>) a čítač instrukcí (IP = <i>adresa</i> instrukce).'
  ],
  qa: [
    { q: 'Charakterizujte von Neumannovo schéma počítače.', a: 'Používá jednu elektronickou paměť pro program i data; součástmi jsou procesor (řadič, ALU, registry), operační paměť, vstupní a výstupní zařízení. Koncepce publikována 1945 (First Draft of a Report on the EDVAC).' },
    { q: 'V čem se liší von Neumannova a harvardská architektura?', a: 'Von Neumann: společná paměť pro program i data. Harvard: oddělená paměť pro data a pro program.' },
    { q: 'Popište princip činnosti počítače von Neumannova typu.', a: 'Vstupními zařízeními se do operační paměti uloží program a data; ALU řízená řadičem provádí kroky výpočtu, mezivýsledky se ukládají do registrů nebo paměti; výsledky se pošlou na výstupní zařízení.' },
    { q: 'Jaké jsou registry procesoru a k čemu slouží?', a: 'IP – adresa prováděné instrukce; RI – načtená instrukce; Flag – příznaky podle výsledku; S (střadač) – výsledek instrukce; IND – modifikace adresy.' },
    { q: 'Jak se dělí programové vybavení?', a: 'Systémový SW (OS, programovací jazyky), aplikační SW (obecné a aplikační programy) a firmware (součást hardwaru, uživatelem nemodifikovatelný).' },
    { q: 'Co je firmware?', a: 'Programové vybavení, které je součástí technického vybavení a až na naprosté výjimky ho uživatel nemůže měnit.' }
  ]
});
