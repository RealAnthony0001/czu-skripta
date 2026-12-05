# TODO – ČZU Skripta

## Na řadě

- Překreslení diagramů na realistické ilustrace je hotové (2026-12-05, tabulka níže). Nové diagramy s reálnými objekty kreslit rovnou přes NET (`assets/dg-net.js`).

## Překreslení diagramů (abstraktní boxy → realistické ilustrace)

Vzor: cvut-skripta (`assets/dg-net.js`, NET – kresby zařízení, terminál, soubory, složky, disky, telefon, editor kódu, osoby, okna s tabulkami; číslované kroky ①②③ přímo v obrázku a popisek na ně odkazuje; viz tabulka „Překreslení diagramů“ v `cvut-skripta/TODO.md`). Než se začne, zkopírovat `assets/dg-net.js` a jeho styly (`.nv …` a tokeny `--dv*`, `--scr*` ze `cvut-skripta/assets/style.css`) a načíst ho v `<předmět>/index.html` před `diagrams.js`.

Pravidlo: překreslovat jen tam, kde existují reálné objekty (zařízení, dokumenty, okna aplikací, lidé, budovy). Grafy, automaty, Vennovy diagramy, tabulky převodů, bity, časové osy gramatiky a schémata pojmů zůstávají abstraktní – mají už sjednocený styl čar (`.dg svg:not(.nv)`, viz `DESIGN.md`).

Náklady podle cvut-skripta (BI-MIT): ~5,5k výstupních tokenů na diagram; pracovat v dávkách po ~20–25 diagramech, každá dávka v nové session. Každá nová sada ilustrací (mimo NET) je jednorázově ~30–50k tokenů navíc. „Diagramů“ = bloky `svg` + obrázky widgetů (`fig`); „Kandidáti“ = odhad diagramů s reálnými objekty (před prací u předmětu projít a vybrat znovu).

| Předmět | Diagramů | Kandidáti (odhad) | Výstup (odhad) | Ilustrace | Stav |
|---|---|---|---|---|---|
| UPP | 61 | 13 překresleno: pevný disk (plotna, řez), optický disk s hlavou, vrstvy LCD, laserová tiskárna v řezu, tiskové hlavy, základní deska se sběrnicemi, grafická karta, topologie, hub × switch, Wi-Fi, virtuální paměť (RAM, disk), soubory (páska, disk), soubory × databáze; zbytek abstraktní | – | NET | ok |
| ZPN | 39 | 6 překresleno: právní vztah (osoby, dům, dokumenty), kalendář lhůty, stránka zákona jako list papíru, uzavření smlouvy (osoby, nabídka, podpisy), koupě nemovitosti, soustava soudů (budovy); schémata (legislativní proces, citace, orgány obce a kraje, úřady) zůstávají abstraktní | – | NET + sada dokumentů a budov (`N.sheet`, `N.sig`, `N.stamp`, `N.house`, `N.court`) | ok |
| TŘOS | 32 | 3 překresleno: komunikační proces (osoby, obálka se sdělením), směry komunikace (lidé na třech stupních), komunikace podle počtu účastníků (osoby, televize); delegování, Mintzbergovy role a organizační stupně jsou schémata pojmů – zůstávají abstraktní | – | NET (osoby) | ok |
| MLG | 32 | 0 – grafy, automaty, Hasseho a Vennovy diagramy, stromy formulí | – | abstraktní, jen sjednocený styl čar | ok (styl) |
| ALG | 23 | 1 překresleno: okno Snap! (lišta, paleta, skript z bloků, scéna se želvou, ohrada); želví obrazce, zásobník volání a xor jsou abstraktní pojmy – zůstávají | – | NET (okno) | ok |
| ANG | 64 | 2 překresleno: telefonování podle fáze hovoru (telefony), formální e-mail (okno zprávy s částmi); jídlo, networking a řemesla jsou slovníčky bez děje – zůstávají | – | NET (telefon, okno) | ok |

Výsledek: překresleno 25 diagramů (UPP 13, ZPN 6, TŘOS 3, ALG 1, ANG 2); ostatní kandidáti z odhadu se při procházení ukázali jako schémata pojmů nebo slovníčky a zůstali abstraktní.
