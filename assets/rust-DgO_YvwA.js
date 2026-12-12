var e=`Das vollständige Beispiel gehört in src/main.rs eines lokalen Cargo-Projekts. Starte es mit cargo run; Rust und Cargo müssen installiert sein. fn main ist das Startgerüst. Compiler-Warnungen zeigen dir im Starter meist nur, welcher Schritt noch fehlt. Die Übung wird hier nicht automatisch im Browser ausgeführt.`,t=[{id:`foundations`,title:`Schritt für Schritt anfangen`,level:`Einstieg`,icon:`🌱`,description:`Mit kleinen Ausgaben, Werten und Entscheidungen bis zu deinen ersten eigenen Funktionen.`,lessons:[{id:`variable-ausgeben`,title:`Ein Name, eine Ausgabe`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Computer ausführt. Hier speichert let einen Wert unter einem Namen. Die Variable name steht anschließend für den Text Ada. Anführungszeichen kennzeichnen Text; das Semikolon beendet die Anweisung. Die Zeile mit println! ist ein fertiges Ausgabe-Makro: Sie gibt den gespeicherten Text aus. Die geschweiften Klammern innerhalb der Anführungszeichen sind ein Platzhalter. Du ersetzt zunächst nur den Text und beobachtest, wie sich die Ausgabe verändert.`,why:`Benannte Werte machen Informationen wiederverwendbar, statt denselben Text überall neu einzutragen.`,code:`fn main() {
    let name = "Ada";
    println!("{}", name);
}`,codeNote:`fn main ist das vorgegebene Startgerüst jedes Programms und noch kein eigenes Funktions-Lernziel. println! ist ein fertiges Ausgabe-Makro: Das Ausrufezeichen kennzeichnet ein Makro, die Klammern enthalten den auszugebenden Text. Das vollständige Beispiel kommt in src/main.rs eines lokalen Cargo-Projekts und läuft mit cargo run bei installiertem Rust samt Cargo. Hier erfolgt keine automatische Browser-Ausführung.`,task:`Lies den Starter und sage vorher, welche Zeile entsteht. Erkläre, woher der Text kommt. Ändere anschließend nur den Text in name und beobachte, welche Ausgabe sich verändert.`,starter:`fn main() {
    let name = "Ada";
    println!("{}", name);
}`,solution:`fn main() {
    let name = "Ada";
    println!("{}", name); // Erwartete Ausgabe: Ada
}`,explanation:`let name = "Ada" bindet den Namen an den Text Ada. Der Platzhalter {} in println! wird durch genau diesen gespeicherten Wert ersetzt. Es entsteht also die Zeile Ada; es wird kein neuer Text erfunden, sondern ein Wert gelesen. Würdest du den Namen im Starter ändern, änderte sich nur diese eine Ausgabezeile.`,question:`Wofür steht name nach der ersten Anweisung im Beispiel?`,choices:[`Für den gespeicherten Text Ada`,`Für ein Ausgabe-Makro`,`Für den Platzhalter selbst`],answer:0,feedback:`let name = "Ada" verbindet den Variablennamen name mit dem Text Ada.`},{id:`zahlen-speichern`,title:`Mit Zahlen arbeiten`,minutes:8,body:`Zahlen schreibst du ohne Anführungszeichen. So erkennt Rust einen Zahlenwert statt eines Textes. Ganze Zahlen eignen sich beispielsweise für die Anzahl von Büchern. Zahlen mit Nachkommastellen beschreiben etwa eine Temperatur. Im Programm steht dafür ein Punkt, auch wenn du im Deutschen ein Komma schreiben würdest. Beide Werte lassen sich mit dem bekannten Ausgabe-Makro println! anzeigen. Wir rechnen später damit; jetzt geht es darum, Zahlen als eigene Art von Werten kennenzulernen.`,why:`Mengen und Messwerte müssen als Zahlen vorliegen, damit ein Programm später sinnvoll damit rechnen kann.`,code:`fn main() {
    let buecher = 4;
    let temperatur = 21.5;
    println!("{} Bücher, {} Grad", buecher, temperatur);
}`,codeNote:e,task:`Lies den Starter und benenne die Werte, die die beiden Platzhalter füllen. Woran erkennst du, dass buecher eine ganze Zahl und temperatur eine Zahl mit Nachkommastelle ist?`,starter:`fn main() {
    let buecher = 4;
    let temperatur = 21.5;
    println!("{} Bücher, {} Grad", buecher, temperatur);
}`,solution:`fn main() {
    let buecher = 4;
    let temperatur = 21.5;
    println!("{} Bücher, {} Grad", buecher, temperatur); // Erwartete Ausgabe: 4 Bücher, 21.5 Grad
}`,explanation:`Ohne Anführungszeichen erkennt Rust Zahlenwerte. 4 ist eine ganze Zahl, 21.5 eine Zahl mit Nachkommaanteil (im Deutschen würde man 21,5 schreiben). Die Platzhalter werden in der Reihenfolge ihrer Argumente gefüllt: zuerst buecher, dann temperatur. Es findet hier keine Rechnung statt – beide Werte werden nur gelesen und in Text überführt.`,question:`Wie schreibst du einen Zahlenwert mit Nachkommastelle?`,choices:[`"19,5"`,`19.5`,`"19.5"`],answer:1,feedback:`Ohne Anführungszeichen und mit Punkt entsteht hier der Zahlenwert 19.5.`},{id:`text-speichern`,title:`Text als Wert`,minutes:8,body:`Text besteht aus Zeichen und steht zwischen doppelten Anführungszeichen. Auch Leerzeichen und Umlaute gehören zum Inhalt. Die Anführungszeichen selbst erscheinen nicht in der Ausgabe. Du kannst mehrere Texte unter verschiedenen Namen speichern und getrennt anzeigen. Wähle Namen, die den Inhalt beschreiben, damit du das Programm später noch verstehst. Ein Text wie "12" sieht zwar wie eine Zahl aus, ist aber zunächst Text und kein Zahlenwert für eine Rechnung.`,why:`Begrüßungen, Ortsnamen und Beschriftungen sind typische Informationen, die Programme als Text verarbeiten.`,code:`fn main() {
    let ort = "Köln";
    let gruss = "Guten Morgen";
    println!("{}", gruss);
    println!("{}", ort);
}`,codeNote:e,task:`Verfolge die beiden println!-Zeilen im Starter. In welcher Reihenfolge erscheinen gruss und ort, und warum tauchen die Anführungszeichen nicht in der Ausgabe auf?`,starter:`fn main() {
    let ort = "Köln";
    let gruss = "Guten Morgen";
    println!("{}", gruss);
    println!("{}", ort);
}`,solution:`fn main() {
    let ort = "Köln";
    let gruss = "Guten Morgen";
    // Erste Ausgabezeile: Guten Morgen
    // Zweite Ausgabezeile: Köln
    println!("{}", gruss);
    println!("{}", ort);
}`,explanation:`Jeder println!-Aufruf liest den Wert seines Arguments zum Zeitpunkt des Aufrufs. Zuerst kommt der Gruß, dann der Ort – die Reihenfolge der Zeilen im Quellcode bestimmt die Reihenfolge der Ausgabe. Die Anführungszeichen begrenzen nur den Text im Programm; ausgegeben wird sein Inhalt. Auch "12" wäre hier Text, kein Zahlenwert für eine Rechnung.`,question:`Welcher Ausdruck ist ein Textwert?`,choices:[`12`,`19.5`,`"12"`],answer:2,feedback:`Die doppelten Anführungszeichen machen "12" zu Text.`},{id:`werte-veraendern`,title:`Änderbare Variablen mit mut`,minutes:9,body:`Eine mit let angelegte Variable darf standardmäßig keinen neuen Wert bekommen. Das schützt dich vor versehentlichen Änderungen. Wenn sich ein Wert verändern soll, ergänzt du mut direkt hinter let. Anschließend weist du mit dem Gleichheitszeichen einen neuen Wert zu. Dabei bleibt der Name gleich. Lies das Gleichheitszeichen hier als bekommt den Wert und nicht als mathematischen Vergleich. Die zweite Ausgabe zeigt deshalb den aktuellen Wert und nicht mehr den ursprünglichen.`,why:`Spielstände, Zähler und aktuelle Einstellungen ändern sich während eines Programmlaufs.`,code:`fn main() {
    let mut punkte = 0;
    println!("{}", punkte);
    punkte = 10;
    println!("{}", punkte);
}`,codeNote:e,task:`Lies den Starter und benenne den Wert, den jede der beiden Ausgaben zeigt. Erkläre, warum die zweite Zeile nicht mehr 2 anzeigt.`,starter:`fn main() {
    let mut leben = 2;
    println!("Erste Ausgabe: {}", leben);
    leben = 1;
    println!("Zweite Ausgabe: {}", leben);
}`,solution:`fn main() {
    let mut leben = 2;
    println!("Erste Ausgabe: {}", leben); // 2
    leben = 1;
    println!("Zweite Ausgabe: {}", leben); // 1
}`,explanation:`mut erlaubt die spätere Zuweisung. Vor der Zuweisung trägt leben den Wert 2, danach den Wert 1. println! liest jeweils den aktuellen Wert – deshalb unterscheiden sich die beiden Zeilen. Wäre leben nicht mit mut angelegt, wäre die zweite Zuweisung ein Compilerfehler. Das Gleichheitszeichen weist hier einen Wert zu, es vergleicht nicht.`,question:`Was erlaubt mut?`,choices:[`Einer Variablen später einen neuen Wert zuzuweisen`,`Jede Zahl automatisch in Text umzuwandeln`,`Eine Ausgabe ohne println!`],answer:0,feedback:`mut kennzeichnet eine veränderbare Variable. Die Art des Werts bleibt dabei gleich.`},{id:`einfach-rechnen`,title:`Rechnen mit Werten`,minutes:10,body:`Mit Zahlen kannst du direkt rechnen: Plus addiert, Minus zieht ab, ein Stern multipliziert und ein Schrägstrich dividiert. Variablennamen dürfen dabei anstelle der Zahlen stehen. Klammern legen fest, welcher Teil zuerst berechnet wird. Das Ergebnis kannst du wieder unter einem neuen Namen speichern. Achte bei der Division auf ganze Zahlen: Sie liefern ein ganzzahliges Ergebnis ohne Nachkommastellen. Für unser erstes Beispiel bleiben wir bei einer Multiplikation mit einem anschließenden Rabatt.`,why:`Gesamtpreise und verbleibende Mengen lassen sich aus wenigen Ausgangswerten berechnen.`,code:`fn main() {
    let preis = 8;
    let anzahl = 3;
    let gesamt = preis * anzahl - 2;
    println!("{}", gesamt);
}`,codeNote:e,task:`Verfolge die Rechnung im Starter Schritt für Schritt. Welchen Wert trägt gesamt, und warum wird zuerst multipliziert und erst dann subtrahiert?`,starter:`fn main() {
    let preis = 8;
    let anzahl = 3;
    let gesamt = preis * anzahl - 2;
    println!("{}", gesamt);
}`,solution:`fn main() {
    let preis = 8;
    let anzahl = 3;
    let gesamt = preis * anzahl - 2; // 8 * 3 = 24; 24 - 2 = 22
    println!("{}", gesamt); // Erwartete Ausgabe: 22
}`,explanation:`An die Stelle von preis und anzahl treten 8 und 3. Die Multiplikation hat Vorrang vor der Subtraktion, daher entsteht 24 - 2 = 22. Dieser Wert wird unter gesamt gespeichert und erst beim println! in Text überführt. Klammern könnten die Reihenfolge ändern; ohne sie gilt die übliche Rechenreihenfolge.`,question:`Welchen Wert liefert 7 / 2 bei ganzen Zahlen?`,choices:[`3.5`,`3`,`4`],answer:1,feedback:`Ganzzahlige Division lässt den Nachkommaanteil weg; hier entsteht 3.`},{id:`ausgabe-formatieren`,title:`Texte mit format! verbinden`,minutes:9,body:`Mit format! setzt du aus einem Text und mehreren Werten einen neuen Text zusammen. Die geschweiften Klammern sind Platzhalter. Jeder Platzhalter wird durch das nächste Argument nach dem Text ersetzt; die Reihenfolge ist also wichtig. Das Ausrufezeichen kennzeichnet wie bei println! ein Makro. Der entstehende Text gehört dir: Du kannst ihn unter einem Namen speichern, später ausgeben oder weiterverwenden. So entsteht aus mehreren Variablen eine lesbare Nachricht für Menschen, die du an einer Stelle formulierst.`,why:`Beschriftete Nachrichten machen Ergebnisse verständlich, weil Werte und ihre Bedeutung zusammenstehen.`,code:`fn main() {
    let name = "Ada";
    let punkte = 12;
    let nachricht = format!("{} hat {} Punkte.", name, punkte);
    println!("{}", nachricht);
}`,codeNote:`${e} println! verwendet dieselben Platzhalter wie format!. Der Unterschied: format! liefert den fertigen Text als Wert, println! gibt ihn sofort aus.`,task:`Lies den Starter und erkläre, wie aus name und punkte der Wert in nachricht entsteht. Welchen Text trägt nachricht nach der format!-Zeile?`,starter:`fn main() {
    let name = "Ada";
    let punkte = 12;
    let nachricht = format!("{} hat {} Punkte.", name, punkte);
    println!("{}", nachricht);
}`,solution:`fn main() {
    let name = "Ada";
    let punkte = 12;
    let nachricht = format!("{} hat {} Punkte.", name, punkte); // "Ada hat 12 Punkte."
    println!("{}", nachricht);
}`,explanation:`format! liefert einen fertigen Text als Wert zurück; dieser wird unter nachricht gespeichert. Die Platzhalter werden von links nach rechts mit name und punkte gefüllt, die übrigen Wörter stehen fest im Muster. Anders als println! gibt format! selbst nichts aus – erst die nächste Zeile bringt den gespeicherten Text auf den Bildschirm.`,question:`Welcher Wert ersetzt den zweiten Platzhalter in format!?`,choices:[`Immer die erste Variable im Programm`,`Der Text vor dem ersten Komma`,`Das zweite Argument nach dem Text`],answer:2,feedback:`Die Argumente nach dem Text werden den Platzhaltern von links nach rechts zugeordnet.`},{id:`werte-vergleichen`,title:`Wahr oder falsch`,minutes:10,body:`Manche Fragen haben genau zwei Antworten: wahr oder falsch. Rust verwendet dafür die Werte true und false; diese Wertart heißt bool. Ein Vergleich erzeugt einen solchen Wahrheitswert. Mit >= prüfst du beispielsweise, ob eine Zahl mindestens so groß wie eine andere ist. Für Gleichheit verwendest du zwei Gleichheitszeichen. Das unterscheidet den Vergleich von einer Zuweisung mit nur einem Gleichheitszeichen. Speichere das Ergebnis zunächst in einer Variable und gib es aus.`,why:`Vergleiche bilden die Grundlage für Altersgrenzen, freie Plätze und andere Entscheidungen.`,code:`fn main() {
    let alter = 18;
    let volljaehrig = alter >= 18;
    println!("{}", volljaehrig);
}`,codeNote:e,task:`Verfolge im Starter, wie aus alter ein Wahrheitswert entsteht. Welchen Wert trägt volljaehrig, und warum?`,starter:`fn main() {
    let alter = 18;
    let volljaehrig = alter >= 18;
    println!("{}", volljaehrig);
}`,solution:`fn main() {
    let alter = 18;
    let volljaehrig = alter >= 18; // true
    println!("{}", volljaehrig); // Erwartete Ausgabe: true
}`,explanation:`alter >= 18 ist ein Vergleich, der einen bool-Wert liefert. Bei alter = 18 ist die Bedingung erfüllt, also ist volljaehrig true. Wäre alter 17, wäre der Wert false. Zwei Gleichheitszeichen prüfen Gleichheit, ein einzelnes weist einen Wert zu – dieser Unterschied entscheidet hier über die Art der Anweisung.`,question:`Welches Zeichen prüft Gleichheit?`,choices:[`==`,`=`,`>=`],answer:0,feedback:`== fragt nach Gleichheit; = weist einen Wert zu und >= prüft mindestens so groß.`},{id:`bedingung-if`,title:`Nur manchmal etwas tun`,minutes:9,body:`Mit if führst du Anweisungen nur dann aus, wenn eine Bedingung wahr ist. Hinter if steht ein Wahrheitswert oder ein Vergleich. Die zugehörigen Anweisungen stehen in geschweiften Klammern. Ist die Bedingung false, überspringt das Programm diesen Block und macht danach weiter. Rücke die Zeilen im Block ein, damit die Zugehörigkeit sichtbar bleibt. Probiere einen Wert oberhalb und einen unterhalb der Grenze aus und vergleiche jeweils die Ausgabe.`,why:`Ein Hinweis soll oft nur erscheinen, wenn eine bestimmte Situation tatsächlich eingetreten ist.`,code:`fn main() {
    let temperatur = 30;
    if temperatur >= 28 {
        println!("Wasser mitnehmen");
    }
    println!("Prüfung beendet");
}`,codeNote:e,task:`Lies den Starter und entscheide vorab, welche Ausgabezeilen bei temperatur = 30 erscheinen. Begründe anhand der Bedingung.`,starter:`fn main() {
    let temperatur = 30;
    if temperatur >= 28 {
        println!("Wasser mitnehmen");
    }
    println!("Prüfung beendet");
}`,solution:`fn main() {
    let temperatur = 30;
    if temperatur >= 28 { // wahr → Block läuft
        println!("Wasser mitnehmen");
    }
    println!("Prüfung beendet"); // läuft immer
}`,explanation:`30 >= 28 ist wahr, deshalb läuft der if-Block und "Wasser mitnehmen" erscheint. Die letzte Zeile steht außerhalb des Blocks und wird unabhängig von der Bedingung ausgeführt – bei 30 erscheinen also beide Zeilen. Wäre temperatur 20, fiele nur "Prüfung beendet" an.`,question:`Was passiert bei einer falschen if-Bedingung?`,choices:[`Das ganze Programm endet`,`Der zugehörige Block wird übersprungen`,`Der Block läuft zweimal`],answer:1,feedback:`Nur der if-Block wird übersprungen. Danach läuft das Programm weiter.`},{id:`alternative-else`,title:`Eine Alternative anbieten`,minutes:9,body:`Ein if kann mit else eine Alternative bekommen. Ist die Bedingung wahr, läuft der erste Block. Andernfalls läuft der zweite Block hinter else. Bei dieser einfachen Verzweigung wird genau einer der beiden Blöcke ausgeführt. Eine zusätzliche Bedingung ist hinter else nicht nötig, denn es deckt alle übrigen Fälle ab. Achte besonders auf den Grenzwert eines Vergleichs. Ob du > oder >= verwendest, verändert, welcher Weg genau an dieser Grenze gewählt wird.`,why:`Programme brauchen oft zwei klare Antworten, etwa verfügbar oder ausverkauft.`,code:`fn main() {
    let plaetze = 0;
    if plaetze > 0 {
        println!("Buchung möglich");
    } else {
        println!("Ausgebucht");
    }
}`,codeNote:e,task:`Verfolge die Verzweigung im Starter. Welcher Block läuft bei plaetze = 0, und was ändert sich bei plaetze = 1? Erkläre die Rolle des Grenzwerts.`,starter:`fn main() {
    let plaetze = 0;
    if plaetze > 0 {
        println!("Buchung möglich");
    } else {
        println!("Ausgebucht");
    }
}`,solution:`fn main() {
    let plaetze = 0;
    if plaetze > 0 { // falsch → else läuft
        println!("Buchung möglich");
    } else {
        println!("Ausgebucht"); // Erwartete Ausgabe bei 0
    }
}`,explanation:`Bei plaetze = 0 ist die Bedingung falsch, also läuft der else-Block und "Ausgebucht" erscheint. Bei 1 wäre die Bedingung wahr und "Buchung möglich" die einzige Ausgabe. Genau einer der beiden Blöcke wird ausgeführt. Ob man > oder >= schreibt, entscheidet nur an der Grenze – hier ist 0 eindeutig ausgebucht.`,question:`Wann läuft der else-Block?`,choices:[`Nach jedem if-Block zusätzlich`,`Nur bei einer Zahl größer als null`,`Wenn die if-Bedingung falsch ist`],answer:2,feedback:`else ist die Alternative für den Fall, dass die zugehörige Bedingung false ergibt.`},{id:`bedingungen-verbinden`,title:`Mehrere Regeln verbinden`,minutes:10,body:`Oft hängt eine Entscheidung von mehreren Bedingungen ab. Mit && verlangst du, dass beide Bedingungen wahr sind. Mit || reicht mindestens eine wahre Bedingung. Ein Ausrufezeichen vor einem Wahrheitswert kehrt ihn um: Aus true wird false und umgekehrt. Verwende sprechende Namen für die einzelnen Regeln, bevor du sie verbindest. Das macht eine Entscheidung leichter lesbar. Klammern helfen zusätzlich, wenn mehrere Verknüpfungen zusammenkommen; für den Anfang genügt eine einzige Verbindung.`,why:`Zugang, Rabatte und Warnungen hängen häufig von mehr als einer Voraussetzung ab.`,code:`fn main() {
    let hat_ticket = true;
    let ist_offen = true;
    if hat_ticket && ist_offen {
        println!("Willkommen");
    }
}`,codeNote:e,task:`Bewerte die Bedingung im Starter für hat_ticket = true, ist_offen = true und anschließend für false/true. Wann erscheint "Willkommen"?`,starter:`fn main() {
    let hat_ticket = true;
    let ist_offen = true;
    if hat_ticket && ist_offen {
        println!("Willkommen");
    }
}`,solution:`fn main() {
    let hat_ticket = true;
    let ist_offen = true;
    if hat_ticket && ist_offen { // wahr && wahr = wahr
        println!("Willkommen");
    }
}`,explanation:`&& verlangt, dass beide Seiten wahr sind. Mit true/true ist die Bedingung erfüllt und "Willkommen" erscheint. Sobald eine Seite false ist, wird der Block übersprungen; || würde dagegen schon bei einer wahren Seite genügen. Solche Verknüpfungen liest man am besten, indem man jede Teilbedingung einzeln bewertet.`,question:`Wann ist a && b wahr?`,choices:[`Wenn a und b beide wahr sind`,`Wenn nur a wahr ist`,`Wenn beide falsch sind`],answer:0,feedback:`&& bedeutet und: Beide Voraussetzungen müssen erfüllt sein.`},{id:`arrays-kennenlernen`,title:`Mehrere Werte zusammenhalten`,minutes:10,body:`Ein Array speichert mehrere Werte gleicher Art in einer festen Reihenfolge. Du schreibst die Werte in eckige Klammern und trennst sie durch Kommas. Mit einem Index greifst du auf einen einzelnen Eintrag zu. Wichtig: Der erste Eintrag hat den Index null, der zweite den Index eins. Die Länge eines Arrays steht fest. Greife nur auf vorhandene Positionen zu; ein Zugriff außerhalb des Arrays ist ein Fehler und kann das Programm abbrechen.`,why:`Feste kleine Sammlungen wie Wochentage oder drei Messwerte lassen sich übersichtlich gemeinsam speichern.`,code:`fn main() {
    let werte = [12, 15, 18];
    println!("Erster Wert: {}", werte[0]);
    println!("Anzahl: {}", werte.len());
}`,codeNote:`${e} .len() ist eine fertige Abfrage für die Anzahl der Elemente.`,task:`Zähle im Starter nach, welche Werte die beiden Ausgaben zeigen. Warum ist werte[0] der erste Eintrag und werte.len() gleich 3?`,starter:`fn main() {
    let werte = [12, 15, 18];
    println!("Erster Wert: {}", werte[0]);
    println!("Anzahl: {}", werte.len());
}`,solution:`fn main() {
    let werte = [12, 15, 18];
    println!("Erster Wert: {}", werte[0]); // 12, nicht 15
    println!("Anzahl: {}", werte.len()); // 3
}`,explanation:`Die Zählung beginnt bei 0, daher steht bei werte[0] der Wert 12. .len() liefert die feste Länge des Arrays, hier 3. Gültig sind die Indizes 0, 1 und 2; werte[3] läge außerhalb und wäre ein Fehler. Die Länge ändert sich nicht – im Gegensatz zu einem Vec, der wachsen kann.`,question:`Welcher Index bezeichnet das erste Element?`,choices:[`1`,`0`,`Die Länge des Arrays`],answer:1,feedback:`Arrays beginnen bei Index 0. Bei drei Einträgen sind 0, 1 und 2 gültig.`},{id:`for-wiederholen`,title:`Alle Einträge durchgehen`,minutes:10,body:`Eine for-Schleife führt denselben Block für mehrere Werte nacheinander aus. Hinter for steht ein frei gewählter Name für den aktuellen Wert, hinter in die Sammlung. Bei jedem Durchlauf erhält dieser Name den nächsten Eintrag. So musst du die Ausgabe nicht für jeden Index einzeln schreiben. Für Zahlenfolgen gibt es außerdem Bereiche: 1..4 liefert eins, zwei und drei, aber nicht vier. Beginne mit einem kleinen Array und verfolge die Durchläufe von Hand.`,why:`Listen können mit einer einzigen Anweisung vollständig verarbeitet werden, statt Code zu vervielfachen.`,code:`fn main() {
    let namen = ["Ada", "Mira", "Sam"];
    for name in namen {
        println!("Hallo {}", name);
    }
}`,codeNote:e,task:`Verfolge die Schleife im Starter und nenne die drei Ausgabezeilen in ihrer Reihenfolge. Welche Werte nimmt name in den einzelnen Durchläufen an?`,starter:`fn main() {
    let namen = ["Ada", "Mira", "Sam"];
    for name in namen {
        println!("Hallo {}", name);
    }
}`,solution:`fn main() {
    let namen = ["Ada", "Mira", "Sam"];
    for name in namen { // Ada, dann Mira, dann Sam
        println!("Hallo {}", name);
    }
}`,explanation:`Bei jedem Durchlauf erhält name den nächsten Eintrag des Arrays: zuerst Ada, dann Mira, dann Sam. Es gibt genau drei Durchläufe, weil das Array drei Elemente hat. Eine Bereichsschleife wie 1..4 würde dagegen 1, 2 und 3 liefern – die obere Grenze ist ausgeschlossen.`,question:`Welche Zahlen liefert 2..5?`,choices:[`2, 3, 4, 5`,`3, 4, 5`,`2, 3, 4`],answer:2,feedback:`Der Start gehört dazu, die obere Grenze nicht: 2, 3 und 4.`},{id:`eigene-funktion`,title:`Eine eigene Funktion`,minutes:12,body:`Bisher war fn main nur dein vorgegebenes Startgerüst. Jetzt definierst du erstmals selbst eine weitere Funktion. Eine Funktion bündelt Anweisungen unter einem Namen. Ihre Definition beginnt mit fn, gefolgt vom Namen, runden Klammern und dem Block. Ausgeführt wird sie erst durch einen Aufruf mit ihrem Namen und runden Klammern. main bleibt der Einstieg des Programms und kann deine Funktion mehrfach aufrufen. Dadurch erhält eine wiederkehrende Aufgabe einen klaren, verständlichen Namen.`,why:`Wiederkehrende Schritte lassen sich einmal formulieren und an mehreren Stellen zuverlässig verwenden.`,code:`fn begruessen() {
    println!("Willkommen");
}

fn main() {
    begruessen();
    begruessen();
}`,codeNote:`${e} Die eigene Funktion steht außerhalb von main in derselben Datei.`,task:`Lies den Starter und zähle, wie oft der Block in begruessen ausgeführt wird. Erkläre, was geschehen würde, wenn der Aufruf in main fehlte.`,starter:`fn begruessen() {
    println!("Willkommen");
}

fn main() {
    begruessen();
    begruessen();
}`,solution:`fn begruessen() {
    println!("Willkommen");
}

fn main() {
    begruessen(); // erster Durchlauf
    begruessen(); // zweiter Durchlauf → "Willkommen" erscheint zweimal
}`,explanation:`Die Definition legt fest, was die Funktion tut, führt es aber nicht selbst aus. Erst die beiden Aufrufe in main lassen den Block zweimal laufen. Fehlte ein Aufruf, erschiene "Willkommen" nur einmal; ohne jeden Aufruf gar nicht. main bleibt der Einstieg, auch wenn die Funktion darüber steht.`,question:`Was bewirkt, dass die selbst definierte Funktion begruessen ausgeführt wird?`,choices:[`Der Aufruf begruessen()`,`Allein ihre Definition`,`Der Dateiname`],answer:0,feedback:`Eine Funktion wird durch ihren Aufruf ausgeführt; die Definition allein startet sie nicht. Im Starter steht der Aufruf zweimal.`},{id:`parameter-rueckgabe`,title:`Werte hinein und heraus`,minutes:14,body:`Eine Funktion kann Werte entgegennehmen und ein Ergebnis zurückgeben. Die Eingaben heißen Parameter und stehen in den runden Klammern. Rust verlangt hier eine Typangabe: i32 bezeichnet eine vorzeichenbehaftete ganze Zahl. Hinter einem Pfeil steht der Typ des Ergebnisses. Der letzte Ausdruck im Funktionsblock wird ohne Semikolon als Ergebnis zurückgegeben. Beim Aufruf setzt du konkrete Werte ein. So bleibt die Rechnung dieselbe, während du sie mit unterschiedlichen Eingaben verwenden kannst.`,why:`Eine Berechnung lässt sich unabhängig von konkreten Ausgangswerten benennen und wiederverwenden.`,code:`fn doppelt(zahl: i32) -> i32 {
    zahl * 2
}

fn main() {
    let ergebnis = doppelt(4);
    println!("{}", ergebnis);
}`,codeNote:`${e} i32 ist hier der Zahlentyp für Parameter und Rückgabe.`,task:`Verfolge die Werte im Starter: Welchen Wert erhält ergebnis, und warum wird genau dieser ausgegeben? Erkläre das fehlende Semikolon.`,starter:`fn doppelt(zahl: i32) -> i32 {
    zahl * 2
}

fn main() {
    let ergebnis = doppelt(4);
    println!("{}", ergebnis);
}`,solution:`fn doppelt(zahl: i32) -> i32 {
    zahl * 2
}

fn main() {
    let ergebnis = doppelt(4); // zahl = 4 → 8
    println!("{}", ergebnis); // Erwartete Ausgabe: 8
}`,explanation:`Beim Aufruf doppelt(4) wird der Parameter zahl mit 4 belegt. Der letzte Ausdruck zahl * 2 ergibt 8 und wird ohne Semikolon als Ergebnis zurückgegeben; ergebnis speichert diese 8. Mit Semikolon wäre der Block eine Anweisung ohne Rückgabewert und passte nicht zur Angabe -> i32.`,question:`Welche Zeile gibt in doppelt den letzten Ausdruck zurück?`,choices:[`zahl * 2;`,`zahl * 2`,`println!("{}", zahl * 2);`],answer:1,feedback:`Ohne Semikolon liefert zahl * 2 den Wert des Funktionsblocks.`}]},{id:`core`,title:`Rust-Werte verstehen`,level:`Aufbau`,icon:`🧩`,description:`Texte besitzen und ausleihen, Sammlungen nutzen und fehlende oder fehlerhafte Ergebnisse behandeln.`,lessons:[{id:`string-und-textsicht`,title:`String und &str`,minutes:14,body:`Die bisherigen Texte in Anführungszeichen lassen sich als &str verwenden: eine geliehene Sicht auf Text. Ein String besitzt dagegen seinen Textspeicher und kann wachsen. String::from erzeugt einen solchen Wert aus einem Text. Mit push_str hängst du weiteren Text an; dafür muss die Variable veränderbar sein. Beide Formen lassen sich ausgeben. Du musst noch nicht alle Speicherregeln kennen: Unterscheide zunächst zwischen einem eigenen, erweiterbaren Text und einer Sicht auf vorhandenen Text.`,why:`Zusammengesetzte Nachrichten brauchen häufig einen String, während Funktionen Text oft nur lesen müssen.`,code:`fn main() {
    let gruss: &str = "Hallo";
    let mut nachricht = String::from(gruss);
    nachricht.push_str(", Ada");
    println!("{}", nachricht);
}`,codeNote:`${e} String und seine Methoden kommen aus der Standardbibliothek; kein Zusatzpaket ist nötig.`,task:`Lies den Starter und unterscheide die drei Werte: Was ist gruss, was entsteht durch String::from, und welchen Inhalt hat nachricht nach push_str? Warum ist mut nötig?`,starter:`fn main() {
    let gruss: &str = "Hallo";
    let mut nachricht = String::from(gruss);
    nachricht.push_str(", Ada");
    println!("{}", nachricht);
}`,solution:`fn main() {
    let gruss: &str = "Hallo"; // geliehene Sicht
    let mut nachricht = String::from(gruss); // eigener String
    nachricht.push_str(", Ada"); // nachricht = "Hallo, Ada"
    println!("{}", nachricht);
}`,explanation:`gruss ist eine geliehene Sicht auf den festen Text "Hallo". String::from(gruss) erzeugt davon einen eigenen, erweiterbaren String. push_str verändert genau diesen String und hängt ", Ada" an – deshalb muss nachricht mit mut angelegt sein. Der &str bleibt unverändert; er zeigt nur auf den ursprünglichen Text.`,question:`Welche Textform besitzt einen erweiterbaren Textspeicher?`,choices:[`bool`,`&str`,`String`],answer:2,feedback:`String besitzt seinen Text. &str ist eine geliehene Sicht auf Text.`},{id:`ownership-weitergeben`,title:`Ein Wert, ein Besitzer`,minutes:15,body:`Rust ordnet einem String einen Besitzer zu. Wenn du ihn einer anderen Variable zuweist, wandert der Besitz normalerweise dorthin. Das nennt man einen Move. Der alte Name darf danach nicht mehr auf den verschobenen String zugreifen. Sobald der neue Besitzer seinen Gültigkeitsbereich verlässt, wird der Speicher automatisch freigegeben. Du brauchst also keine eigene Aufräumanweisung. Einfache Zahlen verhalten sich anders: Sie werden bei solchen Zuweisungen kopiert. Betrachte zunächst bewusst nur den String.`,why:`Klare Besitzverhältnisse verhindern, dass mehrere Programmteile denselben Speicher versehentlich freigeben oder ungültig verwenden.`,code:`fn main() {
    let original = String::from("Notiz");
    let archiv = original;
    println!("{}", archiv);
}`,codeNote:`${e} Ein Zugriff auf original nach dem Move wäre ein Compilerfehler und ist deshalb nicht Teil des ausführbaren Beispiels.`,task:`Verfolge den Besitz im Starter. Wer besitzt den String vor und nach der Zuweisung, und warum ist die Ausgabe über archiv gültig? Was wäre, wenn du stattdessen original ausgeben würdest?`,starter:`fn main() {
    let original = String::from("Notiz");
    let archiv = original;
    println!("{}", archiv);
}`,solution:`fn main() {
    let original = String::from("Notiz");
    let archiv = original; // Move: archiv wird Besitzer
    println!("{}", archiv); // "Notiz"; original ist nicht mehr gültig
}`,explanation:`let archiv = original verschiebt den Besitz des Strings. Danach ist archiv der einzige gültige Name für diesen Speicher. Eine Ausgabe über original wäre ein Compilerfehler, weil Rust denselben Wert nicht zweimal besitzen lässt. Bei einfachen Zahlen würde kopiert; bei einem String nicht automatisch. Am Ende von main gibt archiv den Speicher frei, ohne dass du etwas schreibst.`,question:`Was geschieht bei let archiv = original mit einem String?`,choices:[`Der Besitz wird nach archiv verschoben`,`Beide Namen besitzen automatisch unabhängige Kopien`,`Der Text wird sofort gelöscht`],answer:0,feedback:`Die Zuweisung bewegt den String; eine unabhängige Kopie entsteht nicht automatisch.`},{id:`ownership-funktion-kopie`,title:`Besitz beim Funktionsaufruf`,minutes:15,body:`Auch eine Funktion kann den Besitz eines Strings übernehmen. Das passiert, wenn ihr Parameter den Typ String hat und du einen vorhandenen String übergibst. Die Funktion darf den Wert bearbeiten und anschließend zurückgeben. Der Aufrufer kann dieses Ergebnis unter einem Namen speichern. Manchmal brauchst du stattdessen zwei unabhängige Texte. Dann erstellt clone ausdrücklich eine Kopie. Kopieren kostet zusätzlichen Speicher und Arbeit; verwende es bewusst und nicht als automatische Antwort auf jede Fehlermeldung.`,why:`Du kannst erkennen, ob eine Funktion einen Wert verbraucht oder dir einen bearbeiteten Wert zurückgibt.`,code:`fn markieren(mut text: String) -> String {
    text.push_str("!");
    text
}

fn main() {
    let text = String::from("Hallo");
    let fertig = markieren(text);
    println!("{}", fertig);
}`,codeNote:`${e} mut am Parameter erlaubt der Funktion, ihren übernommenen String zu verändern.`,task:`Lies den Starter und verfolge den Weg des Strings: Wer besitzt text vor dem Aufruf, wer in der Funktion, und was speichert fertig? Erkläre, wann clone statt eines Moves nötig wäre.`,starter:`fn markieren(mut text: String) -> String {
    text.push_str("!");
    text
}

fn main() {
    let text = String::from("Hallo");
    let fertig = markieren(text);
    println!("{}", fertig);
}`,solution:`fn markieren(mut text: String) -> String {
    text.push_str("!"); // verändert den übernommenen String
    text // gibt ihn zurück
}

fn main() {
    let text = String::from("Hallo");
    let fertig = markieren(text); // Besitz wandert in die Funktion
    println!("{}", fertig); // "Hallo!"
}`,explanation:`Der Parameter vom Typ String übernimmt den Besitz; text in main danach weiter zu verwenden wäre ein Fehler. mut am Parameter erlaubt push_str. Die letzte Zeile text ohne Semikolon gibt den veränderten String zurück, den fertig speichert. Brauchst du auch den Originaltext weiter, ist original.clone() die ausdrückliche Kopie – dann besitzen beide Namen unabhängige Strings.`,question:`Wann ist clone hier sinnvoll?`,choices:[`Bei jedem Funktionsaufruf ohne Ausnahme`,`Wenn Original und bearbeitete Kopie beide gebraucht werden`,`Damit ein String zu einer Zahl wird`],answer:1,feedback:`Eine Kopie ist passend, wenn wirklich zwei unabhängige Werte benötigt werden.`},{id:`text-ausleihen`,title:`Lesen ohne Besitzwechsel`,minutes:15,body:`Wenn eine Funktion einen Text nur lesen soll, muss sie ihn nicht besitzen. Sie kann eine Referenz ausleihen. Ein Parameter vom Typ &str nimmt eine geliehene Textsicht entgegen. Mit & vor einem String leihst du dessen Text für den Aufruf aus. Danach bleibt der ursprüngliche String weiterhin benutzbar. Solche unveränderlichen Ausleihen dürfen gleichzeitig existieren, solange der Text dabei nicht verändert wird. Rust prüft diese Regeln beim Übersetzen, bevor dein Programm überhaupt startet.`,why:`Lesende Funktionen können vorhandene Texte verwenden, ohne unnötige Kopien oder Besitzwechsel zu verursachen.`,code:`fn anzeigen(text: &str) {
    println!("{}", text);
}

fn main() {
    let titel = String::from("Rust lernen");
    anzeigen(&titel);
    println!("Weiterhin da: {}", titel);
}`,codeNote:`${e} Rust wandelt &String beim Aufruf passend in eine &str-Textsicht um.`,task:`Lies den Starter und erkläre, warum titel nach dem Aufruf von anzeigen noch ausgegeben werden darf. Was bedeutet der Parameter &str und was &titel am Aufruf?`,starter:`fn anzeigen(text: &str) {
    println!("{}", text);
}

fn main() {
    let titel = String::from("Rust lernen");
    anzeigen(&titel);
    println!("Weiterhin da: {}", titel);
}`,solution:`fn anzeigen(text: &str) {
    println!("{}", text); // nur lesen
}

fn main() {
    let titel = String::from("Rust lernen");
    anzeigen(&titel); // Ausleihe, kein Besitzwechsel
    println!("Weiterhin da: {}", titel); // titel bleibt gültig
}`,explanation:`text: &str ist eine geliehene Textsicht; die Funktion übernimmt keinen Besitz. Mit &titel wird der String nur für die Dauer des Aufrufs ausgeliehen. Danach gehört er weiterhin titel, deshalb ist die zweite Ausgabe gültig. Rust prüft diese Regeln beim Übersetzen – eine gleichzeitige verändernde Ausleihe desselben Werts wäre nicht erlaubt.`,question:`Was bedeutet der Parameter text: &str hier?`,choices:[`Die Funktion löscht den Text`,`Die Funktion erhält immer eine neue Kopie`,`Die Funktion leiht eine Textsicht zum Lesen`],answer:2,feedback:`&str ermöglicht hier lesenden Zugriff ohne Übertragung des String-Besitzes.`},{id:`veraenderbar-ausleihen`,title:`Geliehene Werte verändern`,minutes:16,body:`Eine Funktion kann einen vorhandenen Wert auch verändern, ohne ihn zu übernehmen. Dafür erhält sie eine veränderbare Referenz, hier &mut String. Beim Aufruf schreibst du ebenfalls &mut; die ursprüngliche Variable muss mit mut angelegt sein. Während diese veränderbare Ausleihe aktiv genutzt wird, darf keine konkurrierende Ausleihe desselben Werts genutzt werden. Das verhindert widersprüchliche Zugriffe. Nach dem Aufruf kannst du den String wieder selbst verwenden und siehst die Änderung direkt am ursprünglichen Wert.`,why:`Hilfsfunktionen können vorhandene Daten gezielt bearbeiten, ohne neue Werte hin und her zu kopieren.`,code:`fn betonen(text: &mut String) {
    text.push_str("!");
}

fn main() {
    let mut gruss = String::from("Hallo");
    betonen(&mut gruss);
    println!("{}", gruss);
}`,codeNote:e,task:`Verfolge im Starter, welche Ausleihe den String verändert. Warum sind sowohl mut bei gruss als auch &mut beim Aufruf nötig, und was steht danach in gruss?`,starter:`fn betonen(text: &mut String) {
    text.push_str("!");
}

fn main() {
    let mut gruss = String::from("Hallo");
    betonen(&mut gruss);
    println!("{}", gruss);
}`,solution:`fn betonen(text: &mut String) {
    text.push_str("!"); // verändert den geliehenen String
}

fn main() {
    let mut gruss = String::from("Hallo");
    betonen(&mut gruss); // exklusive, veränderbare Ausleihe
    println!("{}", gruss); // "Hallo!"
}`,explanation:`&mut String ist eine veränderbare Ausleihe; gruss muss dafür mit mut angelegt sein. Während die Ausleihe aktiv ist, darf keine zweite Ausleihe desselben Werts genutzt werden – das verhindert widersprüchliche Zugriffe. push_str verändert den ursprünglichen String direkt, ohne einen neuen Wert zurückzugeben. Nach dem Aufruf steht in gruss "Hallo!".`,question:`Welche Übergabe erlaubt der Funktion, den ursprünglichen String zu verändern?`,choices:[`&mut gruss`,`&gruss`,`gruss.clone()`],answer:0,feedback:`&mut gruss leiht den vorhandenen String exklusiv zum Verändern aus.`},{id:`vec-wachsen-lassen`,title:`Wachsende Listen mit Vec`,minutes:14,body:`Ein Array hat eine feste Länge; ein Vec kann dagegen wachsen. Mit vec! erzeugst du bequem eine Liste aus Startwerten. push fügt einen Eintrag am Ende hinzu, wenn die Variable veränderbar ist. Alle Elemente haben denselben Typ. Eine Schleife über &liste leiht die Sammlung aus, statt sie zu verbrauchen. So kannst du danach weiterhin ihre Länge abfragen oder weitere Einträge ergänzen. Beginne mit einer kurzen Einkaufsliste und erweitere sie um einen Eintrag.`,why:`Einkaufslisten und gesammelte Messwerte haben meist keine vorher feststehende Anzahl von Einträgen.`,code:`fn main() {
    let mut liste = vec!["Brot", "Milch"];
    liste.push("Äpfel");
    for eintrag in &liste {
        println!("{}", eintrag);
    }
    println!("Anzahl: {}", liste.len());
}`,codeNote:`${e} vec! ist eine fertige Erzeugungshilfe aus der Standardbibliothek.`,task:`Zähle im Starter die Ausgaben und erkläre, warum am Ende "Anzahl: 3" steht. Was bewirkt &liste in der Schleife im Vergleich zu liste?`,starter:`fn main() {
    let mut liste = vec!["Brot", "Milch"];
    liste.push("Äpfel");
    for eintrag in &liste {
        println!("{}", eintrag);
    }
    println!("Anzahl: {}", liste.len());
}`,solution:`fn main() {
    let mut liste = vec!["Brot", "Milch"];
    liste.push("Äpfel"); // liste wächst auf drei Einträge
    for eintrag in &liste { // nur ausgeliehen
        println!("{}", eintrag); // Brot / Milch / Äpfel
    }
    println!("Anzahl: {}", liste.len()); // 3
}`,explanation:`vec! startet mit zwei Einträgen, push ergänzt Äpfel – der Vec wächst also auf drei. Die Schleife über &liste leiht die Sammlung nur aus; eine Schleife über liste würde sie verbrauchen. Deshalb ist liste.len() danach noch aufrufbar und liefert 3. Alle Elemente haben denselben Typ, hier &str.`,question:`Was unterscheidet Vec hier von einem Array?`,choices:[`Vec darf nur Texte enthalten`,`Vec kann seine Länge verändern`,`Vec beginnt beim Index 1`],answer:1,feedback:`Ein Vec kann durch push wachsen; die Länge eines Arrays ist fest.`},{id:`option-fehlende-werte`,title:`Ein Wert kann fehlen`,minutes:16,body:`Nicht jede Suche findet einen Wert. Rust beschreibt das ausdrücklich mit Option: Some enthält einen vorhandenen Wert, None bedeutet kein Wert. Die Methode get einer Liste liefert eine solche Option, statt bei einem ungültigen Index direkt abzubrechen. Mit match unterscheidest du die beiden Fälle. Jeder Zweig beschreibt, was für sein Muster passieren soll. Im Some-Zweig bekommt der gefundene Wert einen Namen. Dadurch musst du auch den fehlenden Fall bewusst behandeln.`,why:`Leere Listen und fehlende Suchergebnisse werden zu erwartbaren Situationen statt überraschenden Programmabbrüchen.`,code:`fn main() {
    let namen = vec!["Ada"];
    match namen.get(1) {
        Some(name) => println!("Gefunden: {}", name),
        None => println!("Kein Eintrag"),
    }
}`,codeNote:`${e} => trennt bei match das Muster von der zugehörigen Aktion.`,task:`Lies den Starter und entscheide, welcher match-Zweig läuft. Welchen Wert liefert namen.get(1), und warum ist der None-Zweig hier wichtig?`,starter:`fn main() {
    let namen = vec!["Ada"];
    match namen.get(1) {
        Some(name) => println!("Gefunden: {}", name),
        None => println!("Kein Eintrag"),
    }
}`,solution:`fn main() {
    let namen = vec!["Ada"];
    match namen.get(1) { // None: es gibt nur Index 0
        Some(name) => println!("Gefunden: {}", name),
        None => println!("Kein Eintrag"), // Erwartete Ausgabe
    }
}`,explanation:`Die Liste hat genau einen Eintrag an Index 0. get(1) findet nichts und liefert None – das Programm bricht nicht ab. match zwingt dich, beide Fälle zu behandeln: Some(name) für einen vorhandenen Wert, None für das Fehlen. Mit get(0) bekäme name den Wert Ada und der erste Zweig liefe.`,question:`Wofür steht None?`,choices:[`Für eine leere Zeichenkette als vorhandenen Wert`,`Für die Zahl null`,`Für das Fehlen eines Werts`],answer:2,feedback:`None enthält keinen Wert; ein vorhandener leerer Text wäre dagegen Some("").`},{id:`result-fehler-behandeln`,title:`Erfolg oder Fehler`,minutes:16,body:`Manche Operationen können scheitern und liefern dafür einen Grund. Result unterscheidet Ok für Erfolg und Err für einen Fehler. Beim Umwandeln von Text in eine Zahl kann beispielsweise ein Buchstabe stören. Die Schreibweise parse::<i32>() legt fest, welche Zahlenart entstehen soll. Mit match behandelst du Erfolg und Fehler getrennt. Anders als bei Option interessiert hier nicht nur, ob ein Wert fehlt, sondern auch, dass eine Operation fehlgeschlagen ist und warum.`,why:`Ungültige Eingaben lassen sich verständlich melden, statt ein Programm mit unwrap abbrechen zu lassen.`,code:`fn main() {
    let eingabe = "12";
    match eingabe.parse::<i32>() {
        Ok(zahl) => println!("Doppelt: {}", zahl * 2),
        Err(fehler) => println!("Keine gültige Zahl: {}", fehler),
    }
}`,codeNote:`${e} Die Typauswahl zwischen ::< und > wird hier nur für die fertige parse-Methode verwendet.`,task:`Verfolge im Starter, welchen Wert parse::<i32>() liefert und welcher Zweig läuft. Worin unterscheidet sich Result hier von Option?`,starter:`fn main() {
    let eingabe = "12";
    match eingabe.parse::<i32>() {
        Ok(zahl) => println!("Doppelt: {}", zahl * 2),
        Err(fehler) => println!("Keine gültige Zahl: {}", fehler),
    }
}`,solution:`fn main() {
    let eingabe = "12";
    match eingabe.parse::<i32>() { // Ok(12)
        Ok(zahl) => println!("Doppelt: {}", zahl * 2), // 24
        Err(fehler) => println!("Keine gültige Zahl: {}", fehler),
    }
}`,explanation:`Bei "12" liefert parse::<i32>() ein Ok mit dem Wert 12; der Ok-Zweig rechnet 12 * 2 und zeigt 24. Bei "zwölf" wäre der Wert ein Err mit einem ParseIntError, den der zweite Zweig ausgeben könnte. Anders als Option trägt Result im Fehlerfall eine Ursache – deshalb eignet es sich für Operationen, die scheitern können.`,question:`Welche Varianten gehören zu Result?`,choices:[`Ok und Err`,`Some und None`,`true und false`],answer:0,feedback:`Result beschreibt mit Ok einen Erfolg und mit Err einen Fehler.`}]},{id:`runtime`,title:`Programme zusammensetzen`,level:`Praxis`,icon:`⚙️`,description:`Eigene Datenmodelle, Module, Tests und kontrollierte Ein- und Ausgabe mit der Standardbibliothek.`,lessons:[{id:`struct-daten-gruppieren`,title:`Zusammengehörige Daten`,minutes:16,body:`Ein struct beschreibt einen eigenen Datentyp mit benannten Feldern. Statt einen Titel und eine Minutenanzahl lose nebeneinander zu verwalten, fasst du sie als Aufgabe zusammen. In der Definition stehen die Feldnamen und ihre Typen. Beim Erzeugen eines konkreten Werts gibst du die Feldwerte an. Mit einem Punkt greifst du anschließend auf ein Feld zu. Der Typname beginnt üblicherweise groß. Ein solches Modell macht sichtbar, welche Informationen gemeinsam zu einem Gegenstand gehören.`,why:`Benannte Felder verhindern Verwechslungen und halten Informationen eines fachlichen Gegenstands zusammen.`,code:`struct Aufgabe {
    titel: String,
    minuten: u32,
}

fn main() {
    let aufgabe = Aufgabe {
        titel: String::from("Lesen"),
        minuten: 15,
    };
    println!("{}: {} Minuten", aufgabe.titel, aufgabe.minuten);
}`,codeNote:`${e} u32 ist eine ganze Zahl ohne negatives Vorzeichen.`,task:`Lies den Starter und benenne die Felder des struct samt ihren Typen. Welche Werte trägt aufgabe, und wie greifst du an das Minutenfeld zu?`,starter:`struct Aufgabe {
    titel: String,
    minuten: u32,
}

fn main() {
    let aufgabe = Aufgabe {
        titel: String::from("Lesen"),
        minuten: 15,
    };
    println!("{}: {} Minuten", aufgabe.titel, aufgabe.minuten);
}`,solution:`struct Aufgabe {
    titel: String,
    minuten: u32,
}

fn main() {
    let aufgabe = Aufgabe {
        titel: String::from("Lesen"),
        minuten: 15,
    };
    println!("{}: {} Minuten", aufgabe.titel, aufgabe.minuten); // Lesen: 15 Minuten
}`,explanation:`Der struct beschreibt den Typ Aufgabe mit den Feldern titel: String und minuten: u32. Der konkrete Wert aufgabe enthält "Lesen" und 15. Mit aufgabe.titel und aufgabe.minuten liest du die Felder; der Punkt verbindet den Wert mit dem Feldnamen. Ein falscher Feldname wäre ein Compilerfehler – genau das macht das Modell robust.`,question:`Wie liest du das Feld minuten einer Variable aufgabe?`,choices:[`aufgabe[ minuten ]`,`aufgabe.minuten`,`minuten::aufgabe`],answer:1,feedback:`Der Punkt verbindet den konkreten Wert mit seinem Feldnamen.`},{id:`enum-zustaende`,title:`Eindeutige Zustände`,minutes:16,body:`Ein enum beschreibt mehrere mögliche Varianten eines Werts. Eine Aufgabe kann beispielsweise offen oder erledigt sein. Anders als beliebiger Text erlaubt dieser Typ nur die ausdrücklich definierten Varianten. Mit match behandelst du jede Möglichkeit. Wenn du später eine weitere Variante ergänzt, zeigt der Compiler unvollständige Fallunterscheidungen an. Option und Result aus den vorherigen Lektionen folgen demselben Grundgedanken. Für den Einstieg definierst du jetzt einen eigenen Zustand mit genau zwei einfachen Varianten.`,why:`Ein begrenzter Satz gültiger Zustände verhindert Tippfehler und unklare Kombinationen mehrerer bool-Werte.`,code:`enum Status {
    Offen,
    Erledigt,
}

fn main() {
    let zustaende = [Status::Offen, Status::Erledigt];
    for status in zustaende {
        match status {
            Status::Offen => println!("Noch zu tun"),
            Status::Erledigt => println!("Fertig"),
        }
    }
}`,codeNote:e,task:`Verfolge die Schleife im Starter. Welche Varianten nimmt status an, und welche Ausgabe gehört zu welcher? Warum meldet der Compiler etwas, wenn eine Variante fehlt?`,starter:`enum Status {
    Offen,
    Erledigt,
}

fn main() {
    let zustaende = [Status::Offen, Status::Erledigt];
    for status in zustaende {
        match status {
            Status::Offen => println!("Noch zu tun"),
            Status::Erledigt => println!("Fertig"),
        }
    }
}`,solution:`enum Status {
    Offen,
    Erledigt,
}

fn main() {
    let zustaende = [Status::Offen, Status::Erledigt];
    for status in zustaende { // Offen, dann Erledigt
        match status {
            Status::Offen => println!("Noch zu tun"),
            Status::Erledigt => println!("Fertig"),
        }
    }
}`,explanation:`Das Array enthält genau die zwei definierten Varianten. Bei jedem Durchlauf trägt status eine davon und der passende Zweig läuft: Offen → "Noch zu tun", Erledigt → "Fertig". Würdest du eine dritte Variante ergänzen, aber den match nicht erweitern, meldet der Compiler einen unvollständigen Fall. Das ist der Vorteil gegenüber einem frei eingegebenen Statustext.`,question:`Welchen Vorteil bietet dieses enum gegenüber einem frei eingegebenen Statustext?`,choices:[`Es speichert automatisch Dateien`,`Es verhindert jede Art von Programmfehler`,`Es begrenzt den Wert auf definierte Varianten`],answer:2,feedback:`Der Typ erlaubt nur seine definierten Varianten; beliebige Schreibweisen sind keine gültigen Statuswerte.`},{id:`impl-methoden`,title:`Verhalten bei den Daten`,minutes:16,body:`Mit einem impl-Block definierst du Verhalten für einen eigenen Typ. Eine Methode ist eine Funktion, die du über einen konkreten Wert aufrufst. Ihr erster Parameter beschreibt den Zugriff auf diesen Wert: &self liest ihn geliehen, &mut self darf ihn verändern. self bezeichnet innerhalb der Methode den aktuellen Wert. Du kennst den Punktaufruf bereits von push_str. Jetzt baust du selbst eine kleine Methode, die einen Zähler erhöht und seine Änderung an einer Stelle bündelt.`,why:`Regeln für einen Datentyp bleiben nahe an seinen Feldern und müssen nicht überall neu geschrieben werden.`,code:`struct Zaehler { wert: u32 }

impl Zaehler {
    fn erhoehen(&mut self) {
        self.wert += 1;
    }
}

fn main() {
    let mut zaehler = Zaehler { wert: 0 };
    zaehler.erhoehen();
    println!("{}", zaehler.wert);
}`,codeNote:`${e} += 1 ist die Kurzform für die Addition von 1 mit anschließender Zuweisung.`,task:`Lies den Starter und verfolge den Aufruf zaehler.erhoehen(). Wer wird durch &mut self verändert, und welchen Wert hat zaehler.wert danach? Warum ist die Variable mit mut angelegt?`,starter:`struct Zaehler { wert: u32 }

impl Zaehler {
    fn erhoehen(&mut self) {
        self.wert += 1;
    }
}

fn main() {
    let mut zaehler = Zaehler { wert: 0 };
    zaehler.erhoehen();
    println!("{}", zaehler.wert);
}`,solution:`struct Zaehler { wert: u32 }

impl Zaehler {
    fn erhoehen(&mut self) {
        self.wert += 1; // 0 → 1
    }
}

fn main() {
    let mut zaehler = Zaehler { wert: 0 };
    zaehler.erhoehen(); // verändert das Original
    println!("{}", zaehler.wert); // 1
}`,explanation:`self steht für den konkreten Zaehler, auf dem die Methode aufgerufen wird. &mut self ist eine veränderbare Ausleihe dieses Werts, deshalb darf die Methode self.wert += 1 schreiben. Der Aufruf verändert das Original – danach ist wert gleich 1. Ohne mut bei zaehler wäre die veränderbare Ausleihe nicht erlaubt.`,question:`Welcher Parameter erlaubt eine Änderung am aktuellen Wert?`,choices:[`&mut self`,`&self`,`Kein Parameter`],answer:0,feedback:`&mut self steht für eine veränderbare Ausleihe des Werts, auf dem die Methode aufgerufen wird.`},{id:`module-grenzen`,title:`Code in Module ordnen`,minutes:15,body:`Ein Modul gruppiert zusammengehörigen Code unter einem Namen. Mit mod legst du es an; innerhalb dieses Bereichs können Funktionen stehen. Standardmäßig bleiben Details eines Moduls nach außen verborgen. pub macht eine ausgewählte Funktion zugänglich. Der Aufruf verwendet den Modulnamen und zwei Doppelpunkte. So kannst du eine kleine öffentliche Schnittstelle anbieten und Hilfsfunktionen intern halten. Für den Einstieg steht alles in einer Datei; größere Projekte können Module später auf eigene Dateien verteilen.`,why:`Module schaffen klare Zuständigkeiten und begrenzen, welche Details andere Programmteile kennen müssen.`,code:`mod preise {
    pub fn gesamt(einzel: i32, anzahl: i32) -> i32 {
        einzel * anzahl
    }
}

fn main() {
    println!("{}", preise::gesamt(4, 3));
}`,codeNote:`${e} Das Inline-Modul benötigt keine zusätzliche Datei. Bei mod preise; würde Rust stattdessen eine Moduldatei erwarten.`,task:`Lies den Starter und erkläre den Aufruf preise::gesamt(4, 3). Was bewirkt pub, und was geschähe ohne dieses Wort? Welchen Wert liefert der Aufruf?`,starter:`mod preise {
    pub fn gesamt(einzel: i32, anzahl: i32) -> i32 {
        einzel * anzahl
    }
}

fn main() {
    println!("{}", preise::gesamt(4, 3));
}`,solution:`mod preise {
    pub fn gesamt(einzel: i32, anzahl: i32) -> i32 {
        einzel * anzahl
    }
}

fn main() {
    println!("{}", preise::gesamt(4, 3)); // 4 * 3 = 12
}`,explanation:`Das Inline-Modul preise bündelt die Funktion. pub macht gesamt außerhalb des Moduls sichtbar; der doppelte Doppelpunkt ist der Pfad zum Aufruf. Ohne pub wäre der Aufruf aus main ein Compilerfehler, obwohl die Funktion existiert. main sieht nur die öffentliche Schnittstelle, nicht die interne Rechnung – die ergibt 12.`,question:`Was bewirkt pub an dieser Funktion?`,choices:[`Es führt sie automatisch aus`,`Es macht sie außerhalb ihres Moduls zugänglich`,`Es kopiert sie in main`],answer:1,feedback:`pub macht die Funktion sichtbar; aufgerufen wird sie weiterhin ausdrücklich über ihren Pfad.`},{id:`cargo-tests`,title:`Verhalten mit Tests prüfen`,minutes:18,body:`Cargo verwaltet Rust-Projekte und führt auch Tests aus. Eine Funktion mit #[test] wird beim Testlauf ausgeführt. Mit assert_eq! vergleichst du ein tatsächliches Ergebnis mit dem erwarteten Wert. Weichen beide ab, schlägt der Test fehl. Der Test dokumentiert damit eine konkrete Erwartung, nicht nur eine Beispielausgabe. Ein mit #[cfg(test)] markiertes Modul gehört nur zum Testaufbau. Prüfe insbesondere Grenzen deiner Regeln, etwa genau den Punktestand, ab dem eine Prüfung bestanden sein soll.`,why:`Automatische Prüfungen erkennen unbeabsichtigte Verhaltensänderungen schneller als wiederholtes manuelles Ausprobieren.`,code:`fn bestanden(punkte: u32) -> bool {
    punkte >= 10
}

fn main() {
    println!("{}", bestanden(10));
}

#[cfg(test)]
mod tests {
    use super::bestanden;

    #[test]
    fn grenze_zaehlt_mit() {
        assert_eq!(bestanden(10), true);
        assert_eq!(bestanden(9), false);
    }
}`,codeNote:`Die gesamte Datei ist src/main.rs. Lege lokal mit cargo new lernprojekt ein Projekt an, wechsle hinein und ersetze dessen main.rs. cargo run startet main; cargo test führt die Tests aus. Rust und Cargo sind erforderlich, eine Browser-Ausführung findet nicht automatisch statt.`,task:`Lies den Starter und sage vorher, ob die Prüfung bestehen würde. Welche zwei Erwartungen hält der Test fest, und warum ist gerade der Wert 10 entscheidend?`,starter:`fn bestanden(punkte: u32) -> bool {
    punkte >= 10
}

fn main() {
    println!("{}", bestanden(10));
}

#[cfg(test)]
mod tests {
    use super::bestanden;

    #[test]
    fn grenze_zaehlt_mit() {
        assert_eq!(bestanden(10), true);
        assert_eq!(bestanden(9), false);
    }
}`,solution:`fn bestanden(punkte: u32) -> bool {
    punkte >= 10
}

fn main() {
    println!("{}", bestanden(10));
}

#[cfg(test)]
mod tests {
    use super::bestanden;

    #[test]
    fn grenze_zaehlt_mit() {
        assert_eq!(bestanden(10), true); // Grenze eingeschlossen
        assert_eq!(bestanden(9), false); // knapp darunter
    }
}`,explanation:`bestanden(10) liefert true, bestanden(9) false – beide assert_eq!-Prüfungen stimmen. Der Test hält die Grenze fest: Würde jemand >= durch > ersetzen, schlüge genau die Prüfung mit 10 fehl. Ein Test macht eine Erwartung überprüfbar, statt nur ein Beispiel auszugeben; use super holt die Funktion aus dem übergeordneten Modul.`,question:`Welcher Befehl führt die mit #[test] markierten Funktionen aus?`,choices:[`cargo new`,`cargo run`,`cargo test`],answer:2,feedback:`cargo test baut den Testlauf und führt die markierten Tests aus.`},{id:`eingaben-validieren`,title:`Eingaben an der Grenze prüfen`,minutes:17,body:`Externe Eingaben sind zunächst Text und können Leerzeichen oder ungültige Zeichen enthalten. Trenne deshalb die Umwandlung von der späteren Verarbeitung. trim entfernt äußere Leerzeichen aus der geliehenen Textsicht. Danach versucht parse, einen passenden Zahlenwert zu erzeugen. Eine zusätzliche Regel kann fachlich ungültige Zahlen ablehnen, obwohl die Umwandlung technisch geklappt hat. Unsere Funktion liefert bei Erfolg die erlaubte Anzahl und andernfalls einen verständlichen Fehlertext. So bleibt die aufrufende Stelle übersichtlich.`,why:`Eine klare Eingabegrenze verhindert, dass ungültige Daten tief im Programm weiterverarbeitet werden.`,code:`fn anzahl(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() {
        Ok(zahl) if zahl > 0 => Ok(zahl),
        Ok(_) => Err("Anzahl muss positiv sein"),
        Err(_) => Err("Bitte eine ganze positive Zahl eingeben"),
    }
}

fn main() {
    println!("{:?}", anzahl(" 3 "));
}`,codeNote:`${e} Die Eingabe ist hier fest im Code, keine Terminal-Abfrage. {:?} zeigt Result zur Kontrolle an; if im match-Zweig ist eine zusätzliche Bedingung.`,task:`Verfolge im Starter den Weg der Eingabe " 3 ": Welcher Zweig läuft und warum? Erkläre den Unterschied zwischen trim, parse und der fachlichen Regel.`,starter:`fn anzahl(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() {
        Ok(zahl) if zahl > 0 => Ok(zahl),
        Ok(_) => Err("Anzahl muss positiv sein"),
        Err(_) => Err("Bitte eine ganze positive Zahl eingeben"),
    }
}

fn main() {
    println!("{:?}", anzahl(" 3 "));
}`,solution:`fn anzahl(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() { // " 3 " → "3" → Ok(3)
        Ok(zahl) if zahl > 0 => Ok(zahl), // 3 > 0 → Ok(3)
        Ok(_) => Err("Anzahl muss positiv sein"),
        Err(_) => Err("Bitte eine ganze positive Zahl eingeben"),
    }
}

fn main() {
    println!("{:?}", anzahl(" 3 ")); // Ok(3)
}`,explanation:`trim entfernt die äußeren Leerzeichen, parse erzeugt daraus die Zahl 3. Der Zusatz if zahl > 0 prüft die fachliche Regel; beides stimmt, daher ist das Ergebnis Ok(3). Bei "0" wäre die Umwandlung erfolgreich, aber die Regel verletzt – dann liefe der zweite Zweig. Bei "x" scheitert schon parse. {:?} macht den Result-Wert zur Kontrolle sichtbar.`,question:`Warum reicht erfolgreiches parse allein nicht immer aus?`,choices:[`Eine lesbare Zahl kann die fachliche Regel verletzen`,`parse liefert niemals Zahlen`,`trim verändert jede Zahl in null`],answer:0,feedback:`Technische Umwandlung und fachliche Gültigkeit sind unterschiedliche Prüfungen.`},{id:`datei-lesen`,title:`Eine Datei kontrolliert lesen`,minutes:18,body:`Bisher lagen alle Werte direkt im Programm. Mit std::fs kannst du Text aus einer Datei lesen. read_to_string liefert einen String im Erfolgsfall und einen Fehler, wenn beispielsweise die Datei fehlt oder ihr Inhalt kein gültiger UTF-8-Text ist. Behandle beide Fälle mit match. Relative Pfade beziehen sich auf das aktuelle Arbeitsverzeichnis des gestarteten Programms. Deshalb gehört zur Benutzung auch eine klare Erklärung, wo die Datei liegen soll und wie das Programm gestartet wird.`,why:`Programme können vorhandene Notizen oder Konfigurationsdaten einlesen und fehlende Dateien verständlich melden.`,code:`use std::fs;

fn main() {
    match fs::read_to_string("notiz.txt") {
        Ok(text) => println!("{}", text),
        Err(fehler) => eprintln!("Datei nicht lesbar: {}", fehler),
    }
}`,codeNote:`${e} Lege für den Erfolgsfall notiz.txt im Projektordner an und starte cargo run dort. Ohne Datei zeigt das Beispiel den Fehlerfall. eprintln! schreibt auf die Fehlerausgabe.`,task:`Lies den Starter und erkläre die beiden Zweige. Wovon hängt es ab, welcher läuft, und warum bleibt der Err-Zweig nötig, auch wenn die Datei meist vorhanden ist?`,starter:`use std::fs;

fn main() {
    match fs::read_to_string("notiz.txt") {
        Ok(text) => println!("{}", text),
        Err(fehler) => eprintln!("Datei nicht lesbar: {}", fehler),
    }
}`,solution:`use std::fs;

fn main() {
    match fs::read_to_string("notiz.txt") {
        Ok(text) => println!("{}", text), // Inhalt der Datei
        Err(fehler) => eprintln!("Datei nicht lesbar: {}", fehler), // z. B. fehlt sie
    }
}`,explanation:`fs::read_to_string liefert ein Result<String, io::Error>. Bei einer vorhandenen, gültigen Datei läuft Ok und der Inhalt erscheint; sonst läuft Err und eprintln! meldet den Grund. Der Pfad notiz.txt wird vom aktuellen Arbeitsverzeichnis aus gelesen, nicht vom Quellcodeordner. Der Fehlerzweig ist keine Formalität: eine fehlende oder ungültig kodierte Datei ist ein ganz normaler Fall.`,question:`Worauf bezieht sich der relative Pfad notiz.txt?`,choices:[`Immer auf den Ordner src`,`Auf das aktuelle Arbeitsverzeichnis des Programms`,`Immer auf den Download-Ordner`],answer:1,feedback:`Relative Dateipfade werden vom Arbeitsverzeichnis aus aufgelöst, nicht automatisch vom Quellcodeordner.`},{id:`fehler-weiterreichen`,title:`Fehler mit ? weitergeben`,minutes:18,body:`Eine Hilfsfunktion muss einen Fehler nicht immer selbst ausgeben. Sie kann ihn an ihren Aufrufer weiterreichen. Der Operator ? nimmt bei Ok den enthaltenen Wert heraus und beendet die aktuelle Funktion bei Err mit einem passenden Fehler. Dafür braucht die Funktion einen geeigneten Result-Rückgabetyp. Die äußere Stelle entscheidet dann über die Meldung. So bleibt die eigentliche Verarbeitung lesbar, während die Verantwortung für die Benutzerausgabe an einer klar erkennbaren Stelle liegt.`,why:`Mehrere fehleranfällige Schritte lassen sich kombinieren, ohne jede Funktion mit Ausgabelogik zu vermischen.`,code:`use std::{fs, io};

fn erste_zeile(pfad: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(pfad)?;
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match erste_zeile("notiz.txt") {
        Ok(zeile) => println!("{}", zeile),
        Err(fehler) => eprintln!("Lesen fehlgeschlagen: {}", fehler),
    }
}`,codeNote:`${e} notiz.txt wird relativ zum Arbeitsverzeichnis gelesen. lines().next() liefert die erste Zeile als Option; unwrap_or("") verwendet bei leerer Datei einen sicheren Ersatzwert.`,task:`Verfolge im Starter, was ? bei einem Lesefehler tut und was bei Erfolg geschieht. Wer entscheidet über die Meldung, und was liefert lines().next().unwrap_or("")?`,starter:`use std::{fs, io};

fn erste_zeile(pfad: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(pfad)?;
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match erste_zeile("notiz.txt") {
        Ok(zeile) => println!("{}", zeile),
        Err(fehler) => eprintln!("Lesen fehlgeschlagen: {}", fehler),
    }
}`,solution:`use std::{fs, io};

fn erste_zeile(pfad: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(pfad)?; // bei Err: sofort zurück
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match erste_zeile("notiz.txt") { // Ok(zeile) oder Err(fehler)
        Ok(zeile) => println!("{}", zeile),
        Err(fehler) => eprintln!("Lesen fehlgeschlagen: {}", fehler),
    }
}`,explanation:`Bei Ok(text) holt ? den String heraus und die Funktion arbeitet weiter. Bei Err beendet ? erste_zeile sofort und reicht den Fehler an main – dort entsteht die Meldung. lines().next() liefert die erste Zeile als Option; unwrap_or("") ersetzt das Fehlen durch einen leeren Text. Die Hilfsfunktion mischt also keine Ausgabe in die Verarbeitung.`,question:`Was bewirkt ? bei einem Err in diesem Beispiel?`,choices:[`Es ignoriert den Fehler`,`Es wiederholt den Dateizugriff automatisch`,`Es gibt den Fehler aus der aktuellen Funktion zurück`],answer:2,feedback:`? reicht den Fehler weiter. Eine Wiederholung oder Ausgabe passiert dadurch nicht automatisch.`}]},{id:`professional`,title:`Bewusst weiterentwickeln`,level:`Vertiefung`,icon:`🛠️`,description:`Gemeinsame Fähigkeiten, gültige Referenzen, überprüfte Änderungen und ein kleines Abschlussprojekt.`,lessons:[{id:`traits-generische-grenzen`,title:`Gemeinsame Fähigkeiten beschreiben`,minutes:20,body:`Ein Trait beschreibt eine Fähigkeit, die unterschiedliche Typen bereitstellen können. Seine Methodensignaturen bilden eine Vereinbarung. Mit impl Traitname for Typname erfüllst du diese Vereinbarung für einen konkreten Typ. Eine generische Funktion verwendet einen Typplatzhalter wie T und kann mit T: Traitname die benötigte Fähigkeit verlangen. So bleibt die Funktion flexibel, ohne beliebige unbekannte Operationen zu erlauben. Beginne mit einer einzigen Methode und einem konkreten Typ, bevor du weitere Abstraktionen für mögliche Zukunftsfälle einführst.`,why:`Gemeinsames Verhalten kann wiederverwendet werden, ohne konkrete Datentypen überall fest einzubauen.`,code:`trait Benannt {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Benannt for Person {
    fn name(&self) -> &str { &self.name }
}

fn begruessen<T: Benannt>(wert: &T) {
    println!("Hallo {}", wert.name());
}

fn main() {
    let person = Person { name: String::from("Ada") };
    begruessen(&person);
}`,codeNote:`${e} T ist ein Typplatzhalter, Benannt seine verlangte Fähigkeit. Die zurückgegebene Textsicht ist an die Ausleihe von self gebunden.`,task:`Lies den Starter und erkläre, wie begruessen an die Methode name gelangt. Was verspricht T: Benannt, und warum genügt &self.name als Rückgabe?`,starter:`trait Benannt {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Benannt for Person {
    fn name(&self) -> &str { &self.name }
}

fn begruessen<T: Benannt>(wert: &T) {
    println!("Hallo {}", wert.name());
}

fn main() {
    let person = Person { name: String::from("Ada") };
    begruessen(&person);
}`,solution:`trait Benannt {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Benannt for Person {
    fn name(&self) -> &str { &self.name } // geliehene Sicht
}

fn begruessen<T: Benannt>(wert: &T) {
    println!("Hallo {}", wert.name()); // Ada
}

fn main() {
    let person = Person { name: String::from("Ada") };
    begruessen(&person);
}`,explanation:`Die Trait-Grenze T: Benannt verspricht, dass der übergebene Typ eine Methode name(&self) -> &str anbietet. Dadurch darf die generische Funktion wert.name() aufrufen, ohne den konkreten Typ zu kennen. Die Implementierung für Person gibt &self.name zurück – eine geliehene Sicht, deren Gültigkeit an self hängt. Ein Typ ohne diese Methode wäre ein Compilerfehler.`,question:`Was verlangt T: Benannt?`,choices:[`Der eingesetzte Typ muss Benannt implementieren`,`T muss immer ein String sein`,`Jeder Wert wird automatisch kopiert`],answer:0,feedback:`Die Trait-Grenze garantiert der generischen Funktion, dass sie name aufrufen darf.`},{id:`lifetimes-verstehen`,title:`Wie lange eine Referenz gilt`,minutes:20,body:`Eine Referenz darf nicht länger verwendet werden, als der referenzierte Wert existiert. Oft erkennt Rust diese Beziehung selbst. Gibt eine Funktion jedoch eine von mehreren geliehenen Eingaben zurück, kann eine explizite Lifetime nötig sein. Der Name wie 'a beschreibt die Beziehung zwischen den Ausleihen, nicht eine Zeitdauer in Sekunden. Er verlängert auch keinen Speicher. In unserem Beispiel muss die zurückgegebene Textsicht innerhalb des gemeinsamen gültigen Ausleihbereichs beider Eingaben bleiben, weil sie auf jede davon zeigen könnte.`,why:`Lifetime-Beziehungen erklären, warum zurückgegebene Referenzen gültig bleiben und warum manche Ausleihen abgelehnt werden.`,code:`fn waehle<'a>(links: &'a str, rechts: &'a str, links_nehmen: bool) -> &'a str {
    if links_nehmen { links } else { rechts }
}

fn main() {
    let links = String::from("Ada");
    let rechts = String::from("Mira");
    let name = waehle(&links, &rechts, false);
    println!("{}", name);
}`,codeNote:`${e} 'a ist eine frei benannte Lifetime-Markierung. Beide Strings bleiben hier bis nach der Ausgabe im Gültigkeitsbereich.`,task:`Lies den Starter und bestimme, auf welchen String name zeigt. Was bedeutet 'a in diesem Beispiel, und warum entsteht kein neuer String? Wie müsste der Aufruf lauten, damit Ada erscheint?`,starter:`fn waehle<'a>(links: &'a str, rechts: &'a str, links_nehmen: bool) -> &'a str {
    if links_nehmen { links } else { rechts }
}

fn main() {
    let links = String::from("Ada");
    let rechts = String::from("Mira");
    let name = waehle(&links, &rechts, false);
    println!("{}", name);
}`,solution:`fn waehle<'a>(links: &'a str, rechts: &'a str, links_nehmen: bool) -> &'a str {
    if links_nehmen { links } else { rechts }
}

fn main() {
    let links = String::from("Ada");
    let rechts = String::from("Mira");
    let name = waehle(&links, &rechts, true); // wählt links → "Ada"
    println!("{}", name);
}`,explanation:`Mit false wählt die Funktion rechts, name zeigt also auf "Mira". 'a verbindet die Ausleihen: Die zurückgegebene &str darf nicht länger gültig sein als links und rechts. Sie verlängert nichts und kopiert nichts – sie beschreibt nur, dass das Ergebnis eine geliehene Sicht ist. Mit true wählte name links und "Ada" erschiene.`,question:`Was bewirkt die Lifetime-Markierung?`,choices:[`Sie verlängert automatisch das Leben beider Strings`,`Sie beschreibt Beziehungen zwischen gültigen Ausleihen`,`Sie kopiert den gewählten Text`],answer:1,feedback:`Lifetimes beschreiben Gültigkeitsbeziehungen. Sie erzeugen weder Kopien noch zusätzlichen Speicher.`},{id:`ki-aenderung-pruefen`,title:`Eine KI-Änderung prüfen`,minutes:20,body:`Eine vorgeschlagene Änderung ist zunächst eine Behauptung über richtiges Verhalten, auch wenn sie von einer KI stammt. Formuliere zuerst die Anforderung in eigenen Worten und suche nach Fällen, die den Vorschlag widerlegen könnten. Besonders hilfreich sind Grenzwerte, leere Eingaben und Fehlerfälle. Unser Vertrag lautet: Ab zehn Punkten gilt eine Prüfung als bestanden. Ein Vorschlag mit > statt >= kompiliert problemlos, verletzt aber diesen Vertrag. Ein gezielter Test macht die Abweichung sichtbar und überprüfbar.`,why:`Du kannst plausible Vorschläge anhand konkreter Anforderungen prüfen, statt Stil oder Selbstsicherheit mit Korrektheit zu verwechseln.`,code:`fn bestanden(punkte: u32) -> bool { punkte >= 10 }

fn main() {
    assert!(!bestanden(9));
    assert!(bestanden(10));
    assert!(bestanden(11));
    println!("Grenzfälle geprüft");
}`,codeNote:`${e} assert! prüft einen Wahrheitswert. Der Starter ist absichtlich fachlich fehlerhaft: Er kompiliert, bricht aber bei der Grenzwertprüfung ab.`,task:`Vergleiche den Starter mit dem Vertrag "ab 10 Punkten bestanden". Finde die abweichende Stelle und begründe, welche der drei Prüfungen den Fehler sichtbar macht. Korrigiere nur den Vergleich.`,starter:`fn bestanden(punkte: u32) -> bool { punkte > 10 }

fn main() {
    assert!(!bestanden(9));
    assert!(bestanden(10));
    assert!(bestanden(11));
    println!("Grenzfälle geprüft");
}`,solution:`fn bestanden(punkte: u32) -> bool { punkte >= 10 } // >= statt >

fn main() {
    assert!(!bestanden(9));
    assert!(bestanden(10)); // deckt den Fehler auf
    assert!(bestanden(11));
    println!("Grenzfälle geprüft");
}`,explanation:`Der Vorschlag mit > kompiliert, ist aber fachlich falsch: Bei genau 10 Punkten liefert er false, obwohl der Vertrag true verlangt. Die Prüfung assert!(bestanden(10)) deckt genau diese Abweichung auf; 9 und 11 sichern die Nachbarn. Kompilierbarkeit allein sagt nichts über Korrektheit – eine Änderung ist erst akzeptiert, wenn alle drei Erwartungen erfüllt sind.`,question:`Welche Prüfung deckt den Fehler von > 10 am gezieltesten auf?`,choices:[`Nur prüfen, ob der Code kompiliert`,`Nur einen Wert von 100 testen`,`Genau 10 Punkte als bestanden erwarten`],answer:2,feedback:`Der Unterschied zwischen > und >= liegt genau an der Grenze 10.`},{id:`refactoring-vertrag-erhalten`,title:`Refactoring: Struktur ändern, Verhalten erhalten`,minutes:20,body:`Refactoring verbessert die innere Struktur, ohne das vereinbarte Verhalten zu verändern. Sichere dafür zuerst wichtige Beispiele ab und ändere anschließend in kleinen Schritten. Eine wiederholte fachliche Regel lässt sich etwa in eine benannte Funktion verschieben. Danach prüfen dieselben Erwartungen, ob die Bedeutung erhalten geblieben ist. Behalte Ein- und Ausgaben sowie Fehlerfälle im Blick. Eine kürzere Lösung ist nicht automatisch verständlicher; ein guter Name erklärt die Absicht und vermeidet, dass dieselbe Regel später auseinanderläuft.`,why:`Kleine, abgesicherte Strukturverbesserungen erleichtern spätere Änderungen und reduzieren doppelt gepflegte Regeln.`,code:`fn versand(kosten: u32) -> u32 {
    if kosten >= 50 { 0 } else { 5 }
}

fn main() {
    assert_eq!(versand(49), 5);
    assert_eq!(versand(50), 0);
    println!("Versand: {}", versand(30));
}`,codeNote:`${e} Die Prüfungen laufen hier in main, damit das Beispiel eine einzelne ausführbare Datei bleibt. In einem Projekt eignen sich dafür auch #[test]-Funktionen.`,task:`Vergleiche Starter und Lösung: Welche fachliche Regel stand vorher zweimal, und warum bleibt das Verhalten trotz der Umstrukturierung gleich? Erkläre, was die zusätzlichen Prüfungen absichern.`,starter:`fn main() {
    let klein = 30;
    let gross = 60;
    let a = if klein >= 50 { 0 } else { 5 };
    let b = if gross >= 50 { 0 } else { 5 };
    assert_eq!((a, b), (5, 0));
    println!("{} / {}", a, b);
}`,solution:`fn versand(kosten: u32) -> u32 {
    if kosten >= 50 { 0 } else { 5 }
}

fn main() {
    let klein = 30;
    let gross = 60;
    let a = versand(klein); // 5
    let b = versand(gross); // 0
    assert_eq!((a, b), (5, 0));
    assert_eq!(versand(49), 5); // knapp darunter
    assert_eq!(versand(50), 0); // genau an der Grenze
    println!("{} / {}", a, b);
}`,explanation:`Im Starter steht dieselbe Regel – ab 50 kostet Versand 0, sonst 5 – zweimal. Die Lösung verschiebt sie in versand und ruft die Funktion zweimal auf; a und b behalten ihre Werte 5 und 0. Zusätzlich prüfen assert_eq!(versand(49), 5) und assert_eq!(versand(50), 0) die Grenze direkt. Refactoring heißt: Struktur ändern, vereinbartes Verhalten erhalten – die Prüfungen machen das überprüfbar.`,question:`Was kennzeichnet ein Refactoring?`,choices:[`Die Struktur wird besser, der vereinbarte Vertrag bleibt erhalten`,`Jede Änderung der Ausgabe ist automatisch erlaubt`,`Tests werden durch kürzeren Code überflüssig`],answer:0,feedback:`Refactoring verändert die Organisation des Codes bei gleichbleibendem vereinbartem Verhalten.`},{id:`threads-besitz-uebertragen`,title:`Arbeit in einem Thread`,minutes:22,body:`Ein Thread kann eine Aufgabe neben dem Hauptthread ausführen. std::thread::spawn startet dafür eine Closure, also einen kleinen aufrufbaren Codeblock. Die leeren senkrechten Striche || zeigen, dass dieser Block keine eigenen Parameter erhält. Mit move übernimmt er den Besitz seiner verwendeten Werte. So kann er unabhängig vom ursprünglichen lokalen Namen arbeiten. Das zurückgegebene Handle erlaubt mit join das Warten auf sein Ergebnis. Behandle auch einen möglichen Thread-Abbruch; Nebenläufigkeit ersetzt weder Fehlerbehandlung noch eine klare Aufgabenverteilung.`,why:`Unabhängige Berechnungen lassen sich auslagern, während Besitzregeln unkontrollierte gemeinsame Änderungen begrenzen.`,code:`use std::thread;

fn main() {
    let zahlen = vec![1, 2, 3];
    let handle = thread::spawn(move || {
        let mut summe = 0;
        for zahl in zahlen { summe += zahl; }
        summe
    });
    match handle.join() {
        Ok(summe) => println!("{}", summe),
        Err(_) => eprintln!("Thread abgebrochen"),
    }
}`,codeNote:`${e} Das Beispiel benötigt eine native Rust-Laufzeit mit Thread-Unterstützung. Es teilt keinen veränderbaren Speicher und garantiert keinen Geschwindigkeitsgewinn.`,task:`Lies den Starter und verfolge den Besitz des Vec. Was bewirkt move, was berechnet die Closure, und was liefert join bei Erfolg? Warum ist der Err-Zweig nötig?`,starter:`use std::thread;

fn main() {
    let zahlen = vec![1, 2, 3];
    let handle = thread::spawn(move || {
        let mut summe = 0;
        for zahl in zahlen { summe += zahl; }
        summe
    });
    match handle.join() {
        Ok(summe) => println!("{}", summe),
        Err(_) => eprintln!("Thread abgebrochen"),
    }
}`,solution:`use std::thread;

fn main() {
    let zahlen = vec![1, 2, 3];
    let handle = thread::spawn(move || { // Besitz geht an den Thread
        let mut summe = 0;
        for zahl in zahlen { summe += zahl; } // 1 + 2 + 3 = 6
        summe
    });
    match handle.join() { // Ok(6) oder Err
        Ok(summe) => println!("{}", summe), // 6
        Err(_) => eprintln!("Thread abgebrochen"),
    }
}`,explanation:`move überträgt zahlen in die Closure; der Vec gehört danach dem Thread, nicht mehr main. Die Closure addiert 1 + 2 + 3 zu 6. join wartet auf das Ende und liefert ein Result: Ok(6) bei erfolgreichem Ablauf, Err bei einem Abbruch durch Panic. Deshalb ist der zweite Zweig keine Formalität. spawn garantiert im Übrigen keinen Geschwindigkeitsgewinn.`,question:`Was macht join?`,choices:[`Es startet automatisch einen zweiten identischen Thread`,`Es wartet auf das Thread-Ende und liefert dessen Ergebnis`,`Es kopiert alle Werte zurück in ihre alten Variablen`],answer:1,feedback:`join synchronisiert mit dem Thread-Ende und unterscheidet einen Rückgabewert von einem Abbruch durch Panic.`},{id:`abschlussprojekt-lernplan`,title:`Abschlussprojekt: ein Lernplan`,minutes:35,body:`Verbinde die Bausteine zu einem kleinen Lernplan. Jede Aufgabe bekommt einen Titel, eine Dauer und einen Erledigt-Status. Eine Funktion berechnet ausschließlich die Minuten offener Aufgaben und leiht dafür die Liste aus. main kümmert sich um Beispieldaten und Ausgabe. Prüfe eine leere Liste, ausschließlich erledigte Aufgaben und eine gemischte Liste. Damit entsteht ein überschaubares Programm mit nachvollziehbarer Verantwortung. Erst wenn die Berechnung stimmt, lohnt sich eine Erweiterung um Dateieingaben oder zusätzliche Bedienung.`,why:`Ein vollständiges kleines Projekt zeigt, wie Datenmodell, Ausleihen, Schleifen und überprüfbare Regeln zusammenarbeiten.`,code:`struct Aufgabe {
    titel: String,
    minuten: u32,
    erledigt: bool,
}

fn offene_minuten(aufgaben: &[Aufgabe]) -> u32 {
    let mut summe = 0;
    for aufgabe in aufgaben {
        if !aufgabe.erledigt { summe += aufgabe.minuten; }
    }
    summe
}

fn main() {
    let plan = vec![
        Aufgabe { titel: String::from("Lesen"), minuten: 15, erledigt: false },
        Aufgabe { titel: String::from("Üben"), minuten: 20, erledigt: true },
    ];
    for aufgabe in &plan { println!("{}", aufgabe.titel); }
    assert_eq!(offene_minuten(&plan), 15);
    println!("Noch {} Minuten", offene_minuten(&plan));
}`,codeNote:`${e} &[Aufgabe] ist eine geliehene Sicht auf mehrere Aufgaben, auch Slice genannt. &Vec wird beim Aufruf passend umgewandelt. Dieses Projekt speichert noch keine Daten dauerhaft.`,task:`Lies den Starter und erkläre, was offene_minuten mit der geliehenen Liste macht und warum das Ergebnis 15 ist. Warum genügt eine geliehene Sicht (&[Aufgabe])? Nenne die dritte Erwartung, die nach dem Erledigen von Lesen geprüft werden müsste.`,starter:`struct Aufgabe {
    titel: String,
    minuten: u32,
    erledigt: bool,
}

fn offene_minuten(aufgaben: &[Aufgabe]) -> u32 {
    let mut summe = 0;
    for aufgabe in aufgaben {
        if !aufgabe.erledigt { summe += aufgabe.minuten; }
    }
    summe
}

fn main() {
    let plan = vec![
        Aufgabe { titel: String::from("Lesen"), minuten: 15, erledigt: false },
        Aufgabe { titel: String::from("Üben"), minuten: 20, erledigt: true },
    ];
    assert_eq!(offene_minuten(&[]), 0);
    assert_eq!(offene_minuten(&plan), 15);
    for aufgabe in &plan { println!("{}", aufgabe.titel); }
    println!("Noch {} Minuten", offene_minuten(&plan));
}`,solution:`struct Aufgabe {
    titel: String,
    minuten: u32,
    erledigt: bool,
}

fn offene_minuten(aufgaben: &[Aufgabe]) -> u32 {
    let mut summe = 0;
    for aufgabe in aufgaben {
        if !aufgabe.erledigt { summe += aufgabe.minuten; } // nur offene zählen
    }
    summe
}

fn main() {
    let mut plan = vec![
        Aufgabe { titel: String::from("Lesen"), minuten: 15, erledigt: false },
        Aufgabe { titel: String::from("Üben"), minuten: 20, erledigt: true },
    ];
    assert_eq!(offene_minuten(&[]), 0); // leer
    assert_eq!(offene_minuten(&plan), 15); // gemischt
    plan[0].erledigt = true;
    assert_eq!(offene_minuten(&plan), 0); // alles erledigt
    for aufgabe in &plan { println!("{}", aufgabe.titel); }
    println!("Noch {} Minuten", offene_minuten(&plan));
}`,explanation:`Die Funktion läuft über die geliehenen Aufgaben und addiert nur die Minuten, bei denen erledigt false ist: 15 + 0 = 15. Sie verändert die Liste nicht; main behält den Besitz und darf danach weiterlesen. Nach plan[0].erledigt = true ist auch Lesen erledigt und die Summe wird 0. Die drei Prüfungen decken leer, gemischt und vollständig erledigt ab.`,question:`Warum erhält offene_minuten eine geliehene Liste?`,choices:[`Damit die Aufgaben automatisch erledigt werden`,`Damit für jede Aufgabe ein Thread entsteht`,`Weil die Berechnung nur lesen muss und main die Aufgaben behält`],answer:2,feedback:`Die Berechnung braucht keinen Besitzwechsel und keine Änderung. Eine geliehene Sicht reicht aus.`}]}];export{t as rustTracks};