var e=[{id:`foundations`,title:`Deine ersten Java-Schritte`,level:`Einstieg`,icon:`🌱`,description:`In JShell Werte speichern, vergleichen und wiederholen: vierzehn kleine Schritte mit je einem neuen Gedanken.`,lessons:[{id:`variable-output`,title:`Ein Name, eine Ausgabe`,minutes:8,body:`Eine Variable ist ein benannter Platz für einen Wert. In der ersten Zeile heißt dieser Platz name. String sagt Java, dass darin Text steht. Text schreiben wir zwischen doppelte Anführungszeichen. Das Gleichheitszeichen weist den Text zu, und das Semikolon beendet die Anweisung. Die zweite Zeile zeigt den gespeicherten Wert im Terminal an. System.out.println ist eine fertige Ausgabemöglichkeit aus der Java-Standardbibliothek: Sie schreibt den Wert ins Terminal. Du benutzt sie einfach so und musst dafür noch keine eigene Methode oder Klasse schreiben.`,why:`Benannte Werte machen Informationen wiederverwendbar, etwa einen Namen in einer Begrüßung.`,code:`String name = "Ada";
System.out.println(name);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Nutze für jede Lektion eine neue Sitzung oder gib /reset ein. Nach der ersten Zeile zeigt JShell zusätzlich den gespeicherten Wert an, etwa name ==> "Ada".`,task:`Speichere deinen Namen in name und gib die Variable aus.`,starter:`String name = "";
System.out.println(name);`,solution:`String name = "Mina";
System.out.println(name);`,explanation:`Mina ist nur ein möglicher Name. Die Ausgabe verwendet name ohne Anführungszeichen und zeigt deshalb den gespeicherten Text.`,question:`Was macht System.out.println(name)?`,choices:[`Es zeigt den Wert der Variable name.`,`Es legt eine neue Variable an.`,`Es zeigt immer das Wort name.`],answer:0,feedback:`Ohne Anführungszeichen steht name für die Variable. println zeigt ihren aktuellen Inhalt an.`},{id:`integer-values`,title:`Ganze Zahlen speichern`,minutes:8,body:`Für ganze Zahlen verwenden wir den Typ int. Anders als bei Text stehen um eine Zahl keine Anführungszeichen. Ein Vorrat von fünf Stiften lässt sich deshalb mit int stifte = 5 beschreiben. Der Variablenname erklärt, was die Zahl bedeutet. Java merkt sich den festgelegten Typ: In eine int-Variable passt später eine andere ganze Zahl, aber kein Text. Mit println gibst du Zahlen genauso aus wie Texte. Der Wertebereich von int ist begrenzt, für unsere ersten Übungen reichen kleine Zahlen aber völlig aus.`,why:`Anzahlen wie Plätze, Stückzahlen oder Punkte sollen später berechnet und verglichen werden.`,code:`int stifte = 5;
int hefte = 3;
System.out.println(stifte);
System.out.println(hefte);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die beiden Ausgaben sind 5 und 3, also Zahlen ohne Anführungszeichen.`,task:`Lege eine int-Variable plaetze mit dem Wert 12 an und gib sie aus.`,starter:`int plaetze = 0;
System.out.println(plaetze);`,solution:`int plaetze = 12;
System.out.println(plaetze);`,explanation:`12 ist eine ganze Zahl. Ohne Anführungszeichen passt der Wert zum Typ int, und die Ausgabe lautet 12.`,question:`Welche Zuweisung speichert eine ganze Zahl?`,choices:[`String punkte = "7";`,`int punkte = 7;`,`int punkte = "7";`],answer:1,feedback:`int punkte = 7 speichert eine Zahl. "7" wäre Text, auch wenn nur eine Ziffer darin steht.`},{id:`double-values`,title:`Zahlen mit Nachkommastellen`,minutes:8,body:`Nicht jede Zahl ist ganz. Für Längen, Gewichte oder Temperaturen mit Nachkommastellen gibt es den Typ double. Im Java-Quelltext steht dabei ein Punkt statt eines Kommas: 1.75. Auch diese Zahl kommt ohne Anführungszeichen in den Code. Die Ausgabe verwendet ebenfalls einen Punkt. Auch ohne Nachkommastellen nennt sie den Punkt, zum Beispiel 2.0. Ein Hinweis für später: double speichert viele Dezimalbrüche nur ungefähr. Beträge, die auf die Centstelle genau sein müssen, berechnet man deshalb auf andere Weise.`,why:`Größen aus dem Alltag haben oft Nachkommastellen, etwa 1.75 Meter oder 18.5 Grad.`,code:`double groesse = 1.75;
double gewicht = 62.5;
System.out.println(groesse);
System.out.println(gewicht);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die Ausgaben lauten 1.75 und 62.5. Schreibe den Punkt selbst dann, wenn du im Alltag mit Komma schreibst.`,task:`Speichere die Temperatur 18.5 in einem double namens temperatur und gib sie aus.`,starter:`double temperatur = 0.0;
System.out.println(temperatur);`,solution:`double temperatur = 18.5;
System.out.println(temperatur);`,explanation:`18.5 ist eine Zahl mit Punkt und ohne Anführungszeichen. Die Ausgabe lautet 18.5.`,question:`Welche Zeile speichert eine Zahl mit Nachkommastellen korrekt?`,choices:[`double preis = 1,5;`,`double preis = "1.5";`,`double preis = 1.5;`],answer:2,feedback:`Im Quelltext steht ein Punkt. Ein Komma erzeugt einen Fehler, und Anführungszeichen würden Text daraus machen.`},{id:`string-text`,title:`Mit Text arbeiten`,minutes:9,body:`Mit Texten kannst du mehr tun, als sie nur auszugeben. Das Pluszeichen fügt Texte zusammen, und auch eine Zahl lässt sich so in eine Nachricht einbauen. Leerzeichen musst du selbst in den Text schreiben. Java arbeitet dabei von links nach rechts: Soll zuerst gerechnet werden, setze die Rechnung in Klammern. Außerdem bringt jeder String fertige Aktionen mit. Der Punkt verbindet den Text mit einer solchen Aktion, die Klammern gehören zum Aufruf. Mit length() fragst du zum Beispiel ab, wie viele Zeichen der Text enthält. Die Anführungszeichen zählen dabei nicht mit.`,why:`Eine beschriftete Nachricht wie Punkte: 12 ist verständlicher als eine einzelne Zahl.`,code:`String name = "Ada";
String gruss = "Hallo " + name;
System.out.println(gruss);
System.out.println(gruss.length());`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Das Pluszeichen fügt Texte zusammen. length() ist eine fertige Aktion eines String; die Ausgaben lauten Hallo Ada und 9.`,task:`Speichere Bonn in ort und gib mit einem einzigen println den Text Bonn hat 4 Zeichen aus. Ermittle die 4 mit length().`,starter:`String ort = "Bonn";
System.out.println(ort);`,solution:`String ort = "Bonn";
System.out.println(ort + " hat " + ort.length() + " Zeichen");`,explanation:`Das Pluszeichen fügt die Teile zusammen: den Text, ein Leerzeichen, die Länge 4 und den Rest. Die Ausgabe lautet Bonn hat 4 Zeichen.`,question:`Was ergibt "Summe: " + (2 + 3)?`,choices:[`Summe: 23`,`Summe: (2 + 3)`,`Summe: 5`],answer:2,feedback:`Die Klammern lassen Java zuerst 2 und 3 addieren. Erst danach wird 5 an den Text angehängt. Ohne Klammern entstünde Summe: 23.`},{id:`reassign-values`,title:`Einen Wert ändern`,minutes:8,body:`Eine Variable darf nach dem Anlegen einen anderen passenden Wert erhalten. Dafür schreibst du ihren Namen erneut, aber nicht noch einmal den Typ davor. Die Anweisung punkte = 8 ersetzt den bisher gespeicherten Wert. Java führt die Zeilen nacheinander aus: Eine Ausgabe vor der Änderung zeigt deshalb etwas anderes als eine Ausgabe danach. Der Name bleibt gleich, während sich sein Inhalt verändert. Eine Zuweisung ist dabei eine Aktion und keine mathematische Gleichheitsaussage. Der neue Wert muss zum Typ passen: In eine int-Variable gehört eine ganze Zahl, in eine String-Variable ein Text.`,why:`Programme müssen auf Änderungen reagieren, etwa wenn sich ein Punktestand erhöht.`,code:`int punkte = 3;
System.out.println(punkte);
punkte = 8;
System.out.println(punkte);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Führe die Zeilen in der angegebenen Reihenfolge aus. Die beiden Ausgaben lauten 3 und 8.`,task:`Ändere den Vorrat nach seiner ersten Ausgabe von 10 auf 7.`,starter:`int vorrat = 10;
System.out.println(vorrat);
// Ändere hier vorrat.
System.out.println(vorrat);`,solution:`int vorrat = 10;
System.out.println(vorrat);
vorrat = 7;
System.out.println(vorrat);`,explanation:`Die Zuweisung vorrat = 7 ersetzt 10. Die beiden Ausgaben lauten nacheinander 10 und 7.`,question:`Wie änderst du den Wert einer bereits angelegten int-Variable punkte?`,choices:[`String punkte = 9;`,`punkte = 9;`,`"punkte" = 9;`],answer:1,feedback:`Bei einer erneuten Zuweisung stehen der vorhandene Variablenname, das Gleichheitszeichen und der neue Wert. Der Typ wird nicht wiederholt.`},{id:`arithmetic`,title:`Mit Zahlen rechnen`,minutes:10,body:`Java kann Werte addieren, subtrahieren, multiplizieren und dividieren. Dafür stehen die Zeichen +, -, * und /. Klammern bestimmen die Reihenfolge; ohne Klammern gilt wie üblich Punktrechnung vor Strichrechnung. Besonders ist die Division: Bei zwei int-Werten bleibt nur der ganzzahlige Anteil übrig. Sieben geteilt durch zwei ergibt deshalb drei. Ist mindestens einer der beiden Werte ein double, bleibt der Nachkommaanteil erhalten. Mit dem Prozentzeichen erhältst du außerdem den Rest einer ganzzahligen Division. Speichere Zwischenergebnisse unter verständlichen Namen, damit man den Rechenweg beim Lesen nachvollziehen kann.`,why:`Mit einfachen Rechnungen berechnest du Bestände, Summen und die Verteilung von Gegenständen.`,code:`int kekse = 7;
int anteil = kekse / 2;
int rest = kekse % 2;
System.out.println(anteil);
System.out.println(rest);
System.out.println(7.0 / 2);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die ersten beiden Ausgaben lauten 3 und 1. Die letzte Zeile ergibt 3.5, weil 7.0 ein double ist.`,task:`Verteile 13 Karten an 4 Personen. Gib mit zwei Ausgaben an, wie viele Karten jede Person bekommt und wie viele übrig bleiben.`,starter:`int karten = 13;
int personen = 4;
// Ergänze zwei Ausgaben mit / und %.`,solution:`int karten = 13;
int personen = 4;
System.out.println(karten / personen);
System.out.println(karten % personen);`,explanation:`13 geteilt durch 4 ergibt 3, weil bei int der Nachkommaanteil entfällt. 13 % 4 ergibt 1, denn 4 passt dreimal in 13 und eine Karte bleibt übrig.`,question:`Welches Ergebnis hat 9 / 2 bei zwei int-Werten?`,choices:[`4`,`4,5`,`5`],answer:0,feedback:`Die Division zweier int-Werte schneidet den Nachkommaanteil ab: Das Ergebnis ist 4. Mit 9.0 / 2 erhieltest du 4.5.`},{id:`comparisons`,title:`Werte vergleichen`,minutes:10,body:`Ein Vergleich ist eine Frage an einen Wert: Ist diese Anzahl mindestens so groß wie jene? Java beantwortet sie mit einem der beiden Werte true oder false. Dafür gibt es die Zeichen ==, !=, <, >, <= und >=. Achtung: Ein doppeltes Gleichheitszeichen vergleicht, ein einfaches weist einen Wert zu. Diese Verwechslung ist einer der häufigsten Fehler beim Lernen. Textinhalte vergleichst du nicht mit ==, sondern mit der Aktion equals, die genau wie length() mit einem Punkt aufgerufen wird. Sie prüft, ob zwei Strings denselben Inhalt haben, und liefert ebenfalls true oder false.`,why:`Vergleiche liefern die Grundlage für Entscheidungen, etwa ob genügend Plätze verfügbar sind.`,code:`int plaetze = 4;
String status = "offen";
System.out.println(plaetze >= 3);
System.out.println(plaetze == 3);
System.out.println(status.equals("offen"));`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Die Ausgaben lauten true, false und true. Ein Vergleich darf direkt innerhalb von println stehen.`,task:`Gib mit zwei Ausgaben aus, ob punkte größer als 10 ist und ob ort den Inhalt Bonn hat.`,starter:`int punkte = 12;
String ort = "Bonn";
// Ergänze zwei Vergleiche als Ausgaben.`,solution:`int punkte = 12;
String ort = "Bonn";
System.out.println(punkte > 10);
System.out.println(ort.equals("Bonn"));`,explanation:`12 ist größer als 10, der erste Vergleich liefert also true. Auch der Textvergleich ist wahr, weil ort den Inhalt Bonn enthält.`,question:`Wie prüfst du, ob der String ort den Inhalt Bonn hat?`,choices:[`ort = "Bonn"`,`ort == "Bonn"`,`ort.equals("Bonn")`],answer:2,feedback:`equals vergleicht den Inhalt zweier Strings. Ein einzelnes = weist zu, und == prüft bei Strings nicht zuverlässig den Inhalt.`},{id:`boolean-values`,title:`Wahrheitswerte speichern`,minutes:10,body:`true und false sind selbst Werte und lassen sich in einer Variablen speichern. Ihr Typ heißt boolean. Eine solche Variable erhält ihr Ergebnis meist aus einem Vergleich. Wahrheitswerte kannst du auch verbinden: Das Zeichenpaar && steht für Und, beide Seiten müssen wahr sein. Das Zeichenpaar || steht für Oder, mindestens eine Seite muss wahr sein. Ein Ausrufezeichen kehrt den Wert um. Mit benannten boolean-Variablen bleibt eine zusammengesetzte Regel lesbar, weil der Variablenname erklärt, was die Aussage bedeutet. Java prüft bei && und || die rechte Seite nur, wenn sie für das Ergebnis noch gebraucht wird.`,why:`Verbundene Regeln beschreiben echte Freigaben, etwa einen freien Platz und eine gültige Anmeldung.`,code:`int plaetze = 4;
boolean genug = plaetze >= 3;
boolean angemeldet = false;
System.out.println(genug);
System.out.println(genug && angemeldet);
System.out.println(!angemeldet);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. && und || werden jeweils mit zwei Zeichen geschrieben. Die Ausgaben lauten true, false und true.`,task:`Erlaube den Eintritt, wenn eine Karte oder eine Einladung vorhanden ist.`,starter:`boolean karte = false;
boolean einladung = true;
boolean eintritt = karte && einladung;
System.out.println(eintritt);`,solution:`boolean karte = false;
boolean einladung = true;
boolean eintritt = karte || einladung;
System.out.println(eintritt);`,explanation:`Beim Oder reicht eine wahre Seite aus. Die vorhandene Einladung ermöglicht den Eintritt, die Ausgabe lautet true.`,question:`Wann liefert a && b den Wert true?`,choices:[`Wenn mindestens ein Wert true ist`,`Wenn beide Werte true sind`,`Wenn beide Werte false sind`],answer:1,feedback:`Und verlangt beide Voraussetzungen. Für mindestens eine Voraussetzung verwendest du das Oder-Zeichen ||.`},{id:`if-condition`,title:`Nur manchmal etwas tun`,minutes:10,body:`Mit if führst du Anweisungen nur unter einer bestimmten Bedingung aus. Nach if steht der Wahrheitswert oder Vergleich in runden Klammern. Die geschweiften Klammern umfassen den Block, der bei true ausgeführt wird. Ist die Bedingung false, überspringt Java diesen Block. Danach geht es hinter der schließenden Klammer weiter. Einrückungen machen diesen Aufbau für Menschen erkennbar. Sie ersetzen die Klammern nicht, helfen aber sehr dabei, den Ablauf auf einen Blick zu verstehen. In die Bedingung darfst du einen Vergleich direkt hineinschreiben oder eine boolean-Variable verwenden, die du vorher berechnet hast.`,why:`Eine Warnung oder Freigabe soll nur erscheinen, wenn die passende Bedingung erfüllt ist.`,code:`int vorrat = 2;
if (vorrat < 3) {
    System.out.println("Bitte nachbestellen");
}
System.out.println("Prüfung beendet");`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Gib den if-Block einschließlich seiner schließenden Klammer vollständig ein. Erst danach wertet JShell die Anweisung aus.`,task:`Zeige Voll an, wenn plaetze den Wert 0 hat.`,starter:`int plaetze = 0;
if (plaetze > 0) {
    System.out.println("Voll");
}`,solution:`int plaetze = 0;
if (plaetze == 0) {
    System.out.println("Voll");
}`,explanation:`Der Vergleich == 0 liefert hier true. Deshalb läuft der Block mit der Ausgabe, und es erscheint Voll.`,question:`Was passiert mit einem if-Block, wenn seine Bedingung false ist?`,choices:[`Das ganze Programm endet sofort.`,`Der Block wird übersprungen.`,`Der Block läuft zweimal.`],answer:1,feedback:`Nur der zugehörige Block wird übersprungen. Hinter ihm kann das Programm weiterlaufen.`},{id:`else-alternative`,title:`Eine Alternative anbieten`,minutes:9,body:`Ein else ergänzt eine Alternative zum if-Block. Ist die Bedingung wahr, läuft der erste Block. Andernfalls läuft der Block hinter else. Bei diesem Aufbau wird genau einer der beiden Wege gewählt. Du musst die umgekehrte Bedingung nicht noch einmal aufschreiben. Beide Wege können anschließend wieder in denselben weiteren Ablauf münden. Überlege vor dem Schreiben, welche beiden Fälle du unterscheiden möchtest, und probiere für jeden Fall mindestens einen passenden Wert aus. Achte dabei auf die Grenze: Ein häufiger Fehler ist, dass sie in keinem der beiden Wege richtig berücksichtigt wird.`,why:`Mit zwei Wegen kann ein Programm beispielsweise eine Anmeldung bestätigen oder fehlende Plätze melden.`,code:`int plaetze = 2;
if (plaetze > 0) {
    System.out.println("Anmeldung möglich");
} else {
    System.out.println("Ausgebucht");
}`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Gib if und else als zusammenhängenden Block ein. Von den beiden Ausgaben erscheint genau eine.`,task:`Gib bei mindestens 10 Punkten Bestanden aus, sonst Weiter üben. Prüfe nacheinander die Werte 9 und 10.`,starter:`int punkte = 9;
if (punkte > 10) {
    System.out.println("Bestanden");
} else {
    System.out.println("Weiter üben");
}`,solution:`int punkte = 9;
if (punkte >= 10) {
    System.out.println("Bestanden");
} else {
    System.out.println("Weiter üben");
}`,explanation:`>= schließt die Grenze 10 ein. Mit 9 erscheint Weiter üben. Änderst du den Wert auf 10, erscheint Bestanden.`,question:`Wann läuft der else-Block?`,choices:[`Immer nach dem if-Block`,`Wenn die if-Bedingung false ist`,`Nur bei einem Java-Fehler`],answer:1,feedback:`else ist der alternative Weg für eine nicht erfüllte if-Bedingung. Von beiden Blöcken läuft genau einer.`},{id:`arrays`,title:`Mehrere Werte sammeln`,minutes:11,body:`Ein Array speichert mehrere Werte desselben Typs unter einem gemeinsamen Namen. Die eckigen Klammern bei String[] zeigen, dass hier mehrere Texte zusammengehören. Die Position eines Eintrags heißt Index. Java beginnt bei null: Der erste Eintrag hat also den Index 0, der zweite den Index 1. Mit length erhältst du die Anzahl der Plätze. Einzelne Inhalte darfst du austauschen. Die Anzahl selbst ist fest: Ein Array wird nach dem Anlegen nicht länger. Ein Zugriff außerhalb der vorhandenen Positionen verursacht einen Fehler, statt still einen neuen Platz anzulegen. Für Sammlungen, die wachsen, lernst du später Listen kennen.`,why:`Arrays bündeln zusammengehörige Werte, etwa die Namen einer kleinen, feststehenden Gruppe.`,code:`String[] namen = {"Ada", "Mina", "Sam"};
System.out.println(namen[0]);
System.out.println(namen.length);
namen[1] = "Noah";
System.out.println(namen[1]);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Arrays verwenden length ohne runde Klammern, Strings verwenden length(). Die Ausgaben lauten Ada, 3 und Noah.`,task:`Ersetze im Array den zweiten Ort durch Köln und gib ihn aus.`,starter:`String[] orte = {"Bonn", "Berlin", "Mainz"};
// Ersetze den zweiten Ort.
System.out.println(orte[1]);`,solution:`String[] orte = {"Bonn", "Berlin", "Mainz"};
orte[1] = "Köln";
System.out.println(orte[1]);`,explanation:`Index 1 bezeichnet den zweiten Eintrag. Die Ausgabe lautet Köln, und die Länge des Arrays bleibt weiterhin 3.`,question:`Welcher Index gehört zum ersten Arrayeintrag?`,choices:[`1`,`Die Länge des Arrays`,`0`],answer:2,feedback:`Java zählt Arraypositionen ab null. Bei drei Einträgen sind die gültigen Indizes 0, 1 und 2.`},{id:`loops`,title:`Arbeit wiederholen`,minutes:12,body:`Eine Schleife wiederholt einen Block. Die erweiterte for-Schleife besucht jeden Eintrag eines Arrays der Reihe nach. Links vom Doppelpunkt stehen Typ und Name des jeweils aktuellen Eintrags, rechts steht das Array. Der gewählte Name gilt innerhalb des Schleifenblocks. Für eine Summe legen wir vor der Schleife eine Variable mit dem Wert 0 an und addieren jeden Wert dazu. So muss dieselbe Anweisung nicht für jede Position einzeln geschrieben werden, und auch längere Arrays werden vollständig bearbeitet. Nach dem letzten Eintrag endet die Schleife, und das Programm läuft hinter der schließenden Klammer weiter.`,why:`Wiederholungen helfen beim Auflisten von Namen und beim Berechnen von Summen.`,code:`int[] mengen = {2, 4, 3};
int summe = 0;
for (int menge : mengen) {
    summe = summe + menge;
}
System.out.println(summe);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Gib den Schleifenblock vollständig ein, bevor du summe ausgibst. Die Ausgabe lautet 9.`,task:`Gib jeden Namen aus dem Array in einer eigenen Zeile aus.`,starter:`String[] namen = {"Ada", "Mina", "Sam"};
for (String name : namen) {
    // Gib den aktuellen Namen aus.
}`,solution:`String[] namen = {"Ada", "Mina", "Sam"};
for (String name : namen) {
    System.out.println(name);
}`,explanation:`name enthält bei jedem Durchlauf den nächsten Text. Die Ausgabe erscheint deshalb dreimal: Ada, Mina und Sam.`,question:`Wie oft läuft diese for-Schleife bei einem Array mit drei Einträgen?`,choices:[`Viermal`,`Dreimal`,`Einmal`],answer:1,feedback:`Die erweiterte for-Schleife bearbeitet jeden vorhandenen Eintrag genau einmal.`},{id:`first-method`,title:`Eine eigene Methode`,minutes:12,body:`Bisher hast du Anweisungen direkt eingegeben. Eine Methode gibt einem zusammengehörigen Ablauf einen Namen. Mit void sagen wir zunächst, dass sie keinen Ergebniswert zurückliefert. Nach dem Namen stehen runde Klammern und danach der bekannte Block. Das Definieren legt den Ablauf nur an; erst ein Aufruf mit dem Namen und den Klammern führt ihn aus. In JShell probierst du Methoden genauso direkt aus wie einzelne Anweisungen. Eine Methode lohnt sich, wenn ein Ablauf wiederkehrt oder ihr Name eine verständliche Bedeutung ausdrückt. Im nächsten Schritt lernst du Methoden, die Werte entgegennehmen und ein Ergebnis liefern.`,why:`Ein benannter Ablauf verhindert kopierte Anweisungen und macht wiederkehrende Arbeit lesbarer.`,code:`void begruessen() {
    System.out.println("Willkommen!");
}
begruessen();`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. JShell nimmt diese Methodendefinition direkt an. In einer Java-Datei steht eine Methode später immer innerhalb einer Klasse.`,task:`Definiere eine Methode verabschieden, die Bis bald! ausgibt, und rufe sie auf.`,starter:`void verabschieden() {
    // Ergänze die Ausgabe.
}
verabschieden();`,solution:`void verabschieden() {
    System.out.println("Bis bald!");
}
verabschieden();`,explanation:`Der Methodenblock beschreibt die Arbeit. Der Aufruf nach dem Block führt sie einmal aus und gibt Bis bald! aus.`,question:`Was bewirkt das bloße Definieren einer Methode ohne Aufruf?`,choices:[`Es legt den Ablauf für spätere Aufrufe an.`,`Es führt den Ablauf einmal aus.`,`Es beendet JShell.`],answer:0,feedback:`Definition und Aufruf sind verschiedene Schritte. Erst der Aufruf mit Klammern führt den Methodenrumpf aus.`},{id:`parameters-return`,title:`Werte hinein und heraus`,minutes:14,body:`Parameter sind benannte Eingaben einer Methode. In den runden Klammern legst du für jede Eingabe einen Typ und einen Namen fest. Beim Aufruf übergibst du passende Werte. Soll die Methode ein Ergebnis liefern, steht dessen Typ anstelle von void vor ihrem Namen. return gibt den berechneten Wert zurück und beendet diesen Aufruf. Ausgabe und Rückgabe sind verschieden: Einen zurückgegebenen Wert kannst du speichern, weiterverarbeiten oder später anzeigen. So bleibt eine Berechnung auch ohne Bildschirmausgabe nutzbar und lässt sich mit unterschiedlichen Eingaben wiederverwenden. Mit diesem Werkzeug endet der erste Lernpfad.`,why:`Eine allgemeine Berechnung kann mit unterschiedlichen Eingaben genutzt und leichter überprüft werden.`,code:`int verdoppeln(int zahl) {
    return zahl * 2;
}
int ergebnis = verdoppeln(4);
System.out.println(ergebnis);`,codeNote:`JShell-Eingabe mit JDK 17 oder neuer: Starte jshell im Terminal und gib die Zeilen nacheinander ein. JShell unterstützt solche Snippets ohne eigenes Gerüst; ein vollständiges Programm braucht später eine Klasse mit main-Methode. Code wird hier nicht ausgeführt. Auch Methoden mit Parametern funktionieren in JShell direkt. Ein vollständiges Programm als Java-Datei folgt im nächsten Lernpfad.`,task:`Schreibe addieren mit zwei int-Parametern und gib das Ergebnis für 3 und 5 aus.`,starter:`int addieren(int a, int b) {
    return 0;
}
System.out.println(addieren(3, 5));`,solution:`int addieren(int a, int b) {
    return a + b;
}
System.out.println(addieren(3, 5));`,explanation:`Die Argumente 3 und 5 landen in a und b. return liefert ihre Summe 8 an den Aufruf zurück, die Ausgabe lautet 8.`,question:`Wozu dient return in dieser int-Methode?`,choices:[`Es schreibt automatisch Text ins Terminal.`,`Es verändert immer die Eingaben.`,`Es liefert einen int-Wert an den Aufruf zurück.`],answer:2,feedback:`return liefert das Ergebnis. Erst System.out.println sorgt hier für eine sichtbare Ausgabe.`}]},{id:`core`,title:`Java-Programme aufbauen`,level:`Aufbau`,icon:`🧩`,description:`Vom Klassengerüst über Objekte und Sammlungen bis zu Prüfungen ganz ohne externe Bibliotheken.`,lessons:[{id:`program-file`,title:`Von JShell zur Java-Datei`,minutes:15,body:`Bis jetzt hast du Anweisungen in JShell eingegeben. Ein Programm, das du speichern und weitergeben möchtest, steht in einer Java-Datei. Dafür braucht Java ein festes Gerüst. Die Klasse Main umschließt den Code. Weil sie public ist, muss die Datei genauso heißen: Main.java. Die Methode main ist der Einstieg, mit dem das Programm startet. Die Wörter public static void und die Klammern mit String[] args gehören zu dieser Einstiegsmethode; ihre Einzelheiten lernst du nach und nach kennen. Innerhalb der geschweiften Klammern stehen die vertrauten Anweisungen, diesmal eingerückt.`,why:`Dateien lassen sich dauerhaft speichern, weitergeben und ohne offene JShell-Sitzung starten.`,code:`public class Main {
    public static void main(String[] args) {
        String name = "Ada";
        System.out.println(name);
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Ab hier sind alle Beispiele vollständige Programme: Ersetze jeweils den gesamten Inhalt von Main.java. javac erzeugt dabei die Datei Main.class.`,task:`Ergänze im Gerüst eine Ausgabe von Mein erstes Dateiprogramm.`,starter:`public class Main {
    public static void main(String[] args) {
        // Ergänze die Ausgabe.
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Mein erstes Dateiprogramm");
    }
}`,explanation:`Die Ausgabe steht im Block von main. Nach dem Kompilieren startet java Main das Programm und zeigt den Text.`,question:`Warum muss die Datei in diesem Beispiel Main.java heißen?`,choices:[`Weil die öffentliche Klasse Main heißt`,`Weil jede Java-Datei grundsätzlich Main.java heißt`,`Weil javac nur Dateien mit diesem Namen kompiliert`],answer:0,feedback:`Eine public Klasse muss in einer Datei mit dem gleichen Namen stehen. Weitere Klassen dürfen anders heißen.`},{id:`classes-instances`,title:`Klassen und Instanzen`,minutes:18,body:`Eine Klasse beschreibt, welche Daten und welches Verhalten zusammengehören. Felder sind die gespeicherten Werte eines Objekts, Methoden sind das, was das Objekt tun kann. Mit new erzeugst du aus der Klasse ein konkretes Objekt, eine Instanz. Jeder new-Aufruf liefert eine eigene Instanz mit eigenen Feldwerten. Auf Felder und Methoden greifst du mit einem Punkt über den Variablennamen zu. Was eine Methode ausgibt, hängt deshalb davon ab, über welches Objekt du sie aufrufst. So bleiben Name und Anzeige eines Kurses fest verbunden, statt als lose Variablen im Programm verteilt zu sein.`,why:`Objekte bündeln zusammengehörige Informationen, etwa einen Kursnamen und die dazugehörige Anzeige.`,code:`class Kurs {
    String name;

    void anzeigen() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Kurs kurs = new Kurs();
        kurs.name = "Java";
        kurs.anzeigen();
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Die zusätzliche Klasse Kurs ist nicht public und darf deshalb in derselben Datei stehen wie Main.`,task:`Erzeuge zwei Kurse mit den Namen Java und Zeichnen und zeige beide an.`,starter:`class Kurs {
    String name;

    void anzeigen() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        // Erzeuge zwei Kurse und zeige beide an.
    }
}`,solution:`class Kurs {
    String name;

    void anzeigen() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Kurs erster = new Kurs();
        erster.name = "Java";
        Kurs zweiter = new Kurs();
        zweiter.name = "Zeichnen";
        erster.anzeigen();
        zweiter.anzeigen();
    }
}`,explanation:`Jeder new-Aufruf erzeugt ein eigenes Kursobjekt mit eigenem Namensfeld. anzeigen gibt zuerst Java und dann Zeichnen aus.`,question:`Was bewirkt new Kurs()?`,choices:[`Es erzeugt eine neue Instanz der Klasse Kurs.`,`Es erzeugt einen neuen Datentyp namens Kurs.`,`Es gibt sofort den Namen des Kurses aus.`],answer:0,feedback:`new erzeugt ein neues Objekt der Klasse. Die Klasse selbst beschreibt nur, wie solche Objekte aufgebaut sind.`},{id:`constructors-encapsulation`,title:`Anfangszustand festlegen und schützen`,minutes:18,body:`Bisher konnte jeder Code den Namen eines Kurses jederzeit überschreiben. private schränkt das ein: Nur die eigene Klasse darf dann direkt auf das Feld zugreifen. Den Anfangszustand legt stattdessen ein Konstruktor fest. Er trägt den Klassennamen, hat keinen Rückgabetyp und läuft bei new. Heißen Parameter und Feld gleich, unterscheidet this.stand das Feld vom Parameter. Andere Programmteile arbeiten nun nur mit dem, was die Methoden anbieten. Entscheidend ist, welche Aktionen ein Objekt sinnvoll bereitstellen soll und welche Zustände dabei erlaubt bleiben.`,why:`Geschützter Zustand verhindert, dass fremder Code wichtige Regeln versehentlich umgeht.`,code:`class Zaehler {
    private int stand;

    Zaehler(int stand) {
        this.stand = stand;
    }

    void erhoehen() {
        stand = stand + 1;
    }

    int lesen() {
        return stand;
    }
}

public class Main {
    public static void main(String[] args) {
        Zaehler z = new Zaehler(0);
        z.erhoehen();
        System.out.println(z.lesen());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Ein Zugriff wie z.stand = 5 außerhalb der Klasse wird jetzt von javac abgelehnt. this.stand bezeichnet das Feld, stand allein den Parameter.`,task:`Erhöhe den Zähler zweimal über seine Methode und gib den Stand aus.`,starter:`class Zaehler {
    private int stand;

    Zaehler(int stand) {
        this.stand = stand;
    }

    void erhoehen() {
        stand = stand + 1;
    }

    int lesen() {
        return stand;
    }
}

public class Main {
    public static void main(String[] args) {
        Zaehler z = new Zaehler(0);
        // Erhöhe zweimal und gib den Stand aus.
    }
}`,solution:`class Zaehler {
    private int stand;

    Zaehler(int stand) {
        this.stand = stand;
    }

    void erhoehen() {
        stand = stand + 1;
    }

    int lesen() {
        return stand;
    }
}

public class Main {
    public static void main(String[] args) {
        Zaehler z = new Zaehler(0);
        z.erhoehen();
        z.erhoehen();
        System.out.println(z.lesen());
    }
}`,explanation:`Die zwei Aufrufe erhöhen das private Feld jeweils um eins. lesen liefert danach 2.`,question:`Was bewirkt private beim Feld stand?`,choices:[`Nur die eigene Klasse darf direkt darauf zugreifen.`,`Den Wert kann nichts mehr verändern.`,`Der Wert wird automatisch verschlüsselt.`],answer:0,feedback:`private steuert den Zugriff im Programm. Methoden derselben Klasse dürfen das Feld weiterhin ändern.`},{id:`lists-generics`,title:`Listen und Typparameter`,minutes:16,body:`Arrays haben eine feste Länge. Eine ArrayList kann dagegen beim Hinzufügen von Einträgen wachsen. List beschreibt die gemeinsame Schnittstelle solcher Listen, ArrayList ist eine konkrete Umsetzung. Der Zusatz <String> legt fest, dass unsere Liste Texte enthält. Diese Typparameter heißen Generics und helfen dem Compiler, falsche Einträge früh zu erkennen. add hängt einen Wert an, get liest eine Position, und size liefert die Anzahl. Für Zahlen schreibst du in den Typparameter Integer statt int, weil dort keine primitiven Typen erlaubt sind. Die Imports stehen am Dateianfang und beziehen die Klassen aus der Standardbibliothek.`,why:`Eine wachsende Liste passt zu Aufgaben, deren Anzahl erst während der Nutzung feststeht.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        aufgaben.add("Lesen");
        aufgaben.add("Üben");
        System.out.println(aufgaben.get(0));
        System.out.println(aufgaben.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Die Imports stehen vor der Klasse und holen List und ArrayList aus der Java-Standardbibliothek. Externe Abhängigkeiten sind nicht nötig.`,task:`Füge die Einträge Lesen und Testen hinzu und gib alle Einträge mit einer erweiterten for-Schleife aus.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        // Ergänze Einträge und Ausgabe.
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        aufgaben.add("Lesen");
        aufgaben.add("Testen");
        for (String aufgabe : aufgaben) {
            System.out.println(aufgabe);
        }
    }
}`,explanation:`add vergrößert die Liste Schritt für Schritt. Die erweiterte for-Schleife funktioniert auch mit einer List und gibt Lesen und Testen aus.`,question:`Was bedeutet List<String>?`,choices:[`Die Liste enthält genau einen Text.`,`Jeder Eintrag der Liste hat den Typ String.`,`Die Liste ist unveränderlich.`],answer:1,feedback:`Der Typparameter legt den Eintragstyp fest, weder die Anzahl noch die Veränderbarkeit.`},{id:`maps-sets`,title:`Nachschlagen und Eindeutigkeit`,minutes:17,body:`Nicht jede Sammlung ist eine geordnete Liste. Ein Set hält jeden gleichen Eintrag nur einmal fest. Eine Map ordnet dagegen einem Schlüssel einen Wert zu, beispielsweise einem Namen eine Punktzahl. put speichert eine Zuordnung; derselbe Schlüssel ersetzt dabei seinen bisherigen Wert. getOrDefault liefert für einen unbekannten Schlüssel einen ausdrücklich gewählten Ersatzwert. Bei HashMap und HashSet solltest du dich nicht auf eine bestimmte Ausgabereihenfolge verlassen. Wähle die Sammlung immer danach, welche Frage dein Programm beantworten muss. Auch hier gelten Typparameter für Schlüssel und Wert.`,why:`Mit einer Map findest du Werte über ihre Bedeutung; ein Set verhindert doppelte Einträge.`,code:`import java.util.Map;
import java.util.HashMap;
import java.util.Set;
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        punkte.put("Ada", 7);
        Set<String> namen = new HashSet<>();
        namen.add("Ada");
        namen.add("Ada");
        System.out.println(punkte.getOrDefault("Ada", 0));
        System.out.println(namen.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Integer verpackt hier ganze Zahlen für den Werttyp der Map.`,task:`Speichere für Mina 9 Punkte und lies für Sam den Ersatzwert 0 ab.`,starter:`import java.util.Map;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        // Speichere Mina und frage Sam ab.
    }
}`,solution:`import java.util.Map;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        punkte.put("Mina", 9);
        System.out.println(punkte.getOrDefault("Sam", 0));
    }
}`,explanation:`Mina wird eingetragen. Für Sam existiert kein Eintrag, deshalb liefert getOrDefault den Wert 0.`,question:`Welche Sammlung eignet sich für einen Namen mit zugehöriger Punktzahl?`,choices:[`Map<String, Integer>`,`Set<String>`,`Ein einzelner int-Wert`],answer:0,feedback:`Eine Map bildet Schlüssel auf Werte ab und erlaubt das Nachschlagen über den Namen.`},{id:`exceptions`,title:`Fehlerfälle behandeln`,minutes:17,body:`Nicht jede Eingabe lässt sich wie gewünscht verarbeiten. Integer.parseInt wandelt einen Zahlentext in einen int um, scheitert aber an einem Wort. Java meldet einen solchen Fall mit einer Exception. Ein try-Block umfasst den Versuch, ein passender catch-Block behandelt den konkreten Fehler. Danach kann das Programm sinnvoll weiterlaufen. Fange nicht pauschal jeden Fehler ab und verschweige ihn. Eine hilfreiche Meldung erklärt, was die Person ändern kann; unerwartete Programmierfehler sollen dagegen sichtbar bleiben. Solche Laufzeitfehler erkennt der Compiler nicht, sie entstehen erst während der Ausführung.`,why:`Ungültige Eingaben sollen eine verständliche Reaktion auslösen, statt den Ablauf unkommentiert abzubrechen.`,code:`public class Main {
    public static void main(String[] args) {
        String eingabe = "acht";
        try {
            int zahl = Integer.parseInt(eingabe);
            System.out.println(zahl * 2);
        } catch (NumberFormatException fehler) {
            System.out.println("Bitte eine ganze Zahl eingeben.");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. NumberFormatException gehört zur Standardbibliothek und braucht keinen Import.`,task:`Ergänze die Umwandlung und teste nacheinander die Eingaben 12 und zwölf.`,starter:`public class Main {
    public static void main(String[] args) {
        String eingabe = "12";
        try {
            // Wandle eingabe um und gib die Zahl aus.
        } catch (NumberFormatException fehler) {
            System.out.println("Bitte eine ganze Zahl eingeben.");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        String eingabe = "12";
        try {
            int zahl = Integer.parseInt(eingabe);
            System.out.println(zahl);
        } catch (NumberFormatException fehler) {
            System.out.println("Bitte eine ganze Zahl eingeben.");
        }
    }
}`,explanation:`12 wird erfolgreich umgewandelt und ausgegeben. Mit zwölf entsteht eine NumberFormatException, und der catch-Block zeigt den Korrekturhinweis.`,question:`Wann läuft dieser catch-Block?`,choices:[`Nach jeder erfolgreichen Umwandlung`,`Bevor der try-Block beginnt`,`Wenn im try-Block eine NumberFormatException auftritt`],answer:2,feedback:`catch behandelt den angegebenen Exception-Typ, sobald der Versuch damit scheitert.`},{id:`packages`,title:`Code in Paketen ordnen`,minutes:16,body:`Pakete geben Klassen einen gemeinsamen Namensraum. Die package-Zeile steht am Anfang einer Java-Datei, noch vor möglichen Imports. Ein vollständiger Klassenname besteht dann aus Paket und Klassenname. Das hilft gegen Namenskonflikte und ordnet zusammengehörige Teile. Beim Kompilieren erzeugt javac mit der Option -d die passende Verzeichnisstruktur. Beim Start gibst du den vollständigen Namen an und zeigst Java über den Klassenpfad, wo die kompilierten Dateien liegen. Imports sparen Schreibarbeit, laden aber keine fremden Bibliotheken aus dem Internet.`,why:`Pakete halten wachsende Projekte übersichtlich und machen Klassennamen eindeutig.`,code:`package atelier;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hallo aus atelier");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 -d . Main.java kompilieren und mit java -cp . atelier.Main starten. Code wird hier nicht ausgeführt. Die Option -d . lässt javac den Paketordner atelier im aktuellen Verzeichnis anlegen. -cp . setzt dort den Klassenpfad.`,task:`Ändere das Paket zu lernraum, kompiliere mit -d . und starte die Klasse mit java -cp . lernraum.Main.`,starter:`package atelier;

public class Main {
    public static void main(String[] args) {
        System.out.println("Paketstart gelungen");
    }
}`,solution:`package lernraum;

public class Main {
    public static void main(String[] args) {
        System.out.println("Paketstart gelungen");
    }
}`,explanation:`Die Klasse heißt nun vollständig lernraum.Main. Nach dem Kompilieren liegt ihre class-Datei im Ordner lernraum und wird über java -cp . lernraum.Main gestartet.`,question:`Wie heißt die Klasse Main im Paket lernraum vollständig?`,choices:[`lernraum/Main.java`,`lernraum.Main`,`Main.lernraum`],answer:1,feedback:`Im vollständigen Java-Klassennamen trennt ein Punkt den Paketnamen vom Klassennamen.`},{id:`tests-without-dependencies`,title:`Prüfen ohne externe Bibliothek`,minutes:20,body:`Ein Test vergleicht ein tatsächliches Ergebnis mit einer Erwartung. Wähle die Erwartungen aus einer fachlichen Regel, nicht durch Abschreiben der Implementierung. Besonders aufschlussreich sind Werte direkt unter, auf und über einer Grenze. Gut prüfen lässt sich, was in einer eigenen Methode ohne Ein- und Ausgabe steht; main ruft sie nur mit Testwerten auf. Für den Einstieg genügt ein kleines Programm, das bei Abweichungen einen AssertionError wirft. Diese Prüfung ist immer aktiv. Das Schlüsselwort assert braucht dagegen einen zusätzlichen Startschalter. Größere Projekte verwenden meist JUnit; diese externe Testbibliothek muss zuerst eingerichtet werden.`,why:`Wiederholbare Prüfungen entdecken versehentliche Verhaltensänderungen schneller als einzelne manuelle Ausgaben.`,code:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 reicht nicht");
        if (!bestanden(10)) throw new AssertionError("10 reicht");
        System.out.println("Prüfungen erfolgreich");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. static erlaubt main den direkten Aufruf der Hilfsmethode. AssertionError gehört zur Standardbibliothek: keine externen Abhängigkeiten und kein Startschalter nötig.`,task:`Ergänze einen Test, der für 11 Punkte ebenfalls bestanden erwartet.`,starter:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 reicht nicht");
        if (!bestanden(10)) throw new AssertionError("10 reicht");
        // Prüfe auch 11 Punkte.
        System.out.println("Prüfungen erfolgreich");
    }
}`,solution:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 reicht nicht");
        if (!bestanden(10)) throw new AssertionError("10 reicht");
        if (!bestanden(11)) throw new AssertionError("11 reicht");
        System.out.println("Prüfungen erfolgreich");
    }
}`,explanation:`Das Ausrufezeichen kehrt das Ergebnis um. Nur wenn 11 fälschlich nicht besteht, wirft der Test einen Fehler; sonst erscheint Prüfungen erfolgreich.`,question:`Welche Testwerte prüfen die Grenze 10 besonders gezielt?`,choices:[`Nur der Wert 1000`,`9, 10 und 11`,`Dreimal der Wert 20`],answer:1,feedback:`Direkt unter, genau auf und direkt über der Grenze werden typische Vergleichsfehler sichtbar.`}]},{id:`runtime`,title:`Java zur Laufzeit verstehen`,level:`Vertiefung`,icon:`⚙️`,description:`JVM, Referenzen, Speicher, Ressourcen und nebenläufige Aufgaben bewusst einsetzen.`,lessons:[{id:`jvm-bytecode`,title:`Vom Quelltext zur JVM`,minutes:14,body:`javac übersetzt eine Java-Datei in Bytecode, der in einer class-Datei liegt. Der Befehl java startet eine Java Virtual Machine, kurz JVM, und führt diesen Bytecode aus. Ein Übersetzungsfehler entsteht vor dem Start, etwa bei einer fehlenden Klammer. Ein Laufzeitfehler entsteht dagegen während der Ausführung, beispielsweise bei einem ungültigen Arrayindex. Nach einer Quelltextänderung musst du neu kompilieren, damit deine class-Datei aktuell ist. Sonst kann ein scheinbar erfolgreicher Start noch den alten Programmstand ausführen. Die Trennung dieser beiden Schritte hilft dir, Fehlermeldungen an der richtigen Stelle zuzuordnen.`,why:`Wer weiß, welche Datei beim Start tatsächlich ausgeführt wird, erkennt veraltete Programmstände sofort.`,code:`public class Main {
    public static void main(String[] args) {
        System.out.println("Stand 1");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Das JDK enthält den Compiler javac und die Laufzeitwerkzeuge. Die JVM führt die erzeugte Datei Main.class aus.`,task:`Ändere die Ausgabe auf Stand 2, kompiliere erneut und starte das Programm.`,starter:`public class Main {
    public static void main(String[] args) {
        System.out.println("Stand 1");
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Stand 2");
    }
}`,explanation:`Erst der erneute javac-Aufruf aktualisiert Main.class. java Main zeigt anschließend Stand 2.`,question:`Welche Aufgabe hat javac?`,choices:[`Es führt ausschließlich Tests aus.`,`Es übersetzt Java-Quelltext in Bytecode.`,`Es lädt automatisch alle Bibliotheken herunter.`],answer:1,feedback:`javac ist der Compiler. Die JVM übernimmt anschließend die Ausführung des Bytecodes.`},{id:`references-aliasing`,title:`Referenzen und gemeinsame Objekte`,minutes:18,body:`Bei einem primitiven Wert wie int kopiert eine Zuweisung den Zahlenwert. Bei einem Objekt kopiert sie dagegen eine Referenz auf dieses Objekt. Zwei Variablen können dadurch dieselbe veränderbare Liste erreichen. Eine Änderung über den einen Namen ist dann auch über den anderen sichtbar. Ein neuer ArrayList-Konstruktor mit der alten Liste erzeugt hingegen eine eigene Liste. Diese Kopie ist flach: Enthaltene veränderbare Objekte wären weiterhin geteilt. Unsere String-Einträge lassen sich nicht verändern, sondern nur durch andere Strings ersetzen. Für sie reicht die flache Kopie daher aus.`,why:`Das Referenzmodell erklärt, warum eine Änderung an einer Stelle unerwartet an anderer Stelle auftaucht.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Lesen");
        List<String> alias = original;
        alias.add("Testen");
        System.out.println(original.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Die Ausgabe ist 2, weil beide Variablen dasselbe Listenobjekt erreichen.`,task:`Erzeuge eine eigene Listenkopie, sodass original nach dem Hinzufügen weiterhin die Größe 1 hat.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Lesen");
        List<String> kopie = original;
        kopie.add("Testen");
        System.out.println(original.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Lesen");
        List<String> kopie = new ArrayList<>(original);
        kopie.add("Testen");
        System.out.println(original.size());
    }
}`,explanation:`new erzeugt einen getrennten Listenbehälter mit den bisherigen Einträgen. Das Hinzufügen betrifft nur die Kopie, die Ausgabe ist 1.`,question:`Was bewirkt die Zuweisung List<String> b = a?`,choices:[`Nur der erste Listeneintrag wird kopiert`,`Immer sämtliche Objekte werden tief kopiert`,`Die Referenz auf dieselbe Liste wird kopiert`],answer:2,feedback:`Die Zuweisung erzeugt keine neue Liste. a und b verweisen anschließend auf dasselbe Objekt.`},{id:`null-and-absence`,title:`Fehlende Werte erkennen`,minutes:15,body:`Eine Referenzvariable kann null enthalten. Das bedeutet, dass sie gerade kein Objekt bezeichnet. Ein Methodenaufruf auf null führt zu einer NullPointerException. Prüfe fehlende Werte deshalb dort, wo sie entstehen oder von außen ankommen. Bei && wird die rechte Seite nur ausgewertet, wenn die linke wahr ist; damit lässt sich ein sicherer Zugriff formulieren. Überlege auch fachlich, was Fehlen bedeutet: Ein unbekannter Name ist nicht automatisch dasselbe wie ein absichtlich leer eingegebener Text. Das Beispiel behandelt beides als fehlende Angabe.`,why:`Explizite Behandlung fehlender Angaben verhindert überraschende Abstürze und unklare Ersatzwerte.`,code:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (name != null && !name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name fehlt");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. isBlank() erkennt leeren oder nur aus Leerraum bestehenden Text. Der Startwert null steht bewusst ohne Anführungszeichen.`,task:`Ergänze die Nullprüfung vor isBlank und teste nacheinander die Werte null und Ada.`,starter:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (!name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name fehlt");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (name != null && !name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name fehlt");
        }
    }
}`,explanation:`Bei null ist die linke Bedingung false. Java überspringt dann isBlank, und es erscheint Name fehlt. Für Ada wird der Text ausgegeben.`,question:`Warum steht name != null in der Bedingung vor dem Aufruf von isBlank()?`,choices:[`Damit && den Aufruf bei einem fehlenden Objekt überspringt`,`Damit null automatisch in einen String umgewandelt wird`,`Damit der Name dauerhaft gespeichert wird`],answer:0,feedback:`Die Kurzschlussauswertung von && schützt den rechten Ausdruck, wenn die linke Prüfung fehlschlägt.`},{id:`garbage-collection`,title:`Speicher und Erreichbarkeit`,minutes:16,body:`Die JVM verwaltet den Speicher für Objekte mit einer Garbage Collection. Objekte können freigegeben werden, wenn sie vom laufenden Programm nicht mehr über relevante Referenzen erreichbar sind. Das bedeutet nicht, dass die Freigabe sofort nach einer bestimmten Zeile erfolgt. Auch wenn eine Variable nicht mehr auf ein Objekt zeigt, kann es über andere Referenzen weiterhin erreichbar bleiben. Sammlungen können viele Objekte unbeabsichtigt erreichbar halten. Entferne deshalb Einträge, die du nicht mehr brauchst. Die Garbage Collection ersetzt außerdem nicht das gezielte Schließen von Dateien oder Netzwerkverbindungen.`,why:`Verstandene Lebensdauern verhindern, dass langlebige Sammlungen immer mehr unnötige Daten festhalten.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        System.out.println(puffer.size());
        puffer.clear();
        System.out.println(puffer.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. byte[] ist hier ein kleiner Datenpuffer. Die Ausgabe zeigt Listeneinträge, nicht den Zeitpunkt einer Speicherfreigabe.`,task:`Leere die Liste nach der Verarbeitung, sodass ihre Größe anschließend 0 ist.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        // Entferne die nicht mehr benötigten Einträge.
        System.out.println(puffer.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        puffer.clear();
        System.out.println(puffer.size());
    }
}`,explanation:`clear entfernt die Einträge. Das Array wird hier nicht mehr referenziert und kann später eingesammelt werden; ein sofortiger Lauf der Garbage Collection ist nicht garantiert.`,question:`Was garantiert puffer.clear() in diesem Beispiel?`,choices:[`Dass die Liste keine Einträge mehr enthält`,`Dass der gesamte JVM-Speicher sofort frei ist`,`Dass alle offenen Dateien geschlossen werden`],answer:0,feedback:`clear verändert den Listeninhalt. Der Zeitpunkt der eigentlichen Speicherbereinigung liegt bei der JVM.`},{id:`resource-lifecycle`,title:`Ressourcen sicher schließen`,minutes:19,body:`Manche Objekte verwalten mehr als Arbeitsspeicher, etwa eine geöffnete Datei. Solche Ressourcen sollen zeitnah geschlossen werden, auch wenn während der Verarbeitung ein Fehler auftritt. try-with-resources übernimmt das für Objekte mit einer passenden Schließschnittstelle. Die Ressource wird dafür in den runden Klammern nach try angelegt. Beim Verlassen des Blocks wird sie geschlossen. Dateizugriffe können eine IOException auslösen; diese geprüfte Exception musst du behandeln oder ausdrücklich weitergeben. Unser Beispiel behandelt sie mit einer verständlichen Fehlermeldung. Ohne die Ressource in den Klammern müsstest du selbst an das Schließen denken.`,why:`Zuverlässiges Schließen verhindert liegengebliebene Dateizugriffe und erschöpfte Betriebssystemressourcen.`,code:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("notizen.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "Datei ist leer" : zeile);
        } catch (IOException fehler) {
            System.out.println("Lesen fehlgeschlagen: " + fehler.getMessage());
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Lege für den Erfolgsfall aufgaben.txt als UTF-8-Datei im Startordner an. Der Ausdruck bedingung ? a : b wählt zwischen zwei Ausgabetexten.`,task:`Lies statt notizen.txt die erste Zeile aus aufgaben.txt und behalte try-with-resources bei.`,starter:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("notizen.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "Datei ist leer" : zeile);
        } catch (IOException fehler) {
            System.out.println("Lesen fehlgeschlagen: " + fehler.getMessage());
        }
    }
}`,solution:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("aufgaben.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "Datei ist leer" : zeile);
        } catch (IOException fehler) {
            System.out.println("Lesen fehlgeschlagen: " + fehler.getMessage());
        }
    }
}`,explanation:`Der Pfad bestimmt die gelesene Datei. Der Reader wird bei Erfolg und bei Fehlern im Block automatisch geschlossen.`,question:`Wann schließt try-with-resources den Reader?`,choices:[`Nur nach einem manuellen Aufruf der Garbage Collection`,`Nur wenn die Datei leer ist`,`Beim Verlassen des Blocks, auch bei einer Exception`],answer:2,feedback:`Die Ressourcenverwaltung ist an den Block gebunden und nicht an einen unbestimmten Garbage-Collection-Zeitpunkt.`},{id:`immutable-values`,title:`Unveränderliche Daten verstehen`,minutes:17,body:`final verhindert eine neue Zuweisung an eine Variable. Bei einer Referenz macht es das erreichbare Objekt aber nicht automatisch unveränderlich: Eine final ArrayList darf weiterhin Einträge erhalten. List.copyOf erzeugt dagegen eine nicht veränderbare Momentaufnahme der Listeneinträge. Spätere Änderungen an der ursprünglichen Liste verändern diese Momentaufnahme nicht. Die enthaltenen Objekte werden dabei nicht tief kopiert. Für unsere unveränderlichen Strings passt das gut. Solche klaren Datengrenzen erleichtern das Nachdenken darüber, wer einen Zustand noch verändern darf.`,why:`Stabile Momentaufnahmen verhindern, dass bereits weitergegebene Ergebnisse nachträglich unerwartet verändert werden.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        final List<String> entwurf = new ArrayList<>();
        entwurf.add("Lesen");
        List<String> stand = List.copyOf(entwurf);
        entwurf.add("Testen");
        System.out.println(stand.size());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. List.copyOf akzeptiert keine null-Einträge. Ein add auf stand würde eine UnsupportedOperationException auslösen.`,task:`Ersetze die geteilte Referenz durch eine Momentaufnahme, deren Größe 1 bleibt.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> entwurf = new ArrayList<>();
        entwurf.add("Lesen");
        List<String> stand = entwurf;
        entwurf.add("Testen");
        System.out.println(stand.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> entwurf = new ArrayList<>();
        entwurf.add("Lesen");
        List<String> stand = List.copyOf(entwurf);
        entwurf.add("Testen");
        System.out.println(stand.size());
    }
}`,explanation:`Die Momentaufnahme enthält nur Lesen. Das spätere Hinzufügen verändert ausschließlich entwurf, die Ausgabe ist 1.`,question:`Was verhindert final bei einer Listenvariable?`,choices:[`Jede Änderung aller Listeneinträge`,`Die Zuweisung einer anderen Referenz an diese Variable`,`Jeden Methodenaufruf auf der Liste`],answer:1,feedback:`final bindet die Variable an dieselbe Referenz. Die Veränderbarkeit des Objekts ist eine eigene Eigenschaft.`},{id:`threads-and-join`,title:`Nebenläufige Arbeit starten`,minutes:20,body:`Ein Thread ist ein eigener Ausführungsstrang innerhalb des Programms. Mehrere Threads können zeitlich verschachtet und je nach Umgebung auch parallel arbeiten. Eine Runnable-Aufgabe beschreibt ihre Arbeit mit einer run-Methode. start beginnt einen neuen Thread; ein direkter Aufruf von run wäre dagegen nur ein gewöhnlicher Methodenaufruf. Mit join wartet der aufrufende Thread auf dessen Ende. Ohne solche Abstimmung solltest du keine bestimmte Reihenfolge annehmen. Nebenläufigkeit ist sinnvoll für unabhängige Arbeit, bringt aber zusätzliche Regeln für gemeinsam veränderte Daten mit.`,why:`Ein bewusstes Warten stellt sicher, dass eine Hintergrundaufgabe abgeschlossen ist, bevor ihr Ergebnis gebraucht wird.`,code:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Aufgabe fertig");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        worker.join();
        System.out.println("Alles fertig");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. implements Runnable erfüllt eine Schnittstelle der Standardbibliothek mit public void run(). throws InterruptedException gibt eine mögliche Unterbrechung von join an die Laufzeit weiter.`,task:`Ergänze das Warten, damit Ende erst nach Arbeit erscheint.`,starter:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Arbeit");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        // Warte auf worker.
        System.out.println("Ende");
    }
}`,solution:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Arbeit");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        worker.join();
        System.out.println("Ende");
    }
}`,explanation:`join kehrt nach dem Ende von worker zurück. Bei normalem Ablauf steht Arbeit daher vor Ende.`,question:`Welcher Aufruf startet tatsächlich einen neuen Thread?`,choices:[`worker.join()`,`worker.start()`,`worker.run()`],answer:1,feedback:`start startet den neuen Ausführungsstrang. join wartet, während run allein nur eine normale Methode aufruft.`},{id:`atomic-shared-state`,title:`Gemeinsame Änderungen koordinieren`,minutes:22,body:`Eine Erhöhung besteht logisch aus Lesen, Rechnen und Schreiben. Wenn zwei Threads einen gewöhnlichen int gleichzeitig so verändern, können Aktualisierungen verloren gehen. AtomicInteger bietet dafür einzelne atomare Operationen wie incrementAndGet. Atomar bedeutet hier, dass diese Aktualisierung als unteilbare Operation mit passender Sichtbarkeit erfolgt. Das macht nicht automatisch eine ganze Folge mehrerer Operationen sicher. Unsere zwei Threads teilen denselben Zähler und erhöhen ihn jeweils einmal. Erst nach beiden join-Aufrufen liest main das abgeschlossene Gesamtergebnis.`,why:`Gemeinsame Zähler sollen keine Ereignisse verlieren, wenn mehrere Aufgaben gleichzeitig Ergebnisse melden.`,code:`import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger zaehler = new AtomicInteger(0);
        Runnable arbeit = () -> zaehler.incrementAndGet();
        Thread a = new Thread(arbeit);
        Thread b = new Thread(arbeit);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(zaehler.get());
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. () -> zaehler.incrementAndGet() ist eine Lambda-Kurzform für die parameterlose Runnable-Arbeit. Beide Threads verwenden denselben AtomicInteger.`,task:`Ergänze die atomare Erhöhung in der Aufgabe. Nach beiden Threads muss der Wert 2 erscheinen.`,starter:`import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger zaehler = new AtomicInteger(0);
        Runnable arbeit = () -> {
            // Erhöhe atomar um eins.
        };
        Thread a = new Thread(arbeit);
        Thread b = new Thread(arbeit);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(zaehler.get());
    }
}`,solution:`import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger zaehler = new AtomicInteger(0);
        Runnable arbeit = () -> {
            zaehler.incrementAndGet();
        };
        Thread a = new Thread(arbeit);
        Thread b = new Thread(arbeit);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(zaehler.get());
    }
}`,explanation:`Jeder Thread führt genau eine atomare Erhöhung aus. Die beiden join-Aufrufe stellen sicher, dass beide vor der Ausgabe beendet sind.`,question:`Welche Aussage zu AtomicInteger stimmt?`,choices:[`Es macht jede Folge beliebiger Operationen atomar.`,`Es ersetzt das Warten auf Threads.`,`incrementAndGet führt eine einzelne Erhöhung atomar aus.`],answer:2,feedback:`Die Garantie gilt für die einzelne atomare Operation. Mehrschrittige Regeln und das Ende von Aufgaben brauchen eigene Koordination.`}]},{id:`professional`,title:`Verlässlich weiterentwickeln`,level:`Praxis`,icon:`🛠️`,description:`Typisches Java schreiben, Fehler eingrenzen, KI-Änderungen prüfen und ein Projekt abschließen.`,lessons:[{id:`java-idioms`,title:`Typisches Java: Konstanten und record`,minutes:20,body:`Ein Idiom ist eine vertraute Schreibweise, die Java-Entwicklerinnen und Entwickler auf den ersten Blick wiedererkennen. Dazu gehören Namen in Kleinschreibung mit Binnenmajuskeln für Variablen und Methoden, Konstanten als static final und die erweiterte for-Schleife statt einer Zählung mit Index. Ein neueres Idiom ist record: Es bündelt zusammengehörige Werte zu einem unveränderlichen Datentyp. Der Compiler erzeugt den Konstruktor, die Lesemethoden und eine lesbare Textform automatisch. Statt zweier loser Variablen für Titel und Dauer erhältst du damit einen benannten Typ, dessen Bedeutung sofort klar ist.`,why:`Idiomatischer Code ist für andere leichter lesbar und nutzt bewährte Sprachmittel statt eigener Umwege.`,code:`record Aufgabe(String titel, int minuten) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Java üben", 30);
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " Minuten");
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. record ist seit JDK 16 Teil von Java; die geschweiften Klammern hinter dem Recordkopf gehören zur Deklaration. Konstruktor und Lesemethoden wie minuten() entstehen automatisch.`,task:`Ergänze im record ein drittes Feld fach vom Typ String, übergib beim Erzeugen den Wert Programmieren und gib das Fach aus.`,starter:`record Aufgabe(String titel, int minuten) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Java üben", 30);
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " Minuten");
        // Ergänze das Feld fach im record und gib es aus.
    }
}`,solution:`record Aufgabe(String titel, int minuten, String fach) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Java üben", 30, "Programmieren");
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " Minuten");
        System.out.println(aufgabe.fach());
    }
}`,explanation:`Der Konstruktor erwartet nun drei Werte in der Reihenfolge der Komponenten. Die automatisch erzeugte Lesemethode fach() liefert Programmieren.`,question:`Was erzeugt der Compiler bei record Aufgabe(String titel, int minuten) automatisch?`,choices:[`Veränderbare Felder mit Setzern`,`Einen Konstruktor und Lesemethoden für die Komponenten`,`Eine main-Methode für den Programmeinstieg`],answer:1,feedback:`Ein record steht für unveränderliche Daten: Konstruktor, Lesemethoden, equals, hashCode und toString entstehen automatisch.`},{id:`debug-boundaries`,title:`Fehler gezielt eingrenzen`,minutes:20,body:`Beginne eine Fehlersuche mit einem konkreten Unterschied zwischen Erwartung und Beobachtung. Reduziere anschließend die Eingabe, bis der Fehler möglichst klein reproduzierbar ist. Bei einer Grenze hilft oft ein Wert genau auf dieser Grenze. Lies bei Exceptions zuerst Typ, Meldung und die erste passende Stelle aus deinem eigenen Code im Stacktrace. Verändere möglichst nur eine vermutete Ursache auf einmal. Halte den gefundenen Fall danach als Prüfung fest, damit derselbe Fehler bei späteren Änderungen nicht unbemerkt zurückkehrt. Das Beispiel scheitert absichtlich: Die Regel soll Rabatt ab 5 Stück gewähren.`,why:`Ein kleiner reproduzierbarer Fall ersetzt zufälliges Ändern durch nachvollziehbare Fehlersuche.`,code:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl > 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) {
            throw new AssertionError("Ab 5 Stück gilt Rabatt");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Dieses Ausgangsbeispiel scheitert absichtlich mit einem AssertionError an der Grenze. Die Meldung nennt die verletzte Erwartung; die Lösung korrigiert die Regel.`,task:`Korrigiere die Regel zu Rabatt ab 5 Stück und sichere zusätzlich mit einer Prüfung ab, dass 4 Stück keinen Rabatt erhalten.`,starter:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl > 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) throw new AssertionError("5 erhält Rabatt");
        // Ergänze den Fall unterhalb der Grenze.
    }
}`,solution:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl >= 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) throw new AssertionError("5 erhält Rabatt");
        if (rabatt(4)) throw new AssertionError("4 erhält keinen Rabatt");
        System.out.println("Grenze korrekt");
    }
}`,explanation:`Die Formulierung ab 5 schließt die 5 ein. >= erfüllt sie, und die zweite Prüfung schützt den Bereich darunter.`,question:`Welcher erste Schritt hilft bei einem gemeldeten Fehler?`,choices:[`Erwartung und tatsächliches Ergebnis für eine konkrete Eingabe festhalten`,`Mehrere Bedingungen gleichzeitig umschreiben`,`Die Fehlermeldung aus dem Code entfernen`],answer:0,feedback:`Ein konkreter, reproduzierbarer Unterschied gibt der Fehlersuche ein überprüfbares Ziel.`},{id:`review-ai-change`,title:`Eine KI-Änderung prüfen`,minutes:22,body:`Ein KI-Vorschlag ist eine Änderung, deren Verhalten du selbst prüfen musst. Lies zuerst die gewünschte Regel und dann den tatsächlichen Unterschied im Code. Kontrolliere Randfälle, neu eingeführte Abhängigkeiten und mögliche Nebenwirkungen. Eine erfolgreiche Kompilierung beweist nur einen kleinen Teil der Korrektheit. Im Beispiel soll eine leere oder nur aus Leerraum bestehende Eingabe ungültig sein. Der vorgeschlagene Längenvergleich übersieht Leerzeichen. Wähle Testfälle aus dieser Anforderung und übernimm die Änderung erst, wenn du erklären kannst, warum sie diese Fälle erfüllt.`,why:`Gezielte Reviews verhindern, dass plausibel aussehender generierter Code unbemerkt eine fachliche Regel verletzt.`,code:`public class Main {
    static boolean gueltig(String text) {
        return text != null && text.length() > 0;
    }

    public static void main(String[] args) {
        System.out.println(gueltig("   "));
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Dies ist ein absichtlich unvollständiger Vorschlag: Die Ausgabe true verletzt die genannte Regel. Für die Übung ist keine KI-Anbindung und keine externe Abhängigkeit nötig.`,task:`Korrigiere die Regel und sichere die Fälle null, leerer Text, drei Leerzeichen und Ada mit Prüfungen ab.`,starter:`public class Main {
    static boolean gueltig(String text) {
        return text != null && text.length() > 0;
    }

    public static void main(String[] args) {
        // Prüfe fehlende, leere, leere und gültige Eingaben.
    }
}`,solution:`public class Main {
    static boolean gueltig(String text) {
        return text != null && !text.isBlank();
    }

    public static void main(String[] args) {
        if (gueltig(null)) throw new AssertionError("null");
        if (gueltig("")) throw new AssertionError("leer");
        if (gueltig("   ")) throw new AssertionError("Leerraum");
        if (!gueltig("Ada")) throw new AssertionError("Ada");
        System.out.println("Review-Prüfungen erfolgreich");
    }
}`,explanation:`isBlank deckt leeren Text und reinen Leerraum ab. Die vorgeschaltete Nullprüfung verhindert einen Aufruf auf null. Vier Fälle aus der Anforderung sichern die Änderung ab.`,question:`Was ist die beste Grundlage für die Prüfung einer KI-Änderung?`,choices:[`Die gewünschte Regel einschließlich ihrer Randfälle`,`Nur die Erklärung der KI`,`Nur der neue Code, sofern er kompiliert`],answer:0,feedback:`Prüfungen sollen die Anforderung unabhängig testen. Eine überzeugende Erklärung oder erfolgreiche Übersetzung reicht dafür nicht.`},{id:`refactoring-preserve-behavior`,title:`Refactoring ohne Verhaltensänderung`,minutes:22,body:`Refactoring verändert die innere Struktur, während das beobachtbare Verhalten erhalten bleibt. Sichere deshalb zuerst wichtige Fälle der bestehenden Regel mit Prüfungen ab. Anschließend kannst du etwa eine schwer lesbare Bedingung benennen oder doppelte Berechnungen zusammenführen. Kleine Schritte machen es leichter, eine unbeabsichtigte Änderung zu erkennen. Eine neue Fachregel gehört in einen getrennten, eigenständig verständlichen Schritt. Im Beispiel wird die wiederholte Versandberechnung in eine Methode gezogen. Die Preise und insbesondere die Grenze für kostenlosen Versand dürfen dabei nicht wechseln.`,why:`Verhaltensgleiche Verbesserungen machen Code lesbarer, ohne gleichzeitig fachliche Unsicherheit einzuführen.`,code:`public class Main {
    public static void main(String[] args) {
        int warenwertA = 49;
        int warenwertB = 50;
        int versandA = warenwertA >= 50 ? 0 : 5;
        int versandB = warenwertB >= 50 ? 0 : 5;
        System.out.println(versandA);
        System.out.println(versandB);
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. Der Ausdruck bedingung ? a : b wählt bei true den Wert a, sonst b. Alle Beträge sind hier ganze Euro.`,task:`Ziehe die Regel in die Methode versand(int warenwert), behalte die Ausgaben 5 und 0 bei und sichere die Grenze mit Prüfungen ab.`,starter:`public class Main {
    static int versand(int warenwert) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(versand(49));
        System.out.println(versand(50));
        // Sichere die Grenze mit Prüfungen ab.
    }
}`,solution:`public class Main {
    static int versand(int warenwert) {
        return warenwert >= 50 ? 0 : 5;
    }

    public static void main(String[] args) {
        if (versand(49) != 5) throw new AssertionError("Versand unter 50");
        if (versand(50) != 0) throw new AssertionError("Versand ab 50");
        System.out.println(versand(49));
        System.out.println(versand(50));
    }
}`,explanation:`Die Regel steht jetzt einmal in versand. Die Prüfungen und die bisherigen Ausgaben bestätigen dieselben Ergebnisse an der entscheidenden Grenze.`,question:`Welche Änderung ist ein Refactoring?`,choices:[`Die Versandgrenze von 50 auf 60 ändern`,`Eine doppelte Regel zusammenführen und ihr Verhalten erhalten`,`Eine neue Gebührenart ergänzen`],answer:1,feedback:`Refactoring verbessert die Struktur. Neue Preise oder Grenzen sind dagegen fachliche Verhaltensänderungen.`},{id:`command-line-contract`,title:`Eingaben an der Grenze prüfen`,minutes:22,body:`Ein Kommandozeilenprogramm hat ebenfalls eine öffentliche Schnittstelle: Argumentanzahl, erlaubte Werte und verständliche Fehlermeldungen. Prüfe diese Regeln möglichst am Eingang und übergib erst danach gültige Daten an die Berechnung. Ein Text kann syntaktisch eine Zahl sein und fachlich trotzdem unzulässig bleiben, etwa eine negative Stückzahl. Eine obere Grenze schützt hier zusätzlich die kleine int-Rechnung vor Überlauf. Halte die Berechnung zudem in einer eigenen Methode ohne Ausgabe, damit main nur für Eingabe und Darstellung sorgt. Dokumentiere die Aufrufgrenzen direkt im Programm.`,why:`Klare Eingabegrenzen vermeiden unverständliche Abstürze und schützen Berechnungen vor ungeeigneten Werten.`,code:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Aufruf: java Main <Anzahl 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0 || anzahl > 100) {
                System.out.println("Anzahl muss zwischen 0 und 100 liegen.");
                return;
            }
            System.out.println("Preis: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Anzahl muss eine ganze Zahl sein.");
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main 3 starten. Code wird hier nicht ausgeführt. Probiere danach auch java Main, java Main abc und java Main -1. Das Beispiel zeigt Meldungen, legt aber keine besonderen Exitcodes fest.`,task:`Vervollständige die Bereichsprüfung für 0 bis einschließlich 100 und prüfe die Argumente 0, 100 und 101.`,starter:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Aufruf: java Main <Anzahl 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0) {
                System.out.println("Anzahl muss zwischen 0 und 100 liegen.");
                return;
            }
            System.out.println("Preis: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Anzahl muss eine ganze Zahl sein.");
        }
    }
}`,solution:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Aufruf: java Main <Anzahl 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0 || anzahl > 100) {
                System.out.println("Anzahl muss zwischen 0 und 100 liegen.");
                return;
            }
            System.out.println("Preis: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Anzahl muss eine ganze Zahl sein.");
        }
    }
}`,explanation:`Die Oder-Bedingung weist beide ungültigen Bereiche ab. 0 und 100 bleiben erlaubt, 101 erreicht die Berechnung nicht.`,question:`Warum reicht Integer.parseInt allein als Prüfung nicht aus?`,choices:[`Es kann überhaupt keine Zahlen lesen.`,`Es rundet jeden Wert automatisch auf 100.`,`Auch eine korrekt geschriebene Zahl kann außerhalb des erlaubten Bereichs liegen.`],answer:2,feedback:`Die Umwandlung prüft das Zahlenformat und den Wertebereich von int, nicht deine fachliche Grenze von 0 bis 100.`},{id:`final-project-task-planner`,title:`Abschlussprojekt: Lernplaner`,minutes:35,body:`Verbinde die Bausteine zu einem kleinen Lernplaner für das Terminal. Aufgaben werden als Texte in einer Liste gesammelt. Eine Methode prüft neue Einträge, entfernt äußere Leerzeichen und meldet über einen boolean, ob ein Eintrag angenommen wurde. Eine weitere Methode erstellt eine unveränderliche Momentaufnahme für die Ausgabe. Damit bleiben Eingaberegel, gespeicherter Zustand und Darstellung nachvollziehbar getrennt. Prüfe gültige und ungültige Einträge sowie die Unabhängigkeit der Momentaufnahme. Dieses überschaubare Projekt speichert nur während eines Programmlaufs und benötigt keine zusätzliche Bibliothek. Erweitere es anschließend mit eigenen Ideen.`,why:`Ein kleines vollständiges Projekt zeigt, wie Eingabeprüfung, Sammlungen, Methoden und Prüfungen zusammenspielen.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    static boolean hinzufuegen(List<String> plan, String text) {
        if (text == null || text.isBlank()) return false;
        plan.add(text.strip());
        return true;
    }

    static List<String> snapshot(List<String> plan) {
        return List.copyOf(plan);
    }

    public static void main(String[] args) {
        List<String> plan = new ArrayList<>();
        hinzufuegen(plan, " Java üben ");
        for (String aufgabe : snapshot(plan)) {
            System.out.println("- " + aufgabe);
        }
    }
}`,codeNote:`Vollständiger Inhalt der Datei Main.java mit JDK 17 oder neuer. Im Ordner der Datei mit javac -encoding UTF-8 Main.java kompilieren und mit java Main starten. Code wird hier nicht ausgeführt. strip() entfernt äußeren Leerraum. Alle Daten liegen im Arbeitsspeicher; es gibt keine Datei und keine Datenbank. Die Listenparameter werden immer mit einer vorhandenen Liste aufgerufen.`,task:`Implementiere beide Methoden. Prüfe null und Leerraum als ungültig, normalisiere Java üben und belege, dass eine Momentaufnahme nach einem weiteren Eintrag unverändert bleibt.`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    static boolean hinzufuegen(List<String> plan, String text) {
        return false;
    }

    static List<String> snapshot(List<String> plan) {
        return plan;
    }

    public static void main(String[] args) {
        List<String> plan = new ArrayList<>();
        // Ergänze Prüfungen und die abschließende Ausgabe.
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    static boolean hinzufuegen(List<String> plan, String text) {
        if (text == null || text.isBlank()) return false;
        plan.add(text.strip());
        return true;
    }

    static List<String> snapshot(List<String> plan) {
        return List.copyOf(plan);
    }

    public static void main(String[] args) {
        List<String> plan = new ArrayList<>();
        if (hinzufuegen(plan, null)) throw new AssertionError("null");
        if (hinzufuegen(plan, "   ")) throw new AssertionError("Leerraum");
        if (!hinzufuegen(plan, " Java üben ")) throw new AssertionError("Gültiger Text");
        if (!plan.equals(List.of("Java üben"))) throw new AssertionError("Normalisierung");
        List<String> stand = snapshot(plan);
        hinzufuegen(plan, "Tests lesen");
        if (!stand.equals(List.of("Java üben"))) throw new AssertionError("Momentaufnahme");
        if (plan.size() != 2) throw new AssertionError("Aktueller Plan");
        for (String aufgabe : plan) {
            System.out.println("- " + aufgabe);
        }
    }
}`,explanation:`Ungültige Texte verändern die Liste nicht. strip normalisiert den gültigen Eintrag. Die Momentaufnahme behält einen Eintrag, während der aktuelle Plan zwei enthält. Die Prüfungen laufen ohne externe Testbibliothek.`,question:`Welche Eigenschaft belegt der Vergleich von stand nach dem zweiten Eintrag?`,choices:[`Dass Aufgaben dauerhaft auf der Festplatte liegen`,`Dass Threads parallel arbeiten`,`Dass die Momentaufnahme unabhängig von späteren Listenänderungen bleibt`],answer:2,feedback:`Die Momentaufnahme hält den früheren Listenstand fest. Dauerhafte Speicherung und Nebenläufigkeit gehören nicht zu diesem Projekt.`}]}];export{e as javaTracks};