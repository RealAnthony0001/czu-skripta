<div align="center">

<img src="assets/icon.svg" width="112" height="112" alt="ČZU Skripta">

# ČZU Skripta

**Study notes for exams at the Czech University of Life Sciences.**

A static website that turns lectures into clear topics with diagrams, worked examples and flashcards. The content is in Czech.

![Subjects](https://img.shields.io/badge/subjects-6-e11d48?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-no%20build-3f3f46?style=flat-square&logo=javascript&logoColor=white)
![Dependencies](https://img.shields.io/badge/dependencies-none-3f3f46?style=flat-square)

**English** · [Čeština](docs/README.cs.md)

[Features](#features) · [Subjects](#subjects) · [Screenshots](#screenshots) · [Getting started](#getting-started) · [More](#more)

<br>

<img src="docs/screenshots/topic.webp" width="900" alt="A topic page">

</div>

## Features

Each subject is split into topics, and each topic follows the same order: the essentials and a glossary first, then the explanation, common mistakes and questions.

| | |
| :-- | :-- |
| **Topics** | Definitions, explanations and worked examples, based on the lectures and seminars |
| **Diagrams** | Numbered figures drawn for the text, with a caption that says how to read them |
| **Interactive widgets** | Algorithms step by step, number converters, truth tables and more |
| **Mind maps** | The whole subject on one zoomable map, with links to the topics |
| **Flashcards** | Practice in the browser, or download a subject for Anki |
| **Quizzes** | Questions that repeat until you remember them, in Law and English |
| **Search** | One search across every subject |
| **And everywhere** | Dark and light themes, and a record of what you have learned |

## Subjects

| | |
| :-- | :-- |
| **[Algoritmizace](subjects/alg)** | Algorithms, structograms, conditions, functions and Snap! |
| **[Angličtina](subjects/ang)** | Grammar, vocabulary and reviews for Lifestyle Intermediate |
| **[Matematická logika a grafy](subjects/mlg)** | Logic, sets and relations, graphs and finite automata |
| **[Teorie řízení organizačních systémů](subjects/tros)** | Basics of management |
| **[Úvod do principu počítačů](subjects/upp)** | Number systems, data encoding, hardware, operating systems and data structures |
| **[Základy právních nauk](subjects/zpn)** | Basics of Czech law |

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/widget.webp" alt="Interactive widget"><p align="center"><b>Interactive widgets</b><br>Kruskal's algorithm, one step at a time</p></td>
    <td width="50%"><img src="docs/screenshots/diagram.webp" alt="Diagram"><p align="center"><b>Diagrams</b><br>Figures next to the text they explain</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/map.webp" alt="Mind map"><p align="center"><b>Mind map</b><br>How the topics fit together</p></td>
    <td width="50%"><img src="docs/screenshots/cards.webp" alt="Flashcards"><p align="center"><b>Flashcards</b><br>A deck for every topic</p></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="docs/screenshots/home.webp" width="70%" alt="Subjects"><p align="center"><b>Subjects</b><br>Everything starts here</p></td>
  </tr>
</table>

## Getting started

There is nothing to install or build. Open `index.html` in a browser, or run a local server, which search across subjects needs:

```sh
python3 -m http.server                             # then open http://localhost:8000
```

## More

- [Adding subjects, topics, diagrams and widgets](AI.md) (in Czech)
- [Design system](DESIGN.md) (in Czech)
- [What is planned](TODO.md) (in Czech)

<div align="center">
<br>
<sub>Built with plain HTML and JavaScript. Created in <a href="https://t3.codes">T3 Code</a>.</sub>
</div>
