var e=[{id:`foundations`,title:`Deine ersten JavaScript-Schritte`,level:`Einstieg`,icon:`🌱`,description:`Vom ersten Wert bis zur eigenen Funktion: ein neuer Gedanke pro Lektion.`,lessons:[{id:`variables-output`,title:`Ein Wert, ein Name, eine Ausgabe`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Reihe nach gelesen werden. Die erste Zeile legt mit const eine Variable an: einen Namen für einen Wert. Rechts vom Gleichheitszeichen steht der Text in Anführungszeichen. Links steht der Variablenname. console.log ist ein fertiger Ausgabebefehl von JavaScript. Du musst ihn nicht selbst bauen. Zwischen seine Klammern schreibst du den Wert, den du sehen möchtest. Das Semikolon markiert hier das Ende einer Anweisung.`,why:`Mit benannten Werten und sichtbaren Ausgaben kannst du erste Programme nachvollziehen.`,code:`const name = 'Ada';
console.log(name);`,codeNote:`In einer Browserkonsole oder mit Node.js ausführbar. Die Ausgabe erscheint in der jeweiligen Konsole.`,task:`Lies den Code von oben nach unten: Welcher Wert wird in name gespeichert, und welche Ausgabe sagst du voraus, bevor name gelesen wird? Optional als kleine Änderung: Ersetze nur den Text in name durch deinen eigenen Namen und lies die neue Ausgabe voraus.`,starter:`const name = 'Ada';
console.log(name);`,solution:`const name = 'Mina';
console.log(name); // Vorhersage: Mina`,explanation:`Zuerst erhält name den Text Ada als Wert. Erst die nächste Zeile liest diesen Wert mit console.log(name); die Ausgabe ist daher Ada und nicht der Bezeichner name. Ersetzt du den Text durch Mina, ändert sich nur dieser gespeicherte Wert und damit auch die Ausgabe.`,question:`Was erscheint bei console.log(name), wenn name den Text Ada enthält?`,choices:[`Ada`,`name`,`const`],answer:0,feedback:`Ohne Anführungszeichen liest JavaScript den Wert der Variable name. Es gibt nicht ihren Bezeichner aus.`},{id:`number-values`,title:`Zahlen als Werte`,minutes:6,body:`Eine Zahl schreibst du ohne Anführungszeichen. JavaScript erkennt dadurch einen Zahlenwert statt eines Textes. Dezimalstellen werden im Programm mit einem Punkt getrennt, auch wenn wir im Deutschen ein Komma schreiben. Ein Minuszeichen vor der Zahl kennzeichnet einen negativen Wert. Mit const kannst du auch Zahlen benennen und anschließend ausgeben. Wähle einen Namen, der die Bedeutung erklärt, damit du später nicht rätseln musst, wofür eine einzelne Zahl steht.`,why:`Preise, Temperaturen und Stückzahlen brauchen Zahlenwerte.`,code:`const temperatur = -2.5;
console.log(temperatur);`,codeNote:`Browserkonsole oder Node.js; Dezimalzahlen verwenden einen Punkt.`,task:`Verfolge den Wert in preis: Ist 12.5 hier eine Zahl oder Text, und welche Ausgabe erwartest du? Prüfe dabei, warum der Punkt und das Fehlen von Anführungszeichen die Bedeutung bestimmen. Optional: Ändere preis auf -2.5 und sage voraus, welche Ausgabe stattdessen erscheint.`,starter:`const preis = 12.5;
console.log(preis);`,solution:`const preis = 12.5;
console.log(preis); // Vorhersage: 12.5`,explanation:`12.5 steht ohne Anführungszeichen, also speichert preis den Zahlenwert 12.5; der Punkt trennt die Dezimalstellen. console.log gibt 12.5 aus. Aus 12.50 würde derselbe Zahlenwert gelesen, weil eine Null nach der letzten Dezimalstelle den Wert nicht ändert.`,question:`Welche Schreibweise ist eine Dezimalzahl in JavaScript?`,choices:[`'12.5'`,`12.5`,`12,5`],answer:1,feedback:`Der Punkt trennt Dezimalstellen. Anführungszeichen würden daraus Text machen; ein Komma ist kein Dezimaltrenner.`},{id:`text-values`,title:`Text zusammensetzen`,minutes:7,body:`Textwerte heißen auch Strings. Ihre Anführungszeichen grenzen den Inhalt ab und gehören nicht zur Ausgabe. Mit dem Pluszeichen kannst du zwei Texte aneinanderhängen. JavaScript ergänzt dabei keine Leerzeichen: Ein Abstand muss in einem der Texte stehen. Auch ein leerer Text ist ein gültiger Wert. Verwende zunächst auf beiden Seiten des Pluszeichens Text, damit die Bedeutung eindeutig bleibt. Ein verständlicher Variablenname hilft dir, den fertigen Text später wiederzuverwenden.`,why:`Begrüßungen und Beschriftungen bestehen oft aus festen und veränderlichen Textteilen.`,code:`const name = 'Ada';
const gruss = 'Hallo ' + name;
console.log(gruss);`,codeNote:`Browserkonsole oder Node.js.`,task:`Lies die Zusammensetzung von anzeige Schritt für Schritt: Welche Teiltexte werden verbunden, woher kommt das Leerzeichen, und welche Ausgabe sagst du voraus? Optional: Ändere nur ort auf einen anderen Namen und verfolge, welcher Teil der Ausgabe sich ändert und welcher gleich bleibt.`,starter:`const ort = 'Berlin';
const anzeige = 'Ziel: ' + ort;
console.log(anzeige);`,solution:`const ort = 'Berlin';
const anzeige = 'Ziel: ' + ort;
console.log(anzeige); // Vorhersage: Ziel: Berlin`,explanation:`Das Pluszeichen hängt den Inhalt von ort an den festen Text an. Das Leerzeichen steht bereits im ersten Text hinter dem Doppelpunkt; JavaScript ergänzt keines. Deshalb lautet die Ausgabe Ziel: Berlin. Ein anderer Wert in ort ersetzt nur den zweiten Teil.`,question:`Was ergibt 'Guten' + 'Tag'?`,choices:[`Guten Tag`,`Guten+Tag`,`GutenTag`],answer:2,feedback:`Beim Verbinden werden nur die vorhandenen Zeichen übernommen. Für einen Abstand brauchst du ein Leerzeichen im Text.`},{id:`mutable-state`,title:`Mit let einen Wert ändern`,minutes:7,body:`Manche Werte bleiben während eines Ablaufs gleich, andere ändern sich. Für eine Variable, der du später einen anderen Wert zuweisen möchtest, verwendest du let. Bei der ersten Zeile steht let vor dem Namen. Für eine spätere Zuweisung schreibst du nur noch den Namen und das Gleichheitszeichen. Der alte Wert wird ersetzt. const verhindert dagegen diese erneute Zuweisung. Verwende const als Ausgangspunkt und let dann, wenn dein Ablauf tatsächlich eine Änderung braucht.`,why:`Ein Bestellstatus kann sich während der Bearbeitung ändern.`,code:`let status = 'offen';
console.log(status);
status = 'fertig';
console.log(status);`,codeNote:`Die Anweisungen laufen in Browserkonsole oder Node.js von oben nach unten.`,task:`Verfolge status über beide Ausgaben: Welchen Wert hat die Variable bei der ersten Ausgabe, und welchen, nachdem die zweite Zuweisung gelaufen ist? Optional: Ändere nur den neuen Wert auf „versendet“ und sage voraus, dass die erste Ausgabe unverändert bleibt.`,starter:`let status = 'offen';
console.log(status);
status = 'fertig';
console.log(status);`,solution:`let status = 'offen';
console.log(status); // 1. Vorhersage: offen
status = 'versendet';
console.log(status); // 2. Vorhersage: versendet`,explanation:`Die erste Ausgabe liest offen, weil die Zuweisung zu fertig beziehungsweise versendet erst danach kommt. Diese spätere Zuweisung braucht kein neues let; sie ersetzt den vorhandenen Wert. Deshalb ist die zweite Ausgabe der neue Wert, während die erste schon ausgegeben wurde.`,question:`Welche Deklaration erlaubt später eine neue Zuweisung?`,choices:[`let`,`const`,`console.log`],answer:0,feedback:`let erlaubt eine neue Zuweisung. const bindet den Namen dauerhaft an den anfänglichen Wert.`},{id:`arithmetic`,title:`Mit Zahlen rechnen`,minutes:8,body:`Mit Zahlen bedeutet das Pluszeichen eine Addition. Weitere Rechenzeichen sind Minus, Stern für Multiplikation und Schrägstrich für Division. JavaScript berechnet zuerst den Ausdruck rechts vom Gleichheitszeichen und speichert dann das Ergebnis. Wie beim schriftlichen Rechnen gilt Punktrechnung vor Strichrechnung. Klammern legen eine andere Reihenfolge fest. Halte die verwendeten Werte zunächst alle als Zahlen fest: Text und Zahlen gemischt können beim Pluszeichen überraschende Ergebnisse liefern, weil Plus auch Texte verbindet.`,why:`Gesamtpreise und Mengen lassen sich aus wenigen Ausgangswerten berechnen.`,code:`const preis = 4;
const anzahl = 3;
const gesamt = preis * anzahl;
console.log(gesamt);`,codeNote:`Browserkonsole oder Node.js. Geldbeträge werden in späteren Anwendungen häufig in ganzen Cent gespeichert.`,task:`Rechne den Ausdruck in gesamt im Kopf nach: Welche Teilrechnung passiert zuerst, und welche Summe sagst du voraus? Prüfe danach den Grenzfall versand gleich 0 gedanklich mit. Optional: Ändere nur versand auf 0 und lies die neue Ausgabe voraus.`,starter:`const preis = 3;
const anzahl = 4;
const versand = 2;
const gesamt = preis * anzahl + versand;
console.log(gesamt);`,solution:`const preis = 3;
const anzahl = 4;
const versand = 2;
const gesamt = preis * anzahl + versand;
console.log(gesamt); // Vorhersage: 3 * 4 = 12, 12 + 2 = 14`,explanation:`Punktrechnung geht vor Strichrechnung: Zuerst ergibt preis mal anzahl den Wert 12, erst dann kommt versand hinzu. gesamt erhält 14 und genau diese Zahl wird ausgegeben. Eine Klammer, die eine andere Teilrechnung zuerst festlegt, veränderte das Ergebnis.`,question:`Welches Ergebnis hat (2 + 3) * 4?`,choices:[`14`,`20`,`24`],answer:1,feedback:`Die Klammer wird zuerst berechnet: 2 + 3 ergibt 5, anschließend ergibt 5 * 4 den Wert 20.`},{id:`comparisons`,title:`Werte vergleichen`,minutes:8,body:`Ein Vergleich beantwortet eine Frage mit true oder false, also wahr oder falsch. Diese beiden Werte heißen boolesche Werte und stehen ohne Anführungszeichen im Code. Mit === prüfst du, ob zwei Werte einschließlich ihres Typs gleich sind. Mit >, <, >= und <= vergleichst du Größen. Das einzelne Gleichheitszeichen bleibt eine Zuweisung und ist kein Vergleich. Speichere das Ergebnis ruhig in einer Variable, deren Name die beantwortete Frage erkennen lässt.`,why:`Regeln wie ein Mindestalter brauchen eindeutige Ja-oder-Nein-Ergebnisse.`,code:`const alter = 18;
const volljaehrig = alter >= 18;
console.log(volljaehrig);`,codeNote:`Browserkonsole oder Node.js. === vermeidet automatische Typumwandlungen beim Gleichheitsvergleich.`,task:`Lies den Vergleich in leer als Ja-oder-Nein-Frage: Welchen booleschen Wert erhält leer bei bestand gleich 0, und welchen bei bestand gleich 1? Sage beide Ausgaben voraus, bevor du die Variable prüfst. Optional: Ändere nur bestand auf 1 und verfolge die Wirkung.`,starter:`const bestand = 0;
const leer = bestand === 0;
console.log(leer);`,solution:`const bestand = 0;
const leer = bestand === 0;
console.log(leer); // Vorhersage: true; mit bestand = 1 wäre es false`,explanation:`Bei bestand gleich 0 sind rechter und linker Wert der Zahl 0 gleich; der Vergleich liefert true und leer erhält true. Mit bestand gleich 1 wäre dieselbe Frage falsch, also enthielte leer false. Der Textwert mit Anführungszeichen würde wegen des Typs ebenfalls nicht gleich sein.`,question:`Was ergibt 3 === '3'?`,choices:[`true`,`3`,`false`],answer:2,feedback:`Die linke Seite ist eine Zahl, die rechte Text. === berücksichtigt diesen Unterschied.`},{id:`boolean-logic`,title:`Bedingungen verbinden`,minutes:8,body:`Mehrere boolesche Werte lassen sich zu einer gemeinsamen Bedingung verbinden. && bedeutet bei booleschen Werten „und“: Beide Seiten müssen wahr sein. || bedeutet „oder“: Mindestens eine Seite muss wahr sein. Ein Ausrufezeichen kehrt einen booleschen Wert um. Beginne mit bereits benannten Wahrheitswerten, damit du die Regel lesen kannst. Wenn mehrere Verknüpfungen zusammenkommen, helfen Klammern bei der Verständlichkeit. In dieser Lektion verwenden wir bewusst nur true und false als Eingaben.`,why:`Zugänge hängen häufig von mehr als einer Voraussetzung ab.`,code:`const angemeldet = true;
const freigeschaltet = false;
const zugang = angemeldet && freigeschaltet;
console.log(zugang);`,codeNote:`Browserkonsole oder Node.js.`,task:`Verfolge die Bedingung für rabatt mit beiden Eingabewerten: Warum ergibt gutschein oder mitglied hier true, obwohl eine Seite false ist? Prüfe gedanklich auch beide false-Werte. Optional: Setze nur mitglied auf false und sage die neue Ausgabe voraus.`,starter:`const gutschein = false;
const mitglied = true;
const rabatt = gutschein || mitglied;
console.log(rabatt);`,solution:`const gutschein = false;
const mitglied = true;
const rabatt = gutschein || mitglied;
console.log(rabatt); // Vorhersage: true; mit mitglied = false wäre es false`,explanation:`Das Oder-Zeichen verlangt mindestens eine wahre Seite. mitglied ist true, also erhält rabatt true. Wären beide Seiten false, wäre auch das Ergebnis falsch. Beim Und-Zeichen dagegen müssten beide Seiten wahr sein.`,question:`Wann ergibt a && b bei booleschen Werten true?`,choices:[`Wenn beide wahr sind`,`Wenn mindestens einer wahr ist`,`Wenn beide falsch sind`],answer:0,feedback:`&& fordert beide Voraussetzungen gleichzeitig. Für mindestens eine wahre Voraussetzung verwendest du ||.`},{id:`if-condition`,title:`Eine Anweisung nur manchmal ausführen`,minutes:8,body:`Mit if entscheidest du, ob ein Abschnitt ausgeführt wird. Nach if steht eine Bedingung in runden Klammern. Die geschweiften Klammern umschließen die Anweisungen, die nur bei einer wahren Bedingung laufen. Ist die Bedingung falsch, wird dieser Abschnitt übersprungen. Danach geht es unterhalb des Blocks weiter. Rücke den Inhalt ein, damit die Zugehörigkeit sichtbar bleibt. Ein Vergleich aus der vorherigen Lektion kann direkt als Bedingung dienen, ohne zusätzliche Ergebnisvariable.`,why:`Ein Hinweis soll nur erscheinen, wenn seine Voraussetzung zutrifft.`,code:`const bestand = 0;
if (bestand === 0) {
  console.log('Bitte nachbestellen');
}
console.log('Prüfung beendet');`,codeNote:`Browserkonsole oder Node.js.`,task:`Prüfe die Bedingung mit temperatur gleich 7: Welche Zeile läuft, und welche Ausgabe sagst du voraus? Verfolge dann denselben Code gedanklich mit 15. Optional: Ändere nur temperatur auf 15 und lies voraus, was übrig bleibt.`,starter:`const temperatur = 7;
if (temperatur < 10) {
  console.log('Jacke mitnehmen');
}`,solution:`const temperatur = 15;
if (temperatur < 10) {
  console.log('Jacke mitnehmen');
} // Vorhersage für 15: keine Ausgabe aus dem Block`,explanation:`Bei 7 ist kleiner als 10 wahr, also läuft die Ausgabe im Block. Bei 15 ist die Bedingung falsch; der Block wird übersprungen und danach geht es unterhalb weiter. Die Bedingung schaltet nur den Block, nicht das ganze Programm ab.`,question:`Was passiert mit dem if-Block bei false?`,choices:[`Das ganze Programm endet`,`Der Block wird übersprungen`,`Der Block läuft zweimal`],answer:1,feedback:`Nur der bedingte Block wird übersprungen. Nachfolgende Anweisungen laufen weiter.`},{id:`else-alternative`,title:`Mit else eine Alternative wählen`,minutes:8,body:`Ein else-Block ergänzt eine Alternative zum if-Block. Wenn die Bedingung wahr ist, läuft der erste Block. Andernfalls läuft der zweite. Von diesen beiden Wegen wird genau einer gewählt. Hinter else steht keine neue Bedingung: Es deckt den anderen Fall der vorhandenen Prüfung ab. Gemeinsame Anweisungen kannst du hinter beide Blöcke schreiben. Achte besonders auf Grenzwerte, etwa ob ein Alter von genau 18 bereits zum ersten oder noch zum zweiten Weg gehört.`,why:`Viele Rückmeldungen brauchen sowohl einen Erfolgsfall als auch eine verständliche Alternative.`,code:`const alter = 18;
if (alter >= 18) {
  console.log('Volljährig');
} else {
  console.log('Noch nicht volljährig');
}`,codeNote:`Browserkonsole oder Node.js.`,task:`Verfolge beide Wege an der Grenze: Welche Ausgabe ergibt punkte gleich 49, welche ergibt genau 50? Sage voraus, warum genau ein Block läuft. Optional: Ändere punkte auf 50 und lies die neue Ausgabe voraus.`,starter:`const punkte = 49;
if (punkte >= 50) {
  console.log('Bestanden');
} else {
  console.log('Weiter üben');
}`,solution:`const punkte = 50;
if (punkte >= 50) {
  console.log('Bestanden');
} else {
  console.log('Weiter üben');
}`,explanation:`49 ist kleiner als 50, also läuft der else-Zweig mit „Weiter üben“. Das Zeichen größer gleich schließt 50 ein: Bei genau 50 ist die Bedingung wahr und nur der erste Block läuft. Beide Blöcke zusammen sind nie aktiv.`,question:`Wie viele der beiden Blöcke laufen bei einem if mit else?`,choices:[`Immer beide`,`Keiner`,`Genau einer`],answer:2,feedback:`Die Bedingung entscheidet zwischen zwei Wegen. else ist die Alternative, kein zusätzlicher unabhängiger Schritt.`},{id:`simple-arrays`,title:`Mehrere Werte in einer Liste`,minutes:8,body:`Ein Array fasst mehrere Werte in einer geordneten Liste zusammen. Du schreibst die Werte zwischen eckige Klammern und trennst sie durch Kommas. Jeder Eintrag hat eine Position, den Index. JavaScript beginnt beim Index 0, deshalb steht der zweite Eintrag an Position 1. Mit eckigen Klammern hinter dem Variablennamen liest du einen Eintrag. Die Eigenschaft length nennt die Anzahl der Einträge. Anzahl und letzter Index unterscheiden sich daher bei einer gefüllten Liste um eins.`,why:`Namen, Messwerte und Aufgaben lassen sich als zusammengehörige Sammlung bearbeiten.`,code:`const namen = ['Ada', 'Linus', 'Grace'];
console.log(namen[0]);
console.log(namen.length);`,codeNote:`Browserkonsole oder Node.js. Ein Zugriff außerhalb der Liste liefert undefined, also keinen vorhandenen Eintrag.`,task:`Lies Liste und Zugriffe getrennt: Welchen Eintrag liefert Index 1, und welche Zahl liefert length? Sage beide Ausgaben voraus. Optional: Ändere nur den Index auf 0 und verfolge, welcher Eintrag stattdessen erscheint.`,starter:`const orte = ['Bonn', 'Kiel', 'Ulm'];
console.log(orte[1]);
console.log(orte.length);`,solution:`const orte = ['Bonn', 'Kiel', 'Ulm'];
console.log(orte[1]); // Vorhersage: Kiel
console.log(orte.length); // Vorhersage: 3`,explanation:`Die Zählung beginnt bei 0: Bonn steht an Index 0, Kiel an Index 1 und Ulm an Index 2. length zählt dagegen alle drei Einträge und ist keine Position. Der letzte gültige Index ist daher um eins kleiner als length.`,question:`Welcher Index bezeichnet den ersten Eintrag?`,choices:[`0`,`1`,`length`],answer:0,feedback:`Indizes beginnen bei 0. length beschreibt die Anzahl und ist kein Index des ersten Eintrags.`},{id:`for-loop`,title:`Eine Liste mit for durchlaufen`,minutes:10,body:`Eine for-Schleife wiederholt einen Block. Ihr Kopf enthält drei Teile: einen Startwert, eine Bedingung und eine Änderung nach jedem Durchlauf. Hier beginnt der Index bei 0. Solange er kleiner als die Listenlänge ist, wird der passende Eintrag ausgegeben. Danach erhöht i = i + 1 den Index um eins. Vor dem nächsten Durchlauf wird die Bedingung erneut geprüft. Die strenge Kleiner-Prüfung verhindert einen Zugriff hinter das Ende der Liste und sorgt für ein Ende.`,why:`Du kannst beliebig lange Listen verarbeiten, ohne jede Ausgabe einzeln zu schreiben.`,code:`const namen = ['Ada', 'Grace'];
for (let i = 0; i < namen.length; i = i + 1) {
  console.log(namen[i]);
}`,codeNote:`Browserkonsole oder Node.js. Behalte die Erhöhung und die begrenzende Bedingung bei.`,task:`Verfolge i durch alle Durchläufe: Welche Werte nimmt i an, welcher Eintrag wird jeweils gelesen, und bei welchem Wert endet die Schleife? Sage die Ausgaben der Reihe nach voraus. Optional: Ändere nur einen Preis in der Liste und verfolge, welche Ausgabe sich ändert.`,starter:`const preise = [3, 5, 8];
for (let i = 0; i < preise.length; i = i + 1) {
  console.log(preise[i]);
}`,solution:`const preise = [3, 5, 8];
for (let i = 0; i < preise.length; i = i + 1) {
  console.log(preise[i]); // i = 0, 1, 2 ergeben der Reihe nach 3, 5, 8
}`,explanation:`i startet bei 0 und wird nach jedem Durchlauf um eins erhöht. Solange i kleiner als length ist, wird preise[i] gelesen: 3, dann 5, dann 8. Bei i gleich 3 ist die Bedingung falsch, weil Index 3 hinter der Liste liegt; die Schleife endet.`,question:`Warum steht hier i < preise.length statt <=?`,choices:[`Weil der erste Wert ausgelassen wird`,`Weil length schon hinter dem letzten Index liegt`,`Weil Arrays nur zwei Einträge erlauben`],answer:1,feedback:`Bei drei Einträgen sind nur 0, 1 und 2 gültige Indizes. Der Index 3 liegt bereits dahinter.`},{id:`reading-errors`,title:`Fehler lesen und eingrenzen`,minutes:10,body:`Eine Fehlermeldung ist ein Hinweis auf eine konkrete Stelle, kein Urteil über deine Fähigkeiten. Lies zuerst den Fehlertyp und die Nachricht, dann die angegebene Zeile in deinem Code. Ein ReferenceError kann auf einen unbekannten Variablennamen hinweisen. Groß- und Kleinschreibung zählen: preis und Preis sind verschiedene Namen. Vergleiche Verwendung und Deklaration Zeichen für Zeichen. Ändere zunächst nur die vermutete Ursache und führe den kleinen Ausschnitt erneut aus, damit du die Wirkung zuordnen kannst.`,why:`Systematisches Lesen spart wahllose Änderungen und macht Fehler behebbar.`,code:`const preis = 12;
console.log(preis);`,codeNote:`Das Beispiel läuft. Der Starter enthält absichtlich einen ReferenceError; die genaue Meldung hängt von der Runtime ab.`,task:`Lies Deklaration und Verwendung Zeichen für Zeichen: Welcher Name wird deklariert, welcher beim Ausgeben gelesen, und welche Fehlermeldung erwartest du? Nenne die kleinste Korrektur, ohne den Preis zu ändern. Optional: Korrigiere nur die Schreibweise in der zweiten Zeile und lies die Ausgabe voraus.`,starter:`const preis = 12;
console.log(Preis);`,solution:`const preis = 12;
console.log(preis); // Korrektur: dieselbe Schreibweise wie in der Deklaration`,explanation:`Deklariert ist preis mit kleinem Anfangsbuchstaben. Die zweite Zeile liest Preis mit großem P; dieser Name wurde nicht deklariert, also meldet JavaScript einen ReferenceError. Nach der Korrektur liest die Ausgabe dieselbe Variable preis, und der Wert 12 bleibt unverändert.`,question:`Was prüfst du bei „Preis is not defined“ zuerst?`,choices:[`Die Internetverbindung`,`Die Anzahl der Kommentare`,`Schreibweise und Deklaration von Preis`],answer:2,feedback:`Die Meldung betrifft einen nicht auflösbaren Namen. Prüfe zuerst, ob er korrekt deklariert und geschrieben wurde.`},{id:`first-function`,title:`Einen Ablauf selbst benennen`,minutes:10,body:`Eine eigene Funktion bündelt Anweisungen unter einem Namen. Mit function, einem Namen und runden Klammern legst du sie an. Ihr Körper steht zwischen geschweiften Klammern. Die Definition allein führt diesen Körper noch nicht aus. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. So kannst du denselben Ablauf mehrfach verwenden. Diese erste Funktion bekommt noch keine Eingaben und liefert kein eigenes Ergebnis zurück; sie führt lediglich ihre festgelegte Ausgabe aus.`,why:`Wiederkehrende Schritte brauchen nur noch eine gemeinsame Definition.`,code:`function begruessen() {
  console.log('Willkommen!');
}
begruessen();`,codeNote:`Browserkonsole oder Node.js. console.log bleibt der fertige Ausgabebefehl innerhalb deiner eigenen Funktion.`,task:`Lies Definition und Aufruf getrennt: Was geschieht beim Lesen der Definition allein, und was erst beim Aufruf hinweis? Sage die Ausgabe für einen Aufruf voraus. Optional: Füge einen zweiten Aufruf hinzu und verfolge, wie oft der Körper läuft.`,starter:`function hinweis() {
  console.log('Pause machen');
}
hinweis();`,solution:`function hinweis() {
  console.log('Pause machen');
}
hinweis();
hinweis(); // Vorhersage: Die Ausgabe erscheint zweimal`,explanation:`Die Definition legt nur fest, welche Anweisungen zum Namen hinweis gehören; sie gibt noch nichts aus. Jeder Aufruf startet den Körper erneut. Mit zwei Aufrufen erscheint „Pause machen“ daher zweimal, obwohl der Körper nur einmal geschrieben steht.`,question:`Wann läuft der Körper einer solchen Funktion?`,choices:[`Beim Aufruf`,`Nur beim Schreiben der Definition`,`Bei jedem Variablennamen`],answer:0,feedback:`Die Definition stellt die Funktion bereit. Ein Aufruf wie hinweis() startet ihre Anweisungen.`},{id:`parameters-return`,title:`Eingaben annehmen, Ergebnisse zurückgeben`,minutes:12,body:`Ein Parameter ist ein Name für eine Eingabe deiner Funktion. Er steht in den runden Klammern der Definition. Beim Aufruf setzt du dort einen konkreten Wert ein, das Argument. Mit return gibt die Funktion ein Ergebnis an die aufrufende Stelle zurück und beendet diesen Aufruf. Dieses Ergebnis kannst du speichern oder weiterverarbeiten. Eine Rückgabe ist keine Konsolenausgabe: console.log zeigt etwas an, während return einen Wert für das restliche Programm bereitstellt.`,why:`Eine Berechnung wird mit unterschiedlichen Eingaben wiederverwendbar und später gezielt testbar.`,code:`function verdoppeln(zahl) {
  return zahl * 2;
}
const ergebnis = verdoppeln(4);
console.log(ergebnis);`,codeNote:`Browserkonsole oder Node.js.`,task:`Verfolge den Aufruf brutto(100) durch die Funktion: Welcher Wert kommt als netto an, was liefert return an die Aufrufstelle, und welche Zeile macht das Ergebnis sichtbar? Sage die Ausgabe voraus. Optional: Ändere nur das Argument auf 50 und lies das neue Ergebnis begründet voraus.`,starter:`function brutto(netto) {
  return netto * 1.19;
}
console.log(brutto(100));`,solution:`function brutto(netto) {
  return netto * 1.19;
}
console.log(brutto(100)); // netto ist 100, return liefert 119, console.log zeigt 119`,explanation:`Beim Aufruf wird 100 zum Wert des Parameters netto. return beendet den Aufruf mit dem Wert 119; dieser Wert steht dann in der äußeren console.log-Anweisung und wird erst dort sichtbar. Parameter und Rückgabe transportieren den Wert, console.log zeigt ihn nur an.`,question:`Wozu dient return?`,choices:[`Zum automatischen Anzeigen`,`Zur Rückgabe an die aufrufende Stelle`,`Zum Umbenennen aller Variablen`],answer:1,feedback:`return liefert einen Wert und beendet den aktuellen Funktionsaufruf. Für eine sichtbare Ausgabe brauchst du weiterhin etwa console.log.`}]},{id:`core`,title:`JavaScript bewusst einsetzen`,level:`Aufbau`,icon:`🧩`,description:`Objekte, Referenzen, Datenverarbeitung und echte JavaScript-Module.`,lessons:[{id:`object-properties`,title:`Zusammengehörige Daten als Objekt`,minutes:10,body:`Ein Objekt fasst benannte Eigenschaften zusammen. Anders als bei einem Array greifst du nicht über eine nummerierte Position zu, sondern über einen passenden Namen. In geschweiften Klammern stehen Paare aus Schlüssel und Wert, getrennt durch einen Doppelpunkt. Mehrere Paare trennst du durch Kommas. Die Punktschreibweise liest eine Eigenschaft. Eine Eigenschaft kann wiederum Text, Zahl, Wahrheitswert oder eine Sammlung enthalten. Beginne mit wenigen Eigenschaften, die gemeinsam genau eine Sache beschreiben.`,why:`Ein Produkt braucht einen Namen und einen Preis, ohne dass ihre Zuordnung verloren geht.`,code:`const produkt = { name: 'Heft', preis: 3 };
console.log(produkt.name);
console.log(produkt.preis);`,codeNote:`Browserkonsole oder Node.js.`,task:`Lies das Objekt buch als Schlüssel-Wert-Paare: Welche Eigenschaft gehört zum Titel, welche zur Seitenzahl, und welche Ausgabe liefert buch.seiten? Prüfe auch, warum der Zugriff über den Namen sicherer zu lesen ist als über eine Position. Optional: Ändere nur die Seitenzahl und lies die neue Ausgabe voraus.`,starter:`const buch = { titel: 'JavaScript entdecken', seiten: 120 };
console.log(buch.seiten);`,solution:`const buch = { titel: 'JavaScript entdecken', seiten: 120 };
console.log(buch.seiten); // Vorhersage: 120`,explanation:`titel und seiten sind benannte Eigenschaften desselben Buches. Die Punktschreibweise buch.seiten sucht den Schlüssel seiten und liest seinen Wert 120. Anders als bei einer Liste hängt die Bedeutung nicht an einer nummerierten Position.`,question:`Wie liest du den Preis aus produkt?`,choices:[`produkt.preis`,`produkt[preis ohne Anführungszeichen]`,`preis.produkt`],answer:0,feedback:`Die Punktschreibweise nennt zuerst das Objekt und dann die Eigenschaft. Eine Alternative wäre produkt['preis'].`},{id:`reference-identity`,title:`Referenzen und gemeinsame Änderungen`,minutes:12,body:`Bei Objekten übernimmt eine Zuweisung keine unabhängige Kopie aller Inhalte. Zwei Variablen können auf dasselbe Objekt verweisen. Änderst du dann eine Eigenschaft über einen Namen, ist die Änderung auch über den anderen sichtbar. const verhindert nur eine neue Zuweisung an die Variable, nicht Änderungen am Objekt. Mit der Schreibweise { ...original } erzeugst du eine flache Kopie. Ihre direkten Eigenschaften werden übernommen; enthaltene Objekte bleiben allerdings gemeinsam referenziert.`,why:`Unbeabsichtigte gemeinsame Änderungen sind eine häufige Ursache schwer erklärbarer Programmfehler.`,code:`const original = { name: 'Ada' };
const alias = original;
alias.name = 'Grace';
console.log(original.name);`,codeNote:`Browserkonsole oder Node.js. Die drei Punkte sind hier die Spread-Syntax zum Kopieren direkter Eigenschaften.`,task:`Prüfe die Zeile kopie gleich original wie einen Review-Fund: Erzeugt sie eine zweite Kopie oder einen zweiten Namen für dasselbe Objekt? Sage die beiden Ausgaben voraus und benenne die Zeile, die original entgegen der Erwartung ändert. Optional: Ersetze nur diese Zuweisung durch eine flache Kopie und verfolge beide Werte erneut.`,starter:`const original = { preis: 3 };
const kopie = original;
kopie.preis = 5;
console.log(original.preis, kopie.preis);`,solution:`const original = { preis: 3 };
const kopie = { ...original };
kopie.preis = 5;
console.log(original.preis, kopie.preis); // Vorhersage: 3 und 5`,explanation:`Im Starter verweisen original und kopie auf dasselbe Objekt; kopie.preis gleich 5 ändert daher auch original und beide Ausgaben wären 5. Mit der Spread-Schreibweise entsteht eine neue flache Kopie: Nur ihre direkte Eigenschaft preis wird zu 5, original bleibt bei 3. Enthaltene Objekte würden bei einer flachen Kopie weiterhin gemeinsam sein.`,question:`Was schützt const bei einem Objekt?`,choices:[`Alle verschachtelten Eigenschaften`,`Die Bindung der Variable`,`Jede andere Referenz`],answer:1,feedback:`const verhindert beispielsweise original = einAnderesObjekt. original.preis = 5 bleibt erlaubt.`},{id:`array-transformations`,title:`Listen mit map und filter verarbeiten`,minutes:12,body:`Arrays bringen fertige Methoden für typische Aufgaben mit. map erzeugt für jeden Eintrag einen neuen Ergebniswert. filter behält nur Einträge, für die eine Prüfung true liefert. Beide Methoden erhalten eine Funktion, die sie für die Einträge aufrufen: einen Callback. Du kannst dafür eine bereits definierte Funktion übergeben, ohne sie selbst mit Klammern aufzurufen. Die Methoden erzeugen neue Arrays. Unsere Callbacks verändern ihre Eingaben nicht, damit die ursprüngliche Liste nachvollziehbar erhalten bleibt.`,why:`Preislisten und Suchergebnisse lassen sich mit klar benannten Verarbeitungsschritten aufbereiten.`,code:`function verdoppeln(zahl) {
  return zahl * 2;
}
const zahlen = [1, 2, 3];
const doppelte = zahlen.map(verdoppeln);
console.log(doppelte);`,codeNote:`Browserkonsole oder Node.js. map und filter sind Methoden von Arrays, keine zusätzlich installierten Bibliotheken.`,task:`Prüfe den Review-Vorschlag an jedem Eintrag von werte: Was liefert mindestensZehn für 4, 10 und 15 zurück, und was macht map mit diesen Ergebnissen, statt die Zahlen zu behalten? Sage die Ausgabe des Starters voraus, nenne die falsche Methode und den Grenzfall 10. Optional: Ersetze nur die Methode durch filter und verfolge die neue Liste.`,starter:`function mindestensZehn(zahl) {
  return zahl >= 10;
}
const werte = [4, 10, 15];
const auswahl = werte.map(mindestensZehn);
console.log(auswahl);`,solution:`function mindestensZehn(zahl) {
  return zahl >= 10;
}
const werte = [4, 10, 15];
const auswahl = werte.filter(mindestensZehn);
console.log(auswahl); // Vorhersage: [10, 15]`,explanation:`Die Prüffunktion liefert für 4 falsch, für 10 und 15 wahr. map verwandelt jeden Eintrag in genau dieses falsch oder wahr, also entstünde eine Liste aus Wahrheitswerten. filter behält dagegen die ursprünglichen Zahlen, deren Prüfung wahr ist; 10 ist wegen größer gleich enthalten, die Auswahl ist 10 und 15.`,question:`Warum steht bei filter(mindestensZehn) kein Aufruf hinter dem Namen?`,choices:[`Weil die Funktion nie läuft`,`Weil filter nur Texte annimmt`,`Weil filter die Funktion später selbst aufruft`],answer:2,feedback:`Übergeben wird die Funktion selbst. filter liefert bei seinen Aufrufen jeweils den aktuellen Eintrag.`},{id:`arrow-functions`,title:`Kurze Funktionen mit Pfeilschreibweise`,minutes:10,body:`Die Pfeilschreibweise ist eine weitere Art, eine Funktion zu erstellen. Links vom Pfeil stehen ihre Parameter, rechts steht der Körper. Bei genau einem Ausdruck ohne geschweifte Klammern wird dessen Wert direkt zurückgegeben. Mit geschweiften Klammern brauchst du für ein Ergebnis wieder return. Diese Form ist für kurze Callbacks üblich. Sie ist nicht überall mit einer normalen Funktion austauschbar, besonders beim Schlüsselwort this. Für unsere reinen Berechnungen spielt dieser Unterschied noch keine Rolle.`,why:`Du wirst Pfeilfunktionen in modernem JavaScript häufig lesen und möchtest ihre Rückgabe erkennen.`,code:`const preise = [3, 5];
const doppelte = preise.map((preis) => preis * 2);
console.log(doppelte);`,codeNote:`Browserkonsole oder Node.js. Eine Funktion ohne ausdrückliche oder implizite Rückgabe liefert undefined.`,task:`Lies den Callback als Reviewer: Wird zahl plus 1 nur berechnet oder auch zurückgegeben, und welche Liste sagst du für erhoeht voraus? Unterscheide dabei Blockkörper mit geschweiften Klammern von einem Ausdruckskörper ohne Klammern. Optional: Korrigiere nur den Callback mit return oder als Ausdruckskörper.`,starter:`const zahlen = [1, 4, 9];
const erhoeht = zahlen.map((zahl) => {
  zahl + 1;
});
console.log(erhoeht);`,solution:`const zahlen = [1, 4, 9];
const erhoeht = zahlen.map((zahl) => {
  return zahl + 1;
});
console.log(erhoeht); // Vorhersage: [2, 5, 10]`,explanation:`Im Starter steht zahl plus 1 als Anweisung im Block, aber ohne return. Der Ausdruck wird berechnet und verworfen; der Callback liefert undefined für jeden Eintrag. Mit return oder ohne Blockklammern als Ausdruckskörper wird der Wert dagegen zum Ergebnis von map.`,question:`Was liefert (zahl) => zahl * 2 bei der Eingabe 3?`,choices:[`6`,`undefined`,`zahl`],answer:0,feedback:`Ohne Blockklammern wird der Ausdruck rechts vom Pfeil automatisch zum Rückgabewert.`},{id:`missing-values`,title:`Fehlende Werte bewusst behandeln`,minutes:10,body:`JavaScript unterscheidet mehrere Arten von „nichts“. undefined entsteht etwa beim Lesen einer fehlenden Eigenschaft. null wird häufig bewusst als leerer Wert gesetzt. Die Zahl 0 und ein leerer Text sind dagegen vorhandene Werte. Der Operator ?? verwendet seinen rechten Ersatzwert nur dann, wenn links null oder undefined steht. Das unterscheidet ihn von ||, das auch bei 0, false und leerem Text ausweicht. Wähle die Regel nach der Bedeutung deiner Daten, nicht nach der kürzesten Schreibweise.`,why:`Eine gültige Menge von null Stück darf nicht versehentlich durch einen Standardwert ersetzt werden.`,code:`const einstellung = { menge: 0 };
console.log(einstellung.menge ?? 1);
console.log(einstellung.limit ?? 10);`,codeNote:`In aktuellen Browsern und aktuellen Node.js-Versionen ausführbar.`,task:`Prüfe den Vorschlag gegen zwei Fälle: limit ist ausdrücklich 0, und limit fehlt ganz. Welche Ausgabe liefert das Oder-Zeichen im ersten Fall, und warum widerspricht das dem Vertrag? Sage danach voraus, was der Nullish-Operator in beiden Fällen liefern muss.`,starter:`const optionen = { limit: 0 };
const limit = optionen.limit || 20;
console.log(limit);`,solution:`const optionen = { limit: 0 };
const limit = optionen.limit ?? 20;
console.log(limit); // Vorhersage: 0; fehlt limit ganz, wäre es undefined und der Ersatz 20`,explanation:`Das Oder-Zeichen weicht bei jedem falsy-Wert aus, also auch bei der vorhandenen Zahl 0; der Starter liefert 20 statt der gesetzten Grenze. Der Operator ?? weicht nur bei null oder undefined aus. Er erhält 0 und liefert nur bei fehlendem Wert den Ersatz 20.`,question:`Bei welchem linken Wert verwendet ?? den Ersatz?`,choices:[`0`,`undefined`,`''`],answer:1,feedback:`Nur null und undefined lösen den Ersatz aus. Auch leere Texte und false können gültige Eingaben sein.`},{id:`scope-closures`,title:`Gültigkeitsbereiche und Closures`,minutes:14,body:`Eine Variable ist nicht automatisch überall sichtbar. let und const gehören zum umgebenden Block; Parameter gehören zum Funktionsaufruf. Eine innere Funktion kann außerdem auf Variablen ihrer äußeren Funktion zugreifen. Dieser Zugriff bleibt erhalten, wenn die innere Funktion zurückgegeben wird. Das nennt man eine Closure. Jeder Aufruf der äußeren Funktion erzeugt dabei seinen eigenen Bereich. Damit kannst du eine Funktion mit einer festen Einstellung bauen, ohne diese Einstellung als globale Variable für das gesamte Programm abzulegen.`,why:`Unabhängige konfigurierte Funktionen vermeiden versehentlich geteilten globalen Zustand.`,code:`function mitAufschlag(aufschlag) {
  return (preis) => preis + aufschlag;
}
const mitVersand = mitAufschlag(3);
console.log(mitVersand(10));`,codeNote:`Browserkonsole oder Node.js. Die zurückgegebene Funktion behält Zugriff auf aufschlag.`,task:`Prüfe die innere Funktion auf ihren Gültigkeitsbereich: Benutzt sie den Parameter faktor aus mitFaktor oder einen festen Wert? Sage dreifach(4) für den Starter voraus und vergleiche mit der Erwartung aus dem Namen dreifach. Optional: Korrigiere nur den Ausdruck im Callback.`,starter:`function mitFaktor(faktor) {
  return (zahl) => zahl * 2;
}
const dreifach = mitFaktor(3);
console.log(dreifach(4));`,solution:`function mitFaktor(faktor) {
  return (zahl) => zahl * faktor;
}
const dreifach = mitFaktor(3);
console.log(dreifach(4)); // Vorhersage: 12`,explanation:`Der Starter ignoriert faktor und multipliziert fest mit 2; dreifach(4) wäre 8, nicht die Erwartung aus mitFaktor(3). In der Korrektur behält die zurückgegebene Funktion Zugriff auf den Parameter ihres eigenen Aufrufs, also auf faktor gleich 3. Jeder Aufruf von mitFaktor erzeugt dabei einen eigenen Bereich.`,question:`Was behält eine Closure?`,choices:[`Jede Variable des Computers`,`Nur ihren eigenen Quelltext`,`Zugriff auf ihren äußeren Gültigkeitsbereich`],answer:2,feedback:`Eine Closure verbindet eine Funktion mit ihrem umgebenden Gültigkeitsbereich, auch nach Ende des äußeren Aufrufs.`},{id:`es-modules`,title:`Code auf echte Module verteilen`,minutes:14,body:`Ein Modul ist eine Datei mit einem eigenen Gültigkeitsbereich. export macht ausgewählte Werte für andere Module verfügbar. import bindet diese Werte dort unter einem Namen ein. Ein relativer Pfad beginnt beispielsweise mit ./ und bezeichnet eine Nachbardatei. Benannte Exporte werden beim Import in geschweiften Klammern aufgeführt. So bleiben Hilfsdetails innerhalb einer Datei, während eine kleine öffentliche Schnittstelle sichtbar wird. In Node.js macht die Endung .mjs deutlich, dass die Datei als ECMAScript-Modul behandelt werden soll.`,why:`Getrennte Module halten wachsende Programme verständlich und machen Berechnungen wiederverwendbar.`,code:`// Datei: rechnen.mjs
export function doppelt(zahl) {
  return zahl * 2;
}

// Datei: start.mjs
import { doppelt } from './rechnen.mjs';
console.log(doppelt(5));`,codeNote:`Die beiden Abschnitte als getrennte Dateien im selben Ordner speichern. In Node.js mit node start.mjs ausführen, nicht gemeinsam in eine Konsole kopieren.`,task:`Prüfe beide Dateiabschnitte als Vertrag zwischen den Modulen: Wird halbieren bereitgestellt oder nur definiert, und kann start.mjs den Namen deshalb finden? Benenne das fehlende Wort und sage die Ausgabe nach der Korrektur voraus. Optional: Korrigiere nur die Exportzeile in rechnen.mjs.`,starter:`// Datei: rechnen.mjs
function halbieren(zahl) {
  return zahl / 2;
}

// Datei: start.mjs
import { halbieren } from './rechnen.mjs';
console.log(halbieren(10));`,solution:`// Datei: rechnen.mjs
export function halbieren(zahl) {
  return zahl / 2;
}

// Datei: start.mjs
import { halbieren } from './rechnen.mjs';
console.log(halbieren(10)); // Vorhersage: 5`,explanation:`Im Starter existiert halbieren nur innerhalb von rechnen.mjs; ohne export kann der benannte Import den Namen dort nicht finden. Mit export stellt die Datei genau diesen Namen bereit. Der Import in start.mjs nennt denselben Namen und den relativen Pfad, danach liefert halbieren(10) den Wert 5.`,question:`Was bedeutet ./rechnen.mjs in diesem Beispiel?`,choices:[`Eine Datei im selben Ordner`,`Ein Paket aus dem Internet`,`Eine globale Variable`],answer:0,feedback:`./ beginnt einen relativen Pfad vom importierenden Modul aus. Die Datei muss dort tatsächlich vorhanden sein.`},{id:`json-boundary`,title:`JSON ist Text, kein Objekt`,minutes:12,body:`JSON ist ein Textformat zum Austausch von Daten. Es ähnelt JavaScript-Objekten, verlangt aber beispielsweise doppelte Anführungszeichen für Eigenschaftsnamen. JSON.parse wandelt gültigen JSON-Text in JavaScript-Werte um. JSON.stringify erzeugt umgekehrt einen JSON-Text. Funktionen gehören nicht zum JSON-Datenmodell. Eine erfolgreiche Umwandlung garantiert außerdem noch keine fachlich passenden Daten: Ein Preis kann im Text weiterhin als falscher Typ stehen. Trenne deshalb das Lesen des Formats von der Prüfung der erwarteten Inhalte.`,why:`Gespeicherte Einstellungen und API-Antworten werden häufig als JSON transportiert.`,code:`const text = '{"name":"Heft","preis":3}';
const produkt = JSON.parse(text);
console.log(produkt.preis);
console.log(JSON.stringify(produkt));`,codeNote:`Browserkonsole oder Node.js. Ungültiger JSON-Text löst einen Fehler aus; gezieltes Abfangen folgt im nächsten Track.`,task:`Lies den JSON-Text und die Typen nach parse genau: Steht menge im Text als Zahl oder als Text, und was geschieht bei daten.menge plus 1 jeweils? Sage die Ausgabe des Starters voraus, benenne die ungesicherte Annahme und einen Prüfpunkt vor dem Rechnen.`,starter:`const text = '{"menge":"2"}';
const daten = JSON.parse(text);
daten.menge = daten.menge + 1;
console.log(JSON.stringify(daten));`,solution:`const text = '{"menge":"2"}';
const daten = JSON.parse(text);
if (typeof daten.menge !== 'number' || !Number.isFinite(daten.menge)) {
  throw new TypeError('menge muss eine endliche Zahl sein');
}
daten.menge = daten.menge + 1;
console.log(JSON.stringify(daten));`,explanation:`Im JSON-Text steht 2 in Anführungszeichen, also ist menge nach parse ein Text. Das Pluszeichen verbindet dann Text und ergibt den Text 21, nicht die Zahl 3. parse garantiert nur gültigen JSON-Text, nicht die fachlich erwarteten Typen; deshalb muss die Zahl vor dem Rechnen geprüft werden, bevor stringify überhaupt einen neuen Text erzeugen darf.`,question:`Was garantiert JSON.parse bei Erfolg?`,choices:[`Dass jedes Feld fachlich richtig ist`,`Dass der Text gültiges JSON war`,`Dass alle Zahlen positiv sind`],answer:1,feedback:`Das Format wurde gelesen. Welche Felder vorhanden sein müssen und welche Werte erlaubt sind, muss dein Programm prüfen.`}]},{id:`runtime`,title:`Laufzeit, Fehler und Schnittstellen`,level:`Fortgeschritten`,icon:`⚙️`,description:`Prüfbare Verträge, asynchrone Abläufe und verlässliche API-Grenzen.`,lessons:[{id:`input-contracts`,title:`Eingaben an der Grenze prüfen`,minutes:12,body:`Eine Funktion wird leichter benutzbar, wenn ihre erlaubten Eingaben klar sind. typeof prüft den grundlegenden JavaScript-Typ, Number.isFinite erkennt endliche Zahlen ohne Umwandlung von Text. Schlägt eine Voraussetzung fehl, kannst du mit throw new TypeError einen aussagekräftigen Fehler auslösen. Der normale Rückgabewert bleibt dadurch für den Erfolgsfall reserviert. Prüfe fremde Daten möglichst an der Eintrittsstelle. Innerhalb des bereits geprüften Ablaufs musst du dieselbe Bedingung dann nicht wahllos immer wieder einbauen.`,why:`Ungültige Eingaben sollen nahe an ihrer Ursache auffallen statt später falsche Ergebnisse zu erzeugen.`,code:`function doppelt(zahl) {
  if (!Number.isFinite(zahl)) {
    throw new TypeError('zahl muss endlich sein');
  }
  return zahl * 2;
}
console.log(doppelt(4));`,codeNote:`Browserkonsole oder Node.js. Das Beispiel verwendet gültige Daten; ein ausgelöster Fehler beendet ohne Behandlung den aktuellen Ablauf.`,task:`Prüfe die Funktion an der Eingabegrenze: Was liefert quadrat für eine endliche Zahl, und welche Eingaben wie Zahlentext, NaN oder Infinity rutschen ohne Prüfung durch die Multiplikation? Sage für Text und für Infinity das unerwünschte Verhalten voraus und benenne die fehlende Prüfung.`,starter:`function quadrat(zahl) {
  return zahl * zahl;
}
console.log(quadrat(3));`,solution:`function quadrat(zahl) {
  if (!Number.isFinite(zahl)) {
    throw new TypeError('zahl muss eine endliche Zahl sein');
  }
  return zahl * zahl;
}
console.log(quadrat(3)); // Vorhersage: 9`,explanation:`Ohne Prüfung würde der Zahlentext 3 durch die Multiplikation zu 9 umgewandelt und Infinity zu einem unendlichen Ergebnis; beides sähe wie ein gültiges Rechenergebnis aus, verletzt aber den Vertrag. Number.isFinite prüft ohne Umwandlung und lehnt Zahlentext, NaN und Infinity ab. Erst nach dieser Grenze darf multipliziert werden; quadrat(3) liefert daher 9, während ungültige Eingaben den TypeError an ihrer Ursache auslösen.`,question:`Was ergibt Number.isFinite('3')?`,choices:[`3`,`true`,`false`],answer:2,feedback:`Diese Prüfung wandelt Text nicht um. Der String '3' ist deshalb keine akzeptierte endliche Zahl.`},{id:`handling-errors`,title:`Fehler gezielt behandeln`,minutes:12,body:`try umschließt einen Abschnitt, in dem ein Fehler auftreten kann. Wird dort ein Fehler ausgelöst, springt die Ausführung in den zugehörigen catch-Block. Dessen Parameter enthält den Fehler. Nutze das Abfangen für eine konkrete Reaktion, etwa eine verständliche Meldung oder einen ausdrücklich erlaubten Ersatz. Ein leerer catch-Block versteckt dagegen Probleme. Halte den try-Abschnitt klein und unterscheide erwartete Fehler von unerwarteten. Unerwartete Fehler kannst du mit throw weiterreichen, damit ihre Ursache nicht verloren geht.`,why:`Ein beschädigter Datentext braucht eine hilfreiche Reaktion statt eines stillschweigend falschen Ergebnisses.`,code:`try {
  const daten = JSON.parse('{kaputt}');
  console.log(daten);
} catch (fehler) {
  if (!(fehler instanceof SyntaxError)) throw fehler;
  console.log('Der Text ist kein gültiges JSON.');
}`,codeNote:`Browserkonsole oder Node.js. instanceof prüft hier die Fehlerklasse; der absichtliche SyntaxError wird behandelt.`,task:`Lies try und catch wie eine Fehlerentscheidung: Welche Fehlerklasse entsteht bei diesem Text, und welche anderen Fehler würde ein allgemeiner catch fälschlich als JSON-Fehler ausgeben? Sage die Ausgabe für den Starter voraus und benenne die Prüfung, die erwartete von unerwarteten Fehlern trennt.`,starter:`const text = '{';
try {
  console.log(JSON.parse(text));
} catch (fehler) {
  console.log('Bitte JSON korrigieren');
}`,solution:`const text = '{';
try {
  console.log(JSON.parse(text));
} catch (fehler) {
  if (!(fehler instanceof SyntaxError)) throw fehler;
  console.log('Bitte JSON korrigieren');
}`,explanation:`Der Text mit nur einer öffnenden Klammer ist ungültiges JSON und erzeugt einen SyntaxError; dafür ist die Meldung im catch vorgesehen. Ein allgemeiner catch würde aber auch unerwartete Fehler verschlucken. Die Prüfung mit instanceof behandelt nur den SyntaxError gezielt und reicht alles andere mit throw weiter.`,question:`Warum ist ein leerer catch-Block problematisch?`,choices:[`Er kann Fehler unsichtbar machen`,`Er wiederholt try automatisch`,`Er verhindert jedes Modul`],answer:0,feedback:`Ohne Reaktion oder Weitergabe fehlt später der Hinweis, warum der Ablauf nicht erfolgreich war.`},{id:`node-tests`,title:`Verhalten mit echten Tests festhalten`,minutes:15,body:`Ein Test beschreibt eine überprüfbare Erwartung an beobachtbares Verhalten. Node.js enthält dafür einen Testläufer und ein Modul für Zusicherungen. test erhält einen beschreibenden Namen und eine Funktion. assert.equal vergleicht tatsächlichen und erwarteten Wert; assert.throws prüft einen erwarteten Fehler. Besonders nützlich sind Normalfälle, Grenzwerte und ungültige Eingaben. Schreibe Erwartungen aus der fachlichen Regel ab, nicht aus der Implementierung. Ein bestandener Test zeigt nur, dass die tatsächlich geprüften Fälle passen.`,why:`Tests machen Änderungen überprüfbar und bewahren wichtige Regeln vor unbeabsichtigten Regressionen.`,code:`import test from 'node:test';
import assert from 'node:assert/strict';

function versand(summe) {
  return summe >= 50 ? 0 : 5;
}

test('Versand ist ab 50 kostenlos', () => {
  assert.equal(versand(50), 0);
});`,codeNote:`Als versand.test.mjs speichern und mit einer aktuellen Node.js-LTS-Version über node --test versand.test.mjs starten. bedingung ? a : b ist die Ausdrucksform von if/else.`,task:`Lies den Test als Spezifikation: Welche Eingabe ist abgedeckt, welche Seite der Grenze fehlt, und welchen Versandwert verlangt die Regel für 49? Sage voraus, welche versehentliche Grenzänderung der vorhandene Test nicht erkennen würde. Optional: Ergänze nur den Testfall für 49.`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function versand(summe) {
  return summe >= 50 ? 0 : 5;
}
test('Versand ist ab 50 kostenlos', () => {
  assert.equal(versand(50), 0);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function versand(summe) {
  return summe >= 50 ? 0 : 5;
}
test('Versand ist ab 50 kostenlos', () => {
  assert.equal(versand(50), 0);
});
test('Unter 50 kostet Versand 5', () => {
  assert.equal(versand(49), 5);
});`,explanation:`Der vorhandene Test prüft nur den Wert auf der Grenze: 50 erhält keinen Versand. Für 49 ist die Bedingung falsch, also verlangt die Regel 5 Euro. Zusammen erkennen 49 und 50 eine Verschiebung der Grenze in beide Richtungen, während ein einzelner Fall nur eine Seite sichert.`,question:`Welcher zusätzliche Wert prüft die Grenze ab 50 besonders sinnvoll?`,choices:[`Nur nochmals 50`,`49`,`Ein beliebiger Kommentar`],answer:1,feedback:`Ein Wert direkt unter der Grenze ergänzt den Wert auf der Grenze und prüft den anderen Entscheidungsweg.`},{id:`promises-await`,title:`Ergebnisse mit Promise und await`,minutes:14,body:`Ein Promise steht für ein Ergebnis, das bereitstehen oder später eintreffen kann. Es wird entweder erfüllt oder abgelehnt. Eine async-Funktion liefert immer ein Promise. Mit await wartest du innerhalb dieser Funktion auf dessen Ergebnis, ohne den gesamten JavaScript-Ablauf anzuhalten. Nach erfolgreicher Erfüllung bekommst du den Wert; eine Ablehnung verhält sich an dieser Stelle wie ein geworfener Fehler. Ein try mit catch kann diesen Fehler behandeln. Zunächst üben wir mit lokalen Daten statt mit Netzwerkzugriffen.`,why:`Dateizugriffe und Serveranfragen brauchen dieselbe verständliche Struktur für verzögerte Ergebnisse.`,code:`async function ladeName() {
  return 'Ada';
}
async function starten() {
  const name = await ladeName();
  console.log(name);
}
starten().catch((fehler) => console.error(fehler.message));`,codeNote:`Aktueller Browser oder Node.js. Die Daten sind lokal; async bedeutet nicht automatisch Netzwerkzugriff oder parallele CPU-Arbeit.`,task:`Verfolge den Typ von punkte durch anzeigen: Enthält die Variable den Zahlenwert oder ein Promise, und an welcher Zeile fehlt das Warten? Sage voraus, welcher Wert deshalb nicht als Zahl erscheint und was nach dem Hinzufügen von await ausgegeben wird.`,starter:`async function ladePunkte() {
  return 42;
}
async function anzeigen() {
  const punkte = ladePunkte();
  console.log(punkte);
}
anzeigen().catch((fehler) => console.error(fehler.message));`,solution:`async function ladePunkte() {
  return 42;
}
async function anzeigen() {
  const punkte = await ladePunkte();
  console.log(punkte); // Vorhersage: 42
}
anzeigen().catch((fehler) => console.error(fehler.message));`,explanation:`Der Aufruf einer async-Funktion liefert immer ein Promise, auch wenn im Körper nur return 42 steht. Ohne await enthält punkte deshalb dieses Promise und nicht die Zahl. Mit await wartet anzeigen auf die Erfüllung und erhält den Wert 42 für die Ausgabe.`,question:`Was liefert der Aufruf einer async-Funktion immer?`,choices:[`Sofort den endgültigen Zahlenwert`,`Einen neuen Betriebssystem-Thread`,`Ein Promise`],answer:2,feedback:`Auch ein einfaches return 42 wird bei async als erfülltes Promise verfügbar.`},{id:`event-loop-order`,title:`Die Reihenfolge im Eventloop verstehen`,minutes:14,body:`JavaScript führt den aktuellen synchronen Abschnitt zunächst zu Ende. Reaktionen auf erfüllte Promises kommen danach als Microtasks an die Reihe. Timer-Callbacks werden in einem späteren Schritt verarbeitet. Ein Timer mit null Millisekunden bedeutet deshalb nicht „sofort“ und garantiert auch keine exakt gemessene Wartezeit. Dieses Modell hilft dir, Ausgaben vorherzusagen. Ein langer synchroner Ablauf blockiert weiterhin die Verarbeitung weiterer Aufgaben. async allein verwandelt eine aufwendige Berechnung also nicht in Arbeit auf einem anderen Thread.`,why:`Reihenfolgefehler werden verständlicher, wenn du planst, wann ein Callback überhaupt laufen kann.`,code:`console.log('A');
setTimeout(() => console.log('D'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('B');`,codeNote:`In einem frischen Browser- oder Node.js-Skript ausführen. Für dieses Beispiel lautet die Reihenfolge A, B, C, D.`,task:`Sage die Reihenfolge aller drei Ausgaben voraus: Welche Zeilen laufen im sofortigen synchronen Abschnitt, und wann läuft die Promise-Reaktion relativ zu ihnen? Vergleiche gedanklich mit einem Timer mit 0 Millisekunden aus dem Beispiel oben.`,starter:`console.log('Start');
Promise.resolve().then(() => console.log('später'));
console.log('Ende');`,solution:`console.log('Start');
Promise.resolve().then(() => console.log('später'));
console.log('Ende'); // Reihenfolge: Start, Ende, später`,explanation:`Die beiden direkten console.log-Zeilen gehören zum synchronen Abschnitt und laufen zuerst zu Ende. then registriert die Reaktion nur; auch bei einem bereits erfüllten Promise läuft sie als Microtask erst danach. Deshalb erscheint später nach Ende, obwohl seine Zeile im Code davor steht.`,question:`Was bedeutet setTimeout(callback, 0)?`,choices:[`Den Callback für einen späteren Schritt einplanen`,`Den Callback synchron ausführen`,`Eine exakte Zeitgarantie geben`],answer:0,feedback:`Der aktuelle Abschnitt und anstehende Microtasks haben Vorrang. Null ist keine Garantie für sofortige Ausführung.`},{id:`async-composition`,title:`Unabhängige Aufgaben gemeinsam starten`,minutes:14,body:`Zwei unabhängige asynchrone Aufgaben müssen nicht nacheinander gestartet werden. Promise.all nimmt mehrere Promises entgegen und liefert ein Promise für ihre gemeinsamen Ergebnisse. Die Ergebnisreihenfolge entspricht der Eingabereihenfolge, nicht der Reihenfolge des Fertigwerdens. Wird eines abgelehnt, wird auch das gemeinsame Promise abgelehnt. Bereits gestartete Aufgaben werden dadurch nicht automatisch abgebrochen. Verwende diese Form nur, wenn die zweite Aufgabe nicht auf dem Ergebnis der ersten aufbaut und die Menge gleichzeitig gestarteter Arbeit überschaubar bleibt.`,why:`Unabhängiges Laden kann Wartezeit reduzieren, ohne Ergebnisse durcheinanderzubringen.`,code:`async function ladeName() { return 'Ada'; }
async function ladePunkte() { return 42; }
async function anzeigen() {
  const ergebnisse = await Promise.all([ladeName(), ladePunkte()]);
  console.log(ergebnisse[0], ergebnisse[1]);
}
anzeigen().catch((fehler) => console.error(fehler.message));`,codeNote:`Browser oder Node.js. Lokale async-Funktionen simulieren die Schnittstellen, ohne echte Verzögerung oder Netz.`,task:`Prüfe die Reihenfolge im Array von Promise.all gegen die Beschriftungen der Ausgabe: Welcher Wert steht an Index 0, welcher an Index 1, und welche Beschriftung ist dadurch falsch? Sage beide Ausgaben voraus. Optional: Bringe nur die Reihenfolge der Aufrufe mit den Beschriftungen in Übereinstimmung.`,starter:`async function ladePreis() { return 20; }
async function ladeVersand() { return 5; }
async function gesamt() {
  const werte = await Promise.all([ladeVersand(), ladePreis()]);
  console.log('Preis:', werte[0], 'Versand:', werte[1]);
}
gesamt().catch((fehler) => console.error(fehler.message));`,solution:`async function ladePreis() { return 20; }
async function ladeVersand() { return 5; }
async function gesamt() {
  const werte = await Promise.all([ladePreis(), ladeVersand()]);
  console.log('Preis:', werte[0], 'Versand:', werte[1]); // Vorhersage: Preis 20, Versand 5
}
gesamt().catch((fehler) => console.error(fehler.message));`,explanation:`Promise.all behält die Reihenfolge der Eingaben, nicht die Reihenfolge des Fertigwerdens. Im Starter steht deshalb der Versandwert 5 an Index 0 und wird fälschlich als Preis beschriftet. Nach der Umstellung passen Index und Bedeutung zusammen: Preis 20 an Index 0, Versand 5 an Index 1.`,question:`Bricht Promise.all bei einer Ablehnung automatisch alle anderen Aufgaben ab?`,choices:[`Ja, immer`,`Nein`,`Nur Aufgaben an geraden Indizes`],answer:1,feedback:`Die gemeinsame Erwartung schlägt fehl, aber gestartete Aufgaben laufen ohne eigenen Abbruchmechanismus weiter.`},{id:`api-response-validation`,title:`Eine API-Antwort nicht blind übernehmen`,minutes:16,body:`Eine API ist eine vereinbarte Schnittstelle zwischen Programmen. Bei HTTP-Anfragen liefert fetch zunächst eine Antwort mit Statusinformationen. Auch ein HTTP-Fehler wie 404 kann zu einem erfüllten Promise führen; deshalb prüfst du response.ok. Danach liest du den JSON-Inhalt und prüfst dessen Form. Diese Schritte beantworten verschiedene Fragen: War die Anfrage erfolgreich, war der Text lesbar, passen die Daten? Eine übergebene Anfragefunktion ermöglicht lokale Übungen und Tests, ohne dafür einen echten Server zu benötigen.`,why:`Eine technisch empfangene Antwort ist noch kein gültiger Datensatz für deine Anwendung.`,code:`async function ladePreis(anfrage) {
  const antwort = await anfrage('/preis');
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten = await antwort.json();
  if (daten === null || typeof daten !== 'object' || !Number.isFinite(daten.preis)) {
    throw new TypeError('Ungültiger Preis');
  }
  return daten.preis;
}
const lokal = async () => ({ ok: true, status: 200, json: async () => ({ preis: 12 }) });
ladePreis(lokal).then(console.log).catch((fehler) => console.error(fehler.message));`,codeNote:`Browser oder Node.js, ohne Netzwerk: lokal ersetzt hier fetch. Für echte HTTP-Anfragen braucht es eine passende URL und eine Runtime mit fetch.`,task:`Lies ladePreis als drei Tore: erst Status, dann lesbares JSON, dann Datenform. Welche Antworten kommen durch den Starter, obwohl preis fehlt, null ist oder als Text statt Zahl kommt? Sage das Ergebnis für die lokale Antwort voraus und nenne das fehlende Tor vor der Rückgabe.`,starter:`async function ladePreis(anfrage) {
  const antwort = await anfrage('/preis');
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten = await antwort.json();
  return daten.preis;
}
const lokal = async () => ({ ok: true, status: 200, json: async () => ({ preis: 12 }) });
ladePreis(lokal).then(console.log).catch((fehler) => console.error(fehler.message));`,solution:`async function ladePreis(anfrage) {
  const antwort = await anfrage('/preis');
  if (!antwort.ok) throw new Error('HTTP ' + antwort.status);
  const daten = await antwort.json();
  if (daten === null || typeof daten !== 'object' || !Number.isFinite(daten.preis)) {
    throw new TypeError('Ungültiger Preis');
  }
  return daten.preis;
}
const lokal = async () => ({ ok: true, status: 200, json: async () => ({ preis: 12 }) });
ladePreis(lokal).then(console.log).catch((fehler) => console.error(fehler.message));`,explanation:`Die lokale Antwort besteht alle Tore und liefert den Preis 12. Ohne das dritte Tor würde ein fehlender Preis als undefined durchrutschen und ein Textpreis als Text weitergegeben, obwohl die Funktion eine Zahl verspricht. Die Prüfung mit dem Oder-Zeichen stoppt bei null bereits, bevor preis gelesen wird; erst ein Objekt mit endlicher Zahl erreicht die Rückgabe.`,question:`Warum genügt ein erfülltes fetch-Promise nicht?`,choices:[`Weil JSON immer falsch ist`,`Weil Promises keine Daten enthalten`,`Weil auch HTTP-Fehler eine Antwort liefern können`],answer:2,feedback:`Prüfe Status und Datenform getrennt. Ein empfangenes HTTP-Ergebnis kann beispielsweise den Status 404 besitzen.`},{id:`async-race-results`,title:`Veraltete Ergebnisse erkennen`,minutes:16,body:`Bei mehreren gestarteten Anfragen kann eine ältere Anfrage später fertig werden als eine neuere. Wenn beide ungeprüft dieselbe Anzeige ersetzen, erscheint plötzlich wieder der alte Stand. Eine fortlaufende Nummer kann festhalten, welcher Auftrag aktuell ist. Jeder Aufruf merkt sich seine Nummer und prüft sie nach await erneut. Nur das weiterhin aktuelle Ergebnis wird übernommen. Das verhindert veraltete Veröffentlichungen, beendet aber nicht die alte Arbeit. Ein echter Abbruch wäre eine zusätzliche Fähigkeit der verwendeten Schnittstelle.`,why:`Suchfelder und Vorschauen sollen den neuesten Wunsch anzeigen, nicht das zufällig letzte Ergebnis.`,code:`let aktuell = 0;
async function anzeigen(laden) {
  const nummer = aktuell + 1;
  aktuell = nummer;
  const text = await laden();
  if (nummer === aktuell) console.log(text);
}
Promise.all([
  anzeigen(async () => 'alt'),
  anzeigen(async () => 'neu'),
]).catch((fehler) => console.error(fehler.message));`,codeNote:`Browser oder Node.js. Beide Aufrufe starten synchron vor den await-Fortsetzungen; hier wird nur neu veröffentlicht.`,task:`Verfolge nummer und aktuell über beide Aufrufe hinweg: Welche Nummer merkt sich der ältere Aufruf, welche der neuere, und was gibt der Starter aus? Sage dann voraus, welche Ausgabe die Nummernprüfung erlaubt und welche sie unterdrückt. Beachte dabei, was die Prüfung nicht leistet.`,starter:`let aktuell = 0;
async function anzeigen(laden) {
  const nummer = aktuell + 1;
  aktuell = nummer;
  const text = await laden();
  console.log(text);
}
Promise.all([
  anzeigen(async () => 'alt'),
  anzeigen(async () => 'neu'),
]).catch((fehler) => console.error(fehler.message));`,solution:`let aktuell = 0;
async function anzeigen(laden) {
  const nummer = aktuell + 1;
  aktuell = nummer;
  const text = await laden();
  if (nummer === aktuell) console.log(text);
}
Promise.all([
  anzeigen(async () => 'alt'),
  anzeigen(async () => 'neu'),
]).catch((fehler) => console.error(fehler.message)); // Vorhersage: nur neu wird ausgegeben`,explanation:`Der ältere Aufruf merkt sich Nummer 1, der neuere erhöht aktuell auf 2. Ohne Prüfung erscheinen beide Ergebnisse in der Reihenfolge ihres Eintreffens. Mit Prüfung darf nur der Aufruf veröffentlichen, dessen Nummer noch mit aktuell übereinstimmt; das ältere Ergebnis wird verworfen, aber seine Arbeit wird dadurch nicht abgebrochen.`,question:`Was bewirkt die Nummernprüfung?`,choices:[`Sie verhindert veraltete Ausgaben`,`Sie beendet jede ältere Anfrage`,`Sie garantiert die Fertigstellungsreihenfolge`],answer:0,feedback:`Die Prüfung steuert nur die Übernahme des Ergebnisses. Die zugrunde liegende ältere Aufgabe wird nicht automatisch abgebrochen.`}]},{id:`professional`,title:`Professionell ändern und liefern`,level:`Praxis`,icon:`🛠️`,description:`Verträge, aussagekräftige Prüfungen, KI-Reviews und ein eigenes Abschlussprojekt.`,lessons:[{id:`pure-domain-logic`,title:`Berechnung von Ein- und Ausgabe trennen`,minutes:14,body:`Eine reine Funktion berechnet ihr Ergebnis ausschließlich aus ihren Eingaben und verändert nichts außerhalb ihres Aufrufs. Dadurch kannst du dieselbe Logik in einer Konsole, einer Webseite oder einem Test verwenden. Die äußere Schicht übernimmt das Laden und Anzeigen, die innere Funktion die fachliche Regel. Vermeide dafür versteckte Abhängigkeiten von globalen Variablen, aktueller Uhrzeit oder zufälligen Werten. Wenn eine solche Information nötig ist, übergib sie ausdrücklich. Diese Trennung braucht keine große Klassenhierarchie und keine zusätzliche Bibliothek.`,why:`Fachliche Regeln werden leichter prüfbar, wenn sie nicht gleichzeitig Daten laden oder Anzeigen verändern.`,code:`function gesamt(preise) {
  let summe = 0;
  for (let i = 0; i < preise.length; i = i + 1) {
    summe = summe + preise[i];
  }
  return summe;
}
console.log(gesamt([3, 5]));`,codeNote:`Browser oder Node.js. Vertrag: preise enthält bereits geprüfte, endliche Zahlen.`,task:`Prüfe endpreis auf versteckte Eingaben: Welche Werte stehen im Aufruf und welche kommen von außen, sodass eine globale Änderung das Ergebnis ohne Codeänderung an der Funktion verändert? Sage die Wirkung einer anderen globalen Einstellung voraus und nenne die explizite Alternative.`,starter:`const rabatt = 2;
function endpreis(preis) {
  return preis - rabatt;
}
console.log(endpreis(10));`,solution:`function endpreis(preis, rabatt) {
  return preis - rabatt;
}
console.log(endpreis(10, 2)); // Vorhersage: 8`,explanation:`Im Starter hängt das Ergebnis von der globalen Variable rabatt ab: Mit dem Wert 2 liefert der Aufruf 8, mit einem anderen globalen Wert änderte sich die Ausgabe, ohne dass der Aufruf es zeigt. In der Korrektur stehen beide benötigten Werte im Aufruf; endpreis(10, 2) liefert unabhängig von globalen Einstellungen immer 8.`,question:`Welche Eigenschaft erleichtert das Testen einer Berechnung?`,choices:[`Eine versteckte globale Einstellung`,`Alle benötigten Werte als Eingaben`,`Eine Netzwerkanfrage in jeder Addition`],answer:1,feedback:`Explizite Eingaben machen Voraussetzungen sichtbar. Der Test muss keine fremden globalen Zustände vorbereiten.`},{id:`behavior-contract-tests`,title:`Grenzen und Eigenschaften prüfen`,minutes:18,body:`Einzelne Beispiele sind wichtig, beschreiben aber nicht immer die gesamte Regel. Ergänze Eigenschaften, die für viele gültige Eingaben gelten sollen. Bei einem nichtnegativen Rabatt darf der Endpreis beispielsweise nicht unter null fallen und nicht über dem Ausgangspreis liegen. Prüfe zusätzlich konkrete Grenzfälle, damit eine nutzlose Funktion, die immer null liefert, nicht durchrutscht. Kleine systematische Schleifen sind ein Einstieg; spezialisierte Property-Test-Werkzeuge erzeugen später mehr Fälle und verkleinern gefundene Gegenbeispiele. Beides ersetzt keinen klar formulierten Vertrag.`,why:`Kombinierte Beispiel- und Eigenschaftstests entdecken Fehler, die ein einzelner glücklicher Fall verdeckt.`,code:`import test from 'node:test';
import assert from 'node:assert/strict';
function endpreis(preis, rabatt) {
  return Math.max(0, preis - rabatt);
}
test('Rabatt macht Preise nicht negativ', () => {
  for (let rabatt = 0; rabatt <= 20; rabatt = rabatt + 1) {
    assert.ok(endpreis(10, rabatt) >= 0);
  }
  assert.equal(endpreis(10, 3), 7);
});`,codeNote:`Als rabatt.test.mjs speichern; node --test rabatt.test.mjs mit aktuellem Node.js ausführen. Math.max wählt den größten Wert, assert.ok erwartet einen wahren Wert.`,task:`Lies den Test als Vertrag mit Lücken: Welche Eigenschaft prüft die Schleife für Rabatte von 0 bis 20 schon, welche obere Grenze fehlt, und warum reicht der Wertebereich allein nicht? Sage voraus, ob eine Funktion, die immer 0 liefert, alle vorhandenen Prüfungen bestehen würde. Optional: Ergänze nur die fehlende Grenzprüfung.`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function endpreis(preis, rabatt) {
  return Math.max(0, preis - rabatt);
}
test('Endpreis bleibt innerhalb der Grenzen', () => {
  for (let rabatt = 0; rabatt <= 20; rabatt = rabatt + 1) {
    const ergebnis = endpreis(10, rabatt);
    assert.ok(ergebnis >= 0);
  }
  assert.equal(endpreis(10, 3), 7);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function endpreis(preis, rabatt) {
  return Math.max(0, preis - rabatt);
}
test('Endpreis bleibt innerhalb der Grenzen', () => {
  for (let rabatt = 0; rabatt <= 20; rabatt = rabatt + 1) {
    const ergebnis = endpreis(10, rabatt);
    assert.ok(ergebnis >= 0);
    assert.ok(ergebnis <= 10);
  }
  assert.equal(endpreis(10, 3), 7);
});`,explanation:`Die Schleife sichert nur die untere Grenze: Kein Rabatt darf den Endpreis unter 0 drücken. Die fehlende obere Grenze verlangt zusätzlich, dass das Ergebnis höchstens dem Ausgangspreis 10 entspricht. Der konkrete Fall 10 minus 3 gleich 7 verhindert dabei, dass eine nutzlose Funktion, die immer 0 liefert, als richtig gilt.`,question:`Warum ergänzt der Test den konkreten Fall mit Ergebnis 7?`,choices:[`Damit die Schleife schneller wird`,`Damit keine Eingaben mehr nötig sind`,`Damit „immer 0“ nicht alle Prüfungen besteht`],answer:2,feedback:`Ein erlaubter Wertebereich allein beschreibt die Berechnung nicht vollständig. Ein konkretes erwartetes Ergebnis stärkt den Vertrag.`},{id:`ai-change-review`,title:`KI-Änderung prüfen`,minutes:18,body:`Eine plausibel formulierte KI-Antwort ist noch kein Nachweis für korrektes Verhalten. Prüfe eine vorgeschlagene Änderung zuerst gegen den ursprünglichen Auftrag und den bestehenden Vertrag. Lies dann den tatsächlichen Unterschied: Welche Eingaben werden anders behandelt, welche Seiteneffekte kommen hinzu, welche Annahmen bleiben unbelegt? Gerade kurze JavaScript-Ausdrücke können bei null, undefined oder 0 ihre Bedeutung ändern. Formuliere einen Gegenfall und führe passende Prüfungen in deiner Umgebung aus. Übernimm erst eine Änderung, deren Wirkung du selbst erklären kannst.`,why:`Ein scheinbar eleganter Vorschlag kann gültige Eingaben unbemerkt verändern.`,code:`function vorgeschlagen(menge) {
  return menge || 1;
}
function vereinbart(menge) {
  return menge ?? 1;
}
console.log(vorgeschlagen(0));
console.log(vereinbart(0));`,codeNote:`Browser oder Node.js. Vertrag: Nur null und undefined bekommen den Standard 1; eine Menge 0 ist gültig.`,task:`Prüfe diesen KI-Diff wie einen Audit gegen den Vertrag, Zeile für Zeile: Lege eine Tabelle für die Eingaben 0, undefined und null an, sage die Rückgabe des Vorschlags jeweils voraus und markiere die Eingabe, bei der der Diff den Vertrag bricht. Entscheide erst danach, ob du die Änderung übernimmst; als kleine Korrektur ersetzt du nur den Operator und ergänzt die Prüfung für undefined.`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function mengeMitStandard(menge) {
  return menge || 1;
}
test('Standard erhält gültige Nullmenge', () => {
  assert.equal(mengeMitStandard(0), 0);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function mengeMitStandard(menge) {
  return menge ?? 1;
}
test('Standard erhält gültige Nullmenge', () => {
  assert.equal(mengeMitStandard(0), 0);
  assert.equal(mengeMitStandard(undefined), 1);
});`,explanation:`Die Tabelle zeigt den Bruch: Für 0 liefert das Oder-Zeichen 1, obwohl nur null und undefined den Standard bekommen sollen; der vorhandene Test auf 0 muss daher fehlschlagen. Für undefined und null liefern beide Operatoren 1. Mit ?? bleibt 0 erhalten, und der ergänzte Test sichert die Ersatzregel für einen fehlenden Wert ab.`,question:`Was ist der stärkste Beleg für die Korrektur?`,choices:[`Der erklärte Vertrag und passende erfolgreiche Prüfungen`,`Die selbstbewusste Formulierung der KI`,`Eine kürzere Zeilenzahl`],answer:0,feedback:`Prüfbare Erwartungen und nachvollziehbare Änderungen tragen die Entscheidung. Stil und Überzeugungskraft reichen nicht.`},{id:`behavior-preserving-refactoring`,title:`Refactoring ohne Verhaltensänderung`,minutes:18,body:`Refactoring verändert die innere Struktur, während das vereinbarte Verhalten erhalten bleibt. Sichere zuerst relevante Beispiele und Grenzen ab. Ändere dann einen überschaubaren Teil und prüfe erneut. Eine kleine benannte Funktion kann eine wiederholte fachliche Regel sichtbar machen. Zusätzliche Abstraktion ist aber kein Selbstzweck: Sie sollte das Lesen oder Ändern tatsächlich erleichtern. Vermische die Umstrukturierung möglichst nicht mit neuen Regeln, weil sonst unklar wird, ob ein Unterschied beabsichtigt ist oder durch die Umstellung entstanden ist.`,why:`Kleine, abgesicherte Umstrukturierungen machen spätere Änderungen leichter nachvollziehbar.`,code:`function versandkosten(summe) {
  return summe >= 50 ? 0 : 5;
}
function rechnungsbetrag(summe) {
  return summe + versandkosten(summe);
}
console.log(rechnungsbetrag(49));
console.log(rechnungsbetrag(50));`,codeNote:`Browser oder Node.js. Die Grenze bleibt bei einschließlich 50; die Ausgabe ist 54 und 50.`,task:`Halte zuerst die Ausgangslage fest: Lies die beiden Grenzfälle 49 und 50 im Starter und sage beide Rechnungsbeträge voraus. Prüfe dann den vorgeschlagenen Umbau wie einen Diff: Bleiben Grenze ab 50, Versandbetrag 5 und beide Ergebnisse gleich, und kommt keine neue Regel hinzu? Optional: Ziehe nur die Versandregel in versandkosten heraus und verfolge beide Grenzfälle erneut.`,starter:`function rechnungsbetrag(summe) {
  if (summe >= 50) {
    return summe;
  }
  return summe + 5;
}
console.log(rechnungsbetrag(49), rechnungsbetrag(50));`,solution:`function versandkosten(summe) {
  return summe >= 50 ? 0 : 5;
}
function rechnungsbetrag(summe) {
  return summe + versandkosten(summe);
}
console.log(rechnungsbetrag(49), rechnungsbetrag(50)); // Vorhersage wie im Starter: 54 und 50`,explanation:`Vor dem Umbau gilt: Bei 49 kommt der Versand von 5 hinzu, also 54; bei genau 50 bleibt es bei 50. Die ausgelagerte Funktion versandkosten bildet dieselbe Entscheidung nur unter einem Namen ab, ohne Grenze oder Betrag zu ändern. Deshalb sind beide Ergebnisse nach dem Refactoring unverändert; eine andere Freigrenze wäre dagegen eine fachliche Änderung.`,question:`Welche Änderung ist ein Refactoring?`,choices:[`Die Freigrenze von 50 auf 60 erhöhen`,`Die gleiche Regel in eine benannte Funktion auslagern`,`Die Versandkosten verdoppeln`],answer:1,feedback:`Beim Refactoring bleibt das beobachtbare vereinbarte Verhalten erhalten. Andere Preise wären eine fachliche Änderung.`},{id:`retry-idempotency`,title:`Wiederholungen ohne doppelte Wirkung`,minutes:20,body:`Eine fehlende Antwort beweist nicht, dass eine Aktion fehlgeschlagen ist. Vielleicht wurde eine Buchung bereits verarbeitet, bevor die Verbindung abbrach. Blindes Wiederholen kann dann doppelte Wirkung erzeugen. Ein stabiler Auftragsschlüssel ermöglicht es, denselben Auftrag wiederzuerkennen und sein gespeichertes Ergebnis zurückzugeben. Die Zuordnung muss vor neuen Wirkungen geprüft werden. Unser synchrones Beispiel hält sie nur im Speicher. In einer echten verteilten Anwendung braucht es dauerhafte Speicherung und atomare Absicherung; ein lokales Objekt allein löst parallele Zugriffe nicht.`,why:`Wiederholte Anfragen sollen nicht versehentlich mehrere Bestellungen oder Buchungen auslösen.`,code:`const ergebnisse = new Map();
let anzahl = 0;
function buchen(schluessel) {
  if (ergebnisse.has(schluessel)) return ergebnisse.get(schluessel);
  anzahl = anzahl + 1;
  ergebnisse.set(schluessel, anzahl);
  return anzahl;
}
console.log(buchen('auftrag-a'), buchen('auftrag-a'));`,codeNote:`Browser oder Node.js, ohne echte Buchung. Map speichert Schlüssel-Wert-Paare; has prüft, get liest und set speichert. Nur ein synchroner Prozess wird modelliert.`,task:`Verfolge denselben Schlüssel zweimal durch buchen: An welcher Stelle müsste die Wiedererkennung vor jeder neuen Wirkung stehen, und welche Zählung erzeugt der Starter für a, a und b? Sage beide Zählungen voraus und nenne die Grenze dieser Speicherlösung.`,starter:`const ergebnisse = new Map();
let anzahl = 0;
function buchen(schluessel) {
  anzahl = anzahl + 1;
  ergebnisse.set(schluessel, anzahl);
  return anzahl;
}
console.log(buchen('a'), buchen('a'), buchen('b'));`,solution:`const ergebnisse = new Map();
let anzahl = 0;
function buchen(schluessel) {
  if (ergebnisse.has(schluessel)) return ergebnisse.get(schluessel);
  anzahl = anzahl + 1;
  ergebnisse.set(schluessel, anzahl);
  return anzahl;
}
console.log(buchen('a'), buchen('a'), buchen('b')); // Vorhersage: 1, 1, 2`,explanation:`Im Starter erhöht jeder Aufruf anzahl, also entstehen die Zählungen 1, 2 und 3; der zweite Aufruf mit a löst eine zweite Wirkung aus. Die Wiedererkennung muss deshalb vor dem Erhöhen und Speichern stehen: Sie gibt das gespeicherte Ergebnis 1 zurück, und erst der neue Schlüssel b erhält 2. Die Map lebt nur im Speicher dieses Prozesses und ersetzt keine dauerhafte, atomare Speicherung bei parallelen Zugriffen.`,question:`Welche Einschränkung besitzt diese Map-Lösung?`,choices:[`Sie benötigt für jede Zahl das Internet`,`Sie verhindert alle parallelen Serverzugriffe`,`Ihre Daten gehen beim Prozessende verloren`],answer:2,feedback:`Die Map lebt nur im aktuellen Speicher. Dauerhafte und konkurrierende Verarbeitung erfordert zusätzliche Speicherung und atomare Regeln.`},{id:`final-project-cart`,title:`Abschlussprojekt: einen Warenkorb verlässlich berechnen`,minutes:35,body:`Baue zum Abschluss ein kleines Modul für einen Warenkorb. Eingaben sind Positionen mit ganzzahligem Centpreis und ganzzahliger Menge. Negative Werte sind ungültig, eine Menge von null ist erlaubt. Die Berechnung verändert ihre Eingabe nicht und liefert eine Summe in Cent. Trenne das Modul vom Test, sichere den leeren Warenkorb und ungültige Eingaben ab und prüfe auch unveränderte Ausgangsdaten. Begrenze Summen auf sicher darstellbare Ganzzahlen. Erkläre anschließend jede Prüfung und jeden Rückgabepfad, bevor du weitere Funktionen ergänzt.`,why:`Ein überschaubares vollständiges Projekt verbindet Datenmodell, Verträge, Module und überprüfbare Qualität.`,code:`// Datei: warenkorb.mjs
export function summeCent(positionen) {
  let summe = 0;
  for (const position of positionen) {
    summe = summe + position.preisCent * position.menge;
  }
  return summe;
}

// Datei: start.mjs
import { summeCent } from './warenkorb.mjs';
console.log(summeCent([{ preisCent: 250, menge: 2 }]));`,codeNote:`Abschnitte in getrennte .mjs-Dateien schreiben; node start.mjs. for...of liest direkt jeden Eintrag. Das kurze Beispiel setzt gültige Daten voraus; die Lösung ergänzt den Vertrag und Tests.`,task:`Prüfe dieses Warenkorb-Modul wie fremden Code gegen seinen Vertrag, statt es neu zu bauen: Verfolge leeren Korb, Nullmenge, negative und gebrochene Menge sowie eine Summe oberhalb der sicheren Ganzzahlgrenze. Sage für jeden Fall voraus, ob der Starter falsch rechnet, stillschweigend durchläuft oder die Eingabe verändert, und nenne die fehlenden Prüfungen. Optional: Ergänze nur eine Prüfung als kleine Änderung und begründe ihre Reihenfolge.`,starter:`// Datei: warenkorb.mjs
export function summeCent(positionen) {
  let summe = 0;
  for (const position of positionen) {
    summe = summe + position.preisCent * position.menge;
  }
  return summe;
}

// Datei: warenkorb.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { summeCent } from './warenkorb.mjs';
test('Einfache Summe', () => {
  assert.equal(summeCent([{ preisCent: 250, menge: 2 }]), 500);
});`,solution:`// Datei: warenkorb.mjs
export function summeCent(positionen) {
  if (!Array.isArray(positionen)) throw new TypeError('Array erwartet');
  let summe = 0;
  for (const position of positionen) {
    if (position === null || typeof position !== 'object') {
      throw new TypeError('Position erwartet');
    }
    if (!Number.isSafeInteger(position.preisCent) || position.preisCent < 0 ||
        !Number.isSafeInteger(position.menge) || position.menge < 0) {
      throw new TypeError('Preis und Menge müssen sichere nichtnegative Ganzzahlen sein');
    }
    summe = summe + position.preisCent * position.menge;
    if (!Number.isSafeInteger(summe)) throw new RangeError('Summe ist zu groß');
  }
  return summe;
}

// Datei: warenkorb.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { summeCent } from './warenkorb.mjs';
test('Summe und unveränderte Eingabe', () => {
  const positionen = [{ preisCent: 250, menge: 2 }];
  const vorher = JSON.stringify(positionen);
  assert.equal(summeCent(positionen), 500);
  assert.equal(JSON.stringify(positionen), vorher);
});
test('Leerer Korb und Nullmenge', () => {
  assert.equal(summeCent([]), 0);
  assert.equal(summeCent([{ preisCent: 250, menge: 0 }]), 0);
});
test('Ungültige Daten', () => {
  assert.throws(() => summeCent(null), TypeError);
  assert.throws(() => summeCent([null]), TypeError);
  assert.throws(() => summeCent([{ preisCent: 250, menge: -1 }]), TypeError);
  assert.throws(() => summeCent([{ preisCent: 250, menge: 1.5 }]), TypeError);
});
test('Überlauf', () => {
  assert.throws(() => summeCent([{ preisCent: Number.MAX_SAFE_INTEGER, menge: 2 }]), RangeError);
});`,explanation:`Im Starter sind leerer Korb und Nullmenge schon korrekt, weil die Schleife dann nie läuft beziehungsweise das Produkt 0 ergibt; auch verändert er die Eingabe nicht, weil er Positionen nur liest. Er lässt aber negative oder gebrochene Mengen still durchrechnen und meldet bei einer zu großen Summe keine Grenze. Die Korrektur prüft deshalb zuerst mit Array.isArray die Sammlung, dann jede Position mit Number.isSafeInteger auf nichtnegative Ganzzahlen und schließlich jede Teilsumme. So bleiben die gültigen Fälle 500, 0 und 0 erhalten, während ungültige Daten mit TypeError und eine unsichere Summe mit RangeError abgelehnt werden.`,question:`Warum rechnet dieses Projekt mit ganzen Cent statt mit Euro-Dezimalzahlen?`,choices:[`Um typische binäre Rundungsprobleme bei Geldbeträgen zu vermeiden`,`Weil JavaScript keine Dezimalzahlen kennt`,`Damit jede beliebig große Summe exakt bleibt`],answer:0,feedback:`Ganze Cent vermeiden beispielsweise die typische Ungenauigkeit von 0.1 + 0.2. Die sichere Ganzzahlgrenze muss trotzdem geprüft werden.`}]}];export{e as javascriptTracks};