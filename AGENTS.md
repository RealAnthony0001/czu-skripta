# ČZU Skripta – jak přidávat předměty, témata a diagramy

Statický web bez build kroku a bez závislostí: HTML + JS soubory, otevře se přímo v prohlížeči
(nebo `python3 -m http.server` v kořeni). Obsah je česky.

```
index.html              rozcestník předmětů (karty)
TODO.md                 rozpracované a plánované úkoly (plán překreslení diagramů)
DESIGN.md               design systém (tokeny, typografie, rozvržení, komponenty) – zdroj pravdy pro vzhled
assets/search.js        společné hledání na rozcestníku a v předmětech, načíst před app.js
assets/app.js           společný engine (vykreslení témat, hledání, kartičky)
assets/style.css        styly (tmavý/světlý motiv přes CSS proměnné); vzhled řídí DESIGN.md
assets/fonts/           self-hostované Noto Sans + Noto Sans Math / Literata / JetBrains Mono (OFL) / Latin Modern Roman + Math (GUST), woff2 + fonts.css
assets/dg.js            SVG helpery pro diagramy (DG)
assets/dg-net.js        realistické ilustrace (NET, z cvut-skripta): počítače, deska, čipy, RAM, disk, AP, okna, soubory, osoby, telefon …; styly .nv-* v style.css
subjects/<předmět>/index.html    stránka předmětu: window.SUBJECT + seznam <script> s tématy
subjects/<předmět>/topics/NN-*.js   jedno téma = jeden soubor, volá registerTopic({...})
subjects/<předmět>/diagrams.js   SVG diagramy předmětu (const UPP / ZPN …)
assets/wg.js            kostra interaktivních widgetů: WG.app (krokování, ovládací prvky, události) a drobné pomocníky
assets/tt-widget.js     widget 'tt' (pravdivostní tabulka, ekvivalence, důsledek, ÚDNT/ÚKNT) sdílený UPP a MLG
assets/repo.js          tlačítko v horní liště s odkazem na GitHub repozitář
assets/math.js          matematická sazba bez závislostí (podmnožina TeXu → HTML, převzato z cvut-skripta), zapíná SUBJECT.math (MLG, UPP, ALG, TROS)
subjects/<předmět>/wg*.js         widgety předmětu (window.WIDGETS[name]), načtené před topics/*.js
docs/README.cs.md       česká verze README.md – při změně upravuj obě zároveň
docs/screenshots/       snímky stránek pro README.md (webp, šířka 1800 px)
tools/dgshot.sh         vyrenderuje vybrané diagramy předmětu v obou motivech (`tools/dgshot.sh upp UPP /tmp/out hddDiagram …`, SHOT = cesta ke zkompilovanému shot.swift)
tools/shot.swift        render HTML → PNG (WebKit) pro kontrolu diagramů a stránek (`SHOT_W`/`SHOT_H` = okno, `SHOT_DELAY` v s, `stránka.html#/id` = téma)
subjects/<předmět>/okruhy.js     okruhy ke zkoušce (volitelné, má ZPN): window.OKRUHY jen odkazuje na sekce a otázky témat
tools/okruhy.js         kontrola odkazů v okruhy.js (`node tools/okruhy.js zpn`)
tools/vyklad.js         audit výkladu: próza, definice, obrázky a příklady na téma (`node tools/vyklad.js`; s id předmětu vypíše i výukové sekce s méně než 100 znaky v odstavcích p, bez započítání délky vzorců)
tools/ppt2txt.py        textová extrakce starých .ppt (bez závislostí)
```

Předměty (složky v `subjects/`): `upp` (B-UPP, Úvod do principu počítačů), `zpn` (Základy právních nauk), `tros` (Teorie řízení organizačních systémů / Základy řízení), `mlg` (Matematická logika a grafy – logika, množiny a relace, grafy, konečné automaty; přednášky P1–P12; číslování je správně, neoznačovat ho jako nejisté), `ang` (Angličtina podle učebnice Lifestyle Intermediate: gramatika z lekcí 1–12 a Grammar reference (témata 1–25), ke každé lekci téma s Word Focus, Communication strategies a Interaction (26–37) a Review 1–3, 4–6, 7–9, 10–12 (38–41); učebnice je jen sken, text se získal OCR – ověř při pochybnostech ve zdrojovém PDF), `alg` (Algoritmizace – vlastnosti a zápis algoritmů, strukturogramy, logika v podmínkách, funkce, Snap!; přednášky P1–P3 a P5 + cvičení; poznámky z tabule P3/P5 jsou ručně psané `.xoj`/`.xopp` (Xournal, gzip XML s tahy pera) – přepsané ručně do `extracted/`; widget `strukt` krokuje strukturogramy z `ALG.P`).

## Podklady (`src_materials/`)

```
src_materials/<předmět>/original/    původní soubory (PDF, docx, pptx …) – mimo git (.gitignore), jen lokálně
src_materials/<předmět>/extracted/   textová extrakce, 1 soubor .txt na originál, stejný název – JE v gitu
```

`extracted/`: PDF po stránkách (`=== PAGE n ===`), pptx po slajdech (`=== SLIDE n ===`); tabulky a obrázky v nich chybí. Učebnice `ang` je OCR (Apple Vision, může mít chyby). Staré `.ppt` (OLE) extrahuje `python3 -I tools/ppt2txt.py soubor.ppt > extracted/soubor.txt` (jen text, bez tabulek a obrázků; před `=== SLIDE 1 ===` odstraň text předlohy). `.pptx`/`.docx` jsou po slajdech `=== SLIDE n ===`; slajdy, které jsou jen obrázek, mají v extrakci prázdné místo.

**Před prací na předmětu (nové téma, oprava, doplnění):**
1. Zkontroluj aktuální skripta předmětu (`subjects/<předmět>/topics/*.js`, `diagrams.js`) – co už je pokryto.
2. Chybí-li fakt, hledej ho v `src_materials/<předmět>/extracted/` (`grep -ri`), případně na jiných předmětech, pokud se tématem překrývají.
3. Není-li to ani tam, **zeptej se uživatele na další podklady**; až je dodá, ulož originály do `original/`, extrahuj do `extracted/`, commitni `extracted/` a teprve potom je zpracuj do témat.
4. Co v podkladech není, nevymýšlej; doplněný obsah označ podle pravidel níže („(doplněno)“).

## Nový předmět

**Každý nový předmět musí mít od začátku i diagramy (`subjects/<id>/diagrams.js`)** – nejsou volitelné. Postup: témata → diagramy do témat. Videa se nedělají. Předmět je hotový, až když projdou body „Hotovo“ na konci této sekce.

1. Složka `subjects/<id>/` (krátké id, např. `mat`) s `topics/`.
2. `subjects/<id>/index.html` – zkopíruj `subjects/upp/index.html` a uprav:
   - `<title>`, nadpis v `<header>` a kód v `<span class="code">`,
   - `window.SUBJECT = { id, code, name, desc, lockDraft: true }` (`id` = název složky; je i klíčem v localStorage),
   - pořadí skriptů: `../../assets/search.js`, `../../assets/app.js`, `../../assets/math.js` (předmět se vzorci, spolu s `math: true` v `SUBJECT`), `../../assets/dg.js`, `../../assets/dg-net.js` (realistické ilustrace), `diagrams.js` (má-li diagramy), pak `topics/*.js`.
3. Kartu do kořenového `index.html` – stejný kompaktní seznam (`.grid.tlist`) jako témata v předmětu: `<a class="tcard" href="subjects/<id>/index.html"><div class="lecs"><span class="lec code">KÓD</span></div><b>název</b><span class="s">podklady (přednášky, co chybí)</span><div class="f">N témat</div></a>` (do `assets/style.css` přidej kartě odstín v bloku „barvy předmětů“ a kresbu v bloku „kresby předmětů“ – tahové SVG 200×80 jako data URI v `--art`, reálný motiv předmětu; bez ikony, bez štítku stavu a bez školy/fakulty). Hledání napříč předměty (`SEARCH.load` v `assets/search.js`) bere odkazy `a.tcard` z této stránky.
4. `subjects/<id>/diagrams.js` (viz „Diagramy“) – aspoň jeden diagram na téma tam, kde je co zobrazit (postupy, vztahy množin, schémata, tabulky převodů); do `index.html` ho dej před `topics/*.js`.
5. Přidej předmět do seznamu „Předměty“ výše.

**Hotovo:** (a) témata se načtou ve `vm` bez chyb; (b) diagramy jsou vyrenderované a prohlédnuté (nepřetékají texty); (c) téma s `src: 'doplneno'` diagram nepotřebuje (je zamčené).

## Nové téma

Soubor `subjects/<předmět>/topics/NN-nazev.js` (NN = pořadí) a jeho `<script>` v `subjects/<předmět>/index.html`.

```js
registerTopic({
  id: 'ciselne-soustavy',      // unikátní v předmětu, je v URL (#/id)
  order: 1,                    // pořadí v menu; 0 = „O předmětu“
  icon: '🔢', title: '…', summary: '…',
  src: 'podklady',             // 'podklady' = z dodaných materiálů; 'doplneno' = bez podkladů → téma je ZAMČENÉ (SUBJECT.lockDraft)
  lec: [6],                    // čísla přednášek (štítek P6 v menu a na kartě); u více přednášek [6, 9]
  where: 'Přednáška 6 + Cvičení 3',   // volitelné, zdroj
  vocab: [{ w: 'pojem', x: 'vysvětlení' }],          // slovníček: heslo se ukáže v sekci, kde se pojem poprvé objeví; když v textu doslova není, urči sekci polem s: 'začátek názvu sekce'
  key: ['<b>…</b> …'],                                // rychlý přehled nahoře přes celou šířku tématu
  sections: [{ title: 'Název sekce', blocks: [ … ] }],
  mistakes: ['…'],                                   // časté chyby
  qa: [{ q: 'otázka', a: 'odpověď' }]                // otázky + kartičky
});
```

Záložky (volitelné): `window.SUBJECT.groups = [{ id, name, short, icon }]` a v tématu `group: 'id'` rozdělí menu i přehled na záložky; téma bez `group` je vidět ve všech (vzor: `ang`).

Okruhy ke zkoušce (volitelné): `subjects/<předmět>/okruhy.js` s `window.OKRUHY = [{ id, title, plan, parts: [{ h, from, see }], qa }]` a jeho `<script>` před `topics/*.js` zapne stránky `#/okruhy` a `#/okruh/<id>`. `plan` = 5–6 kroků osnovy ústní odpovědi, `from` = `[id tématu, začátek názvu sekce]`, sekce se vloží celá, `see` = jen odkaz, `qa` = `{ id tématu: [začátky otázek] }`. **Text se do okruhů nekopíruje**, chybějící látku doplň do tématu. Po přejmenování, přidání nebo smazání sekce či otázky v ZPN spusť `node tools/okruhy.js`.

Filtr podle cvičení (volitelné): `window.SUBJECT.sems = [{ n, h, all? }]` a v tématu `sem: [n, …]` přidá do přehledu a menu tlačítka „Vše / C1 … Cn“ (pamatuje se v localStorage) a štítky C1… na kartách; `all: true` = cvičení zahrnuje všechna témata s nějakým `sem` (např. zápočtový test). Vzor: `zpn` (cvičení podle sylabu v tématu „O předmětu“).

Texty jsou HTML (`<b>`, `<sub>`, `<sup>`, `<i>`). Bloky v `blocks` (`t` = typ):

| typ | pole | vzhled |
|---|---|---|
| `p` | `x` | odstavec |
| `ul` / `ol` | `items: []` | seznam |
| `def` | `term`, `x`, `items` | definice (modrý box): `x` = jedna úvodní věta (rod), `items` = odrážky (znaky, podmínky, příklady); delší než ~150 znaků nikdy jako souvislý blok |
| `law` | `ref`, `x` | citace zákona / paragrafu |
| `tip` / `warn` / `ex` | `x`, volitelně `items` | Zapamatuj si / Pozor / Příklad |
| `table` | `head`, `rows` | kompaktní pruhovaná tabulka 4A·1 bez automatického formátování bitů |
| `grid` | `head`, `rows` | obyčejná tabulka (hodnoty, výsledky příkladů); sloupec s binárními čísly (hlavička „bin“/„kód“, hodnota začínající 0 nebo stejná hlavička jako jiný binární sloupec) se vykreslí jako bitové buňky, mezera v čísle = skupina; v tabulce se zápornými čísly je první bit zvýrazněný jako znaménko |
| `flow` | `title`, `steps: [{h, x}]` | očíslovaný postup |
| `tree` | `title`, `root: {h, x, kids: [...]}` | strom: kořen nahoře, větve 1. úrovně vedle sebe ve sloupcích (max 4), hlubší úrovně pod nimi |
| `pyramid` | `title`, `levels: [{h, x}]` | hierarchie (nahoře nejvyšší) |
| `timeline` | `title`, `items: [{when, h, x}]` | časová osa (vodorovně, zalamuje se) |
| `nums` | `title`, `items: [{n, u, x}]` | čísla k zapamatování |
| `icons` | `title`, `items: [{i, h, x}]` | dlaždice s emoji |
| `versus` | `title`, `cols: [{h, items}]`, `x` | srovnání sloupců (stejný počet bodů se páruje po řádcích, proto piš body ve stejném pořadí; začnou-li body v řádku stejným `Hledisko: …`, hledisko se ukáže v prvním sloupci); `x` = souvislé vysvětlení pod sloupci („Srozumitelně“) – u ZPN ho má každé porovnání |
| `svg` | `title`, `x`, `cap` | vlastní diagram, `x: UPP.nazev()` |
| `widget` | `name`, `title`, `fig`, `figcap`, `how`, `sol`, `cap` + libovolné parametry (`alg`, `k`, `m`, `items`, `pairs` …) | interaktivní prvek; kód ve `subjects/<předmět>/*.js` (před `topics/*.js`, po `../../assets/wg.js`) se registruje `WG.reg(name, (element, blok) => WG.app(element, {…}))`; styly s předponou `qw-` v `style.css`; vzory: `mlg/qm-widget.js` (Quine–McCluskey, vlastní UI), `mlg/wg-graf.js` (krokování nad grafy), `upp/wg-data.js` (převodníky), `ang/wg.js` (kvíz s daty přímo v bloku) |

Pravidla obsahu:
- **Výklad před příklady.** Skripta mají vysvětlovat, ne jen ukazovat: diagramy, příklady a widgety výklad doplňují, nikdy ho nenahrazují. V každé sekci:
  - začni souvislým textem (`p`, 3–6 vět), který řekne, o jakou úlohu jde, proč nás zajímá a jakou má pojem intuici;
  - každý klíčový pojem, větu nebo pravidlo dej do `def` s úplnou formulací (předpoklady i závěr);
  - za definici přidej vysvětlení, jak ji číst a použít, kdy pravidlo selže a jak se liší od podobného pojmu;
  - teprve potom příklad, diagram nebo widget.
  Sekce složená jen z obrázku, příkladu a odrážek je nedokončená; kontroluje `node tools/vyklad.js <předmět>` (výjimka: téma „O předmětu“ a čisté seznamy).
- Fakta jen z podkladů. Je-li ve slajdech chyba, napiš správnou verzi a přidej `warn` s vysvětlením („Slajd uvádí…, správně…“).
- Obsah mimo podklady označ v nadpisu sekce „(doplněno)“; celé téma bez podkladů má `src: 'doplneno'` (zůstane zamčené, nevidí se).
- Příklady počítej a ověř (u čísel nejlépe skriptem), ne odhadem.
- Porovnání A × B (`versus`) doplň polem `x`: 3–6 vět souvislého textu (ne body), které vysvětlí podstatu rozdílu a ukážou ho na běžném příkladu.

## Widgety (interaktivní bloky)

`WG.app(root, { state, top(ui), steps(ui) | view(ui), act(ui, akce, data), input(ui, klíč) })` (`assets/wg.js`):
- `top` = ovládací prvky (`WG.btn`, `WG.sel`, `WG.txt`, `WG.num`, `WG.rng`); tlačítko s `data-act` volá `act`, prvek s `data-in` ukládá hodnotu do `ui` a volá `input`.
- `steps` vrací pole kroků `{ title, view, what, why, change }` – vykreslí se navigace ◀ ▶ a panel „Co se děje / Proč / Co se změnilo“; bez `steps` se použije jen `view`.
- Stav je jen v `ui`, HTML se při každé změně sestaví znovu (psaní do pole v `top` proto nepřeruší výstup). Číselné/textové pole patří do `top` (překreslí se jen výstup), tlačítka a `select` smí být kdekoli.
- Výpočet drž v čisté funkci (vrací kroky/data), vykreslení zvlášť; příklady z textu tématu jsou předvolby, fakta v panelech jen z podkladů; co je mimo podklady (např. státní svátky v kalkulačce lhůt), označ „doplněno“.
- **Widget je zlepšení vysvětlení, ne vysvětlení samo.** Před widgetem musí být statické vysvětlení: `how` (2–4 odrážky „co uvidíš a jak to číst / ovládat“), `sol` (správné řešení vzorového příkladu, spočítané a ověřené) a statický diagram téhož příkladu v poli `fig` (`fig: MLG.tokSit(), figcap: '…'`; nikdy ho neodstraňuj). Diagram, řešení ani popisek se nesmějí opakovat: když sousední blok (`ex`, tabulka) už řešení uvádí, `sol` vynech; `cap` widgetu jen tehdy, když přidává něco, co není v `how`. Widget pak slouží k vlastním pokusům.
- Každý `svg` blok má `cap` – popis, co obrázek ukazuje a jak ho číst.
- Ověření: `node --check`, témata ve `vm`, a hlavně otevřít stránku (WebKit `/tmp/shot` s hash `#/id-tématu`) – chyba v `WG.sel` apod. se jinak projeví jen prázdným boxem.

Matematické zápisy (předmět s `SUBJECT.math: true` a `<script src="../../assets/math.js">` za `app.js`): vzorce se píšou v TeXu – `$…$` v řádku, `$$…$$` samostatně na střed (např. v bloku `p`), ne Unicode znaky a `<sub>`. V JS řetězci se `\` zdvojuje (`'$\\lim_{n\\to\\infty} a_n = a$'`), místo `<`/`>` uvnitř vzorce `\lt`/`\gt`, desetinná čárka `0{,}5`. Umí indexy, `\frac`, `\sqrt[n]{}`, `\sum` s mezemi, `\left( … \right)`, `cases`, matice, `\mathbb`, `\mathrm`, `\text`, `\boldsymbol`, řecká písmena, logické a množinové značky; do Anki se vzorce exportují jako `\(…\)`. Vzorec musí být v jednom textovém uzlu (žádné HTML tagy uvnitř `$…$`); TeX nepiš do `title`, `summary`, `term`, `vocab.w` (menu), do parametrů widgetů a do SVG. Kód a názvy proměnných programu zůstávají obyčejným textem.

Tabulku, která popisuje strukturu nebo postup, nahraď diagramem (`svg`) a krátkým textem (`p` / `ul`) s tím, co se do obrázku nevešlo; tabulky s hodnotami, výsledky příkladů nebo porovnáním více vlastností po řádcích nech tabulkou.

## Diagramy (SVG)

V `subjects/<předmět>/diagrams.js` uvnitř `const XXX = (() => { const { svg, text, rect, line, path, box, cells } = DG; … return { … }; })();`.

- `svg(w, h, body)` – viewBox; text 13 px, takže šířka ~720–760.
- `box(x, y, w, h, cls, popisek, podpopisek)`, `rect`, `text(x, y, s, cls)`, `line(x1, y1, x2, y2, cls, '' | 'end' | 'both')`, `path(d, cls, šipka)`, `cells(x, y, '0101', clsPole)` (bity).
- Třídy (styly v `style.css`, sekce `.dg`): výplně `b` (neutrální), `fA` (červená), `fD` (modrá), `fW` (oranžová), `fE` (růžová), `pd` (čárkovaný rámeček); čáry `ln`, `lA`, `lD`, `lW`, `ds` (čárkovaná); text `c` (na střed), `e` (zarovnat vpravo), `bd`, `sm`, `mu` (šedý), `mo` (monospace), `tA/tD/tW/tE` (barvy).
- Do tématu: `{ t: 'svg', title: '…', x: XXX.nazev(), cap: '…' }` – diagram musí být v `diagrams.js` načteném před tématy.
- Kontrola: vyrenderovat do PNG a prohlédnout; hlídat přetékající text v boxech a překryvy. Headless Chrome tu nefunguje, renderuje WebKit: `swiftc -O -o /tmp/shot tools/shot.swift`, pak `/tmp/shot / diagram.html diagram.png` (HTML stránka s `<div class="dg">` a odkazem na `assets/style.css`; snímek 1280×720). Na Linuxu (bez WebKitu) funguje `chromium --headless --no-sandbox --screenshot=out.png --window-size=820,400 file:///…/diagram.html`, celá stránka tématu s `--virtual-time-budget=3000` a `#/id-tématu`.

## Vzhled

Vzhled („učebnice s okrajem“, převzatý z cvut-skripta) popisuje `DESIGN.md` – při změně `style.css` nebo vykreslování v `app.js` ho udržuj aktuální. Bloky piš v pořadí, v jakém se mají číst: na široké obrazovce je engine podle změřených výšek sám složí do jednoho nebo dvou sloupců, takže šířku ani umístění neřeš. `tip`, `warn` a hesla slovníčku smějí stát vedle textu, `svg` se vykreslí jako číslovaný obrázek s popiskem (`title` + `cap`).

## Ověření změn
- `node tools/vyklad.js <předmět>` – žádná sekce bez souvislého výkladu.
- `node --check assets/app.js`; témata předmětu načíst v `node:vm` s `registerTopic` (odhalí chybějící čárky).
- Spustit `python3 -m http.server` a projít hlavní stránku i téma; po změně CSS/JS může prohlížeč držet starou verzi v cache.

## Rules

- Every feature and every bug fix gets its own commit, with any docs, changelog or translation changes it needs in that same commit. Never bundle unrelated changes into one commit.
