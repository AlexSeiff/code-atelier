var e=[{id:`foundations`,title:`Von null zum ersten Programm`,level:`Einstieg`,icon:`🌱`,description:`Vierzehn kleine Schritte: Werte verstehen, Entscheidungen treffen und erst danach eigene Funktionen schreiben.`,lessons:[{id:`name-ausgeben`,title:`Eine Variable und eine Ausgabe`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Reihe nach gelesen werden. Mit const gibst du einem Wert einen Namen. Hier heißt dieser Name name und der gespeicherte Text lautet Ada. Die Anführungszeichen kennzeichnen Text; sie gehören nicht zur Ausgabe. Die Angabe : string kennzeichnet den Wert als Text. console.log ist eine fertige Ausgabeanweisung der Laufzeitumgebung. Du musst dafür nichts selbst bauen. In den Klammern steht, was ausgegeben werden soll. Das Semikolon beendet jeweils eine Anweisung.`,why:`Benannte Werte machen Informationen wiederverwendbar. Eine Ausgabe zeigt dir, welchen Wert dein Programm gerade verwendet.`,code:`const name: string = "Ada";
console.log(name);`,codeNote:`Eigenständiger Einstieg ohne Imports oder Pakete. Die Beispiele sind Lese- und Schreibübbungen; bei lokaler Ausführung brauchst du eine TypeScript-fähige Umgebung mit Konsole.`,task:`Lies beide Zeilen und erkläre, warum die Ausgabe Ada lautet und nicht name. Ändere danach nur den gespeicherten Text zu deinem Vornamen und sage voraus, was die Konsole zeigt.`,starter:`const name: string = "Ada";
console.log(name);
// Prüfpunkte:
// 1. Welcher Wert steckt in name?
// 2. Gibt console.log den Variablennamen oder den Wert aus?`,solution:`const name: string = "Mira";
console.log(name);
// name enthält jetzt den Text "Mira".
// Die Ausgabe folgt dem Wert: Mira`,explanation:`Die Variable name speichert den Text Ada. console.log erhält den Ausdruck name, liest dazu den gespeicherten Wert und gibt Ada aus. Stünden Anführungszeichen um name, wäre es dagegen der feste Text name. Änderst du nur den Wert auf Mira, bleibt die Anweisung gleich und die Ausgabe wird Mira.`,question:`Was erscheint bei console.log(name) im Beispiel?`,choices:[`name`,`Ada`,`const`],answer:1,feedback:`name verweist auf den gespeicherten Text Ada. Anführungszeichen wären nur für einen direkt geschriebenen Text nötig.`},{id:`zahlen-speichern`,title:`Zahlen sind keine Texte`,minutes:7,body:`Eine Zahl schreibst du ohne Anführungszeichen. So erkennt TypeScript, dass der Wert zum Rechnen gedacht ist. Ein Text aus Ziffern sieht ähnlich aus, ist aber ein anderer Werttyp. Auch Zahlen dürfen einen sprechenden Namen erhalten. Verwende für Namen zunächst einfache Wörter ohne Leerzeichen. Eine Dezimalzahl wird im Programm mit einem Punkt geschrieben, nicht mit dem deutschen Dezimalkomma. console.log kann Zahlen genauso ausgeben wie den Text aus der ersten Lektion.`,why:`Preise, Mengen und Entfernungen müssen als Zahlen vorliegen, wenn du später zuverlässig damit rechnen möchtest.`,code:`const anzahl = 3;
const preis = 2.5;
console.log(anzahl);
console.log(preis);`,codeNote:`Eigenständiges TypeScript-Beispiel; die Ausgaben stehen bei lokaler Ausführung in der Konsole.`,task:`Vergleiche "4" als Text mit 4 als Zahl. Sage voraus, was console.log jeweils zeigt, und erkläre, warum die Ausgabe allein den Unterschied nicht verrät. Ersetze danach nur die Anführungszeichen durch eine echte Zahl.`,starter:`const karten = "4";
const preis = 2.5;
console.log(karten);
console.log(preis);
// Prüfpunkte:
// 1. Welcher Wert ist ein Text, welcher eine Zahl?
// 2. Warum sieht "4" in der Konsole fast wie 4 aus?`,solution:`const karten = 4;
const preis = 2.5;
console.log(karten);
console.log(preis);
// karten ist jetzt eine Zahl.
// Text "4" und Zahl 4 können gleich aussehen, rechnen aber unterschiedlich.`,explanation:`Die Anführungszeichen machen "4" zu einem Text. Die Konsole zeigt Texte ohne Anführungszeichen an, deshalb ist die Ausgabe allein kein Beweis für den Typ. Für eine Rechnung ist der Unterschied entscheidend: Aus der Zahl 4 wird mit + 1 die 5, aus dem Text "4" dagegen "41". preis ist mit 2.5 eine Dezimalzahl; geschrieben wird der Punkt, nicht das deutsche Komma.`,question:`Welche Schreibweise enthält eine Dezimalzahl?`,choices:[`2.5`,`'2.5'`,`'zweieinhalb'`],answer:0,feedback:`2.5 ist ein Zahlenwert. Beide Varianten mit Anführungszeichen sind Texte.`},{id:`texte-verbinden`,title:`Texte zusammensetzen`,minutes:8,body:`Text heißt in TypeScript string. Du kannst zwei Texte mit dem Pluszeichen verbinden. Dabei ergänzt das Programm keine Leerzeichen von selbst: Ein benötigtes Leerzeichen gehört in einen der Texte. Für einen Satz aus festen Worten und einem gespeicherten Namen reicht diese Schreibweise bereits aus. Lies den Ausdruck rechts vom Gleichheitszeichen zuerst: Dort entsteht ein neuer Text. Anschließend bekommt dieser fertige Text den Namen, der links hinter const steht.`,why:`Begrüßungen, Beschriftungen und kurze Meldungen entstehen häufig aus festen Textteilen und veränderlichen Inhalten.`,code:`const name = 'Ada';
const gruss = 'Hallo ' + name;
console.log(gruss);`,codeNote:`Eigenständiges Beispiel ohne zusätzliche Dateien. Das Pluszeichen verbindet hier ausschließlich Texte.`,task:`Verfolge die rechte Seite der Zuweisung: Welcher Text entsteht aus "Hallo" + name? Notiere den Inhalt von gruss und die Ausgabe. Ergänze danach nur das fehlende Leerzeichen und erkläre, was sich ändert.`,starter:`const name = "Ada";
const gruss = "Hallo" + name;
console.log(gruss);
// Prüfpunkte:
// 1. Was ergibt "Hallo" + name?
// 2. Wo müsste ein Leerzeichen stehen?`,solution:`const name = "Ada";
const gruss = "Hallo " + name;
console.log(gruss);
// "Hallo " enthält bereits das Leerzeichen.
// Die Ausgabe lautet: Hallo Ada`,explanation:`Das Pluszeichen verbindet hier zwei Texte zu einem neuen Text. Zuerst entsteht rechts vom Gleichheitszeichen "HalloAda", erst dann erhält gruss diesen Wert. Ein Leerzeichen ergänzt TypeScript nicht automatisch; es muss ausdrücklich in einem der Textteile stehen. Mit "Hallo " lautet das Ergebnis "Hallo Ada".`,question:`Was ergibt 'Guten' + 'Tag'?`,choices:[`Guten Tag`,`Ein Fehler`,`GutenTag`],answer:2,feedback:`Texte werden direkt verbunden. Ein Leerzeichen musst du ausdrücklich in einen Textteil schreiben.`},{id:`werte-mit-let-aendern`,title:`Einen Wert ändern`,minutes:8,body:`Manche Werte bleiben während eines Ablaufs gleich, andere ändern sich. const verhindert, dass du derselben Variable später einen anderen Wert zuweist. Für eine solche Änderung verwendest du let. Beim ersten Anlegen steht let vor dem Namen, bei einer späteren Zuweisung nur noch der Name. Das Gleichheitszeichen bedeutet hier also zuweisen, nicht vergleichen. Die Anweisungen laufen nacheinander: Eine Ausgabe nach der Änderung sieht bereits den neuen Wert der Variable.`,why:`Ein Fortschritt oder aktueller Status verändert sich während eines Programms und braucht deshalb eine neue Zuweisung.`,code:`let status = 'offen';
console.log(status);
status = 'fertig';
console.log(status);`,codeNote:`Eigenständiges Beispiel. Die Konsole zeigt erst offen und anschließend fertig.`,task:`Verfolge die Anweisungen von oben nach unten. Notiere beide Ausgaben und erkläre, warum die zweite Zuweisung kein zweites let benötigt. Ändere danach nur den Wert 5 zu 10 und sage voraus, was die zweite Ausgabe zeigt.`,starter:`let punkte = 0;
console.log(punkte);
punkte = 5;
console.log(punkte);`,solution:`let punkte = 0;
console.log(punkte); // 0
punkte = 10;
console.log(punkte); // 10
// Die zweite Zuweisung verwendet die bestehende Variable,
// deshalb steht dort kein let mehr.`,explanation:`let erlaubt, dass der Variable später ein neuer Wert zugewiesen wird. Die Anweisungen laufen nacheinander: Die erste Ausgabe sieht 0, die zweite sieht den zuletzt zugewiesenen Wert. Ein zweites let punkte würde dagegen eine doppelte Deklaration im selben Block melden. Mit const wäre schon die erste Änderung ein Fehler der Typprüfung.`,question:`Welche Anweisung ändert eine bereits mit let angelegte Variable?`,choices:[`punkte = 10;`,`const punkte = 10;`,`let = 10;`],answer:0,feedback:`Bei einer erneuten Zuweisung steht nur der vorhandene Variablenname links vom Gleichheitszeichen.`},{id:`erste-typannotation`,title:`Den erwarteten Typ aufschreiben`,minutes:9,body:`TypeScript erkennt bei vielen Variablen selbst, ob du eine Zahl oder einen Text gespeichert hast. Du kannst den erwarteten Typ auch ausdrücklich aufschreiben. Hinter dem Namen stehen dann ein Doppelpunkt und beispielsweise number. Das ist eine Typannotation. Sie hilft der Typprüfung, unpassende Zuweisungen zu melden. Diese Prüfung geschieht vor der Ausführung, etwa im Editor oder beim Bauen. Die Annotation verwandelt einen Text nicht automatisch in eine Zahl und ist kein zusätzlicher Laufzeitschutz.`,why:`Eine sichtbare Typerwartung erklärt anderen Menschen und der Typprüfung, welche Werte an einer Stelle vorgesehen sind.`,code:`let alter: number = 18;
alter = 19;
console.log(alter);`,codeNote:`TypeScript-Quelldatei; die Annotation wird beim Übersetzen nach JavaScript entfernt. Zum Prüfen eignet sich tsc --noEmit in einem eingerichteten TypeScript-Projekt.`,task:`Lies den Code und erkläre, welchen Typ TypeScript aus 18 ableitet und was die Annotation : number zusätzlich festlegt. Sage voraus, ob alter = "19" geprüft oder abgelehnt wird. Ergänze danach bei temperatur nur die Annotation number.`,starter:`let alter = 18;
alter = 19;
console.log(alter);

const temperatur = 21;
console.log(temperatur);`,solution:`let alter = 18;
alter = 19;
console.log(alter);

const temperatur: number = 21;
console.log(temperatur);
// alter wird aus 18 als number abgeleitet.
// Die Annotation bei temperatur sagt denselben Typ ausdrücklich.`,explanation:`TypeScript leitet aus dem Anfangswert 18 den Typ number ab; die Annotation ist dort also nicht nötig. Bei temperatur macht : number die Erwartung sichtbar. Eine Annotation ist eine Aussage für die Typprüfung vor der Ausführung: Sie wandelt keinen Text in eine Zahl um und erzeugt keinen Laufzeitschutz. alter = "19" würde deshalb beim Prüfen gemeldet, obwohl JavaScript die Zuweisung zur Laufzeit ausführen könnte.`,question:`Was bewirkt : number?`,choices:[`Es wandelt jeden Text um.`,`Es beschreibt die Erwartung für die Typprüfung.`,`Es verhindert alle Laufzeitfehler.`],answer:1,feedback:`Die Annotation beschreibt einen Typ zur Prüfzeit. Sie konvertiert keine Werte und ersetzt keine Laufzeitprüfung.`},{id:`gesamtpreis-berechnen`,title:`Mit Zahlen rechnen`,minutes:8,body:`Mit Zahlen kannst du direkt rechnen: Plus addiert, Minus zieht ab, der Stern multipliziert und der Schrägstrich dividiert. Ein Rechenausdruck kann rechts vom Gleichheitszeichen stehen. Sein Ergebnis wird dann gespeichert. Wie in der Mathematik gilt Punktrechnung vor Strichrechnung. Klammern machen eine andere Reihenfolge ausdrücklich sichtbar. Wähle Namen, die auch die Einheit erklären, etwa preisCent. Ganze Centbeträge sind für diese Übung einfacher als Eurobeträge mit Nachkommastellen und deren möglichen Rundungsabweichungen.`,why:`Summen und Restbeträge gehören zu alltäglichen Aufgaben, etwa bei Bestellungen oder einer einfachen Haushaltsübersicht.`,code:`const preisCent = 250;
const anzahl = 3;
const gesamtCent = preisCent * anzahl;
console.log(gesamtCent);`,codeNote:`Eigenständige Berechnung mit kleinen ganzzahligen Centbeträgen; kein vollständiges Modell für Geldberechnungen.`,task:`Verfolge die Rechnung in der richtigen Reihenfolge: zuerst 2 * heftCent, dann die Subtraktion. Notiere das Zwischenergebnis und die Ausgabe. Ändere danach nur die Anzahl der Hefte auf 3 und sage voraus, um wie viel kleiner der Rest wird.`,starter:`const budgetCent = 2000;
const heftCent = 350;
const restCent = budgetCent - 2 * heftCent;
console.log(restCent);`,solution:`const budgetCent = 2000;
const heftCent = 350;
const restCent = budgetCent - 3 * heftCent; // 2000 - 1050
console.log(restCent); // 950`,explanation:`Punktrechnung geht vor Strichrechnung: Zuerst wird 3 * 350 = 1050 berechnet, danach 2000 - 1050 = 950. Mit zwei Heften wären es 1300; ein weiteres Heft kostet 350 Cent. Klammern wären hier nicht nötig, könnten die Absicht aber sichtbar machen. Ganze Centbeträge vermeiden Rundungsfragen von Dezimalzahlen.`,question:`Welches Ergebnis hat (2 + 3) * 4?`,choices:[`14`,`9`,`20`],answer:2,feedback:`Die Klammer wird zuerst berechnet. Anschließend wird 5 mit 4 multipliziert.`},{id:`werte-vergleichen`,title:`Eine Frage an Werte stellen`,minutes:8,body:`Ein Vergleich liefert keinen erklärenden Satz, sondern einen Wahrheitswert: true bedeutet wahr, false bedeutet falsch. Dieser Werttyp heißt boolean. Mit größer als oder kleiner als vergleichst du Zahlen. Für Gleichheit verwendest du drei Gleichheitszeichen, also ===. Das unterscheidet den Vergleich von der Zuweisung mit einem Gleichheitszeichen. Du kannst das Ergebnis in einer Variable speichern und ausgeben. So wird aus einer fachlichen Frage wie Reicht der Vorrat eine überprüfbare Aussage im Programm.`,why:`Vergleiche bilden die Grundlage für Entscheidungen, etwa ob genug Plätze frei sind oder ein Ziel erreicht wurde.`,code:`const vorrat = 5;
const bestellt = 3;
const reicht = vorrat >= bestellt;
console.log(reicht);`,codeNote:`Eigenständiges Beispiel. >= bedeutet größer oder gleich; die Ausgabe ist true.`,task:`Lies den Vergleich und bestimme den Wahrheitswert, bevor du die Ausgabe ansiehst. Erkläre, warum das Ergebnis boolean ist und nicht die Zahl 5. Ändere danach nur bestellt auf 7 und sage voraus, was passiert.`,starter:`const vorrat = 5;
const bestellt = 3;
const reicht = vorrat >= bestellt;
console.log(reicht);`,solution:`const vorrat = 5;
const bestellt = 7;
const reicht = vorrat >= bestellt;
console.log(reicht); // false
// Mit bestellt = 3 wäre reicht true.`,explanation:`Der Vergleich 5 >= 3 stellt eine Frage: Ist der Vorrat mindestens so groß wie die Bestellung? Die Antwort ist ein Wahrheitswert vom Typ boolean, hier true. Die beteiligten Zahlen werden dabei nicht verändert. Bei bestellt = 7 lautet die Antwort false, weil 5 nicht größer oder gleich 7 ist. Für Gleichheit wäre === der passende Vergleich, nicht das einzelne = der Zuweisung.`,question:`Welchen Typ hat das Ergebnis von 4 < 2?`,choices:[`number`,`boolean`,`string`],answer:1,feedback:`Jeder solche Vergleich ergibt einen Wahrheitswert; hier ist dieser Wert false.`},{id:`mit-if-entscheiden`,title:`Zwischen zwei Wegen wählen`,minutes:10,body:`Mit if führst du Anweisungen nur dann aus, wenn eine Bedingung wahr ist. Die Bedingung steht in runden Klammern. Geschweifte Klammern fassen die Anweisungen dieses Weges zusammen. Ein anschließendes else beschreibt den anderen Weg, wenn die Bedingung falsch ist. Genau einer dieser beiden Blöcke wird ausgeführt. Einrückungen verändern das Ergebnis nicht, helfen aber beim Lesen. Nutze zunächst kurze Blöcke mit je einer Ausgabe, damit die Entscheidung leicht nachvollziehbar bleibt.`,why:`Programme sollen auf unterschiedliche Situationen passend reagieren, statt immer dieselbe Meldung auszugeben.`,code:`const plaetze = 2;
if (plaetze > 0) {
  console.log('Platz frei');
} else {
  console.log('Ausgebucht');
}`,codeNote:`Eigenständiges Beispiel. Die geschweiften Klammern begrenzen hier Anweisungsblöcke, keine Objekte.`,task:`Führe den Code gedanklich für 50, 51 und 49 Punkte aus. Notiere, welcher Zweig jeweils läuft, und erkläre, warum 50 überrascht. Korrigiere danach genau einen Operator, damit 50 als bestanden gilt.`,starter:`const punkte = 50;
if (punkte > 50) {
  console.log('Bestanden');
} else {
  console.log('Noch üben');
}`,solution:`const punkte = 50;
if (punkte >= 50) {
  console.log('Bestanden');
} else {
  console.log('Noch üben');
}
// 50 -> Bestanden, 51 -> Bestanden, 49 -> Noch üben`,explanation:`Mit > 50 ist die Bedingung bei genau 50 falsch, deshalb läuft der else-Block. Das widerspricht der Regel mindestens 50. >= schließt den Grenzwert ein. Die Einrückung beeinflusst die Ausführung nicht; sie zeigt nur, welche Anweisungen zu welchem Block gehören. Für 51 und 49 ändert der korrigierte Operator das Ergebnis nicht.`,question:`Wann läuft der else-Block?`,choices:[`Wenn die if-Bedingung false ist.`,`Immer nach dem if-Block.`,`Nur bei einem Typfehler.`],answer:0,feedback:`else ist der alternative Weg für eine falsche Bedingung, kein zweiter grundsätzlich ausgeführter Schritt.`},{id:`boolsche-regeln`,title:`Bedingungen verbinden`,minutes:9,body:`Oft reicht eine einzelne Bedingung nicht aus. Mit && verlangst du, dass beide Aussagen wahr sind. Mit || genügt mindestens eine wahre Aussage. Ein Ausrufezeichen vor einem Wahrheitswert kehrt ihn um: Aus true wird false und umgekehrt. Verwende hier ausschließlich Wahrheitswerte, damit die Regeln übersichtlich bleiben. Sprechende Namen wie hatTicket machen solche Ausdrücke lesbar. Bei mehreren Regeln helfen Klammern dabei, die beabsichtigte Zusammengehörigkeit für andere Menschen deutlich zu zeigen.`,why:`Zugänge und Freigaben hängen häufig von mehreren Voraussetzungen ab, die zusammen geprüft werden müssen.`,code:`const hatTicket = true;
const gesperrt = false;
const darfHinein = hatTicket && !gesperrt;
console.log(darfHinein);`,codeNote:`Eigenständige Logikübung mit boolean-Werten. Eine echte Zugangskontrolle benötigt zusätzlich eine vertrauenswürdige Prüfung auf dem Server.`,task:`Werte den Ausdruck schrittweise aus: zuerst !gesperrt, dann hatTicket && !gesperrt. Notiere das Ergebnis. Setze danach nur gesperrt auf true und erkläre, warum daraus false wird.`,starter:`const hatTicket = true;
const gesperrt = false;
const darfHinein = hatTicket && !gesperrt;
console.log(darfHinein);`,solution:`const hatTicket = true;
const gesperrt = true;
const darfHinein = hatTicket && !gesperrt;
console.log(darfHinein); // false
// Vorher: true && true ergab true.`,explanation:`Der Ausdruck wird von innen nach außen gelesen: !gesperrt kehrt false zu true um. true && true ergibt true, also darf die Person hinein. && verlangt beide Seiten wahr; || würde dagegen schon eine wahre Seite genügen. Mit gesperrt = true wird !gesperrt zu false und das Gesamtergebnis zu false.`,question:`Wann ergibt a && b bei Wahrheitswerten true?`,choices:[`Sobald a wahr ist.`,`Wenn mindestens einer wahr ist.`,`Nur wenn beide wahr sind.`],answer:2,feedback:`&& verlangt beide Voraussetzungen. Für mindestens eine wahre Voraussetzung wäre || passend.`},{id:`listen-als-arrays`,title:`Mehrere Werte in einer Liste`,minutes:10,body:`Ein Array speichert mehrere Werte in einer geordneten Liste. Die Werte stehen zwischen eckigen Klammern und werden durch Kommas getrennt. Mit length liest du die Anzahl der Einträge. Einen einzelnen Eintrag erreichst du über seine Position in eckigen Klammern. Wichtig: Die erste Position heißt 0, die zweite 1. Eine Position außerhalb der Liste liefert zur Laufzeit undefined, also keinen vorhandenen Wert. Für den Einstieg verwenden wir deshalb eine sichtbar gefüllte Liste.`,why:`Einkäufe, Termine oder Messwerte passen besser in eine gemeinsame Liste als in viele einzeln benannte Variablen.`,code:`const obst = ['Apfel', 'Birne', 'Pflaume'];
console.log(obst.length);
console.log(obst[0]);`,codeNote:`Eigenständiges Beispiel. Je nach Compileroptionen berücksichtigt TypeScript bei einem Indexzugriff auch einen möglichen fehlenden Wert.`,task:`Lies die Liste und notiere Länge, ersten und zweiten Eintrag. Erkläre, warum obst[1] den zweiten Eintrag bezeichnet. Ersetze danach nur den Index 0 durch 1 und sage voraus, was ausgegeben wird.`,starter:`const obst = ['Apfel', 'Birne', 'Pflaume'];
console.log(obst.length);
console.log(obst[0]);`,solution:`const obst = ['Apfel', 'Birne', 'Pflaume'];
console.log(obst.length); // 3
console.log(obst[1]);     // Birne
// Index 0 wäre Apfel, Index 2 Pflaume.`,explanation:`Die Liste enthält drei Werte, deshalb ist length 3. Indizes zählen ab 0: obst[0] ist Apfel, obst[1] Birne, obst[2] Pflaume. Ein Index außerhalb der Liste liefert zur Laufzeit undefined; TypeScript kann das je nach Compileroption als möglichen fehlenden Wert melden. length ist keine Position, sondern die Anzahl der Einträge.`,question:`Welcher Index bezeichnet den ersten Eintrag?`,choices:[`1`,`0`,`Die Länge der Liste`],answer:1,feedback:`Arrays zählen ihre Positionen ab 0. Die Länge zählt dagegen die vorhandenen Einträge.`},{id:`liste-durchlaufen`,title:`Eine Schleife für alle Einträge`,minutes:10,body:`Eine Schleife wiederholt Anweisungen. Mit for und of gehst du die Werte einer Liste der Reihe nach durch. Pro Durchlauf erhält eine neue Variable den aktuellen Eintrag. Der Block in geschweiften Klammern beschreibt, was mit diesem Eintrag passiert. Du brauchst dabei keinen Index zu verwalten. Soll über mehrere Durchläufe eine Summe wachsen, legst du sie vorher mit let an. Eine leere Liste führt den Schleifenblock überhaupt nicht aus; die Anfangssumme bleibt dann erhalten.`,why:`Eine Schleife verarbeitet auch dann alle Einträge, wenn eine Liste später länger oder kürzer wird.`,code:`const mengen = [2, 4, 1];
let summe = 0;
for (const menge of mengen) {
  summe = summe + menge;
}
console.log(summe);`,codeNote:`Eigenständiges Beispiel. Die Variable menge gilt nur innerhalb des Schleifenblocks.`,task:`Verfolge die Schleife Eintrag für Eintrag: Notiere für jede Temperatur, ob sie kleiner als 0 ist und wie hoch frosttage danach ist. Erkläre, warum 0 nicht zählt. Ändere danach nur die Bedingung auf <= 0 und sage voraus, wie sich das Ergebnis ändert.`,starter:`const temperaturen = [-2, 3, -1, 0];
let frosttage = 0;
for (const temperatur of temperaturen) {
  if (temperatur < 0) {
    frosttage = frosttage + 1;
  }
}
console.log(frosttage);`,solution:`const temperaturen = [-2, 3, -1, 0];
let frosttage = 0;
for (const temperatur of temperaturen) {
  if (temperatur <= 0) {
    frosttage = frosttage + 1;
  }
}
console.log(frosttage); // 3
// Mit < 0 wären es 2, weil 0 dann nicht zählt.`,explanation:`Die Schleife läuft viermal, einmal pro Eintrag. -2 und -1 erfüllen < 0, der Zähler steigt auf 2. 3 und 0 erfüllen die Bedingung nicht. Bei <= 0 würde zusätzlich die 0 zählen und der Zähler auf 3 steigen. Eine leere Liste würde den Block keinmal ausführen und 0 ausgeben.`,question:`Wie oft läuft der Block von for-of bei einer leeren Liste?`,choices:[`Keinmal`,`Einmal`,`Unendlich oft`],answer:0,feedback:`Ohne Einträge gibt es keinen Durchlauf. Vorher angelegte Werte bleiben unverändert.`},{id:`typfehler-lesen`,title:`Eine Fehlermeldung verstehen`,minutes:10,body:`Eine Fehlermeldung ist ein Hinweis auf eine konkrete Unstimmigkeit, kein Urteil über deine Fähigkeiten. Lies zuerst die betroffene Zeile und dann den erwarteten und den gefundenen Typ. Wenn eine Zahl erwartet wird, aber ein Text zugewiesen wird, prüfe die Absicht: Soll gerechnet werden oder soll eine Beschriftung entstehen? Korrigiere den Wert passend zur Absicht. Unterdrücke die Meldung nicht einfach. Ein erfolgreich geprüfter Typ beweist außerdem noch nicht, dass die fachliche Berechnung stimmt.`,why:`Wer Meldungen Schritt für Schritt liest, findet Ursachen schneller und vermeidet Änderungen, die Fehler nur verstecken.`,code:`let anzahl: number = 3;
anzahl = 4;
console.log(anzahl);`,codeNote:`Das Beispiel ist korrigiert. Der Entwurf enthält absichtlich einen Typfehler, den ein TypeScript-Checker melden soll.`,task:`Lies die Meldung, die TypeScript für die zweite Zeile erwartet: bestand ist als number deklariert, erhält aber "5". Erkläre, warum das kein Laufzeitfehler sein muss. Korrigiere danach nur die Zuweisung und erhöhe den Bestand um 1.`,starter:`let bestand: number = 2;
bestand = '5';
console.log(bestand);`,solution:`let bestand: number = 2;
bestand = 5;
bestand = bestand + 1;
console.log(bestand); // 6`,explanation:`Die Annotation number legt fest, dass bestand nur Zahlen erhalten soll. "5" ist ein Text, deshalb meldet die Typprüfung vor der Ausführung eine Unstimmigkeit. Wichtig ist die Absicht: Soll gerechnet werden, ist die Zahl 5 richtig; soll eine Beschriftung entstehen, wäre der Typ string passend. Mit bestand = 5 und der anschließenden Addition ergibt sich 6. Ein bestandener Typcheck beweist noch nicht, dass die fachliche Rechnung stimmt.`,question:`Was solltest du bei einem Typfehler zuerst prüfen?`,choices:[`Wie man alle Prüfungen abschaltet.`,`Ob der Variablenname kürzer sein kann.`,`Erwarteten Typ, vorhandenen Wert und Absicht.`],answer:2,feedback:`Die passende Reparatur ergibt sich aus der Absicht und den beteiligten Typen, nicht aus dem bloßen Verschwinden der Meldung.`},{id:`erste-eigene-funktion`,title:`Eine eigene Anweisung benennen`,minutes:11,body:`Bisher hast du fertige Ausgaben verwendet und Anweisungen direkt nacheinander geschrieben. Jetzt kannst du mehrere Anweisungen unter einem eigenen Namen zusammenfassen. Das heißt Funktion. function beginnt die Definition, danach folgen der Name, runde Klammern und der Anweisungsblock. Die Definition allein führt den Block noch nicht aus. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. Unsere erste eigene Funktion erhält keine Eingaben und gibt keinen Wert zurück; sie zeigt nur eine Meldung.`,why:`Eine benannte Funktion macht eine wiederkehrende Handlung erkennbar und erspart das wiederholte Ausschreiben ihrer Schritte.`,code:`function begruessen() {
  console.log('Willkommen!');
}

begruessen();`,codeNote:`Eigenständiges Beispiel; dies ist die erste selbst definierte Funktion des Kurses. console.log bleibt die fertige Ausgabe der Umgebung.`,task:`Lies die Definition und die beiden Aufrufe. Erkläre, warum zwei Ausgaben entstehen, obwohl der Block nur einmal geschrieben wurde. Ergänze danach nur einen dritten Aufruf und sage voraus, wie viele Meldungen erscheinen.`,starter:`function begruessen() {
  console.log('Willkommen!');
}

begruessen();
begruessen();`,solution:`function begruessen() {
  console.log('Willkommen!');
}

begruessen();
begruessen();
begruessen();
// Drei Aufrufe führen den Block dreimal aus.`,explanation:`function definiert eine benannte Handlung, führt sie aber nicht aus. Jeder Aufruf begruessen() springt in den Block und führt seine Anweisung erneut aus. Deshalb erscheint Willkommen! zweimal beziehungsweise nach der kleinen Änderung dreimal. Die Definition selbst erzeugt keine Ausgabe.`,question:`Wann wird der Funktionsblock ausgeführt?`,choices:[`Sofort bei jedem Lesen des Namens.`,`Bei einem Aufruf wie begruessen().`,`Nur beim Übersetzen nach JavaScript.`],answer:1,feedback:`Die Definition legt die Funktion an. Erst die Klammern beim Aufruf veranlassen ihre Ausführung.`},{id:`parameter-und-rueckgabe`,title:`Eingaben annehmen, Ergebnisse liefern`,minutes:12,body:`Eine Funktion wird vielseitiger, wenn sie Eingaben annimmt. Diese benannten Eingaben heißen Parameter und stehen in den runden Klammern der Definition. Beim Aufruf setzt du konkrete Werte dafür ein. Mit return liefert die Funktion ein Ergebnis zurück und beendet diesen Aufruf. Der Rückgabetyp steht nach den runden Klammern. Eine Rückgabe ist keine Konsolenausgabe: Du kannst das Ergebnis speichern, weiterverarbeiten oder ausdrücklich ausgeben. Dadurch bleiben Berechnung und Darstellung voneinander getrennt.`,why:`Eine Berechnung lässt sich mit unterschiedlichen Eingaben wiederverwenden und später gezielt mit erwarteten Ergebnissen prüfen.`,code:`function verdoppeln(wert: number): number {
  return wert * 2;
}

const ergebnis = verdoppeln(4);
console.log(ergebnis);`,codeNote:`Eigenständiges TypeScript-Beispiel. Parameter- und Rückgabeannotation dienen der Typprüfung vor der Ausführung.`,task:`Verfolge den Aufruf: Welche Werte erhalten budget und kosten, und was gibt die Funktion zurück? Erkläre, warum die Ausgabe erst durch console.log sichtbar wird. Ändere danach nur die erste Zahl im Aufruf auf 60 und sage voraus, was erscheint.`,starter:`function restbudget(budget: number, kosten: number): number {
  return budget - kosten;
}

console.log(restbudget(50, 18));`,solution:`function restbudget(budget: number, kosten: number): number {
  return budget - kosten;
}

console.log(restbudget(60, 18)); // 42
// return liefert den Wert an den Aufrufer; console.log gibt ihn aus.`,explanation:`Beim Aufruf wird 50 zu budget und 18 zu kosten. Die Funktion berechnet 32 und gibt diesen Wert mit return zurück. return beendet den Aufruf und schreibt selbst nichts in die Konsole; erst das umgebende console.log macht das Ergebnis sichtbar. Mit 60 statt 50 ergibt sich 42. Die Annotationen number beschreiben die erwarteten Ein- und Ausgabetypen für die Typprüfung.`,question:`Was macht return in dieser Funktion?`,choices:[`Liefert einen Wert und beendet den Aufruf.`,`Schreibt immer in die Konsole.`,`Ändert die Parametertypen.`],answer:0,feedback:`return übergibt das Ergebnis an den Aufrufer. Eine sichtbare Ausgabe muss gesondert erfolgen.`}]},{id:`core`,title:`Daten mit TypeScript beschreiben`,level:`Aufbau`,icon:`🧩`,description:`Objekttypen, Varianten, sichere Eingabegrenzen und erste Tests auf Basis der Grundlagen.`,lessons:[{id:`objekt-typen`,title:`Zusammengehörige Daten bündeln`,minutes:12,body:`Nach Variablen, Listen und Funktionen kommen nun Objekte hinzu. Ein Objekt bündelt zusammengehörige Angaben unter Eigenschaftsnamen. Zwischen geschweiften Klammern stehen Name und Wert, getrennt durch einen Doppelpunkt. Über einen Punkt greifst du auf eine Eigenschaft zu. Mit type gibst du einer Typbeschreibung einen wiederverwendbaren Namen. Diese Beschreibung legt fest, welche Eigenschaften erwartet werden. Sie erzeugt selbst kein Objekt und wird nicht als Prüfung in das ausgeführte JavaScript eingebaut.`,why:`Ein Artikel hat beispielsweise einen Namen und einen Preis. Ein gemeinsamer Typ hält diese Angaben verständlich zusammen.`,code:`type Artikel = { name: string; preisCent: number };
const artikel: Artikel = { name: 'Heft', preisCent: 250 };
console.log(artikel.name);`,codeNote:`Eigenständige TypeScript-Datei; setzt Funktionen und einfache Typannotationen aus den Grundlagen voraus.`,task:`Lies den Typ und das Objekt daneben. Erkläre, welche Eigenschaften TypeScript verlangt und was artikel.name liefert. Ändere danach nur den Preis im Objekt und gib ihn zusätzlich mit artikel.preisCent aus.`,starter:`type Artikel = { name: string; preisCent: number };
const artikel: Artikel = { name: 'Heft', preisCent: 250 };
console.log(artikel.name);`,solution:`type Artikel = { name: string; preisCent: number };
const artikel: Artikel = { name: 'Heft', preisCent: 300 };
console.log(artikel.name);
console.log(artikel.preisCent); // 300`,explanation:`type Artikel beschreibt nur die Form: eine Text-Eigenschaft name und eine Zahlen-Eigenschaft preisCent. Der Typ erzeugt kein Objekt und verschwindet beim Übersetzen. Das konkrete Objekt entsteht durch den Objektausdruck. artikel.name liest die eine Eigenschaft; den geänderten Preis siehst du erst mit artikel.preisCent. Fehlt eine geforderte Eigenschaft oder hat sie den falschen Typ, meldet das die Typprüfung.`,question:`Was erzeugt type Artikel = ... zur Laufzeit?`,choices:[`Ein fertiges Artikelobjekt.`,`Eine automatische Eingabeprüfung.`,`Keinen JavaScript-Wert.`],answer:2,feedback:`Ein Typalias beschreibt Werte für die Typprüfung. Das tatsächliche Objekt entsteht erst durch den Objektausdruck.`},{id:`optionale-eigenschaften`,title:`Fehlende Angaben berücksichtigen`,minutes:11,body:`Nicht jede Angabe ist immer vorhanden. Ein Fragezeichen hinter einem Eigenschaftsnamen markiert diese Eigenschaft als optional. Beim Lesen musst du deshalb auch einen fehlenden Wert berücksichtigen. Der Operator ?? liefert einen Ersatz, wenn links null oder undefined steht. Ein leerer Text bleibt dagegen erhalten. Diese Unterscheidung ist nützlich, wenn leer eine bewusste Eingabe sein darf. Arbeite für die folgenden Lektionen mit strenger Typprüfung, damit mögliche fehlende Werte sichtbar werden.`,why:`Optionale Angaben wie Spitznamen sollen zu einer passenden Anzeige führen, statt als undefined in einer Oberfläche zu erscheinen.`,code:`type Profil = { name: string; spitzname?: string };
const profil: Profil = { name: 'Ada' };
console.log(profil.spitzname ?? profil.name);`,codeNote:`TypeScript mit strict: true in der tsconfig.json empfohlen. Das Beispiel selbst benötigt keine Imports.`,task:`Erkläre, warum profil.spitzname den Typ string | undefined hat. Sage voraus, was ?? bei fehlendem Spitznamen und bei einem leeren Text liefert. Ändere danach nur den Ersatztext und prüfe beide Fälle gedanklich.`,starter:`type Profil = { name: string; spitzname?: string };
const ohne: Profil = { name: 'Ada' };
const leer: Profil = { name: 'Ada', spitzname: '' };
console.log(ohne.spitzname ?? ohne.name);
console.log(leer.spitzname ?? leer.name);`,solution:`type Profil = { name: string; spitzname?: string };
const ohne: Profil = { name: 'Ada' };
const leer: Profil = { name: 'Ada', spitzname: '' };
console.log(ohne.spitzname ?? 'Unbekannt'); // Unbekannt
console.log(leer.spitzname ?? 'Unbekannt'); // (leerer Text)`,explanation:`Das Fragezeichen macht spitzname optional; beim Lesen ist deshalb auch undefined möglich. ?? greift nur bei null oder undefined. Bei fehlendem Wert erscheint der Ersatz, im zweiten Fall ist der leere Text vorhanden und wird nicht ersetzt. || würde dagegen auch den leeren Text als falsch behandeln und den Ersatz ausgeben.`,question:`Was ergibt '' ?? 'Ersatz'?`,choices:[`Ersatz`,`Einen leeren Text`,`undefined`],answer:1,feedback:`Ein leerer Text ist weder null noch undefined. Deshalb greift der Ersatz von ?? nicht.`},{id:`union-und-narrowing`,title:`Mehrere mögliche Typen eingrenzen`,minutes:13,body:`Manchmal darf eine Eingabe mehrere Formen haben. Ein Union-Typ verbindet diese Möglichkeiten mit einem senkrechten Strich. Vor einer typspezifischen Operation prüfst du, welche Form tatsächlich vorliegt. typeof untersucht primitive Werte zur Laufzeit. TypeScript nutzt diese Bedingung, um den Typ innerhalb des passenden Zweigs einzugrenzen; das heißt Narrowing. Die Prüfung ist echter JavaScript-Code. So kannst du etwa Textlängen lesen, ohne diese Eigenschaft fälschlich auch bei einer Zahl zu erwarten.`,why:`An Übergängen zwischen Programmteilen lassen sich erlaubte Varianten ausdrücklich beschreiben und anschließend gezielt behandeln.`,code:`function beschreiben(wert: string | number): string {
  if (typeof wert === 'string') {
    return 'Textlänge: ' + wert.length;
  }
  return 'Zahl: ' + wert;
}
console.log(beschreiben('Hallo'));`,codeNote:`Eigenständiges Beispiel; setzt Funktionen, if und einfache Typannotationen voraus.`,task:`Lies, welche Operationen in welchem Zweig erlaubt sind. Erkläre, warum wert.length nur nach der typeof-Prüfung zulässig ist. Ändere danach nur die Eingabe auf eine Zahl und sage voraus, welcher Zweig läuft.`,starter:`function beschreiben(wert: string | number): string {
  if (typeof wert === 'string') {
    return 'Textlänge: ' + wert.length;
  }
  return 'Zahl: ' + wert;
}
console.log(beschreiben('Hallo'));`,solution:`function beschreiben(wert: string | number): string {
  if (typeof wert === 'string') {
    return 'Textlänge: ' + wert.length;
  }
  return 'Zahl: ' + wert;
}
console.log(beschreiben(2026)); // Zahl: 2026
// Der string-Zweig ist hier nicht erreichbar.`,explanation:`Der Union-Typ string | number erlaubt beide Formen. length existiert nur auf Texten, deshalb prüft typeof wert === "string" zuerst den tatsächlichen Wert. Im if-Zweig weiß TypeScript durch Narrowing, dass wert ein string ist; im übrigen Code bleibt number übrig. Die Prüfung ist echter JavaScript-Code zur Laufzeit, das Narrowing ist die Schlussfolgerung der Typprüfung daraus. Mit 2026 läuft der zweite Zweig.`,question:`Was grenzt string | number auf string ein?`,choices:[`typeof wert === 'string'`,`wert = string`,`Eine beliebige Konsolenausgabe`],answer:0,feedback:`Die typeof-Bedingung prüft den Wert zur Laufzeit und liefert zugleich eine Grundlage für das Narrowing.`},{id:`status-als-varianten`,title:`Zustände eindeutig modellieren`,minutes:13,body:`Unterschiedliche Zustände benötigen oft unterschiedliche Daten. Eine erfolgreiche Suche hat Treffer, ein Fehler hat eine Meldung. Statt alle Eigenschaften optional zu machen, beschreibst du jeden Zustand als eigene Objektform. Eine gemeinsame Eigenschaft mit festen Textwerten unterscheidet die Varianten. Prüfst du diese Eigenschaft, kennt TypeScript die übrigen Angaben des jeweiligen Zweigs. Dadurch werden widersprüchliche Kombinationen bei der Typprüfung sichtbar. Zur Laufzeit bleiben diese Objekte normale JavaScript-Objekte, deren externe Herkunft weiterhin geprüft werden muss.`,why:`Klare Zustandsvarianten verhindern, dass dein eigener Code beispielsweise einen Erfolg ohne Ergebnis erzeugt.`,code:`type Suche =
  | { status: 'fertig'; treffer: number }
  | { status: 'fehler'; meldung: string };
function anzeigen(suche: Suche): string {
  if (suche.status === 'fertig') return 'Treffer: ' + suche.treffer;
  return suche.meldung;
}`,codeNote:`Eigenständige Typ- und Funktionsdefinitionen. Ein Aufruf wie anzeigen({ status: "fertig", treffer: 2 }) liefert einen Text.`,task:`Lies den Union-Typ und die Funktion. Erkläre, warum suche.treffer nur nach der status-Prüfung erlaubt ist. Ergänze danach nur die Variante unterwegs ohne weitere Daten und liefere dafür den Text Lädt.`,starter:`type Suche =
  | { status: 'fertig'; treffer: number }
  | { status: 'fehler'; meldung: string };
function anzeigen(suche: Suche): string {
  if (suche.status === 'fertig') return 'Treffer: ' + suche.treffer;
  return suche.meldung;
}
console.log(anzeigen({ status: 'fehler', meldung: 'Offline' }));`,solution:`type Suche =
  | { status: 'unterwegs' }
  | { status: 'fertig'; treffer: number }
  | { status: 'fehler'; meldung: string };
function anzeigen(suche: Suche): string {
  if (suche.status === 'unterwegs') return 'Lädt';
  if (suche.status === 'fertig') return 'Treffer: ' + suche.treffer;
  return suche.meldung;
}
console.log(anzeigen({ status: 'unterwegs' })); // Lädt`,explanation:`Jede Variante hat ein festes status als Unterscheidungsmerkmal. Nach suche.status === "fertig" kennt TypeScript die übrigen Eigenschaften dieser Variante; treffer existiert in den anderen Varianten nicht. Die Prüfung ist eine Laufzeitbedingung, das Wissen über die Variante entsteht bei der Typprüfung. Nach den beiden frühen Rückgaben bleibt nur die Fehlervariante übrig, deshalb ist suche.meldung am Ende zulässig. Neue Varianten müssen überall ergänzt werden, wo status geprüft wird.`,question:`Warum ist status hier hilfreich?`,choices:[`Es lädt Daten automatisch.`,`Es entfernt alle Laufzeitfehler.`,`Es unterscheidet die erlaubten Objektformen.`],answer:2,feedback:`Die festen status-Werte dienen als Unterscheidungsmerkmal. Nach der Prüfung sind die passenden Eigenschaften zugänglich.`},{id:`unknown-pruefen`,title:`Unbekannte Werte zuerst prüfen`,minutes:13,body:`Ein unbekannter Wert verdient den Typ unknown. Er sagt ehrlich, dass noch keine verwertbare Zusage über seine Form vorliegt. Anders als any erlaubt unknown nicht einfach jeden Zugriff und Aufruf. Du musst den Wert zuerst eingrenzen, etwa mit typeof. Danach kannst du passende Operationen verwenden. Diese kleine Hürde schützt beim Entwickeln vor unbegründeten Annahmen. Die tatsächliche Laufzeitprüfung entsteht aber durch deine Bedingung, nicht allein durch das Wort unknown in der Typannotation.`,why:`Eingelesene Daten und Fehlerwerte können unerwartete Formen haben. Eine Prüfung macht ihre weitere Verwendung nachvollziehbar.`,code:`function textOderErsatz(wert: unknown): string {
  if (typeof wert === 'string') return wert;
  return 'Unbekannt';
}
console.log(textOderErsatz(42));`,codeNote:`Eigenständiges Beispiel ohne externe Datenquelle. unknown wird später auch für Antworten einer API verwendet.`,task:`Erkläre, warum textOderErsatz(42) den Ersatz liefert und nicht 42. Warum hätte any hier einen ungeprüften Zugriff erlaubt? Ändere danach nur den Aufruf auf "Hallo" und sage voraus, was erscheint.`,starter:`function textOderErsatz(wert: unknown): string {
  if (typeof wert === "string") return wert;
  return "Unbekannt";
}
console.log(textOderErsatz(42));`,solution:`function textOderErsatz(wert: unknown): string {
  if (typeof wert === "string") return wert;
  return "Unbekannt";
}
console.log(textOderErsatz("Hallo")); // Hallo
// 42 ist kein string und landet beim Ersatz.`,explanation:`unknown erlaubt keine Operation, bevor die Form geprüft wurde. typeof wert === "string" ist die nötige Laufzeitprüfung; nur im true-Zweig darf wert als Text verwendet werden. 42 ist eine Zahl, deshalb läuft der Ersatz. Mit "Hallo" gäbe die Prüfung true und der Text selbst würde zurückgegeben. any würde die Prüfung nicht erzwingen, macht den Wert aber nicht sicherer.`,question:`Was unterscheidet unknown von any?`,choices:[`unknown wandelt Daten automatisch um.`,`unknown verlangt vor passenden Operationen eine Eingrenzung.`,`any prüft Daten gründlicher.`],answer:1,feedback:`unknown bewahrt die Pflicht zur Prüfung. any umgeht viele Typprüfungen, ohne die Werte tatsächlich sicherer zu machen.`},{id:`listen-transformieren`,title:`Listen filtern und umformen`,minutes:12,body:`Mit Schleifen kannst du Listen bereits verarbeiten. Für häufige Aufgaben gibt es zusätzlich filter und map. filter erstellt eine neue Liste mit den Einträgen, für die deine Funktion true zurückgibt. map erstellt eine neue Liste aus den Ergebnissen deiner Funktion. Beide erhalten eine Funktion als Argument. Eine Pfeilfunktion ist eine kurze Schreibweise dafür. Im Beispiel wird zuerst ausgewählt und danach umgeformt. Die ursprüngliche Liste bleibt durch diese beiden Operationen unverändert.`,why:`Eine Auswahlliste oder Ergebnisanzeige benötigt oft nur bestimmte Datensätze und daraus jeweils wenige Informationen.`,code:`const zahlen = [1, 2, 3, 4];
const geradeDoppelt = zahlen
  .filter((zahl) => zahl % 2 === 0)
  .map((zahl) => zahl * 2);
console.log(geradeDoppelt);`,codeNote:`Eigenständiges Beispiel. => kennzeichnet eine Pfeilfunktion; % liefert den Rest einer Division. Ohne Block wird der Ausdruck direkt zurückgegeben.`,task:`Verfolge die Kette: Welche Zahlen lässt filter durch? Was macht map daraus? Notiere die Zwischenliste und die Ausgabe. Ändere danach nur die Bedingung auf zahl % 2 === 1 und sage voraus, was erscheint.`,starter:`const zahlen = [1, 2, 3, 4];
const geradeDoppelt = zahlen
  .filter((zahl) => zahl % 2 === 0)
  .map((zahl) => zahl * 2);
console.log(geradeDoppelt);`,solution:`const zahlen = [1, 2, 3, 4];
const geradeDoppelt = zahlen
  .filter((zahl) => zahl % 2 === 1)
  .map((zahl) => zahl * 2);
console.log(geradeDoppelt); // [2, 6]
// filter behält 1 und 3, map verdoppelt sie.`,explanation:`filter prüft jeden Eintrag mit der Pfeilfunktion und behält nur die, für die true zurückkommt. Im Ausgangsbeispiel sind das 2 und 4; map verdoppelt sie zu [4, 8]. Mit der ungeraden Bedingung bleibt [1, 3] übrig und map macht daraus [2, 6]. Beide Methoden erzeugen neue Listen; zahlen selbst bleibt unverändert. Die Reihenfolge der Kette ist entscheidend: Erst filtern, dann umformen.`,question:`Welche Aufgabe hat map?`,choices:[`Für jeden Eintrag einen Ergebniswert erzeugen.`,`Immer die ursprüngliche Liste verkürzen.`,`Nur Wahrheitswerte erlauben.`],answer:0,feedback:`map bildet jeden Eintrag auf einen neuen Wert ab. Für die Auswahl nach einer Bedingung verwendest du filter.`},{id:`module-aufteilen`,title:`Code über Dateien teilen`,minutes:14,body:`Wenn ein Programm wächst, helfen Module beim Aufteilen. Eine Datei exportiert gezielt Werte oder Funktionen, die andere Dateien verwenden dürfen. Dort holt ein import diese Namen herein. Der Pfad benennt das Modul, nicht eine Internetadresse. Welche Dateiendung und Pfadauflösung passen, hängt vom Projekt ab. Für dieses Beispiel verwenden wir ein bereits eingerichtetes TypeScript-Projekt mit einem Bundler. Halte die erste Aufteilung klein: eine Berechnung in einer Datei, ihren Aufruf in einer anderen.`,why:`Mehrere Programmteile können dieselbe Berechnung verwenden, ohne ihren Quelltext zu kopieren.`,code:`// preis.ts
export function brutto(netto: number): number {
  return netto * 1.19;
}

// app.ts
import { brutto } from "./preis";
console.log(brutto(100));`,codeNote:`Zwei getrennte Dateien in einem eingerichteten Bundler-Projekt, etwa mit Vite. Nicht als eine Datei einfügen. Native Node-ESM-Projekte benötigen eine dazu passende Modulkonfiguration und häufig .js-Importpfade.`,task:`Lies beide Dateien. Erkläre, was export sichtbar macht und warum der Import keinen zweiten Funktionsrumpf benötigt. Ändere danach nur den Aufruf auf 200 und sage voraus, was erscheint.`,starter:`// preis.ts
export function brutto(netto: number): number {
  return netto * 1.19;
}

// app.ts
import { brutto } from "./preis";
console.log(brutto(100));`,solution:`// preis.ts
export function brutto(netto: number): number {
  return netto * 1.19;
}

// app.ts
import { brutto } from "./preis";
console.log(brutto(200)); // 238`,explanation:`export kennzeichnet brutto als Teil der sichtbaren Modulschnittstelle. app.ts importiert genau diesen Namen über den Pfad ./preis; die Funktion wird nicht kopiert, sondern über die Modulgrenze referenziert. Der Aufruf mit 200 ergibt 238. Der Pfad ist ein Modulpfad, keine Internetadresse; Dateiendung und Auflösung hängen vom Projekt ab (Bundler, Node usw.).`,question:`Welche Rolle hat export?`,choices:[`Es installiert ein Paket.`,`Es führt die Funktion sofort aus.`,`Es stellt einen Namen anderen Modulen bereit.`],answer:2,feedback:`export definiert die sichtbare Schnittstelle eines Moduls. Ausgeführt wird die Funktion weiterhin erst beim Aufruf.`},{id:`erste-verhaltenstests`,title:`Erwartetes Verhalten prüfen`,minutes:15,body:`Typprüfung und Verhaltenstests beantworten unterschiedliche Fragen. Eine Funktion kann nur Zahlen annehmen und trotzdem falsch rechnen. Ein Test ruft sie mit bekannten Eingaben auf und vergleicht das Ergebnis mit einer Erwartung. Beginne mit einem normalen Fall und einer wichtigen Grenze. Hier reicht eine einfache Bedingung, die bei einem falschen Ergebnis einen Fehler auslöst. Ein Testwerkzeug bietet später bequemere Berichte, doch die entscheidende Arbeit bleibt dieselbe: sinnvolle erwartete Ergebnisse festzulegen.`,why:`Ein kleiner Test macht sichtbar, wenn eine spätere Änderung einen bisher korrekten Grenzfall beschädigt.`,code:`function versandCent(warenwert: number): number {
  return warenwert >= 5000 ? 0 : 490;
}
if (versandCent(5000) !== 0) {
  throw new Error('Ab 5000 Cent muss Versand frei sein');
}`,codeNote:`Eigenständiges Beispiel ohne Testpaket. bedingung ? a : b wählt einen Wert. throw new Error beendet diesen Ablauf mit einer Fehlermeldung; Ausführung erfolgt in einer lokalen TS-Umgebung.`,task:`Lies die Funktion und die Prüfung. Erkläre, welchen Fehler die Prüfung für 5000 entdecken würde und warum die Typprüfung ihn nicht bemerkt. Korrigiere danach nur den Vergleichsoperator und ergänze eine Prüfung für 4999.`,starter:`function versandCent(warenwert: number): number {
  return warenwert > 5000 ? 0 : 490;
}
if (versandCent(5000) !== 0) {
  throw new Error("Ab 5000 Cent muss Versand frei sein");
}`,solution:`function versandCent(warenwert: number): number {
  return warenwert >= 5000 ? 0 : 490;
}
if (versandCent(5000) !== 0) {
  throw new Error("Ab 5000 Cent muss Versand frei sein");
}
if (versandCent(4999) !== 490) {
  throw new Error("Unter 5000 Cent kostet Versand");
}`,explanation:`Mit > 5000 liefert 5000 den Wert 490, die Bedingung !== 0 ist wahr und die Prüfung wirft. Der Typ number stimmt in beiden Fällen; die Typprüfung sieht nur, dass eine Zahl zurückkommt, nicht ob die Grenze fachlich richtig ist. >= schließt 5000 ein. Der zweite Test sichert die untere Seite: 4999 muss weiterhin 490 kosten. Der Ausdruck bedingung ? a : b wählt nur einen der beiden Werte aus.`,question:`Was entdeckt die Typprüfung allein hier nicht?`,choices:[`Eine Text-Rückgabe bei number.`,`Den fachlich falschen Grenzwertvergleich.`,`Einen unbekannten Variablennamen.`],answer:1,feedback:`Sowohl > als auch >= liefern boolean und sind typkorrekt. Welche Grenze fachlich stimmt, muss ein Verhaltenstest prüfen.`}]},{id:`runtime`,title:`TypeScript trifft Laufzeit`,level:`Fortgeschritten`,icon:`⚙️`,description:`Generics, entfernte Typen, asynchrone Abläufe und überprüfte Daten an echten Programmgrenzen.`,lessons:[{id:`generics-beziehungen`,title:`Generics bewahren Typbeziehungen`,minutes:14,body:`Eine Funktion kann für verschiedene Typen gleich arbeiten und trotzdem genaue Ergebnisse liefern. Dafür verwendest du einen Typparameter, häufig T genannt. Er steht für den Typ, der beim jeweiligen Aufruf eingesetzt oder aus den Argumenten abgeleitet wird. Anders als unknown beschreibt T hier eine Beziehung zwischen Eingabe und Ausgabe. Es ist kein Laufzeitwert. Bei einer Funktion für den ersten Listeneintrag muss außerdem undefined möglich bleiben, weil auch eine leere Liste erlaubt ist.`,why:`Wiederverwendbare Hilfsfunktionen sollen Informationen über ihre Eingaben erhalten, statt jedes Ergebnis als unbekannt zurückzugeben.`,code:`function erstes<T>(werte: readonly T[]): T | undefined {
  return werte[0];
}
const zahl = erstes([10, 20]);
console.log(zahl);`,codeNote:`Eigenständiges Beispiel mit strict: true empfohlen. readonly erlaubt das Lesen der Liste, aber keine Änderung durch diesen Parameter.`,task:`Erkläre, warum erstes([10, 20]) den Typ number hat und nicht unknown. Was ist bei einer leeren Liste möglich? Ändere danach nur den Aufruf auf eine Textliste und sage voraus, welchen Typ das Ergebnis hat.`,starter:`function erstes<T>(werte: readonly T[]): T | undefined {
  return werte[0];
}
const zahl = erstes([10, 20]);
console.log(zahl);`,solution:`function erstes<T>(werte: readonly T[]): T | undefined {
  return werte[0];
}
const text = erstes(["Ada", "Mira"]);
console.log(text); // Ada
// T wird hier zu string; bei einer leeren Liste wäre undefined möglich.`,explanation:`T ist ein Typparameter, kein Laufzeitwert. Beim Aufruf mit [10, 20] leitet TypeScript T als number ab; deshalb ist das Ergebnis number | undefined. Bei einer leeren Liste ist werte[0] tatsächlich nicht vorhanden, undefined ist also ehrlich im Rückgabetyp. Mit einer Textliste wird T zu string und das Ergebnis string | undefined. unknown würde den Zusammenhang zwischen Eingabe und Ausgabe verlieren.`,question:`Wofür steht T in dieser Funktion?`,choices:[`Für einen pro Aufruf bestimmten Typ.`,`Für ein automatisch erzeugtes Objekt.`,`Immer für string.`],answer:0,feedback:`Der Typparameter beschreibt den Zusammenhang zwischen Listenelementen und Rückgabe, ohne selbst zur Laufzeit zu existieren.`},{id:`type-erasure-verstehen`,title:`Was nach der Typprüfung bleibt`,minutes:13,body:`JavaScript führt dein Programm aus; TypeScript prüft zusätzliche Typinformationen davor. Annotationen, Typaliase und Typzusicherungen werden beim Übersetzen entfernt. Eine Zusicherung mit as behauptet deshalb nur etwas gegenüber der Typprüfung. Sie konvertiert oder validiert den Wert nicht. Das ist besonders wichtig bei eingelesenen Daten. Verwende zur Kontrolle echte JavaScript-Bedingungen. Prüfe getrennt, ob dein Projekt die Typprüfung tatsächlich ausführt: Manche Werkzeuge übersetzen TypeScript schnell, ohne dabei Typfehler als eigenen Prüfschritt zu melden.`,why:`Du vermeidest falsches Vertrauen in Zusicherungen, wenn Daten außerhalb deines kontrollierten Quellcodes entstehen.`,code:`const eingabe: unknown = '42';
const behauptet = eingabe as number;
console.log(typeof behauptet); // string`,codeNote:`Absichtlich irreführende Typzusicherung als Demonstration. Das Beispiel führt keine Zahlenoperation aus; es zeigt den unveränderten Laufzeittyp.`,task:`Erkläre, warum behauptet zur Laufzeit ein string ist, obwohl er als number typisiert wurde. Was würde eingabe as number an der tatsächlichen Zahl ändern? Ersetze danach nur die Zusicherung durch Number(...) und prüfe das Ergebnis.`,starter:`const eingabe: unknown = '42';
const behauptet = eingabe as number;
console.log(typeof behauptet);`,solution:`const eingabe: unknown = '42';
const zahl = Number(eingabe);
console.log(typeof zahl); // number
console.log(zahl + 1); // 43`,explanation:`as number ist nur eine Behauptung gegenüber der Typprüfung. Der Wert bleibt zur Laufzeit der Text "42", deshalb zeigt typeof string. TypeScript entfernt Annotationen und Zusicherungen beim Übersetzen; im ausgeführten JavaScript existiert as nicht mehr. Number("42") erzeugt dagegen tatsächlich eine Zahl, deshalb ist der Wert vom Typ number, und 42 + 1 ergibt 43. Eine Zusicherung ersetzt weder Umwandlung noch Validierung.`,question:`Was macht wert as number mit dem Laufzeitwert?`,choices:[`Es wandelt ihn in eine Zahl um.`,`Es lehnt ungültige Daten ab.`,`Es verändert ihn nicht.`],answer:2,feedback:`as beeinflusst nur die Typprüfung. Umwandlung und Validierung brauchen ausführbaren JavaScript-Code.`},{id:`referenzen-und-kopien`,title:`Gemeinsame Objekte erkennen`,minutes:14,body:`Eine Variable mit einem Objekt enthält eine Referenz auf dieses Objekt. Kopierst du die Variable, erhältst du deshalb nicht automatisch ein unabhängiges Objekt. Beide Namen können dieselben Daten erreichen. Auch const verhindert nur eine neue Zuweisung an den Namen, keine Änderungen an Eigenschaften. Mit der Spread-Schreibweise erzeugst du ein neues äußeres Objekt. Diese Kopie ist flach: Enthaltene Objekte bleiben ohne weitere Kopie gemeinsam. Entscheide bewusst, welche Ebene deiner Daten unabhängig werden muss.`,why:`Unerwartete gemeinsame Änderungen sind eine häufige Ursache dafür, dass ein gespeicherter Ausgangszustand plötzlich mitverändert wird.`,code:`const original = { name: 'Ada', punkte: 1 };
const kopie = { ...original, punkte: 2 };
console.log(original.punkte);
console.log(kopie.punkte);`,codeNote:`Eigenständiges JavaScript-kompatibles Beispiel. ...original übernimmt die vorhandenen Eigenschaften in ein neues äußeres Objekt.`,task:`Verfolge, welche Objekte kopiert werden. Ändere umzug.adresse.stadt und erkläre, warum profil.adresse.stadt sich mitändert. Korrigiere danach nur die Kopie der Adresse und prüfe beide Ausgaben.`,starter:`const profil = { name: 'Ada', adresse: { stadt: 'Köln' } };
const umzug = { ...profil };
umzug.adresse.stadt = 'Bonn';
console.log(profil.adresse.stadt);
console.log(umzug.adresse.stadt);`,solution:`const profil = { name: 'Ada', adresse: { stadt: 'Köln' } };
const umzug = {
  ...profil,
  adresse: { ...profil.adresse, stadt: 'Bonn' },
};
console.log(profil.adresse.stadt); // Köln
console.log(umzug.adresse.stadt);  // Bonn`,explanation:`Die Spread-Kopie ist flach: Sie erzeugt ein neues äußeres Objekt, aber adresse zeigt in beiden Objekten auf dasselbe innere Objekt. Eine Änderung an umzug.adresse.stadt ist deshalb auch über profil.adresse zu sehen. Erst { ...profil.adresse, stadt: "Bonn" } erzeugt eine unabhängige Adresse. const schützt nur die Bindung des Namens, nicht die Eigenschaften des Objekts.`,question:`Was garantiert const bei einem Objekt?`,choices:[`Alle Eigenschaften sind unveränderlich.`,`Der Variablenname wird keinem anderen Wert zugewiesen.`,`Alle verschachtelten Objekte sind kopiert.`],answer:1,feedback:`const betrifft die Bindung der Variable. Eigenschaften können weiterhin verändert werden, wenn ihr Typ und das Objekt dies erlauben.`},{id:`async-und-await`,title:`Auf Ergebnisse warten`,minutes:15,body:`Ein Promise steht für ein Ergebnis, das noch ausstehen kann. Eine async-Funktion liefert immer ein Promise, auch wenn sie direkt einen Wert zurückgibt. Mit await wartest du innerhalb einer solchen Funktion auf dessen Erfüllung. Dabei wird nicht das ganze Programm angehalten. Andere Arbeit kann weiterlaufen. Die Reihenfolge nach dem await bleibt für diesen Ablauf verständlich. Beginne mit einem bereits erfüllten Promise, damit du zunächst die Schreibweise und den Unterschied zwischen Versprechen und Ergebnis kennenlernst.`,why:`Dateizugriffe und Netzwerkanfragen liefern ihre Ergebnisse häufig später. async und await machen solche Abläufe lesbar.`,code:`async function begruessung(): Promise<string> {
  const name = await Promise.resolve('Ada');
  return 'Hallo ' + name;
}
begruessung().then((text) => console.log(text));`,codeNote:`Eigenständiges Beispiel in einer modernen JavaScript-Laufzeit. Promise.resolve simuliert ein erfolgreiches Ergebnis ohne Netzwerk und ohne echte Wartezeit.`,task:`Erkläre, was begruessung() zurückgibt, bevor await fertig ist, und warum then nötig ist. Was wäre der Unterschied, wenn await fehlte? Ändere danach nur den aufgelösten Text und sage voraus, was erscheint.`,starter:`async function begruessung(): Promise<string> {
  const name = await Promise.resolve("Ada");
  return "Hallo " + name;
}
begruessung().then((text) => console.log(text));`,solution:`async function begruessung(): Promise<string> {
  const name = await Promise.resolve("Mira");
  return "Hallo " + name;
}
begruessung().then((text) => console.log(text)); // Hallo Mira`,explanation:`Eine async-Funktion gibt immer ein Promise zurück. await wartet innerhalb der Funktion auf das Ergebnis von Promise.resolve; erst danach entsteht "Hallo Ada". then hängt eine Folgeaktion an das Promise, die den fertigen Text ausgibt. Ohne await würde name das Promise-Objekt enthalten und die Ausgabe wäre "Hallo [object Promise]". Der Text erscheint asynchron, also nicht zwingend in der Reihenfolge, in der du den Code liest.`,question:`Welchen Rückgabewert hat eine async-Funktion grundsätzlich?`,choices:[`Ein Promise`,`Immer undefined`,`Immer einen sofort verfügbaren Text`],answer:0,feedback:`async liefert ein Promise. Der eigentliche Ergebniswert wird durch await oder eine then-Funktion zugänglich.`},{id:`async-fehler-behandeln`,title:`Fehlschläge bewusst behandeln`,minutes:15,body:`Ein Promise kann erfolgreich erfüllt oder mit einem Fehler abgelehnt werden. await überführt eine Ablehnung in einen Fehler an dieser Stelle des Ablaufs. Mit try und catch kannst du ihn dort behandeln, wo eine sinnvolle Reaktion möglich ist. Der gefangene Wert muss nicht zwingend ein Error-Objekt sein. Unter strenger Typprüfung behandelst du ihn deshalb zunächst als unknown. instanceof Error grenzt ihn ein und erlaubt das Lesen seiner Meldung. Erfolg und Fehler dürfen dabei nicht unbemerkt verwechselt werden.`,why:`Ein verständlicher Fehlerpfad verhindert, dass eine fehlgeschlagene Aktion fälschlich als erfolgreich angezeigt wird.`,code:`async function laden(): Promise<void> {
  try {
    await Promise.reject(new Error('Dienst nicht erreichbar'));
    console.log('Geladen');
  } catch (fehler: unknown) {
    console.log(fehler instanceof Error ? fehler.message : 'Unbekannter Fehler');
  }
}
laden();`,codeNote:`Eigenständige Fehlersimulation ohne Netzwerk. Promise<void> bedeutet, dass bei Erfolg kein nutzbarer Ergebniswert geliefert wird.`,task:`Verfolge den Ablauf: Was passiert nach der Ablehnung, und warum erscheint Geladen nicht? Erkläre, warum fehler unbekannt ist und instanceof Error geprüft wird. Ändere danach nur den Fehlertext und sage voraus, was die Ausgabe zeigt.`,starter:`async function laden(): Promise<void> {
  try {
    await Promise.reject(new Error('Dienst nicht erreichbar'));
    console.log('Geladen');
  } catch (fehler: unknown) {
    console.log(fehler instanceof Error ? fehler.message : 'Unbekannter Fehler');
  }
}
laden();`,solution:`async function laden(): Promise<void> {
  try {
    await Promise.reject(new Error('Offline'));
    console.log('Geladen');
  } catch (fehler: unknown) {
    console.log(fehler instanceof Error ? fehler.message : 'Unbekannter Fehler');
  }
}
laden(); // Offline`,explanation:`Promise.reject erzeugt eine Ablehnung; await wirft den Fehler an dieser Stelle. Der Sprung geht direkt in catch, die Zeile Geladen wird übersprungen. Unter strenger Typprüfung ist der gefangene Wert unknown, weil JavaScript auch Texte oder Zahlen werfen kann. instanceof Error grenzt ihn ein und begründet den Zugriff auf message. Mit "Offline" lautet die Ausgabe Offline.`,question:`Warum wird der catch-Wert geprüft?`,choices:[`Weil catch immer einen Text liefert.`,`Weil await alle Fehler in Zahlen umwandelt.`,`Weil auch andere Werte als Error geworfen werden können.`],answer:2,feedback:`JavaScript erlaubt beliebige geworfene Werte. instanceof Error begründet den Zugriff auf message.`},{id:`api-daten-validieren`,title:`Daten an der Grenze validieren`,minutes:18,body:`Eine Antwort von außen ist nicht allein deshalb vertrauenswürdig, weil du einen passenden Typ definiert hast. Behandle sie zuerst als unknown und überprüfe die benötigten Eigenschaften. Bei Objekten musst du null gesondert ausschließen, weil typeof null ebenfalls object ergibt. Prüfe anschließend das Vorhandensein und die Typen der Eigenschaften. Ein Parser kann daraus ein neues, geprüftes Objekt erzeugen oder einen Fehler melden. So liegt die Verantwortung für unpassende Daten an einer klar erkennbaren Grenze.`,why:`Ein geändertes API-Format soll eine verständliche Meldung auslösen, statt später an einer beliebigen Eigenschaft zu scheitern.`,code:`type Person = { name: string };
function personLesen(wert: unknown): Person {
  if (typeof wert !== 'object' || wert === null ||
      !('name' in wert) || typeof wert.name !== 'string') {
    throw new Error('Ungültige Person');
  }
  return { name: wert.name };
}
console.log(personLesen({ name: 'Ada' }));`,codeNote:`Eigenständiger Parser für bereits eingelesene Daten, TypeScript 4.9 oder neuer. Eine echte Netzwerkanfrage folgt in der nächsten Lektion.`,task:`Lies die Prüfbedingungen der Reihe nach. Warum reicht typeof wert === "object" allein nicht? Welche Bedingung schützt den Zugriff auf wert.name? Ergänze danach nur die Prüfung auf einen leeren Namen und erkläre, welche Eingabe nun abgelehnt wird.`,starter:`type Person = { name: string };
function personLesen(wert: unknown): Person {
  if (typeof wert !== 'object' || wert === null ||
      !('name' in wert) || typeof wert.name !== 'string') {
    throw new Error('Ungültige Person');
  }
  return { name: wert.name };
}
console.log(personLesen({ name: 'Ada' }));`,solution:`type Person = { name: string };
function personLesen(wert: unknown): Person {
  if (typeof wert !== 'object' || wert === null ||
      !('name' in wert) || typeof wert.name !== 'string' ||
      wert.name.trim() === '') {
    throw new Error('Ungültige Person');
  }
  return { name: wert.name };
}
console.log(personLesen({ name: 'Ada' })); // { name: 'Ada' }`,explanation:`typeof null ergibt ebenfalls object, deshalb muss null ausdrücklich ausgeschlossen werden. Die in-Prüfung stellt sicher, dass die Eigenschaft existiert; erst danach ist wert.name überhaupt zugänglich. Die string-Prüfung begründet den Texttyp. trim() === "" lehnt einen leeren oder nur aus Leerzeichen bestehenden Namen ab. Alle Bedingungen laufen zur Laufzeit; der Rückgabetyp Person ist nur die Zusage für den geprüften Aufbau.`,question:`Warum reicht eine Typzusicherung für eine API-Antwort nicht?`,choices:[`APIs liefern grundsätzlich keine Objekte.`,`Eine Zusicherung führt keine Laufzeitprüfung aus.`,`TypeScript kann keine Texte beschreiben.`],answer:1,feedback:`Externe Daten müssen durch ausführbare Prüfungen validiert werden. Ein as-Ausdruck kann ihre tatsächliche Form nicht garantieren.`},{id:`http-status-und-json`,title:`HTTP und Inhalt getrennt prüfen`,minutes:17,body:`fetch liefert ein Promise für eine HTTP-Antwort. Ein HTTP-Fehler wie 404 führt dabei normalerweise nicht automatisch zu einer abgelehnten Anfrage. Prüfe deshalb zuerst response.ok. Danach kann das Lesen mit json ebenfalls fehlschlagen, etwa bei ungültigem JSON. Selbst erfolgreich gelesenes JSON hat noch keine geprüfte fachliche Form. Halte diese Schritte auseinander: Transport, Status, Lesen und Validieren. Das macht Fehlermeldungen genauer und verhindert, dass eine Serverfehlermeldung versehentlich als gültiger Datensatz verarbeitet wird.`,why:`Eine robuste Datenladefunktion erkennt sowohl HTTP-Fehler als auch unerwartete Inhalte und meldet sie an ihren Aufrufer.`,code:`async function ladeJson(url: string): Promise<unknown> {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten: unknown = await antwort.json();
  return daten;
}`,codeNote:`Benötigt eine Umgebung mit fetch, etwa Node.js 22 mit passenden Typdefinitionen. Eine echte URL und Netzwerkzugriff sind erforderlich. Das Beispiel definiert nur eine Funktion und startet keine Anfrage.`,task:`Zerlege ladeJson in vier Schritte: Anfrage, Statusprüfung, JSON lesen, Typ behandeln. Erkläre, warum eine 404-Antwort die Funktion nicht automatisch beendet und warum daten noch unknown ist. Ändere danach nur die Fehlermeldung und sage voraus, wann sie erscheint.`,starter:`async function ladeJson(url: string): Promise<unknown> {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error("HTTP " + antwort.status);
  const daten: unknown = await antwort.json();
  return daten;
}`,solution:`async function ladeJson(url: string): Promise<unknown> {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error("Anfrage fehlgeschlagen: " + antwort.status);
  const daten: unknown = await antwort.json();
  return daten;
}`,explanation:`fetch lehnt nur bei Netzwerkproblemen ab; eine 404- oder 500-Antwort ist zunächst ein erfülltes Promise mit einer Antwort. Deshalb prüft antwort.ok den Status. json() kann trotzdem scheitern, wenn der Inhalt kein gültiges JSON ist. Selbst gültiges JSON ist nur unknown: Die fachliche Form ist damit noch nicht geprüft. Die geänderte Meldung erscheint genau dann, wenn der Status außerhalb des Erfolgsbereichs liegt.`,question:`Was bedeutet eine erfüllte fetch-Anfrage allein?`,choices:[`Eine HTTP-Antwort liegt vor, deren Status noch geprüft werden muss.`,`Der Status ist immer 200.`,`Der Inhalt erfüllt bereits deinen TypeScript-Typ.`],answer:0,feedback:`Auch Antworten mit 404 oder 500 können fetch erfüllen. Status und Datenform sind eigene Prüfungen.`},{id:`parallel-oder-nacheinander`,title:`Unabhängige Aufgaben gemeinsam starten`,minutes:15,body:`Zwei unabhängige asynchrone Aufgaben müssen nicht nacheinander beginnen. Du kannst beide starten und ihre Promises gemeinsam mit Promise.all erwarten. Das Ergebnis enthält die Werte in der Reihenfolge der übergebenen Promises, nicht in der Reihenfolge ihrer Fertigstellung. Schlägt eine Aufgabe fehl, wird das gemeinsame Promise abgelehnt. Die übrigen Aufgaben werden dadurch nicht automatisch abgebrochen. Verwende diese Form deshalb bewusst für Aufgaben, deren gemeinsames Ergebnis du brauchst und deren Start nicht voneinander abhängt.`,why:`Unabhängige Lesevorgänge können gemeinsam laufen, wodurch unnötiges Warten zwischen ihnen entfällt.`,code:`async function uebersicht(): Promise<void> {
  const [name, punkte] = await Promise.all([
    Promise.resolve('Ada'),
    Promise.resolve(12),
  ]);
  console.log(name, punkte);
}
uebersicht();`,codeNote:`Eigenständige Simulation ohne Netzwerk. Die eckigen Klammern links entnehmen die beiden Ergebnisse per Destrukturierung.`,task:`Erkläre, warum beide Promises schon vor dem await existieren und warum Promise.all trotzdem auf beide wartet. Was passiert bei einer Ablehnung? Ändere danach nur die Reihenfolge der beiden Werte in Promise.all und sage voraus, wie sich die Entnahme ändert.`,starter:`async function uebersicht(): Promise<void> {
  const [name, punkte] = await Promise.all([
    Promise.resolve("Ada"),
    Promise.resolve(12),
  ]);
  console.log(name, punkte);
}
uebersicht();`,solution:`async function uebersicht(): Promise<void> {
  const [punkte, name] = await Promise.all([
    Promise.resolve(12),
    Promise.resolve("Ada"),
  ]);
  console.log(name, punkte); // Ada 12
}
uebersicht();`,explanation:`Promise.resolve erzeugt sofort erfüllte Promises; sie laufen unabhängig voneinander. Promise.all wartet auf alle und liefert die Ergebnisse in der Reihenfolge des Eingabearrays. Deshalb müssen die Namen links zur Position passen: Vertauscht man die Einträge, aber nicht die Destrukturierung, erhält punkte den Text und name die Zahl. Bei einer Ablehnung wird das gemeinsame Promise abgelehnt; die übrigen Aufgaben laufen weiter, sofern sie nicht selbst abgebrochen werden.`,question:`Was macht Promise.all bei einer Ablehnung?`,choices:[`Es bricht garantiert alle Aufgaben ab.`,`Es liefert nur die erfolgreichen Werte.`,`Es lehnt ab, ohne andere Aufgaben automatisch abzubrechen.`],answer:2,feedback:`Promise.all bündelt Ergebnisse und Fehler, ist aber kein automatischer Abbruchmechanismus.`}]},{id:`professional`,title:`Änderungen nachvollziehbar liefern`,level:`Praxis`,icon:`🛠️`,description:`Verträge und Grenzfälle festhalten, KI-Änderungen prüfen, gezielt refaktorieren und ein kleines Projekt abschließen.`,lessons:[{id:`eingabevertrag-festlegen`,title:`Einen überprüfbaren Vertrag formulieren`,minutes:16,body:`Bevor du eine Hilfsfunktion erweiterst, beschreibe ihren Vertrag: Welche Eingaben akzeptiert sie, welche Ergebnisse liefert sie und wie zeigt sie ungültige Eingaben an? Ein number-Typ beantwortet dabei nicht alle fachlichen Fragen. Er erlaubt beispielsweise auch negative Zahlen und NaN. Ein Vertrag für Mengen kann deshalb zusätzlich sichere ganze Zahlen verlangen. Halte die Prüfung nahe am Eintrittspunkt. Ein kleiner klarer Vertrag ist leichter zu testen und zu verwenden als viele stillschweigende Sonderregeln.`,why:`Aufrufer sollen wissen, welche Werte erlaubt sind und ob ein unzulässiger Wert abgelehnt oder still verändert wird.`,code:`function mengePruefen(menge: number): number {
  if (!Number.isSafeInteger(menge) || menge < 0) {
    throw new Error('Menge muss eine nicht negative sichere Ganzzahl sein');
  }
  return menge;
}`,codeNote:`Eigenständige Funktion. Der Vertrag betrifft bereits als number vorliegende Werte; unbekannte externe Daten benötigen davor zusätzlich eine Typprüfung.`,task:`Lies die Prüfung und formuliere den Vertrag: Welche Menge ist erlaubt, und welche Zusagen fehlen für bestand und menge? Was liefert die Funktion für bestand = 10, menge = 3, und was passiert bei menge = 0? Ergänze danach nur die Prüfung für bestand und die Grenze menge > bestand.`,starter:`function reservieren(bestand: number, menge: number): number {
  if (!Number.isSafeInteger(menge) || menge < 0) {
    throw new Error("Menge muss eine nicht negative sichere Ganzzahl sein");
  }
  return bestand - menge;
}`,solution:`function reservieren(bestand: number, menge: number): number {
  if (!Number.isSafeInteger(bestand) || bestand < 0 ||
      !Number.isSafeInteger(menge) || menge < 0) {
    throw new Error("Bestand und Menge müssen gültige Ganzzahlen sein");
  }
  if (menge > bestand) throw new Error("Bestand reicht nicht");
  return bestand - menge;
}`,explanation:`number erlaubt auch negative Zahlen, Brüche, NaN und Unendlichkeit; die Prüfung schränkt den Vertrag auf nicht negative sichere Ganzzahlen ein. Für bestand = 10 und menge = 3 liefert die Funktion 7. menge = 0 bleibt erlaubt, weil 0 nicht negativ und nicht größer als der Bestand ist. Die zweite Prüfung behandelt die fachliche Grenze: Eine Reservierung darf den Bestand nicht überschreiten. Fehler werden ausdrücklich geworfen, statt still einen falschen Wert zurückzugeben.`,question:`Welche Zusage fehlt beim Typ number allein?`,choices:[`Dass der Wert als Zahl typisiert ist.`,`Dass der Wert eine nicht negative sichere Ganzzahl ist.`,`Dass Zahlen verglichen werden dürfen.`],answer:1,feedback:`number beschreibt eine breite Wertmenge. Fachliche Einschränkungen müssen ausdrücklich geprüft werden.`},{id:`grenzfaelle-systematisch-testen`,title:`Grenzfälle aus Regeln ableiten`,minutes:18,body:`Gute Tests entstehen aus Regeln und Risiken, nicht aus möglichst vielen ähnlichen Beispielen. Unterscheide einen gewöhnlichen Fall, gültige Grenzen und ungültige Eingaben. Prüfe bei einer Fehlererwartung ausdrücklich, dass tatsächlich ein Fehler entsteht. Ein Test darf nicht nur deshalb bestehen, weil sein Prüfpfad nie erreicht wurde. Kleine selbstständige Prüfungen reichen hier zum Lernen. In einem Teamprojekt übernimmt ein Testwerkzeug die Ausführung und Berichterstattung, während die fachlichen Erwartungen weiterhin von dir festgelegt werden.`,why:`Grenzfalltests entdecken typische Vergleichsfehler und bewahren vereinbarte Ablehnungen bei späteren Änderungen.`,code:`function quadrat(wert: number): number { return wert * wert; }
for (const [eingabe, erwartet] of [[0, 0], [3, 9], [-2, 4]] as const) {
  if (quadrat(eingabe) !== erwartet) throw new Error('Quadrat falsch');
}`,codeNote:`Eigenständige Tests ohne Paket. as const bewahrt hier die festen Testpaare für die Typprüfung und validiert keine externen Daten.`,task:`Lies die Funktion und die beiden Grenztests. Erkläre, warum 0 und 100 gültige Grenzen sind. Ergänze danach nur die Prüfung, dass 101 tatsächlich abgelehnt wird, ohne den Testfehler mit dem erwarteten Fehler zu verwechseln.`,starter:`function prozent(wert: number): number {
  if (!Number.isFinite(wert) || wert < 0 || wert > 100) {
    throw new Error('Außerhalb des Bereichs');
  }
  return wert / 100;
}
if (prozent(0) !== 0) throw new Error('Untere Grenze');
if (prozent(100) !== 1) throw new Error('Obere Grenze');`,solution:`function prozent(wert: number): number {
  if (!Number.isFinite(wert) || wert < 0 || wert > 100) {
    throw new Error('Außerhalb des Bereichs');
  }
  return wert / 100;
}
if (prozent(0) !== 0) throw new Error('Untere Grenze');
if (prozent(100) !== 1) throw new Error('Obere Grenze');
let abgelehnt = false;
try {
  prozent(101);
} catch {
  abgelehnt = true;
}
if (!abgelehnt) throw new Error('101 wurde akzeptiert');`,explanation:`0 und 100 sind die äußeren erlaubten Werte; 0 / 100 ist 0, 100 / 100 ist 1. 101 liegt außerhalb und muss einen Fehler auslösen. Der try-Block enthält nur den Aufruf, das Merken der Ablehnung und die Prüfung stehen außerhalb. So kann der eigene Testfehler nicht versehentlich als erwartete Ablehnung gezählt werden. Ein Test, der nur wegen eines nie erreichten Prüfpfads besteht, wäre wertlos.`,question:`Warum steht die letzte Prüfung außerhalb von try?`,choices:[`Damit ihr eigener Fehler nicht als erwartete Ablehnung gefangen wird.`,`Weil if in try verboten ist.`,`Damit 101 doch erlaubt wird.`],answer:0,feedback:`Nur der Funktionsaufruf soll die erwartete Ablehnung auslösen. Der Fehler des Tests selbst muss nach außen sichtbar bleiben.`},{id:`ki-aenderung-pruefen`,title:`Eine KI-Änderung am Verhalten prüfen`,minutes:20,body:`Ein KI-Vorschlag ist eine Änderung, die dieselbe Prüfung braucht wie jeder andere Beitrag. Lies zuerst die Anforderung und dann den Diff, also die geänderten Zeilen. Frage bei jeder Änderung, welches Verhalten dadurch anders wird. Achte besonders auf entfernte Prüfungen, neue Zusicherungen und veränderte Grenzwerte. Eine kurze plausible Erklärung ersetzt keinen Nachweis. Übernimm nur Änderungen, die du nachvollziehen kannst, und ergänze einen Test für das konkret gefährdete Verhalten statt bloß den vorgeschlagenen Code nachzuschreiben.`,why:`Auch gut formulierte KI-Vorschläge können Regeln unbemerkt abschwächen, während Typprüfung und einfache Erfolgsbeispiele weiterhin bestehen.`,code:`// Zu prüfender Diff:
// - if (alter >= 18) return 'Zugang';
// + if (alter > 18) return 'Zugang';
function zugang(alter: number): string {
  if (alter >= 18) return 'Zugang';
  return 'Kein Zugang';
}`,codeNote:`Der Diff ist als Kommentar dargestellt; die Funktion darunter zeigt den bisherigen Vertrag. Keine KI-Anbindung oder zusätzliche Abhängigkeit erforderlich.`,task:`Lies den Diff und die aktuelle Funktion. Erkläre, für welche Eingabe sich das Verhalten ändert und warum die Typprüfung das nicht bemerkt. Korrigiere danach nur den Operator und ergänze Tests für 17 und 18.`,starter:`// Vorschlag:
// - if (alter >= 18) return 'Zugang';
// + if (alter > 18) return 'Zugang';
function zugang(alter: number): string {
  if (alter > 18) return 'Zugang';
  return 'Kein Zugang';
}`,solution:`function zugang(alter: number): string {
  if (alter >= 18) return 'Zugang';
  return 'Kein Zugang';
}
if (zugang(17) !== 'Kein Zugang') throw new Error('17 muss abgelehnt werden');
if (zugang(18) !== 'Zugang') throw new Error('18 muss zugelassen werden');`,explanation:`> 18 lehnt genau 18 ab, >= 18 lässt 18 zu. Nur dieser Grenzwert ändert sich; 17 und 19 verhalten sich gleich. Beide Varianten liefern string, deshalb sieht die Typprüfung keinen Unterschied. Der Test für 18 scheitert mit > und besteht mit >=; der Test für 17 sichert die andere Seite. Eine plausible Begründung der KI ersetzt keinen Test am gefährdeten Grenzwert.`,question:`Welcher Nachweis bewertet diesen Diff am besten?`,choices:[`Die KI nennt ihn eine Optimierung.`,`Die Funktion hat weiterhin einen Rückgabetyp.`,`Ein Test für die veränderte Grenze 18.`],answer:2,feedback:`Die relevante Verhaltensänderung liegt am Grenzwert. Genau dort muss der Nachweis ansetzen.`},{id:`refactoring-mit-verhaltensschutz`,title:`Refaktorieren ohne Regeln zu ändern`,minutes:18,body:`Ein Refactoring verändert die Struktur des Codes, während sein vereinbartes Verhalten erhalten bleibt. Sichere deshalb zuerst wichtige Beispiele ab und ändere dann einen überschaubaren Teil. Eine häufige Verbesserung ist das Zusammenführen wirklich gleicher Regeln. Gleiche Zeichenfolgen allein reichen dafür nicht; entscheidend ist dieselbe fachliche Bedeutung. Behalte während der Änderung Rückgabewerte, Fehlerverhalten und Seiteneffekte im Blick. Wenn du gleichzeitig eine neue Anforderung umsetzt, lässt sich später schwerer erkennen, welche Änderung einen Fehler verursacht hat.`,why:`Eine gemeinsam benannte Regel lässt sich an einer Stelle verstehen und pflegen, wenn mehrere Aufrufer wirklich dieselbe Entscheidung benötigen.`,code:`function istVolljaehrig(alter: number): boolean {
  return alter >= 18;
}
function darfBuchen(alter: number): boolean {
  return istVolljaehrig(alter);
}`,codeNote:`Eigenständiges Strukturbeispiel. Beide Funktionen verwenden ausdrücklich dieselbe Grenze; daraus folgt keine allgemeine Gleichheit anderer Fachregeln.`,task:`Lies beide Funktionen und vergleiche ihre Grenze. Erkläre, warum eine gemeinsame Funktion hatMengenrabatt das Verhalten nicht ändern darf. Ziehe danach nur die Regel heraus und ergänze Prüfungen für 9 und 10.`,starter:`function etikett(menge: number): string {
  return menge >= 10 ? 'Rabatt' : 'Normal';
}
function rabattProzent(menge: number): number {
  return menge >= 10 ? 5 : 0;
}
console.log(etikett(10), rabattProzent(10));`,solution:`function hatMengenrabatt(menge: number): boolean {
  return menge >= 10;
}
function etikett(menge: number): string {
  return hatMengenrabatt(menge) ? 'Rabatt' : 'Normal';
}
function rabattProzent(menge: number): number {
  return hatMengenrabatt(menge) ? 5 : 0;
}
console.log(etikett(10), rabattProzent(10)); // Rabatt 5
if (etikett(9) !== 'Normal' || rabattProzent(9) !== 0) throw new Error('Grenze 9');
if (etikett(10) !== 'Rabatt' || rabattProzent(10) !== 5) throw new Error('Grenze 10');`,explanation:`Beide Funktionen verwenden exakt dieselbe Entscheidung menge >= 10; nur ihre Folgen unterscheiden sich. Die gemeinsame Funktion benennt diese Regel einmal. Entscheidend ist die fachliche Gleichheit, nicht eine zufällig gleiche Zahl. Die Tests bei 9 und 10 beweisen, dass die Grenze erhalten bleibt: 9 gehört zu Normal beziehungsweise 0, 10 zu Rabatt beziehungsweise 5. Eine gleichzeitige neue Anforderung würde diese Nachweise vermischen.`,question:`Was kennzeichnet ein Refactoring?`,choices:[`Jede Änderung erhält automatisch neue Funktionen.`,`Die Struktur ändert sich bei bewahrtem vereinbartem Verhalten.`,`Tests werden grundsätzlich entfernt.`],answer:1,feedback:`Refactoring verbessert die Struktur. Eine veränderte Rabattgrenze wäre dagegen eine zusätzliche Verhaltensänderung.`},{id:`abhaengigkeiten-testbar-machen`,title:`Zeit als Eingabe behandeln`,minutes:18,body:`Manche Funktionen hängen unbemerkt von der Umgebung ab, etwa von der aktuellen Uhrzeit. Das erschwert wiederholbare Tests: Derselbe Aufruf kann morgen etwas anderes liefern. Mache eine solche Abhängigkeit ausdrücklich zur Eingabe, wenn die Entscheidung unabhängig von der Beschaffung des Wertes sein kann. Eine Funktion berechnet dann das Ergebnis aus übergebenen Werten, während der aufrufende Programmteil die echte Zeit liest. Dafür brauchst du zunächst weder ein großes Muster noch ein zusätzliches Testpaket.`,why:`Explizite Zeitwerte ermöglichen zuverlässige Tests direkt vor, auf und nach einem Ablaufzeitpunkt.`,code:`function istAbgelaufen(ablaufMs: number, jetztMs: number): boolean {
  return jetztMs >= ablaufMs;
}
console.log(istAbgelaufen(1000, 999));
console.log(istAbgelaufen(1000, 1000));`,codeNote:`Eigenständige Berechnung mit Millisekundenwerten. Im echten Aufrufer kann Date.now() den aktuellen Zeitpunkt liefern; Tests verwenden feste Zahlen.`,task:`Erkläre, warum restzeit mit Date.now schwer zu testen ist und was die Übergabe von jetztMs verbessert. Was bedeutet Math.max(0, ...) für eine abgelaufene Zeit? Entferne danach nur Date.now und prüfe zwei feste Zeitpunkte.`,starter:`function restzeit(ablaufMs: number): number {
  return ablaufMs - Date.now();
}
// Tests wären von der aktuellen Uhrzeit abhängig.`,solution:`function restzeit(ablaufMs: number, jetztMs: number): number {
  return Math.max(0, ablaufMs - jetztMs);
}
if (restzeit(1000, 800) !== 200) throw new Error('Restzeit vor Ablauf');
if (restzeit(1000, 1200) !== 0) throw new Error('Restzeit nach Ablauf');`,explanation:`Date.now() liest eine veränderliche Umgebung; derselbe Aufruf kann zu unterschiedlichen Zeiten unterschiedliche Ergebnisse liefern. Mit jetztMs als Parameter wird die Beschaffung der Zeit vom Berechnen getrennt. Math.max verhindert negative Restzeiten nach Ablauf. Die festen Werte 800 und 1200 machen die Tests wiederholbar: vor Ablauf 200, danach 0. Der aufrufende Programmteil kann weiterhin Date.now() übergeben.`,question:`Warum wird jetztMs übergeben?`,choices:[`Damit die Entscheidung mit festen Zeiten prüfbar ist.`,`Damit die Uhr schneller läuft.`,`Damit TypeScript Zeitwerte automatisch validiert.`],answer:0,feedback:`Die explizite Eingabe trennt die Zeitbeschaffung von der Berechnung und erlaubt reproduzierbare Grenzfalltests.`},{id:`abschlussprojekt-bestellpruefung`,title:`Abschlussprojekt: Eine Bestellung prüfen`,minutes:35,body:`Zum Abschluss verbindest du Eingabeprüfung, Typmodell, Berechnung und Tests in einer kleinen Bestellprüfung. Die Eingabe gilt als unbekannt, auch wenn das lokale Beispiel korrekt aussieht. Erst nach überprüften Eigenschaften entsteht ein verwendbarer Datensatz. Trenne diese Grenze von der Preisberechnung, damit beide Aufgaben überschaubar bleiben. Verwende sichere ganze Centbeträge und prüfe auch das berechnete Ergebnis. Das Projekt ist bewusst lokal: Eine spätere API-Anbindung kann dieselbe Validierung verwenden, ohne die Fachregel neu zu schreiben.`,why:`Ein vollständiger kleiner Datenweg zeigt, wie TypeScript-Zusagen, echte Laufzeitprüfungen und Verhaltenstests zusammenarbeiten.`,code:`type Bestellung = { preisCent: number; menge: number };
function gesamtCent(bestellung: Bestellung): number {
  const summe = bestellung.preisCent * bestellung.menge;
  if (!Number.isSafeInteger(summe)) throw new Error('Summe zu groß');
  return summe;
}`,codeNote:`Lokales Abschlussprojekt ohne Imports, Netzwerk oder Pakete. Die Berechnung setzt validierte nicht negative Werte voraus; der Parser in der Lösung stellt diese für den Datenweg her.`,task:`Verfolge den Datenweg von unknown bis zur Ausgabe. Welche ungültigen Werte kommen mit den vorhandenen Prüfungen durch? Warum kann selbst eine formal gültige Bestellung eine unsichere Summe ergeben? Ergänze danach nur die fehlenden Zahlprüfungen sowie die Tests für Erfolg, Nullmenge, Textmenge und Überlauf.`,starter:`type Bestellung = { preisCent: number; menge: number };
function lesen(wert: unknown): Bestellung {
  if (typeof wert !== 'object' || wert === null ||
      !('preisCent' in wert) || typeof wert.preisCent !== 'number' ||
      !('menge' in wert) || typeof wert.menge !== 'number') {
    throw new Error('Ungültige Bestellung');
  }
  return { preisCent: wert.preisCent, menge: wert.menge };
}
function gesamtCent(bestellung: Bestellung): number {
  return bestellung.preisCent * bestellung.menge;
}
const eingabe: unknown = { preisCent: 250, menge: 3 };
console.log(gesamtCent(lesen(eingabe)));`,solution:`type Bestellung = { preisCent: number; menge: number };
function lesen(wert: unknown): Bestellung {
  if (typeof wert !== 'object' || wert === null ||
      !('preisCent' in wert) || typeof wert.preisCent !== 'number' ||
      !Number.isSafeInteger(wert.preisCent) || wert.preisCent < 0 ||
      !('menge' in wert) || typeof wert.menge !== 'number' ||
      !Number.isSafeInteger(wert.menge) || wert.menge < 0) {
    throw new Error('Ungültige Bestellung');
  }
  return { preisCent: wert.preisCent, menge: wert.menge };
}
function gesamtCent(bestellung: Bestellung): number {
  const summe = bestellung.preisCent * bestellung.menge;
  if (!Number.isSafeInteger(summe)) throw new Error('Summe zu groß');
  return summe;
}
const eingabe: unknown = { preisCent: 250, menge: 3 };
if (gesamtCent(lesen(eingabe)) !== 750) throw new Error('Falsche Summe');
if (gesamtCent(lesen({ preisCent: 250, menge: 0 })) !== 0) throw new Error('Nullmenge');
for (const ungueltig of [
  { preisCent: 250, menge: '3' },
  { preisCent: Number.MAX_SAFE_INTEGER, menge: 2 },
]) {
  let abgelehnt = false;
  try { gesamtCent(lesen(ungueltig)); } catch { abgelehnt = true; }
  if (!abgelehnt) throw new Error('Ungültiger Fall wurde akzeptiert');
}
console.log('Alle Prüfungen bestanden');`,explanation:`lesen prüft die Objektform und die Typen, aber nicht die fachlichen Zahlgrenzen: Ein negativer Preis oder eine unsichere Ganzzahl käme durch. gesamtCent multipliziert ohne Ergebnisprüfung; zwei gültige Faktoren können eine unsichere Summe ergeben. Die ergänzten Bedingungen schließen negative, gebrochene und unsicher große Werte aus, die Summenprüfung fängt den Überlauf. Die Tests sichern Erfolg (750), Nullmenge (0), Textmenge und Überlauf. Der Typ Bestellung beschreibt nur das geprüfte Ergebnis; er ersetzt keine Laufzeitprüfung externer Daten.`,question:`Welche Aufgabe bleibt trotz des Typs Bestellung notwendig?`,choices:[`Alle Werte ungeprüft mit as bestätigen.`,`Jede Zahl automatisch als Preis akzeptieren.`,`Externe Eingaben und fachliche Zahlengrenzen zur Laufzeit prüfen.`],answer:2,feedback:`Der Typ unterstützt deinen eigenen Code. Erst ausführbare Validierung und Ergebnisprüfungen sichern die angenommenen Regeln für tatsächlich eingelesene Werte.`}]}];export{e as typescriptTracks};