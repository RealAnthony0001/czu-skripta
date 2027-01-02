# DESIGN.md – ČZU Skripta

Zdroj pravdy pro vzhled. Když se `assets/style.css` nebo `assets/app.js` rozejdou s tímto souborem, platí tento soubor. Vzhled je převzatý z projektu cvut-skripta (redesign v2 „učebnice s okrajem“) a doplněný o prvky, které má jen ČZU (přednášky, cvičení, záložky, kvízy, týden semestru).

## Context (from discovery)

- Artifact type: docs / knowledge wiki (statický web, bez build kroku, otevírá se i z `file://`)
- Positioning: technical, utilitarian
- Audience: student PEF ČZU, který se učí na zkoušky | Primary action: najít a pochopit fakt (téma → sekce → obrázek), pak se z něj vyzkoušet
- Adjectives: precise, dense, legible, calm, technical
- Aesthetic essence: printed, exact, quiet
- Single-minded proposition: učebnice, ne webová aplikace – text a obrázky pod sebou, žádné krabice
- References: technická učebnice (Feynman Lectures). Vyhnout se: kartám s barevným pruhem po straně, boxům s tintou, emoji v hlavičkách, rámečkům kolem každého bloku.
- Mode: both (`book-dark` tmavá učebnice je výchozí, `book-light` světlá učebnice) | Density: dense
- Constraints: bez závislostí; fonty self-hostované (`assets/fonts/`); obsah témat (`topics/*.js`) se kvůli vzhledu nemění; informace o předmětu (přednášky, cvičení, zkouška, podklady) zůstávají – mění se jen jejich vzhled

## Aesthetic

- Direction: skeumorfní tištěná učebnice položená na stole (dva motivy: tmavá a světlá učebnice)
- Defining trait: text leží na listu papíru s jemnou texturou, ohybem u hřbetu, vrstvou dalších listů a měkkým stínem na podkladu. Struktura uvnitř listu se vyjadřuje typografií, dvojitými a tenkými knižními linkami a polohou na stránce – podbarvená je jen definice, „Pozor“, rychlý přehled a studijní kartičky
- Signature move: **čte se shora dolů jedním sloupcem** – všechny bloky stojí pod sebou v pořadí zdroje a jsou stejně široké, místo po stranách na listu zůstává volné. V levém okraji listu visí jen čísla sekcí (`15.2`), obrázky a příklady jsou číslované (Obr. 15.3, Příklad 15.1)

## Typography

Režim soustředění v panelu Aa skryje v tématu boční navigaci, hledání, týden a verzi. Článek se vycentruje. V přehledu zůstává navigace dostupná. Volba se ukládá samostatně jako `focusReading`.

Panel Aa v nabídce horní lišty ukládá do localStorage (`reading`) písmo výkladu (Literata nebo Noto Sans), velikost 15–24 px (výchozí 17), řádkování 1,4–2 a šířku řádku. Výchozí šířka sloupce je 45 em (75–85 znaků na řádek), posuvníkem lze zvolit užší 48–76 ch. Volba se ukládá jako `layoutWidth`. Na úzké obrazovce má přednost dostupné místo.

- V textu témat spojuje nezalomitelná mezera jednopísmenné předložky s dalším slovem a čísla s běžnými jednotkami. Sazba nemění zdroj, TeX, SVG, kód ani widgety.
- Text: Literata (variabilní, optická velikost automaticky) 400/400i/600 (17 px / 1.6) – čtení
- UI, nadpisy, popisky, tabulky: Noto Sans se záložním Noto Sans Math pro symboly (variabilní; nadpisy `font-stretch: 85 %`, váha 600)
- Mono: JetBrains Mono bez programátorských ligatur – čísla sekcí/obrázků, kódy, štítky přednášek a cvičení, `code`
- Scale: 32 h1 · 23 h2 sekce · 18 rychlý přehled · 17 text · 16 podtitul, body přehledu, hlavičky srovnání · 15 poznámky, srovnání, postupy · 14,5 tabulky a doplňující text · 14 popisky · 13 štítky
- Žádné verzálky ani kickery; druh bloku nese malý štítek nad textem

## Color

- Původní tři motivy (grafit, světlý, sépie) byly nahrazeny dvěma motivy **Učebnice**: **Tmavá učebnice** (`book-dark`, výchozí) a **Světlá učebnice** (`book-light`). Přepínač v nabídce horní lišty střídá jen tyto dva motivy; volba je společná pro celý web (`localStorage.theme`, neznámá stará hodnota spadne na `book-dark`).
- Textura papíru (`--paper-tex`) je jemné organické zrno s drobnými vlákny bez vodorovného řádkování (aby se nebilo s řádky textu); vazba (`.top` a `nav.side`) používá vlastní tkanou texturu plátna/kůže (`--cloth-tex`); stůl (`--desk-tex`) jemnou dřevěnou texturu. Vše jsou malé bezestavové CSS gradienty / SVG data URI bez filtrů, aby vše fungovalo i z `file://` a stránka se plynule posouvala.
- **Tmavá učebnice (`book-dark`)**: hlubší teplý večerní tón (ne čistá černá), aby večer nepálila oči a zároveň působila jako vázaná kniha u lampičky. Stůl `--desk #0d0a08` s dřevěnou texturou a měkkým světlem, list `--panel #1d1915`, `--bg #171410`, `--panel2 #161310`, `--card #241f1a`, `--line #352d25`, `--line2 #756857`, kožené desky `--cover #2c1c15`, stuha `--ribbon #852620`, inkoust `--text #e0d3bc` (~11,8 : 1), tlumený `--muted #b5a690` (~7,4 : 1), terakotový akcent `--accent #de8f66`.
- **Světlá učebnice (`book-light`)**: teplý přírodní knižní papír na teplém dřevěném stole. Stůl `--desk #cfc2ad`, list `--panel #f8f1e2`, `--bg #efe5d0`, `--panel2 #ede3ce`, `--card #fcf7ec`, `--line #d2c3a7`, `--line2 #8d7b60`, plátěné desky `--cover #5c3828`, stuha `--ribbon #9e2a22`, inkoust `--text #291f16` (~13,8 : 1), tlumený `--muted #5a4b3c` (~7,5 : 1), rumělkový akcent `--accent #8c2c16`.
- Sémantické barvy mají v obou motivech kontrast min. 4,5 : 1 (běžný text přes 7 : 1): definice modrá (`--def`), zákon olivová/staré zlato (`--law`), pozor jantar (`--warn`), chyba karmín (`--bad`), příklad vínová (`--ex`), ok zelená (`--ok`).
- Tinty `--*-s` jsou barva míchaná do `--panel` v prostoru oklab (oklch by odstín stočilo k modré). V diagramech jsou tinty sytější (17–22 %), aby šly rozeznat výplně, na které odkazují popisky (neprůhledné – nesmí prosvítat hrany).
- Štítky přednášek `P1…` (`.lec.p`): odstín podle čísla přednášky (`--lh`), světlost podle motivu (`--lcl`: 0.78 tmavá / 0.46 světlá učebnice, chroma 0.105).
- Názvy proměnných (`--panel`, `--line2`, `--accent-s` …) zůstávají kvůli widgetům a diagramům předmětů.

## Spacing, radius, shadow

- Základ 4 px; mezi bloky 20, mezi sekcemi 34
- Radius: 2 px (list, tlačítka, pole, štítky, rám widgetu, kartičky), jinak ostré
- Shadow, vazba a desky: list knihy (`.layout > main`, `.home`) má úzké boční okraje (`padding: 36px 28px 56px 28px`, čísla sekcí `15.2` jsou přímo před nadpisem), čistou plochu bez bočního stínového gradientu, vlevo hranu protější levé stránky (`::after`), vpravo a dole bohatou vrstvenou ořízku dalších listů, pod nimi přesahující tvrdé kožené/plátěné desky (`--cover`) a měkký stín na dřevěném stole. Vpravo nahoře visí tkaná červená záložková stuha (`::before`) s vykrojeným koncem a za ořízkou (od 1181 px výš) vyčnívají barevné registrační hmatníky (`.book-tabs`: Přehled, Okruhy, Anki, Kvízy). Levé menu `nav.side` a lišta `.top` mají vlastní texturu plátna/kůže (`--cloth-tex`) a filtry `.gtabs`/`.sems` sedí v zahloubené kapse. Definice (`.box.def`) má dvojitý vnitřní rám, citace zákona (`.box.law`) nese bledý vodoznak `§`, box `Pozor` (`.box.warn`) má podobu lehce pootočeného nalepeného lístečku s lepicí páskou; hlavní nadpisy nesou jemný tiskový reliéf (`--press-sh`); štítky `.lec` vypadají jako plastické lepicí etikety s barevným pruhem vlevo; tlačítka jsou plastická s efektem stisku (`:active`); widgety `.qw` mají nahoře perforovaný děrovaný proužek a tabulky `.tbl` čárkovanou horní hranu. Studijní kartičky `.fc` mají čistý papírový povrch bez řádkování a červenou svislou linku; karty předmětů na rozcestníku mají plastický hřbet s vazy a jemnou ořízku; pager uprostřed dvojité linky nese ornament `§`. Na mobilu (`<= 860px`) se okraje, stoh vrstev i stuha zmenší a hrana protější stránky i hmatníky se skryjí. Linky: dvojité knižní linky (`3px double`) oddělují nadpisy sekcí, shrnutí, tipy a patičku pageru; 1 px `--line` dělí uvnitř.
- Tisk (`@media print`): čistý bílý papír `#fff`, tmavý inkoust `#111`, bez textur, podkladu stolu, stínů, navigace, horní lišty a ovládacích prvků.

## Layout and composition

- Horní lišta: drobečková navigace (Skripta / předmět, kód, verze), hledání (`/`) na rozcestníku i v předmětech s filtrem výsledků podle předmětu a volbou rozsahu v předmětu, týden semestru (akcentní štítek) a tlačítko … s nabídkou nastavení čtení, motivu a odkazu na GitHub. Na mobilu je pod názvem pouze číslo verze bez data a času. Pole, štítek týdne i tlačítka mají na desktopu výšku 30 px.
- Strom navigace vlevo (256 px): záložky (`SUBJECT.groups`), filtr cvičení (`SUBJECT.sems`), postup naučeného, Přehled, Anki, Kvízy (má-li předmět), témata se štítky `C1…`/`P1…`, pod aktuálním tématem vnořený obsah stránky (sekce, časté chyby, otázky) se zvýrazněním aktuální sekce
- **Článek** (téma i okruh) je jeden sloupec 45 em (při 17 px 765 px) uprostřed plochy vedle navigace. Bloky se řadí pod sebe v pořadí zdroje, nikdy vedle sebe ani do novinových sloupců; platí to i pro rychlý přehled, časté chyby a otázky. Vedle sebe smí stát jen to, co se tak čte v jednom bloku: sloupce srovnání a tabulky, dlaždice, čísla, větve stromu.
- **Slovníček** (`t.vocab`) nemá vlastní sekci. Heslo se ukáže jednou jako tichá odsazená poznámka hned pod blokem, kde se pojem poprvé objeví (`glosses` v `app.js`: bez diakritiky a velikosti písmen, s volnou českou koncovkou; pak všechna slova v jednom bloku včetně popisků v kresbě; pole `s` určí sekci ručně). Nálezy hledání skočí na heslo (`<téma>-g<pořadí>`).
- Postup, časová osa a plochý strom jdou vždy svisle; dlaždice a větve stromu mají na počítači dva sloupce, čísla tři.
- Sekci vykreslí samostatně `sectionHTML(t, k)` (čísla obrázků a příkladů podle zdrojového tématu); po vložení do stránky se volá `mountSections(kořen)`.
- Hlavička tématu: `Předmět § n`, název, podtitul (serif kurzíva), meta řádek: štítky cvičení, zdroj (`where`, např. „Přednáška 6 + Cvičení 3“), počty sekcí a otázek, odhad doby čtení (`~n min čtení`, 200 slov/min + 15 s na diagram bez otázek), „z podkladů“ / „doplněno mimo podklady“, přepínač „označit jako naučené“
- Rychlý přehled (`t.key`) hned pod hlavičkou: jádro tématu, horní linka 3 px akcentem, Noto Sans 16 px, body dělí linka 1 px. Má řádek v obsahu stránky a vlastní nálezy v hledání.
- Přehledy v předmětu (rejstřík témat, okruhy, Anki, kvízy, hledání) mají stejný sloupec uprostřed jako článek (765 px) a řádky pod sebou.
- Rejstřík předmětu: číslo | název + štítky cvičení a přednášek (`C1`, `P1`) | podtitul | sekce · otázky · odhad doby čtení · ✔; počty témat, otázek, celková doba čtení a naučených v meta řádku; zamčená témata (bez podkladů) zvlášť pod poznámkou
- **Okruhy ke zkoušce** (`#/okruhy`, `#/okruh/<n>`; má-li předmět `okruhy.js`): vstup z menu a z pruhu nad rejstříkem. Seznam má stejnou podobu jako rejstřík předmětu, pod ním témata bez vlastního okruhu. Stránka okruhu: osnova odpovědi (styl rychlého přehledu, očíslovaná), pak části okruhu (linka 3 px textovou barvou, mono štítek „n. část okruhu“, nadpis 26 px) s rozbalenými sekcemi témat (nadpis 20 px, čísla sekcí a obrázků ze zdrojového tématu), řádek „Ze skript:“ s odkazem na téma, „Souvisí:“ s odkazy, otázky s kartičkami. Heslo slovníčku stojí u prvního výskytu uvnitř okruhu. Menu v okruzích vypisuje okruhy místo témat; přepínač „umím“ sdílí úložiště s naučenými tématy. Téma odkazuje v meta řádku na okruhy, do kterých patří.
- Rozcestník předmětů: dva sloupce kompaktních karet bez nadpisu (mezery 7 × 12 px, svislé odsazení 6 px, kresba v pruhu 114 px); kód + počet témat | název + popis | kresba předmětu. Každý předmět má vlastní odstín (kód, levý pruh, rámeček, tinta) a tahovou kresbu (SVG maska v barvě předmětu, `--art` v `style.css`); nad seznamem řazení textovými odkazy (název – výchozí, kód, počet témat; opakovaný klik obrátí pořadí, šipka ukazuje směr; volba se pamatuje v localStorage `subjectSort`)

## Components

- Definice: podbarvená modrou tintou, štítek „Definice“, pod ním heslo (serif 600) a tělo
- Citace zákona (`law`): odsazená s linkou 1 px, odkaz na paragraf jako olivový štítek
- Příklad: číslovaný („Příklad 15.1“), růžový štítek pod tenkou linkou
- Zapamatuj si (★, horní linka) / Pozor (▲, jantarová tinta): Noto Sans 15 px
- Výukové tabulky (`table` a `grid`) používají styl **4A·1 – Jemné pruhy**. Mřížka má linky 1 px, rohy 2 px a odsazení buněk 5 × 11 px. Záhlaví používá Noto Sans 13,5 px (bez verzálek), podklad `--def-s` a modrou linku 1,5 px. Text buněk je Noto Sans s tabulkovými číslicemi, první sloupec tučný. Strojové písmo dostane jen sloupec, kde aspoň 60 % buněk tvoří kódy (bity, hex, adresy, operátory; `isCode` v `app.js`). Sudé řádky mají pozadí `--panel2`. Šířka je podle obsahu; tabulka, která zabírá přes 68 % sloupce, se dorovná na pravou hranu. Na mobilu se odsazení zúží a široké tabulky lze posouvat vodorovně.
- Binární sloupce v tabulkách (`grid`): bitové buňky (mono, rámeček `--line2`), tabulka jen tak široká jako obsah; má-li tabulka záporná čísla, první bit (znaménko) je podbarvený `--def`
- Srovnání (`versus`): sloupce zarovnané doleva, tenké linky. Stejný počet bodů → řádky, společné „Hledisko:“ je v prvním sloupci; jiný počet → sloupce nezávisle. „Srozumitelně“ je vlastní blok hned pod svou tabulkou
- Widget: obrázek (`fig`), návod a řešení jako text, pak „▸ Vyzkoušej si“ a jediný hairline rám
- Otázky: seznam s +/–, odpovědi serifem; kartičky a kvízy mezi linkami. Časté chyby jsou prostý seznam s křížkem
- Štítky: `C1…` cvičení (akcent), `P1…` přednášky (barva podle čísla), kód předmětu – mono 11 px s tenkým rámem
- Tlačítka: sekundární (průhledné s okrajem), primární `.on` (akcent); „označit jako naučené“ je textový přepínač v meta řádku

## Diagramy

- Obecné diagramy: `assets/dg.js` (DG) a třídy `.dg` v `style.css`; bez rámu a pozadí, číslovaný popisek pod kresbou. Nejmenší písmo kresby má na obrazovce aspoň 11 px: podle něj `fitFigures` určí nejmenší šířku a případně zvětší `max-width`; na obrazovce od 1300 px smí kresba přesáhnout sloupec do volných okrajů (nejvýš 930 px). Na mobilu se kresba nezmenší pod 9 px písma, ale posouvá se do strany (stín u pravého okraje ukazuje, že kresba pokračuje)
- V obou motivech učebnice mají popisky SVG kontrast alespoň 4,5:1 (cíl 7:1) vůči obrysu pod písmem (`stroke: var(--panel)`). U významových čar a obrysů kontroluj alespoň 3:1 vůči sousední ploše (1.4.11). Barvy ukázek RGB a CMY zůstávají pevné.
- Na obrazovce od 1300 px smí širší kresba využít okraj listu (`calc(100% + 76px)`), ale nevystoupí mimo papír na stůl.
- `max-width` z `DG.svg(w, h, body, max)` platí – malé diagramy (strukturogramy) se nenafukují na šířku sloupce
- Abstraktní diagramy mají sjednocené silnější čáry (`.dg svg:not(.nv)`: hrany 2 px barvou `--dvs`, barevné 2.3 px, obrysy 1.4 px, kružnice 2 px)
- Vzorce: `assets/math.js`, třídy `.mx*` v `style.css`; Latin Modern Roman + Latin Modern Math (velikost 117 % kvůli menší výšce malých písmen), proměnné kurzívou, zlomky a odmocniny kreslené v CSS. Samostatné vzorce `$$…$$` (`.mx.mdisp`) obaluje `mountSections` do `.eq-wrap` s knižním rámečkem, levým modrým pruhem a číslem rovnice vpravo `(téma.pořadí)`, široké vzorce mají na pravém okraji scroll stín (`local`/`scroll` gradient). Inline vzorce v běžném textu mají jemný modrý podtón a tenkou spodní linku (mimo nadpisy, štítky a záhlaví tabulek); v tisku jsou podklady vypnuté.
- Realistické ilustrace: `assets/dg-net.js` (NET, z cvut-skripta) – kresby zařízení a předmětů (počítač, notebook, deska s čipy, RAM, disk, přístupový bod, okna aplikací, soubory, databáze, osoby, telefon); `svg` s třídou `nv`, barvy přes `s-*`/`f-*`/`t-*`/`m-*`. Používají se jen tam, kde existují reálné objekty; stav po předmětech v `TODO.md`. Čísla kroků ①②③ v kresbě mají v legendě stejnou barvu.
- Pravidlo čitelnosti: každý diagram vypráví jeden děj; pořadí kroků je očíslované přímo na kresbě a stejná čísla nese popisek. Text v diagramu ≥ 12 px, kontrast plný, šipky ukazují směr toku.

## Motion

- 120 ms ease-out jen na barvy; vysunutí mobilní navigace 160 ms transform; `prefers-reduced-motion` vypíná smooth scroll i přechody.

## Accessibility

- Kontrast textu AA v obou režimech, viditelný focus všude, cíle ≥ 24 px, typ bloku nese i symbol a text štítku, ne jen barvu.

## Changelog

- 2027-01-02 – matematické vzorce (M1, M3, P6): samostatné vzorce `$$…$$` v knižním rámečku `.eq-wrap` s číslem rovnice vpravo `(téma.pořadí)` a scroll stínem na mobilu; inline vzorce v běžném textu s jemným modrým podtónem a spodní linkou.
- 2027-01-02 – odebrán boční stínový/světelný gradient na okrajích listu knihy (`.layout > main`, `.home`, i na mobilu).
- 2027-01-02 – odebráno vodorovné řádkování ze textury papíru i kartiček `.fc`; přidány prvky A1 (dvojitý rám na Definici), A2 (vodoznak `§` u Zákona), B1 (plastická tlačítka se stiskem) a C1 (textura plátna/kůže v `nav.side` a `.top` + zahloubená kapsa filtrů).
- 2027-01-02 – ztmavená `book-dark`, užší boční okraje listu a 5 nových skeumorfních prvků: registrační hmatníky (`.book-tabs`), nalepený lísteček `Pozor` (`.box.warn`), reliéf tisku inkoustem (`--press-sh`), plastické lepicí etikety štítků (`.lec`) a perforovaný pracovní list u widgetů (`.qw::before`) a tabulek (`.tbl`).
- 2027-01-02 – hlubší tmavá učebnice a výraznější skeumorfismus knihy: `book-dark` ztmaven (`--panel #28231d`, stůl `#14100d`, text `11,3 : 1`), přidány přesahující tvrdé desky, bohatá ořízka listů, hrana protější levé stránky, červená tkaná záložková stuha, dřevěná textura stolu, plastické hřbety svazků na rozcestníku, linkované studijní kartičky a ornament `§` na konci kapitoly.
- 2027-01-02 – sjednocení lineárního sloupce: `.sem-exs` zarovnáno na 765 px, kompaktnější bitové buňky v binárních tabulkách (`.bits i` 17×22 px, mezera 1 px), aby se i 24bitová tabulka v UPP `ciselne-soustavy` vešla bez vodorovného posouvání.
- 2027-01-02 – motiv Učebnice: původní tři motivy (grafit, světlý, sépie) nahrazeny dvěma skeumorfními motivy tištěné knihy na stole (`book-dark` středně tmavý, výchozí; `book-light` světlý) s lehkou SVG texturou papíru, hřbetem, vrstvenými listy, knižními komponentami a čistým `@media print`.
- 2027-01-02 – lineární čtení: jeden sloupec uprostřed místo skládání bloků vedle sebe, volné okraje, slovníček jako tichá poznámka v textu.
- 2027-01-02 – v4: sazba sekcí do řádků podle změřených výšek, rychlý přehled nahoře, srovnání jako tabulka zleva, barvy podle významu místo barev sekcí, tabulky bez plošného strojového písma, výklad 17 px.
- 2026-12-05 – v3 (z cvut-skripta): hustší sazba (text 15.5 px, menší mezery) a víc barvy – barva sekce v nadpisech a linkách, tintované definice, příklady a marginálie.

- 2026-12-05 – převzat redesign v2 z cvut-skripta (učebnice s okrajem, IBM Plex, grafit + rumělka, marginálie, knižní tabulky, vnořený obsah v navigaci); doplněny štítky přednášek, zdroj tématu, kvízy, týden semestru a GitHub v liště.
- 2026-12-05 – tmavý motiv ztmaven (bg 0.175 → 0.145, panely a linky o ~0.03 níž, díly ilustrací úměrně).
- 2026-12-05 – srovnání dvou sloupců jako zrcadlo se středovým pruhem a hledisky.
- 2026-12-05 – binární hodnoty v tabulkách jako bitové buňky.
