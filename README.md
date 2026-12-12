# Code Atelier

Code Atelier vermittelt, wie man KI-generierten Code liest, nachvollzieht und überprüft. Kurze Grundlagenlektionen zu Werten, Variablen, Bedingungen, Schleifen und Funktionen schaffen das nötige Vokabular. Der Schwerpunkt liegt auf Datenfluss, Auswirkungen, Fehlerfällen, Tests und dem Prüfen von Änderungen. Jede Sprache hat 36 Lektionen in vier Abschnitten: Einstieg (14), Kernwissen (8), Laufzeit und tieferes Verständnis (8), professionelle Praxis (6).

## Sprachen

JavaScript, TypeScript, Python, Java, Rust, C#, Go und SQL.

## Oberfläche

Die Oberfläche und alle Lektionen gibt es auf Deutsch und Englisch. Die Sprachumschaltung sitzt unten in der Seitenleiste; ohne eigene Auswahl folgt die App der Browsersprache. Die Wahl bleibt im Browser gespeichert, Notizen und Lernfortschritt gelten unabhängig von der Sprache.

## Internationalisierung

- Laufzeit: [i18next](https://www.i18next.com/) mit `react-i18next`, eingerichtet in `src/i18n/config.ts`.
- Oberflächentexte: `src/locales/de.json` (Quellsprache) und `src/locales/en.json`, flach geprüft von [x18n](https://x18n.dev/).
- Lektionstexte: Deutsch steht in `src/curriculum/`; Englisch liegt als Overlay in `src/i18n/curriculum/en/`, zugeordnet über die stabile Lektions-ID. Code, IDs und Antwortindizes bleiben sprachneutral.
- Neue Oberflächentexte kommen in beide Locale-Dateien; `npm run i18n:check` meldet fehlende, ungenutzte und fehlerhafte Schlüssel. `npm run i18n:ui` öffnet die x18n-Oberfläche zum Bearbeiten.

```sh
npm run i18n:check
```

Die Lektionstexte prüfen die Playwright-Tests: Jede Lektion braucht eine englische Übersetzung mit vollständigen Feldern und ohne deutsche Resttexte.

## Lokal starten

```sh
npm install
npm run dev
```

## Prüfungen

```sh
npm run build
npm test
npm run i18n:check
```

Die Übungen trainieren Lesen, Nachvollziehen, Vorhersagen und Prüfen von Codeänderungen. Die CodeMirror-Editoren bleiben für Codebeispiele, Notizen und kleine freiwillige Änderungen verfügbar; SQL erhält SQLite-Schemavervollständigung. Entwürfe und Lernfortschritt bleiben im Browser. Der Browser führt den Lerncode nicht aus; für den lokalen Lauf sind die jeweilige Sprache und deren Werkzeuge erforderlich.

## Git-Hooks

Die i18n-Prüfung läuft nicht mehr in GitHub Actions, sondern als Pre-Commit-Hook über [husky](https://typicode.github.io/husky/). `npm install` richtet den Hook automatisch ein (`prepare` → `scripts/setup-hooks.mjs`). Nach einem frischen Klon oder wenn der Hook fehlt, reicht:

```sh
npm run hooks:setup
```

Der Hook liegt in `.husky/pre-commit` und ruft `npm run i18n:check` auf; ein fehlgeschlagener Lauf bricht den Commit ab. Umgehen lässt er sich mit `git commit --no-verify`.

## Veröffentlichen

```sh
npm run deploy
```
