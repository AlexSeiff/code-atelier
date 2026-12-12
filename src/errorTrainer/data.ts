export type ErrorExercise = {
  /** Stable identity: `${language}:${lessonId}:${n}`. */
  id: string;
  language: string;
  /** Lesson in src/curriculum whose code the snippet builds on. */
  lessonId: string;
  /** Verbatim compiler or runtime output; never translated. */
  errorText: string;
  codeLines: string[];
  /** 0-based index into codeLines. */
  culpritLine: number;
  /** The culprit line after the smallest fix; empty means: delete the line. */
  fix: string;
  explanation: string;
  hint: string;
};

/** German source; English overlays live in ./en.ts keyed by id. Two exercises per language, in lesson order. */
export const errorExercises: ErrorExercise[] = [
  {
    id: 'JavaScript:reading-errors:1',
    language: 'JavaScript',
    lessonId: 'reading-errors',
    errorText: 'Uncaught ReferenceError: Preis is not defined\n    at preis.js:3:13',
    codeLines: ['const preis = 12;', 'const menge = 3;', 'console.log(Preis * menge);'],
    culpritLine: 2,
    fix: 'console.log(preis * menge);',
    explanation: 'Deklariert ist preis mit kleinem p, gelesen wird Preis. Für JavaScript sind das zwei verschiedene Namen, und Preis existiert nicht. Passe nur die Schreibweise beim Lesen an; der Wert bleibt gleich.',
    hint: 'Die Meldung nennt den unbekannten Namen. Suche die Zeile, in der genau dieser Name gelesen wird.',
  },
  {
    id: 'JavaScript:missing-values:1',
    language: 'JavaScript',
    lessonId: 'missing-values',
    errorText: "Uncaught TypeError: Cannot read properties of undefined (reading 'length')\n    at einstellung.js:3:18",
    codeLines: ["const einstellung = { menge: 0, titel: 'Notiz' };", 'const name = einstellung.title;', 'console.log(name.length);'],
    culpritLine: 1,
    fix: 'const name = einstellung.titel;',
    explanation: 'Die Meldung zeigt auf Zeile 3, dort wird aber nur gelesen. undefined entsteht in Zeile 2: Das Objekt hat titel, gelesen wird title. Eine fehlende Eigenschaft liefert undefined, und erst der Zugriff auf length scheitert.',
    hint: 'Zeile 3 ist nur der Ort, an dem es knallt. Frag dich, woher der Wert undefined stammt.',
  },
  {
    id: 'TypeScript:typfehler-lesen:1',
    language: 'TypeScript',
    lessonId: 'typfehler-lesen',
    errorText: "lager.ts:3:1 - error TS2322: Type 'string' is not assignable to type 'number'.\n\n3 bestand = bestand + nachschub;\n  ~~~~~~~",
    codeLines: ['let bestand: number = 4;', "const nachschub = '5';", 'bestand = bestand + nachschub;', 'console.log(bestand);'],
    culpritLine: 1,
    fix: 'const nachschub = 5;',
    explanation: "nachschub ist der Text '5'. Zahl plus Text ergibt in JavaScript einen Text, und den darf bestand als number nicht aufnehmen. Gerechnet werden soll, also muss nachschub eine Zahl sein.",
    hint: 'Zeile 3 meldet nur das Ergebnis. Prüfe, welcher Operand dort ein Text ist und wo er entsteht.',
  },
  {
    id: 'TypeScript:optionale-eigenschaften:1',
    language: 'TypeScript',
    lessonId: 'optionale-eigenschaften',
    errorText: "profil.ts:3:17 - error TS18048: 'profil.spitzname' is possibly 'undefined'.\n\n3 const kuerzel = profil.spitzname.toUpperCase();\n                  ~~~~~~~~~~~~~~~~",
    codeLines: ['type Profil = { name: string; spitzname?: string };', "const profil: Profil = { name: 'Ada' };", 'const kuerzel = profil.spitzname.toUpperCase();', 'console.log(kuerzel);'],
    culpritLine: 2,
    fix: 'const kuerzel = (profil.spitzname ?? profil.name).toUpperCase();',
    explanation: 'spitzname ist optional und hat deshalb den Typ string | undefined. Zeile 3 ruft toUpperCase trotzdem direkt auf. Das Fragezeichen im Typ ist gewollt; behandle den fehlenden Fall beim Lesen, etwa mit ??.',
    hint: 'Das Fragezeichen im Typ ist Absicht. Suche die Zeile, die so tut, als sei der Wert immer da.',
  },
  {
    id: 'Python:names-and-output:1',
    language: 'Python',
    lessonId: 'names-and-output',
    errorText: 'Traceback (most recent call last):\n  File "gruss.py", line 3, in <module>\n    print(Gruss)\n          ^^^^^\nNameError: name \'Gruss\' is not defined. Did you mean: \'gruss\'?',
    codeLines: ['name = "Ada"', 'gruss = "Hallo " + name', 'print(Gruss)'],
    culpritLine: 2,
    fix: 'print(gruss)',
    explanation: 'Gebunden wird gruss, gelesen wird Gruss. Python unterscheidet Groß- und Kleinschreibung, und Python schlägt dir den passenden Namen sogar vor. Korrigiere nur den Aufruf von print.',
    hint: 'Lies die letzte Zeile des Tracebacks zuerst: Welcher Name fehlt, und wo wird er gelesen?',
  },
  {
    id: 'Python:conditional-if:1',
    language: 'Python',
    lessonId: 'conditional-if',
    errorText: '  File "lager.py", line 3\n    print(\'Bitte nachbestellen\')\n    ^^^^^\nIndentationError: expected an indented block after \'if\' statement on line 2',
    codeLines: ['stock = 2', 'if stock < 3:', "print('Bitte nachbestellen')", "print('Prüfung beendet')"],
    culpritLine: 2,
    fix: "    print('Bitte nachbestellen')",
    explanation: 'Nach dem Doppelpunkt erwartet Python einen eingerückten Block. Zeile 3 beginnt links und gehört deshalb nicht zum if. Rücke sie um vier Leerzeichen ein; Zeile 4 bleibt links, weil sie immer laufen soll.',
    hint: 'Die if-Zeile selbst ist korrekt. Welche Zeile soll zum Block gehören, und woran erkennt Python das?',
  },
  {
    id: 'Java:variable-output:1',
    language: 'Java',
    lessonId: 'variable-output',
    errorText: '|  Error:\n|  cannot find symbol\n|    symbol:   class string\n|  string gruss = "Hallo " + name;\n|  ^----^',
    codeLines: ['String name = "Ada";', 'string gruss = "Hallo " + name;', 'System.out.println(gruss);'],
    culpritLine: 1,
    fix: 'String gruss = "Hallo " + name;',
    explanation: 'Der Texttyp heißt in Java String mit großem S. Ein Typ string existiert nicht, deshalb findet Java das Symbol nicht. Zeile 1 zeigt die richtige Schreibweise.',
    hint: 'symbol: class string verrät, dass Java einen Typ sucht. Vergleiche die Typnamen in allen Zeilen.',
  },
  {
    id: 'Java:integer-values:1',
    language: 'Java',
    lessonId: 'integer-values',
    errorText: '|  Error:\n|  incompatible types: java.lang.String cannot be converted to int\n|  int hefte = "3";\n|              ^-^',
    codeLines: ['int stifte = 5;', 'int hefte = "3";', 'int summe = stifte + hefte;', 'System.out.println(summe);'],
    culpritLine: 1,
    fix: 'int hefte = 3;',
    explanation: 'hefte ist als int deklariert, bekommt aber den Text "3". Java wandelt Text nicht stillschweigend in eine Zahl um. Lass die Anführungszeichen weg, dann ist 3 eine ganze Zahl.',
    hint: 'Gesucht ist ein Wert, der nicht zu seinem Typ passt. Achte auf Anführungszeichen.',
  },
  {
    id: 'Rust:ownership-weitergeben:1',
    language: 'Rust',
    lessonId: 'ownership-weitergeben',
    errorText: 'error[E0382]: borrow of moved value: `original`\n --> src/main.rs:4:20\n  |\n2 |     let original = String::from("Notiz");\n  |         -------- move occurs because `original` has type `String`, which does not implement the `Copy` trait\n3 |     let archiv = original;\n  |                  -------- value moved here\n4 |     println!("{}", original);\n  |                    ^^^^^^^^ value borrowed here after move',
    codeLines: ['fn main() {', '    let original = String::from("Notiz");', '    let archiv = original;', '    println!("{}", original);', '}'],
    culpritLine: 3,
    fix: '    println!("{}", archiv);',
    explanation: 'Zeile 3 verschiebt den String nach archiv; das ist ein gewollter Move. Danach darf original nicht mehr gelesen werden, Zeile 4 tut es trotzdem. Gib den Wert über seinen neuen Besitzer archiv aus.',
    hint: 'Der Move in Zeile 3 ist Absicht. Suche die Zeile, die danach noch den alten Namen benutzt.',
  },
  {
    id: 'Rust:veraenderbar-ausleihen:1',
    language: 'Rust',
    lessonId: 'veraenderbar-ausleihen',
    errorText: 'error[E0596]: cannot borrow `gruss` as mutable, as it is not declared as mutable\n --> src/main.rs:7:13\n  |\n7 |     betonen(&mut gruss);\n  |             ^^^^^^^^^^ cannot borrow as mutable\n  |\nhelp: consider changing this to be mutable\n  |\n6 |     let mut gruss = String::from("Hallo");\n  |         +++',
    codeLines: ['fn betonen(text: &mut String) {', '    text.push_str("!");', '}', '', 'fn main() {', '    let gruss = String::from("Hallo");', '    betonen(&mut gruss);', '    println!("{}", gruss);', '}'],
    culpritLine: 5,
    fix: '    let mut gruss = String::from("Hallo");',
    explanation: 'Der Aufruf in Zeile 7 ist richtig: betonen braucht eine veränderbare Ausleihe. Verändert werden darf aber nur eine Variable, die mit mut angelegt wurde. Die Ursache steckt also in der Deklaration in Zeile 6; der help-Abschnitt zeigt genau diese Korrektur.',
    hint: 'Rust meldet die Ausleihe, schlägt die Korrektur aber an anderer Stelle vor. Lies den help-Abschnitt.',
  },
  {
    id: 'C#:variables-output:1',
    language: 'C#',
    lessonId: 'variables-output',
    errorText: 'Program.cs(2,32): error CS1002: ; expected',
    codeLines: ['string name = "Ada";', 'string gruss = "Hallo, " + name', 'System.Console.WriteLine(gruss);'],
    culpritLine: 1,
    fix: 'string gruss = "Hallo, " + name;',
    explanation: 'In C# beendet ein Semikolon jede Anweisung. Am Ende von Zeile 2 fehlt es, deshalb meldet der Compiler Zeile 2, Spalte 32: direkt hinter name.',
    hint: 'Die Angabe (2,32) bedeutet Zeile 2, Spalte 32. Was steht in Zeile 1 und 3 am Ende, was in Zeile 2 nicht?',
  },
  {
    id: 'C#:nullable-values:1',
    language: 'C#',
    lessonId: 'nullable-values',
    errorText: 'Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.\n   at Program.<Main>$(String[] args) in Program.cs:line 4',
    codeLines: ['string? destination = null;', 'string label = destination ?? "Noch offen";', 'System.Console.WriteLine(label);', 'System.Console.WriteLine(destination.Length);'],
    culpritLine: 3,
    fix: 'System.Console.WriteLine(destination?.Length ?? 0);',
    explanation: 'destination ist absichtlich null. Zeile 2 behandelt das mit ?? korrekt, Zeile 4 greift aber ohne Prüfung auf Length zu. Mit ?. und einem Ersatzwert bleibt der fehlende Wert sichtbar, ohne abzustürzen.',
    hint: 'null in Zeile 1 ist gewollt. Suche den Zugriff auf ein Mitglied, der nicht mit null rechnet.',
  },
  {
    id: 'Go:go-compile-errors:1',
    language: 'Go',
    lessonId: 'go-compile-errors',
    errorText: '# command-line-arguments\n./main.go:6:2: declared and not used: name\n./main.go:7:14: undefined: Name',
    codeLines: ['package main', '', 'import "fmt"', '', 'func main() {', '\tname := "Ada"', '\tfmt.Println(Name)', '}'],
    culpritLine: 6,
    fix: '\tfmt.Println(name)',
    explanation: 'Beide Meldungen haben dieselbe Ursache: Zeile 7 liest Name statt name. Deshalb ist Name unbekannt, und name bleibt unbenutzt. Korrigierst du Zeile 7, verschwinden beide Fehler.',
    hint: 'Die erste Meldung ist eine Folge der zweiten. Prüfe, welche Zeile einen Namen liest, den es nicht gibt.',
  },
  {
    id: 'Go:go-compile-errors:2',
    language: 'Go',
    lessonId: 'go-compile-errors',
    errorText: '# command-line-arguments\n./main.go:5:2: "strings" imported and not used',
    codeLines: ['package main', '', 'import (', '\t"fmt"', '\t"strings"', ')', '', 'func main() {', '\tfmt.Println("Ada")', '}'],
    culpritLine: 4,
    fix: '',
    explanation: 'Go lässt keine unbenutzten Importe zu. strings wird importiert, aber nirgends verwendet. Die kleinste Korrektur ist, Zeile 5 zu löschen.',
    hint: 'Lies Datei und Zeile in der Meldung: main.go:5:2 zeigt direkt auf die Stelle.',
  },
  {
    id: 'SQL:select-table-columns:1',
    language: 'SQL',
    lessonId: 'select-table-columns',
    errorText: 'Parse error: near "FROM": syntax error',
    codeLines: ['CREATE TABLE personen (name TEXT, alter_jahre INTEGER);', "INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);", 'SELECT name, alter_jahre,', 'FROM personen;'],
    culpritLine: 2,
    fix: 'SELECT name, alter_jahre',
    explanation: 'Nach dem Komma erwartet SQLite eine weitere Spalte, findet aber FROM. Die Meldung nennt das Wort, an dem das Lesen scheitert; die Ursache ist das überzählige Komma am Ende von Zeile 3.',
    hint: '"near FROM" heißt: Direkt vor FROM passt etwas nicht. Schau dir das Ende der vorherigen Zeile an.',
  },
  {
    id: 'SQL:where-equality:1',
    language: 'SQL',
    lessonId: 'where-equality',
    errorText: 'Parse error: no such column: offen',
    codeLines: ['CREATE TABLE aufgaben (titel TEXT, status TEXT);', "INSERT INTO aufgaben VALUES ('Lesen', 'offen'), ('Üben', 'fertig');", 'SELECT titel FROM aufgaben', 'WHERE status = offen;'],
    culpritLine: 3,
    fix: "WHERE status = 'offen';",
    explanation: "Ohne Anführungszeichen liest SQL offen als Spaltennamen, und eine solche Spalte gibt es nicht. Gemeint ist der Text 'offen', also gehört er in einfache Anführungszeichen.",
    hint: 'SQLite hält offen für eine Spalte. Wo steht offen ohne Anführungszeichen?',
  },
];

export function exercisesFor(language: string, exercises = errorExercises) {
  return exercises.filter(exercise => exercise.language === language);
}
