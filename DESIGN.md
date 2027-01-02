# DESIGN.md – ČZU Skripta

Zdroj pravdy pro vzhled. Když se `assets/style.css` nebo `assets/app.js` rozejdou s tímto souborem, platí tento soubor. Vzhled je převzatý z projektu cvut-skripta (redesign v2 „učebnice s okrajem“) a doplněný o prvky, které má jen ČZU (přednášky, cvičení, záložky, kvízy, týden semestru).

## Context (from discovery)

- Artifact type: docs / knowledge wiki (statický web, bez build kroku, otevírá se i z `file://`)
- Positioning: technical, utilitarian
- Audience: student PEF ČZU, který se učí na zkoušky | Primary action: najít a pochopit fakt (téma → sekce → obrázek), pak se z něj vyzkoušet
- Adjectives: precise, dense, legible, calm, technical
- Aesthetic essence: printed, exact, quiet
- Single-minded proposition: učebnice, ne webová aplikace – text, obrázky a poznámky na okraji, žádné krabice
- References: technická učebnice s okrajovými poznámkami (Tufte, Feynman Lectures). Vyhnout se: kartám s barevným pruhem po straně, boxům s tintou, emoji v hlavičkách, rámečkům kolem každého bloku.
- Mode: both (tmavý je výchozí) | Density: dense
- Constraints: bez závislostí; fonty self-hostované (`assets/fonts/`); obsah témat (`topics/*.js`) se kvůli vzhledu nemění; informace o předmětu (přednášky, cvičení, zkouška, podklady) zůstávají – mění se jen jejich vzhled

## Aesthetic

- Direction: tištěná technická učebnice s okrajem (marginálie)
- Defining trait: struktura se vyjadřuje typografií, linkou a polohou na stránce – žádné boxy s pozadím, žádné postranní barevné pruhy
- Signature move: **okrajový sloupec** – slovníček, „Zapamatuj si“, „Pozor“ a popisky obrázků stojí na okraji vedle textu, ke kterému patří; čísla sekcí (`15.2`) visí v levém okraji, obrázky a příklady jsou číslované (Obr. 15.3, Příklad 15.1)

## Typography

Režim soustředění v panelu Aa skryje v tématu boční navigaci, hledání, týden a verzi. Článek se vycentruje. V přehledu zůstává navigace dostupná. Volba se ukládá samostatně jako `focusReading`.

Panel Aa v nabídce horní lišty ukládá do localStorage (`reading`) písmo výkladu (Literata nebo Noto Sans), velikost 15–24 px, řádkování 1,4–2 a šířku sloupce. Výchozí „Plná šířka“ využije celý prostor tématu vedle navigace. Poznámky a popisky jsou v toku textu, slovníček v pružné mřížce. Starší uložené šířky přecházejí na plnou šířku, ostatní předvolby se zachovají. Nová volba se ukládá jako `layoutWidth`. Posuvníkem lze zvolit i pevnou šířku 48–76 ch. Běžné odstavce mají rozestup 14 px. Při pevné šířce se okraj připočítává k šířce výkladu. Na úzké obrazovce má přednost dostupné místo.

- V textu témat spojuje nezalomitelná mezera jednopísmenné předložky s dalším slovem a čísla s běžnými jednotkami. Sazba nemění zdroj, TeX, SVG, kód ani widgety.
- Text: Literata (variabilní, optická velikost automaticky) 400/400i/600 (16 px / 1.6) – čtení
- UI, nadpisy, popisky, tabulky: Noto Sans se záložním Noto Sans Math pro symboly (variabilní; nadpisy `font-stretch: 85 %`, váha 600)
- Mono: JetBrains Mono bez programátorských ligatur – čísla sekcí/obrázků, kódy, štítky přednášek a cvičení, `code`
- Scale: 30 h1 · 20 h2 sekce · 16 podtitul (kurzíva) a text · 14 okraj a popisky · 13.5 tabulky · 12 mono štítky
- Velká písmena jen u štítku „DEFINICE“; žádné kickery nad nadpisem

## Color

- Grafit s nízkou chromou (hue 250) + rumělkový akcent (hue 33), sémantické barvy stejné světlosti (def modrá, warn jantar, ex růžová, ok zelená, bad červená). Každá sekce tématu má vlastní barvu `--sc` (střídá se def → ok → warn → ex → accent): nadpis a jeho linka, číslo sekce, tučný text, horní linka srovnání, čísla postupů a časové osy. Definice, citace, příklady a marginálie mají jemnou tintu své barvy.
- Dark: bg `oklch(0.095 0.006 250)`, panel `0.135`, panel2 `0.18`, text `0.93`, muted `0.81`, line `0.27`, line2 `0.62`, accent `oklch(0.82 0.105 33)`
- V tmavém motivu kontroluj kontrast běžného textu včetně štítků a popisků alespoň 7:1 (WCAG 2.2, 1.4.6).
- Sépie používá krémové pozadí `#f6efdf`, text `#382b20` a světlé diagramy. Tlačítko motivu střídá grafit, světlý motiv a sépii. Volba je společná pro celý web.
- Light: bg `oklch(0.975 0.003 250)`, panel `0.995`, panel2 `0.95`, text `0.22`, muted `0.47`, line `0.89`, line2 `0.72`, accent `oklch(0.54 0.19 32)`
- Tinty `--*-s` jsou barva míchaná do `--panel` (neprůhledné – v diagramech nesmí prosvítat hrany)
- Štítky přednášek `P1…` (`.lec.p`): odstín podle čísla přednášky (`--lh`), světlost a chroma podle motivu (`--lcl`: 0.82 tmavý / 0.50 světlý a sépie, chroma 0.12) – čitelné v obou režimech
- Názvy proměnných (`--panel`, `--line2`, `--accent-s` …) zůstávají kvůli widgetům a diagramům předmětů.

## Spacing, radius, shadow

- Základ 4 px; mezi bloky 8–10, kolem obrázků 18, mezi sekcemi 26 (hustá sazba)
- Radius: 3 px (tlačítka, pole, štítky, rám widgetu), jinak ostré
- Shadow: žádné. Linky: 1.5 px barvou textu = začátek/konec celku (srovnání, příklad), 1 px `--line` = dělení uvnitř

## Layout and composition

- Horní lišta: drobečková navigace (Skripta / předmět, kód, verze), hledání (`/`) na rozcestníku i v předmětech s filtrem výsledků podle předmětu a volbou rozsahu v předmětu, týden semestru (akcentní štítek) a tlačítko … s nabídkou nastavení čtení, motivu a odkazu na GitHub. Na mobilu je pod názvem pouze číslo verze bez data a času. Pole, štítek týdne i tlačítka mají na desktopu výšku 30 px.
- Strom navigace vlevo (256 px): záložky (`SUBJECT.groups`), filtr cvičení (`SUBJECT.sems`), postup naučeného, Přehled, Anki, Kvízy (má-li předmět), témata se štítky `C1…`/`P1…`, pod aktuálním tématem vnořený obsah stránky (sekce, časté chyby, otázky) se zvýrazněním aktuální sekce
- Hlavní plocha (přehledy i témata bez limitu, container query): textový sloupec + okraj `--mw = min(290px, 30cqi)` s mezerou 40 px, pokud je obsah ≥ 800 px; jinak jeden sloupec a marginálie jsou odstavce s linkou nad sebou
- Široké prvky (srovnání, tabulky, postupy, widgety, obrázky s viewBox ≥ 900) jdou přes text i okraj a čistí plovoucí poznámky (`clear: right`)
- Hlavička tématu: `Předmět § n`, název, podtitul (serif kurzíva), meta řádek: štítky cvičení, zdroj (`where`, např. „Přednáška 6 + Cvičení 3“), počty sekcí a otázek, odhad doby čtení (`~n min čtení`, 200 slov/min + 15 s na diagram bez otázek), „z podkladů“ / „doplněno mimo podklady“, přepínač „označit jako naučené“
- Rychlý přehled (`t.key`) hned pod hlavičkou: jádro tématu přes celou šířku, horní linka 3 px akcentem, dva sloupce čtené shora dolů (pod ~850 px jeden), Noto Sans 16 px, body dělí linka 1 px. Má řádek v obsahu stránky a vlastní nálezy v hledání.
- Rejstřík předmětu: jeden sloupec, číslo | název + podtitul + štítky cvičení a přednášek | sekce | otázky | odhad doby čtení | ✔; počty témat, otázek, celková doba čtení a naučených v meta řádku; zamčená témata (bez podkladů) zvlášť pod poznámkou
- Rozcestník předmětů: dva sloupce kompaktních karet bez nadpisu (mezery 7 × 12 px, svislé odsazení 6 px, kresba v pruhu 114 px); kód + počet témat | název + popis | kresba předmětu. Každý předmět má vlastní odstín (kód, levý pruh, rámeček, tinta) a tahovou kresbu (SVG maska v barvě předmětu, `--art` v `style.css`); nad seznamem řazení textovými odkazy (název – výchozí, kód, počet témat; opakovaný klik obrátí pořadí, šipka ukazuje směr; volba se pamatuje v localStorage `subjectSort`)

## Components

- Definice: heslo (serif 600) se štítkem DEFINICE, tělo odsazené
- Citace zákona (`law`): kurzíva, odkaz na paragraf jako štítek
- Příklad: číslovaný („Příklad 15.1“), mezi dvěma linkami
- Zapamatuj si / Pozor: marginálie (★ / ▲)
- Výukové tabulky (`table` a `grid`) používají styl **4A·1 – Jemné pruhy**. Mřížka má linky 1 px, rohy 2 px a odsazení buněk 4 × 10 px. Záhlaví používá Noto Sans 13 px (bez verzálek), podklad `--def-s` a modrou linku 2 px. Text buněk je Noto Sans s tabulkovými číslicemi, první sloupec tučný. Strojové písmo dostane jen sloupec, kde aspoň 60 % buněk tvoří kódy (bity, hex, adresy, operátory; `isCode` v `app.js`). Sudé řádky mají pozadí `--panel2`. Na mobilu se odsazení zúží a široké tabulky lze posouvat vodorovně.
- Binární sloupce v tabulkách (`grid`): bitové buňky (mono, rámeček `--line2`), tabulka jen tak široká jako obsah; má-li tabulka záporná čísla, první bit (znaménko) je podbarvený `--def`
- Srovnání A × B (2 sloupce): „zrcadlo“ – levý sloupec zarovnaný doprava, pravý doleva, mezi nimi úzký pruh (`--panel2`) se znakem × v hlavičce (jen má-li nadpis bloku „×“ nebo žádný nadpis); stejný počet bodů → páry po řádcích s linkou, a začínají-li oba body stejným „Hledisko:“, hledisko (mono, verzálky) stojí v pruhu; jiný počet bodů → sloupce nezávisle bez párování. 3+ sloupce: sloupce oddělené svislou linkou. Pod srovnáním „Srozumitelně“ serifem
- Widget: obrázek (`fig`), návod a řešení jako text, pak „▸ Vyzkoušej si“ a jediný hairline rám
- Otázky: seznam s +/–, odpovědi serifem; kartičky a kvízy mezi linkami
- Štítky: `C1…` cvičení (akcent), `P1…` přednášky (barva podle čísla), kód předmětu – mono 11 px s tenkým rámem
- Tlačítka: sekundární (průhledné s okrajem), primární `.on` (akcent); „označit jako naučené“ je textový přepínač v meta řádku

## Diagramy

- Obecné diagramy: `assets/dg.js` (DG) a třídy `.dg` v `style.css`; bez rámu a pozadí, číslovaný popisek vedle na okraji (široké pod obrázkem)
- Ve všech třech motivech mají popisky SVG kontrast alespoň 7:1 vůči obrysu pod písmem (WCAG 2.2, 1.4.6). U významových čar a obrysů kontroluj alespoň 3:1 vůči sousední ploše (1.4.11). Barvy ukázek RGB a CMY zůstávají pevné.
- `max-width` z `DG.svg(w, h, body, max)` platí – malé diagramy (strukturogramy) se nenafukují na šířku sloupce
- Abstraktní diagramy mají sjednocené silnější čáry (`.dg svg:not(.nv)`: hrany 2 px barvou `--dvs`, barevné 2.3 px, obrysy 1.4 px, kružnice 2 px)
- Vzorce: `assets/math.js`, třídy `.mx*` v `style.css`; Latin Modern Roman + Latin Modern Math (velikost 117 % kvůli menší výšce malých písmen), proměnné kurzívou, zlomky a odmocniny kreslené v CSS
- Realistické ilustrace: `assets/dg-net.js` (NET, z cvut-skripta) – kresby zařízení a předmětů (počítač, notebook, deska s čipy, RAM, disk, přístupový bod, okna aplikací, soubory, databáze, osoby, telefon); `svg` s třídou `nv`, barvy přes `s-*`/`f-*`/`t-*`/`m-*`. Používají se jen tam, kde existují reálné objekty; stav po předmětech v `TODO.md`. Čísla kroků ①②③ v kresbě mají v legendě stejnou barvu.
- Pravidlo čitelnosti: každý diagram vypráví jeden děj; pořadí kroků je očíslované přímo na kresbě a stejná čísla nese popisek. Text v diagramu ≥ 12 px, kontrast plný, šipky ukazují směr toku.

## Motion

- 120 ms ease-out jen na barvy; vysunutí mobilní navigace 160 ms transform; `prefers-reduced-motion` vypíná smooth scroll i přechody.

## Accessibility

- Kontrast textu AA v obou režimech, viditelný focus všude, cíle ≥ 24 px, typ bloku nese i symbol a text štítku, ne jen barvu.

## Changelog

- 2026-12-05 – v3 (z cvut-skripta): hustší sazba (text 15.5 px, menší mezery) a víc barvy – barva sekce v nadpisech a linkách, tintované definice, příklady a marginálie.

- 2026-12-05 – převzat redesign v2 z cvut-skripta (učebnice s okrajem, IBM Plex, grafit + rumělka, marginálie, knižní tabulky, vnořený obsah v navigaci); doplněny štítky přednášek, zdroj tématu, kvízy, týden semestru a GitHub v liště.
- 2026-12-05 – tmavý motiv ztmaven (bg 0.175 → 0.145, panely a linky o ~0.03 níž, díly ilustrací úměrně).
- 2026-12-05 – srovnání dvou sloupců jako zrcadlo se středovým pruhem a hledisky.
- 2026-12-05 – binární hodnoty v tabulkách jako bitové buňky.
