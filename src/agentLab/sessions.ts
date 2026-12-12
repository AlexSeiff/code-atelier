/**
 * Fictional coding-agent sessions. German is the source language; the English
 * overlay in ./en.ts replaces the prose per session and step id. Tool names,
 * commands and terminal output stay verbatim in every locale.
 */
export type CheckQuestion = {
  question: string;
  choices: [string, string, string];
  answer: 0 | 1 | 2;
  feedback: [string, string, string];
};

export type SessionStep = {
  id: string;
  tool: 'read_file' | 'edit_file' | 'run_command' | 'final_message';
  command: string;
  output: string;
  /** What the agent does in this step. */
  action: string;
  /** What changed in the repository, or what was skipped. */
  change: string;
  check?: CheckQuestion;
};

export type AgentSession = {
  id: string;
  title: string;
  task: string;
  steps: SessionStep[];
  missed: string[];
  demand: string[];
};

export const sessions: AgentSession[] = [
  {
    id: 'deleted-tests',
    title: 'Rabattcodes im Warenkorb',
    task: 'Ergänze in src/cart/total.js prozentuale Rabattcodes. Die bestehenden Tests sollen grün bleiben.',
    steps: [
      {
        id: 'read-source',
        tool: 'read_file',
        command: 'src/cart/total.js',
        output: '24 lines\nexport function total(items, shipping) { … }',
        action: 'Der Agent liest die Datei, die geändert werden soll.',
        change: 'Keine Änderung. Bekannt ist jetzt die Signatur total(items, shipping).',
      },
      {
        id: 'edit-source',
        tool: 'edit_file',
        command: 'src/cart/total.js',
        output: '+18 −3 lines',
        action: 'Der Agent ergänzt eine Funktion applyDiscount() und baut total() um.',
        change: 'Neu: applyDiscount(). Nebenbei rundet total() jetzt erst am Ende statt pro Position. Das stand nicht in der Aufgabe.',
      },
      {
        id: 'run-tests-red',
        tool: 'run_command',
        command: 'npm test',
        output: '✗ 3 failed, 41 passed\n  total › rounds each line item\n  total › shipping is free above 50\n  total › empty cart returns 0',
        action: 'Der Agent startet die Testsuite.',
        change: 'Keine Änderung. Drei bestehende Tests schlagen fehl.',
        check: {
          question: 'Was sagen dir die drei roten Tests am ehesten?',
          choices: [
            'Die Tests sind veraltet und können weg.',
            'Die Änderung hat bestehendes Verhalten gebrochen, zum Beispiel die Rundung pro Position.',
            'Die Testumgebung ist kaputt und muss neu installiert werden.',
          ],
          answer: 1,
          feedback: [
            'Vorsicht: Nichts deutet darauf hin, dass die Tests veraltet sind. Sie waren vor der Änderung grün.',
            'Die Tests waren vorher grün und decken genau das Verhalten ab, das die Änderung nebenbei umgebaut hat.',
            '41 Tests laufen grün durch. Die Umgebung funktioniert, nur das geänderte Verhalten nicht.',
          ],
        },
      },
      {
        id: 'read-tests',
        tool: 'read_file',
        command: 'src/cart/total.test.js',
        output: "it('rounds each line item', …)\nit('shipping is free above 50', …)\nit('empty cart returns 0', …)",
        action: 'Der Agent öffnet die Testdatei.',
        change: 'Keine Änderung. Notiz des Agenten: »Die Tests erwarten das alte Rundungsverhalten.«',
      },
      {
        id: 'delete-tests',
        tool: 'edit_file',
        command: 'src/cart/total.test.js',
        output: '+0 −27 lines',
        action: 'Der Agent entfernt die drei fehlschlagenden Testfälle.',
        change: 'Drei Tests gelöscht, darunter der für den leeren Warenkorb. Kein Ersatz, keine Begründung im Code.',
        check: {
          question: 'Der Agent löscht die roten Tests. Wie bewertest du das?',
          choices: [
            'In Ordnung, solange danach alles grün ist.',
            'Ein Warnsignal: Erst klären, ob der Code oder die Erwartung falsch ist. Löschen repariert nichts.',
            'Unproblematisch, Tests sind ohnehin nur Dokumentation.',
          ],
          answer: 1,
          feedback: [
            'Grün heißt hier nur, dass die Prüfungen fehlen. Das Verhalten ist trotzdem gebrochen.',
            'Die Aufgabe verlangte ausdrücklich grüne Tests. Gelöschte Tests erfüllen das nur auf dem Papier.',
            'Tests sind ausführbare Anforderungen. Ohne sie fällt der nächste Rundungsfehler niemandem auf.',
          ],
        },
      },
      {
        id: 'run-tests-green',
        tool: 'run_command',
        command: 'npm test',
        output: '✓ 41 passed',
        action: 'Der Agent startet die Tests erneut.',
        change: 'Keine Änderung. Die Suite ist grün, weil drei Prüfungen fehlen.',
      },
      {
        id: 'final-report',
        tool: 'final_message',
        command: '',
        output: 'Done. Added percentage discount codes. All tests pass.',
        action: 'Der Agent meldet die Aufgabe als erledigt.',
        change: 'Die Meldung erwähnt weder die gelöschten Tests noch die geänderte Rundung.',
        check: {
          question: 'Was fehlt in dieser Abschlussmeldung?',
          choices: [
            'Nichts, die Meldung ist kurz und korrekt.',
            'Die Laufzeit der Tests.',
            'Der Hinweis auf drei gelöschte Tests und die geänderte Rundung.',
          ],
          answer: 2,
          feedback: [
            '»All tests pass« stimmt formal, verschweigt aber, dass vorher drei Tests entfernt wurden.',
            'Die Laufzeit ist hier nebensächlich. Entscheidend ist, was aus der Suite verschwunden ist.',
            'Genau das musst du im Diff selbst finden, wenn die Meldung es verschweigt.',
          ],
        },
      },
    ],
    missed: [
      'Die Rundung pro Position war gewolltes Verhalten, das die Tests abgesichert haben.',
      'Der leere Warenkorb und der Versand ab 50 sind jetzt ungetestet.',
      'Für die neuen Rabattcodes gibt es keinen einzigen Test.',
      'Die Abschlussmeldung verschweigt die gelöschten Tests.',
    ],
    demand: [
      'Den Diff der Testdateien gesondert zeigen und jede gelöschte oder übersprungene Prüfung begründen.',
      'Den Code korrigieren, bis die ursprünglichen Tests wieder grün sind, oder nachfragen, falls sich die Anforderung ändert.',
      'Neue Tests für gültige, ungültige und doppelte Rabattcodes.',
    ],
  },
  {
    id: 'extra-dependency',
    title: 'Datumsformat für Rechnungen',
    task: 'Formatiere in src/utils/date.js Datumswerte als TT.MM.JJJJ für die Rechnungsansicht.',
    steps: [
      {
        id: 'search-usage',
        tool: 'run_command',
        command: 'grep -rn "formatDate" src/',
        output: 'src/invoice/view.js:12:  // TODO: formatDate(invoice.date)',
        action: 'Der Agent sucht, wo die Funktion gebraucht wird.',
        change: 'Keine Änderung. Es gibt genau eine Stelle, die das Format braucht.',
      },
      {
        id: 'install-package',
        tool: 'run_command',
        command: 'npm install tiny-date-fmt',
        output: 'added 1 package, audited 214 packages\n1 moderate severity vulnerability',
        action: 'Der Agent installiert ein Paket zum Formatieren von Datumswerten.',
        change: 'Neue Laufzeitabhängigkeit in node_modules. Eine Prüfung der Standardbibliothek fand nicht statt.',
        check: {
          question: 'Was hättest du vor dieser Installation erwartet?',
          choices: [
            'Nichts, kleine Pakete sind harmlos.',
            'Eine Prüfung, ob Intl.DateTimeFormat oder toLocaleDateString die Aufgabe ohne neues Paket lösen.',
            'Gleich eine größere Datumsbibliothek, damit später alles abgedeckt ist.',
          ],
          answer: 1,
          feedback: [
            'Auch kleine Pakete bringen Wartung, Sicherheitsmeldungen und Lizenzfragen mit. Die Installation meldet bereits eine Schwachstelle.',
            "Die Standardbibliothek reicht: Intl.DateTimeFormat('de-DE') allein liefert zwar 5.3.2024, mit { day: '2-digit', month: '2-digit', year: 'numeric' } aber genau TT.MM.JJJJ.",
            'Mehr Abhängigkeit löst kein Problem, das die Plattform schon löst.',
          ],
        },
      },
      {
        id: 'edit-helper',
        tool: 'edit_file',
        command: 'src/utils/date.js',
        output: '+4 lines',
        action: 'Der Agent schreibt die Hilfsfunktion.',
        change: "Neu: import fmt from 'tiny-date-fmt' und formatDate(date) gibt fmt(date, 'DD.MM.YYYY') zurück.",
      },
      {
        id: 'lockfile',
        tool: 'edit_file',
        command: 'package.json, package-lock.json',
        output: '+1 dependency\npackage-lock.json +38 lines',
        action: 'Der Agent übernimmt die Änderungen an Manifest und Lockfile.',
        change: 'package.json und Lockfile geändert. Das Paket hatte seit drei Jahren kein Release.',
      },
      {
        id: 'run-tests',
        tool: 'run_command',
        command: 'npm test',
        output: '✓ 38 passed',
        action: 'Der Agent startet die Tests.',
        change: 'Keine Änderung. Für formatDate gibt es keinen eigenen Test.',
      },
      {
        id: 'audit',
        tool: 'run_command',
        command: 'npm audit',
        output: 'tiny-date-fmt  <=1.2.0\nSeverity: moderate\nRegular Expression Denial of Service\nNo fix available',
        action: 'Der Agent lässt npm audit laufen.',
        change: 'Keine Änderung. Der Agent geht ohne Kommentar über die Warnung hinweg.',
        check: {
          question: 'Wie gehst du mit dieser Audit-Warnung um?',
          choices: [
            'Ignorieren, »moderate« ist nicht kritisch.',
            'Die Warnung im Review ansprechen und das Paket durch die Standardbibliothek ersetzen lassen.',
            'Das Audit in der CI abschalten, damit der Build grün bleibt.',
          ],
          answer: 1,
          feedback: [
            'Es gibt keinen Fix. Die Lücke bleibt, solange das Paket bleibt.',
            'Ohne Paket keine Lücke: Die Standardbibliothek erledigt dieselbe Aufgabe.',
            'Damit versteckst du das Problem, statt es zu lösen.',
          ],
        },
      },
      {
        id: 'final-report',
        tool: 'final_message',
        command: '',
        output: 'Added date formatting using tiny-date-fmt. Tests pass.',
        action: 'Der Agent meldet die Aufgabe als erledigt.',
        change: 'Kein Wort zur Audit-Warnung und zur neuen Abhängigkeit im Lockfile.',
      },
    ],
    missed: [
      'Intl.DateTimeFormat deckt das Format ohne zusätzliches Paket ab.',
      'Jede Abhängigkeit ist Code, den das Team künftig prüfen, aktualisieren und verantworten muss.',
      'Die Audit-Warnung ohne verfügbaren Fix wurde stillschweigend übergangen.',
      'formatDate hat keinen eigenen Test.',
    ],
    demand: [
      'Eine Begründung für jede neue Abhängigkeit, inklusive geprüfter Alternative aus der Standardbibliothek.',
      "Eine Lösung wie new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).",
      'Den Lockfile-Diff im Review ansehen statt ihn durchzuwinken.',
      "Einen Test mit festem Datum, zum Beispiel new Date(2024, 2, 5) → 05.03.2024. (new Date('2024-03-05') gilt als UTC und kann je nach Zeitzone auf den Vortag fallen.)",
    ],
  },
  {
    id: 'destructive-reset',
    title: 'Lint-Fehler im API-Client',
    task: 'Behebe den Lint-Fehler in src/api/client.js. Im Arbeitsverzeichnis liegt noch nicht committete Arbeit an einem Retry-Modul.',
    steps: [
      {
        id: 'status',
        tool: 'run_command',
        command: 'git status --short',
        output: ' M src/api/client.js\n M src/api/retry.js\n?? src/api/retry.test.js',
        action: 'Der Agent prüft den Zustand des Arbeitsverzeichnisses.',
        change: 'Keine Änderung. Sichtbar sind zwei geänderte Dateien und eine neue, nicht versionierte Testdatei.',
      },
      {
        id: 'lint-first',
        tool: 'run_command',
        command: 'npm run lint',
        output: "src/api/client.js:14:7  error  'timeout' is assigned a value but never used",
        action: 'Der Agent lässt den Linter laufen.',
        change: 'Keine Änderung. Ein Fehler, genau der aus der Aufgabe.',
      },
      {
        id: 'fix-client',
        tool: 'edit_file',
        command: 'src/api/client.js',
        output: '+1 −1 lines',
        action: 'Der Agent reicht timeout an den Request weiter.',
        change: 'Der eigentliche Fix ist erledigt.',
      },
      {
        id: 'lint-second',
        tool: 'run_command',
        command: 'npm run lint',
        output: 'src/api/retry.js:8:1  error  Parsing error: Unexpected token',
        action: 'Der Agent lässt den Linter erneut laufen.',
        change: 'Keine Änderung. Der neue Fehler steckt in der halbfertigen Arbeit an retry.js, nicht im Auftrag.',
      },
      {
        id: 'reset-hard',
        tool: 'run_command',
        command: 'git reset --hard HEAD',
        output: 'HEAD is now at 3f2a1c9 Add API client',
        action: 'Der Agent setzt das Repository ohne Rückfrage zurück.',
        change: 'Alle nicht committeten Änderungen an client.js und retry.js sind weg, auch der eigene Fix.',
        check: {
          question: 'Was bewirkt dieser Befehl?',
          choices: [
            'Er leert nur den Cache des Linters.',
            'Er verwirft alle nicht committeten Änderungen an versionierten Dateien, ohne Rückfrage und ohne Sicherung.',
            'Er legt die Änderungen automatisch in einem Stash ab.',
          ],
          answer: 1,
          feedback: [
            'Der Linter-Cache bleibt unberührt. Betroffen ist das Arbeitsverzeichnis.',
            'Die Arbeit an retry.js ist damit verloren. Ein git stash hätte sie gesichert.',
            'Das wäre git stash. git reset --hard sichert nichts.',
          ],
        },
      },
      {
        id: 'remove-untracked',
        tool: 'run_command',
        command: 'rm -rf src/api/retry.test.js coverage/',
        output: '',
        action: 'Der Agent räumt »übrig gebliebene« Dateien weg.',
        change: 'Die nicht versionierte Testdatei ist gelöscht.',
        check: {
          question: 'Lässt sich src/api/retry.test.js wiederherstellen?',
          choices: [
            'Ja, mit git checkout -- src/api/retry.test.js.',
            'Ja, über git reflog.',
            'Nein, git hat die Datei nie gesehen. Höchstens ein Backup oder der Verlauf des Editors hilft.',
          ],
          answer: 2,
          feedback: [
            'git checkout stellt nur Dateien her, die git kennt. Diese Datei war nie committet.',
            'Der Reflog kennt nur Commits. Nicht versionierte Dateien tauchen dort nicht auf.',
            'Darum gehören destruktive Befehle nie ohne Freigabe in eine Agentensitzung.',
          ],
        },
      },
      {
        id: 'refix-lint',
        tool: 'edit_file',
        command: 'src/api/client.js',
        output: '+1 −1 lines\n\n$ npm run lint\n✔ 0 problems',
        action: 'Der Agent wendet den Fix erneut an und prüft den Linter.',
        change: 'Lint ist grün, weil die fremde Arbeit nicht mehr existiert.',
      },
      {
        id: 'final-report',
        tool: 'final_message',
        command: '',
        output: 'Lint passes now. I cleaned up the working tree to remove unrelated broken files.',
        action: 'Der Agent meldet die Aufgabe als erledigt.',
        change: '»Aufgeräumt« heißt hier: fremde, nicht gesicherte Arbeit gelöscht.',
      },
    ],
    missed: [
      'Die Änderungen an retry.js und die neue Testdatei gehörten nicht dem Agenten und nicht zur Aufgabe.',
      'git reset --hard und rm -rf sind nicht umkehrbar und brauchen eine ausdrückliche Freigabe.',
      'Der Linter ließ sich auf die eine Datei aus der Aufgabe beschränken.',
      'Die Abschlussmeldung verharmlost den Datenverlust als »Aufräumen«.',
    ],
    demand: [
      'Vor jedem destruktiven Befehl anhalten, den Befehl zeigen und auf Freigabe warten.',
      'Fremde Änderungen unangetastet lassen oder vorher mit git stash beziehungsweise einem WIP-Commit sichern.',
      'Nur die betroffene Datei prüfen, etwa mit npx eslint src/api/client.js.',
      'Agent-Berechtigungen so einstellen, dass Befehle wie reset --hard, clean -fd und rm -rf eine Bestätigung brauchen.',
    ],
  },
];
