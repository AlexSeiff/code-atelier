import type { TraceScript } from './types';

/**
 * German trace scripts, keyed `${language}:${lessonId}`.
 * Every `line` points at a line of the lesson's `code` (0-based); tests/trace.spec.ts
 * checks that each `focus` text really appears in that line, in German and English.
 */
export const traceScripts: Record<string, TraceScript> = {
  // ── Schleifen ────────────────────────────────────────────────
  'JavaScript:for-loop': {
    title: 'Die Schleife Runde für Runde',
    steps: [
      { line: 0, state: "namen = ['Ada', 'Grace']", caption: 'Die Liste namen entsteht mit zwei Einträgen.' },
      { line: 1, focus: 'let i = 0', iteration: 0, state: 'i = 0 · 0 < 2 → true', caption: 'Die Schleife startet mit i = 0. Die Bedingung i < namen.length ist wahr.' },
      { line: 2, iteration: 0, state: "namen[0] = 'Ada'", output: 'Ada', caption: 'Der Rumpf liest namen[0] und gibt Ada aus.' },
      { line: 1, focus: 'i = i + 1', iteration: 1, state: 'i = 1 · 1 < 2 → true', caption: 'i steigt um 1. Die Bedingung ist noch wahr.' },
      { line: 2, iteration: 1, state: "namen[1] = 'Grace'", output: 'Ada\nGrace', caption: 'Derselbe Rumpf läuft erneut, jetzt mit namen[1].' },
      { line: 1, focus: 'i < namen.length', iteration: 2, state: 'i = 2 · 2 < 2 → false', caption: 'Bei i = 2 ist die Bedingung falsch. Die Schleife endet.' },
      { line: 3, state: 'Schleife beendet', output: 'Ada\nGrace', caption: 'Nach der schließenden Klammer geht es weiter.' },
    ],
  },
  'TypeScript:liste-durchlaufen': {
    title: 'Die Summe wächst Runde für Runde',
    steps: [
      { line: 1, state: 'mengen = [2, 4, 1] · summe = 0', caption: 'summe startet bei 0, bevor die Schleife beginnt.' },
      { line: 2, iteration: 0, state: 'menge = 2', caption: 'Erste Runde: menge erhält den ersten Eintrag.' },
      { line: 3, iteration: 0, state: 'summe = 0 + 2 = 2', caption: 'Der Rumpf addiert menge zu summe.' },
      { line: 2, iteration: 1, state: 'menge = 4', caption: 'Zweite Runde: menge erhält den nächsten Eintrag.' },
      { line: 3, iteration: 1, state: 'summe = 2 + 4 = 6', caption: 'summe behält den alten Wert und wächst weiter.' },
      { line: 2, iteration: 2, state: 'menge = 1', caption: 'Dritte und letzte Runde.' },
      { line: 3, iteration: 2, state: 'summe = 6 + 1 = 7', caption: 'Danach gibt es keinen Eintrag mehr. Die Schleife endet.' },
      { line: 5, state: 'summe = 7', output: '7', caption: 'Erst nach der Schleife wird summe ausgegeben.' },
    ],
  },
  'Python:for-loops': {
    title: 'Die Schleife Runde für Runde',
    steps: [
      { line: 0, state: "names = ['Ada', 'Lina']", caption: 'Die Liste names entsteht mit zwei Einträgen.' },
      { line: 1, iteration: 0, state: "name = 'Ada'", caption: 'Erste Runde: name erhält den ersten Eintrag.' },
      { line: 2, iteration: 0, state: "'Hallo ' + 'Ada'", output: 'Hallo Ada', caption: 'Der eingerückte Rumpf gibt den Gruß aus.' },
      { line: 1, iteration: 1, state: "name = 'Lina'", caption: 'Zweite Runde: name erhält den nächsten Eintrag.' },
      { line: 2, iteration: 1, state: "'Hallo ' + 'Lina'", output: 'Hallo Ada\nHallo Lina', caption: 'Derselbe Rumpf läuft mit dem neuen Wert.' },
      { line: 1, state: 'keine Einträge mehr', output: 'Hallo Ada\nHallo Lina', caption: 'Die Liste ist durchlaufen. Die Schleife endet.' },
    ],
  },
  'Java:loops': {
    title: 'Die Summe wächst Runde für Runde',
    steps: [
      { line: 1, state: 'mengen = {2, 4, 3} · summe = 0', caption: 'summe startet bei 0, bevor die Schleife beginnt.' },
      { line: 2, iteration: 0, state: 'menge = 2', caption: 'Erste Runde: menge erhält den ersten Eintrag.' },
      { line: 3, iteration: 0, state: 'summe = 0 + 2 = 2', caption: 'Der Rumpf addiert menge zu summe.' },
      { line: 2, iteration: 1, state: 'menge = 4', caption: 'Zweite Runde: menge erhält den nächsten Eintrag.' },
      { line: 3, iteration: 1, state: 'summe = 2 + 4 = 6', caption: 'summe behält den alten Wert und wächst weiter.' },
      { line: 2, iteration: 2, state: 'menge = 3', caption: 'Dritte und letzte Runde.' },
      { line: 3, iteration: 2, state: 'summe = 6 + 3 = 9', caption: 'Danach gibt es keinen Eintrag mehr. Die Schleife endet.' },
      { line: 5, state: 'summe = 9', output: '9', caption: 'Erst nach der Schleife wird summe ausgegeben.' },
    ],
  },
  'C#:foreach': {
    title: 'Die Schleife Runde für Runde',
    steps: [
      { line: 0, state: 'names = { "Ada", "Sam" }', caption: 'Das Array names entsteht mit zwei Einträgen.' },
      { line: 1, iteration: 0, state: 'name = "Ada"', caption: 'Erste Runde: name erhält den ersten Eintrag.' },
      { line: 3, iteration: 0, state: '$"Hallo {name}!" → Hallo Ada!', output: 'Hallo Ada!', caption: 'Der Rumpf setzt name in den Text ein und gibt ihn aus.' },
      { line: 1, iteration: 1, state: 'name = "Sam"', caption: 'Zweite Runde: name erhält den nächsten Eintrag.' },
      { line: 3, iteration: 1, state: '$"Hallo {name}!" → Hallo Sam!', output: 'Hallo Ada!\nHallo Sam!', caption: 'Derselbe Rumpf läuft mit dem neuen Wert.' },
      { line: 1, state: 'keine Einträge mehr', output: 'Hallo Ada!\nHallo Sam!', caption: 'Das Array ist durchlaufen. Die Schleife endet.' },
    ],
  },
  'Go:go-for-loop': {
    title: 'Die Schleife Runde für Runde',
    steps: [
      { line: 5, state: 'preise = [3 5 8]', caption: 'Der Slice preise entsteht mit drei Einträgen.' },
      { line: 6, focus: 'i := 0', iteration: 0, state: 'i = 0 · 0 < 3 → true', caption: 'Die Schleife startet mit i = 0. Die Bedingung ist wahr.' },
      { line: 7, iteration: 0, state: 'preise[0] = 3', output: '3', caption: 'Der Rumpf gibt preise[0] aus.' },
      { line: 6, focus: 'i++', iteration: 1, state: 'i = 1 · 1 < 3 → true', caption: 'i++ erhöht i um 1. Die Bedingung ist noch wahr.' },
      { line: 7, iteration: 1, state: 'preise[1] = 5', output: '3\n5', caption: 'Derselbe Rumpf läuft mit dem nächsten Index.' },
      { line: 6, focus: 'i++', iteration: 2, state: 'i = 2 · 2 < 3 → true', caption: 'i ist jetzt 2. Eine Runde fehlt noch.' },
      { line: 7, iteration: 2, state: 'preise[2] = 8', output: '3\n5\n8', caption: 'Der letzte Eintrag wird ausgegeben.' },
      { line: 6, focus: 'i < len(preise)', iteration: 3, state: 'i = 3 · 3 < 3 → false', caption: 'Bei i = 3 ist die Bedingung falsch. Die Schleife endet.' },
    ],
  },
  'Rust:for-wiederholen': {
    title: 'Die Schleife Runde für Runde',
    steps: [
      { line: 1, state: 'namen = ["Ada", "Mira", "Sam"]', caption: 'Das Array namen entsteht mit drei Einträgen.' },
      { line: 2, iteration: 0, state: 'name = "Ada"', caption: 'Erste Runde: name erhält den ersten Eintrag.' },
      { line: 3, iteration: 0, state: 'Hallo {} ← "Ada"', output: 'Hallo Ada', caption: 'println! setzt name an die Stelle von {}.' },
      { line: 2, iteration: 1, state: 'name = "Mira"', caption: 'Zweite Runde: name erhält den nächsten Eintrag.' },
      { line: 3, iteration: 1, state: 'Hallo {} ← "Mira"', output: 'Hallo Ada\nHallo Mira', caption: 'Derselbe Rumpf läuft mit dem neuen Wert.' },
      { line: 2, iteration: 2, state: 'name = "Sam"', caption: 'Dritte und letzte Runde.' },
      { line: 3, iteration: 2, state: 'Hallo {} ← "Sam"', output: 'Hallo Ada\nHallo Mira\nHallo Sam', caption: 'Danach gibt es keinen Eintrag mehr.' },
      { line: 4, state: 'Schleife beendet', output: 'Hallo Ada\nHallo Mira\nHallo Sam', caption: 'Nach der schließenden Klammer endet die Schleife.' },
    ],
  },

  // ── Bedingungen ──────────────────────────────────────────────
  'JavaScript:else-alternative': {
    title: 'Welcher Zweig läuft?',
    steps: [
      { line: 0, state: 'alter = 18', caption: 'alter erhält den Wert 18.' },
      { line: 1, focus: 'alter >= 18', state: '18 >= 18 → true', caption: 'Die Bedingung ist wahr, also wird der if-Zweig gewählt.' },
      { line: 2, skip: [4], state: 'if-Zweig läuft', output: 'Volljährig', caption: 'Nur der gewählte Zweig läuft. Der else-Zweig wird übersprungen.' },
      { line: 5, skip: [4], state: 'else-Zweig übersprungen', output: 'Volljährig', caption: 'Nach der Klammer geht es unterhalb weiter.' },
    ],
  },
  'TypeScript:mit-if-entscheiden': {
    title: 'Welcher Zweig läuft?',
    steps: [
      { line: 0, state: 'plaetze = 2', caption: 'plaetze erhält den Wert 2.' },
      { line: 1, focus: 'plaetze > 0', state: '2 > 0 → true', caption: 'Die Bedingung ist wahr, also wird der if-Zweig gewählt.' },
      { line: 2, skip: [4], state: 'if-Zweig läuft', output: 'Platz frei', caption: 'Nur der gewählte Zweig läuft. Der else-Zweig wird übersprungen.' },
      { line: 5, skip: [4], state: 'else-Zweig übersprungen', output: 'Platz frei', caption: 'Nach der Klammer geht es unterhalb weiter.' },
    ],
  },
  'Python:conditional-else': {
    title: 'Welcher Zweig läuft?',
    steps: [
      { line: 0, state: 'stock = 0', caption: 'stock erhält den Wert 0.' },
      { line: 1, focus: 'stock > 0', state: '0 > 0 → False', caption: 'Die Bedingung ist falsch. Der eingerückte if-Block wird übersprungen.' },
      { line: 3, skip: [2], state: 'else greift', caption: 'Weil if nicht zutraf, springt Python zu else.' },
      { line: 4, skip: [2], state: 'else-Zweig läuft', output: 'Ausverkauft', caption: 'Nur der else-Zweig gibt etwas aus.' },
    ],
  },
  'Java:else-alternative': {
    title: 'Welcher Zweig läuft?',
    steps: [
      { line: 0, state: 'plaetze = 2', caption: 'plaetze erhält den Wert 2.' },
      { line: 1, focus: 'plaetze > 0', state: '2 > 0 → true', caption: 'Die Bedingung ist wahr, also wird der if-Zweig gewählt.' },
      { line: 2, skip: [4], state: 'if-Zweig läuft', output: 'Anmeldung möglich', caption: 'Nur der gewählte Zweig läuft. Der else-Zweig wird übersprungen.' },
      { line: 5, skip: [4], state: 'else-Zweig übersprungen', output: 'Anmeldung möglich', caption: 'Nach der Klammer geht es unterhalb weiter.' },
    ],
  },
  'C#:conditional-else': {
    title: 'Welcher Zweig läuft?',
    steps: [
      { line: 0, state: 'seats = 0', caption: 'seats erhält den Wert 0.' },
      { line: 1, focus: 'seats > 0', state: '0 > 0 → false', caption: 'Die Bedingung ist falsch. Der if-Block wird übersprungen.' },
      { line: 5, skip: [3], state: 'else greift', caption: 'Weil if nicht zutraf, geht es bei else weiter.' },
      { line: 7, skip: [3], state: 'else-Zweig läuft', output: 'Ausgebucht.', caption: 'Nur der else-Zweig gibt etwas aus.' },
    ],
  },
  'Go:go-if-else': {
    title: 'Welcher Zweig läuft?',
    steps: [
      { line: 5, state: 'punkte = 49', caption: 'punkte erhält den Wert 49.' },
      { line: 6, focus: 'punkte >= 50', state: '49 >= 50 → false', caption: 'Die Bedingung ist falsch. Der if-Block wird übersprungen.' },
      { line: 8, skip: [7], state: 'else greift', caption: 'Weil if nicht zutraf, geht es bei else weiter.' },
      { line: 9, skip: [7], state: 'else-Zweig läuft', output: 'Weiter üben', caption: 'Nur der else-Zweig gibt etwas aus.' },
    ],
  },
  'Rust:alternative-else': {
    title: 'Welcher Zweig läuft?',
    steps: [
      { line: 1, state: 'plaetze = 0', caption: 'plaetze erhält den Wert 0.' },
      { line: 2, focus: 'plaetze > 0', state: '0 > 0 → false', caption: 'Die Bedingung ist falsch. Der if-Block wird übersprungen.' },
      { line: 4, skip: [3], state: 'else greift', caption: 'Weil if nicht zutraf, geht es bei else weiter.' },
      { line: 5, skip: [3], state: 'else-Zweig läuft', output: 'Ausgebucht', caption: 'Nur der else-Zweig gibt etwas aus.' },
    ],
  },

  // ── Funktionsaufrufe ─────────────────────────────────────────
  'JavaScript:parameters-return': {
    title: 'Argument → Parameter → Rückgabe',
    steps: [
      { line: 0, state: 'verdoppeln ist definiert', caption: 'Die Funktion wird nur definiert. Noch läuft ihr Rumpf nicht.' },
      { line: 3, focus: 'verdoppeln(4)', state: 'Argument: 4', caption: 'Der Aufruf übergibt das Argument 4.' },
      { line: 0, focus: 'zahl', state: 'Parameter zahl = 4', caption: 'Der Parameter zahl übernimmt den Wert 4.' },
      { line: 1, focus: 'return zahl * 2', state: '4 * 2 = 8 → Rückgabe 8', caption: 'return schickt 8 an die Aufrufstelle zurück.' },
      { line: 3, focus: 'const ergebnis', state: 'ergebnis = 8', caption: 'Der Rückgabewert landet in ergebnis.' },
      { line: 4, state: 'ergebnis = 8', output: '8', caption: 'console.log zeigt den gespeicherten Wert.' },
    ],
  },
  'TypeScript:parameter-und-rueckgabe': {
    title: 'Argument → Parameter → Rückgabe',
    steps: [
      { line: 0, state: 'verdoppeln ist definiert', caption: 'Die Funktion wird nur definiert. Noch läuft ihr Rumpf nicht.' },
      { line: 4, focus: 'verdoppeln(4)', state: 'Argument: 4', caption: 'Der Aufruf übergibt das Argument 4.' },
      { line: 0, focus: 'wert: number', state: 'Parameter wert = 4', caption: 'Der Parameter wert übernimmt den Wert 4. Der Typ number passt.' },
      { line: 1, focus: 'return wert * 2', state: '4 * 2 = 8 → Rückgabe 8', caption: 'return schickt 8 an die Aufrufstelle zurück.' },
      { line: 4, focus: 'const ergebnis', state: 'ergebnis = 8', caption: 'Der Rückgabewert landet in ergebnis.' },
      { line: 5, state: 'ergebnis = 8', output: '8', caption: 'console.log zeigt den gespeicherten Wert.' },
    ],
  },
  'Python:parameters-and-return': {
    title: 'Argument → Parameter → Rückgabe',
    steps: [
      { line: 0, state: 'double ist definiert', caption: 'def definiert die Funktion nur. Noch läuft ihr Rumpf nicht.' },
      { line: 3, focus: 'double(4)', state: 'Argument: 4', caption: 'Der Aufruf übergibt das Argument 4.' },
      { line: 0, focus: 'number', state: 'Parameter number = 4', caption: 'Der Parameter number übernimmt den Wert 4.' },
      { line: 1, focus: 'return number * 2', state: '4 * 2 = 8 → Rückgabe 8', caption: 'return schickt 8 an die Aufrufstelle zurück.' },
      { line: 3, focus: 'result', state: 'result = 8', caption: 'Der Rückgabewert landet in result.' },
      { line: 4, state: 'result = 8', output: '8', caption: 'print zeigt den gespeicherten Wert.' },
    ],
  },
  'Java:parameters-return': {
    title: 'Argument → Parameter → Rückgabe',
    steps: [
      { line: 0, state: 'verdoppeln ist definiert', caption: 'Die Methode wird nur definiert. Noch läuft ihr Rumpf nicht.' },
      { line: 3, focus: 'verdoppeln(4)', state: 'Argument: 4', caption: 'Der Aufruf übergibt das Argument 4.' },
      { line: 0, focus: 'int zahl', state: 'Parameter zahl = 4', caption: 'Der Parameter zahl übernimmt den Wert 4.' },
      { line: 1, focus: 'return zahl * 2', state: '4 * 2 = 8 → Rückgabe 8', caption: 'return schickt 8 an die Aufrufstelle zurück.' },
      { line: 3, focus: 'int ergebnis', state: 'ergebnis = 8', caption: 'Der Rückgabewert landet in ergebnis.' },
      { line: 4, state: 'ergebnis = 8', output: '8', caption: 'println zeigt den gespeicherten Wert.' },
    ],
  },
  'C#:parameters-return-values': {
    title: 'Argument → Parameter → Rückgabe',
    steps: [
      { line: 0, focus: 'Add(3, 4)', state: 'Argumente: 3, 4', caption: 'Der Aufruf übergibt zwei Argumente. Die lokale Funktion darf weiter unten stehen.' },
      { line: 3, focus: 'int left, int right', state: 'left = 3 · right = 4', caption: 'Die Parameter übernehmen die Werte in derselben Reihenfolge.' },
      { line: 5, focus: 'return left + right', state: '3 + 4 = 7 → Rückgabe 7', caption: 'return schickt 7 an die Aufrufstelle zurück.' },
      { line: 0, focus: 'int total', state: 'total = 7', caption: 'Der Rückgabewert landet in total.' },
      { line: 1, state: 'total = 7', output: '7', caption: 'WriteLine zeigt den gespeicherten Wert.' },
    ],
  },
  'Go:go-functions-2': {
    title: 'Argument → Parameter → Rückgabe',
    steps: [
      { line: 8, state: 'main startet', caption: 'Das Programm beginnt in main. brutto ist nur definiert.' },
      { line: 9, focus: 'brutto(100)', state: 'Argument: 100', caption: 'Der Aufruf übergibt das Argument 100.' },
      { line: 4, focus: 'netto float64', state: 'Parameter netto = 100', caption: 'Der Parameter netto übernimmt den Wert 100.' },
      { line: 5, focus: 'return netto * 1.19', state: '100 * 1.19 = 119 → Rückgabe 119', caption: 'return schickt 119 an die Aufrufstelle zurück.' },
      { line: 9, focus: 'fmt.Println', state: 'fmt.Println(119)', output: '119', caption: 'Der Rückgabewert steht jetzt in fmt.Println und wird ausgegeben.' },
    ],
  },
  'Rust:parameter-rueckgabe': {
    title: 'Argument → Parameter → Rückgabe',
    steps: [
      { line: 4, state: 'main startet', caption: 'Das Programm beginnt in main. doppelt ist nur definiert.' },
      { line: 5, focus: 'doppelt(4)', state: 'Argument: 4', caption: 'Der Aufruf übergibt das Argument 4.' },
      { line: 0, focus: 'zahl: i32', state: 'Parameter zahl = 4', caption: 'Der Parameter zahl übernimmt den Wert 4.' },
      { line: 1, focus: 'zahl * 2', state: '4 * 2 = 8 → Rückgabe 8', caption: 'Der letzte Ausdruck ohne Semikolon ist der Rückgabewert.' },
      { line: 5, focus: 'let ergebnis', state: 'ergebnis = 8', caption: 'Der Rückgabewert landet in ergebnis.' },
      { line: 6, state: 'ergebnis = 8', output: '8', caption: 'println! zeigt den gespeicherten Wert.' },
    ],
  },

  // ── SQL: Auswertungsreihenfolge ──────────────────────────────
  'SQL:where-equality': {
    title: 'In welcher Reihenfolge wertet SQL aus?',
    phases: ['FROM', 'WHERE', 'SELECT'],
    steps: [
      { line: 0, state: 'aufgaben (titel, status) – leer', caption: 'CREATE TABLE legt die leere Tabelle an.' },
      { line: 1, state: 'Lesen/offen · Üben/fertig · Planen/offen', caption: 'INSERT füllt drei Zeilen ein.' },
      { line: 2, phase: 'FROM', focus: 'FROM aufgaben', state: 'Lesen/offen · Üben/fertig · Planen/offen', caption: 'Zuerst liest die Datenbank FROM: alle Zeilen aus aufgaben.' },
      { line: 2, phase: 'WHERE', focus: "WHERE status = 'offen'", state: 'Lesen/offen · Planen/offen', caption: 'WHERE behält nur Zeilen mit status gleich offen. Üben fällt weg.' },
      { line: 2, phase: 'SELECT', focus: 'SELECT titel', state: 'titel: Lesen · Planen', output: 'titel\nLesen\nPlanen', caption: 'Erst jetzt wählt SELECT die Spalte titel, obwohl SELECT vorne steht.' },
    ],
  },
  'SQL:order-results': {
    title: 'In welcher Reihenfolge wertet SQL aus?',
    phases: ['FROM', 'SELECT', 'ORDER BY'],
    steps: [
      { line: 1, state: 'Lin 8 · Ada 12 · Mira 8', caption: 'INSERT füllt drei Zeilen ein, in dieser Reihenfolge.' },
      { line: 2, phase: 'FROM', focus: 'FROM punkte', state: 'Lin 8 · Ada 12 · Mira 8', caption: 'FROM liest alle Zeilen aus punkte. Eine Reihenfolge ist nicht garantiert.' },
      { line: 2, phase: 'SELECT', focus: 'SELECT name, wert', state: 'Spalten: name, wert', caption: 'SELECT legt die Spalten des Ergebnisses fest.' },
      { line: 2, phase: 'ORDER BY', focus: 'wert DESC', state: 'Ada 12 · Lin 8 / Mira 8', caption: 'ORDER BY sortiert zuerst nach wert absteigend. Lin und Mira haben beide 8.' },
      { line: 2, phase: 'ORDER BY', focus: 'name ASC', state: 'Ada 12 · Lin 8 · Mira 8', output: 'Ada 12\nLin 8\nMira 8', caption: 'Bei Gleichstand entscheidet name aufsteigend: Lin vor Mira.' },
    ],
  },
  'SQL:limit-results': {
    title: 'In welcher Reihenfolge wertet SQL aus?',
    phases: ['FROM', 'SELECT', 'ORDER BY', 'LIMIT'],
    steps: [
      { line: 1, state: 'Lin 8 · Ada 12 · Mira 10', caption: 'INSERT füllt drei Zeilen ein.' },
      { line: 2, phase: 'FROM', focus: 'FROM punkte', state: 'Lin 8 · Ada 12 · Mira 10', caption: 'FROM liest alle Zeilen aus punkte.' },
      { line: 2, phase: 'SELECT', focus: 'SELECT name, wert', state: 'Spalten: name, wert', caption: 'SELECT legt die Spalten des Ergebnisses fest.' },
      { line: 2, phase: 'ORDER BY', focus: 'ORDER BY wert DESC, name', state: 'Ada 12 · Mira 10 · Lin 8', caption: 'ORDER BY sortiert nach wert absteigend.' },
      { line: 2, phase: 'LIMIT', focus: 'LIMIT 2', state: 'Ada 12 · Mira 10', output: 'Ada 12\nMira 10', caption: 'LIMIT kommt zuletzt und behält die ersten zwei sortierten Zeilen.' },
    ],
  },
};
