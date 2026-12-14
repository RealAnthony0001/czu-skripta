<div align="center">

<img src="../assets/icon.svg" width="112" height="112" alt="ČZU Skripta">

# ČZU Skripta

**Skripta pro přípravu na zkoušky na České zemědělské univerzitě.**

Statický web, který z přednášek dělá přehledná témata s diagramy, řešenými příklady a kartičkami. Obsah je česky.

![Předměty](https://img.shields.io/badge/p%C5%99edm%C4%9Bty-6-e11d48?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-bez%20buildu-3f3f46?style=flat-square&logo=javascript&logoColor=white)
![Závislosti](https://img.shields.io/badge/z%C3%A1vislosti-%C5%BE%C3%A1dn%C3%A9-3f3f46?style=flat-square)

[English](../README.md) · **Čeština**

[Funkce](#funkce) · [Předměty](#předměty) · [Snímky](#snímky) · [Jak začít](#jak-začít) · [Další](#další)

<br>

<img src="screenshots/topic.webp" width="900" alt="Stránka tématu">

</div>

## Funkce

Každý předmět je rozdělený na témata a každé téma má stejné pořadí: nejdřív to podstatné a slovníček, potom výklad, časté chyby a otázky.

| | |
| :-- | :-- |
| **Témata** | Definice, výklad a řešené příklady podle přednášek a cvičení |
| **Diagramy** | Číslované obrázky nakreslené k textu, s popiskem, jak je číst |
| **Interaktivní prvky** | Algoritmy krok za krokem, převodníky čísel, pravdivostní tabulky a další |
| **Myšlenkové mapy** | Celý předmět na jedné mapě, kterou jde přibližovat, s odkazy na témata |
| **Kartičky** | Zkoušení přímo v prohlížeči, nebo stažení předmětu do Anki |
| **Kvízy** | Otázky, které se opakují, dokud si je nezapamatuješ (právo a angličtina) |
| **Hledání** | Jedno hledání ve všech předmětech |
| **A všude** | Tmavý a světlý motiv a přehled toho, co už umíš |

## Předměty

| | |
| :-- | :-- |
| **[Algoritmizace](../subjects/alg)** | Algoritmy, strukturogramy, podmínky, funkce a Snap! |
| **[Angličtina](../subjects/ang)** | Gramatika, slovní zásoba a opakování k učebnici Lifestyle Intermediate |
| **[Matematická logika a grafy](../subjects/mlg)** | Logika, množiny a relace, grafy a konečné automaty |
| **[Teorie řízení organizačních systémů](../subjects/tros)** | Základy řízení |
| **[Úvod do principu počítačů](../subjects/upp)** | Číselné soustavy, kódování dat, hardware, operační systémy a datové struktury |
| **[Základy právních nauk](../subjects/zpn)** | Základy českého práva |

## Snímky

<table>
  <tr>
    <td width="50%"><img src="screenshots/widget.webp" alt="Interaktivní prvek"><p align="center"><b>Interaktivní prvky</b><br>Kruskalův algoritmus krok za krokem</p></td>
    <td width="50%"><img src="screenshots/diagram.webp" alt="Diagram"><p align="center"><b>Diagramy</b><br>Obrázky hned u textu, který vysvětlují</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/map.webp" alt="Myšlenková mapa"><p align="center"><b>Myšlenková mapa</b><br>Jak spolu témata souvisejí</p></td>
    <td width="50%"><img src="screenshots/cards.webp" alt="Kartičky"><p align="center"><b>Kartičky</b><br>Balíček ke každému tématu</p></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="screenshots/home.webp" width="70%" alt="Předměty"><p align="center"><b>Předměty</b><br>Tady všechno začíná</p></td>
  </tr>
</table>

## Jak začít

Nic se neinstaluje ani nesestavuje. Otevři `index.html` v prohlížeči, nebo spusť místní server, který je potřeba pro hledání napříč předměty:

```sh
python3 -m http.server                             # pak otevři http://localhost:8000
```

## Další

- [Jak přidávat předměty, témata, diagramy a interaktivní prvky](../AI.md)
- [Design systém](../DESIGN.md)
- [Co je v plánu](../TODO.md)

<div align="center">
<br>
<sub>Postaveno na čistém HTML a JavaScriptu. Vytvořeno v <a href="https://t3.codes">T3 Code</a>.</sub>
</div>
