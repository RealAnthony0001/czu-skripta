registerTopic({
  id: 'funkce', order: 7, icon: '🧩', title: 'Funkce a volání funkcí', src: 'podklady', lec: [5], where: 'Přednáška 5 – Funkce (poznámky z tabule)',
  summary: 'Rozklad úlohy na podprogramy (příklad Dovolená), pořadí volání a zásobník návratových adres a trasování programu s funkcemi FA a FB včetně vnořeného volání FA(FB(3)).',
  vocab: [
    { w: 'funkce (podprogram)', x: 'pojmenovaná část algoritmu, kterou lze zavolat; může dostat parametr a vrátit hodnotu' },
    { w: 'parametr', x: 'vstupní hodnota funkce (x ve $\\mathrm{FA}(x)$)' },
    { w: 'vrať', x: 'ukončí funkci a předá výsledek tam, odkud byla zavolána' },
    { w: 'zásobník volání', x: 'seznam rozběhnutých funkcí; nahoře je ta, která právě běží; po návratu se odebere' },
    { w: 'návratová adresa', x: 'místo, kde se po skončení funkce pokračuje' },
    { w: 'dekompozice', x: 'rozdělení úlohy na menší podúlohy (podprogramy)' }
  ],
  key: [
    'Hlavní program volá funkce, funkce mohou volat další funkce – vzniká <b>strom volání</b>.',
    'Při volání se na zásobník uloží <b>návratová adresa</b> a parametr; po „vrať“ se odebere a pokračuje se tam, odkud se volalo.',
    'Vnořené volání <span class="mo">FA(FB(3))</span> se vyhodnocuje <b>zevnitř</b>: nejdřív $\\mathrm{FB}(3)$, pak FA s jeho výsledkem.',
    'Výstup příkladu z přednášky: <b>6, 1</b>.'
  ],
  sections: [
    { title: 'Dekompozice: plánování dovolené', blocks: [
      { t: 'p', x: 'Složitý úkol se jen těžko řeší najednou – proto ho rozdělíme na menší samostatné části (<b>podprogramy / funkce</b>), z nichž každá vyřeší jeden dílčí problém. Následující strom volání ukazuje takové rozložení na příkladu plánování dovolené z přednášky.' },
      { t: 'svg', title: 'Strom volání podprogramů', x: ALG.dovolena(), cap: 'Hlavní program volá Dovolenou, ta postupně Kam, Jak a Odjezd; Kam volá Termín, Destinaci a Platbu. Červená čísla jsou pořadí, v jakém se podprogramy na tabuli volaly. Každý obdélník je samostatný podprogram, který se dá navrhnout zvlášť.' },
      { t: 'p', x: 'Na tabuli se vedle stromu zapisoval <b>zásobník</b>: při každém zavolání se připsalo číslo místa, kam se vrátit, a po dokončení podprogramu se přeškrtlo (s mezivýsledky jako termín 1. 11.–3. 11., destinace Island, platba 492 EUR).' },
      { t: 'tip', x: 'Proč funkce (doplněno): stejný podprogram (Platba) lze volat z více míst, každou část lze navrhnout a otestovat zvlášť a hlavní program zůstane krátký a čitelný.' }
    ] },
    { title: 'Funkce FA a FB – trasování', blocks: [
      { t: 'p', x: 'Když jedna funkce volá druhou, volající se zastaví a čeká na výsledek. Počítač si musí pamatovat, kde přesně volající funkce přestala a jaké měly její proměnné hodnoty, a k tomu používá zásobník: každé volání přidá nahoru nový rámec a každé „vrať“ ho zase odebere. Proměnná $x$ ve funkci FA je proto jiná než $x$ ve funkci FB, i když se jmenují stejně. Při trasování začínej vždy nejvnitřnějším voláním – dokud neznáš jeho výsledek, nejde dopočítat to vnější.' },
      { t: 'widget', name: 'strukt', title: 'Program s funkcemi', p: 'p5', list: ['p5', 'r5'],
        fig: ALG.prog('p5'), figcap: 'Hlavní program dvakrát něco vypíše. $\\mathrm{FA}(x)$ sečte $x + (x - 1) + \\dots + 1$ (cyklus, dokud $x \\gt 0$). $\\mathrm{FB}(x)$ pro $x \\lt 4$ vrátí $\\mathrm{FA}(x - 2)$, jinak 5 – zde je „+“ vlevo jako na tabuli.',
        how: ['Program „P5“ je příklad z přednášky, „Ř5“ úloha ze cvičení s funkcí F.', 'Krok = jeden blok hlavního programu; co se při něm spočítalo uvnitř funkcí, ukazuje modrý rámeček vpravo (např. $\\mathrm{FA}(3) = 6$).', 'Pořadí v rámečku odpovídá pořadí volání – u $\\mathrm{FA}(\\mathrm{FB}(3))$ je nejdřív vidět $\\mathrm{FA}(1)$ a $\\mathrm{FB}(3)$, teprve pak vnější $\\mathrm{FA}(1)$.'],
        sol: 'piš $\\mathrm{FA}(3)$: $3 + 2 + 1 = \\boldsymbol{6}$. piš $\\mathrm{FA}(\\mathrm{FB}(3))$: $\\mathrm{FB}(3) \\to 3 \\lt 4 \\to \\mathrm{FA}(1) = 1$, takže $\\mathrm{FB}(3) = 1$ a vnější $\\mathrm{FA}(1) = \\boldsymbol{1}$. Výstup <b>6, 1</b>.' },
      { t: 'grid', head: ['krok $\\mathrm{FA}(3)$', 'x', 'vysledek'], rows: [['start', '3', '0'], ['1. průchod', '2', '3'], ['2. průchod', '1', '5'], ['3. průchod', '0', '6'], ['$x \\gt 0$ neplatí', '0', '6 → vrať 6']] },
      { t: 'svg', title: 'Zásobník volání', x: ALG.zasobnik(), cap: 'Každý sloupec je stav zásobníku v jednom okamžiku; žlutý rámec nahoře právě běží. Při vnořeném volání leží $\\mathrm{FB}(3)$ na hlavním programu a $\\mathrm{FA}(1)$ na $\\mathrm{FB}(3)$. Po každém „vrať“ se horní rámec odebere a výsledek se předá rámci pod ním.' }
    ] }
  ],
  mistakes: [
    'Vyhodnotit $\\mathrm{FA}(\\mathrm{FB}(3))$ jako $\\mathrm{FA}(3)$ – nejdřív se musí spočítat vnitřní $\\mathrm{FB}(3)$.',
    'Zapomenout, že po „vrať“ funkce končí – další příkazy funkce se už neprovedou.',
    'Zaměnit parametr a návratovou hodnotu (FB dostane 3, ale vrací 1).',
    'Myslet si, že proměnná x uvnitř FA mění x hlavního programu – parametr je kopie hodnoty ($\\mathrm{FA}(3)$ nezmění trojku v hlavním programu).'
  ],
  qa: [
    { q: 'Co vrátí $\\mathrm{FA}(3)$, když FA sečte $x + (x - 1) + \\dots + 1$?', a: '6.' },
    { q: 'Co vrátí $\\mathrm{FB}(3)$ ($x \\lt 4 \\to \\mathrm{FA}(x - 2)$, jinak 5)?', a: '$\\mathrm{FA}(1) = 1$.' },
    { q: 'Co vypíše piš $\\mathrm{FA}(\\mathrm{FB}(3))$?', a: '1 – $\\mathrm{FB}(3) = 1$, $\\mathrm{FA}(1) = 1$.' },
    { q: 'Co vrátí $\\mathrm{FB}(7)$?', a: '5 (podmínka $7 \\lt 4$ neplatí).' },
    { q: 'V jakém pořadí se vyhodnocuje vnořené volání?', a: 'Zevnitř ven – nejdřív vnitřní funkce, její výsledek je parametrem vnější.' },
    { q: 'K čemu slouží zásobník volání?', a: 'Pamatuje si rozběhnuté funkce a návratové adresy; po skončení funkce se odebere horní záznam a pokračuje se v místě volání.' },
    { q: 'Co je dekompozice?', a: 'Rozdělení úlohy na podúlohy (podprogramy), např. Dovolená → Kam, Jak, Odjezd.' }
  ]
});
