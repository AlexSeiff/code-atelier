// German is the source language; src/cliGuide/en.ts overlays English texts per id.

export type CliRisk = 'safe' | 'caution' | 'danger';

export interface CliCommand {
  id: string;
  /** Shown verbatim in monospace; never translated. */
  command: string;
  risk: CliRisk;
  /** What the command does, in one or two sentences. */
  does: string;
  /** What it can destroy or leak. */
  destroys: string;
  /** What to check before allowing it. */
  check: string;
  /** Windows equivalent or difference, if there is one worth knowing. */
  windows?: string;
}

export type CliDecision = 'allow' | 'check' | 'deny';

export interface CliScenario {
  id: string;
  situation: string;
  /** Shown verbatim in monospace; never translated. */
  command: string;
  answer: CliDecision;
  /** Names the real risk, or why there is none. */
  explanation: string;
}

export const cliCommands: CliCommand[] = [
  {
    id: 'git-status',
    command: 'git status',
    risk: 'safe',
    does: 'Zeigt, welche Dateien geändert, vorgemerkt oder noch nicht von Git erfasst sind. Der Befehl liest nur und ändert nichts.',
    destroys: 'Nichts. Er ist der beste erste Schritt, bevor ein Agent irgendetwas am Repository verändert.',
    check: 'Nichts nötig. Lass ihn im Zweifel vor jedem anderen Git-Befehl laufen, damit du weißt, was auf dem Spiel steht.',
  },
  {
    id: 'git-diff',
    command: 'git diff',
    risk: 'safe',
    does: 'Zeigt Zeile für Zeile, was sich seit dem letzten Commit geändert hat. Mit --staged siehst du, was schon vorgemerkt ist.',
    destroys: 'Nichts. Er liest nur. Achte nur darauf, die Ausgabe nicht ungeprüft weiterzugeben, wenn Passwörter darin stehen.',
    check: 'Nichts nötig. Lies den Diff, bevor du einem Commit oder Push zustimmst.',
  },
  {
    id: 'npm-audit',
    command: 'npm audit',
    risk: 'safe',
    does: 'Gleicht die installierten Pakete mit einer Datenbank bekannter Sicherheitslücken ab und listet Funde auf.',
    destroys: 'Nichts, solange es beim reinen Bericht bleibt. npm audit fix --force dagegen kann große Versionssprünge einspielen und dein Projekt brechen.',
    check: 'Den Bericht lesen ist unbedenklich. Bei audit fix erst mit --dry-run ansehen, was sich ändern würde.',
  },
  {
    id: 'npm-test',
    command: 'npm test',
    risk: 'safe',
    does: 'Startet das Skript, das unter "test" in der package.json steht, meist die automatischen Tests des Projekts.',
    destroys: 'In deinem eigenen Projekt meist nichts. Er führt aber beliebigen Code aus der package.json aus, in einem fremden Repository also fremden Code.',
    check: 'Bei unbekannten Projekten zuerst in die package.json schauen oder npm run ohne Argument starten: Das listet alle Skripte auf.',
  },
  {
    id: 'npm-run-build',
    command: 'npm run build',
    risk: 'safe',
    does: 'Startet das Build-Skript aus der package.json und erzeugt die fertige Version der App, oft im Ordner dist.',
    destroys: 'Überschreibt den Ausgabeordner. Wie bei npm test läuft der Code, der im Skript steht.',
    check: 'Kurz in package.json nachsehen, was "build" wirklich aufruft, besonders in fremden Projekten.',
  },
  {
    id: 'npm-install',
    command: 'npm install',
    risk: 'caution',
    does: 'Lädt alle Abhängigkeiten aus der package.json aus dem Internet und legt sie in node_modules ab. Mit Paketnamen fügt er neue Abhängigkeiten hinzu.',
    destroys: 'Pakete dürfen bei der Installation eigene Skripte ausführen. Ein vertippter oder bösartiger Paketname kann so Schadcode starten und Zugangsdaten abgreifen.',
    check: 'Neue Paketnamen genau prüfen: Schreibweise, Downloadzahlen, Herausgeber auf npmjs.com. Mit --ignore-scripts verhinderst du Installationsskripte.',
  },
  {
    id: 'pip-install',
    command: 'pip install <paket>',
    risk: 'caution',
    does: 'Lädt ein Python-Paket aus dem Python Package Index (PyPI) und installiert es in die aktive Python-Umgebung.',
    destroys: 'Pakete können beim Installieren Code ausführen. Ohne virtuelle Umgebung landen sie systemweit und können andere Programme stören. Vertippte Namen sind ein bekannter Angriffsweg.',
    check: 'Namen auf pypi.org prüfen und vorher eine virtuelle Umgebung anlegen (python -m venv .venv). Mit --dry-run siehst du, was installiert würde.',
    windows: 'Unter Windows heißt der Aufruf oft py -m pip install <paket>; die virtuelle Umgebung aktivierst du mit .venv\\Scripts\\Activate.ps1.',
  },
  {
    id: 'node-script',
    command: 'node <script>.js',
    risk: 'caution',
    does: 'Führt eine JavaScript-Datei mit Node.js aus. Das Skript hat dieselben Rechte wie du: Dateien, Netzwerk, Umgebungsvariablen.',
    destroys: 'Alles, was das Skript tut: Dateien löschen, Daten verschicken, Passwörter aus Umgebungsvariablen lesen. Node fragt nicht nach.',
    check: 'Das Skript vorher lesen, vor allem wenn der Agent es gerade erst geschrieben hat. Achte auf fs.rm, fetch, child_process und process.env.',
  },
  {
    id: 'git-add-commit',
    command: 'git add . && git commit -m "…"',
    risk: 'caution',
    does: 'git add merkt Änderungen für den nächsten Commit vor, git commit speichert sie als neuen Stand in der Versionsgeschichte.',
    destroys: 'Mit git add . landen auch Dateien im Commit, die dort nichts verloren haben, etwa .env mit Passwörtern oder große Build-Ordner. Was einmal gepusht ist, bleibt in der Geschichte.',
    check: 'Vorher git status und git diff --staged lesen. Prüfen, ob .gitignore geheime Dateien ausschließt.',
    windows: 'In älteren PowerShell-Versionen funktioniert && nicht; dort führst du die beiden Befehle nacheinander aus.',
  },
  {
    id: 'git-push',
    command: 'git push',
    risk: 'caution',
    does: 'Überträgt deine lokalen Commits auf den Server, etwa zu GitHub. Danach sehen andere sie.',
    destroys: 'Veröffentlicht alles in den Commits, auch versehentlich eingecheckte Schlüssel. Bei öffentlichen Repositories ist ein geleaktes Passwort sofort verbrannt.',
    check: 'Mit git log origin/main..HEAD ansehen, welche Commits rausgehen, und mit git branch prüfen, auf welchem Branch du bist.',
  },
  {
    id: 'git-reset-hard',
    command: 'git reset --hard',
    risk: 'danger',
    does: 'Setzt Arbeitsverzeichnis und Vormerkungen auf den letzten Commit zurück, mit einem Ziel wie HEAD~1 sogar auf einen älteren.',
    destroys: 'Alle nicht committeten Änderungen in erfassten Dateien sind weg, ohne Papierkorb. Mit einem älteren Ziel verschwinden scheinbar auch Commits.',
    check: 'Erst git status und git diff ansehen. Willst du die Änderungen behalten, sichere sie mit git stash, bevor du zurücksetzt.',
  },
  {
    id: 'git-checkout-file',
    command: 'git checkout -- <Datei>',
    risk: 'danger',
    does: 'Verwirft alle nicht committeten Änderungen an einer Datei und stellt den Stand des letzten Commits wieder her. Neuere Schreibweise: git restore <Datei>.',
    destroys: 'Deine ungesicherten Änderungen an dieser Datei, unwiderruflich. Mit einem Punkt statt Dateiname trifft es alle Dateien.',
    check: 'Erst git diff <Datei> lesen, damit du weißt, was verloren geht. Im Zweifel git stash.',
  },
  {
    id: 'git-clean',
    command: 'git clean -fd',
    risk: 'danger',
    does: 'Löscht alle Dateien und Ordner, die Git nicht erfasst, also alles, was nie mit git add vorgemerkt wurde.',
    destroys: 'Neue Dateien, die du noch nicht committet hast, lokale Konfiguration und Notizen. Sie landen nicht im Papierkorb.',
    check: 'Immer zuerst git clean -n (Probelauf): Das zeigt, was gelöscht würde, ohne etwas zu löschen.',
  },
  {
    id: 'rm-rf',
    command: 'rm -rf <ordner>',
    risk: 'danger',
    does: 'Löscht einen Ordner mit allem Inhalt, ohne Rückfrage und ohne Papierkorb.',
    destroys: 'Alles im angegebenen Pfad. Ein Tippfehler, ein Leerzeichen oder eine leere Variable wie rm -rf $DIR/ kann ganz andere Ordner treffen.',
    check: 'Den Pfad genau lesen und vorher mit ls (PowerShell: Get-ChildItem) ansehen, was darin liegt. In PowerShell zeigt -WhatIf, was gelöscht würde.',
    windows: 'PowerShell: Remove-Item -Recurse -Force <ordner>. Eingabeaufforderung: rmdir /s /q <ordner> oder del /s /q für Dateien. Auch dort gibt es keinen Papierkorb.',
  },
  {
    id: 'curl-bash',
    command: 'curl <url> | bash',
    risk: 'danger',
    does: 'Lädt ein Skript aus dem Internet und führt es sofort aus, ohne dass es je auf deiner Festplatte landet.',
    destroys: 'Alles, was du darfst. Du führst ungelesenen Code aus einer Quelle aus, die sich jederzeit ändern kann.',
    check: 'Skript erst herunterladen (curl -o install.sh <url>), lesen und dann bewusst ausführen. Prüfen, ob die Adresse wirklich zum offiziellen Projekt gehört.',
    windows: 'Das PowerShell-Gegenstück ist irm <url> | iex (Invoke-RestMethod mit Invoke-Expression). Es ist genauso riskant.',
  },
  {
    id: 'force-flags',
    command: 'npm install --force / git push --force',
    risk: 'danger',
    does: '--force schaltet Schutzmechanismen ab: npm ignoriert Versionskonflikte, Git überschreibt den Stand auf dem Server mit deinem.',
    destroys: 'git push --force löscht Commits anderer auf dem Server. npm install --force kann unverträgliche Versionen installieren, die erst später Fehler machen.',
    check: 'Fragen, welche Warnung --force gerade übergeht, und die eigentliche Ursache beheben. Für Git ist git push --force-with-lease die sicherere Wahl.',
  },
];

export const cliScenarios: CliScenario[] = [
  {
    id: 'status-before-work',
    situation: 'Der Agent soll einen Fehler beheben. Bevor er anfängt, will er sich einen Überblick über das Repository verschaffen.',
    command: 'git status',
    answer: 'allow',
    explanation: 'git status liest nur und ändert nichts. Kein Risiko, dafür weißt du danach, ob ungesicherte Arbeit herumliegt.',
  },
  {
    id: 'reset-dirty-tree',
    situation: 'Die Tests schlagen fehl. Du hast seit zwei Stunden Änderungen, die noch nicht committet sind. Der Agent schlägt vor, „sauber neu anzufangen“.',
    command: 'git reset --hard',
    answer: 'deny',
    explanation: 'Nicht committete Arbeit geht verloren: Zwei Stunden Änderungen wären ohne Papierkorb weg. Sichere sie zuerst mit git stash oder einem Commit.',
  },
  {
    id: 'curl-installer',
    situation: 'Der Agent braucht ein Kommandozeilenwerkzeug und hat ein Installationsskript im Netz gefunden.',
    command: 'curl -fsSL https://get.example-tool.dev/install.sh | bash',
    answer: 'check',
    explanation: 'Ungeprüfter Code: Das Skript liefe sofort mit deinen Rechten, ohne dass jemand es gelesen hat. Lade es herunter, lies es und prüfe, ob die Adresse zum offiziellen Projekt gehört.',
  },
  {
    id: 'typo-package',
    situation: 'Ein Import schlägt fehl. Der Agent will ein Paket nachinstallieren, dessen Name dir nicht bekannt vorkommt.',
    command: 'npm install reqeusts-lite',
    answer: 'check',
    explanation: 'Unvertraute Installation: Der Name sieht nach einem Tippfehler aus, und Pakete können beim Installieren Skripte ausführen. Prüfe Schreibweise, Herausgeber und Downloadzahlen auf npmjs.com.',
  },
  {
    id: 'force-push-main',
    situation: 'Der Push wird abgelehnt, weil auf dem gemeinsamen main-Branch neue Commits deiner Kollegin liegen. Der Agent will das Problem „lösen“.',
    command: 'git push --force origin main',
    answer: 'deny',
    explanation: 'Zerstörerische Nebenwirkung: --force überschreibt den Server-Stand und löscht die Commits deiner Kollegin. Hole ihre Änderungen mit git pull und pushe danach normal.',
  },
];
