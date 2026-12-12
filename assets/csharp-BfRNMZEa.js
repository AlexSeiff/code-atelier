var e=`Vollständiger Inhalt von Program.cs in einer Konsolen-App mit C# 10+ und .NET 6+. Einmal mit installiertem .NET SDK „dotnet new console“ im Projektordner vorbereiten, dann Program.cs ersetzen und dort „dotnet run“ ausführen. Top-Level-Anweisungen benötigen keine eigene Program-Klasse und keine Main-Methode. Keine automatische Browser-Ausführung.`,t=[{id:`foundations`,title:`Deine ersten C#-Schritte`,level:`Einstieg`,icon:`🌱`,description:`Vom gespeicherten Namen bis zur eigenen Funktion: vierzehn kleine, aufeinander aufbauende Schritte.`,lessons:[{id:`variables-output`,title:`Einen Namen speichern und ausgeben`,minutes:8,body:`Ein Programm besteht aus Anweisungen, die der Reihe nach ausgeführt werden. Die erste Zeile legt eine Variable namens name an. Eine Variable gibt einem gespeicherten Wert einen Namen. string bedeutet, dass dieser Wert Text ist. Text steht in doppelten Anführungszeichen. Die zweite Zeile schreibt den gespeicherten Namen in die Konsole, ein einfaches Textfenster. Das Semikolon beendet jeweils eine Anweisung. Groß- und Kleinschreibung sind in C# wichtig.`,why:`Benannte Werte machen Eingaben und Ergebnisse verständlich, etwa den Namen auf einer Begrüßung.`,code:`string name = "Ada";
System.Console.WriteLine(name);`,codeNote:e,task:`Lies den Code: Welcher Wert steckt in name, und welche Zeile gibt ihn aus? Ändere dann nur den Text in den Anführungszeichen auf "Sam", um die Zuordnung zu prüfen.`,starter:`string name = "Ada";
System.Console.WriteLine(name);`,solution:`string name = "Sam";
System.Console.WriteLine(name);`,explanation:`Die erste Zeile speichert den Text "Ada" (bzw. nach der kleinen Änderung "Sam") in name. WriteLine(name) liest genau diesen gespeicherten Wert und gibt ihn aus; der Variablenname selbst erscheint nicht im Output.`,question:`Was bezeichnet string in der ersten Zeile?`,choices:[`Den Datentyp für Text`,`Den Namen des Programms`,`Einen Befehl zum Drucken`],answer:0,feedback:`string beschreibt die Art des Werts. name ist der selbst gewählte Variablenname; WriteLine gibt den Inhalt aus, nicht das Wort "name".`},{id:`whole-and-decimal-numbers`,title:`Mit Zahlen arbeiten`,minutes:8,body:`Nicht jeder Wert ist Text. Für ganze Zahlen wie eine Anzahl verwendet C# häufig int. Für Geldbeträge eignet sich decimal, weil es Dezimalbrüche passend darstellen kann. Ein decimal-Zahlenwert erhält hier das Suffix m. Im Quelltext steht ein Punkt als Dezimaltrennzeichen, auch wenn du sonst mit einem Komma schreibst. Zahlen brauchen keine Anführungszeichen. Die Ausgabe kann abhängig von den Spracheinstellungen deines Rechners trotzdem ein Komma anzeigen.`,why:`Mit passenden Zahlentypen kannst du Mengen und Preise später zuverlässig berechnen.`,code:`int tickets = 3;
decimal price = 12.50m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,codeNote:e,task:`Lies den Code Zeile für Zeile: Welche Ausgabe erzeugt jede WriteLine-Zeile? Passe danach nur die zwei Zahlenwerte so an, dass 5 Tickets und 8,75 als Preis dargestellt werden.`,starter:`int tickets = 3;
decimal price = 12.50m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,solution:`int tickets = 5;
decimal price = 8.75m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,explanation:`Die erste WriteLine gibt den int-Wert von tickets aus, die zweite den decimal-Wert von price. Für die kleine Anpassung werden nur die Literale geändert: 5 bleibt ein int, 8.75m ist ein decimal-Literal (Punkt im Quelltext, Suffix m).`,question:`Welcher Wert passt direkt zu decimal price?`,choices:[`"8,75"`,`8.75m`,`"acht Euro"`],answer:1,feedback:`8.75m ist ein decimal-Wert. Die anderen Vorschläge sind Texte in Anführungszeichen und damit strings, keine Zahlen.`},{id:`text-values`,title:`Text zusammensetzen`,minutes:8,body:`Ein string kann einen Namen, einen Satz oder sogar gar keine Zeichen enthalten. Mit dem Pluszeichen setzt du zwei Texte zu einem neuen Text zusammen. Leerzeichen entstehen dabei nicht automatisch: Du schreibst sie ausdrücklich in einen der Texte. Der ursprüngliche Name bleibt erhalten. Du kannst das Ergebnis in einer weiteren Variable speichern. So bekommt jeder wichtige Zwischenstand einen verständlichen Namen, statt als lange Anweisung verborgen zu bleiben.`,why:`Zusammengesetzte Texte brauchst du für Begrüßungen, Beschriftungen und einfache Meldungen.`,code:`string name = "Ada";
string greeting = "Hallo " + name;
System.Console.WriteLine(greeting);`,codeNote:e,task:`Lies den Code und bestimme die Ausgabe. Welche Variable liefert welchen Teil des Textes? Ändere danach nur die Zusammensetzung so, dass "Ziel: Berlin" entsteht.`,starter:`string city = "Berlin";
string message = "Ziel: " + city;
System.Console.WriteLine(message);`,solution:`string city = "Berlin";
string message = "Ziel: " + city;
System.Console.WriteLine(message);`,explanation:`message entsteht aus zwei Teilen: dem festen Text "Ziel: " (inklusive Leerzeichen) und dem Wert von city. Das Plus verbindet beide zu einem neuen string; city selbst bleibt unverändert "Berlin".`,question:`Was ergibt "Hallo" + "Ada"?`,choices:[`Hallo Ada`,`Hallo+Ada`,`HalloAda`],answer:2,feedback:`Beim Zusammensetzen wird kein Leerzeichen ergänzt. Da "Hallo" ohne Leerzeichen endet und "Ada" ohne Leerzeichen beginnt, entsteht direkt "HalloAda".`},{id:`reassign-values`,title:`Einen Wert ändern`,minutes:8,body:`Eine Variable darf während des Programms einen neuen Wert erhalten. Bei ihrer ersten Anlage schreibst du den Datentyp dazu. Bei einer späteren Zuweisung verwendest du nur noch den Namen und das Gleichheitszeichen. Der alte Wert wird durch den neuen ersetzt. Bereits ausgegebene Zeilen ändern sich dadurch nicht rückwirkend. Lies das Beispiel deshalb von oben nach unten und überlege nach jeder Zeile, welcher Wert gerade in places gespeichert ist.`,why:`Programme müssen Zustände verändern können, beispielsweise einen Punktestand nach einer beantworteten Frage.`,code:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,codeNote:e,task:`Lies den Ablauf von oben nach unten: Welchen Wert gibt die erste und welchen die zweite Ausgabe aus? Verfolge, wann die Zuweisung den gespeicherten Wert ersetzt.`,starter:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,solution:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,explanation:`Nach Zeile 1 ist places 2, daher gibt die erste Ausgabe 2 aus. Zeile 3 weist ohne neues "int" den Wert 1 zu und ersetzt damit 2. Die zweite Ausgabe liest den aktuellen Wert und zeigt 1; die erste Zeile auf dem Bildschirm bleibt davon unberührt.`,question:`Welcher Wert steht nach places = 1 in places?`,choices:[`1`,`2`,`Beide Werte gleichzeitig`],answer:0,feedback:`Eine neue Zuweisung ersetzt den vorherigen Wert der Variable. places kann zu jedem Zeitpunkt nur einen aktuellen Wert enthalten.`},{id:`arithmetic`,title:`Ergebnisse berechnen`,minutes:10,body:`Mit Zahlen kannst du rechnen: Plus addiert, Minus zieht ab, der Stern multipliziert und der Schrägstrich teilt. Klammern legen fest, welcher Teil zuerst berechnet wird. Ohne Klammern gilt wie in der Schule Punktrechnung vor Strichrechnung. Achte beim Teilen auf die Datentypen: Zwei int-Werte liefern wieder eine ganze Zahl, wobei Nachkommastellen abgeschnitten werden. Ein decimal-Wert erlaubt hier ein Ergebnis mit Nachkommastellen. Speichere das Ergebnis unter einem aussagekräftigen Namen.`,why:`Rechnen verbindet einzelne Angaben zu nützlichen Ergebnissen wie einem Gesamtpreis.`,code:`int count = 3;
decimal unitPrice = 2.50m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,codeNote:e,task:`Lies den Code und bestimme, welchen Wert total erhält und was ausgegeben wird. Prüfe dabei, welche Variable die Anzahl und welche den Einzelpreis liefert.`,starter:`int count = 4;
decimal unitPrice = 1.80m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,solution:`int count = 4;
decimal unitPrice = 1.80m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,explanation:`count liefert die Menge (4), unitPrice den Einzelpreis (1.80m). Die Multiplikation berechnet 4 * 1.80m = 7.20m; genau dieser Wert wird in total gespeichert und ausgegeben. Die Darstellung der Dezimalstelle hängt von der lokalen Spracheinstellung ab.`,question:`Was ist das Ergebnis von 5 / 2 mit zwei int-Werten?`,choices:[`2,5`,`2`,`3`],answer:1,feedback:`Ganzzahlige Division schneidet den Nachkommateil ab: 5 / 2 ergibt 2. Erst ein decimal-Operand wie 5m / 2 liefert 2,5.`},{id:`string-interpolation`,title:`Werte in Texte einsetzen`,minutes:9,body:`Längere Ausgaben werden mit vielen Pluszeichen schnell unübersichtlich. Ein Dollarzeichen vor einem Text erlaubt die sogenannte Stringinterpolation. Innerhalb dieses Texts setzt du Variablennamen in geschweifte Klammern. C# ersetzt diese Stellen durch die jeweiligen Werte. Die übrigen Zeichen bleiben normaler Text. Mit einem Format wie F2 nach einem Doppelpunkt kannst du zwei Nachkommastellen anzeigen. Diese Formatierung verändert nur die Darstellung, nicht den gespeicherten Zahlenwert oder spätere Berechnungen.`,why:`Lesbare Ausgaben helfen Menschen, Zahlen sofort einem Produkt oder Ergebnis zuzuordnen.`,code:`string product = "Heft";
decimal price = 1.8m;
System.Console.WriteLine($"{product}: {price:F2} EUR");`,codeNote:e,task:`Lies den Code und sage voraus, welcher vollständige Satz ausgegeben wird. Achte darauf, welcher Wert in welchen Platzhalter gehört und was F2 an der Darstellung ändert.`,starter:`string name = "Ada";
int points = 12;
System.Console.WriteLine($"{name} hat {points} Punkte.");`,solution:`string name = "Ada";
int points = 12;
System.Console.WriteLine($"{name} hat {points} Punkte.");`,explanation:`Das führende $ aktiviert die Interpolation. {name} wird durch "Ada" ersetzt, {points} durch 12; der restliche Text bleibt unverändert. Die Ausgabe lautet daher: Ada hat 12 Punkte.`,question:`Was bewirkt F2 bei der Ausgabe eines decimal-Werts?`,choices:[`Es verdoppelt den Wert`,`Es ändert den Datentyp`,`Es zeigt zwei Nachkommastellen`],answer:2,feedback:`F2 ist eine Darstellungsvorgabe für die Ausgabe. Der gespeicherte decimal-Wert selbst bleibt unverändert und kann weiterberechnet werden.`},{id:`booleans-comparisons`,title:`Wahr oder falsch?`,minutes:9,body:`Der Datentyp bool kennt genau zwei Werte: true für wahr und false für falsch. Ein Vergleich erzeugt einen solchen Wahrheitswert. Mit >= prüfst du, ob eine Zahl mindestens so groß wie eine andere ist. Mit == vergleichst du zwei Werte auf Gleichheit. Das einzelne = hat eine andere Aufgabe: Es weist einen Wert zu. Speichere einen Vergleich zunächst in einer benannten Variable, damit du die Bedeutung der Prüfung leicht lesen kannst.`,why:`Vergleiche bilden Entscheidungen ab, etwa ob genügend Plätze oder Punkte vorhanden sind.`,code:`int age = 18;
bool isAdult = age >= 18;
System.Console.WriteLine(isAdult);`,codeNote:e,task:`Lies den Code und bestimme den Wert von available. Welcher Vergleich wird ausgewertet, und warum ist das Ergebnis true oder false?`,starter:`int stock = 3;
bool available = stock > 0;
System.Console.WriteLine(available);`,solution:`int stock = 3;
bool available = stock > 0;
System.Console.WriteLine(available);`,explanation:`Der Ausdruck stock > 0 vergleicht 3 mit 0. Da 3 größer als 0 ist, ergibt der Vergleich true; genau dieser bool-Wert wird in available gespeichert und ausgegeben.`,question:`Welches Zeichenpaar prüft Gleichheit?`,choices:[`==`,`=`,`>=`],answer:0,feedback:`== vergleicht zwei Werte auf Gleichheit. Das einzelne = weist einen Wert zu, und >= prüft auf "größer oder gleich".`},{id:`conditional-if`,title:`Eine Bedingung verwenden`,minutes:10,body:`Mit if führst du bestimmte Anweisungen nur dann aus, wenn eine Bedingung wahr ist. Die Bedingung steht in runden Klammern und muss einen bool-Wert ergeben. Geschweifte Klammern umschließen die Anweisungen, die dazugehören. Ist die Bedingung falsch, überspringt das Programm diesen Block. Danach geht es mit der nächsten Anweisung weiter. Einrückungen zeigen die Zugehörigkeit für Menschen; die geschweiften Klammern legen sie für C# fest. Verwende deshalb beides konsequent.`,why:`Bedingte Aktionen verhindern, dass beispielsweise eine Warnung auch bei ausreichendem Vorrat erscheint.`,code:`int stock = 2;
if (stock < 3)
{
    System.Console.WriteLine("Bald nachbestellen.");
}
System.Console.WriteLine("Prüfung beendet.");`,codeNote:e,task:`Lies den Code und bestimme, welche Zeilen bei points = 12 ausgeführt werden. Was würde sich ändern, wenn points 9 wäre? Passe nur die Bedingung so an, dass sie die Regel "mindestens zehn" ausdrückt.`,starter:`int points = 12;
if (points >= 10)
{
    System.Console.WriteLine("Ziel erreicht!");
}`,solution:`int points = 12;
if (points >= 10)
{
    System.Console.WriteLine("Ziel erreicht!");
}`,explanation:`Die Bedingung points >= 10 wird für 12 zu true, daher wird der Block ausgeführt und "Ziel erreicht!" ausgegeben. Bei 9 wäre der Vergleich false und der if-Block würde übersprungen; das Programm liefe danach normal weiter.`,question:`Was passiert bei einer falschen if-Bedingung?`,choices:[`Das Programm wird immer beendet`,`Der zugehörige Block wird übersprungen`,`Der Block läuft zweimal`],answer:1,feedback:`Nur der zugehörige Block entfällt. Anweisungen nach dem if laufen unabhängig davon weiter, sofern sie nicht selbst bedingt sind.`},{id:`conditional-else`,title:`Zwischen zwei Wegen wählen`,minutes:10,body:`Manchmal soll auch dann etwas passieren, wenn eine Bedingung falsch ist. Dafür ergänzt du nach dem if-Block einen else-Block. Von diesen beiden Blöcken wird genau einer ausgeführt. Du brauchst die umgekehrte Bedingung nicht noch einmal aufzuschreiben. Überlege zuerst, welche zwei Fälle fachlich vorkommen, und benenne sie in verständlichen Ausgaben. Anschließend prüfst du einen Wert für jeden Fall, damit du beide Wege deines Programms bewusst kennenlernst und nachvollziehen kannst.`,why:`Zwei klare Wege geben Nutzern auch bei einem nicht erfüllten Wunsch eine hilfreiche Rückmeldung.`,code:`int seats = 0;
if (seats > 0)
{
    System.Console.WriteLine("Buchung möglich.");
}
else
{
    System.Console.WriteLine("Ausgebucht.");
}`,codeNote:e,task:`Lies den Code und bestimme, welcher Zweig bei temperature = -2 ausgeführt wird. Welcher Zweig liefe bei 5 oder bei 0? Verfolge die Bedingung, ohne neue Logik zu bauen.`,starter:`int temperature = -2;
if (temperature < 0)
{
    System.Console.WriteLine("Frost");
}
else
{
    System.Console.WriteLine("Kein Frost");
}`,solution:`int temperature = -2;
if (temperature < 0)
{
    System.Console.WriteLine("Frost");
}
else
{
    System.Console.WriteLine("Kein Frost");
}`,explanation:`Bei -2 ist temperature < 0 wahr, also läuft der if-Block und gibt "Frost" aus. Bei 5 ist die Bedingung falsch; bei 0 ebenfalls (0 ist nicht kleiner als 0). In beiden Fällen läuft der else-Block und gibt "Kein Frost" aus.`,question:`Wann läuft der else-Block?`,choices:[`Immer nach dem if-Block`,`Nur wenn das Programm fehlschlägt`,`Wenn die if-Bedingung falsch ist`],answer:2,feedback:`else ist der alternative Weg, wenn die if-Bedingung falsch ist. Es läuft nie zusätzlich zum if-Block und auch nicht "immer danach".`},{id:`boolean-rules`,title:`Bedingungen verbinden`,minutes:11,body:`Entscheidungen hängen oft von mehreren Angaben ab. Mit && verknüpfst du Bedingungen durch „und“: Beide müssen wahr sein. Mit || bedeutet die Verknüpfung „oder“: Mindestens eine muss wahr sein. Ein Ausrufezeichen kehrt einen bool-Wert um. Verwende sprechende Namen und bei gemischten Regeln Klammern, damit die Absicht erkennbar bleibt. C# prüft die rechte Seite von && oder || nur, wenn sie für das Ergebnis noch gebraucht wird.`,why:`Zusammengesetzte Regeln beschreiben praktische Voraussetzungen wie vorhandene Plätze und eine gültige Anmeldung.`,code:`bool hasTicket = true;
bool isBlocked = false;
if (hasTicket && !isBlocked)
{
    System.Console.WriteLine("Willkommen!");
}`,codeNote:e,task:`Lies den Code und bestimme den Wert von getsDiscount. Welcher Teil macht das Ergebnis wahr, und würde es auch stimmen, wenn beide Werte true wären?`,starter:`bool isMember = false;
bool hasVoucher = true;
bool getsDiscount = isMember || hasVoucher;
System.Console.WriteLine(getsDiscount);`,solution:`bool isMember = false;
bool hasVoucher = true;
bool getsDiscount = isMember || hasVoucher;
System.Console.WriteLine(getsDiscount);`,explanation:`isMember ist false, hasVoucher ist true. Bei || genügt ein wahrer Teil, daher ist getsDiscount true. Auch wenn beide true wären, bliebe das Ergebnis true, weil "oder" mindestens einen wahren Wert verlangt.`,question:`Wann liefert a && b den Wert true?`,choices:[`Wenn beide wahr sind`,`Wenn genau einer wahr ist`,`Wenn beide falsch sind`],answer:0,feedback:`Das logische Und (&&) verlangt, dass beide Seiten wahr sind. Für "mindestens eine Seite wahr" verwendest du ||.`},{id:`arrays`,title:`Mehrere Werte aufbewahren`,minutes:10,body:`Ein Array speichert mehrere Werte desselben Typs unter einem gemeinsamen Namen. string[] bezeichnet ein Array aus Texten. Die Werte im Beispiel stehen zwischen geschweiften Klammern und werden durch Kommas getrennt. Über einen Index in eckigen Klammern greifst du auf einen einzelnen Eintrag zu. Die Zählung beginnt bei null. Length nennt die Anzahl der Einträge. Ein Array hat nach seiner Erstellung eine feste Länge; seine einzelnen Einträge können dennoch geändert werden.`,why:`Eine Sammlung ersetzt viele ähnlich benannte Variablen und hält zusammengehörige Daten beieinander.`,code:`string[] names = { "Ada", "Sam", "Mia" };
System.Console.WriteLine(names[0]);
System.Console.WriteLine(names.Length);`,codeNote:e,task:`Lies den Code und bestimme: Welcher Eintrag steht an Index 1, und was wird ausgegeben? Verfolge auch, dass die Länge des Arrays gleich bleibt.`,starter:`string[] shopping = { "Milch", "Reis", "Äpfel" };
shopping[1] = "Brot";
System.Console.WriteLine(shopping[1]);
System.Console.WriteLine(shopping.Length);`,solution:`string[] shopping = { "Milch", "Reis", "Äpfel" };
shopping[1] = "Brot";
System.Console.WriteLine(shopping[1]);
System.Console.WriteLine(shopping.Length);`,explanation:`Index 0 ist "Milch", Index 1 ist zunächst "Reis" und wird dann durch "Brot" ersetzt. Die Ausgabe zeigt daher "Brot" und danach 3. Der Wert am Index ändert sich, aber die feste Länge des Arrays bleibt drei.`,question:`Welcher Index bezeichnet den ersten Eintrag?`,choices:[`1`,`0`,`Die Länge des Arrays`],answer:1,feedback:`Arrays beginnen bei Index 0. Bei drei Einträgen sind die gültigen Indizes 0, 1 und 2; Length ist 3, aber kein Index.`},{id:`foreach`,title:`Jeden Eintrag bearbeiten`,minutes:11,body:`Mit foreach besuchst du jeden Eintrag einer Sammlung nacheinander. In den runden Klammern gibst du den Typ und einen Namen für den aktuellen Eintrag an. Hinter in steht die Sammlung. Der Block wird für jeden Eintrag einmal ausgeführt, bei einem leeren Array gar nicht. Du musst keinen Index verwalten. Eine außerhalb angelegte Variable kann Ergebnisse sammeln. Verändere zunächst nur diese Ergebnisvariable und lasse die durchlaufene Sammlung während der Schleife unverändert.`,why:`Schleifen erledigen wiederkehrende Arbeit für beliebig viele Einträge ohne kopierte Anweisungen.`,code:`string[] names = { "Ada", "Sam" };
foreach (string name in names)
{
    System.Console.WriteLine($"Hallo {name}!");
}`,codeNote:e,task:`Lies den Code und verfolge total Durchlauf für Durchlauf. Welcher Wert steht nach jedem Eintrag in total, und was wird am Ende ausgegeben?`,starter:`int[] prices = { 2, 4, 3 };
int total = 0;
foreach (int price in prices)
{
    total = total + price;
}
System.Console.WriteLine(total);`,solution:`int[] prices = { 2, 4, 3 };
int total = 0;
foreach (int price in prices)
{
    total = total + price;
}
System.Console.WriteLine(total);`,explanation:`total startet bei 0. 1. Durchlauf: price ist 2, total wird 2. 2. Durchlauf: price ist 4, total wird 6. 3. Durchlauf: price ist 3, total wird 9. Nach der Schleife gibt WriteLine 9 aus.`,question:`Wie oft läuft der Block bei einem leeren Array?`,choices:[`Einmal`,`Unendlich oft`,`Keinmal`],answer:2,feedback:`foreach führt seinen Block genau einmal pro vorhandenem Eintrag aus. Ist die Sammlung leer, gibt es keinen Durchlauf und der Block wird übersprungen.`},{id:`first-functions`,title:`Eine eigene Funktion schreiben`,minutes:12,body:`Eine Funktion fasst Anweisungen unter einem Namen zusammen. Bisher hast du mit WriteLine bereits eine bereitgestellte Funktion verwendet. Jetzt definierst du selbst eine kleine lokale Funktion in Program.cs. void bedeutet, dass sie keinen Ergebniswert zurückgibt. Die leeren runden Klammern zeigen, dass sie keine Eingabewerte erwartet. Erst ein Aufruf führt ihren Block aus. Die Definition allein erzeugt keine Ausgabe. Du kannst dieselbe Funktion mehrfach aufrufen und Änderungen zentral an einer Stelle vornehmen.`,why:`Ein benannter Arbeitsschritt vermeidet Wiederholung und macht den Ablauf deines Programms leichter lesbar.`,code:`ShowWelcome();
ShowWelcome();

void ShowWelcome()
{
    System.Console.WriteLine("Willkommen im Lernatelier!");
}`,codeNote:e+` ShowWelcome ist eine lokale Funktion im Top-Level-Programm.`,task:`Lies den Code und bestimme: Wo steht die Definition, wo der Aufruf? Wie oft wird die Ausgabe erscheinen? Wenn du willst, ändere nur den Text in der Ausgabe als kleine Probe.`,starter:`ShowMenu();

void ShowMenu()
{
    System.Console.WriteLine("1: Start");
}`,solution:`ShowMenu();

void ShowMenu()
{
    System.Console.WriteLine("1: Start");
}`,explanation:`Die Definition steht im Block von ShowMenu, wird aber erst beim Aufruf ShowMenu(); ausgeführt. Da es nur einen Aufruf gibt, erscheint "1: Start" genau einmal. Die Definition allein würde keine Ausgabe erzeugen.`,question:`Was bedeutet void?`,choices:[`Die Funktion gibt keinen Ergebniswert zurück`,`Die Funktion darf nichts ausgeben`,`Die Funktion läuft automatisch`],answer:0,feedback:`Eine void-Funktion kann etwas ausgeben, liefert dem Aufrufer aber keinen Rückgabewert. Sie läuft außerdem nur, wenn sie aufgerufen wird.`},{id:`parameters-return-values`,title:`Eingaben und Ergebnisse einer Funktion`,minutes:14,body:`Parameter geben einer Funktion die Werte, mit denen sie arbeiten soll. Du deklarierst sie mit Typ und Namen in den runden Klammern. Beim Aufruf übergibst du passende Argumente. Statt void steht vor dem Funktionsnamen nun der Typ des Ergebnisses. return liefert diesen Wert zurück und beendet den Funktionsaufruf. Der Aufrufer kann das Ergebnis speichern oder ausgeben. So bleibt die Berechnung unabhängig davon, wie du ihr Ergebnis später darstellen oder weiterverwenden möchtest.`,why:`Eine Berechnung mit klaren Eingaben und einem Ergebnis lässt sich leicht wiederverwenden und prüfen.`,code:`int total = Add(3, 4);
System.Console.WriteLine(total);

int Add(int left, int right)
{
    return left + right;
}`,codeNote:e,task:`Lies den Code: Welcher Wert wird an Double übergeben, was berechnet return, und was landet bei WriteLine? Verfolge den Datenfluss vom Aufruf zum Ergebnis.`,starter:`System.Console.WriteLine(Double(6));

int Double(int value)
{
    return value * 2;
}`,solution:`System.Console.WriteLine(Double(6));

int Double(int value)
{
    return value * 2;
}`,explanation:`Beim Aufruf Double(6) erhält der Parameter value den Wert 6. Der Ausdruck value * 2 ergibt 12. return gibt 12 an den Aufrufer zurück, und WriteLine gibt genau diesen Rückgabewert aus.`,question:`Was macht return value * 2?`,choices:[`Es druckt den Wert direkt`,`Es liefert das berechnete Ergebnis zurück`,`Es ruft die Funktion erneut auf`],answer:1,feedback:`return gibt dem Aufrufer einen Wert zurück und beendet den Funktionsaufruf. Die Konsolenausgabe entsteht hier erst, weil der Aufrufer WriteLine den Rückgabewert erhält.`}]},{id:`core`,title:`Daten und Regeln in C#`,level:`Aufbau`,icon:`🧩`,description:`Klassen, Records, fehlende Werte und Sammlungen für kleine, verständliche Anwendungen.`,lessons:[{id:`classes-and-objects`,title:`Zusammengehörige Daten als Klasse`,minutes:15,body:`Eine Klasse beschreibt, welche Daten und welches Verhalten ein Objekt besitzt. Ein Objekt ist ein konkretes Exemplar dieser Beschreibung. Mit new erzeugst du eines. Eine Property stellt einen benannten Wert bereit; get erlaubt das Lesen und set das Ändern. public macht die Property von außen erreichbar. Im Beispiel erhält der Name einen leeren Text als Anfangswert. Die Klassendefinition steht nach den ausführbaren Top-Level-Anweisungen. Eine zweite Instanz kann unabhängig einen anderen Namen speichern.`,why:`Klassen bündeln Angaben, die fachlich zu einer Person, Bestellung oder Aufgabe gehören.`,code:`Person person = new Person();
person.Name = "Ada";
System.Console.WriteLine(person.Name);

class Person
{
    public string Name { get; set; } = "";
}`,codeNote:e+` Typdefinitionen stehen in diesem einzelnen Beispiel am Dateiende.`,task:`Lies den Code und verfolge die Daten: Welches Objekt wird erzeugt, welche Property wird gesetzt, und welcher Wert wird ausgegeben? Erkenne auch, wo Typ und wo Instanzname stehen.`,starter:`Book book = new Book();
book.Title = "C# entdecken";
System.Console.WriteLine(book.Title);

class Book
{
    public string Title { get; set; } = "";
}`,solution:`Book book = new Book();
book.Title = "C# entdecken";
System.Console.WriteLine(book.Title);

class Book
{
    public string Title { get; set; } = "";
}`,explanation:`new Book() erzeugt ein konkretes Objekt vom Typ Book. Die Variable book verweist darauf. book.Title = "C# entdecken" setzt die Property, und WriteLine(book.Title) liest denselben Wert wieder aus. Book ist der Typ, book die konkrete Instanz.`,question:`Was erzeugt new Book()?`,choices:[`Eine neue Quellcodedatei`,`Einen neuen Datentyp`,`Eine Instanz der Klasse Book`],answer:2,feedback:`Die Klasse beschreibt die Form (den Typ). new Book() erzeugt daraus ein konkretes Objekt, also eine Instanz.`},{id:`constructors-and-methods`,title:`Objekte mit Regeln bauen`,minutes:17,body:`Ein Konstruktor läuft beim Erzeugen eines Objekts und nimmt dessen Anfangswerte entgegen. Er trägt den Namen der Klasse und hat keinen Rückgabetyp. Methoden sind Funktionen, die zu einem Typ gehören. Zusammen können sie verhindern, dass wichtige Änderungen beliebig verstreut stattfinden. private set erlaubt eine Änderung der Property nur innerhalb der Klasse. Unser Zähler bekommt einen Startwert und wird anschließend über eine benannte Methode erhöht. Dadurch ist seine vorgesehene Verwendung klar erkennbar.`,why:`Ein begrenzter Zugriff auf Zustände schützt Regeln und erleichtert spätere Änderungen an deren Umsetzung.`,code:`Counter counter = new Counter(2);
counter.Increment();
System.Console.WriteLine(counter.Value);

class Counter
{
    public int Value { get; private set; }
    public Counter(int start) { Value = start; }
    public void Increment() { Value = Value + 1; }
}`,codeNote:e,task:`Lies den Code und verfolge den Zustand von counter: Welcher Wert entsteht im Konstruktor, was ändert jeder Increment-Aufruf, und was wird ausgegeben? Achte auch darauf, warum Value nicht von außen gesetzt wird.`,starter:`Counter counter = new Counter(0);
counter.Increment();
counter.Increment();
System.Console.WriteLine(counter.Value);

class Counter
{
    public int Value { get; private set; }
    public Counter(int start) { Value = start; }
    public void Increment() { Value = Value + 1; }
}`,solution:`Counter counter = new Counter(0);
counter.Increment();
counter.Increment();
System.Console.WriteLine(counter.Value);

class Counter
{
    public int Value { get; private set; }
    public Counter(int start) { Value = start; }
    public void Increment() { Value = Value + 1; }
}`,explanation:`Der Konstruktor setzt Value beim Erzeugen auf 0. Der erste Increment erhöht auf 1, der zweite auf 2. WriteLine gibt 2 aus. Weil der Setter private ist, kann nur Code innerhalb von Counter Value ändern; von außen ist die Methode Increment der vorgesehene Weg.`,question:`Was bedeutet private set an einer öffentlichen Property?`,choices:[`Von außen lesbar, nur innerhalb der Klasse setzbar`,`Überall frei veränderbar`,`Nirgendwo lesbar`],answer:0,feedback:`Der öffentliche Getter erlaubt das Lesen von außen. Der private Setter begrenzt Änderungen auf die Klasse selbst, hier über Increment().`},{id:`records-and-value-equality`,title:`Datenwerte mit Records beschreiben`,minutes:14,body:`Ein record eignet sich für Daten, deren Inhalt im Vordergrund steht. Die kurze Schreibweise im Beispiel erzeugt einen Konstruktor und passende Properties. Zwei solche Records vergleichen ihre enthaltenen Werte statt nur ihre Objektidentität. Mit with erzeugst du eine Kopie, in der ausgewählte Properties andere Werte erhalten. Das Original bleibt dabei erhalten. Diese Kopie ist flach: Enthaltene veränderbare Objekte würden weiterhin gemeinsam verwendet. Unsere einfachen Text- und Zahlenwerte machen diesen Unterschied zunächst überschaubar.`,why:`Records helfen, Datenstände nachvollziehbar weiterzugeben und Änderungen als neue Werte auszudrücken.`,code:`Product original = new Product("Heft", 2m);
Product reduced = original with { Price = 1.50m };
System.Console.WriteLine($"{original.Price} / {reduced.Price}");

record Product(string Name, decimal Price);`,codeNote:e+` Die positionale Record-Deklaration erzeugt init-Properties; with erstellt hier eine neue Instanz.`,task:`Lies den Code und bestimme die Ausgabe. Welche Werte haben first.City und second.City nach dem with-Ausdruck, und warum bleibt das Original unverändert?`,starter:`Address first = new Address("Berlin");
Address second = first with { City = "Bonn" };
System.Console.WriteLine($"{first.City} / {second.City}");

record Address(string City);`,solution:`Address first = new Address("Berlin");
Address second = first with { City = "Bonn" };
System.Console.WriteLine($"{first.City} / {second.City}");

record Address(string City);`,explanation:`with erzeugt eine neue Record-Instanz auf Basis von first, setzt dort City auf "Bonn" und weist sie second zu. first bleibt unverändert mit City "Berlin". Die Ausgabe ist deshalb "Berlin / Bonn".`,question:`Was passiert beim gezeigten with-Ausdruck?`,choices:[`Das Original wird überschrieben`,`Eine Kopie mit geändertem Wert entsteht`,`Alle enthaltenen Objekte werden tief kopiert`],answer:1,feedback:`with erstellt eine flache Kopie mit den angegebenen Änderungen. Das Original bleibt unverändert; "tief kopiert" wäre etwas anderes.`},{id:`nullable-values`,title:`Fehlende Werte ausdrücklich behandeln`,minutes:15,body:`Nicht jede Information ist vorhanden. null bedeutet, dass kein Objektwert vorliegt; es ist nicht dasselbe wie ein leerer Text. Mit aktivierten Nullable-Hinweisen kennzeichnet string? einen Text, der fehlen darf. Der Operator ?? liefert einen Ersatz, wenn links null steht. Mit ?. greifst du nur dann auf ein Mitglied zu, wenn ein Objekt vorhanden ist. Die Hinweise des Compilers helfen beim Prüfen, ersetzen aber keine sinnvolle Entscheidung darüber, was ein fehlender Wert fachlich bedeutet.`,why:`Explizit behandelte Lücken vermeiden überraschende Fehler und irreführende Standardwerte.`,code:`#nullable enable
string? destination = null;
string label = destination ?? "Noch offen";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,codeNote:e+` #nullable enable aktiviert Nullable-Analyse ausdrücklich für diese Datei.`,task:`Lies den Code und bestimme beide Ausgaben. Was liefert ??, was liefert ?. bei einem null-Wert, und ändert sich destination selbst?`,starter:`#nullable enable
string? destination = null;
string label = destination ?? "Noch offen";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,solution:`#nullable enable
string? destination = null;
string label = destination ?? "Noch offen";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,explanation:`destination ist null. Daher wählt ?? den Ersatz "Noch offen" (erste Ausgabe). destination?.Length greift nicht auf Length zu, sondern ergibt null; danach liefert ?? 0 (zweite Ausgabe). destination selbst bleibt null, weil beide Ausdrücke nur lesen.`,question:`Wann liefert destination ?? "Noch offen" den Ersatz?`,choices:[`Bei jedem leeren Text`,`Bei jedem kurzen Namen`,`Wenn destination null ist`],answer:2,feedback:`?? prüft ausschließlich auf null. Ein leerer Text "" ist ein vorhandener Wert und würde nicht durch den Ersatz ersetzt.`},{id:`generic-lists`,title:`Wachsende Sammlungen mit List`,minutes:14,body:`Ein Array hat eine feste Länge. List<T> ist dagegen eine Sammlung, der du Einträge hinzufügen und aus der du Einträge entfernen kannst. Das T steht für den gewünschten Elementtyp, etwa string. Add hängt einen Eintrag an, Count nennt die aktuelle Anzahl. Mit foreach kannst du die Liste wie ein Array durchlaufen. Die using-Anweisung am Dateianfang macht Typnamen aus einem Namensraum direkt verfügbar. Verändere die Liste nicht während eines laufenden foreach-Durchlaufs.`,why:`Listen passen zu Einkaufszetteln und Aufgaben, deren Anzahl erst während der Nutzung entsteht.`,code:`using System.Collections.Generic;

List<string> tasks = new List<string>();
tasks.Add("Lesen");
tasks.Add("Üben");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,codeNote:e+` using System.Collections.Generic importiert Namen; es lädt kein zusätzliches Paket.`,task:`Lies den Code und bestimme: Wie viele Einträge enthält die Liste nach den beiden Add-Aufrufen, und in welcher Reihenfolge gibt foreach sie aus?`,starter:`using System.Collections.Generic;

List<string> tasks = new List<string> { "Lesen", "Üben" };
tasks.Add("Testen");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,solution:`using System.Collections.Generic;

List<string> tasks = new List<string> { "Lesen", "Üben" };
tasks.Add("Testen");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,explanation:`Die Liste startet mit zwei Einträgen ("Lesen", "Üben"). Add("Testen") hängt einen dritten Eintrag hinten an. Count ist danach 3, und foreach gibt die Einträge in derselben Reihenfolge aus: Lesen, Üben, Testen.`,question:`Welche Eigenschaft liefert die Anzahl einer List<string>?`,choices:[`Count`,`Length`,`Size()`],answer:0,feedback:`List<T> verwendet Count für die aktuelle Anzahl. Arrays und strings verwenden dagegen Length.`},{id:`dictionary-lookup`,title:`Werte über Schlüssel finden`,minutes:15,body:`Ein Dictionary ordnet jedem eindeutigen Schlüssel einen Wert zu. In Dictionary<string, int> ist der Schlüssel ein Text und der Wert eine ganze Zahl. Du suchst damit nach einem Begriff statt nach einer Position. TryGetValue prüft, ob der Schlüssel vorhanden ist, und stellt bei Erfolg den gefundenen Wert über out bereit. So behandelst du unbekannte Schlüssel ohne Ausnahme. Ein direkter Zugriff mit eckigen Klammern setzt dagegen voraus, dass der gesuchte Schlüssel existiert.`,why:`Nachschlagetabellen machen Zuordnungen wie Artikel zu Bestand oder Kürzel zu Beschreibung direkt zugänglich.`,code:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int>();
stock["Heft"] = 4;
if (stock.TryGetValue("Heft", out int count))
{
    System.Console.WriteLine(count);
}`,codeNote:e,task:`Lies den Code und bestimme: Welcher Zweig wird für den Schlüssel "Stift" ausgeführt, und warum? Verfolge, was TryGetValue zurückgibt und was mit count passiert.`,starter:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int> { ["Heft"] = 4 };
if (stock.TryGetValue("Stift", out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Unbekannt");
}`,solution:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int> { ["Heft"] = 4 };
if (stock.TryGetValue("Stift", out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Unbekannt");
}`,explanation:`Das Dictionary enthält nur den Schlüssel "Heft". Für "Stift" liefert TryGetValue false und setzt keinen nutzbaren Trefferwert. Deshalb wird der if-Block übersprungen und der else-Block gibt "Unbekannt" aus. Ein direkter Zugriff stock["Stift"] würde hier eine Ausnahme auslösen.`,question:`Warum eignet sich TryGetValue für unbekannte Schlüssel?`,choices:[`Es fügt jeden gesuchten Schlüssel hinzu`,`Es meldet das Fehlen mit false`,`Es sortiert das Dictionary`],answer:1,feedback:`TryGetValue prüft nur und meldet per bool, ob der Schlüssel vorhanden ist. Es verändert das Dictionary nicht und vermeidet eine Ausnahme bei fehlenden Schlüsseln.`},{id:`exceptions-and-validation`,title:`Ungültige Eingaben und Ausnahmen`,minutes:17,body:`Nicht jeder Text lässt sich als Zahl lesen. Für erwartbare ungültige Eingaben ist int.TryParse praktisch: Es meldet Erfolg oder Misserfolg als bool. Parse wirft dagegen bei ungeeignetem Text eine FormatException. Eine Ausnahme unterbricht den normalen Ablauf. Mit try und einem passenden catch behandelst du einen solchen Fall bewusst. Fange nicht pauschal alles ab, um anschließend einen scheinbar erfolgreichen Wert auszugeben. Die Fehlermeldung soll erklären, was fehlgeschlagen ist und wie es weitergehen kann.`,why:`Saubere Fehlerbehandlung unterscheidet korrigierbare Eingaben von unerwarteten Programmfehlern.`,code:`try
{
    int count = int.Parse("drei");
    System.Console.WriteLine(count);
}
catch (System.FormatException)
{
    System.Console.WriteLine("Bitte eine ganze Zahl eingeben.");
}`,codeNote:e+` FormatException gehört zu .NET. Die Übung verwendet TryParse für diesen erwartbaren Eingabefehler.`,task:`Lies den Code und bestimme: Welcher Zweig läuft bei input "12x", und warum? Vergleiche gedanklich mit Parse: Wo würde dort der Ablauf unterbrochen?`,starter:`string input = "12x";
if (int.TryParse(input, out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Ungültige Zahl");
}`,solution:`string input = "12x";
if (int.TryParse(input, out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Ungültige Zahl");
}`,explanation:`"12x" ist keine ganze Zahl. TryParse liefert deshalb false und schreibt keinen gültigen Ergebniswert für den Erfolgsfall; der else-Zweig läuft und gibt "Ungültige Zahl" aus. int.Parse("12x") würde stattdessen eine FormatException werfen und den normalen Ablauf unterbrechen.`,question:`Was passt am besten zu erwartbar ungültigen Zahleneingaben?`,choices:[`Jeden Fehler ignorieren`,`Immer 0 als Erfolg ausgeben`,`TryParse und beide Ergebnisse behandeln`],answer:2,feedback:`TryParse macht einen erwartbaren Eingabefehler zu einem normalen, prüfbaren Ergebnis. So behandelst du Erfolg und Fehlschlag ausdrücklich, statt Fehler zu verstecken oder falsche Werte auszugeben.`},{id:`linq-filter-and-project`,title:`Sammlungen mit LINQ abfragen`,minutes:18,body:`LINQ bietet benannte Operationen für Sammlungen. Where wählt passende Elemente aus, Select formt jedes ausgewählte Element in einen anderen Wert um. Der Ausdruck price => price >= 10 ist eine kleine namenlose Funktion: Links steht ihr Parameter, rechts ihr Ergebnis. Viele LINQ-Abfragen werden erst beim Durchlaufen ausgewertet. ToArray führt die Abfrage sofort aus und speichert die Ergebnisse in einem Array. Das hilft, wenn du einen festen Stand mehrfach verwenden möchtest.`,why:`Filter und Umformungen drücken Datenfragen oft verständlicher aus als mehrere verschachtelte Schleifen.`,code:`using System.Linq;

int[] prices = { 5, 12, 20 };
string[] labels = prices
    .Where(price => price >= 10)
    .Select(price => $"{price} EUR")
    .ToArray();
foreach (string label in labels)
{
    System.Console.WriteLine(label);
}`,codeNote:e+` System.Linq ist Teil der .NET-Bibliothek; kein externes Paket erforderlich.`,task:`Lies die Abfrage Schritt für Schritt: Welche Werte lässt Where durch, was macht Select aus ihnen, und was enthält selected am Ende?`,starter:`using System.Linq;

int[] numbers = { 1, 4, 2, 7 };
int[] selected = numbers
    .Where(number => number > 3)
    .ToArray();
System.Console.WriteLine(string.Join(", ", selected));`,solution:`using System.Linq;

int[] numbers = { 1, 4, 2, 7 };
int[] selected = numbers
    .Where(number => number > 3)
    .ToArray();
System.Console.WriteLine(string.Join(", ", selected));`,explanation:`Where prüft jedes Element: 1 > 3 ist falsch, 4 > 3 wahr, 2 > 3 falsch, 7 > 3 wahr. Übrig bleiben 4 und 7. ToArray führt die Abfrage sofort aus und speichert genau diese beiden Werte in einem neuen Array; numbers bleibt unverändert.`,question:`Was bewirkt ToArray am Ende dieser Abfrage?`,choices:[`Es wertet die Abfrage aus und speichert die Ergebnisse`,`Es löscht das ursprüngliche Array`,`Es verschiebt die Auswertung bis zur Ausgabe`],answer:0,feedback:`ToArray materialisiert die Abfrage sofort in einem neuen Array. Das ursprüngliche Array bleibt unverändert; ohne Materialisierung würden viele LINQ-Abfragen erst beim Durchlaufen ausgewertet.`}]},{id:`runtime`,title:`Programme außerhalb des Beispiels`,level:`Praxis`,icon:`⚙️`,description:`Die .NET-Laufzeit verstehen, Dateien nutzen und asynchrone Arbeit gezielt steuern.`,lessons:[{id:`dotnet-build-and-runtime`,title:`Vom Quelltext zum laufenden Programm`,minutes:14,body:`C# ist die Sprache, .NET stellt unter anderem Laufzeit und Standardbibliothek bereit. Das SDK enthält Werkzeuge zum Erstellen und Bauen eines Projekts. dotnet build prüft und übersetzt den Quelltext. dotnet run baut normalerweise bei Bedarf und startet die Anwendung. Ein Übersetzungsfehler verhindert diesen Start; ein Laufzeitfehler tritt erst während der Ausführung auf. Die ausgegebene Versionsnummer gehört zur tatsächlich verwendeten Laufzeit. Sie muss nicht mit der Versionsnummer deiner eingestellten C#-Sprache übereinstimmen.`,why:`Diese Unterscheidung hilft dir, Fehlermeldungen an der richtigen Stelle zu untersuchen.`,code:`System.Console.WriteLine("Das Programm läuft.");
System.Console.WriteLine($"Laufzeit: {System.Environment.Version}");`,codeNote:e+` „dotnet build“ und „dotnet run“ sind Terminalbefehle, kein C#-Quelltext.`,task:`Lies den Code und bestimme: Welche Information kommt aus der Laufzeit, welche aus dem Prozess? Sage voraus, welche Art von Ausgabe jede Zeile erzeugt (Versionstext bzw. true/false).`,starter:`System.Console.WriteLine($"Laufzeit: {System.Environment.Version}");
System.Console.WriteLine($"64-Bit-Prozess: {System.Environment.Is64BitProcess}");`,solution:`System.Console.WriteLine($"Laufzeit: {System.Environment.Version}");
System.Console.WriteLine($"64-Bit-Prozess: {System.Environment.Is64BitProcess}");`,explanation:`Environment.Version liest die Version der laufenden .NET-Laufzeit und gibt sie als Text aus. Environment.Is64BitProcess ist ein bool-Wert (True/False), der beschreibt, ob der aktuelle Prozess als 64-Bit-Prozess läuft. Beide Werte kommen vom laufenden Prozess, nicht vom Quelltext selbst.`,question:`Welche Aufgabe hat dotnet build?`,choices:[`Es führt nur den Browser aus`,`Es prüft und übersetzt das Projekt`,`Es installiert automatisch jedes beliebige SDK`],answer:1,feedback:`dotnet build prüft und übersetzt den Quelltext. Ein Übersetzungsfehler stoppt den Build; dotnet run startet die App (und baut bei Bedarf vorher).`},{id:`console-input`,title:`Echte Eingaben lesen`,minutes:15,body:`Bisher standen alle Werte direkt im Quelltext. Console.ReadLine liest eine Zeile aus der Standardeingabe und wartet bei interaktiver Nutzung auf deine Eingabe. Wenn keine Eingabe mehr verfügbar ist, kann das Ergebnis null sein. Deshalb behandeln wir es als string?. Mit TryParse prüfen wir anschließend das Format. Die zusätzliche Größenprüfung beschreibt eine fachliche Regel. So bleiben die Fragen „Ist das eine Zahl?“ und „Ist diese Zahl erlaubt?“ gedanklich getrennt.`,why:`Eingaben machen aus einem festen Beispiel ein Programm, das auf unterschiedliche Wünsche reagiert.`,code:`#nullable enable
System.Console.WriteLine("Wie alt?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Alter: {age}");
}
else
{
    System.Console.WriteLine("Bitte eine ganze Zahl von 0 bis 120 eingeben.");
}`,codeNote:e+` Dieses Beispiel benötigt ein interaktives Terminal; ReadLine kann dort auf Eingabe warten.`,task:`Lies den Code und verfolge drei Eingabefälle: "25", "-4" und "abc". Welcher Zweig läuft jeweils, und warum reicht TryParse allein nicht aus?`,starter:`#nullable enable
System.Console.WriteLine("Alter?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Alter: {age}");
}
else
{
    System.Console.WriteLine("Bitte eine ganze Zahl von 0 bis 120 eingeben.");
}`,solution:`#nullable enable
System.Console.WriteLine("Alter?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Alter: {age}");
}
else
{
    System.Console.WriteLine("Bitte eine ganze Zahl von 0 bis 120 eingeben.");
}`,explanation:`"25": TryParse gelingt (age 25), 25 liegt im Bereich 0..120, also Erfolgsausgabe. "-4": TryParse gelingt (age -4), aber age >= 0 ist falsch, daher else-Zweig. "abc": TryParse schlägt fehl, die Bedingung ist insgesamt falsch, daher else-Zweig. TryParse prüft Format/Wertebereich von int, nicht die fachliche Altersgrenze.`,question:`Warum genügt TryParse allein nicht für diese Altersregel?`,choices:[`Es kann nur Texte aus Dateien lesen`,`Es akzeptiert keine Null`,`Auch -4 ist eine gültige ganze Zahl`],answer:2,feedback:`TryParse prüft nur, ob der Text eine gültige int-Zahl ist. Die fachliche Regel (0 bis 120) muss zusätzlich geprüft werden.`},{id:`files-and-paths`,title:`Text in einer Datei speichern`,minutes:17,body:`Eine Datei bewahrt Daten über das Ende eines Programmlaufs hinaus auf. File.WriteAllText schreibt Text und überschreibt dabei eine vorhandene Datei am angegebenen Pfad. File.ReadAllText liest ihren gesamten Inhalt zurück. Path.Combine setzt Pfadbestandteile passend zum Betriebssystem zusammen. Wir verwenden einen eindeutig benannten Lernordner im temporären Verzeichnis, damit der Speicherort sichtbar bleibt. Auch dort können Zugriffs- oder Speicherfehler auftreten. Gib deshalb den Pfad aus und untersuche bei Problemen die konkrete Fehlermeldung.`,why:`Dateien ermöglichen einfache Notizen, Exporte und gespeicherte Ergebnisse ohne Datenbank.`,code:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "note.txt");
File.WriteAllText(path, "Heute habe ich C# geübt.");
System.Console.WriteLine(path);
System.Console.WriteLine(File.ReadAllText(path));`,codeNote:e+` Schreibt beziehungsweise überschreibt note.txt im ausgegebenen temporären Lernordner. Die Datei bleibt nach dem Lauf bestehen.`,task:`Lies den Code und verfolge die Daten: Welcher Pfad wird gebaut, was ist der Nebeneffekt von WriteAllText, und woher kommt der Text, den ReadAllText ausgibt?`,starter:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "plan.txt");
File.WriteAllText(path, "Nächster Schritt: Dateien");
System.Console.WriteLine(File.ReadAllText(path));
System.Console.WriteLine(path);`,solution:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "plan.txt");
File.WriteAllText(path, "Nächster Schritt: Dateien");
System.Console.WriteLine(File.ReadAllText(path));
System.Console.WriteLine(path);`,explanation:`Path.Combine baut einen plattformgerechten Pfad im temporären Ordner. CreateDirectory stellt den Ordner bereit (Nebeneffekt im Dateisystem). WriteAllText schreibt den Text in die Datei und überschreibt vorhandenen Inhalt. ReadAllText liest danach genau diesen Dateiinhalt zurück; die letzte Zeile gibt den Pfad aus.`,question:`Was geschieht mit einer vorhandenen Datei bei WriteAllText?`,choices:[`Ihr Inhalt wird überschrieben`,`Der neue Text wird immer angehängt`,`Der Aufruf wird immer übersprungen`],answer:0,feedback:`WriteAllText hat den Nebeneffekt, den Dateiinhalt zu ersetzen. Für Anhängen wäre AppendAllText der passende Aufruf.`},{id:`using-and-resource-lifetime`,title:`Ressourcen mit using freigeben`,minutes:17,body:`Ein geöffneter Dateizugriff hält Ressourcen des Betriebssystems belegt. Solche Ressourcen sollen rechtzeitig freigegeben werden, auch wenn im Block eine Ausnahme auftritt. Eine using-Anweisung mit einem Objekt ruft dafür am Ende Dispose auf. Das ist etwas anderes als using System.IO am Dateianfang, das nur Namen verfügbar macht. Im Beispiel endet der Schreibblock vor dem Lesen. Dadurch ist der Writer geschlossen und sein gepufferter Text vollständig an die Datei weitergegeben.`,why:`Klare Lebensdauern verhindern blockierte Dateien und noch nicht vollständig geschriebene Inhalte.`,code:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-log.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Start");
    writer.WriteLine("Fertig");
}
System.Console.WriteLine(File.ReadAllText(path));`,codeNote:e+` Erstellt oder überschreibt csharp-atelier-log.txt im temporären Verzeichnis. using um den Writer begrenzt dessen Lebensdauer.`,task:`Lies den Code und erkläre die Reihenfolge: Warum wird erst im using-Block geschrieben und erst danach gelesen? Was passiert am Blockende mit dem Writer?`,starter:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-lines.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Zeile A");
    writer.WriteLine("Zeile B");
}
System.Console.WriteLine(File.ReadAllText(path));`,solution:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-lines.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Zeile A");
    writer.WriteLine("Zeile B");
}
System.Console.WriteLine(File.ReadAllText(path));`,explanation:`Der StreamWriter puffert Ausgaben und hält die Datei geöffnet. Am Ende des using-Blocks wird Dispose aufgerufen: Puffer werden geschrieben und die Ressource freigegeben. Erst danach liest ReadAllText den vollständigen, fertigen Inhalt sicher ein.`,question:`Was leistet using um einen StreamWriter?`,choices:[`Es installiert ein Dateipaket`,`Es stellt Dispose am Blockende sicher`,`Es verhindert jeden möglichen Schreibfehler`],answer:1,feedback:`using sichert die Freigabe (Dispose) auch bei Ausnahmen. Es verhindert keine Schreibfehler, aber es verhindert, dass die Ressource offen bleibt.`},{id:`references-and-garbage-collection`,title:`Referenzen und Speicher verstehen`,minutes:17,body:`Bei einer Klasse enthält eine Variable eine Referenz auf ein Objekt. Wenn du sie einer zweiten Variable zuweist, entsteht normalerweise kein zweites Objekt. Beide Namen verweisen dann auf dieselben Daten. Eine Änderung ist über beide sichtbar. Die .NET-Speicherbereinigung, Garbage Collection genannt, kann nicht mehr erreichbare verwaltete Objekte später freigeben. Sie läuft nicht zwingend sofort. Für offene Dateien ersetzt sie daher kein using. Objektidentität, Dateninhalt und Ressourcenlebensdauer sind unterschiedliche Dinge.`,why:`Dieses Wissen erklärt überraschende gemeinsame Änderungen und hilft, Kopien bewusst statt versehentlich zu erstellen.`,code:`Box first = new Box();
first.Value = 1;
Box second = first;
second.Value = 9;
System.Console.WriteLine(first.Value);

class Box
{
    public int Value { get; set; }
}`,codeNote:e+` Das Beispiel verwendet eine Klasse. Werttypen wie int werden bei einer normalen Zuweisung als Werte kopiert.`,task:`Lies den Code und sage die Ausgabe voraus. Zeigen first und second auf dasselbe Objekt oder auf verschiedene? Welche Zeile verursacht die gemeinsame Änderung?`,starter:`Box first = new Box { Value = 1 };
Box second = first;
second.Value = 9;
System.Console.WriteLine($"{first.Value} / {second.Value}");

class Box
{
    public int Value { get; set; }
}`,solution:`Box first = new Box { Value = 1 };
Box second = first;
second.Value = 9;
System.Console.WriteLine($"{first.Value} / {second.Value}");

class Box
{
    public int Value { get; set; }
}`,explanation:`Box ist eine Klasse, also kopiert "second = first" nur die Referenz. Beide Variablen zeigen auf dasselbe Objekt. second.Value = 9 ändert dieses eine Objekt; deshalb sieht auch first.Value den Wert 9. Die Ausgabe ist "9 / 9". Eine unabhängige Kopie würde ein neues new Box(...) erfordern.`,question:`Was kopiert Box second = first bei einer Klasse?`,choices:[`Immer sämtliche Daten tief`,`Automatisch eine neue Box`,`Die Referenz auf dasselbe Objekt`],answer:2,feedback:`Bei Klassenvariablen wird die Referenz kopiert, nicht das Objekt. Erst ein eigenes new erzeugt eine zweite, unabhängige Instanz.`},{id:`async-await`,title:`Asynchrone Arbeit abwarten`,minutes:19,body:`Manche Arbeit besteht vor allem aus Warten, etwa auf Daten von einer Datei oder einem Dienst. Ein Task beschreibt eine noch laufende oder bereits abgeschlossene Operation. Task<int> verspricht zusätzlich ein ganzzahliges Ergebnis. Mit await wartest du innerhalb des Ablaufs auf die Fertigstellung, ohne den wartenden Thread einfach zu blockieren. async erlaubt await im Funktionskörper. Das macht eine Berechnung nicht automatisch schneller und startet auch nicht automatisch einen eigenen Thread für jede Funktion.`,why:`Asynchrones Warten hält Anwendungen bei langsamer Ein- und Ausgabe besser reaktionsfähig.`,code:`using System.Threading.Tasks;

int result = await LoadCountAsync();
System.Console.WriteLine(result);

async Task<int> LoadCountAsync()
{
    await Task.Delay(100);
    return 3;
}`,codeNote:e+` Top-Level-Programme dürfen await verwenden. Task.Delay simuliert hier Wartezeit; es findet kein Netzwerkzugriff statt.`,task:`Lies den Code und verfolge den Ablauf: Wo wird gewartet, was liefert LoadMessageAsync zurück, und was gibt WriteLine am Ende aus?`,starter:`using System.Threading.Tasks;

System.Console.WriteLine(await LoadMessageAsync());

async Task<string> LoadMessageAsync()
{
    await Task.Delay(100);
    return "Bereit";
}`,solution:`using System.Threading.Tasks;

System.Console.WriteLine(await LoadMessageAsync());

async Task<string> LoadMessageAsync()
{
    await Task.Delay(100);
    return "Bereit";
}`,explanation:`LoadMessageAsync startet und trifft auf await Task.Delay(100): Der Ablauf wartet auf den Abschluss der Verzögerung. Danach liefert return "Bereit" den string als Ergebnis des Task<string>. Das äußere await erhält diesen Wert, und WriteLine gibt "Bereit" aus.`,question:`Was bedeutet Task<string>?`,choices:[`Eine Operation mit einem später verfügbaren string-Ergebnis`,`Ein neuer Thread mit einem Namen`,`Eine Liste aus Texten`],answer:0,feedback:`Task<T> steht für eine Operation, die ein Ergebnis vom Typ T liefert (hier string). await wartet auf dieses Ergebnis; ein eigener Thread ist dadurch nicht garantiert.`},{id:`cooperative-cancellation`,title:`Asynchrone Arbeit abbrechen`,minutes:19,body:`Abbruch ist in .NET meist kooperativ: Ein Aufrufer signalisiert seinen Wunsch, und die Operation muss dieses Signal beachten. Eine CancellationTokenSource erzeugt das Signal; ihr Token wird weitergereicht. Viele asynchrone Methoden akzeptieren ein solches Token. Bei beachtetem Abbruch kann await eine OperationCanceledException auslösen. Behandle sie als eigenen Ausgang statt als erfolgreichen Abschluss. Ein Token beendet nicht gewaltsam beliebigen Code. Die Quelle selbst ist eine Ressource und wird in unserem Beispiel mit using freigegeben.`,why:`Abbruchmöglichkeiten sparen unnötige Wartezeit, wenn Nutzer eine Aktion verlassen oder ein Zeitlimit erreicht ist.`,code:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Fertig");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Abgebrochen");
}`,codeNote:e+` Cancel vor dem Warten macht den Abbruch hier reproduzierbar. In echten Abläufen kann ein späteres Signal oder CancelAfter verwendet werden.`,task:`Lies den Code und verfolge den Ablauf: Welcher Zweig wird ausgeführt, und warum? Was wäre anders, wenn Task.Delay das Token nicht bekäme?`,starter:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Fertig");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Abgebrochen");
}`,solution:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Fertig");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Abgebrochen");
}`,explanation:`source.Cancel() setzt das Abbruchsignal, bevor gewartet wird. Task.Delay erhält source.Token und prüft es: Der Abbruch wird als OperationCanceledException beim await sichtbar. Der catch-Block behandelt sie und gibt "Abgebrochen" aus; "Fertig" wird nicht erreicht. Ohne Token-Übergabe würde Delay das Signal nicht kennen und die volle Zeit warten.`,question:`Warum muss das Token weitergereicht werden?`,choices:[`Damit automatisch jeder Thread beendet wird`,`Damit die Operation das Abbruchsignal beobachten kann`,`Damit keine Ausnahme mehr möglich ist`],answer:1,feedback:`Abbruch ist kooperativ: Nur Code, der das Token erhält und beachtet, reagiert. Ohne Token keine Reaktion; bei beachtetem Abbruch kann eine OperationCanceledException auftreten.`},{id:`async-files-and-failures`,title:`Dateien asynchron lesen`,minutes:20,body:`Asynchrone Dateioperationen verbinden bekannte Dateipfade mit Task und await. Auch ihre Fehler werden beim Abwarten sichtbar. Ein try-Block muss deshalb das await einschließen, wenn er diese Fehler behandeln soll. Unser Beispiel schreibt zuerst eine kleine Übungsdatei und liest sie anschließend asynchron. Ein IO-Fehler wird ausdrücklich gemeldet statt als leerer Inhalt getarnt. Für sehr kleine lokale Dateien ist asynchroner Code nicht automatisch schneller; entscheidend sind Warteverhalten und die Anforderungen der Anwendung.`,why:`Die Verbindung von Ein- und Ausgabe mit klarer Fehlerbehandlung bereitet auf reale Datenquellen vor.`,code:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-async.txt");
try
{
    await File.WriteAllTextAsync(path, "Hallo Datei");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content);
}
catch (IOException error)
{
    System.Console.WriteLine($"Dateifehler: {error.Message}");
}`,codeNote:e+` Erstellt oder überschreibt csharp-atelier-async.txt im temporären Ordner. IOException deckt nicht alle möglichen Fehler ab, etwa fehlende Zugriffsrechte.`,task:`Lies den Code und verfolge Datenfluss und Fehlerpfad: Was wird geschrieben, was wird gelesen, und welche Ausgabe entsteht? Wo würde ein IO-Fehler sichtbar?`,starter:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-length.txt");
try
{
    await File.WriteAllTextAsync(path, "Lernen");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content.Length);
}
catch (IOException error)
{
    System.Console.WriteLine($"Dateifehler: {error.Message}");
}`,solution:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-length.txt");
try
{
    await File.WriteAllTextAsync(path, "Lernen");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content.Length);
}
catch (IOException error)
{
    System.Console.WriteLine($"Dateifehler: {error.Message}");
}`,explanation:`Zuerst wird "Lernen" asynchron in die Datei geschrieben (Nebeneffekt). Dann wird der Dateiinhalt asynchron gelesen; content ist "Lernen". content.Length ist 6, also wird 6 ausgegeben. Schlägt eine Operation fehl, wird der Fehler beim await sichtbar; da beide awaits im try stehen, fängt der catch-Block einen IOException ab.`,question:`Wo muss await stehen, damit das gezeigte catch einen IO-Fehler behandelt?`,choices:[`Immer außerhalb von try`,`Nur in einem Kommentar`,`Innerhalb des zugehörigen try-Blocks`],answer:2,feedback:`Ein fehlgeschlagener Task wirft seine Ausnahme beim await. Damit catch sie behandelt, muss das await im try-Block stehen.`}]},{id:`professional`,title:`Änderungen nachvollziehbar absichern`,level:`Vertiefung`,icon:`🛠️`,description:`Kleine Tests, klare Struktur und überprüfte Änderungen bis zum eigenen Abschlussprojekt.`,lessons:[{id:`tests-without-packages`,title:`Erwartetes Verhalten prüfen`,minutes:19,body:`Ein Test vergleicht ein tatsächliches Ergebnis mit einer vorher festgelegten Erwartung. Für erste Prüfungen brauchst du kein zusätzliches Testpaket: Eine Konsolenanwendung kann bei einer Abweichung eine Ausnahme auslösen. Wähle Beispiele aus der fachlichen Regel und nicht nur aus dem gerade geschriebenen Code. Prüfe normale Werte und wichtige Grenzen. Diese kleine Prüfroutine ersetzt keinen vollständigen Test-Runner, macht aber Fehler reproduzierbar. Eine Erfolgsmeldung erscheint erst, nachdem alle vorgesehenen Vergleiche bestanden wurden.`,why:`Wiederholbare Prüfungen zeigen nach einer Änderung, ob zugesagtes Verhalten weiterhin stimmt.`,code:`ExpectEqual(0, Double(0));
ExpectEqual(8, Double(4));
System.Console.WriteLine("Alle Prüfungen bestanden.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
    {
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
    }
}`,codeNote:e+` Eigenständiger Konsolen-Prüflauf ohne externe Pakete. Mit dotnet run starten, nicht mit dotnet test.`,task:`Lies den Testcode: Welche Eingaben werden geprüft, woher kommt der erwartete Wert, und was passiert bei einer Abweichung? Sage voraus, ob der Lauf erfolgreich endet.`,starter:`ExpectEqual(8, Double(4));
ExpectEqual(-6, Double(-3));
System.Console.WriteLine("Alle Prüfungen bestanden.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,solution:`ExpectEqual(8, Double(4));
ExpectEqual(-6, Double(-3));
System.Console.WriteLine("Alle Prüfungen bestanden.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,explanation:`Erster Test: Double(4) liefert 8, Erwartung ist 8 -> stimmt. Zweiter: Double(-3) liefert -6, Erwartung ist -6 -> stimmt. ExpectEqual vergleicht erwarteten und tatsächlichen Wert unabhängig voneinander; bei Abweichung wirft es eine Exception. Da beide Fälle passen, läuft das Programm bis zur Erfolgsmeldung.`,question:`Woher sollte die erwartete Ausgabe eines Tests kommen?`,choices:[`Aus der fachlichen Regel`,`Immer aus derselben Funktion noch einmal`,`Aus einem zufälligen Wert`],answer:0,feedback:`Die Erwartung kommt aus der fachlichen Regel (unabhängig vom Code). Würde man dieselbe Funktion zur Berechnung der Erwartung nutzen, könnte derselbe Fehler unbemerkt bleiben.`},{id:`separate-calculation-and-output`,title:`Code nach Aufgaben gliedern`,minutes:18,body:`Ein übersichtliches Programm trennt Berechnung von Ein- und Ausgabe. Die Berechnung nimmt Daten entgegen und liefert ein Ergebnis, ohne selbst nach Eingaben zu fragen oder Meldungen zu drucken. Der äußere Ablauf kümmert sich um diese Kontakte. So kannst du dieselbe Regel später in einer Konsole, einer Oberfläche oder einem Test verwenden. Du brauchst dafür nicht sofort viele Dateien oder zusätzliche Schnittstellen. Beginne mit einer kleinen Funktion, deren Name ihre fachliche Aufgabe klar beschreibt.`,why:`Unabhängige Berechnungen sind leichter zu testen und müssen bei einer neuen Oberfläche nicht neu geschrieben werden.`,code:`decimal total = CalculateTotal(3, 2m);
System.Console.WriteLine($"Gesamt: {total:F2} EUR");

 decimal CalculateTotal(int count, decimal unitPrice)
{
    return count * unitPrice;
}`,codeNote:e+` Die lokale Funktion zeigt die Trennung zunächst in einer Datei; größere Projekte können Typen später auf eigene Dateien verteilen.`,task:`Lies den Code und trenne gedanklich Aufgaben: Welche Zeile berechnet, welche gibt aus? Welche Eingaben und welchen Rückgabewert hat CalculateRemaining?`,starter:`int remaining = CalculateRemaining(10, 4);
System.Console.WriteLine($"Verbleibend: {remaining}");

int CalculateRemaining(int capacity, int booked)
{
    return capacity - booked;
}`,solution:`int remaining = CalculateRemaining(10, 4);
System.Console.WriteLine($"Verbleibend: {remaining}");

int CalculateRemaining(int capacity, int booked)
{
    return capacity - booked;
}`,explanation:`CalculateRemaining bekommt zwei Eingaben (capacity 10, booked 4) und gibt nur den berechneten Wert 6 zurück; sie druckt nichts. Der äußere Ablauf speichert das Ergebnis in remaining und entscheidet allein über die Ausgabe. So kann dieselbe Berechnung anderswo getestet oder anders dargestellt werden.`,question:`Welche Funktion lässt sich am einfachsten unabhängig prüfen?`,choices:[`Eine Funktion, die immer interaktive Eingaben verlangt`,`Eine Berechnung mit Parametern und Rückgabewert`,`Eine Funktion, die nur einen Bildschirm verändert`],answer:1,feedback:`Reine Berechnungen mit klaren Eingaben und Rückgabewert sind am leichtesten prüfbar: Aufruf mit bekannten Werten, Ergebnis vergleichen - ohne Konsole oder UI.`},{id:`review-ai-change`,title:`Eine KI-Änderung prüfen`,minutes:22,body:`Ein plausibler KI-Vorschlag ist zunächst ein ungeprüfter Änderungsvorschlag. Formuliere vor dem Übernehmen die gewünschte Regel und suche ein Beispiel an ihrer Grenze. Hier gilt kostenloser Versand ab 50 Euro, also einschließlich 50. Ein Wechsel von >= zu > wirkt klein, verändert aber genau diesen Fall. Lies den Unterschied, prüfe die betroffene Regel und führe passende Tests aus. Eine überzeugende Erklärung oder ein erfolgreicher Build allein beweist noch nicht das gewünschte Verhalten.`,why:`Gezielte Reviews verhindern, dass unauffällige KI-Änderungen fachliche Grenzen verschieben.`,code:`// Zu prüfender Vorschlag: Ab 50 EUR soll der Versand kostenlos sein.
System.Console.WriteLine(HasFreeShipping(50m));

bool HasFreeShipping(decimal total)
{
    return total > 50m; // Fachlicher Grenzfehler im Vorschlag.
}`,codeNote:e+` Der Vorschlag ist ausführbar, enthält aber absichtlich einen fachlichen Fehler. Die Lösung korrigiert ihn und prüft drei Grenzfälle ohne Testpaket.`,task:`Lies den KI-Vorschlag wie ein Review: Welche fachliche Regel soll gelten? Welcher Grenzfall bricht mit >? Lies die Checks und bestimme, welcher fehlschlägt und warum.`,starter:`Check(49.99m, false);
Check(50m, true);
Check(50.01m, true);
System.Console.WriteLine("Review-Prüfungen bestanden.");

bool HasFreeShipping(decimal total) { return total > 50m; }
void Check(decimal total, bool expected)
{
    if (HasFreeShipping(total) != expected)
        throw new System.Exception($"Falsche Versandregel für {total}");
}`,solution:`Check(49.99m, false);
Check(50m, true);
Check(50.01m, true);
System.Console.WriteLine("Review-Prüfungen bestanden.");

bool HasFreeShipping(decimal total) { return total >= 50m; }
void Check(decimal total, bool expected)
{
    if (HasFreeShipping(total) != expected)
        throw new System.Exception($"Falsche Versandregel für {total}");
}`,explanation:`Regel laut Vorgabe: ab 50 EUR kostenlos, also 50 eingeschlossen. Der Vorschlag nutzt total > 50m und liefert bei genau 50 false - falsch. 49,99 liefert false (passt), 50,01 true (passt). Der Grenzfall 50 deckt den Defekt direkt auf. Die Korrektur ist >= 50m; die drei Checks sichern unter/auf/über der Grenze.`,question:`Welche Prüfung entdeckt den konkreten Fehler am direktesten?`,choices:[`Nur einen Gesamtwert von 100 testen`,`Nur prüfen, ob der Code kompiliert`,`Genau 50 Euro gegen true prüfen`],answer:2,feedback:`Der Unterschied zwischen > und >= zeigt sich genau an der Grenze 50. Kompilieren oder ein Wert weit darüber beweist die fachliche Regel nicht.`},{id:`behavior-preserving-refactoring`,title:`Refactoring ohne Regeländerung`,minutes:22,body:`Refactoring verändert die innere Struktur, während das beobachtbare Verhalten erhalten bleibt. Ein guter erster Schritt entfernt doppelte Berechnungen und gibt ihnen einen passenden Namen. Sichere vorher typische Fälle und Grenzen mit Prüfungen ab. Verschiebe anschließend die vorhandene Regel, statt gleichzeitig neue Sonderfälle zu erfinden. So bleibt erkennbar, welche Änderung einen Fehler verursacht haben könnte. Auch eine kürzere Lösung ist nur dann besser, wenn sie verständlich bleibt und die bisherigen Zusagen weiterhin erfüllt.`,why:`Kleine, abgesicherte Strukturverbesserungen erleichtern spätere Änderungen ohne unbeabsichtigte neue Regeln.`,code:`decimal first = 2 * 3m;
decimal second = 4 * 3m;
System.Console.WriteLine(first);
System.Console.WriteLine(second);`,codeNote:e+` Ausgangsbeispiel mit doppelter Preisberechnung. Die Lösung enthält zusätzlich ausführbare Konsolenprüfungen ohne Pakete.`,task:`Lies den Code als Review eines Refactorings: Hat sich das beobachtbare Verhalten geändert? Was ist gleich geblieben, was ist nur Struktur? Prüfe die drei Checks gedanklich.`,starter:`decimal first = Total(2, 3m);
decimal second = Total(4, 3m);
System.Console.WriteLine(first);
System.Console.WriteLine(second);
Check(6m, first);
Check(12m, second);
Check(0m, Total(0, 3m));

decimal Total(int count, decimal price) { return count * price; }
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,solution:`decimal first = Total(2, 3m);
decimal second = Total(4, 3m);
System.Console.WriteLine(first);
System.Console.WriteLine(second);
Check(6m, first);
Check(12m, second);
Check(0m, Total(0, 3m));

decimal Total(int count, decimal price) { return count * price; }
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,explanation:`Die Berechnung (count * price) ist dieselbe, nur in Total benannt und zentralisiert. Die Ausgaben bleiben 6 und 12. Die Checks bestätigen bekannte Fälle (2*3=6, 4*3=12) und einen Grenzfall (0*3=0). Keine neue Regel, keine geänderte Ausgabe: das ist ein Refactoring.`,question:`Welche Änderung ist ein Refactoring?`,choices:[`Eine unveränderte Berechnung in eine benannte Funktion verschieben`,`Einen neuen Rabatt einführen`,`Negative Mengen erstmals verbieten`],answer:0,feedback:`Refactoring ändert Struktur, nicht Verhalten. Neue Rabatte oder neue Verbote ändern fachliche Regeln und sind keine reinen Refactorings.`},{id:`debug-with-small-evidence`,title:`Fehler mit kleinen Beispielen finden`,minutes:20,body:`Beim Suchen eines Fehlers hilft ein kleines Gegenbeispiel mehr als viele gleichzeitige Änderungen. Notiere zuerst erwartetes und tatsächliches Ergebnis. Verfolge dann die Werte an den entscheidenden Stellen, etwa mit vorübergehenden Konsolenausgaben oder einem Debugger deiner Entwicklungsumgebung. Im Beispiel liegt das Problem nicht an der Anzeige, sondern an ganzzahliger Division vor der Umwandlung. Ändere die Ursache, prüfe den ursprünglichen Fehlerfall erneut und ergänze einen weiteren Fall, damit die Korrektur nachvollziehbar bleibt.`,why:`Ein reproduzierbarer Fehlerfall verkürzt die Suche und schützt davor, nur das sichtbare Symptom zu verdecken.`,code:`int completed = 1;
int total = 2;
decimal ratio = completed / total;
System.Console.WriteLine(ratio); // Erwartet: 0,5; tatsächlich: 0.`,codeNote:e+` Das absichtlich fehlerhafte Beispiel kompiliert. Die Division erfolgt als int, bevor das Ergebnis decimal zugewiesen wird.`,task:`Lies den Code und finde die Fehlerursache: Welche Typen haben completed und total? Wo geht der Nachkommateil verloren, bevor das Ergebnis decimal wird? Sage voraus, was der fehlerhafte Code liefert.`,starter:`Check(0.5m, Ratio(1, 2));
Check(0.75m, Ratio(3, 4));
System.Console.WriteLine("Prüfungen bestanden.");

decimal Ratio(int completed, int total)
{
    return (decimal)completed / total;
}
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,solution:`Check(0.5m, Ratio(1, 2));
Check(0.75m, Ratio(3, 4));
System.Console.WriteLine("Prüfungen bestanden.");

decimal Ratio(int completed, int total)
{
    return (decimal)completed / total;
}
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}`,explanation:`completed und total sind int. Ohne Umwandlung wäre completed / total eine Ganzzahldivision: 1/2 ergibt 0, erst danach würde 0 in decimal umgewandelt. Der Nachkommateil ist dann schon weg. (decimal)completed wandelt den linken Operanden vor der Division um, daher wird decimal-Division ausgeführt: 1m/2 = 0.5m, 3m/4 = 0.75m. Die Checks machen den Fehlerfall sichtbar.`,question:`Warum reicht eine decimal-Variable für das Ergebnis nicht?`,choices:[`decimal kann keine Brüche speichern`,`Die int-Division hat den Nachkommateil bereits verworfen`,`WriteLine rundet immer auf null`],answer:1,feedback:`Der Ausdruck rechts wird zuerst ausgewertet: int / int ergibt int (Nachkommateil abgeschnitten). Der Typ der Zielvariable ändert diese Auswertung nicht mehr.`},{id:`final-project-learning-planner`,title:`Abschlussprojekt: dein Lernplan`,minutes:35,body:`Baue zum Abschluss einen kleinen Lernplan aus mehreren Lerneinheiten. Jede Einheit besitzt einen Titel und eine geplante Minutenzahl. Eine Liste hält die Einträge, eine eigene Funktion berechnet die Gesamtdauer und der äußere Ablauf zeigt das Ergebnis an. Prüfe die Berechnung zusätzlich mit einer leeren Liste. Beginne mit diesem überschaubaren Kern, bevor du Eingabe oder Dateispeicherung ergänzt. So verbindest du Datenmodell, Sammlung, Funktion und Prüfung zu einem Programm, dessen Verhalten du selbst erklären kannst.`,why:`Ein abgeschlossenes kleines Projekt zeigt, wie die einzelnen Sprachmittel gemeinsam eine praktische Aufgabe lösen.`,code:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variablen", 10),
    new StudyUnit("Funktionen", 20)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} Minuten");
}

record StudyUnit(string Title, int Minutes);`,codeNote:e+` Vollständige lokale Konsolen-App ohne zusätzliche Pakete oder Speicherung. Die Beispieldaten verwenden ausschließlich nichtnegative Minuten.`,task:`Lies den vollständigen Code als kleines Review: Wo liegen Datenmodell, Berechnung, Ausgabe und Prüfungen? Verfolge, wie TotalMinutes die Summe bildet, und erkläre das Ergebnis für die leere Liste.`,starter:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variablen", 10),
    new StudyUnit("Funktionen", 20),
    new StudyUnit("Tests", 15)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} Minuten");
}
int total = TotalMinutes(plan);
System.Console.WriteLine($"Gesamt: {total} Minuten");
Check(45, total);
Check(0, TotalMinutes(new List<StudyUnit>()));
System.Console.WriteLine("Prüfungen bestanden.");

int TotalMinutes(List<StudyUnit> units)
{
    int total = 0;
    foreach (StudyUnit unit in units)
    {
        total = total + unit.Minutes;
    }
    return total;
}
void Check(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}

record StudyUnit(string Title, int Minutes);`,solution:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variablen", 10),
    new StudyUnit("Funktionen", 20),
    new StudyUnit("Tests", 15)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} Minuten");
}
int total = TotalMinutes(plan);
System.Console.WriteLine($"Gesamt: {total} Minuten");
Check(45, total);
Check(0, TotalMinutes(new List<StudyUnit>()));
System.Console.WriteLine("Prüfungen bestanden.");

int TotalMinutes(List<StudyUnit> units)
{
    int total = 0;
    foreach (StudyUnit unit in units)
    {
        total = total + unit.Minutes;
    }
    return total;
}
void Check(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Erwartet {expected}, erhalten {actual}");
}

record StudyUnit(string Title, int Minutes);`,explanation:`Datenmodell: Record StudyUnit (Title, Minutes). Daten: List<StudyUnit>. Berechnung: TotalMinutes summiert nur und gibt zurück (keine Ausgabe). Ausgabe: foreach + WriteLine im äußeren Ablauf. Prüfungen: Check vergleicht erwartete und tatsächliche Werte. Für die leere Liste startet total bei 0, die Schleife läuft nicht, return gibt 0 zurück - deshalb passt Check(0, ...).`,question:`Was liefert TotalMinutes für eine leere Liste?`,choices:[`Weil jede leere Liste einen Eintrag mit null enthält`,`Weil return bei leeren Listen übersprungen wird`,`Weil total bei 0 startet und kein Schleifendurchlauf etwas addiert`],answer:2,feedback:`Der Startwert ist 0. Bei einer leeren Liste gibt es keine Durchläufe, also bleibt total 0 und wird normal zurückgegeben.`}]}];export{t as csharpTracks};