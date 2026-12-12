import type { LearningTrack } from './types';

export const goTracks: LearningTrack[] = [
  {
    id: 'foundations',
    title: 'Deine ersten Go-Schritte',
    level: 'Einstieg',
    icon: '🌱',
    description: 'Vom ersten Paket bis zur eigenen Funktion: ein neuer Gedanke pro Lektion.',
    lessons: [
      {
        id: 'go-first-program',
        title: 'Dein erstes Go-Programm',
        minutes: 8,
        body: `Ein Go-Programm beginnt mit dem Schlüsselwort package und dem Namen main. Die Zeile import "fmt" holt ein fertiges Paket für die Ausgabe. Innerhalb von func main() steht der auszuführende Code. name := "Ada" legt eine Variable an und speichert den Text Ada. fmt.Println(name) gibt den gespeicherten Wert aus. package, import und func main sind hier Gerüst: Sie sagen Go, welche Datei ein Programm ist, welche Werkzeuge sie braucht und wo es startet. Println ist bereits gebaut und muss nur aufgerufen werden.`,
        why: 'Du erkennst schnell, wo ein Go-Programm startet und welcher Teil die Ausgabe übernimmt.',
        code: `package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name)
}`,
        codeNote: 'Als main.go speichern und mit go run main.go ausführen (Go 1.22+). fmt gehört zur Standardbibliothek, keine Installation nötig.',
        task: 'Lies das Gerüst von oben nach unten: Welches Paket startet das Programm, welche Zeile sorgt für die Ausgabe, und welcher Text wird ausgegeben? Optional: Ersetze nur den Text hinter name durch deinen eigenen Namen und sage die neue Ausgabe voraus.',
        starter: `package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name)
}`,
        solution: `package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name) // Vorhersage: Ada
}`,
        explanation: 'package main macht die Datei zu einem ausführbaren Programm, import "fmt" stellt den fertigen Ausgabebefehl bereit, und func main() markiert den Startpunkt. name := "Ada" speichert den Text in der Variablen name. fmt.Println(name) liest diesen Wert und gibt ihn aus; die Ausgabe ist Ada, nicht der Name der Variablen. Ein anderer Text hinter name ändert nur den gespeicherten Wert.',
        question: 'Was gibt fmt.Println(name) aus, wenn name den Text "Ada" enthält?',
        choices: ['Ada', 'name', 'fmt.Println'],
        answer: 0,
        feedback: 'Println gibt den gespeicherten Wert der Variablen aus, nicht ihren Bezeichner.',
      },
      {
        id: 'go-numbers-text',
        title: 'Ganze Zahlen, Dezimalzahlen und Text',
        minutes: 7,
        body: `Go unterscheidet Zahlentypen. int steht für ganze Zahlen wie 7 oder -3. float64 steht für Dezimalzahlen mit Punkt, zum Beispiel 12.5. Textwerte heißen string und stehen in doppelten Anführungszeichen, zum Beispiel "Ada". Ein Wert ohne Anführungszeichen wird als Zahl gelesen, einer mit Anführungszeichen als Text. Welchen Typ eine Variable erhält, entscheidet über das, was später mit dem Wert gerechnet oder ausgegeben werden darf.`,
        why: 'Zahlen und Text dürfen nicht vermischt werden, bevor du ihren Typ kennst.',
        code: `package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name)
}`,
        codeNote: 'Innerhalb von func main() geschrieben; mit go run ausführen. Go legt den Typ fest, sobald du einen Wert zuweist.',
        task: 'Lies jede Zeile: Welche Werte sind ganze Zahlen, welche Dezimalzahlen, welcher Wert ist Text? Sage die drei Ausgaben voraus. Optional: Ändere nur preis auf 9.99 und vergleiche die neue Ausgabe.',
        starter: `package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name)
}`,
        solution: `package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name) // Vorhersage: 30 12.5 Ada
}`,
        explanation: 'alter ist eine ganze Zahl, preis eine Dezimalzahl und name ein Textwert. fmt.Println gibt die Werte durch Leerzeichen getrennt aus: zuerst 30, dann 12.5 und schließlich Ada. Der Typ bestimmt, welche Operationen später mit dem Wert erlaubt sind.',
        question: 'Welcher Typ ist für Dezimalzahlen wie 12.5 vorgesehen?',
        choices: ['int', 'float64', 'string'],
        answer: 1,
        feedback: 'int dient ganzen Zahlen, string Texten; float64 speichert Dezimalzahlen.',
      },
      {
        id: 'go-declaration-reassignment',
        title: 'Kurze Deklaration und Änderung',
        minutes: 8,
        body: `Innerhalb einer Funktion schreibt name := "Ada" die Deklaration und die erste Zuweisung in einem Schritt. Das Gleichheitszeichen allein, zum Beispiel name = "Grace", ersetzt danach den gespeicherten Wert, ohne noch einmal := zu schreiben. var name string legt dagegen eine Variable an und gibt ihr den Nullwert, einen leeren Text für string. Beides hat seinen Platz: := für den schnellen Start mit einem Wert, var wenn der Wert erst später feststeht.`,
        why: 'Du musst unterscheiden, ob ein Name neu eingeführt oder nur überschrieben wird.',
        code: `package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hallo"
	fmt.Println(count, text)
}`,
        codeNote: 'Nur innerhalb von func main() oder einer anderen Funktion gültig; := funktioniert nicht auf Paketebene.',
        task: 'Verfolge count und text: Welchen Wert hat count nach der ersten Zeile, welchen nach der zweiten, und was wird für text ausgegeben? Optional: Ändere nur die neue Zahl auf 3 und lies voraus.',
        starter: `package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hallo"
	fmt.Println(count, text)
}`,
        solution: `package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hallo"
	fmt.Println(count, text) // Vorhersage: 7 hallo
}`,
        explanation: 'count := 5 deklariert die Variable und weist den Wert 5 zu. Der zweite Befehl count = 7 ersetzt den Wert, ohne count erneut zu deklarieren. var text string startet mit dem Nullwert, einem leeren Text; text = "hallo" schreibt dann hallo hinein. Die Ausgabe ist daher 7 und hallo.',
        question: 'Was bewirkt name = "Grace", wenn name bereits existiert?',
        choices: ['Es deklariert name neu', 'Es ersetzt den gespeicherten Wert', 'Es löscht die Variable'],
        answer: 1,
        feedback: 'Das einzelne Gleichheitszeichen zuweist neu, ohne den Namen erneut zu deklarieren.',
      },
      {
        id: 'go-arithmetic',
        title: 'Mit Zahlen rechnen',
        minutes: 8,
        body: `Go rechnet mit den Zeichen +, -, * und /. Ganzzahlige Division wirft den Rest weg: 7 / 2 ergibt 3. Dezimalzahlen mit float64 behalten den Rest. Klammern legen fest, welcher Teil zuerst gerechnet wird, sonst gilt Punkt vor Strich. Go berechnet zuerst den ganzen Ausdruck rechts vom Gleichheitszeichen und speichert das Ergebnis erst danach in der Variablen. Wähle passende Typen, damit ganze Zahlen nicht unerwartet abgeschnitten werden.`,
        why: 'Preise und Mengen müssen den erwarteten Rechentyp haben.',
        code: `package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche)
}`,
        codeNote: 'Innerhalb von func main(); int-Division kürzt auf die nächste kleinere ganze Zahl.',
        task: 'Rechne nach: Welcher Wert steht in flaeche, und welche Ausgabe erwartest du? Was passiert gedanklich bei 7 / 2 mit int? Optional: Ändere nur breite auf 5.',
        starter: `package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche)
}`,
        solution: `package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche) // Vorhersage: 12
}`,
        explanation: 'breite mal hoehe ergibt 12, das wird in flaeche gespeichert und dann ausgegeben. Bei int wandelt 7 / 2 auf 3 ab, weil der Rest wegfällt; mit float64 bliebe 3.5 erhalten. Typ und Rechenzeichen bestimmen also gemeinsam das Ergebnis.',
        question: 'Was ergibt 7 / 2 bei int?',
        choices: ['3', '3.5', '4'],
        answer: 0,
        feedback: 'Die Ganzzahl-Division in Go wirft den Rest weg, also bleibt 3.',
      },
      {
        id: 'go-comparisons',
        title: 'Werte vergleichen',
        minutes: 8,
        body: `Ein Vergleich liefert einen Wahrheitswert: true für wahr und false für falsch. Go kennt == für Gleichheit, != für Ungleichheit und <, >, <=, >= für Größenvergleiche. Das Ergebnis hat den Typ bool. Achte darauf, nur Werte desselben Typs zu vergleichen: Ein int und ein float64 lassen sich nicht direkt mit == vergleichen. Ein einzelnes = ist dagegen eine Zuweisung, kein Vergleich. Speichere das Ergebnis in einer Variablen, deren Name die Frage benennt.`,
        why: 'Regeln wie ein Mindestalter brauchen klare Ja-oder-Nein-Antworten.',
        code: `package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig)
}`,
        codeNote: 'bool-Werte werden ohne Anführungszeichen geschrieben; Go erfordert gleiche Typen beim Vergleich.',
        task: 'Lies den Vergleich als Frage: Welchen Wert erhält volljaehrig bei alter 18, welchen bei 17? Sage beide Ausgaben voraus. Optional: Ändere nur alter auf 16.',
        starter: `package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig)
}`,
        solution: `package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig) // alter 18 → true; alter 17 → false
}`,
        explanation: '18 >= 18 ist wahr, also erhält volljaehrig den Wert true und die Ausgabe lautet true. Bei 17 wäre die Bedingung falsch und volljaehrig wäre false. Der Vergleich beantwortet eine Ja-oder-Nein-Frage und liefert selbst wieder einen booleschen Wert.',
        question: 'Was ist der Typ des Ergebnisses von alter >= 18?',
        choices: ['int', 'bool', 'string'],
        answer: 1,
        feedback: 'Vergleiche liefern immer einen Wahrheitswert des Typs bool.',
      },
      {
        id: 'go-booleans',
        title: 'Wahrheitswerte verbinden',
        minutes: 8,
        body: `Mehrere bool-Werte lassen sich mit &&, || und ! verbinden. && bedeutet „und“: Beide Seiten müssen wahr sein. || bedeutet „oder“: Genug, wenn eine Seite wahr ist. ! kehrt einen Wert um: Aus true wird false und umgekehrt. Beginne mit bereits benannten Wahrheitswerten, damit du die Verbindung direkt lesen kannst. Klammern helfen, wenn mehrere Prüfungen zusammengekommen sind. Das Ergebnis ist selbst wieder ein bool-Wert.`,
        why: 'Zugänge hängen oft von mehreren Voraussetzungen gleichzeitig ab.',
        code: `package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff)
}`,
        codeNote: '&& und || kurzschließen: Die zweite Seite wird nur geprüft, wenn nötig.',
        task: 'Verfolge zugriff mit den beiden Werten: Warum ist das Ergebnis false, obwohl angemeldet wahr ist? Sage voraus, was !freigeschaltet ausgibt. Optional: Setze nur freigeschaltet auf true.',
        starter: `package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff)
}`,
        solution: `package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff) // false
}`,
        explanation: '&& verlangt, dass beide Seiten wahr sind; freigeschaltet ist false, also ist zugriff false. !freigeschaltet kehrt false in true um. Die Ausgabe ist daher false, und ein gekehrter Wert wäre true.',
        question: 'Wann liefert && den Wert true?',
        choices: ['Wenn beide wahr sind', 'Wenn mindestens einer wahr ist', 'Wenn beide falsch sind'],
        answer: 0,
        feedback: '&& verlangt, dass beide Seiten gleichzeitig wahr sind.',
      },
      {
        id: 'go-if-else',
        title: 'Wenn, dann und sonst',
        minutes: 8,
        body: `Mit if steuerst du, ob ein Block läuft. Nach if steht eine Bedingung in runden Klammern; die Anweisungen in geschweiften Klammern laufen nur, wenn die Bedingung wahr ist. Ein optionaler else-Block übernimmt den anderen Fall. Genau einer der beiden Zweige wird gewählt. Wenn beide Blöcke gemeinsame Aufgaben haben, schreibe sie nach den Blöcken. Achte auf Grenzwerte: alter >= 18 schließt genau 18 in den ersten Zweig ein.`,
        why: 'Ein Hinweis erscheint nur, wenn seine Voraussetzung zutrifft.',
        code: `package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Bestanden")
	} else {
		fmt.Println("Weiter üben")
	}
}`,
        codeNote: 'Go verlangt die geschweiften Klammern immer, auch bei einer einzigen Anweisung im Block.',
        task: 'Prüfe die Grenzwerte: Welche Ausgabe ergibt 49, welche 50? Sage voraus, warum genau ein Block läuft. Optional: Ändere nur punkte auf 50.',
        starter: `package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Bestanden")
	} else {
		fmt.Println("Weiter üben")
	}
}`,
        solution: `package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Bestanden")
	} else {
		fmt.Println("Weiter üben")
	} // 49 → Weiter üben; 50 → Bestanden
}`,
        explanation: 'Bei 49 ist punkte >= 50 falsch, also läuft der else-Zweig und gibt „Weiter üben“ aus. Bei genau 50 ist die Bedingung wahr, weil >= die Grenze einschließt; dann läuft nur der if-Block mit „Bestanden“. Beide Blöcke laufen nie gleichzeitig.',
        question: 'Wie viele Zweige laufen bei if mit else?',
        choices: ['Immer beide', 'Keiner', 'Genau einer'],
        answer: 2,
        feedback: 'Die Bedingung entscheidet zwischen zwei Wegen; else ist die Alternative, kein zusätzlicher unabhängiger Schritt.',
      },
      {
        id: 'go-slices',
        title: 'Scheiben (Slices)',
        minutes: 9,
        body: `Eine Scheibe fasst mehrere Werte desselben Typs zusammen. Du schreibst sie mit eckigen Klammern und Kommas, zum Beispiel []int{3, 5, 8}. Der erste Eintrag hat Index 0. Mit orte[1] liest du einen Eintrag, und len(orte) nennt die Anzahl aller Einträge. Der letzte gültige Index ist daher len(orte) - 1. Ein Zugriff außerhalb der Liste führt zum Abbruch des Programms. Prüfe deshalb Indexe vor dem Lesen, besonders bei Daten von außen.`,
        why: 'Listen wie Preise oder Namen lassen sich als Sammlung verarbeiten.',
        code: `package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1])
	fmt.Println(len(orte))
}`,
        codeNote: '[]string{...} erstellt einen Slice; Index 0 ist der erste Eintrag.',
        task: 'Lies Liste und Zugriffe getrennt: Welchen Eintrag liefert Index 1, welche Zahl len? Sage beide Ausgaben voraus. Optional: Ändere nur den Index auf 0.',
        starter: `package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1])
	fmt.Println(len(orte))
}`,
        solution: `package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1]) // Vorhersage: Kiel
	fmt.Println(len(orte)) // Vorhersage: 3
}`,
        explanation: 'Die Zählung beginnt bei 0: Bonn steht an Index 0, Kiel an Index 1 und Ulm an Index 2. len zählt dagegen alle drei Einträge und ist keine Position. Die Ausgabe ist daher Kiel und dann 3.',
        question: 'Welcher Index bezeichnet den ersten Eintrag?',
        choices: ['0', '1', 'len(orte)'],
        answer: 0,
        feedback: 'Indizes beginnen bei 0; len ist die Anzahl, kein Index des ersten Eintrags.',
      },
      {
        id: 'go-for-loop',
        title: 'Die einzige Schleife',
        minutes: 10,
        body: `Go kennt nur eine Schleife: for. Sie wiederholt einen Block, solange eine Bedingung wahr ist. Die Schreibweise for i := 0; i < n; i++ zählt hoch. Die Schreibweise for index, wert := range liste läuft über alle Einträge einer Scheibe. Wichtig: range kopiert jeden Wert, eine Änderung der Kopie ändert nicht die Liste. Beide Formen enden von selbst, wenn die Bedingung falsch wird oder die Scheibe zu Ende ist.`,
        why: 'Beliebig lange Listen lassen sich ohne einzelne Ausgaben verarbeiten.',
        code: `package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i])
	}
}`,
        codeNote: 'i++ ist die Kurzform von i = i + 1. Die Bedingung wird vor jedem Durchlauf geprüft.',
        task: 'Verfolge i durch alle Durchläufe: Welche Werte nimmt i an, welcher Eintrag wird gelesen, und wann endet die Schleife? Sage die Ausgaben der Reihe nach voraus. Optional: Ändere nur einen Preis.',
        starter: `package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i])
	}
}`,
        solution: `package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i]) // i = 0, 1, 2 ergeben der Reihe nach 3, 5, 8
	}
}`,
        explanation: 'i startet bei 0 und wird nach jedem Durchlauf um eins erhöht. Solange i kleiner als len(preise) ist, wird preise[i] gelesen: 3, dann 5, dann 8. Bei i gleich 3 ist die Bedingung falsch, denn Index 3 liegt hinter der Liste; die Schleife endet.',
        question: 'Welcher Index ist bei drei Einträgen der letzte gültige?',
        choices: ['0', '1', '2'],
        answer: 2,
        feedback: 'Bei drei Einträgen sind die gültigen Indizes 0, 1 und 2. Der Index 3 liegt bereits dahinter.',
      },
      {
        id: 'go-constants',
        title: 'Konstanten',
        minutes: 7,
        body: `Manche Werte ändern sich während des gesamten Ablaufs nicht. const legt einen solchen Wert fest, zum Beispiel const steuerSatz = 0.19. Nach der Deklaration lässt sich der Wert nicht mehr überschreiben. Das schützt vor versehentlichen Änderungen und macht den Code lesbarer: Ein Name erklärt, was die Zahl bedeutet. Verwende const für feste Regeln und := oder var für Werte, die sich tatsächlich ändern können.`,
        why: 'Feste Regeln sollen überall denselben Wert haben.',
        code: `package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto)
}`,
        codeNote: 'const darf nur für Werte gelten, die Go bereits beim Kompilieren kennt.',
        task: 'Prüfe den Vertrag: Welchen Wert erhält brutto, und was passiert, wenn jemand steuerSatz = 0.2 schreiben will? Sage die Wirkung vor und nach dem Schutz voraus. Optional: Ändere nur den Satz auf 0.07.',
        starter: `package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto)
}`,
        solution: `package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto) // 119
}`,
        explanation: '100 mal 0.19 ergibt 19, plus die 100 selbst sind 119. brutto erhält daher 119 und genau diese Zahl wird ausgegeben. Würde jemand steuerSatz = 0.2 schreiben wollen, meldet der Compiler einen Fehler, weil const den Namen dauerhaft an den ersten Wert bindet.',
        question: 'Was passiert, wenn jemand steuerSatz = 0.2 schreiben will?',
        choices: ['Es funktioniert', 'Der Compiler meldet einen Fehler', 'Der Wert wird auf 0 gesetzt'],
        answer: 1,
        feedback: 'const bindet den Namen dauerhaft an den anfänglichen Wert. Eine neue Zuweisung ist nicht erlaubt.',
      },
      {
        id: 'go-compile-errors',
        title: 'Fehlermeldungen des Compilers lesen',
        minutes: 9,
        body: `Go prüft den Code vor dem Ausführen Zeile für Zeile. Fehlt eine geschweifte Klammer, ist ein Name falsch geschrieben oder wurde ein Paket importiert, aber nicht verwendet, meldet der Compiler einen Fehler mit Datei und Zeilennummer. Lies zuerst die Fehlermeldung selbst, dann die angezeigte Stelle im Code. Ändere nur die vermutete Ursache und führe das Programm erneut aus, damit du die Wirkung zuordnen kannst. Groß- und Kleinschreibung zählt: Name und name sind verschiedene Namen.`,
        why: 'Systematisches Lesen von Fehlern spart wahlloses Ratespiel.',
        code: `package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(Name)
}`,
        codeNote: 'Der Starter enthält absichtlich einen Fehler: Name ist nicht deklariert. Mit go run main.go wird die Meldung sichtbar.',
        task: 'Lies Deklaration und Verwendung Zeichen für Zeichen: Welcher Name wurde deklariert, welcher beim Ausgeben gelesen, und welche Fehlermeldung erwartest du? Nenne die kleinste Korrektur, ohne den Text zu ändern. Optional: Korrigiere nur die Schreibweise in der zweiten Zeile.',
        starter: `package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(Name)
}`,
        solution: `package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name) // Korrektur: dieselbe Schreibweise wie in der Deklaration
}`,
        explanation: 'Deklariert ist name mit kleinem Anfangsbuchstaben. Name mit großem N wurde nicht deklariert, also meldet der Compiler „undefined: Name“. Nach der Korrektur liest die Ausgabe dieselbe Variable name, und der Text Ada bleibt unverändert.',
        question: 'Was prüfst du bei „undefined: Name“ zuerst?',
        choices: ['Die Internetverbindung', 'Schreibweise und Deklaration von Name', 'Die Anzahl der Kommentare'],
        answer: 1,
        feedback: 'Die Meldung betrifft einen nicht aufgelösten Namen. Prüfe zuerst, ob er korrekt deklariert und geschrieben wurde.',
      },
      {
        id: 'go-data-flow',
        title: 'Datenfluss verfolgen',
        minutes: 10,
        body: `Ein Programm verändert Werte Schritt für Schritt. Jede Zeile liest bestehende Variablen und schreibt möglicherweise neue Werte. Um das Programm zu verstehen, verfolge den Wert jeder Variable von oben nach unten, statt nur die letzte Zeile zu betrachten. Zwischenstände können ausgegeben werden, ohne das Programm zu ändern. Wenn eine Variable mehrfach beschrieben wird, gilt für alle späteren Zeilen nur der aktuell gespeicherte Wert. Das hilft dir, fremden Code und KI-generierte Abschnitte zeilenweise nachzuvollziehen.`,
        why: 'Schrittweises Nachvollziehen macht Fehler in fremdem Code sichtbar.',
        code: `package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis)
}`,
        codeNote: 'Innerhalb von func main(); die Ausgabe zeigt den aktuellen Wert zum Zeitpunkt des Aufrufs.',
        task: 'Verfolge preis, rabatt und endpreis Zeile für Zeile: Welcher Wert steht in endpreis, und welche Ausgabe erscheint? Sage beide Werte voraus. Optional: Ändere nur rabatt auf 5.',
        starter: `package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis)
}`,
        solution: `package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis) // 8
}`,
        explanation: 'preis erhält 10 und rabatt erhält 2. endpreis rechnet 10 minus 2 und speichert 8. fmt.Println gibt dann 8 aus. Spätere Zeilen sehen immer nur den aktuell gespeicherten Wert einer Variable, nicht ihren Verlauf.',
        question: 'Was steht in einer Variable, nachdem sie neu beschrieben wurde?',
        choices: ['Nur der erste Wert', 'Nur der zuletzt gespeicherte Wert', 'Alle Werte zugleich'],
        answer: 1,
        feedback: 'Eine Variable hält immer nur ihren aktuellen Wert; ältere Werte werden überschrieben.',
      },
      {
        id: 'go-functions-1',
        title: 'Eigene Funktionen ohne Parameter',
        minutes: 10,
        body: `Eine eigene Funktion bündelt Anweisungen unter einem Namen. Mit func name() legst du sie an, der Körper steht in geschweiften Klammern. Die Definition allein führt den Körper noch nicht aus. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. So lässt sich derselbe Ablauf mehrfach verwenden. Diese erste Funktion bekommt noch keine Eingaben und liefert kein eigenes Ergebnis zurück; sie führt lediglich ihre festgelegten Anweisungen aus.`,
        why: 'Wiederkehrende Schritte brauchen nur noch eine gemeinsame Definition.',
        code: `package main

import "fmt"

func pausche() {
	fmt.Println("Pause machen")
}

func main() {
	pausche()
	pausche()
}`,
        codeNote: 'func main() ist der Startpunkt; jeder Aufruf von pausche() startet den Körper erneut.',
        task: 'Lies Definition und Aufruf getrennt: Was geschieht beim Lesen der Definition allein, und was erst beim Aufruf? Wie oft erscheint die Ausgabe bei zwei Aufrufen? Optional: Füge einen dritten Aufruf hinzu.',
        starter: `package main

import "fmt"

func pausche() {
	fmt.Println("Pause machen")
}

func main() {
	pausche()
	pausche()
}`,
        solution: `package main

import "fmt"

func pausche() {
	fmt.Println("Pause machen")
}

func main() {
	pausche()
	pausche()
	pausche() // Vorhersage: dreimal "Pause machen"
}`,
        explanation: 'Die Definition legt nur fest, welche Anweisungen zum Namen pausche gehören; sie gibt noch nichts aus. Jeder Aufruf startet den Körper erneut. Mit drei Aufrufen erscheint „Pause machen“ dreimal, obwohl der Körper nur einmal geschrieben steht.',
        question: 'Wann läuft der Körper einer solchen Funktion?',
        choices: ['Beim Aufruf', 'Nur beim Schreiben der Definition', 'Bei jedem Paketimport'],
        answer: 0,
        feedback: 'Die Definition stellt die Funktion bereit. Ein Aufruf wie pausche() startet ihre Anweisungen.',
      },
      {
        id: 'go-functions-2',
        title: 'Eingaben annehmen und Ergebnisse zurückgeben',
        minutes: 11,
        body: `Ein Parameter ist ein Name für eine Eingabe der Funktion und steht in den runden Klammern der Definition. Beim Aufruf setzt du dort einen konkreten Wert ein, das Argument. Mit return gibt die Funktion ein Ergebnis an die aufrufende Stelle zurück und beendet den Aufruf. return ist keine Konsolenausgabe: fmt.Println zeigt etwas an, während return einen Wert für das weitere Programm bereitstellt. Speichere das Ergebnis ruhig in einer Variablen.`,
        why: 'Berechnungen werden mit unterschiedlichen Eingaben wiederverwendbar und prüfbar.',
        code: `package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100))
}`,
        codeNote: 'float64 hinter den Klammern ist der Rückgabetyp; return liefert den Wert des selben Typs.',
        task: 'Verfolge den Aufruf brutto(100): Welcher Wert kommt als Parameter an, was liefert return, und welche Zeile macht das Ergebnis sichtbar? Sage die Ausgabe voraus. Optional: Ändere nur das Argument auf 50.',
        starter: `package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100))
}`,
        solution: `package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100)) // Vorhersage: 119
}`,
        explanation: 'Beim Aufruf wird 100 zum Wert des Parameters netto. return beendet den Aufruf mit dem Wert 119; dieser Wert steht dann in der äußeren fmt.Println-Anweisung und wird erst dort sichtbar. Parameter und Rückgabe transportieren den Wert, fmt.Println zeigt ihn nur an.',
        question: 'Wozu dient return in einer Funktion?',
        choices: ['Zum automatischen Anzeigen', 'Zur Rückgabe an die aufrufende Stelle', 'Zum Umbenennen aller Variablen'],
        answer: 1,
        feedback: 'return liefert einen Wert und beendet den aktuellen Funktionsaufruf. Für eine sichtbare Ausgabe brauchst du weiterhin etwa fmt.Println.',
      },
    ],
  },
  {
    id: 'core',
    title: 'Go-Typen und Datenstrukturen',
    level: 'Aufbau',
    icon: '🧩',
    description: 'Scheiben, Maps, Wertkopien, Zeiger, Strukturen, Methoden und Schnittstellen.',
    lessons: [
      {
        id: 'go-slices-deep',
        title: 'Scheiben kopieren und wachsen lassen',
        minutes: 9,
        body: `Eine Scheibe besteht aus einem Zeiger auf das unterliegende Array, einer Länge und einer Kapazität. append fügt Einträge hinzu; wenn der Platz nicht reicht, stellt Go ein größeres Array bereit und kopiert die Werte über. Zwei Scheiben können deshalb auf dasselbe Array verweisen, auch wenn sie unterschiedliche Längen haben. Eine Scheibe an eine andere zuzuweisen kopiert nur die Kopfdaten, nicht die Werte im Array. Prüfe nach append, ob beide Scheiben dieselben Inhalte zeigen.`,
        why: 'Mitgeteilte Unterliegende Arrays erklären überraschende Änderungen an Scheiben.',
        code: `package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr)
}`,
        codeNote: 'append kann ein neues Array anlegen; dann sind zahlen und mehr unabhängig voneinander.',
        task: 'Verfolge den Diff: Teilen zahlen und mehr nach append dasselbe Array? Was wird für beide Scheiben ausgegeben, und welche Zeile verändert Inhalte beiderseits? Sage die Ausgaben voraus. Optional: Kopiere die Scheibe vor append mit append([]int{}, zahlen...).',
        starter: `package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr)
}`,
        solution: `package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr) // [99 2 3] [1 2 3 4]
}`,
        explanation: 'Das Start-Array hat genau Platz für drei Elemente, also legt append für mehr ein neues Array an. zahlen und mehr verweisen danach auf unterschiedliche Arrays; zahlen[0] = 99 ändert nur zahlen. Die Ausgabe ist [99 2 3] und danach [1 2 3 4].',
        question: 'Was kopiert das Zuweisen einer Scheibe an eine andere?',
        choices: ['Nur die Kopfdaten', 'Auch das unterliegende Array', 'Nichts'],
        answer: 0,
        feedback: 'Nur Zeiger, Länge und Kapazität werden kopiert; das Array bleibt geteilt, es sei denn, du kopierst explizit.',
      },
      {
        id: 'go-maps',
        title: 'Map-Schlüssel und Werte',
        minutes: 9,
        body: `Eine Map speichert Werte unter Schlüsseln, zum Beispiel map[string]int für Preise nach Produktname. Du liest einen Wert mit preise["Heft"] und schreibst mit preise["Heft"] = 3. Ein fehlender Schlüssel liefert den Nullwert des Wertetyps, für int also 0. Beim Zuweisen an einen nil-Map entsteht ein Laufzeitabbruch; erstelle Maps mit make oder mit einer Map-Literale. Teste mit einem zweiten Rückgabewert, ob ein Schlüssel wirklich vorhanden ist.`,
        why: 'Preise oder Bestände lassen sich schnell nach einem Namen finden.',
        code: `package main

import "fmt"

func main() {
	preise := map[string]int{"Heft": 3, "Stift": 2}
	wert, vorhanden := preise["Heft"]
	fmt.Println(wert, vorhanden)
	wert, vorhanden = preise["Lineal"]
	fmt.Println(wert, vorhanden)
}`,
        codeNote: 'Der zweite Rückgabewert sagt, ob der Schlüssel in der Map steht.',
        task: 'Prüfe beide Abfragen: Welcher Wert und welcher Wahrheitswert werden für "Heft" ausgegeben, welche für "Lineal"? Was sagt der zweite Rückgabewert über ein fehlendes Schlüsselpaar aus? Optional: Ändere nur den gesuchten Schlüssel auf "Stift".',
        starter: `package main

import "fmt"

func main() {
	preise := map[string]int{"Heft": 3, "Stift": 2}
	wert, vorhanden := preise["Heft"]
	fmt.Println(wert, vorhanden)
	wert, vorhanden = preise["Lineal"]
	fmt.Println(wert, vorhanden)
}`,
        solution: `package main

import "fmt"

func main() {
	preise := map[string]int{"Heft": 3, "Stift": 2}
	wert, vorhanden := preise["Heft"]
	fmt.Println(wert, vorhanden) // 3 true
	wert, vorhanden = preise["Lineal"]
	fmt.Println(wert, vorhanden) // 0 false
}`,
        explanation: 'Das Komma-ok-Muster liefert für vorhandene Schlüssel den Wert und true. Für den fehlenden Schlüssel "Lineal" liefert es den Nullwert 0 und false. So kannst du unterscheiden, ob ein Schlüssel fehlt oder ob der gespeicherte Wert selbst 0 ist.',
        question: 'Was liefert der zweite Rückgabewert bei einem fehlenden Schlüssel?',
        choices: ['Den Schlüssel selbst', 'false', 'Den Nullwert des Schlüssels'],
        answer: 1,
        feedback: 'fehlend → ok ist false; vorhanden → ok ist true.',
      },
      {
        id: 'go-value-semantics',
        title: 'Wertkopien verstehen',
        minutes: 9,
        body: `Zuweisungen in Go kopieren Werte. Bei einem Slice wird nur der Kopf kopiert: Zeiger, Länge und Kapazität. Beide Slices zeigen danach auf dasselbe unterliegende Array; eine Änderung über den Index einer Scheibe ist über die andere sichtbar. Ganzzahlen, Text und bool-Werte dagegen sind unabhängige Kopien. Wenn du eine vollständige Kopie eines Slice willst, musst du ein neues Array anlegen und die Einträge einzeln kopieren.`,
        why: 'Gemeinsame Arrays erklären, warum eine scheinbar lokale Änderung andere Stellen betrifft.',
        code: `package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0])
}`,
        codeNote: 'kopie := liste kopiert den Slice-Kopf, nicht die Elemente im Array.',
        task: 'Verfolge die beiden Scheiben: Sind sie nach der Zuweisung unabhängig? Welcher Wert wird für liste[0] ausgegeben, nachdem kopie[0] geändert wurde? Sage beide Ausgaben voraus. Optional: Ersetze die Zuweisung durch eine echte Element-für-Element-Kopie.',
        starter: `package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0])
}`,
        solution: `package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0]) // 9 9
}`,
        explanation: 'Nach kopie := liste zeigen beide Scheiben auf dasselbe unterliegende Array. kopie[0] = 9 ändert daher das geteilte Array, und liste[0] liest denselben Wert 9. Die Scheiben sind nicht unabhängig; nur der Kopf wurde kopiert.',
        question: 'Was wird bei kopie := liste kopiert?',
        choices: ['Nur die Kopfdaten der Scheibe', 'Auch alle Elemente im Array', 'Gar nichts'],
        answer: 0,
        feedback: 'Zeiger, Länge und Kapazität werden kopiert; das Array bleibt geteilt.',
      },
      {
        id: 'go-pointers',
        title: 'Zeiger und geteilte Werte',
        minutes: 10,
        body: `Ein Zeiger speichert die Speicheradresse eines Werts. Mit &name erhältst du die Adresse, mit *name liest oder schreibst du den Wert an dieser Adresse. Eine Funktion erhält normalerweise eine Kopie; übergibst du stattdessen einen Zeiger, kann die Funktion den ursprünglichen Wert ändern. Zeiger sind nützlich, um große Daten ohne Kopie weiterzureichen oder einen fehlenden Wert durch nil darzustellen. Dereferenziere niemals einen nil-Zeiger.`,
        why: 'Über Zeiger können mehrere Stellen denselben Wert lesen und ändern.',
        code: `package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte)
}`,
        codeNote: '&punkte liefert die Adresse, *zeiger greift auf den Wert dahinter zu.',
        task: 'Verfolge die Adresse: Was speichert zeiger, welche Wirkung hat *zeiger = 7, und welche Ausgabe ergibt sich für punkte? Optional: Ändere nur den neuen Wert auf 0.',
        starter: `package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte)
}`,
        solution: `package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte) // 7
}`,
        explanation: 'zeiger speichert die Speicheradresse von punkte. *zeiger = 7 schreibt den Wert 7 an genau diese Adresse, also verändert es die ursprüngliche Variable. fmt.Println gibt danach 7 aus. Die beiden Namen beziehen sich auf denselben Speicherort.',
        question: 'Was bedeutet &punkte?',
        choices: ['Der Wert von punkte', 'Die Speicheradresse von punkte', 'Eine Kopie von punkte'],
        answer: 1,
        feedback: '& liefert die Adresse, mit * greift man auf den Wert an der Adresse zu.',
      },
      {
        id: 'go-structs',
        title: 'Strukturen',
        minutes: 9,
        body: `Eine Struktur fasst benannte Felder unterschiedlicher Typen zusammen, zum Beispiel ein Produkt mit Name und Preis in Cent. Du erstellst eine Struktur mit produkt := Produkt{Name: "Heft", Preis: 3}. Mit dem Punkt liest und schreibst du Felder, zum Beispiel produkt.Preis. Strukturen werden wie andere Werte kopiert: Eine Zuweisung kopiert alle Felder. Verknüpfte Felder bleiben dennoch dieselben Werte, keine Verweise auf andere Strukturen.`,
        why: 'Zusammengehörige Daten bleiben über benannte Felder zugeordnet.',
        code: `package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis)
}`,
        codeNote: 'type Produkt struct definiert den Typ außerhalb von func main(); Felder mit großem Anfangsbuchstaben sind außerhalb des Pakets sichtbar.',
        task: 'Lies die Struktur als Schlüssel-Wert-Paare: Welches Feld enthält den Titel, welcher den Preis, und welche beiden Werte werden ausgegeben? Optional: Ändere nur den Preis auf 5.',
        starter: `package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis)
}`,
        solution: `package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis) // Heft 3
}`,
        explanation: 'Name enthält den Text „Heft“ und Preis die Zahl 3. Mit dem Punkt liest man jeweils das passende Feld, und fmt.Println gibt beide Werte in der aufgerufenen Reihenfolge aus: Heft und dann 3.',
        question: 'Wie liest man ein Feld einer Struktur?',
        choices: ['struktur[Feld]', 'struktur.Feld', 'Feld.struktur'],
        answer: 1,
        feedback: 'Mit dem Punkt zuerst die Struktur, dann den Feldnamen.',
      },
      {
        id: 'go-methods',
        title: 'Methoden mit Empfänger',
        minutes: 10,
        body: `Eine Funktion kann an einen Typ gebunden werden; man nennt das eine Methode. Der Empfänger steht in Klammern vor dem Funktionsnamen, zum Beispiel func (p Produkt) PreisMitSteuer() float64. Innerhalb der Methode greift p auf die Felder der Struktur zu. Ein Zeiger-Empfänger, zum Beispiel func (p *Produkt), erlaubt Änderungen an der ursprünglichen Struktur. Wert-Empfänger arbeiten auf einer Kopie und verändern das Original nicht.`,
        why: 'Methoden verbinden Daten mit den Operationen, die auf ihnen sinnvoll sind.',
        code: `package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.MitSteuer())
}`,
        codeNote: 'Der Wert-Empfänger p kopiert die Struktur; float64(p.Preis) wandelt int in float64 um.',
        task: 'Verfolge den Aufruf: Welchen Wert hat p.Preis, was rechnet die Methode, und welche Ausgabe erscheint? Sage die Methode für Preis 3 voraus. Optional: Ändere nur den Preis in der Struktur auf 7.',
        starter: `package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.MitSteuer())
}`,
        solution: `package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Heft", Preis: 3}
	fmt.Println(artikel.MitSteuer()) // 3.57
}`,
        explanation: 'Mit dem Wert-Empfänger wird artikel kopiert in p. p.Preis ist 3, float64(3) mal 1.19 ergibt 3.57. Die Methode liefert 3.57 und fmt.Println gibt es aus. Das Original artikel bleibt unverändert.',
        question: 'Was bewirkt ein Wert-Empfänger in einer Methode?',
        choices: ['Er ändert das Original dauerhaft', 'Er arbeitet auf einer Kopie', 'Er löscht die Struktur'],
        answer: 1,
        feedback: 'Der Empfänger erhält eine Kopie der Struktur; Änderungen an p betreffen nicht die ursprüngliche Variable.',
      },
      {
        id: 'go-interfaces',
        title: 'Schnittstellen',
        minutes: 10,
        body: `Eine Schnittstelle beschreibt, welche Methoden ein Typ besitzen muss, zum Beispiel type Preisträger interface { Preis() int }. Jeder Typ, der diese Methode hat, erfüllt die Schnittstelle automatisch; es gibt kein explizites Implementieren. Das erlaubt es, verschiedene Typen über dieselbe Schnittstelle zu behandeln. Eine Variable vom Schnittstellentyp kann jeden Wert aufnehmen, der die geforderten Methoden bereitstellt. Prüfe vor dem Gebrauch, ob ein Wert die Schnittstelle erfüllt.`,
        why: 'Verschiedene Typen lassen sich austauschbar über gemeinsame Methoden nutzen.',
        code: `package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag())
}`,
        codeNote: 'Heft erfüllt Bezahlbar implizit durch die Methode Betrag; es gibt kein separates Implements-Schlüsselwort.',
        task: 'Prüfe den Vertrag: Erfüllt Heft die Schnittstelle Bezahlbar, welche Methode muss es haben, und welche Ausgabe ergibt z.Betrag()? Optional: Ändere nur den Preis auf 8.',
        starter: `package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag())
}`,
        solution: `package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag()) // 5
}`,
        explanation: 'Heft besitzt die geforderte Methode Betrag() int und erfüllt Bezahlbar daher automatisch, ohne ein explizites Schlüsselwort. Die Variable z vom Schnittstellentyp nimmt den Heft-Wert auf und z.Betrag() liefert den gespeicherten Preis 5.',
        question: 'Wie erfüllt ein Typ eine Schnittstelle in Go?',
        choices: ['Durch explizites Implements', 'Automatisch, wenn alle Methoden vorhanden sind', 'Nur über Vererbung'],
        answer: 1,
        feedback: 'Go prüft implizit: Hat der Typ alle geforderten Methoden, erfüllt er die Schnittstelle.',
      },
      {
        id: 'go-nil-empty',
        title: 'nil und leere Werte unterscheiden',
        minutes: 8,
        body: `nil bedeutet „kein Wert“ und ist der Nullwert für Zeiger, Slices, Maps, Funktionen und Schnittstellen. Ein leerer Slice []int{} hat dagegen Länge 0, ist aber nicht nil. Das ist wichtig: Auf einen nil-Slice kannst du zugreifen und liest den Nullwert; in eine nil-Map zu schreiben führt zum Laufzeitabbruch. structs haben keine nil-Werte; ihre Felder erhalten die Nullwerte ihres Typs. Prüfe gezielt auf nil, bevor du Werte beschreibst.`,
        why: 'nil und leer verhalten sich unterschiedlich, besonders beim Schreiben.',
        code: `package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste))
	liste[0] = 1
}`,
        codeNote: 'Der Starter bricht mit einem Laufzeitfehler ab, da ein nil-Slice keine Elemente hat.',
        task: 'Lies den Code wie einen Audit: Was ist der Unterschied zwischen nil und leer, an welcher Stelle bricht das Programm ab, und wie würdest du den Slice sicher anlegen? Optional: Ersetze die Deklaration durch liste := []int{}.',
        starter: `package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste))
	liste[0] = 1
}`,
        solution: `package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste)) // 0, sicher lesbar
	if liste == nil {
		fmt.Println("nil")
	}
}`,
        explanation: 'var liste []int erzeugt einen nil-Slice mit Länge 0; das Lesen von len ist sicher und gibt 0 aus. Ein Schreiben wie liste[0] = 1 würde jedoch mit einem Laufzeitabbruch enden, weil kein Array dahintersteckt. Ein leerer Slice []int{} wäre dagegen nicht nil und beschreibbar.',
        question: 'Was ist der Unterschied zwischen nil und einem leeren Slice?',
        choices: ['Es gibt keinen Unterschied', 'nil ist kein Wert, ein leerer Slice hat Länge 0', 'Nur leere Slices haben Elemente'],
        answer: 1,
        feedback: 'nil bedeutet nicht vorhanden; []int{} ist vorhanden, aber leer.',
      },
    ],
  },
  {
    id: 'runtime',
    title: 'Laufzeit, Module und Nebenläufigkeit',
    level: 'Fortgeschritten',
    icon: '⚙️',
    description: 'Fehler, Pakete, Tests, Ressourcen, Goroutinen, Kontext und HTTP-APIs.',
    lessons: [
      {
        id: 'go-errors',
        title: 'Fehler explizit behandeln',
        minutes: 9,
        body: `Go wirft Fehler nicht automatisch, sondern gibt sie als eigenen Rückgabewert zurück, meist an letzter Stelle. Ein Fehler hat den Typ error; nil bedeutet, alles verlief gut. Prüfe mit if err != nil unmittelbar nach einem Aufruf, ob etwas schiefging, und reagiere dort, zum Beispiel mit einer Rückgabe oder einer Meldung. Ein ignorierter Fehler kann später zu stillschweigend falschen Ergebnissen führen. Jede Funktion, die scheitern kann, sollte den Vertrag durch den Fehlerrückgabewert dokumentieren.`,
        why: 'Fehler werden dort sichtbar, wo sie entstehen, statt später Ursachen zu verwischen.',
        code: `package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("nicht verfügbar")
}

func main() {
	wert, err := leseZahl("Heft")
	if err != nil {
		fmt.Println("Fehler:", err)
		return
	}
	fmt.Println(wert)
}`,
        codeNote: 'if err != nil prüft direkt nach dem Aufruf; return beendet main frühzeitig bei einem Fehler.',
        task: 'Verfolge den Pfad: Welchen Rückgabewert liefert leseZahl, was prüft if err != nil, und welche Ausgabe erscheint? Optional: Ersetze nur die Meldung durch einen eigenen Text.',
        starter: `package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("nicht verfügbar")
}

func main() {
	wert, err := leseZahl("Heft")
	if err != nil {
		fmt.Println("Fehler:", err)
		return
	}
	fmt.Println(wert)
}`,
        solution: `package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("nicht verfügbar")
}

func main() {
	wert, err := leseZahl("Heft")
	if err != nil {
		fmt.Println("Fehler:", err)
		return
	}
	fmt.Println(wert) // Fehler: nicht verfügbar
}`,
        explanation: 'leseZahl liefert immer den Wert 0 und einen Fehler. if err != nil erkennt den Fehler, gibt „Fehler: nicht verfügbar“ aus und beendet main mit return. fmt.Println(wert) wird daher nie erreicht und der Wert 0 nie ausgegeben.',
        question: 'Was bedeutet err == nil nach einem Aufruf?',
        choices: ['Es trat ein Fehler auf', 'Alles verlief gut', 'Der Wert ist 0'],
        answer: 1,
        feedback: 'nil signalisiert, dass kein Fehler vorliegt und der normale Rückgabewert verwendet werden kann.',
      },
      {
        id: 'go-error-wrapping',
        title: 'Fehler umschließen und prüfen',
        minutes: 10,
        body: `Mit fmt.Errorf und dem Verb %w kannst du einen Fehler umschließen und zusätzliche Informationen hinzufügen, ohne den ursprünglichen Fehler zu verlieren. Später prüfst du mit errors.Is, ob ein bestimmter Fehler in der Kette steckt, und mit errors.As, ob ein Fehler einen bestimmten Typ hat. So unterscheidst du erwartete Fehler, zum Beispiel „nicht gefunden“, von technischen Problemen. Ein verdeckter Fehler ohne %w ist für errors.Is nicht mehr auffindbar.`,
        why: 'Ursachen bleiben in einer Fehlerkette nachvollziehbar.',
        code: `package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element nicht gefunden")

func suche(id int) error {
	return fmt.Errorf("suche %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden))
}`,
        codeNote: 'errors.Is durchsucht die Kette umschlossener Fehler; %w macht die Verpackung sichtbar.',
        task: 'Verfolge die Kette: Welchen Fehler erzeugt suche(7), wird errors.Is ihn als errNichtGefunden erkennen, und welche Ausgabe erscheint? Optional: Ersetze nur %w durch %s und lies die Auswirkung auf errors.Is voraus.',
        starter: `package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element nicht gefunden")

func suche(id int) error {
	return fmt.Errorf("suche %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden))
}`,
        solution: `package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element nicht gefunden")

func suche(id int) error {
	return fmt.Errorf("suche %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden)) // true
}`,
        explanation: '%w verpackt den ursprünglichen Fehler in einen neuen Fehler mit zusätzlichem Kontext. errors.Is sucht die ganze Kette durch und findet errNichtGefunden wieder, deshalb lautet die Ausgabe true. Ohne %w wäre der Ursprungsfehler verdeckt.',
        question: 'Wozu dient %w in fmt.Errorf?',
        choices: ['Nur für die Textformatierung', 'Zum Umschließen eines Fehlers mit Ursache', 'Zum Ignorieren des Fehlers'],
        answer: 1,
        feedback: '%w bewahrt den ursprünglichen Fehler für errors.Is auf, sodass er später wiedererkannt werden kann.',
      },
      {
        id: 'go-packages-modules',
        title: 'Pakete und Module',
        minutes: 10,
        body: `Ein Paket fasst zusammengehörigen Code in einem Ordner zusammen. Der Paketname folgt auf package und muss in allen Dateien des Ordners identisch sein. Nur Namen mit großem Anfangsbuchstaben sind außerhalb des Pakets sichtbar. Ein Modul wird mit go init gestartet und durch eine Datei go.mod mit einem Modulpfad identifiziert. Andere Pakete importierst du mit diesem Pfad und dem Paketnamen. Halte Pakete klein und benenne sie nach ihrer Aufgabe.`,
        why: 'Sichtbarkeitsregeln schützen interne Details und legen eine öffentliche Schnittstelle fest.',
        code: `// Datei: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// Datei: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50))
}`,
        codeNote: 'Zwei Dateien in einem Modul mit go.mod; ausführen mit go run main.go im Modulordner.',
        task: 'Prüfe die beiden Dateien: Welcher Name ist außerhalb des Pakets sichtbar, welcher Modulpfad wird importiert, und welche Ausgabe erscheint? Optional: Ändere nur den Betrag auf 3.75.',
        starter: `// Datei: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// Datei: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50))
}`,
        solution: `// Datei: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// Datei: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50)) // 250
}`,
        explanation: 'CentBetrag beginnt mit einem Großbuchstaben und ist deshalb außerhalb des Pakets sichtbar; eine kleingeschriebene Funktion bliebe intern. Der Import nutzt den Modulpfad beispiel.de/warenkorb/preis und den Paketnamen preis. 2.50 mal 100 ergibt 250, die Ganzzahlumwandlung liefert 250.',
        question: 'Welche Namen sind außerhalb eines Pakets sichtbar?',
        choices: ['Alle Namen', 'Nur Namen mit großem Anfangsbuchstaben', 'Nur Funktionsnamen'],
        answer: 1,
        feedback: 'Der große Anfangsbuchstabe ist die Exportregel in Go: Nur exportierte Namen können von anderen Paketen verwendet werden.',
      },
      {
        id: 'go-testing',
        title: 'Tests schreiben und lesen',
        minutes: 11,
        body: `Das Paket testing stellt test-Funktionen bereit, die mit Test beginnen und *testing.T als Parameter erhalten. t.Error oder t.Fail markieren einen fehlgeschlagenen Test, wenn die tatsächliche Ausgabe von der Erwartung abweicht. Tabellengestützte Tests fassen viele Fälle in einer Liste zusammen und laufen jeden Fall mit t.Run. Prüfe Normalfälle, Grenzwerte und ungültige Eingaben getrennt. Ein bestandener Test belegt nur die geprüften Fälle, nicht die gesamte Korrektheit.`,
        why: 'Tests machen Änderungen überprüfbar und bewahren Regeln vor Regressionen.',
        code: `package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; will %d", got, want)
	}
}`,
        codeNote: 'Datei endet auf _test.go; ausführen mit go test ./... im Modulordner.',
        task: 'Lies den Test als Spezifikation: Welcher Aufruf wird geprüft, welcher Wert wird erwartet, und was passiert bei einer Abweichung? Optional: Ergänze nur einen weiteren Fall für summe(0, 0).',
        starter: `package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; will %d", got, want)
	}
}`,
        solution: `package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; will %d", got, want)
	}
}

func TestSummeNull(t *testing.T) {
	got := summe(0, 0)
	want := 0
	if got != want {
		t.Errorf("summe(0, 0) = %d; will %d", got, want)
	}
}`,
        explanation: 'summe(2, 3) liefert 5, was dem erwarteten Wert entspricht; t.Errorf wird nicht aufgerufen und der Test besteht. Bei einer Abweichung würde t.Errorf die Differenz ins Testergebnis schreiben und den Test als fehlgeschlagen markieren. Der zusätzliche Fall sichert den Grenzwert 0 ab.',
        question: 'Was markiert einen fehlgeschlagenen Test?',
        choices: ['fmt.Println', 't.Errorf bei Abweichung', 'Ein return-Wert'],
        answer: 1,
        feedback: 't.Errorf schreibt die Abweichung ins Testergebnis und markiert den Test als fehlgeschlagen, ohne das Programm abzubrechen.',
      },
      {
        id: 'go-defer',
        title: 'Ressourcen mit defer freigeben',
        minutes: 9,
        body: `defer plant einen Funktionsaufruf für den Zeitpunkt, an dem die umgebende Funktion zurückkehrt. Egal ob die Funktion normal endet oder durch einen Fehler vorzeitig beendet wird, der aufgeschobene Aufruf läuft dennoch. Das ist ideal, um Dateien zu schließen oder Ressourcen freizugeben, direkt nach dem Öffnen. Mehrere defer-Aufrufe werden in umgekehrter Reihenfolge ausgeführt, zuletzt aufgeschoben wird zuerst ausgeführt. Öffne eine Ressource und plane ihre Freigabe im selben Schritt.`,
        why: 'Freigaben geschehen auch bei frühen Fehler-Returns zuverlässig.',
        code: `package main

import "fmt"

func main() {
	defer fmt.Println("Puffer leeren")
	defer fmt.Println("Datei schließen")
	fmt.Println("Arbeit erledigt")
}`,
        codeNote: 'Ohne externe Datei: defer zeigt die Reihenfolge der Aufgeschobenen; in der Praxis schließt man damit etwa Dateien.',
        task: 'Verfolge die drei Zeilen: Welche Ausgabe erscheint zuerst, wann laufen die aufgeschobenen Aufrufe, und in welcher Reihenfolge? Optional: Füge einen dritten defer hinzu.',
        starter: `package main

import "fmt"

func main() {
	defer fmt.Println("Puffer leeren")
	defer fmt.Println("Datei schließen")
	fmt.Println("Arbeit erledigt")
}`,
        solution: `package main

import "fmt"

func main() {
	defer fmt.Println("Puffer leeren")
	defer fmt.Println("Datei schließen")
	defer fmt.Println("Speicher freigeben")
	fmt.Println("Arbeit erledigt")
}`,
        explanation: 'fmt.Println("Arbeit erledigt") läuft sofort und gibt zuerst aus. Wenn main zurückkehrt, laufen die defer-Aufrufe in umgekehrter Anmeldeordnung: zuerst „Speicher freigeben“, dann „Puffer leeren“, zuletzt „Datei schließen“. Auch ein früher return würde die aufgeschobenen Aufrufe nicht auslassen.',
        question: 'In welcher Reihenfolge laufen mehrere defer-Aufrufe?',
        choices: ['In der Reihenfolge der Planung', 'Umgekehrt zur Planung', 'Gleichzeitig'],
        answer: 1,
        feedback: 'Zuletzt aufgeschoben wird zuerst ausgeführt (Last-In-First-Out).',
      },
      {
        id: 'go-goroutines-channels',
        title: 'Goroutinen und Kanäle',
        minutes: 11,
        body: `Mit go funktionsaufruf startest du einen leichtgewichtigen Nebenläufigkeitsablauf, der unabhängig vom Hauptprogramm läuft. Der Hauptablauf wartet nicht automatisch auf Goroutinen; endet main, endet das gesamte Programm. Ein Kanal vom Typ chan int überträgt Werte zwischen Goroutinen: <-chan sendet oder empfängt je nach Pfeilrichtung. Kanaloperationen blockieren, bis die Gegenstelle bereit ist. Nutze Kanäle, um Ergebnisse sicher zu übergeben, statt gemeinsame Variablen ohne Schutz zu ändern.`,
        why: 'Goroutinen erledigen Arbeiten nebenbei, Kanäle machen den Austausch sicher.',
        code: `package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal)
}`,
        codeNote: 'chan<- int darf nur senden; <-kanal empfängt. Der Hauptablauf wartet auf den Empfang.',
        task: 'Verfolge den Datenfluss: Welchen Wert sendet die Goroutine, welchen Wert empfängt der Hauptablauf, und warum endet das Programm nicht zu früh? Optional: Ändere nur die gesendete Zahl auf 3.',
        starter: `package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal)
}`,
        solution: `package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal) // 7
}`,
        explanation: 'go sende(kanal) startet die Goroutine neben dem Hauptablauf. Die Goroutine sendet die 7 in den Kanal, und fmt.Println(<-kanal) empfängt sie. Der Empfang blockiert, bis der Wert da ist, deshalb wartet main und das Programm endet nicht zu früh. Die Ausgabe ist 7.',
        question: 'Was passiert, wenn main vor einer Goroutine endet?',
        choices: ['Die Goroutine wartet ewig', 'Das gesamte Programm endet', 'Die Goroutine wiederholt sich'],
        answer: 1,
        feedback: 'Beendet sich main, läuft kein Go-Code mehr; gestartete Goroutinen werden nicht weiter ausgeführt.',
      },
      {
        id: 'go-context',
        title: 'Kontext und Abbruch',
        minutes: 10,
        body: `context.Context trägt Fristen, Abbruchsignale und Werte über API- und Funktionsgrenzen hinweg. context.WithCancel erzeugt einen Kontext mit einer Abbruchsfunktion; ruft man sie auf, erfahren alle Empfänger über den Kontext vom Abbruch. ctx.Done() liefert einen Kanal, der geschlossen wird, sobald ein Abbruch vorliegt. Eine Goroutine prüft diesen Kanal und beendet ihre Arbeit sauber. Ein Abbruch unterbricht keine laufende Zwischenschritt selbst; er signalisiert nur den Stopp.`,
        why: 'Lange Abfragen lassen sich steuern und bei Bedarf sauber beenden.',
        code: `package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "abgebrochen"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal)
}`,
        codeNote: 'context.WithCancel erstellt einen abbrechbaren Kontext; der Abbruch wird über den geschlossenen Kanal ctx.Done() sichtbar.',
        task: 'Verfolge den Abbruch: Wird der Kontext abgebrochen, bevor die Goroutine liest, welche Meldung sendet sie, und was bedeutet ctx.Done()? Optional: Denke darüber nach, was passiert, wenn der Abbruch nie aufgerufen wird.',
        starter: `package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "abgebrochen"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal)
}`,
        solution: `package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "abgebrochen"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal) // abgebrochen
}`,
        explanation: 'context.WithCancel liefert einen Kontext und eine Abbruchsfunktion. abbrechen() schließt den Kanal ctx.Done(), worauf die Goroutine weiterläuft und „abgebrochen“ sendet. Der Hauptablauf empfängt die Meldung und gibt sie aus. Ohne abbrechen() würde der Hauptablauf auf <-kanal warten, bis der Kontext anders beendet wird.',
        question: 'Was bedeutet ctx.Done()?',
        choices: ['Ein Kanal, der bei Abbruch geschlossen wird', 'Der aktuelle Zeitstempel', 'Eine Kopie des Kontexts'],
        answer: 0,
        feedback: 'ctx.Done wird geschlossen, sobald der Kontext abgebrochen oder seine Frist abgelaufen ist; Empfänger können darauf reagieren.',
      },
      {
        id: 'go-http-json',
        title: 'HTTP-Antworten und JSON prüfen',
        minutes: 12,
        body: `Eine HTTP-Antwort kann technisch ankommen, aber dennoch einen Fehlerstatus wie 404 tragen; resp.StatusCode zeigt das an. JSON-Daten decodierst du mit json.Unmarshal in eine Struktur oder Map. Prüfe zuerst den Status, dann die Form der Daten, und verwende lieber gezielte Strukturen als map[string]any, damit fehlende oder falsche Typen auffallen. Ein erfolgreicher HTTP-Status garantiert noch keine inhaltlich gültigen Daten. Behandle den Netzwerkfehler und den Dekodierfehler getrennt.`,
        why: 'Eine empfangene Antwort ist noch kein verlässlicher Datensatz.',
        code: `package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{\"betrag\": 12, \"wahr\": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("fehlerhaft:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"])
}`,
        codeNote: 'json.Unmarshal wandelt JSON-Bytes in Go-Werte um; Map-Schlüssel entsprechen den Feldern im JSON.',
        task: 'Prüfe die Dekodierung: Welche JSON-Felder landen in welchen Map-Schlüsseln, was gibt json.Unmarshal bei gültigen Daten zurück, und welche Ausgabe erscheint? Optional: Ändere nur die Zahl im JSON auf 7.',
        starter: `package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{\"betrag\": 12, \"wahr\": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("fehlerhaft:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"])
}`,
        solution: `package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{\"betrag\": 12, \"wahr\": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("fehlerhaft:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"]) // 12 true
}`,
        explanation: 'Das JSON-Feld betrag landet unter dem Schlüssel „betrag“ mit dem Wert 12, wahr unter „wahr“ mit dem Wert true. Bei gültigem JSON liefert json.Unmarshal nil als Fehler, deshalb wird die if-Bedingung übersprungen und die Werte ausgegeben. Ein falscher Typ oder fehlerhaftes JSON würde stattdessen den Fehlerpfad nehmen.',
        question: 'Was garantiert ein erfolgreicher HTTP-Status allein nicht?',
        choices: ['Dass der Body lesbar ist', 'Dass die Daten inhaltlich gültig sind', 'Dass JSON decodiert werden kann'],
        answer: 1,
        feedback: 'Der Status sagt nur, dass die Antwort ankam. Inhalt, Form und Typen müssen vom Programm separat geprüft werden.',
      },
    ],
  },
  {
    id: 'professional',
    title: 'Professionell prüfen und liefern',
    level: 'Praxis',
    icon: '🛠️',
    description: 'Rennbedingungen, KI-Reviews, Refactoring, Werkzeuge und ein Abschlussprojekt.',
    lessons: [
      {
        id: 'go-race-conditions',
        title: 'Rennbedingungen erkennen',
        minutes: 10,
        body: `Wenn mehrere Goroutinen gleichzeitig dieselbe Variable lesen und schreiben, ohne Abstimmung, entsteht eine Rennbedingung. Das Ergebnis hängt dann von der zeitlichen Reihenfolge ab und ist bei jedem Lauf anders. Ein gemeinsamer Zähler ohne Schutz ist ein klassisches Beispiel. go test -race entdeckt solche Zugriffe zur Laufzeit. Nutze zum Schutz sync.Mutex mit Lock und Unlock oder atomare Operationen aus sync/atomic. Sei vorsichtig: Auch scheinbar kurze Zugriffe können kollidieren.`,
        why: 'Datenrennen führen zu schwer reproduzierbaren Fehlern in Nebenläufigkeit.',
        code: `package main

import "fmt"

var zaehler int

func inkrementiere() {
	zaehler = zaehler + 1
}

func main() {
	go inkrementiere()
	go inkrementiere()
	fmt.Println(zaehler)
}`,
        codeNote: 'Dieses Beispiel hat ein Datenrennen; go test -race oder go run -race macht es sichtbar. Für eine Vorhersage ist das Ergebnis nicht bestimmt.',
        task: 'Prüfe diesen Code wie einen Security-Fund: Werden beide Zugriffe auf zaehler abgestimmt, was kann bei gleichem Zeitablauf unterschiedlich ausgehen, und wie würdest du den Zähler schützen? Optional: Füge nur sync.Mutex mit Lock und Unlock um den Zugriff herum hinzu.',
        starter: `package main

import "fmt"

var zaehler int

func inkrementiere() {
	zaehler = zaehler + 1
}

func main() {
	go inkrementiere()
	go inkrementiere()
	fmt.Println(zaehler)
}`,
        solution: `package main

import (
	"fmt"
	"sync"
)

var zaehler int
var mu sync.Mutex

func inkrementiere(wg *sync.WaitGroup) {
	defer wg.Done()
	mu.Lock()
	zaehler = zaehler + 1
	mu.Unlock()
}

func main() {
	var wg sync.WaitGroup
	wg.Add(2)
	go inkrementiere(&wg)
	go inkrementiere(&wg)
	wg.Wait()
	fmt.Println(zaehler) // Vorhersage: 2
}`,
        explanation: 'Im Starter greifen beide Goroutinen gleichzeitig auf zaehler zu, ohne Lock; das Endergebnis hängt vom Zeitplan ab und kann 0 oder 1 sein. Die Korrektur schützt den Zugriff mit einem Mutex und wartet mit WaitGroup auf beide Goroutinen, sodass verlässlich 2 ausgegeben wird.',
        question: 'Was ist das Hauptproblem bei gleichzeitigen Schreibzugriffen ohne Schutz?',
        choices: ['Das Programm bricht immer ab', 'Das Ergebnis hängt von der Zeit ab und ist unvorhersehbar', 'Goroutinen können nicht gleichzeitig laufen'],
        answer: 1,
        feedback: 'Ohne Abstimmung hängt das Ergebnis von der zeitlichen Reihenfolge ab und ist bei jedem Lauf anders.',
      },
      {
        id: 'go-edge-cases',
        title: 'Randfälle sicher abfangen',
        minutes: 9,
        body: `Leere Scheiben, nil-Maps und Nullwerte sind häufige Quellen für Laufzeitabbrüche. Das Schreiben in eine nil-Map führt sofort zum Abbruch; ein leerer Slice ist dagegen harmlos. Eine leere Struktur hat alle Felder auf ihren Nullwerten. Bei fehlenden Map-Schlüsseln liefert der Zugriff den Nullwert des Wertetyps. Prüfe vor dem Schreiben, ob eine Map initialisiert ist, und nutze den zweiten Rückgabewert, um fehlende Schlüssel von vorhandenem Nullwert zu unterscheiden.`,
        why: 'Randfälle treten bei realen Daten ständig auf und müssen erkannt werden.',
        code: `package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Stift"]
	fmt.Println(wert, ok)

	var lager map[string]int
	lager["Stift"] = 3
}`,
        codeNote: 'Der zweite Teil des Starters bricht mit einem Laufzeitfehler ab, da in eine nil-Map geschrieben wird.',
        task: 'Lies den Code wie einen Audit: Welcher Wert und welcher Wahrheitswert werden für den fehlenden Schlüssel ausgegeben, an welcher Stelle bricht das Programm ab, und wie wäre die Map sicher anzulegen? Optional: Ersetze nur die nil-Map durch make(map[string]int).',
        starter: `package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Stift"]
	fmt.Println(wert, ok)

	var lager map[string]int
	lager["Stift"] = 3
}`,
        solution: `package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Stift"]
	fmt.Println(wert, ok) // 0 false

	lager := make(map[string]int)
	lager["Stift"] = 3
	fmt.Println(lager["Stift"]) // 3
}`,
        explanation: 'Der fehlende Schlüssel liefert den Nullwert 0 und ok ist false. Die nil-Map lager kann gelesen, aber nicht beschrieben werden; der Schreibzugriff löst einen Laufzeitabbruch aus. make(map[string]int) initialisiert die Map, sodass der Schreibzugang funktioniert und 3 ausgegeben wird.',
        question: 'Was passiert beim Schreiben in eine nil-Map?',
        choices: ['Der Wert wird ignoriert', 'Ein Laufzeitabbruch (panic)', 'Die Map wird automatisch erstellt'],
        answer: 1,
        feedback: 'nil-Maps können gelesen, aber nicht beschrieben werden. make erzeugt eine nutzbare, initialisierte Map.',
      },
      {
        id: 'go-ai-review',
        title: 'KI-Änderung prüfen',
        minutes: 11,
        body: `Ein von KI vorgeschlagener Code sieht oft plausibel aus, muss aber den bestehenden Vertrag erfüllen. Lies den Unterschied Zeile für Zeile: Werden andere Eingaben behandelt? Kommen neue Nebenwirkungen hinzu? Bleiben Annahmen unbelegt? Ein typisches Go-Problem ist der Operator ||: Eine Menge von 0 ist gültig, bekommt aber denselben Standard wie ein fehlender Wert. Vergleiche Vorschlag und Original mit konkreten Eingaben, bevor du eine Änderung übernimmst. Übernehme nur Code, dessen Wirkung du selbst erklären kannst.`,
        why: 'KI-Vorschläge müssen gegen den tatsächlichen Vertrag geprüft werden.',
        code: `package main

import "fmt"

func mengeMitStandard(menge int) int {
	if menge == 0 {
		return 1
	}
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,
        codeNote: 'Der Vorschlag behandelt 0 wie einen fehlenden Wert; der Vertrag erlaubt 0 als gültige Menge.',
        task: 'Prüfe diesen KI-Vorschlag gegen den Vertrag: Was gibt die Funktion für die Eingaben 0, 5 und -1 zurück, welche Eingabe verletzt den Vertrag, und wie sähe die Korrektur aus? Optional: Ersetze nur die Bedingung durch die direkte Rückgabe von menge.',
        starter: `package main

import "fmt"

func mengeMitStandard(menge int) int {
	if menge == 0 {
		return 1
	}
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,
        solution: `package main

import "fmt"

func mengeMitStandard(menge int) int {
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,
        explanation: 'Der Vertrag sagt: 0 ist eine gültige Menge und soll unverändert zurückgegeben werden. Der KI-Vorschlag gibt für 0 stattdessen den Standard 1 zurück und verletzt damit den Vertrag. Die Korrektur gibt menge unverändert zurück, sodass 0 als 0 und 5 als 5 ausgegeben werden.',
        question: 'Was ist der stärkste Beleg für eine Korrektur?',
        choices: ['Die Erklärung der KI', 'Der Vertrag und geprüfte Beispiele', 'Eine kürzere Zeilenzahl'],
        answer: 1,
        feedback: 'Prüfbare Erwartungen und nachvollziehbare Änderungen tragen die Entscheidung. Stil und Überzeugungskraft reichen nicht.',
      },
      {
        id: 'go-refactoring',
        title: 'Refactoring ohne Verhaltensänderung',
        minutes: 11,
        body: `Refactoring ändert die innere Struktur, bewahrt aber das vereinbarte Verhalten. Sichere zuerst relevante Beispiele und Grenzwerte ab. Ziehe dann eine wiederholte Regel in eine eigene Funktion, ohne neue Regeln hinzuzufügen. Prüfe danach beide Grenzfälle erneut. Eine Umstrukturierung ist erst abgeschlossen, wenn die Ergebnisse für alle abgesicherten Fälle identisch mit dem Original sind. Vermische Umbau und neue Regeln nicht, sonst ist unklar, ob ein Unterschied beabsichtigt ist.`,
        why: 'Kleine, abgesicherte Umstrukturierungen machen spätere Änderungen nachvollziehbar.',
        code: `package main

import "fmt"

func endpreis(preis int, rabatt int) int {
	if rabatt >= preis {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 100))
}`,
        codeNote: 'Verhalten: rabatt ≥ preis → 0, sonst preis - rabatt; Ergebnisse 70 und 0.',
        task: 'Halte die Ausgangslage fest: Sage die beiden Ausgaben für 100, 30 und 100, 100 voraus. Prüfe dann den vorgeschlagenen Umbau: Bleiben die Grenzregel, die Ergebnisse und keine neuen Regeln gleich? Optional: Ziehe nur die Regel in eine eigene Funktion aus und verfolge beide Grenzfälle erneut.',
        starter: `package main

import "fmt"

func endpreis(preis int, rabatt int) int {
	if rabatt >= preis {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 100))
}`,
        solution: `package main

import "fmt"

func rabattBetrag(preis int, rabatt int) int {
	if rabatt >= preis {
		return preis
	}
	return rabatt
}

func endpreis(preis int, rabatt int) int {
	return preis - rabattBetrag(preis, rabatt)
}

func main() {
	fmt.Println(endpreis(100, 30)) // 70
	fmt.Println(endpreis(100, 100)) // 0
}`,
        explanation: 'Der Originalcode gibt bei 100 und 30 den Wert 70 aus, bei 100 und 100 den Wert 0. Der Umbau berechnet denselben Rabattbetrag unter einem neuen Namen und ändert weder die Grenze noch die Ergebnisse. Deshalb bleiben beide Ausgaben identisch; eine andere Freigrenze wäre dagegen eine fachliche Änderung, kein Refactoring.',
        question: 'Worauf musst du beim Refactoring achten?',
        choices: ['Nur die Zeilenzahl verringern', 'Das beobachtbare Verhalten bleibt identisch', 'Jede Funktion muss neu getestet werden'],
        answer: 1,
        feedback: 'Verhalten und Ergebnisse dürfen sich nicht ändern; nur die innere Struktur darf umgebaut werden.',
      },
      {
        id: 'go-hygiene',
        title: 'Werkzeuge und Konventionen',
        minutes: 9,
        body: `Go bringt Werkzeuge mit, die Code einheitlich machen und Probleme früh finden. gofmt rückt Einrückungen einheitlich ein und entfernt unnötige Leerzeichen. go vet prüft den Code auf häufige Fehler, zum Beispiel formatierte Strings mit falscher Anzahl an Argumenten. go test führt alle Testdateien aus, und go test -race sucht zusätzlich nach Datenrennen. Doc-Kommentare über Typen und Funktionen erklären den Vertrag für andere Entwickler. Halte den Code so, dass er ohne Erklärung verstanden werden kann.`,
        why: 'Einheitlicher Code und statische Prüfungen erleichtern das Lesen fremden Codes.',
        code: `package main

import "fmt"

// Berechnet den Endpreis nach Abzug des Rabatts.
// Rabatt darf den Preis nicht unter null senken.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 120))
}`,
        codeNote: 'Ein Doc-Kommentar beginnt mit dem Namen der Funktion und beschreibt deren Vertrag.',
        task: 'Lies den Kommentar wie einen Vertrag: Welche Regel erklärt der Kommentar, welcher Fall liefert 0, und welche Ausgabe ergibt endpreis(100, 120)? Optional: Ändere nur die Bedingung auf preis < rabatt und vergleiche.',
        starter: `package main

import "fmt"

// Berechnet den Endpreis nach Abzug des Rabatts.
// Rabatt darf den Preis nicht unter null senken.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 120))
}`,
        solution: `package main

import "fmt"

// Berechnet den Endpreis nach Abzug des Rabatts.
// Rabatt darf den Preis nicht unter null senken.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30)) // 70
	fmt.Println(endpreis(100, 120)) // 0
}`,
        explanation: 'Der Kommentar nennt die Regel: Der Rabatt darf den Preis nicht unter null senken. endpreis(100, 30) rechnet 70 und gibt es aus; endpreis(100, 120) wäre -20, was unter null liegt, also gibt die Funktion 0 aus. Ein Doc-Kommentar macht Erwartungen für Leser und KI-Vorschläge sichtbar.',
        question: 'Was beschreibt ein Doc-Kommentar über einer Funktion?',
        choices: ['Nur den Autornamen', 'Den Vertrag und das Verhalten der Funktion', 'Die Zeilennummer des Fehlers'],
        answer: 1,
        feedback: 'Der Vertrag macht Erwartungen für Leser und KI-Vorschläge sichtbar.',
      },
      {
        id: 'go-capstone',
        title: 'Abschlussprojekt: kleine JSON-HTTP-API',
        minutes: 30,
        body: `Baue zum Abschluss ein kleines Paket für eine Preisanfrage. Es akzeptiert eine Produkt-ID, ruft eine übergebene Abfragefunktion auf, prüft den HTTP-Status, decodiert JSON und validiert, dass der Betrag eine nichtnegative Ganzzahl ist. Trenne Paket und Test, sichere den leeren und ungültigen Body ab und prüfe, dass die Eingabedaten nicht verändert werden. Erkläre jeden Rückgabepfad und jede Prüfung, bevor du weitere Funktionen ergänzst. Das Projekt verbindet Module, Fehler, JSON, HTTP und überprüfbare Qualität.`,
        why: 'Ein abgeschlossenes Projekt verbindet alle bisherigen Lektionen zu einer überprüfbaren Einheit.',
        code: `// Datei: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, _ := antwort["betrag"].(float64)
	return int(betrag), nil
}

// Datei: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{\"betrag\": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("erwartet 12, nil; erhalten %d, %v", got, err)
	}
}`,
        codeNote: 'Zwei Dateien in einem Paket; go test ./... prüft den Vertrag. Die Abfragefunktion ersetzt einen echten Server für lokale Übungen.',
        task: 'Prüfe dieses Paket gegen den Vertrag: Welche Rückgabepfade gibt es, welche Prüfung fehlt für negative Beträge, und wird der Body verändert? Sage für eine Antwort mit Betrag -5 voraus, was der Starter tut, und was der Vertrag verlangt. Optional: Ergänze nur die Negative-Betrag-Prüfung.',
        starter: `// Datei: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, _ := antwort["betrag"].(float64)
	return int(betrag), nil
}

// Datei: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{\"betrag\": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("erwartet 12, nil; erhalten %d, %v", got, err)
	}
}`,
        solution: `// Datei: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, ok := antwort["betrag"].(float64)
	if !ok || betrag < 0 {
		return 0, fmt.Errorf("betrag darf nicht negativ sein")
	}
	return int(betrag), nil
}

// Datei: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{\"betrag\": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("erwartet 12, nil; erhalten %d, %v", got, err)
	}
	schlecht := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{\"betrag\": -5}")}, nil
	}
	if _, err := LadeBetrag(schlecht, "a"); err == nil {
		t.Error("erwarteter Fehler für negativen Betrag")
	}
}`,
        explanation: 'Der Starter prüft Netzwerkfehler, HTTP-Status und JSON-Dekodierung, lehnt aber negative Beträge nicht ab. Eine Antwort mit Betrag -5 würde daher -5 zurückgegeben, obwohl der Vertrag eine nichtnegative Ganzzahl verlangt. Die Korrektur prüft den Betrag mit einer Typzuweisung nach dem Dekodieren und lehnt fehlende oder negative Beträge mit einem Fehler ab; der Body wird nicht verändert, weil json.Unmarshal kopiert.',
        question: 'Welche Prüfung ergänzt den Vertrag am wichtigsten?',
        choices: ['Nur den HTTP-Status', 'Auch den negativen Betrag ablehnen', 'Mehr Kommentare'],
        answer: 1,
        feedback: 'Der Vertrag verlangt nichtnegative Beträge; ohne Prüfung slippt ein Wert wie -5 durch und würde als gültiger Preis gelten.',
      },
    ],
  },
];