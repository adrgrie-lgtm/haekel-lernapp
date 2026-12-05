# 🧶 Häkel-Lernapp für Anfänger

Interaktive, mobile-first Web-App zum Erlernen des Häkelns – komplett auf Deutsch, kostenlos und ohne Anmeldung.

## Funktionen

- **6-Lektionen-Anfängerkurs**: Material & Fadenhaltung → Luftmaschen → feste Masche → Stäbchen → Magic Ring → erstes Projekt (Untersetzer)
- **Eingebettete Video-Tutorials** (deutschsprachige YouTube-Videos) in jeder Lektion
- **Schritt-für-Schritt-Anleitungen** mit Tipps und konkreten Übungsaufgaben
- **Fortschritts-Tracking**: Lektionen abhaken, Prozentanzeige (wird im Browser gespeichert)
- **Reihen- & Maschenzähler** mit großen Tipp-Buttons, ideal neben dem Sofa
- **Maschen-Lexikon** mit allen gängigen Abkürzungen (LM, fM, hStb, Stb, WLM, MR, zun, abn …)

## Screenshots / Vorschau

Die App ist als Single-Page-React-App aufgebaut (max. Breite 448 px, optimiert für Smartphones) und in drei Tabs unterteilt: **Kurs**, **Zähler** und **Lexikon**.

## Lokal starten

```bash
npm install
npm run dev
```

Danach im Browser öffnen: `http://localhost:5173`

## Tech Stack

- React 18 (Vite)
- Tailwind CSS (für den Schnellstart über die Play-CDN eingebunden; für Produktion empfiehlt sich die Installation als Build-Dependency)
- localStorage für Fortschritt und Zählerstände

## Projektstruktur

```
├── index.html          # Einstieg mit Tailwind-CDN
├── src/
│   ├── main.jsx        # React-Einstiegspunkt
│   └── App.jsx         # Komplette App (Kurs, Zähler, Lexikon)
├── package.json
└── vite.config.js
```

## Inhalte erweitern

Alle Lektionen, Video-IDs und Lexikon-Einträge liegen als Datenstrukturen am Anfang von `src/App.jsx` (`LESSONS`, `LEXIKON`) und lassen sich dort einfach ergänzen.
