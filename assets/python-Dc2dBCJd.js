var e=[{id:`foundations`,title:`Deine ersten Python-Schritte`,level:`Einstieg`,icon:`🌱`,description:`In 14 kleinen Schritten von einem benannten Wert bis zur eigenen Funktion.`,lessons:[{id:`names-and-output`,title:`Ein Name für einen Wert`,minutes:5,body:`Eine Variable gibt einem Wert einen Namen. In der ersten Zeile bindet das Gleichheitszeichen den Namen name an den Text Ada. Die doppelten Anführungszeichen markieren Text; sie gehören nicht zu seinem Inhalt. In der zweiten Zeile liest Python den Wert von name. print ist eine eingebaute Funktion: Sie gibt den Wert zwischen ihren Klammern aus. Führst du diese beiden Zeilen in Python aus, ist die fertige Ausgabe Ada, ohne Anführungszeichen. Die Zuweisung allein zeigt noch nichts an.`,why:`Benannte Werte machen Informationen wiederverwendbar, statt denselben Text überall einzutippen.`,code:`name = "Ada"
print(name)`,codeNote:`Benötigt Python 3. Die Beispiele werden hier nicht automatisch ausgeführt.`,task:`Verfolge beide Zeilen: Welchen Wert hat name beim Aufruf von print, und was erscheint in der Ausgabe? Notiere deine Vorhersage. Ändere den Namen danach optional zu Lina und überlege, was sich ändert.`,starter:`name = "Ada"
print(name)`,solution:`name = "Ada"
print(name)  # Ausgabe: Ada
# Mit "Lina" wäre die Ausgabe Lina, ebenfalls ohne Anführungszeichen.`,explanation:`Die Zuweisung bindet den Text Ada an den Namen name. print liest den Wert hinter dem Namen; die Anführungszeichen begrenzen den Text nur im Programm. Deshalb erscheint Ada ohne Begrenzungszeichen. Mit Lina änderst du nur den gebundenen Wert, nicht die print-Zeile.`,question:`Was erscheint bei print(name), wenn name den Text Ada enthält?`,choices:[`name`,`Ada`,`'Ada' mit Anführungszeichen`],answer:1,feedback:`Ausgegeben wird der gebundene Wert Ada, nicht der Name name. Die Anführungszeichen gehören zur Schreibweise im Code und erscheinen nicht in der Ausgabe.`},{id:`numeric-values`,title:`Zahlen als Werte`,minutes:5,body:`Python kann neben Text auch Zahlen speichern. Eine ganze Zahl schreibst du ohne Anführungszeichen, beispielsweise 3. Sie heißt in Python int. Eine Zahl mit Nachkommastellen heißt float und verwendet im Programm einen Punkt statt eines deutschen Kommas. Diese Namen beschreiben Arten von Werten; du musst sie noch nicht in deinen Code schreiben. Die Zuweisung und print funktionieren genauso wie bei Text. Achte beim Abtippen darauf, dass eine Zahl in Anführungszeichen wieder Text wäre.`,why:`Preise, Mengen und Messwerte brauchen Zahlen, damit du später damit rechnen kannst.`,code:`quantity = 3
price = 2.5
print(quantity)
print(price)`,codeNote:`Python 3; die zwei print-Aufrufe erzeugen zwei Ausgabezeilen.`,task:`Lies die vier Zeilen und notiere, welche zwei Werte gespeichert werden und welche zwei Ausgabezeilen entstehen. Achte auf den Unterschied zwischen 3 und 2.5. Ändere optional quantity zu 7 und price zu 4.5 und überlege, was sich an den Ausgaben ändert.`,starter:`quantity = 3
price = 2.5
print(quantity)
print(price)`,solution:`quantity = 3
price = 2.5
print(quantity)  # 3
print(price)     # 2.5
# Mit 7 und 4.5 wären die Ausgaben 7 und 4.5.`,explanation:`3 ist eine ganze Zahl, 2.5 eine Gleitkommazahl. print zeigt jeweils nur den Wert, nicht den Typ; der Punkt trennt die Nachkommastellen. 4,5 mit Komma wäre keine einzelne Dezimalzahl in Python. Mit 7 und 4.5 ändern sich nur die beiden ausgegebenen Werte.`,question:`Welche Schreibweise ist eine Zahl mit Nachkommastelle?`,choices:[`'4.5'`,`4,5`,`4.5`],answer:2,feedback:`Python verwendet für eine einzelne Dezimalzahl einen Punkt. 4,5 würde als zwei getrennte Zahlen gelesen, und Anführungszeichen machen aus 4.5 Text.`},{id:`text-values`,title:`Text genau lesen`,minutes:5,body:`Ein Textwert heißt in Python String. Du kannst ihn mit einfachen oder doppelten Anführungszeichen begrenzen, solange Anfang und Ende zusammenpassen. Leerzeichen innerhalb dieser Grenzen gehören zum Wert. Leerzeichen außerhalb dienen meist nur der Lesbarkeit. Ein Satz mit einem Apostroph lässt sich bequem in doppelte Anführungszeichen setzen. Python versteht den Inhalt dabei nicht als Anweisung: Auch Wörter wie print sind innerhalb eines Strings einfach Text. Die Ausgabe zeigt genau den gespeicherten Inhalt, ohne die äußeren Begrenzungszeichen.`,why:`Meldungen, Namen und Benutzereingaben sind Text; genaue Grenzen verhindern verwirrende Schreibfehler.`,code:`message = "Hallo Ada"
print(message)`,codeNote:`Python 3; einfache und doppelte Anführungszeichen erzeugen dieselbe Art von Textwert.`,task:`Untersuche den Textwert: Welche Zeichen gehören zum Inhalt, welche nur zur Schreibweise? Notiere, was print ausgibt. Ändere optional den Text zu Los geht’s! und achte darauf, welche Anführungszeichen außen stehen müssen.`,starter:`message = "Hallo Ada"
print(message)`,solution:`message = "Hallo Ada"
print(message)  # Ausgabe: Hallo Ada
# Optional: "Los geht's!" ist gültig, weil außen doppelte Anführungszeichen stehen.`,explanation:`Alles zwischen den äußeren doppelten Anführungszeichen gehört zum Inhalt, auch das Leerzeichen. Die Begrenzungszeichen selbst werden nicht mit ausgegeben. Ein Apostroph im Text kollidiert nicht mit doppelten äußeren Zeichen; bei einfachen äußeren Zeichen müsste er escaped werden.`,question:`Was gehört bei "Hallo Ada" zum gespeicherten Text?`,choices:[`Das Leerzeichen zwischen den Wörtern`,`Die äußeren Anführungszeichen`,`Das Gleichheitszeichen der Zuweisung`],answer:0,feedback:`Alles zwischen den Begrenzungszeichen gehört zum String, einschließlich des Leerzeichens. Die äußeren Anführungszeichen und das Gleichheitszeichen sind Programmzeichen, kein Textinhalt.`},{id:`reassignment`,title:`Einen Wert ersetzen`,minutes:5,body:`Programme arbeiten ihre Zeilen normalerweise von oben nach unten ab. Du kannst einem vorhandenen Namen später einen anderen Wert zuweisen. Das Gleichheitszeichen bedeutet hier also nicht eine zeitlose mathematische Gleichheit, sondern eine Zuweisung an dieser Stelle des Ablaufs. Beim ersten print steht noch der erste Wert bereit, beim zweiten der neue. Eine frühere Ausgabe verändert sich dadurch nicht rückwirkend. Lies das Beispiel langsam Zeile für Zeile und notiere nach jeder Zuweisung den gerade gültigen Wert.`,why:`Ein Spielstand oder Bearbeitungsstatus verändert sich während eines Programmlaufs.`,code:`status = 'offen'
print(status)
status = 'fertig'
print(status)`,codeNote:`Python 3; die Ausgabe lautet zuerst offen, danach fertig.`,task:`Verfolge status Zeile für Zeile. Notiere nach jeder Zuweisung den aktuellen Wert und beide Ausgaben. Erkläre, warum die erste Ausgabe offen bleibt. Ändere optional die beiden Texte zu geplant und gestartet.`,starter:`status = 'offen'
print(status)
status = 'fertig'
print(status)`,solution:`status = 'offen'
print(status)   # offen
status = 'fertig'
print(status)   # fertig
# Die erste Ausgabe bleibt offen; nur spätere Zugriffe sehen 'fertig'.`,explanation:`Python arbeitet die Zeilen von oben nach unten ab. Jede Zuweisung ersetzt die Bindung an dieser Stelle; print liest jeweils den zu diesem Zeitpunkt gültigen Wert. Eine bereits erfolgte Ausgabe wird nicht rückwirkend geändert. Mit geplant und gestartet erscheinen entsprechend diese beiden Texte.`,question:`Ändert eine spätere Zuweisung bereits ausgegebenen Text?`,choices:[`Ja, jede Ausgabe wird aktualisiert`,`Nein, nur spätere Zugriffe lesen den neuen Wert`,`Nur bei Textwerten`],answer:1,feedback:`Die erste Ausgabe ist bereits geschehen. Die neue Bindung wirkt nur auf folgende Zugriffe, unabhängig davon, ob der Wert Text oder eine Zahl ist.`},{id:`arithmetic`,title:`Mit Zahlen rechnen`,minutes:6,body:`Auf der rechten Seite einer Zuweisung darf eine Rechnung stehen. Python berechnet zuerst deren Ergebnis und bindet anschließend den Namen daran. Das Pluszeichen addiert Zahlen, das Minuszeichen zieht sie ab, ein Stern multipliziert und ein Schrägstrich dividiert. Wie in der Mathematik gilt Punktrechnung vor Strichrechnung; runde Klammern können die Reihenfolge festlegen. Im Beispiel wird zuerst die Stückzahl mit dem Preis multipliziert. Beide Ausgangswerte bleiben dabei erhalten, denn das Ergebnis bekommt einen eigenen Namen.`,why:`So berechnest du Kosten oder Restmengen aus vorhandenen Daten statt Ergebnisse von Hand einzutragen.`,code:`quantity = 3
price = 4
total = quantity * price
print(total)`,codeNote:`Python 3; für dieses Beispiel reichen ganze Zahlen.`,task:`Zerlege die Berechnung: Welche Werte haben quantity und price, und welchen Wert erhält total? Notiere die Ausgabe. Ändere optional 3 zu 5 und 4 zu 6 und überlege, welches Ergebnis total dann erhält.`,starter:`quantity = 3
price = 4
total = quantity * price
print(total)`,solution:`quantity = 3
price = 4
total = quantity * price  # 3 * 4 = 12
print(total)             # 12
# Mit 5 und 6 wäre total 30.`,explanation:`Python berechnet zuerst die rechte Seite: 3 * 4 ergibt 12. Erst danach wird 12 an total gebunden. quantity und price bleiben dabei erhalten. Mit 5 und 6 entsteht entsprechend 30.`,question:`Welches Zeichen multipliziert zwei Zahlen?`,choices:[`x`,`+`,`*`],answer:2,feedback:`Der Stern ist der Multiplikationsoperator. Ein x wäre ein Name, und das Pluszeichen addiert Zahlen oder verbindet Text.`},{id:`join-text`,title:`Text zusammensetzen`,minutes:6,body:`Das Pluszeichen hat bei zwei Textwerten eine andere Bedeutung als bei Zahlen: Es verbindet sie zu einem neuen String. Die ursprünglichen Texte bleiben dabei erhalten. Python fügt keine Leerzeichen von selbst hinzu. Soll zwischen einer Begrüßung und einem Namen ein Abstand stehen, muss er in einem der Texte vorkommen. Für diesen Schritt verbinden wir ausschließlich Strings. Eine Zahl lässt sich nicht einfach mit einem String addieren; diese unterschiedliche Bedeutung hängt von der Art der beteiligten Werte ab.`,why:`Du kannst persönliche Meldungen aus festen Wörtern und wechselnden Namen zusammensetzen.`,code:`name = 'Ada'
message = 'Hallo ' + name
print(message)`,codeNote:`Python 3; das Leerzeichen steht innerhalb des Textes Hallo.`,task:`Lies die Zuweisung von message: Woher kommt das Leerzeichen, und was gibt print aus? Notiere die Ausgabe. Ändere optional den festen Text zu Willkommen und prüfe im Kopf, ob die Ausgabe weiterhin ein Leerzeichen enthält.`,starter:`name = 'Ada'
message = 'Hallo ' + name
print(message)`,solution:`name = 'Ada'
message = 'Hallo ' + name   # 'Hallo ' + 'Ada' -> 'Hallo Ada'
print(message)              # Hallo Ada
# Optional: 'Willkommen ' + 'Ada' -> 'Willkommen Ada'`,explanation:`Das Pluszeichen verbindet zwei Strings zu einem neuen Wert. Das Leerzeichen steht am Ende des festen Textes; ohne dieses Zeichen wären Hallo und Ada direkt verbunden. name selbst bleibt unverändert. Bei Willkommen enthält die Ausgabe weiterhin ein Leerzeichen, weil es im festen Text steckt.`,question:`Was ergibt 'Hallo' + 'Ada'?`,choices:[`HalloAda`,`Hallo Ada`,`Eine Zahl`],answer:0,feedback:`Die Textverknüpfung ergänzt keinen Abstand. Ohne ein Leerzeichen im festen Text oder im Namen stehen die Wörter direkt zusammen.`},{id:`comparisons`,title:`Werte vergleichen`,minutes:6,body:`Ein Vergleich stellt eine Frage über Werte. Sein Ergebnis ist entweder True für wahr oder False für falsch. Diese beiden besonderen Werte heißen boolsche Werte und stehen ohne Anführungszeichen im Code. Zwei Gleichheitszeichen prüfen Gleichheit; ein einzelnes weist weiterhin einen Wert zu. Das Zeichen > prüft, ob links ein größerer Wert steht, und < prüft auf kleiner. Mit >= beziehungsweise <= zählt Gleichheit ebenfalls mit. Im Beispiel wird das Ergebnis des Vergleichs wie jeder andere Wert gespeichert.`,why:`Vergleiche liefern die Grundlage für Entscheidungen über Mengen, Grenzen oder passende Eingaben.`,code:`age = 18
is_adult = age >= 18
print(is_adult)`,codeNote:`Python 3; True und False beginnen jeweils mit einem Großbuchstaben.`,task:`Vergleiche die beiden Prüfungen quantity >= 5 und quantity == 5. Notiere für beide das Ergebnis und erkläre den Unterschied. Ändere optional quantity zu 6 und überlege, welche Ergebnisse dann entstehen.`,starter:`quantity = 5
print(quantity >= 5)
print(quantity == 5)`,solution:`quantity = 5
print(quantity >= 5)  # True
print(quantity == 5)  # True
# Mit quantity = 6: >= 5 bleibt True, == 5 wird False.`,explanation:`>= fragt, ob links mindestens 5 steht; == fragt nach genauer Gleichheit. Bei 5 sind beide Bedingungen wahr. Bei 6 bleibt >= wahr, während == falsch wird. Genau daran sieht man, dass ein Vergleich nicht nur prüft, ob eine Grenze erreicht ist.`,question:`Welcher Ausdruck prüft Gleichheit?`,choices:[`quantity = 5`,`quantity == 5`,`quantity + '5'`],answer:1,feedback:`== vergleicht zwei Werte. Ein einzelnes = weist zu, und quantity + "5" würde Zahl und Text addieren und einen TypeError auslösen.`},{id:`boolean-rules`,title:`Bedingungen verbinden`,minutes:6,body:`Mehrere boolsche Bedingungen lassen sich zu einer Regel verbinden. and verlangt, dass beide Bedingungen wahr sind. or verlangt mindestens eine wahre Bedingung; beide dürfen ebenfalls wahr sein. not kehrt einen boolschen Wert um. Wir verwenden diese Wörter hier nur mit True und False, damit ihre Wirkung leicht sichtbar bleibt. Die Namen links und rechts von and stehen für bereits gespeicherte Werte. Das Ergebnis ist wieder ein Wert, den du speichern und mit print untersuchen kannst.`,why:`Viele Freigaben brauchen mehrere Voraussetzungen, etwa eine vorhandene Karte und eine gültige Reservierung.`,code:`has_ticket = True
has_reservation = False
can_enter = has_ticket and has_reservation
print(can_enter)`,codeNote:`Python 3; and, or und not sind Schlüsselwörter und werden kleingeschrieben.`,task:`Verfolge die beiden gespeicherten Wahrheitswerte. Notiere, was die Kombination mit and und was die Kombination mit or ergibt, und erkläre den Unterschied. Ändere optional die and-Kombination zu or und überlege, warum sich die Ausgabe ändert.`,starter:`has_ticket = True
has_reservation = False
print(has_ticket and has_reservation)
print(has_ticket or has_reservation)`,solution:`has_ticket = True
has_reservation = False
print(has_ticket and has_reservation)  # False
print(has_ticket or has_reservation)   # True
# can_enter aus dem Beispiel wäre mit and False.`,explanation:`and verlangt, dass beide Seiten wahr sind. Hier ist has_reservation falsch, deshalb ergibt die Kombination False. or genügt eine wahre Seite; weil has_ticket wahr ist, ergibt sie True. Die gespeicherten Werte selbst werden dabei nicht verändert.`,question:`Wann ist True and False wahr?`,choices:[`Immer`,`Wenn die erste Bedingung wahr ist`,`Nie, beide müssten wahr sein`],answer:2,feedback:`and liefert nur True, wenn beide Seiten wahr sind. Eine einzige falsche Seite macht das Gesamtergebnis False, egal wie die andere Seite lautet.`},{id:`conditional-if`,title:`Nur bei Bedarf handeln`,minutes:7,body:`Mit if führst du eine Anweisung nur aus, wenn eine Bedingung wahr ist. Hinter if steht der Vergleich oder ein boolscher Wert, danach folgt ein Doppelpunkt. Die zugehörigen Anweisungen stehen in den nächsten Zeilen eingerückt. Verwende dafür vier Leerzeichen. Diese Einrückung ist in Python Teil der Bedeutung und nicht nur Dekoration. Eine anschließend wieder links beginnende Zeile gehört nicht mehr zum if-Block. Sie wird auch dann erreicht, wenn Python den eingerückten Teil übersprungen hat.`,why:`Eine Warnung soll nur erscheinen, wenn tatsächlich eine Grenze erreicht ist.`,code:`stock = 2
if stock < 3:
    print('Bitte nachbestellen')
print('Prüfung beendet')`,codeNote:`Python 3; übernimm die vier Leerzeichen vor der bedingten Ausgabe.`,task:`Lies den if-Block: Welche Bedingung wird geprüft, und welche Zeile gehört zum Block? Notiere, was bei stock = 2 ausgegeben wird. Ändere optional stock zu 3 und überlege, welche Ausgabe dann fehlt.`,starter:`stock = 2
if stock < 3:
    print('Bitte nachbestellen')
print('Prüfung beendet')`,solution:`stock = 2
if stock < 3:
    print('Bitte nachbestellen')  # wird ausgegeben
print('Prüfung beendet')          # wird immer ausgegeben
# Mit stock = 3 entfällt die erste Ausgabe.`,explanation:`2 ist kleiner als 3, deshalb läuft der eingerückte Block. Die letzte Zeile ist nicht eingerückt und gehört nicht zum if; sie läuft unabhängig von der Bedingung. Bei stock = 3 ist die Bedingung falsch, und nur Prüfung beendet erscheint.`,question:`Woran erkennt Python die Anweisungen innerhalb von if?`,choices:[`An ihrer Einrückung`,`An einer schließenden geschweiften Klammer`,`An ihrem Variablennamen`],answer:0,feedback:`Der Doppelpunkt eröffnet den Block; die Einrückung legt fest, welche Zeilen dazugehören. Eine wieder links beginnende Zeile steht außerhalb des Blocks.`},{id:`conditional-else`,title:`Eine Alternative anbieten`,minutes:7,body:`Ein else ergänzt einen if-Block um die Alternative. Ist die Bedingung wahr, läuft der if-Teil. Ist sie falsch, läuft der else-Teil. Bei diesem Paar wird genau einer der beiden Teile ausgeführt. else bekommt keine eigene Bedingung, aber ebenfalls einen Doppelpunkt. Es steht auf derselben Einrückungsebene wie if. Die Anweisungen darunter sind wieder eingerückt. So formulierst du zwei mögliche Wege, ohne eine gegenteilige Bedingung ein zweites Mal schreiben und später gemeinsam ändern zu müssen.`,why:`Eine Prüfung kann sowohl eine Erfolgsmeldung als auch eine hilfreiche Alternative liefern.`,code:`stock = 0
if stock > 0:
    print('Verfügbar')
else:
    print('Ausverkauft')`,codeNote:`Python 3; if und else beginnen hier beide ganz links.`,task:`Verfolge score = 8 durch if und else. Welcher Zweig läuft, und welche Meldung erscheint? Notiere die Ausgabe. Ändere optional score zu 10 und erkläre, welcher Zweig dann läuft.`,starter:`score = 8
if score >= 10:
    print('Bestanden')
else:
    print('Noch üben')`,solution:`score = 8
if score >= 10:
    print('Bestanden')   # wird übersprungen
else:
    print('Noch üben')   # wird ausgegeben
# Mit score = 10 läuft der if-Zweig: Bestanden.`,explanation:`8 erfüllt score >= 10 nicht, deshalb läuft ausschließlich der else-Block. Bei 10 ist die Bedingung wahr, dann läuft nur der if-Block. Bei diesem Paar wird immer genau einer der beiden Zweige ausgeführt; else ist keine Fehlerbehandlung.`,question:`Wann läuft der else-Teil?`,choices:[`Nach jedem if-Teil`,`Wenn die if-Bedingung falsch ist`,`Nur bei einem Programmfehler`],answer:1,feedback:`else ist der alternative Weg für eine falsche Bedingung. Bei einer wahren Bedingung wird else übersprungen, und ein Programmfehler ist etwas anderes.`},{id:`lists`,title:`Mehrere Werte sammeln`,minutes:7,body:`Eine Liste sammelt mehrere Werte in einer festen Reihenfolge. Du schreibst ihre Elemente zwischen eckige Klammern und trennst sie durch Kommas. Eine Liste kann auch leer sein. Mit einer Zahl in eckigen Klammern hinter dem Listennamen greifst du auf eine Position zu. Diese Positionsnummer heißt Index und beginnt bei null: Der erste Eintrag hat den Index 0, der zweite den Index 1. Ein Index außerhalb der vorhandenen Positionen verursacht einen Fehler statt einen leeren Ersatzwert.`,why:`Einkäufe, Aufgaben oder Messwerte lassen sich als gemeinsame Sammlung bearbeiten.`,code:`names = ['Ada', 'Lina', 'Mika']
print(names)
print(names[0])`,codeNote:`Python 3; die erste Ausgabe zeigt die Liste, die zweite nur ihren ersten Textwert.`,task:`Untersuche die Liste: Welchen Index haben Ada, Lina und Mika? Notiere beide Ausgaben von print. Ändere optional den Index zu 1 und überlege, welcher Name dann erscheint.`,starter:`names = ['Ada', 'Lina', 'Mika']
print(names)
print(names[0])`,solution:`names = ['Ada', 'Lina', 'Mika']  # Indizes: 0, 1, 2
print(names)     # ['Ada', 'Lina', 'Mika']
print(names[0])  # Ada
# names[1] wäre Lina.`,explanation:`Die Liste behält ihre Reihenfolge. print(names) zeigt die ganze Liste mit eckigen Klammern und Anführungszeichen; names[0] liest nur das Element an Index 0, also Ada. Index 1 bezeichnet den zweiten Eintrag Lina. Ein Index außerhalb der vorhandenen Positionen löst einen IndexError aus.`,question:`Welchen Index hat das erste Listenelement?`,choices:[`1`,`-100`,`0`],answer:2,feedback:`Python zählt Listenpositionen ab null. Für den ersten Eintrag verwendest du [0], für den zweiten [1].`},{id:`for-loops`,title:`Werte nacheinander bearbeiten`,minutes:8,body:`Eine for-Schleife besucht die Werte einer Sammlung nacheinander. Zwischen for und in steht ein frei gewählter Name für den aktuellen Wert. Hinter in steht die Sammlung, gefolgt von einem Doppelpunkt. Der eingerückte Block läuft einmal pro Element. Bei jedem Durchlauf bekommt der Schleifenname den nächsten Wert. Du brauchst dafür keine Positionsnummern. Ist die Liste leer, läuft der Block kein einziges Mal. Eine danach nicht mehr eingerückte Zeile wird erst nach Abschluss der ganzen Schleife ausgeführt.`,why:`Du kannst beliebig viele Einträge bearbeiten, ohne für jeden eine eigene Programmzeile zu schreiben.`,code:`names = ['Ada', 'Lina']
for name in names:
    print('Hallo ' + name)`,codeNote:`Python 3; der Schleifenblock ist wie ein if-Block um vier Leerzeichen eingerückt.`,task:`Verfolge die Schleife: Welchen Wert hat name in jedem Durchlauf, und welche zwei Zeilen erscheinen? Notiere die Spur. Ergänze die Liste optional um Mika und überlege, welche zusätzliche Ausgabe entsteht.`,starter:`names = ['Ada', 'Lina']
for name in names:
    print('Hallo ' + name)`,solution:`names = ['Ada', 'Lina']
for name in names:
    print('Hallo ' + name)  # 1. Durchlauf: Hallo Ada
                           # 2. Durchlauf: Hallo Lina
# Mit 'Mika' in der Liste käme Hallo Mika hinzu.`,explanation:`Die Schleife bindet name nacheinander an Ada und Lina und führt den eingerückten Block je einmal aus. Nach dem letzten Element endet sie. Ein dritter Listeneintrag würde einen dritten Durchlauf auslösen; die Liste selbst wird dabei nicht verändert.`,question:`Wie oft läuft der Schleifenblock bei einer Liste mit drei Einträgen?`,choices:[`Dreimal`,`Einmal`,`Bis die Liste gelöscht wird`],answer:0,feedback:`for besucht jeden Eintrag genau einmal. Die Zahl der Durchläufe entspricht der Zahl der Elemente; die Schleife löscht dabei nichts.`},{id:`define-functions`,title:`Eine eigene Aktion benennen`,minutes:8,body:`Eine Funktion fasst Anweisungen unter einem Namen zusammen. Du definierst sie mit def, einem selbst gewählten Namen, runden Klammern und einem Doppelpunkt. Der eingerückte Funktionskörper beschreibt die Aktion. Beim Definieren wird dieser Körper noch nicht ausgeführt. Erst ein Aufruf mit dem Namen und runden Klammern startet ihn. Unsere erste eigene Funktion braucht keine Eingaben, deshalb bleiben die Klammern leer. Mehrere Aufrufe führen denselben Körper jeweils erneut aus, ohne dass du die darin enthaltenen Zeilen kopieren musst.`,why:`Wiederkehrende Aktionen bekommen einen verständlichen Namen und lassen sich an einer Stelle ändern.`,code:`def greet():
    print('Hallo!')

greet()
greet()`,codeNote:`Python 3; die Aufrufe stehen außerhalb des eingerückten Funktionskörpers.`,task:`Lies die Definition und die beiden Aufrufe. Wann wird der Funktionskörper ausgeführt, und wie viele Ausgaben entstehen? Notiere die Spur. Ändere optional den Text im Körper zu Bis bald! und überlege, was beide Aufrufe dann ausgeben.`,starter:`def greet():
    print('Hallo!')

greet()
greet()`,solution:`def greet():
    print('Hallo!')  # läuft erst beim Aufruf

greet()  # Ausgabe: Hallo!
greet()  # Ausgabe: Hallo!
# Mit 'Bis bald!' gäben beide Aufrufe Bis bald! aus.`,explanation:`def legt nur die Funktion an; der eingerückte Körper wartet auf einen Aufruf. Jeder Aufruf greet() führt ihn erneut aus. Deshalb erscheinen zwei identische Zeilen, und eine Änderung im Körper wirkt auf beide Aufrufe.`,question:`Was startet den Körper einer bereits definierten Funktion greet?`,choices:[`Nur der Name greet ohne Klammern`,`Der Aufruf greet()`,`Eine Leerzeile`],answer:1,feedback:`Die Klammern kennzeichnen den Aufruf. Der bloße Name würde die Funktion nur bezeichnen, und eine Definition allein führt ihren Körper nicht aus.`},{id:`parameters-and-return`,title:`Eingaben und Ergebnisse`,minutes:9,body:`Ein Parameter ist ein Name in den Klammern einer Funktionsdefinition. Beim Aufruf erhält er den übergebenen Wert, das Argument. Damit kann dieselbe Funktion unterschiedliche Eingaben bearbeiten. return gibt ein Ergebnis an die aufrufende Stelle zurück und beendet diesen Funktionsaufruf. Eine Rückgabe zeigt noch nichts auf dem Bildschirm an. Du kannst sie speichern, weiterverarbeiten oder mit print ausgeben. Im Beispiel gehört number zum jeweiligen Aufruf; result nimmt anschließend dessen berechneten Rückgabewert auf. So trennst du Berechnung und Anzeige.`,why:`Eine Berechnung wird wiederverwendbar, wenn Eingaben variieren und das Ergebnis weiterverarbeitet werden kann.`,code:`def double(number):
    return number * 2

result = double(4)
print(result)`,codeNote:`Python 3; return steht innerhalb des eingerückten Funktionskörpers.`,task:`Verfolge den Aufruf double(4): Welchen Wert erhält number, was berechnet return, und was gibt print aus? Notiere die Spur. Ändere optional das Argument zu 7 und überlege, welches Ergebnis result dann enthält.`,starter:`def double(number):
    return number * 2

result = double(4)
print(result)`,solution:`def double(number):
    return number * 2  # number = 4, Rückgabe 8

result = double(4)  # result = 8
print(result)       # 8
# Mit double(7) wäre result 14.`,explanation:`Beim Aufruf wird das Argument 4 an den Parameter number gebunden. return berechnet 8 und gibt diesen Wert an die Aufrufstelle zurück; die Zuweisung speichert ihn in result. print zeigt den gespeicherten Wert. return selbst erzeugt keine Ausgabe.`,question:`Was unterscheidet return von print?`,choices:[`return zeigt immer Text an`,`Beide machen immer dasselbe`,`return liefert einen Wert an die aufrufende Stelle`],answer:2,feedback:`return stellt einen Wert für die aufrufende Stelle bereit. print ist für die sichtbare Ausgabe zuständig; ohne print bliebe das Ergebnis unsichtbar.`}]},{id:`core`,title:`Python-Werkzeuge kennenlernen`,level:`Grundlagen vertiefen`,icon:`🧰`,description:`Passende Datenstrukturen, Bibliotheken, Fehlerbehandlung und erste überprüfbare Funktionen.`,lessons:[{id:`dictionary-keys`,title:`Werte unter Schlüsseln speichern`,minutes:8,body:`Ein Dictionary ordnet Schlüsseln Werte zu. Geschweifte Klammern umschließen die Einträge; innerhalb eines Eintrags trennt ein Doppelpunkt Schlüssel und Wert. Kommas trennen mehrere Einträge. Anders als bei einer Liste suchst du hier nicht über eine Position, sondern etwa über einen sprechenden Textschlüssel. Eckige Klammern lesen den zugehörigen Wert. Eine Zuweisung an denselben Schlüssel ersetzt ihn. Jeder Schlüssel kommt nur einmal vor. Der Zugriff auf einen fehlenden Schlüssel verursacht einen KeyError, den du später gezielt behandeln kannst.`,why:`Zusammengehörige Angaben wie Name und Punktestand sind über Schlüssel leichter verständlich als über Positionsnummern.`,code:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5
print(player['name'])
print(player['score'])`,codeNote:`Python 3; die Schlüssel sind hier Strings und stehen deshalb in Anführungszeichen.`,task:`Verfolge das Dictionary: Welchen Wert hat score vor und nach der Zuweisung? Notiere beide print-Ausgaben. Erkläre, warum der Zugriff über einen Schlüssel und nicht über eine Position erfolgt. Ändere optional den Namen zu Lina und überlege, welche Ausgabe sich ändert.`,starter:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5
print(player['name'])
print(player['score'])`,solution:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5       # ersetzt 3 durch 5
print(player['name'])     # Ada
print(player['score'])    # 5
# 'name' und 'score' sind Schlüssel, keine Listenpositionen.`,explanation:`Der Wert unter dem Schlüssel score ist zunächst 3. Die Zuweisung ersetzt diesen Wert durch 5; der Eintrag name bleibt unberührt. Der Zugriff über eckige Klammern sucht den Schlüssel, nicht die zweite Position. Ein fehlender Schlüssel würde einen KeyError auslösen.`,question:`Was bezeichnet 'score' in player['score']?`,choices:[`Einen Schlüssel`,`Die zweite Listenposition`,`Eine Funktion`],answer:0,feedback:`Ein Dictionary wird über seine Schlüssel angesprochen. Die Reihenfolge der Einträge ist für den Zugriff nicht entscheidend, und score ist keine Funktion.`},{id:`unique-sets`,title:`Doppelte Werte vermeiden`,minutes:8,body:`Ein Set ist eine Sammlung unterschiedlicher Werte. Du kannst es mit geschweiften Klammern und Werten ohne Doppelpunkte schreiben. Mehrfach genannte gleiche Werte werden nur einmal gespeichert. Die Funktion len liefert die Anzahl der Elemente. Mit in prüfst du, ob ein Wert enthalten ist; das Ergebnis ist boolsch. Sets haben keine verlässliche Positionsreihenfolge und unterstützen keinen Zugriff über einen Index. Für ein leeres Set brauchst du set(), denn leere geschweifte Klammern erzeugen bereits ein leeres Dictionary.`,why:`Eindeutige Kategorien oder bereits besuchte Kennungen lassen sich ohne eigene Duplikatprüfung sammeln.`,code:`tags = {'python', 'lernen', 'python'}
print(len(tags))
print('python' in tags)`,codeNote:`Python 3; das Beispiel gibt eine Anzahl und einen Mitgliedschaftstest aus, keine Set-Reihenfolge.`,task:`Untersuche das Set: Wie viele Elemente bleiben übrig, und was ergibt der Test auf python? Notiere beide Ausgaben. Erkläre, warum die doppelte Nennung keine Rolle spielt. Prüfe optional im Kopf, was 'web' in tags ergibt.`,starter:`tags = {'python', 'lernen', 'python'}
print(len(tags))
print('python' in tags)`,solution:`tags = {'python', 'lernen', 'python'}
print(len(tags))          # 2
print('python' in tags)   # True
# 'web' in tags wäre False.`,explanation:`Das Set speichert python nur einmal; übrig bleiben python und lernen, also zwei Elemente. Der in-Test prüft die Mitgliedschaft und liefert True. Eine Position wie tags[0] gibt es bei Sets nicht, und die Ausgabereihenfolge ist nicht verlässlich.`,question:`Wie viele Elemente enthält {1, 1, 2}?`,choices:[`Drei`,`Zwei`,`Eines`],answer:1,feedback:`Sets speichern gleiche Werte nur einmal. Aus {1, 1, 2} bleiben 1 und 2, also zwei Elemente.`},{id:`tuples-and-unpacking`,title:`Zusammengehörige Werte auspacken`,minutes:8,body:`Ein Tuple hält Werte in einer Reihenfolge fest, erlaubt aber kein Ersetzen einzelner Einträge. Im Beispiel kennzeichnen runde Klammern und Kommas das Wertepaar. Entscheidend für ein Tuple ist das Komma; bei einem einzelnen Eintrag muss es ebenfalls stehen. Durch Entpacken kannst du mehreren Namen gleichzeitig die enthaltenen Werte zuweisen. Die Anzahl der Namen muss zur Anzahl der Werte passen. Ein Tuple ist praktisch für feste Zusammenstellungen, macht enthaltene veränderbare Objekte jedoch nicht automatisch unveränderbar.`,why:`Ein Koordinatenpaar oder zwei Rückgabewerte bekommen beim Entpacken verständliche einzelne Namen.`,code:`point = (3, 5)
x, y = point
print(x)
print(y)`,codeNote:`Python 3; links von = stehen beim Entpacken zwei durch Komma getrennte Namen.`,task:`Verfolge point, x und y. Welchen Wert erhält jeder Name beim Entpacken, und was geben die beiden print-Aufrufe aus? Notiere die Spur. Ändere optional point zu (7, 2) und überlege, welche Ausgaben entstehen.`,starter:`point = (3, 5)
x, y = point
print(x)
print(y)`,solution:`point = (3, 5)
x, y = point      # x = 3, y = 5
print(x)          # 3
print(y)          # 5
# Mit (7, 2): x = 7, y = 2.`,explanation:`Beim Entpacken werden die Werte entsprechend ihrer Reihenfolge verteilt: erst 3 an x, dann 5 an y. Die Anzahl der Namen muss zur Anzahl der Werte passen. Das Tuple selbst bleibt unverändert; x und y sind eigene Namen für die enthaltenen Werte.`,question:`Was passiert bei x, y = (3, 5)?`,choices:[`Beide Namen erhalten das ganze Tuple`,`Die Werte werden addiert`,`x erhält 3 und y erhält 5`],answer:2,feedback:`Entpacken verteilt die Werte positionsweise auf die Namen. Es addiert nichts und weist nicht beiden Namen das ganze Tuple zu.`},{id:`standard-library-imports`,title:`Vorhandene Werkzeuge importieren`,minutes:8,body:`Python bringt eine Standardbibliothek mit. Ihre Werkzeuge sind in Modulen organisiert, die du mit import verfügbar machst. import math bindet beispielsweise den Namen math an das Mathematikmodul. Ein Punkt greift auf einen darin enthaltenen Namen zu. math.sqrt ruft mit nachfolgenden Klammern die Quadratwurzelfunktion auf. Du musst dieses Modul nicht zusätzlich installieren. Durch den Modulnamen bleibt beim Lesen sichtbar, woher die Funktion kommt. Importieren bedeutet allerdings nicht, dass alle denkbaren Zusatzpakete ebenfalls bereits vorhanden sind.`,why:`Bewährte Bibliotheksfunktionen sparen eigene Implementierungen für häufige Aufgaben.`,code:`import math

root = math.sqrt(81)
print(root)`,codeNote:`Python 3; math gehört zur Standardbibliothek und braucht keine Paketinstallation.`,task:`Lies Import und Aufruf: Woher kommt sqrt, und welchen Wert gibt print aus? Notiere die Ausgabe und erkläre, warum math.sqrt(81) eine Gleitkommazahl liefert. Ändere optional 81 zu 144.`,starter:`import math

root = math.sqrt(81)
print(root)`,solution:`import math

root = math.sqrt(81)  # math ist das Modul, sqrt die Funktion
print(root)           # 9.0
# Mit 144: 12.0`,explanation:`import math bindet den Modulnamen. Der Punkt wählt sqrt aus diesem Modul; die Klammern übergeben 81. sqrt liefert die Quadratwurzel als float, deshalb 9.0 statt 9. Das Modul gehört zur Standardbibliothek und muss nicht zusätzlich installiert werden.`,question:`Was macht import math verfügbar?`,choices:[`Das Standardbibliotheksmodul math`,`Alle externen Python-Pakete`,`Eine Variable mit dem Wert 81`],answer:0,feedback:`import math lädt genau dieses Modul. Der Punkt greift auf einen Namen darin zu; weitere Pakete oder eine Variable mit dem Wert 81 entstehen dadurch nicht.`},{id:`specific-exceptions`,title:`Erwartbare Fehler behandeln`,minutes:9,body:`Manche Operationen können scheitern, obwohl der Programmtext gültig ist. int wandelt beispielsweise passenden Text in eine ganze Zahl um, kann aber aus dem Wort drei keine Zahl lesen. Dabei entsteht eine Ausnahme vom Typ ValueError. Ein try-Block enthält den riskanten Schritt. Der zugehörige except-Block nennt die Ausnahme, die du behandeln möchtest. Nur bei diesem Fehler läuft seine eingerückte Alternative. Fange möglichst gezielt bekannte Fehler ab, damit unerwartete Programmfehler sichtbar bleiben und nicht als scheinbarer Erfolg verschwinden.`,why:`Ungültige Eingaben brauchen eine verständliche Reaktion statt eines unkontrollierten Programmabbruchs.`,code:`text = 'drei'
try:
    quantity = int(text)
    print(quantity)
except ValueError:
    print('Bitte eine ganze Zahl angeben')`,codeNote:`Python 3; try und except enden jeweils mit einem Doppelpunkt und besitzen eingerückte Blöcke.`,task:`Verfolge den try-Block mit text = 'drei'. Welche Anweisung scheitert, welcher except-Block läuft, und was erscheint? Notiere die Ausgabe. Ändere optional text zu '12' und überlege, welcher Weg dann läuft.`,starter:`text = 'drei'
try:
    quantity = int(text)
    print(quantity)
except ValueError:
    print('Bitte eine ganze Zahl angeben')`,solution:`text = 'drei'
try:
    quantity = int(text)  # scheitert mit ValueError
    print(quantity)       # wird übersprungen
except ValueError:
    print('Bitte eine ganze Zahl angeben')  # wird ausgegeben
# Mit '12': quantity = 12, Ausgabe 12; except läuft nicht.`,explanation:`int kann drei nicht in eine ganze Zahl umwandeln und löst ValueError aus. Damit wird der Rest des try-Blocks übersprungen und der passende except-Block ausgeführt. Bei 12 gelingt die Umwandlung, quantity enthält 12, und die Fehleralternative bleibt ungenutzt.`,question:`Welche Ausnahme behandeln wir bei int("drei") gezielt?`,choices:[`KeyError`,`ValueError`,`Jede denkbare Ausnahme gleichzeitig`],answer:1,feedback:`Der Text ist als Zahlenwert ungeeignet; int meldet das mit ValueError. KeyError gehört zu fehlenden Dictionary-Schlüsseln, und der except-Block nennt genau einen Typ.`},{id:`string-methods`,title:`Text bereinigen`,minutes:8,body:`Werte können passende Funktionen über einen Punkt bereitstellen. Solche Funktionen heißen Methoden. Bei einem String entfernt strip() äußere Leerzeichen und Zeilenumbrüche, während lower() Buchstaben kleinschreibt. Die leeren Klammern führen die jeweilige Methode aus. Beide Methoden liefern einen neuen String; der ursprüngliche Text bleibt unverändert. Wir speichern die Zwischenergebnisse bewusst unter eigenen Namen, damit jeder Schritt sichtbar ist. Leerzeichen mitten im Text entfernt strip nicht. Eine Bereinigung sollte immer zu den fachlichen Regeln deiner Anwendung passen.`,why:`Überflüssige Abstände und unterschiedliche Großschreibung sollen einfache Suchvergleiche nicht unnötig verhindern.`,code:`raw = '  PYTHON  '
trimmed = raw.strip()
normalized = trimmed.lower()
print(normalized)`,codeNote:`Python 3; Methoden gehören hier zu Stringwerten, nicht zu einem importierten Modul.`,task:`Verfolge raw, trimmed und normalized. Welchen Wert hat jeder Name, und was gibt print aus? Notiere die Spur. Ändere optional raw zu '  Ja  ' und überlege, ob der Vergleich mit 'ja' True ergibt.`,starter:`raw = '  PYTHON  '
trimmed = raw.strip()
normalized = trimmed.lower()
print(normalized)`,solution:`raw = '  PYTHON  '          # enthält äußere Leerzeichen
trimmed = raw.strip()       # 'PYTHON'
normalized = trimmed.lower()  # 'python'
print(normalized)           # python
# Mit '  Ja  ' -> 'ja'; der Vergleich mit 'ja' wäre True.`,explanation:`strip entfernt äußere Leerzeichen und Zeilenumbrüche, lower schreibt alle Buchstaben klein. Beide Methoden liefern neue Strings; raw und trimmed bleiben unverändert. Deshalb braucht der nächste Schritt einen eigenen Namen. Mit  Ja  entsteht ja, und der Vergleich mit ja wäre True.`,question:`Verändert raw.strip() den String in raw selbst?`,choices:[`Immer`,`Nur bei Großbuchstaben`,`Nein, es liefert einen neuen String`],answer:2,feedback:`Strings sind unveränderbar; strip liefert einen neuen Wert. Du musst den Rückgabewert speichern oder direkt weiterverwenden, sonst bleibt raw unverändert.`},{id:`unit-tests`,title:`Verhalten mit unittest prüfen`,minutes:12,body:`Ein Test vergleicht ein tatsächliches Ergebnis mit einer Erwartung. unittest gehört zur Standardbibliothek. Die Zeile class DoubleTests(unittest.TestCase) legt eine Testklasse als vorgegebenen Rahmen an; Klassen musst du dafür noch nicht selbst entwerfen. Eine darin eingerückte Methode beginnt mit test_, damit unittest sie findet. self bezeichnet das aktuelle Testobjekt. self.assertEqual vergleicht zwei Werte und meldet eine Abweichung. unittest.main() startet den Testlauf beim direkten Ausführen dieser Datei. Ein bestandener Beispieltest beweist allerdings noch nicht die Richtigkeit für alle möglichen Eingaben.`,why:`Wiederholbare Prüfungen zeigen, wenn eine spätere Änderung ein bereits erwartetes Verhalten beschädigt.`,code:`import unittest

def double(number):
    return number * 2

class DoubleTests(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(double(3), 6)

unittest.main()`,codeNote:`Als eigenständige Datei test_double.py speichern und mit python test_double.py starten. Nicht für eine interaktive Notebook-Zelle gedacht.`,task:`Lies den Test, ohne ihn hier auszuführen: Welchen Aufruf prüft test_positive, und welche Erwartung vergleicht assertEqual? Erkläre, was ein Fehlschlag bedeuten würde. Ergänze optional eine Methode test_zero für double(0).`,starter:`import unittest

def double(number):
    return number * 2

class DoubleTests(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(double(3), 6)

unittest.main()`,solution:`import unittest

def double(number):
    return number * 2

class DoubleTests(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(double(3), 6)  # tatsächlich 6, erwartet 6

    # Optional:
    def test_zero(self):
        self.assertEqual(double(0), 0)

unittest.main()`,explanation:`test_positive ruft double(3) auf und vergleicht den Rückgabewert 6 mit der Erwartung 6. Ein Fehlschlag würde bedeuten, dass der tatsächliche Wert abweicht; der Test repariert den Code nicht. test_zero prüft den Grenzwert 0. Der Methodenname muss mit test_ beginnen, damit unittest die Methode beim Testlauf findet.`,question:`Was macht assertEqual(actual, expected)?`,choices:[`Es prüft beide Werte auf Gleichheit`,`Es verändert actual passend zur Erwartung`,`Es beweist sämtliche Eigenschaften der Funktion`],answer:0,feedback:`Eine Assertion prüft eine konkrete Erwartung. Sie verändert den tatsächlichen Wert nicht und deckt nicht automatisch alle Fälle ab.`},{id:`list-comprehensions`,title:`Eine neue Liste ableiten`,minutes:9,body:`Eine List Comprehension beschreibt eine neue Liste aus einer vorhandenen Sammlung. Innerhalb eckiger Klammern steht zuerst der Ausdruck für jeden neuen Wert, danach folgen for, ein Elementname, in und die Ausgangssammlung. Lies das Beispiel als: Berechne number mal zwei für jede Zahl in numbers. Anders als ein normaler Schleifenblock braucht diese Schreibweise keinen Doppelpunkt. Die Ausgangsliste wird nicht verändert. Nutze diese Form für kurze, gut lesbare Umwandlungen; mehrere Aktionen oder komplizierte Entscheidungen passen besser in eine gewöhnliche Schleife.`,why:`Einfache Umwandlungen ganzer Sammlungen werden knapp, ohne die ursprünglichen Daten zu überschreiben.`,code:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]
print(doubled)`,codeNote:`Python 3; die gesamte Ergebnisliste wird sofort im Speicher aufgebaut.`,task:`Lies die Comprehension als Kurzschleife: Welchen Wert hat number in jedem Durchlauf, und wie entsteht doubled? Notiere die Ausgabe. Ändere optional number * 2 zu number * number und überlege, welche neue Liste entsteht.`,starter:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]
print(doubled)`,solution:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]  # [2, 4, 6]
print(doubled)                                # [2, 4, 6]
# Mit number * number: [1, 4, 9].`,explanation:`Die Comprehension liest numbers von links nach rechts und berechnet für jedes Element den Ausdruck vor dem for. Die Ergebnisse bilden eine neue Liste; numbers bleibt [1, 2, 3]. Ein Doppelpunkt ist hier nicht nötig, weil kein Anweisungsblock folgt. Mit number * number entstehen die Quadrate 1, 4 und 9.`,question:`Wird numbers durch diese List Comprehension verändert?`,choices:[`Ja, ihre Einträge werden ersetzt`,`Nein, es entsteht eine neue Liste`,`Ja, sie wird geleert`],answer:1,feedback:`Die Comprehension liest numbers und baut eine eigene Ergebnisliste auf. Die Ausgangsliste wird weder verändert noch geleert.`}]},{id:`runtime`,title:`Die Laufzeit verstehen`,level:`Aufbau`,icon:`⚙️`,description:`Dateien, gemeinsame Objekte, verzögerte Verarbeitung und kontrollierte Nebenläufigkeit.`,lessons:[{id:`files-with-context`,title:`Dateien zuverlässig schließen`,minutes:10,body:`open öffnet eine Datei und liefert ein Dateiobjekt. Der Modus w schreibt und ersetzt vorhandenen Inhalt; r liest. encoding="utf-8" legt die Textkodierung ausdrücklich fest. Diese benannten Argumente bestehen aus einem Parameternamen, einem Gleichheitszeichen und einem Wert. with verwaltet die geöffnete Datei, und as bindet sie innerhalb des Blocks an einen Namen. Beim Verlassen des Blocks wird sie auch bei einer Ausnahme geschlossen. write schreibt Text, read liest ihn. Die Zeichenfolge \\n im String steht für einen Zeilenumbruch.`,why:`Dateiinhalte bleiben nach Programmende erhalten; kontrolliertes Schließen gibt die zugehörigen Ressourcen zuverlässig frei.`,code:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hallo\\n')

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()
print(text)`,codeNote:`Python 3 mit Schreibrechten im Arbeitsordner. Überschreibt lesson-note.txt. Verwende einen Übungsordner; print ergänzt einen weiteren Zeilenumbruch.`,task:`Lies die beiden with-Blöcke: Was steht nach dem ersten Block in der Datei, und was gibt der zweite Block aus? Erkläre, wozu encoding und with dienen. Ändere optional den geschriebenen Text zu Python lernen und überlege die Ausgabe.`,starter:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hallo\\n')

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()
print(text)`,solution:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hallo\\n')  # Dateiinhalt: Hallo plus Zeilenumbruch
                           # with schließt die Datei am Blockende

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()     # text = 'Hallo\\n'
print(text)                # Hallo, plus zusätzlicher Umbruch von print
# Mit 'Python lernen\\n' erscheint entsprechend Python lernen.`,explanation:`Der Modus w leert die Datei und schreibt den Text. Die Zeichenfolge \\n im String steht für einen Zeilenumbruch. Der zweite Block liest genau diesen Inhalt; print hängt noch einen eigenen Umbruch an. with schließt die Datei auch bei einer Ausnahme und gibt die Ressource frei; encoding legt die Textkodierung ausdrücklich fest.`,question:`Was bedeutet der Dateimodus w für eine vorhandene Datei?`,choices:[`Er liest nur`,`Er hängt immer am Ende an`,`Er ersetzt ihren bisherigen Inhalt`],answer:2,feedback:`w öffnet zum Schreiben und leert vorhandenen Inhalt. Deshalb gehört das Beispiel in einen Übungsordner; zum Lesen wäre r, zum Anhängen a nötig.`},{id:`references-and-mutation`,title:`Zwei Namen, eine Liste`,minutes:9,body:`Eine Zuweisung kopiert bei einer Liste nicht automatisch deren Inhalt. Nach shared = original verweisen beide Namen auf dasselbe Listenobjekt. Die Methode append hängt einen Wert an dieses Objekt an. Deshalb ist die Änderung über beide Namen sichtbar. copy() erzeugt dagegen eine neue äußere Liste. Diese Kopie ist flach: Enthaltene Listen oder andere veränderbare Objekte würden weiterhin gemeinsam verwendet. Unser Beispiel enthält nur Zahlen, sodass eine flache Kopie für die gewünschte Trennung ausreicht.`,why:`Unerwartete gemeinsame Änderungen sind eine häufige Fehlerquelle beim Weiterreichen von Listen.`,code:`original = [1, 2]
shared = original
shared.append(3)
print(original)`,codeNote:`Python 3; append verändert die Liste direkt und liefert kein neues Listenobjekt als Ergebnis.`,task:`Verfolge die beiden Namen: Warum sieht man append(3) auch in original? Notiere beide Ausgaben. Erkläre, was copy() ändern würde. Ersetze optional shared = original durch shared = original.copy().`,starter:`original = [1, 2]
shared = original
shared.append(3)
print(original)
print(shared)`,solution:`original = [1, 2]
shared = original          # beide Namen zeigen auf dasselbe Listenobjekt
shared.append(3)           # verändert dieses eine Objekt
print(original)            # [1, 2, 3]
print(shared)              # [1, 2, 3]
# Mit shared = original.copy() bliebe original [1, 2].`,explanation:`Die Zuweisung kopiert keine Liste, sondern bindet einen zweiten Namen an dasselbe Objekt. append verändert das Objekt, deshalb sehen beide Namen die 3. copy() erzeugt eine neue äußere Liste; eine spätere Änderung an der Kopie erreicht original dann nicht mehr. Die Kopie ist flach, was für die Zahlen hier ausreicht.`,question:`Was passiert bei shared = original mit einer Liste?`,choices:[`Beide Namen verweisen auf dieselbe Liste`,`Alle enthaltenen Objekte werden tief kopiert`,`original wird gelöscht`],answer:0,feedback:`Eine normale Zuweisung bindet einen weiteren Namen an das vorhandene Objekt. Es entsteht keine Kopie, und original wird nicht gelöscht.`},{id:`iterator-consumption`,title:`Iteration hat einen Zustand`,minutes:9,body:`Eine Liste kannst du mehrfach durchlaufen. Ein Iterator merkt sich dagegen die aktuelle Position in einem Durchlauf. iter erzeugt einen Iterator aus einer passenden Sammlung, next fordert dessen nächsten Wert an. Ist nichts mehr übrig, löst next ohne Ersatzwert StopIteration aus. Eine for-Schleife erledigt dieses Weitergehen und Beenden für dich. list sammelt alle noch verfügbaren Werte eines Iterators in einer Liste. Bereits verbrauchte Werte erscheinen dabei nicht erneut. Ein neuer Iterator über dieselbe Liste beginnt wieder von vorne.`,why:`Dateiströme und viele Bibliotheksergebnisse liefern Werte schrittweise; versehentliches Vorab-Lesen kann Daten verbrauchen.`,code:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))
print(list(iterator))`,codeNote:`Python 3; die Ausgabe zeigt zuerst Ada, dann die verbleibende Liste mit Lina und Mika.`,task:`Verfolge den Iterator: Welchen Wert liefert das erste next, und welche Werte bleiben für list? Notiere beide Ausgaben. Erkläre, warum ein zweites list(iterator) nicht wieder alle Namen zeigt. Ergänze optional einen zweiten next-Aufruf.`,starter:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))
print(list(iterator))`,solution:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))  # Ada
print(list(iterator))  # ['Lina', 'Mika']
# Nach einem weiteren next (Lina) bliebe für list nur ['Mika'].`,explanation:`iter erzeugt einen Iterator mit Positionszustand. next liefert Ada und rückt weiter; list sammelt nur die noch nicht verbrauchten Werte Lina und Mika. Ein zweiter list-Aufruf fände danach nichts mehr, weil der Iterator erschöpft ist. Ein neuer iter(names)-Aufruf würde dagegen wieder bei Ada beginnen.`,question:`Was enthält list(iterator) nach einem bereits gelesenen Wert?`,choices:[`Immer alle ursprünglichen Werte`,`Nur die noch verfügbaren Werte`,`Immer eine leere Liste`],answer:1,feedback:`Ein Iterator merkt sich seinen Fortschritt. list setzt ihn nicht zurück, sondern liest nur die verbleibenden Werte; nach dem letzten Wert wäre die Liste leer.`},{id:`generator-yield`,title:`Werte bei Bedarf erzeugen`,minutes:10,body:`Eine Funktion mit yield ist eine Generatorfunktion. Ihr Aufruf liefert zunächst einen Generator, der wie ein Iterator schrittweise Werte bereitstellt. yield gibt einen Wert heraus und pausiert die Funktion an dieser Stelle. Beim nächsten Anfordern läuft sie dahinter weiter. return würde den Aufruf dagegen beenden. Im Beispiel erzeugt range(3) nacheinander die Zahlen null bis zwei; die obere Grenze gehört nicht dazu. Die for-Schleife fordert jeweils nur den nächsten Generatorwert an, statt vorher eine Ergebnisliste aufzubauen.`,why:`Große Datenmengen lassen sich schrittweise verarbeiten, ohne alle Ergebnisse gleichzeitig zu speichern.`,code:`def squares():
    for number in range(3):
        yield number * number

for value in squares():
    print(value)`,codeNote:`Python 3; ein verbrauchter Generator beginnt nicht erneut. Ein neuer Funktionsaufruf erzeugt einen neuen Generator.`,task:`Verfolge squares(): Welche Werte erzeugt range(3), und was gibt die for-Schleife aus? Notiere die Spur. Erkläre, wann der Generator pausiert. Ändere optional range(3) zu range(4) und überlege die zusätzliche Ausgabe.`,starter:`def squares():
    for number in range(3):
        yield number * number

for value in squares():
    print(value)`,solution:`def squares():
    for number in range(3):      # 0, 1, 2
        yield number * number    # pausiert nach jeder Rückgabe

for value in squares():
    print(value)                 # 0, 1, 4 (je eine Zeile)
# range(4) ergänzt 9.`,explanation:`range(3) liefert 0, 1 und 2; die obere Grenze gehört nicht dazu. yield gibt jeweils das Quadrat heraus und pausiert; die Schleife fordert den nächsten Wert erst bei Bedarf an. Deshalb entsteht keine vollständige Ergebnisliste im Voraus. range(4) fügt den Wert 9 hinzu.`,question:`Was unterscheidet yield von return?`,choices:[`yield speichert automatisch eine Datei`,`yield führt immer alles sofort aus`,`yield pausiert und kann später fortsetzen`],answer:2,feedback:`Ein Generator merkt sich die Position nach yield und setzt dort beim nächsten Anfordern fort. return würde den Aufruf beenden, und eine Datei wird dabei nicht automatisch gespeichert.`},{id:`annotations-and-runtime`,title:`Typangaben sind keine Laufzeitprüfung`,minutes:10,body:`Typannotationen beschreiben erwartete Arten von Werten. Nach einem Parameternamen kennzeichnet : int eine erwartete ganze Zahl. Hinter den Klammern beschreibt -> int den Rückgabewert. Python erzwingt diese Angaben beim Aufruf normalerweise nicht. Editoren und zusätzliche Typprüfer können damit jedoch unpassende Aufrufe erkennen. Im Beispiel funktioniert die Multiplikation auch für Text und wiederholt ihn, obwohl die Annotation int erwartet. Soll ein Programm Eingaben zur Laufzeit ablehnen, braucht es zusätzliche Prüfungen oder eine passende Validierung an seiner Eingabegrenze.`,why:`Typangaben dokumentieren Schnittstellen, ersetzen aber keine Prüfung tatsächlich eingelesener Daten.`,code:`def double(number: int) -> int:
    return number * 2

print(double(3))
print(double('ha'))`,codeNote:`Python 3; der zweite Aufruf verletzt absichtlich die Typangabe. Ein Typprüfer sollte ihn melden, Python selbst gibt haha aus.`,task:`Lies die Annotationen und beide Aufrufe. Welche Werte werden übergeben, und was gibt double('ha') aus? Erkläre, warum die Annotation den zweiten Aufruf nicht verhindert. Ändere optional 'ha' zu 4 und überlege beide Ausgaben.`,starter:`def double(number: int) -> int:
    return number * 2

print(double(3))
print(double('ha'))`,solution:`def double(number: int) -> int:
    return number * 2

print(double(3))     # 6
print(double('ha'))  # haha; die Annotation prüft zur Laufzeit nicht
# Mit double(4): 6 und 8.`,explanation:`Die Annotation beschreibt die Erwartung: number soll int sein, der Rückgabewert ebenfalls. Python bindet beim Aufruf trotzdem ha an number; der Stern wiederholt Text, daher haha. Ein Typprüfer könnte den Aufruf melden, die Laufzeit tut es nicht. Für echte Prüfungen braucht es Validierung an der Eingabegrenze.`,question:`Was bewirkt : int an einem Parameter normalerweise?`,choices:[`Es beschreibt den erwarteten Typ für Menschen und Werkzeuge`,`Es wandelt jeden Text automatisch um`,`Es verhindert jeden unpassenden Aufruf zur Laufzeit`],answer:0,feedback:`Annotationen sind Hinweise für Menschen und Werkzeuge. Sie wandeln nichts um und erzwingen normalerweise keine Laufzeitprüfung; der Aufruf mit Text bleibt möglich.`},{id:`async-await`,title:`Auf Arbeit warten, ohne zu blockieren`,minutes:12,body:`async def definiert eine asynchrone Funktion. Ihr Aufruf erzeugt ein Coroutine-Objekt; der Körper läuft dadurch noch nicht an. await wartet innerhalb einer solchen Funktion auf eine passende asynchrone Operation und kann dabei die Steuerung an die Ereignisschleife abgeben. asyncio.run startet diese Schleife für unser eigenständiges Programm. asyncio.sleep stellt hier eine Wartezeit dar, ohne den Thread mit normalem Schlafen zu blockieren. Einzelne nacheinander verwendete awaits sind trotzdem nacheinander organisiert und machen Arbeit nicht automatisch gleichzeitig.`,why:`Während langsamer Ein- oder Ausgabe kann eine Anwendung andere bereitstehende Aufgaben bearbeiten.`,code:`import asyncio

async def greet():
    await asyncio.sleep(0.01)
    return 'Hallo'

async def main():
    message = await greet()
    print(message)

asyncio.run(main())`,codeNote:`Als Python-3.10+-Skript ausführen. asyncio gehört zur Standardbibliothek. asyncio.run darf nicht in einer bereits laufenden Ereignisschleife gestartet werden.`,task:`Verfolge main: Wann startet greet, wann pausiert await, und was gibt print aus? Notiere die Reihenfolge. Erkläre, warum zwei aufeinanderfolgende awaits nicht automatisch parallel laufen. Ändere optional den Rückgabetext zu Bereit.`,starter:`import asyncio

async def greet():
    await asyncio.sleep(0.01)
    return 'Hallo'

async def main():
    message = await greet()
    print(message)

asyncio.run(main())`,solution:`import asyncio

async def greet():
    await asyncio.sleep(0.01)  # pausiert und gibt die Steuerung ab
    return 'Hallo'

async def main():
    message = await greet()    # wartet auf das Ergebnis
    print(message)             # Hallo

asyncio.run(main())            # startet die Ereignisschleife
# Mit 'Bereit' erscheint Bereit.`,explanation:`Der Aufruf greet() erzeugt eine Coroutine; erst await startet sie und wartet auf das Ergebnis. sleep pausiert, ohne den Thread zu blockieren, danach liefert greet Hallo. main setzt erst nach diesem await fort; zwei awaits hintereinander sind deshalb nacheinander geordnet. asyncio.run startet die Schleife für das eigenständige Programm.`,question:`Laufen zwei direkt aufeinanderfolgende awaits automatisch gleichzeitig?`,choices:[`Ja, immer auf zwei Prozessorkernen`,`Nein, der zweite beginnt hier erst nach dem ersten`,`Nur wenn beide Text liefern`],answer:1,feedback:`await wartet an dieser Stelle; der zweite Aufruf beginnt erst nach dem ersten. Gleichzeitiges Einplanen braucht zusätzliche Mittel wie gather oder Tasks.`},{id:`concurrent-gather`,title:`Unabhängige Aufgaben gemeinsam starten`,minutes:12,body:`asyncio.gather plant mehrere asynchrone Operationen gemeinsam ein und wartet auf ihre Ergebnisse. Dadurch können sich Wartezeiten überschneiden. Die Ergebnisliste folgt der Reihenfolge der übergebenen Operationen, nicht ihrer Fertigstellung. Nebenläufigkeit ist dabei keine Garantie für parallele Berechnung auf mehreren Prozessorkernen. CPU-intensive Schleifen blockieren weiterhin die Ereignisschleife, wenn sie nicht ausgelagert werden. Unsere Aufgaben geben nur eigene Ergebnisse zurück und verändern keinen gemeinsamen Zustand. Das erleichtert das Verständnis; gemeinsame Veränderungen, Fehler und Abbrüche benötigen zusätzliche Planung.`,why:`Unabhängige Ein- und Ausgabeaufgaben müssen nicht unnötig aufeinander warten.`,code:`import asyncio

async def load(name):
    await asyncio.sleep(0.01)
    return name

async def main():
    results = await asyncio.gather(load('A'), load('B'))
    print(results)

asyncio.run(main())`,codeNote:`Python 3.10+ als eigenständiges Skript. sleep simuliert Warten; es werden keine Netzwerkaufrufe ausgeführt.`,task:`Lies gather: Warum können sich die Wartezeiten überschneiden, und in welcher Reihenfolge stehen die Ergebnisse? Notiere die Ausgabe. Erkläre, was sich mit einem dritten load('C') ändert. Ergänze optional load('C').`,starter:`import asyncio

async def load(name):
    await asyncio.sleep(0.01)
    return name

async def main():
    results = await asyncio.gather(load('A'), load('B'))
    print(results)

asyncio.run(main())`,solution:`import asyncio

async def load(name):
    await asyncio.sleep(0.01)
    return name

async def main():
    results = await asyncio.gather(load('A'), load('B'), load('C'))
    print(results)  # ['A', 'B', 'C']

asyncio.run(main())`,explanation:`gather plant alle drei Coroutinen gemeinsam ein; ihre Wartezeiten können sich dadurch überschneiden. Die Ergebnisliste bleibt in der Reihenfolge der Argumente A, B, C, auch wenn eine Aufgabe früher fertig wird. Nebenläufigkeit bedeutet hier nicht automatisch parallele CPU-Arbeit; eine blockierende Schleife würde die Ereignisschleife weiterhin anhalten.`,question:`Welche Reihenfolge haben erfolgreiche gather-Ergebnisse?`,choices:[`Immer alphabetisch sortiert`,`Die Reihenfolge der Fertigstellung`,`Die Reihenfolge der übergebenen Operationen`],answer:2,feedback:`gather ordnet die Ergebnisse den übergebenen Argumenten zu, unabhängig vom Zeitpunkt ihrer Fertigstellung. Eine Sortierung findet dabei nicht statt.`},{id:`json-persistence`,title:`Strukturierte Daten speichern`,minutes:11,body:`JSON ist ein Textformat für einfache strukturierte Daten. Das Standardmodul json kann passende Python-Werte in dieses Format schreiben und wieder einlesen. dump schreibt einen Wert in ein geöffnetes Dateiobjekt, load liest daraus einen Wert zurück. Der bekannte with-Block übernimmt das Schließen. Nicht jedes Python-Objekt passt unverändert in JSON: Sets werden beispielsweise nicht direkt unterstützt, und Dictionaries sollten hier Textschlüssel verwenden. Eingelesene Daten verdienen außerdem eine Prüfung, bevor dein Programm auf bestimmte Schlüssel oder Wertearten vertraut.`,why:`Einstellungen und kleine Datensammlungen sollen zwischen Programmläufen strukturiert erhalten bleiben.`,code:`import json

settings = {'theme': 'dark'}
with open('lesson-settings.json', 'w', encoding='utf-8') as file:
    json.dump(settings, file)

with open('lesson-settings.json', 'r', encoding='utf-8') as file:
    restored = json.load(file)
print(restored['theme'])`,codeNote:`Python 3 mit Schreibrechten. Überschreibt lesson-settings.json im Arbeitsordner. Ungültiges JSON kann beim Einlesen einen Fehler auslösen.`,task:`Verfolge Schreiben und Einlesen: Welcher Python-Wert wird gespeichert, welcher Wert kommt zurück, und was gibt print aus? Notiere die Ausgabe. Erkläre, warum im JSON-Text doppelte Anführungszeichen stehen. Ändere optional dark zu light.`,starter:`import json

settings = {'theme': 'dark'}
with open('lesson-settings.json', 'w', encoding='utf-8') as file:
    json.dump(settings, file)

with open('lesson-settings.json', 'r', encoding='utf-8') as file:
    restored = json.load(file)
print(restored['theme'])`,solution:`import json

settings = {'theme': 'dark'}
with open('lesson-settings.json', 'w', encoding='utf-8') as file:
    json.dump(settings, file)   # JSON: {"theme": "dark"}

with open('lesson-settings.json', 'r', encoding='utf-8') as file:
    restored = json.load(file)  # wieder ein Dictionary
print(restored['theme'])        # dark
# Mit 'light' erscheint light.`,explanation:`dump übersetzt das Dictionary in JSON-Text; JSON verwendet für Schlüssel und Textwerte doppelte Anführungszeichen. load liest diesen Text und erzeugt wieder ein Dictionary. Der Zugriff über den Schlüssel theme liefert dark. Die eingelesenen Daten sollte das Programm prüfen, bevor es auf bestimmte Schlüssel oder Wertarten vertraut.`,question:`Welche Aufgabe übernimmt json.load(file)?`,choices:[`JSON aus einer geöffneten Datei einlesen`,`Jede Python-Klasse automatisch validieren`,`Eine Datei ausschließlich schließen`],answer:0,feedback:`load liest und interpretiert JSON. Fachliche Prüfungen der resultierenden Daten bleiben eine eigene Aufgabe; die Datei schließt der with-Block.`}]},{id:`professional`,title:`Verlässlich weiterentwickeln`,level:`Praxis`,icon:`🛠️`,description:`Klare Grenzen, überprüfte Änderungen und ein kleines eigenständiges Abschlussprojekt.`,lessons:[{id:`module-entry-point`,title:`Berechnung und Programmstart trennen`,minutes:11,body:`Eine Python-Datei kann direkt gestartet oder als Modul importiert werden. Python setzt dafür den besonderen Namen __name__: Beim direkten Start enthält er den Text __main__, beim Import den Modulnamen. Die Bedingung im Beispiel lässt main deshalb nur beim direkten Start laufen. Die Berechnungsfunktion bleibt unabhängig von der Ausgabe und kann später importiert und getestet werden. main sammelt die Schritte des eigentlichen Programms. Diese kleine Struktur reicht für viele erste Projekte; zusätzliche Dateien sollten erst mit einer verständlichen Verantwortung dazukommen.`,why:`Ein Import soll wiederverwendbare Funktionen bereitstellen, ohne unbeabsichtigt das ganze Programm zu starten.`,code:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))

if __name__ == '__main__':
    main()`,codeNote:`Als totals.py mit Python 3 speichern. sum addiert die Werte einer Sammlung. Der Startschutz verhindert die main-Ausführung beim Import.`,task:`Vergleiche direkten Start und Import: Wann ist __name__ gleich "__main__", und wann läuft main? Notiere, was beim direkten Start erscheint. Erkläre, warum der Import keine 7 ausgibt. Ändere optional die Liste zu [5, 6, 7] und überlege die Ausgabe.`,starter:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))

if __name__ == '__main__':
    main()`,solution:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))  # direkter Start: 7; beim Import nicht ausgeführt

if __name__ == '__main__':
    main()  # nur beim direkten Start wahr
# Mit [5, 6, 7] wäre die Ausgabe 18.`,explanation:`Beim direkten Start setzt Python __name__ auf __main__, die Bedingung ist wahr, und main läuft. Beim Import trägt __name__ den Modulnamen, die Bedingung ist falsch; total bleibt importierbar, ohne dass die Ausgabe startet. sum addiert 3 und 4 zu 7; mit [5, 6, 7] wären es 18.`,question:`Wann ist __name__ gleich "__main__"?`,choices:[`Bei jedem Import`,`Beim direkten Start der Datei`,`Nur innerhalb einer Klasse`],answer:1,feedback:`Der Startschutz unterscheidet direkte Ausführung von einem Import. Beim Import enthält __name__ den Modulnamen, nicht __main__.`},{id:`validate-boundaries`,title:`Ungültige Eingaben früh ablehnen`,minutes:11,body:`Eine Funktion braucht einen klaren Vertrag: Welche Eingaben akzeptiert sie, und was liefert sie zurück? Für eine Stückzahl verlangen wir hier eine nichtnegative ganze Zahl. type(quantity) liefert die konkrete Wertart; is not prüft, ob sie nicht genau int ist. Dadurch werden auch boolsche Werte ausgeschlossen, obwohl Python sie in manchen Rechnungen wie Zahlen behandelt. raise löst ausdrücklich eine Ausnahme aus. TypeError bezeichnet hier die falsche Wertart, ValueError einen unzulässigen Wert der richtigen Art. Erst nach diesen Prüfungen beginnt die Berechnung.`,why:`Klare Eingabegrenzen verhindern, dass ungültige Daten später schwer verständliche Folgefehler verursachen.`,code:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Ganze Zahl erforderlich')
    if quantity < 0:
        raise ValueError('Menge darf nicht negativ sein')
    return quantity * 5

print(cost(3))`,codeNote:`Python 3; die exakte Typprüfung ist eine bewusste Vertragsentscheidung dieses Beispiels, keine allgemeine Pflicht für jede Funktion.`,task:`Lies den Vertrag von cost: Welche Eingaben sind erlaubt, welche lösen TypeError oder ValueError aus? Verfolge cost(3), cost('3'), cost(True) und cost(-1) im Kopf. Ergänze optional einen try-Block für cost(-1), der Menge prüfen ausgibt.`,starter:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Ganze Zahl erforderlich')
    if quantity < 0:
        raise ValueError('Menge darf nicht negativ sein')
    return quantity * 5

print(cost(3))`,solution:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Ganze Zahl erforderlich')
    if quantity < 0:
        raise ValueError('Menge darf nicht negativ sein')
    return quantity * 5

print(cost(3))  # 15
# cost('3') -> TypeError; cost(True) -> TypeError (bool ist nicht exakt int)
# cost(-1) -> ValueError

try:
    print(cost(-1))
except ValueError:
    print('Menge prüfen')  # wird ausgegeben`,explanation:`Der Vertrag verlangt eine exakte int und einen nichtnegativen Wert. "3" ist Text, True ist bool; beide scheitern an der Typprüfung mit TypeError. -1 ist int, aber negativ, daher ValueError. Der try-Block fängt nur diesen erwarteten Wertefehler; cost(3) liefert 15.`,question:`Welche Eingabe führt bei diesem Vertrag zu ValueError?`,choices:[`'3'`,`True`,`-1`],answer:2,feedback:`-1 ist eine ganze Zahl, verletzt aber die Bedingung nichtnegativ. 3 und True scheitern bereits an der exakten Typprüfung und lösen TypeError aus.`},{id:`review-ai-change`,title:`Eine KI-Änderung überprüfen`,minutes:12,body:`Eine überzeugend erklärte KI-Änderung ist noch kein Beleg für korrektes Verhalten. Prüfe zuerst die konkrete Anforderung und dann die tatsächlich geänderten Zeilen. Hier lautet der Vertrag: Kostenloser Versand gilt ab 50 Euro, einschließlich genau 50. Ein vorgeschlagenes > übersieht diesen Grenzwert. Der unittest-Vergleich macht die Abweichung reproduzierbar. Lies außerdem, ob neue Abhängigkeiten oder Nebenwirkungen hinzukamen. Übernimm eine Korrektur erst nach eigener Prüfung und einem passenden Testlauf; weder ein Kommentar noch eine KI-Zusage ersetzt diese Schritte.`,why:`Kleine plausibel wirkende Änderungen können fachliche Grenzen verschieben, obwohl der Code weiterhin ausführbar ist.`,code:`import unittest

def shipping(total):
    if total > 50:
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)

unittest.main()`,codeNote:`Python 3 als eigenständige Testdatei. Dieses Review-Beispiel enthält absichtlich einen Grenzwertfehler; der Test schlägt vor der Korrektur fehl.`,task:`Prüfe den KI-Vorschlag gegen die Regel: Kostenloser Versand ab einschließlich 50 Euro. Welchen Fall deckt test_threshold ab, und warum schlägt er mit > fehl? Korrigiere optional den Vergleich und ergänze die Grenztests für 49 und 51.`,starter:`import unittest

def shipping(total):
    if total > 50:
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)

unittest.main()`,solution:`import unittest

def shipping(total):
    if total >= 50:   # Korrektur: 50 einschließen
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)  # entlarvt >

    def test_below(self):
        self.assertEqual(shipping(49), 5)

    def test_above(self):
        self.assertEqual(shipping(51), 0)

unittest.main()`,explanation:`Mit > liefert shipping(50) den Wert 5, der Test erwartet 0 und schlägt fehl. Das ist der einzige Fall, der > und >= bei dieser Regel unterscheidet. >= schließt die Grenze ein; die Tests für 49 und 51 sichern beide Seiten ab. Erst nach diesem Nachweis sollte die Änderung übernommen werden.`,question:`Welcher Test entlarvt hier den Unterschied zwischen > und >=?`,choices:[`shipping(50) muss 0 ergeben`,`shipping(100) muss 0 ergeben`,`shipping(10) muss 5 ergeben`],answer:0,feedback:`Nur der exakte Grenzwert 50 trennt die beiden Vergleiche. 100 liegt in beiden Fällen darüber, 10 darunter; dort liefern > und >= dieselben Ergebnisse.`},{id:`behavior-preserving-refactoring`,title:`Refactoring ohne Verhaltensänderung`,minutes:12,body:`Refactoring verändert die innere Struktur, während das vereinbarte Verhalten erhalten bleibt. Unsere Funktion summiert bereits Zahlen korrekt, schreibt dafür aber eine eigene Schleife. sum übernimmt genau diese Aufgabe für die hier vereinbarten Listen ganzer Zahlen. Vor der Änderung hältst du Beispiele fest, darunter eine leere Liste und negative Werte. Danach prüfst du dieselben Erwartungen erneut. Verbinde die Vereinfachung nicht nebenbei mit neuen Eingaberegeln oder einem anderen Rückgabetyp. Kleine, getrennte Änderungen lassen sich leichter verstehen und bei Problemen zuordnen.`,why:`Einfacherer Code reduziert Wartungsarbeit, solange vorhandene Nutzer weiterhin dasselbe Ergebnis erhalten.`,code:`def total(numbers):
    result = 0
    for number in numbers:
        result = result + number
    return result

print(total([2, 3]))`,codeNote:`Python 3; der betrachtete Vertrag umfasst Listen ganzer Zahlen einschließlich leerer Listen.`,task:`Vergleiche die Schleife mit dem Vorschlag return sum(numbers). Welche Ergebnisse liefern beide für [2, 3], [] und [-2, 3]? Erkläre, warum das ein Refactoring ist. Ersetze optional die Schleife durch sum und behalte die Tests unverändert.`,starter:`import unittest

def total(numbers):
    result = 0
    for number in numbers:
        result = result + number
    return result

class TotalTests(unittest.TestCase):
    def test_values(self):
        self.assertEqual(total([2, 3]), 5)
        self.assertEqual(total([]), 0)
        self.assertEqual(total([-2, 3]), 1)

unittest.main()`,solution:`import unittest

def total(numbers):
    return sum(numbers)  # gleiche Ergebnisse für den vereinbarten Vertrag

class TotalTests(unittest.TestCase):
    def test_values(self):
        self.assertEqual(total([2, 3]), 5)
        self.assertEqual(total([]), 0)
        self.assertEqual(total([-2, 3]), 1)

unittest.main()`,explanation:`sum addiert die Elemente und liefert für [2, 3] den Wert 5, für [] den Wert 0 und für [-2, 3] den Wert 1. Das sind dieselben Ergebnisse wie bei der Schleife. Weil der Vertrag und alle Rückgaben gleich bleiben, ist die Strukturänderung ein Refactoring. Neue Fehlerfälle oder ein anderer Rückgabetyp wären dagegen Verhaltensänderungen.`,question:`Welche Änderung ist hier ein Refactoring?`,choices:[`Leere Listen plötzlich ablehnen`,`Die Schleife durch sum bei gleichem Vertrag ersetzen`,`Statt einer Zahl einen String zurückgeben`],answer:1,feedback:`Refactoring erhält das beobachtbare Verhalten. Eine zusätzliche Ablehnung leerer Listen oder ein String-Rückgabewert wäre eine Verhaltensänderung, keine reine Umstrukturierung.`},{id:`temporary-file-tests`,title:`Dateiverhalten isoliert testen`,minutes:13,body:`Dateitests sollen weder von alten Dateien abhängen noch echte Nutzerdaten überschreiben. TemporaryDirectory aus tempfile stellt dafür einen eigenen temporären Ordner bereit und räumt ihn nach dem with-Block wieder auf. Path aus pathlib beschreibt Dateipfade; der Schrägstrich verbindet hier ein Path-Objekt mit einem Dateinamen. write_text und read_text schreiben beziehungsweise lesen Text und schließen die Datei intern. Durch einen als Parameter übergebenen Pfad bleibt die Funktion flexibel. Der Test kontrolliert Inhalt und Umgebung selbst und ist dadurch wiederholbar.`,why:`Isolierte Tests prüfen echte Dateizugriffe, ohne einen fest vorgegebenen Arbeitsordner vorauszusetzen.`,code:`from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / 'note.txt'
    path.write_text('Hallo', encoding='utf-8')
    print(path.read_text(encoding='utf-8'))`,codeNote:`Python 3; from … import … importiert einzelne Namen. Benötigt Schreibrechte im temporären Verzeichnis und räumt den angelegten Ordner anschließend auf.`,task:`Lies den Test: Warum arbeitet save_note in einem temporären Ordner, und warum schlägt die Prüfung fehl, wenn eine leere Zeichenkette geschrieben wird? Verfolge save_note(path, 'Lernen'). Ersetze optional die leere Zeichenkette durch text.`,starter:`import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

def save_note(path, text):
    path.write_text('', encoding='utf-8')

class NoteTests(unittest.TestCase):
    def test_saved_text(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / 'note.txt'
            save_note(path, 'Lernen')
            self.assertEqual(path.read_text(encoding='utf-8'), 'Lernen')

unittest.main()`,solution:`import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

def save_note(path, text):
    path.write_text(text, encoding='utf-8')  # schreibt den übergebenen Text

class NoteTests(unittest.TestCase):
    def test_saved_text(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / 'note.txt'
            save_note(path, 'Lernen')
            self.assertEqual(path.read_text(encoding='utf-8'), 'Lernen')

unittest.main()`,explanation:`TemporaryDirectory stellt einen eigenen Ordner bereit und räumt ihn nach dem with-Block auf; der Test hängt dadurch nicht von alten Dateien ab. save_note erhält den Pfad und den Text. Wenn write_text eine leere Zeichenkette erhält, bliebe die Datei leer, und der Vergleich mit Lernen schlüge fehl. Mit text enthält sie den übergebenen Wert, und read_text liest ihn zurück.`,question:`Warum erzeugt der Test einen temporären Ordner?`,choices:[`Damit keine Datei geschrieben wird`,`Damit automatisch alle Fehler verschwinden`,`Damit der Dateizugriff eine eigene aufgeräumte Umgebung hat`],answer:2,feedback:`Es findet echter Dateizugriff statt, aber in einer kontrollierten Umgebung, die anschließend bereinigt wird. Fehler verschwinden dadurch nicht.`},{id:`project-learning-report`,title:`Abschlussprojekt: dein Lernbericht`,minutes:20,body:`Verbinde die bekannten Bausteine zu einem kleinen Lernbericht. Eine Liste enthält Dictionaries mit einem Titel und einem boolschen Abschlussstatus. Die Funktion completed_titles sammelt ausschließlich die Titel abgeschlossener Aufgaben in einer neuen Liste. Die Methode join verbindet deren Texte mit einem Trennzeichen; hier verwendet sie einen Zeilenumbruch. main übernimmt die Dateiausgabe, während die Auswahlfunktion ohne Dateizugriff überprüfbar bleibt. Bearbeite zuerst die Auswahlregel, prüfe dann leere und gemischte Aufgabenlisten und starte erst anschließend den Dateiteil bewusst in einem Übungsordner.`,why:`Ein überschaubares vollständiges Programm zeigt, wie Datenmodell, Berechnung, Tests und Ausgabe zusammenarbeiten.`,code:`def completed_titles(tasks):
    titles = []
    for task in tasks:
        if task['done']:
            titles.append(task['title'])
    return titles

print(completed_titles([{'title': 'Listen', 'done': True}]))`,codeNote:`Python 3. Der vollständige Starter und die Lösung schreiben lesson-report.txt im Arbeitsordner und überschreiben vorhandenen Inhalt. Die Eingabedaten gelten hier als bereits geprüft.`,task:`Lies den vollständigen Ablauf: Wie entsteht report aus den Aufgaben, welche Titel landen in lesson-report.txt, und warum verhindert der Startschutz eine Ausgabe beim Testimport? Prüfe die Auswahl zusätzlich für eine leere und eine gemischte Liste. Ergänze optional die fehlende done-Bedingung und die beiden Tests.`,starter:`def completed_titles(tasks):
    titles = []
    for task in tasks:
        titles.append(task['title'])
    return titles

def main():
    tasks = [
        {'title': 'Variablen', 'done': True},
        {'title': 'Generatoren', 'done': False},
    ]
    report = '\\n'.join(completed_titles(tasks))
    with open('lesson-report.txt', 'w', encoding='utf-8') as file:
        file.write(report)
    print(report)

if __name__ == '__main__':
    main()`,solution:`import unittest

def completed_titles(tasks):
    titles = []
    for task in tasks:
        if task['done']:          # nur abgeschlossene Aufgaben
            titles.append(task['title'])
    return titles

class ReportTests(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(completed_titles([]), [])

    def test_mixed(self):
        tasks = [
            {'title': 'Variablen', 'done': True},
            {'title': 'Generatoren', 'done': False},
        ]
        self.assertEqual(completed_titles(tasks), ['Variablen'])

def main():
    tasks = [
        {'title': 'Variablen', 'done': True},
        {'title': 'Generatoren', 'done': False},
    ]
    report = '\\n'.join(completed_titles(tasks))  # 'Variablen'
    with open('lesson-report.txt', 'w', encoding='utf-8') as file:
        file.write(report)
    print(report)

if __name__ == '__main__':
    main()  # Startschutz: beim Testimport nicht ausführen`,explanation:`Ohne die done-Bedingung würde jeder Titel gesammelt; mit der Bedingung bleibt nur Variablen. join verbindet die Liste mit Zeilenumbrüchen, und main schreibt das Ergebnis in die Datei. Die Tests importieren das Modul; dabei ist __name__ nicht __main__, main läuft nicht, und die Datei wird nicht überschrieben. python -m unittest learning_report führt die Tests aus, python learning_report.py schreibt den Bericht.`,question:`Warum bleibt die Auswahlfunktion ohne Dateizugriff?`,choices:[`Damit ihre Ergebnisse unabhängig vom Dateisystem überprüfbar sind`,`Weil Python Funktionen mit Dateien verbietet`,`Damit die Tests automatisch alle Eingaben validieren`],answer:0,feedback:`Eine reine Auswahl lässt sich direkt mit Eingaben und erwarteten Ergebnissen prüfen. Die Dateiausgabe hat eine eigene Verantwortung in main; die Tests validieren keine Eingaben.`}]}];export{e as pythonTracks};