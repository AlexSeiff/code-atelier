var e={foundations:{title:`Your First Steps in Java`,level:`Beginner`,description:`Store, compare and repeat values in JShell: fourteen small steps, each with one new idea.`},core:{title:`Building Java Programs`,level:`Intermediate`,description:`From the class skeleton through objects and collections to checks without any external libraries.`},runtime:{title:`Understanding Java at Runtime`,level:`Advanced`,description:`Use the JVM, references, memory, resources and concurrent tasks with intent.`},professional:{title:`Evolving Code Reliably`,level:`Practice`,description:`Write idiomatic Java, narrow down errors, review AI changes and finish a project.`}},t={"variable-output":{title:`A Name, an Output`,body:`A variable is a named place for a value. In the first line, this place is called name. String tells Java that it holds text. We write text between double quotation marks. The equals sign assigns the text, and the semicolon ends the statement. The second line shows the stored value in the terminal. System.out.println is a ready-made way to produce output from the Java standard library: it writes the value to the terminal. You simply use it as it is and do not need to write your own method or class yet.`,why:`Named values make information reusable, for example a name in a greeting.`,task:`Store your name in name and print the variable.`,explanation:`Mina is just one possible name. The output uses name without quotation marks and therefore shows the stored text.`,question:`What does System.out.println(name) do?`,choices:[`It shows the value of the variable name.`,`It creates a new variable.`,`It always shows the word name.`],feedback:`Without quotation marks, name stands for the variable. println shows its current content.`,code:`String name = "Ada";
System.out.println(name);`,starter:`String name = "";
System.out.println(name);`,solution:`String name = "Mina";
System.out.println(name);`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. Use a new session for each lesson or enter /reset. After the first line, JShell also shows the stored value, for example name ==> "Ada".`},"integer-values":{title:`Storing Whole Numbers`,body:`For whole numbers we use the type int. Unlike text, a number has no quotation marks around it. A supply of five pens can therefore be described with int stifte = 5. The variable name explains what the number means. Java remembers the declared type: an int variable can later hold another whole number, but not text. With println you print numbers just like text. The range of int is limited, but small numbers are completely sufficient for our first exercises.`,why:`Counts such as seats, quantities or points will later be calculated and compared.`,task:`Create an int variable plaetze with the value 12 and print it.`,explanation:`12 is a whole number. Without quotation marks the value fits the type int, and the output is 12.`,question:`Which assignment stores a whole number?`,choices:[`String punkte = "7";`,`int punkte = 7;`,`int punkte = "7";`],feedback:`int punkte = 7 stores a number. "7" would be text, even if it contains only one digit.`,code:`int stifte = 5;
int hefte = 3;
System.out.println(stifte);
System.out.println(hefte);`,starter:`int plaetze = 0;
System.out.println(plaetze);`,solution:`int plaetze = 12;
System.out.println(plaetze);`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. The two outputs are 5 and 3, numbers without quotation marks.`},"double-values":{title:`Numbers with Decimal Places`,body:`Not every number is whole. For lengths, weights or temperatures with decimal places there is the type double. In Java source code, a point is used instead of a comma: 1.75. This number also goes into the code without quotation marks. The output also uses a point. Even without decimal places it shows the point, for example 2.0. A note for later: double stores many decimal fractions only approximately. Amounts that must be exact to the cent are therefore calculated in a different way.`,why:`Everyday quantities often have decimal places, such as 1.75 meters or 18.5 degrees.`,task:`Store the temperature 18.5 in a double named temperatur and print it.`,explanation:`18.5 is a number with a point and without quotation marks. The output is 18.5.`,question:`Which line stores a number with decimal places correctly?`,choices:[`double preis = 1,5;`,`double preis = "1.5";`,`double preis = 1.5;`],feedback:`In source code, a point is used. A comma causes an error, and quotation marks would turn it into text.`,code:`double groesse = 1.75;
double gewicht = 62.5;
System.out.println(groesse);
System.out.println(gewicht);`,starter:`double temperatur = 0.0;
System.out.println(temperatur);`,solution:`double temperatur = 18.5;
System.out.println(temperatur);`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. The outputs are 1.75 and 62.5. Write the point even if you write a comma in everyday life.`},"string-text":{title:`Working with Text`,body:`You can do more with text than just print it. The plus sign joins texts, and a number can be built into a message the same way. You have to write spaces into the text yourself. Java works from left to right: if something should be calculated first, put the calculation in parentheses. In addition, every String comes with ready-made actions. The dot connects the text to such an action, and the parentheses are part of the call. With length(), for example, you ask how many characters the text contains. The quotation marks do not count.`,why:`A labeled message such as Points: 12 is easier to understand than a single number.`,task:`Store Bonn in ort and use a single println to print the text Bonn has 4 characters. Get the 4 with length().`,explanation:`The plus sign joins the parts: the text, a space, the length 4 and the rest. The output is Bonn has 4 characters.`,question:`What does "Sum: " + (2 + 3) produce?`,choices:[`Sum: 23`,`Sum: (2 + 3)`,`Sum: 5`],feedback:`The parentheses make Java add 2 and 3 first. Only then is 5 appended to the text. Without parentheses the result would be Sum: 23.`,code:`String name = "Ada";
String gruss = "Hello " + name;
System.out.println(gruss);
System.out.println(gruss.length());`,starter:`String ort = "Bonn";
System.out.println(ort);`,solution:`String ort = "Bonn";
System.out.println(ort + " has " + ort.length() + " characters");`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. The plus sign joins texts. length() is a ready-made action of a String; the outputs are Hello Ada and 9.`},"reassign-values":{title:`Changing a Value`,body:`After it is created, a variable may receive another matching value. To do this, you write its name again, but not the type in front of it. The statement punkte = 8 replaces the value stored so far. Java runs the lines one after another: an output before the change therefore shows something different from an output after it. The name stays the same while its content changes. An assignment is an action here, not a mathematical statement of equality. The new value must match the type: an int variable takes a whole number, a String variable takes text.`,why:`Programs have to react to change, for example when a score goes up.`,task:`Change the supply from 10 to 7 after its first output.`,explanation:`The assignment vorrat = 7 replaces 10. The two outputs are 10 and 7, in that order.`,question:`How do you change the value of an already created int variable punkte?`,choices:[`String punkte = 9;`,`punkte = 9;`,`"punkte" = 9;`],feedback:`A repeated assignment consists of the existing variable name, the equals sign and the new value. The type is not repeated.`,code:`int punkte = 3;
System.out.println(punkte);
punkte = 8;
System.out.println(punkte);`,starter:`int vorrat = 10;
System.out.println(vorrat);
// Change vorrat here.
System.out.println(vorrat);`,solution:`int vorrat = 10;
System.out.println(vorrat);
vorrat = 7;
System.out.println(vorrat);`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. Run the lines in the order given. The two outputs are 3 and 8.`},arithmetic:{title:`Calculating with Numbers`,body:`Java can add, subtract, multiply and divide values. The symbols for this are +, -, * and /. Parentheses determine the order; without parentheses, multiplication and division come before addition and subtraction, as usual. Division is special: with two int values, only the whole-number part remains. Seven divided by two therefore gives three. If at least one of the two values is a double, the decimal part is kept. The percent sign gives you the remainder of a whole-number division. Store intermediate results under clear names so that the calculation can be followed when reading.`,why:`Simple calculations give you stock levels, totals and the distribution of items.`,task:`Deal 13 cards to 4 people. Use two outputs to show how many cards each person gets and how many are left over.`,explanation:`13 divided by 4 gives 3, because with int the decimal part is dropped. 13 % 4 gives 1, because 4 fits into 13 three times and one card is left over.`,question:`What is the result of 9 / 2 with two int values?`,choices:[`4`,`4.5`,`5`],feedback:`Dividing two int values cuts off the decimal part: the result is 4. With 9.0 / 2 you would get 4.5.`,code:`int kekse = 7;
int anteil = kekse / 2;
int rest = kekse % 2;
System.out.println(anteil);
System.out.println(rest);
System.out.println(7.0 / 2);`,starter:`int karten = 13;
int personen = 4;
// Add two outputs using / and %.`,solution:`int karten = 13;
int personen = 4;
System.out.println(karten / personen);
System.out.println(karten % personen);`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. The first two outputs are 3 and 1. The last line gives 3.5, because 7.0 is a double.`},comparisons:{title:`Comparing Values`,body:`A comparison is a question about a value: is this count at least as large as that one? Java answers with one of the two values true or false. The symbols for this are ==, !=, <, >, <= and >=. Careful: a double equals sign compares, while a single one assigns a value. This mix-up is one of the most common errors when learning. You do not compare the content of text with ==, but with the action equals, which is called with a dot just like length(). It checks whether two strings have the same content and also returns true or false.`,why:`Comparisons are the basis for decisions, such as whether enough seats are available.`,task:`Use two outputs to show whether punkte is greater than 10 and whether ort has the content Bonn.`,explanation:`12 is greater than 10, so the first comparison returns true. The text comparison is also true, because ort contains Bonn.`,question:`How do you check whether the String ort has the content Bonn?`,choices:[`ort = "Bonn"`,`ort == "Bonn"`,`ort.equals("Bonn")`],feedback:`equals compares the content of two strings. A single = assigns, and == does not reliably check the content of strings.`,code:`int plaetze = 4;
String status = "open";
System.out.println(plaetze >= 3);
System.out.println(plaetze == 3);
System.out.println(status.equals("open"));`,starter:`int punkte = 12;
String ort = "Bonn";
// Add two comparisons as outputs.`,solution:`int punkte = 12;
String ort = "Bonn";
System.out.println(punkte > 10);
System.out.println(ort.equals("Bonn"));`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. The outputs are true, false and true. A comparison may stand directly inside println.`},"boolean-values":{title:`Storing Truth Values`,body:`true and false are values themselves and can be stored in a variable. Their type is called boolean. Such a variable usually gets its result from a comparison. You can also combine truth values: the pair of characters && means and, so both sides must be true. The pair || means or, so at least one side must be true. An exclamation mark reverses the value. With named boolean variables, a combined rule stays readable, because the variable name explains what the statement means. With && and ||, Java checks the right side only if it is still needed for the result.`,why:`Combined rules describe real approvals, such as a free seat and a valid registration.`,task:`Allow entry if a ticket or an invitation is present.`,explanation:`With or, one true side is enough. The invitation is present and allows entry, so the output is true.`,question:`When does a && b return true?`,choices:[`When at least one value is true`,`When both values are true`,`When both values are false`],feedback:`And requires both conditions. For at least one condition, use the or symbol ||.`,code:`int plaetze = 4;
boolean genug = plaetze >= 3;
boolean angemeldet = false;
System.out.println(genug);
System.out.println(genug && angemeldet);
System.out.println(!angemeldet);`,starter:`boolean karte = false;
boolean einladung = true;
boolean eintritt = karte && einladung;
System.out.println(eintritt);`,solution:`boolean karte = false;
boolean einladung = true;
boolean eintritt = karte || einladung;
System.out.println(eintritt);`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. && and || are each written with two characters. The outputs are true, false and true.`},"if-condition":{title:`Only Sometimes Do Something`,body:`With if you run statements only under a certain condition. After if comes the truth value or comparison in round parentheses. The curly braces enclose the block that runs when the condition is true. If the condition is false, Java skips this block. Then it continues after the closing brace. Indentation makes this structure visible to people. It does not replace the braces, but it helps a lot in understanding the flow at a glance. In the condition you can write a comparison directly or use a boolean variable that you calculated beforehand.`,why:`A warning or approval should appear only when the matching condition is met.`,task:`Show Full if plaetze has the value 0.`,explanation:`The comparison == 0 returns true here. The block with the output therefore runs, and Full appears.`,question:`What happens to an if block when its condition is false?`,choices:[`The whole program ends immediately.`,`The block is skipped.`,`The block runs twice.`],feedback:`Only the associated block is skipped. The program can continue after it.`,code:`int vorrat = 2;
if (vorrat < 3) {
    System.out.println("Please reorder");
}
System.out.println("Check finished");`,starter:`int plaetze = 0;
if (plaetze > 0) {
    System.out.println("Full");
}`,solution:`int plaetze = 0;
if (plaetze == 0) {
    System.out.println("Full");
}`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. Enter the if block completely, including its closing brace. Only then does JShell evaluate the statement.`},"else-alternative":{title:`Offering an Alternative`,body:`An else adds an alternative to the if block. If the condition is true, the first block runs. Otherwise the block after else runs. With this structure, exactly one of the two paths is chosen. You do not have to write the opposite condition out again. Both paths can then flow back into the same further sequence. Before writing, think about which two cases you want to distinguish, and try at least one suitable value for each case. Pay attention to the boundary: a common error is that it is handled correctly in neither of the two paths.`,why:`With two paths, a program can, for example, confirm a registration or report missing seats.`,task:`Print Passed for at least 10 points, otherwise Keep practicing. Check the values 9 and 10 in turn.`,explanation:`>= includes the boundary 10. With 9, Keep practicing appears. If you change the value to 10, Passed appears.`,question:`When does the else block run?`,choices:[`Always after the if block`,`When the if condition is false`,`Only on a Java error`],feedback:`else is the alternative path for an if condition that is not met. Exactly one of the two blocks runs.`,code:`int plaetze = 2;
if (plaetze > 0) {
    System.out.println("Registration possible");
} else {
    System.out.println("Fully booked");
}`,starter:`int punkte = 9;
if (punkte > 10) {
    System.out.println("Passed");
} else {
    System.out.println("Keep practicing");
}`,solution:`int punkte = 9;
if (punkte >= 10) {
    System.out.println("Passed");
} else {
    System.out.println("Keep practicing");
}`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. Enter if and else as one connected block. Exactly one of the two outputs appears.`},arrays:{title:`Collecting Several Values`,body:`An array stores several values of the same type under one shared name. The square brackets in String[] show that several texts belong together here. The position of an entry is called its index. Java starts at zero: the first entry has index 0, the second has index 1. With length you get the number of places. You may swap out individual contents. The number itself is fixed: an array does not grow after it is created. Access outside the existing positions causes an error instead of quietly creating a new place. For collections that grow, you will learn about lists later.`,why:`Arrays bundle related values, such as the names of a small, fixed group.`,task:`Replace the second place in the array with Köln and print it.`,explanation:`Index 1 refers to the second entry. The output is Köln, and the length of the array stays 3.`,question:`Which index belongs to the first array entry?`,choices:[`1`,`The length of the array`,`0`],feedback:`Java counts array positions from zero. With three entries, the valid indexes are 0, 1 and 2.`,code:`String[] namen = {"Ada", "Mina", "Sam"};
System.out.println(namen[0]);
System.out.println(namen.length);
namen[1] = "Noah";
System.out.println(namen[1]);`,starter:`String[] orte = {"Bonn", "Berlin", "Mainz"};
// Replace the second place.
System.out.println(orte[1]);`,solution:`String[] orte = {"Bonn", "Berlin", "Mainz"};
orte[1] = "Köln";
System.out.println(orte[1]);`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. Arrays use length without parentheses, strings use length(). The outputs are Ada, 3 and Noah.`},loops:{title:`Repeating Work`,body:`A loop repeats a block. The enhanced for loop visits every entry of an array in turn. To the left of the colon are the type and name of the current entry, to the right is the array. The chosen name applies inside the loop block. For a sum, we create a variable with the value 0 before the loop and add each value to it. This way the same statement does not have to be written for each position separately, and longer arrays are also processed completely. After the last entry the loop ends, and the program continues after the closing brace.`,why:`Repetition helps with listing names and calculating sums.`,task:`Print each name from the array on its own line.`,explanation:`name holds the next text on each pass. The output therefore appears three times: Ada, Mina and Sam.`,question:`How many times does this for loop run for an array with three entries?`,choices:[`Four times`,`Three times`,`Once`],feedback:`The enhanced for loop processes each existing entry exactly once.`,code:`int[] mengen = {2, 4, 3};
int summe = 0;
for (int menge : mengen) {
    summe = summe + menge;
}
System.out.println(summe);`,starter:`String[] namen = {"Ada", "Mina", "Sam"};
for (String name : namen) {
    // Print the current name.
}`,solution:`String[] namen = {"Ada", "Mina", "Sam"};
for (String name : namen) {
    System.out.println(name);
}`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. Enter the loop block completely before you print summe. The output is 9.`},"first-method":{title:`Your Own Method`,body:`So far you have entered statements directly. A method gives a name to a sequence that belongs together. With void we first say that it returns no result value. After the name come round parentheses and then the familiar block. Defining only sets up the sequence; only a call with the name and the parentheses runs it. In JShell you try out methods just as directly as single statements. A method is worthwhile when a sequence recurs or when its name expresses a clear meaning. In the next step you will learn methods that accept values and return a result.`,why:`A named sequence avoids copied statements and makes recurring work more readable.`,task:`Define a method verabschieden that prints See you soon! and call it.`,explanation:`The method block describes the work. The call after the block runs it once and prints See you soon!.`,question:`What does merely defining a method without calling it do?`,choices:[`It sets up the sequence for later calls.`,`It runs the sequence once.`,`It ends JShell.`],feedback:`Definition and call are separate steps. Only the call with parentheses runs the method body.`,code:`void begruessen() {
    System.out.println("Welcome!");
}
begruessen();`,starter:`void verabschieden() {
    // Add the output.
}
verabschieden();`,solution:`void verabschieden() {
    System.out.println("See you soon!");
}
verabschieden();`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. JShell accepts this method definition directly. In a Java file, a method always sits inside a class.`},"parameters-return":{title:`Values In and Out`,body:`Parameters are named inputs of a method. In the round parentheses you define a type and a name for each input. When calling, you pass matching values. If the method should return a result, its type stands in front of its name instead of void. return gives back the calculated value and ends this call. Output and return value are different: a returned value can be stored, processed further or displayed later. This way a calculation stays usable without screen output and can be reused with different inputs. With this tool, the first learning path ends.`,why:`A general calculation can be used with different inputs and checked more easily.`,task:`Write addieren with two int parameters and print the result for 3 and 5.`,explanation:`The arguments 3 and 5 land in a and b. return gives their sum 8 back to the call, and the output is 8.`,question:`What is return used for in this int method?`,choices:[`It automatically writes text to the terminal.`,`It always changes the inputs.`,`It returns an int value to the call.`],feedback:`return delivers the result. Only System.out.println produces visible output here.`,code:`int verdoppeln(int zahl) {
    return zahl * 2;
}
int ergebnis = verdoppeln(4);
System.out.println(ergebnis);`,starter:`int addieren(int a, int b) {
    return 0;
}
System.out.println(addieren(3, 5));`,solution:`int addieren(int a, int b) {
    return a + b;
}
System.out.println(addieren(3, 5));`,codeNote:`JShell input with JDK 17 or newer: start jshell in the terminal and enter the lines one after another. JShell supports snippets like this without a skeleton; a complete program later needs a class with a main method. Code is not run here. Methods with parameters also work directly in JShell. A complete program as a Java file follows in the next learning path.`},"program-file":{title:`From JShell to a Java File`,body:`Until now you have entered statements in JShell. A program that you want to save and share lives in a Java file. For this, Java needs a fixed skeleton. The class Main wraps the code. Because it is public, the file must have exactly that name: Main.java. The method main is the entry point with which the program starts. The words public static void and the parentheses with String[] args belong to this entry method; you will get to know their details bit by bit. Inside the curly braces are the familiar statements, this time indented.`,why:`Files can be saved permanently, shared and started without an open JShell session.`,task:`Add an output of My first file program to the skeleton.`,explanation:`The output goes in the block of main. After compiling, java Main starts the program and shows the text.`,question:`Why does the file have to be named Main.java in this example?`,choices:[`Because the public class is named Main`,`Because every Java file is always named Main.java`,`Because javac only compiles files with this name`],feedback:`A public class must be in a file with the same name. Other classes may be named differently.`,code:`public class Main {
    public static void main(String[] args) {
        String name = "Ada";
        System.out.println(name);
    }
}`,starter:`public class Main {
    public static void main(String[] args) {
        // Add the output.
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("My first file program");
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. From here on, all examples are complete programs: replace the entire content of Main.java each time. javac creates the file Main.class.`},"classes-instances":{title:`Classes and Instances`,body:`A class describes which data and which behavior belong together. Fields are the stored values of an object, methods are what the object can do. With new you create a concrete object from the class, an instance. Every new call returns its own instance with its own field values. You access fields and methods with a dot via the variable name. What a method prints therefore depends on which object you call it on. This way the name and display of a course stay firmly connected, instead of being scattered through the program as loose variables.`,why:`Objects bundle related information, such as a course name and its display.`,task:`Create two courses named Java and Zeichnen and display both.`,explanation:`Each new call creates its own course object with its own name field. anzeigen prints Java first and then Zeichnen.`,question:`What does new Kurs() do?`,choices:[`It creates a new instance of the class Kurs.`,`It creates a new data type named Kurs.`,`It immediately prints the name of the course.`],feedback:`new creates a new object of the class. The class itself only describes how such objects are built.`,code:`class Kurs {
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
}`,starter:`class Kurs {
    String name;

    void anzeigen() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        // Create two courses and display both.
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
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. The additional class Kurs is not public and may therefore be in the same file as Main.`},"constructors-encapsulation":{title:`Setting and Protecting the Initial State`,body:`So far any code could overwrite the name of a course at any time. private restricts this: only the class itself may then access the field directly. A constructor sets the initial state instead. It carries the class name, has no return type and runs at new. If a parameter and a field have the same name, this.stand tells the field apart from the parameter. Other parts of the program now work only with what the methods offer. What matters is which actions an object should sensibly provide and which states remain allowed.`,why:`Protected state prevents outside code from accidentally bypassing important rules.`,task:`Increase the counter twice through its method and print the value.`,explanation:`The two calls each increase the private field by one. lesen then returns 2.`,question:`What does private do for the field stand?`,choices:[`Only the class itself may access it directly.`,`Nothing can change the value anymore.`,`The value is encrypted automatically.`],feedback:`private controls access within the program. Methods of the same class may still change the field.`,code:`class Zaehler {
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
}`,starter:`class Zaehler {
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
        // Increase twice and print the value.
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
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. Access such as z.stand = 5 outside the class is now rejected by javac. this.stand refers to the field, stand alone refers to the parameter.`},"lists-generics":{title:`Lists and Type Parameters`,body:`Arrays have a fixed length. An ArrayList, by contrast, can grow as entries are added. List describes the shared interface of such lists, ArrayList is a concrete implementation. The addition <String> states that our list contains texts. These type parameters are called generics and help the compiler catch wrong entries early. add appends a value, get reads a position, and size returns the count. For numbers you write Integer instead of int in the type parameter, because primitive types are not allowed there. The imports are at the top of the file and bring in classes from the standard library.`,why:`A growing list suits tasks whose size is only known during use.`,task:`Add the entries Read and Test and print all entries with an enhanced for loop.`,explanation:`add enlarges the list step by step. The enhanced for loop also works with a List and prints Read and Test.`,question:`What does List<String> mean?`,choices:[`The list contains exactly one text.`,`Every entry of the list has the type String.`,`The list cannot be changed.`],feedback:`The type parameter sets the entry type, not the count or whether the list can be changed.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        aufgaben.add("Read");
        aufgaben.add("Practice");
        System.out.println(aufgaben.get(0));
        System.out.println(aufgaben.size());
    }
}`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        // Add entries and output.
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> aufgaben = new ArrayList<>();
        aufgaben.add("Read");
        aufgaben.add("Test");
        for (String aufgabe : aufgaben) {
            System.out.println(aufgabe);
        }
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. The imports come before the class and fetch List and ArrayList from the Java standard library. No external dependencies are needed.`},"maps-sets":{title:`Looking Up and Uniqueness`,body:`Not every collection is an ordered list. A Set holds each equal entry only once. A Map, by contrast, assigns a value to a key, for example a score to a name. put stores an assignment; the same key replaces its previous value. getOrDefault returns an explicitly chosen fallback value for an unknown key. With HashMap and HashSet you should not rely on a particular output order. Always choose the collection by the question your program has to answer. Type parameters apply here too, for the key and the value.`,why:`With a Map you find values by their meaning; a Set prevents duplicate entries.`,task:`Store 9 points for Mina and read the fallback value 0 for Sam.`,explanation:`Mina is entered. For Sam there is no entry, so getOrDefault returns the value 0.`,question:`Which collection suits a name with an associated score?`,choices:[`Map<String, Integer>`,`Set<String>`,`A single int value`],feedback:`A Map maps keys to values and allows lookup by name.`,code:`import java.util.Map;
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
}`,starter:`import java.util.Map;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        // Store Mina and query Sam.
    }
}`,solution:`import java.util.Map;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> punkte = new HashMap<>();
        punkte.put("Mina", 9);
        System.out.println(punkte.getOrDefault("Sam", 0));
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. Integer wraps whole numbers here for the value type of the Map.`},exceptions:{title:`Handling Error Cases`,body:`Not every input can be processed as intended. Integer.parseInt converts number text into an int, but fails on a word. Java reports such a case with an exception. A try block encloses the attempt, and a matching catch block handles the specific error. Afterwards the program can sensibly continue. Do not catch every error across the board and hide it. A helpful message explains what the person can change; unexpected programming errors, on the other hand, should stay visible. The compiler does not detect such runtime errors; they only arise during execution.`,why:`Invalid input should trigger an understandable reaction instead of silently aborting the flow.`,task:`Add the conversion and test the inputs 12 and twelve in turn.`,explanation:`12 is converted successfully and printed. With twelve, a NumberFormatException occurs, and the catch block shows the correction hint.`,question:`When does this catch block run?`,choices:[`After every successful conversion`,`Before the try block begins`,`When a NumberFormatException occurs in the try block`],feedback:`catch handles the specified exception type as soon as the attempt fails with it.`,code:`public class Main {
    public static void main(String[] args) {
        String eingabe = "eight";
        try {
            int zahl = Integer.parseInt(eingabe);
            System.out.println(zahl * 2);
        } catch (NumberFormatException fehler) {
            System.out.println("Please enter a whole number.");
        }
    }
}`,starter:`public class Main {
    public static void main(String[] args) {
        String eingabe = "12";
        try {
            // Convert eingabe and print the number.
        } catch (NumberFormatException fehler) {
            System.out.println("Please enter a whole number.");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        String eingabe = "12";
        try {
            int zahl = Integer.parseInt(eingabe);
            System.out.println(zahl);
        } catch (NumberFormatException fehler) {
            System.out.println("Please enter a whole number.");
        }
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. NumberFormatException is part of the standard library and needs no import.`},packages:{title:`Organizing Code in Packages`,body:`Packages give classes a shared namespace. The package line is at the start of a Java file, before any imports. A full class name then consists of the package and the class name. This helps against name conflicts and organizes related parts. When compiling, javac creates the matching directory structure with the option -d. At startup you give the full name and tell Java through the classpath where the compiled files are. Imports save typing, but they do not load foreign libraries from the internet.`,why:`Packages keep growing projects tidy and make class names unambiguous.`,task:`Change the package to lernraum, compile with -d . and start the class with java -cp . lernraum.Main.`,explanation:`The class is now fully named lernraum.Main. After compiling, its class file is in the folder lernraum and is started with java -cp . lernraum.Main.`,question:`What is the full name of the class Main in the package lernraum?`,choices:[`lernraum/Main.java`,`lernraum.Main`,`Main.lernraum`],feedback:`In a full Java class name, a dot separates the package name from the class name.`,code:`package atelier;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from atelier");
    }
}`,starter:`package atelier;

public class Main {
    public static void main(String[] args) {
        System.out.println("Package start succeeded");
    }
}`,solution:`package lernraum;

public class Main {
    public static void main(String[] args) {
        System.out.println("Package start succeeded");
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 -d . Main.java and start it with java -cp . atelier.Main. Code is not run here. The option -d . makes javac create the package folder atelier in the current directory. -cp . sets the classpath there.`},"tests-without-dependencies":{title:`Checking Without an External Library`,body:`A test compares an actual result with an expectation. Choose the expectations from a business rule, not by copying the implementation. Values just below, on and above a boundary are especially revealing. What lives in a method of its own, without input and output, is easy to check; main only calls it with test values. To start, a small program that throws an AssertionError on deviations is enough. This check is always active. The keyword assert, by contrast, needs an extra startup switch. Larger projects usually use JUnit; this external test library has to be set up first.`,why:`Repeatable checks find accidental behavior changes faster than individual manual outputs.`,task:`Add a test that also expects 11 points to pass.`,explanation:`The exclamation mark reverses the result. Only if 11 wrongly does not pass does the test throw an error; otherwise Checks passed appears.`,question:`Which test values check the boundary 10 most precisely?`,choices:[`Only the value 1000`,`9, 10 and 11`,`The value 20 three times`],feedback:`Right below, exactly on and right above the boundary, typical comparison errors become visible.`,code:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 is not enough");
        if (!bestanden(10)) throw new AssertionError("10 is enough");
        System.out.println("Checks passed");
    }
}`,starter:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 is not enough");
        if (!bestanden(10)) throw new AssertionError("10 is enough");
        // Also check 11 points.
        System.out.println("Checks passed");
    }
}`,solution:`public class Main {
    static boolean bestanden(int punkte) {
        return punkte >= 10;
    }

    public static void main(String[] args) {
        if (bestanden(9)) throw new AssertionError("9 is not enough");
        if (!bestanden(10)) throw new AssertionError("10 is enough");
        if (!bestanden(11)) throw new AssertionError("11 is enough");
        System.out.println("Checks passed");
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. static lets main call the helper method directly. AssertionError is part of the standard library: no external dependencies and no startup switch needed.`},"jvm-bytecode":{title:`From Source Code to the JVM`,body:`javac translates a Java file into bytecode, which is stored in a class file. The command java starts a Java Virtual Machine, or JVM for short, and runs this bytecode. A compile error occurs before the start, for example with a missing brace. A runtime error, by contrast, occurs during execution, for example with an invalid array index. After a source code change you must recompile so that your class file is up to date. Otherwise an apparently successful start can still run the old version of the program. Separating these two steps helps you assign error messages to the right place.`,why:`Knowing which file is actually run at startup lets you spot outdated program versions immediately.`,task:`Change the output to Version 2, compile again and start the program.`,explanation:`Only the repeated javac call updates Main.class. java Main then shows Version 2.`,question:`What is the job of javac?`,choices:[`It only runs tests.`,`It translates Java source code into bytecode.`,`It automatically downloads all libraries.`],feedback:`javac is the compiler. The JVM then takes over running the bytecode.`,code:`public class Main {
    public static void main(String[] args) {
        System.out.println("Version 1");
    }
}`,starter:`public class Main {
    public static void main(String[] args) {
        System.out.println("Version 1");
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        System.out.println("Version 2");
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. The JDK contains the compiler javac and the runtime tools. The JVM runs the generated file Main.class.`},"references-aliasing":{title:`References and Shared Objects`,body:`With a primitive value such as int, an assignment copies the number value. With an object, it copies a reference to that object instead. Two variables can thereby reach the same changeable list. A change through one name is then also visible through the other. A new ArrayList constructor given the old list, on the other hand, creates a list of its own. This copy is shallow: changeable objects it contains would still be shared. Our String entries cannot be changed, only replaced by other strings. For them, the shallow copy is therefore enough.`,why:`The reference model explains why a change in one place unexpectedly shows up in another.`,task:`Create a separate copy of the list so that original still has size 1 after the addition.`,explanation:`new creates a separate list container with the existing entries. The addition affects only the copy, and the output is 1.`,question:`What does the assignment List<String> b = a do?`,choices:[`Only the first list entry is copied`,`All objects are always deep-copied`,`The reference to the same list is copied`],feedback:`The assignment does not create a new list. a and b then refer to the same object.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Read");
        List<String> alias = original;
        alias.add("Test");
        System.out.println(original.size());
    }
}`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Read");
        List<String> kopie = original;
        kopie.add("Test");
        System.out.println(original.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> original = new ArrayList<>();
        original.add("Read");
        List<String> kopie = new ArrayList<>(original);
        kopie.add("Test");
        System.out.println(original.size());
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. The output is 2, because both variables reach the same list object.`},"null-and-absence":{title:`Recognizing Missing Values`,body:`A reference variable can contain null. This means it currently refers to no object. A method call on null leads to a NullPointerException. Check for missing values where they arise or arrive from outside. With &&, the right side is evaluated only if the left side is true; this lets you express a safe access. Also think about what absence means for the domain: an unknown name is not automatically the same as a text deliberately entered as empty. The example treats both as a missing entry.`,why:`Handling missing entries explicitly prevents surprising crashes and unclear fallback values.`,task:`Add the null check before isBlank and test the values null and Ada in turn.`,explanation:`With null, the left condition is false. Java then skips isBlank, and Name missing appears. For Ada, the text is printed.`,question:`Why does name != null come before the call to isBlank() in the condition?`,choices:[`So that && skips the call when the object is missing`,`So that null is converted to a String automatically`,`So that the name is stored permanently`],feedback:`The short-circuit evaluation of && protects the right expression when the left check fails.`,code:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (name != null && !name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name missing");
        }
    }
}`,starter:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (!name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name missing");
        }
    }
}`,solution:`public class Main {
    public static void main(String[] args) {
        String name = null;
        if (name != null && !name.isBlank()) {
            System.out.println(name);
        } else {
            System.out.println("Name missing");
        }
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. isBlank() detects text that is empty or consists only of whitespace. The start value null is deliberately written without quotation marks.`},"garbage-collection":{title:`Memory and Reachability`,body:`The JVM manages memory for objects with garbage collection. Objects can be freed when the running program can no longer reach them through relevant references. This does not mean the release happens immediately after a particular line. Even if a variable no longer points to an object, it can stay reachable through other references. Collections can keep many objects reachable unintentionally. Therefore remove entries you no longer need. Garbage collection also does not replace deliberately closing files or network connections.`,why:`Understanding lifetimes prevents long-lived collections from holding on to more and more unnecessary data.`,task:`Clear the list after processing so that its size is then 0.`,explanation:`clear removes the entries. The array is no longer referenced here and can be collected later; an immediate garbage collection run is not guaranteed.`,question:`What does puffer.clear() guarantee in this example?`,choices:[`That the list no longer contains any entries`,`That all JVM memory is free immediately`,`That all open files are closed`],feedback:`clear changes the list content. The timing of the actual memory cleanup is up to the JVM.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        System.out.println(puffer.size());
        puffer.clear();
        System.out.println(puffer.size());
    }
}`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<byte[]> puffer = new ArrayList<>();
        puffer.add(new byte[1024]);
        // Remove the entries that are no longer needed.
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
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. byte[] is a small data buffer here. The output shows list entries, not the moment memory is released.`},"resource-lifecycle":{title:`Closing Resources Safely`,body:`Some objects manage more than working memory, such as an open file. Such resources should be closed promptly, even if an error occurs during processing. try-with-resources takes care of this for objects with a suitable closing interface. The resource is created for this in the round parentheses after try. When the block is left, it is closed. File access can trigger an IOException; this checked exception you must handle or explicitly pass on. Our example handles it with an understandable error message. Without the resource in the parentheses, you would have to remember closing it yourself.`,why:`Reliable closing prevents leftover file handles and exhausted operating system resources.`,task:`Instead of notes.txt, read the first line of tasks.txt and keep try-with-resources.`,explanation:`The path determines which file is read. The reader is closed automatically in the block, on success and on errors.`,question:`When does try-with-resources close the reader?`,choices:[`Only after a manual call to garbage collection`,`Only if the file is empty`,`When the block is left, even on an exception`],feedback:`Resource management is tied to the block, not to an undefined garbage collection moment.`,code:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("notes.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "File is empty" : zeile);
        } catch (IOException fehler) {
            System.out.println("Reading failed: " + fehler.getMessage());
        }
    }
}`,starter:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("notes.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "File is empty" : zeile);
        } catch (IOException fehler) {
            System.out.println("Reading failed: " + fehler.getMessage());
        }
    }
}`,solution:`import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("tasks.txt"))) {
            String zeile = reader.readLine();
            System.out.println(zeile == null ? "File is empty" : zeile);
        } catch (IOException fehler) {
            System.out.println("Reading failed: " + fehler.getMessage());
        }
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. For the success case, create tasks.txt as a UTF-8 file in the start folder. The expression condition ? a : b chooses between two output texts.`},"immutable-values":{title:`Understanding Immutable Data`,body:`final prevents a new assignment to a variable. With a reference, however, it does not automatically make the reachable object immutable: a final ArrayList may still receive entries. List.copyOf, by contrast, creates an unmodifiable snapshot of the list entries. Later changes to the original list do not alter this snapshot. The contained objects are not deep-copied. For our immutable strings, that fits well. Such clear data boundaries make it easier to think about who may still change a state.`,why:`Stable snapshots prevent results that were already handed on from being changed unexpectedly afterwards.`,task:`Replace the shared reference with a snapshot whose size stays 1.`,explanation:`The snapshot contains only Read. The later addition changes only entwurf, and the output is 1.`,question:`What does final prevent for a list variable?`,choices:[`Any change to all list entries`,`Assigning a different reference to this variable`,`Any method call on the list`],feedback:`final binds the variable to the same reference. Whether the object can be changed is a separate property.`,code:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        final List<String> entwurf = new ArrayList<>();
        entwurf.add("Read");
        List<String> stand = List.copyOf(entwurf);
        entwurf.add("Test");
        System.out.println(stand.size());
    }
}`,starter:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> entwurf = new ArrayList<>();
        entwurf.add("Read");
        List<String> stand = entwurf;
        entwurf.add("Test");
        System.out.println(stand.size());
    }
}`,solution:`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> entwurf = new ArrayList<>();
        entwurf.add("Read");
        List<String> stand = List.copyOf(entwurf);
        entwurf.add("Test");
        System.out.println(stand.size());
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. List.copyOf does not accept null entries. An add on stand would trigger an UnsupportedOperationException.`},"threads-and-join":{title:`Starting Concurrent Work`,body:`A thread is a separate strand of execution within the program. Several threads can be interleaved in time and, depending on the environment, also run in parallel. A Runnable task describes its work with a run method. start begins a new thread; a direct call of run would just be an ordinary method call. With join, the calling thread waits for the other thread to finish. Without such coordination you should not assume any particular order. Concurrency makes sense for independent work, but it brings additional rules for shared, changing data.`,why:`Deliberate waiting ensures that a background task has finished before its result is needed.`,task:`Add the wait so that End appears only after Work.`,explanation:`join returns after worker has finished. In normal operation, Work therefore comes before End.`,question:`Which call actually starts a new thread?`,choices:[`worker.join()`,`worker.start()`,`worker.run()`],feedback:`start starts the new strand of execution. join waits, while run alone just calls a normal method.`,code:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Task done");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        worker.join();
        System.out.println("All done");
    }
}`,starter:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Work");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        // Wait for worker.
        System.out.println("End");
    }
}`,solution:`class Aufgabe implements Runnable {
    public void run() {
        System.out.println("Work");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(new Aufgabe());
        worker.start();
        worker.join();
        System.out.println("End");
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. implements Runnable fulfills a standard library interface with public void run(). throws InterruptedException passes a possible interruption of join on to the runtime.`},"atomic-shared-state":{title:`Coordinating Shared Changes`,body:`An increment logically consists of reading, calculating and writing. If two threads change an ordinary int like this at the same time, updates can get lost. AtomicInteger offers single atomic operations for this, such as incrementAndGet. Atomic here means that this update happens as an indivisible operation with proper visibility. This does not automatically make a whole sequence of several operations safe. Our two threads share the same counter and each increase it once. Only after both join calls does main read the finished overall result.`,why:`Shared counters should not lose events when several tasks report results at the same time.`,task:`Add the atomic increment in the task. After both threads, the value 2 must appear.`,explanation:`Each thread performs exactly one atomic increment. The two join calls make sure that both have finished before the output.`,question:`Which statement about AtomicInteger is true?`,choices:[`It makes any sequence of operations atomic.`,`It replaces waiting for threads.`,`incrementAndGet performs a single increment atomically.`],feedback:`The guarantee applies to the single atomic operation. Multi-step rules and the end of tasks need their own coordination.`,code:`import java.util.concurrent.atomic.AtomicInteger;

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
}`,starter:`import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger zaehler = new AtomicInteger(0);
        Runnable arbeit = () -> {
            // Increase atomically by one.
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
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. () -> zaehler.incrementAndGet() is a lambda shorthand for the Runnable work without parameters. Both threads use the same AtomicInteger.`},"java-idioms":{title:`Typical Java: Constants and record`,body:`An idiom is a familiar way of writing that Java developers recognize at first glance. This includes lowercase camel-case names for variables and methods, constants as static final, and the enhanced for loop instead of counting with an index. A newer idiom is record: it bundles related values into an immutable data type. The compiler generates the constructor, the accessor methods and a readable text form automatically. Instead of two loose variables for title and duration, you get a named type whose meaning is immediately clear.`,why:`Idiomatic code is easier for others to read and uses proven language features instead of custom detours.`,task:`Add a third field fach of type String to the record, pass the value Programming when creating it and print the subject.`,explanation:`The constructor now expects three values in the order of the components. The automatically generated accessor method fach() returns Programming.`,question:`What does the compiler automatically generate for record Aufgabe(String titel, int minuten)?`,choices:[`Changeable fields with setters`,`A constructor and accessor methods for the components`,`A main method as the program entry point`],feedback:`A record stands for immutable data: constructor, accessor methods, equals, hashCode and toString are generated automatically.`,code:`record Aufgabe(String titel, int minuten) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Practice Java", 30);
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " minutes");
    }
}`,starter:`record Aufgabe(String titel, int minuten) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Practice Java", 30);
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " minutes");
        // Add the field fach to the record and print it.
    }
}`,solution:`record Aufgabe(String titel, int minuten, String fach) {
}

public class Main {
    static final int PAUSE = 5;

    public static void main(String[] args) {
        Aufgabe aufgabe = new Aufgabe("Practice Java", 30, "Programming");
        int gesamt = aufgabe.minuten() + PAUSE;
        System.out.println(aufgabe.titel() + ": " + gesamt + " minutes");
        System.out.println(aufgabe.fach());
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. record has been part of Java since JDK 16; the curly braces after the record header belong to the declaration. The constructor and accessor methods such as minuten() are generated automatically.`},"debug-boundaries":{title:`Narrowing Down Errors`,body:`Start a bug hunt with a concrete difference between expectation and observation. Then reduce the input until the error can be reproduced as small as possible. At a boundary, a value exactly on that boundary often helps. For exceptions, first read the type, the message and the first matching place from your own code in the stack trace. Change only one suspected cause at a time. Afterwards, keep the case you found as a check, so that the same error does not return unnoticed with later changes. The example fails on purpose: the rule should grant a discount from 5 items.`,why:`A small reproducible case replaces random changes with a traceable search for the error.`,task:`Correct the rule to a discount from 5 items and also add a check that 4 items get no discount.`,explanation:`The wording from 5 includes the 5. >= fulfills it, and the second check protects the range below.`,question:`Which first step helps with a reported error?`,choices:[`Write down the expectation and the actual result for a concrete input`,`Rewrite several conditions at the same time`,`Remove the error message from the code`],feedback:`A concrete, reproducible difference gives the search for the error a verifiable goal.`,code:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl > 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) {
            throw new AssertionError("From 5 items a discount applies");
        }
    }
}`,starter:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl > 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) throw new AssertionError("5 gets a discount");
        // Add the case below the boundary.
    }
}`,solution:`public class Main {
    static boolean rabatt(int anzahl) {
        return anzahl >= 5;
    }

    public static void main(String[] args) {
        if (!rabatt(5)) throw new AssertionError("5 gets a discount");
        if (rabatt(4)) throw new AssertionError("4 gets no discount");
        System.out.println("Boundary correct");
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. This starting example fails on purpose with an AssertionError at the boundary. The message names the violated expectation; the solution corrects the rule.`},"review-ai-change":{title:`Reviewing an AI Change`,body:`An AI suggestion is a change whose behavior you have to check yourself. First read the desired rule, then the actual difference in the code. Check edge cases, newly introduced dependencies and possible side effects. A successful compilation proves only a small part of correctness. In the example, an empty input or one consisting only of whitespace should be invalid. The suggested length comparison overlooks spaces. Choose test cases from this requirement and accept the change only once you can explain why it satisfies those cases.`,why:`Targeted reviews prevent plausible-looking generated code from silently violating a business rule.`,task:`Correct the rule and secure the cases null, empty text, three spaces and Ada with checks.`,explanation:`isBlank covers empty text and pure whitespace. The preceding null check prevents a call on null. Four cases from the requirement secure the change.`,question:`What is the best basis for reviewing an AI change?`,choices:[`The desired rule, including its edge cases`,`Only the AI's explanation`,`Only the new code, as long as it compiles`],feedback:`Checks should test the requirement independently. A convincing explanation or a successful compilation is not enough for that.`,code:`public class Main {
    static boolean gueltig(String text) {
        return text != null && text.length() > 0;
    }

    public static void main(String[] args) {
        System.out.println(gueltig("   "));
    }
}`,starter:`public class Main {
    static boolean gueltig(String text) {
        return text != null && text.length() > 0;
    }

    public static void main(String[] args) {
        // Check missing, empty, whitespace-only and valid inputs.
    }
}`,solution:`public class Main {
    static boolean gueltig(String text) {
        return text != null && !text.isBlank();
    }

    public static void main(String[] args) {
        if (gueltig(null)) throw new AssertionError("null");
        if (gueltig("")) throw new AssertionError("empty");
        if (gueltig("   ")) throw new AssertionError("whitespace");
        if (!gueltig("Ada")) throw new AssertionError("Ada");
        System.out.println("Review checks passed");
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. This is a deliberately incomplete suggestion: the output true violates the stated rule. The exercise needs no AI connection and no external dependency.`},"refactoring-preserve-behavior":{title:`Refactoring Without Changing Behavior`,body:`Refactoring changes the internal structure while the observable behavior stays the same. So first secure important cases of the existing rule with checks. Then you can, for example, give a name to a hard-to-read condition or merge duplicate calculations. Small steps make it easier to notice an unintended change. A new business rule belongs in a separate step that can be understood on its own. In the example, the repeated shipping calculation is pulled into a method. The prices, and especially the boundary for free shipping, must not change in the process.`,why:`Behavior-preserving improvements make code more readable without introducing business uncertainty at the same time.`,task:`Pull the rule into the method versand(int warenwert), keep the outputs 5 and 0 and secure the boundary with checks.`,explanation:`The rule now appears once in versand. The checks and the existing outputs confirm the same results at the decisive boundary.`,question:`Which change is a refactoring?`,choices:[`Changing the shipping boundary from 50 to 60`,`Merging a duplicate rule and preserving its behavior`,`Adding a new type of fee`],feedback:`Refactoring improves the structure. New prices or boundaries, by contrast, are business behavior changes.`,code:`public class Main {
    public static void main(String[] args) {
        int warenwertA = 49;
        int warenwertB = 50;
        int versandA = warenwertA >= 50 ? 0 : 5;
        int versandB = warenwertB >= 50 ? 0 : 5;
        System.out.println(versandA);
        System.out.println(versandB);
    }
}`,starter:`public class Main {
    static int versand(int warenwert) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(versand(49));
        System.out.println(versand(50));
        // Secure the boundary with checks.
    }
}`,solution:`public class Main {
    static int versand(int warenwert) {
        return warenwert >= 50 ? 0 : 5;
    }

    public static void main(String[] args) {
        if (versand(49) != 5) throw new AssertionError("Shipping below 50");
        if (versand(50) != 0) throw new AssertionError("Shipping from 50");
        System.out.println(versand(49));
        System.out.println(versand(50));
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. The expression condition ? a : b yields the value a if true, otherwise b. All amounts here are whole euros.`},"command-line-contract":{title:`Checking Input at the Boundary`,body:`A command-line program also has a public interface: the number of arguments, allowed values and understandable error messages. Check these rules as early as possible at the entry point and only then pass valid data to the calculation. A text can be a number syntactically and still be unacceptable for the domain, such as a negative quantity. An upper limit additionally protects the small int calculation from overflow. Also keep the calculation in a method of its own without output, so that main takes care only of input and display. Document the call limits directly in the program.`,why:`Clear input limits avoid confusing crashes and protect calculations from unsuitable values.`,task:`Complete the range check for 0 up to and including 100 and check the arguments 0, 100 and 101.`,explanation:`The or condition rejects both invalid ranges. 0 and 100 stay allowed, while 101 does not reach the calculation.`,question:`Why is Integer.parseInt alone not enough as a check?`,choices:[`It cannot read numbers at all.`,`It automatically rounds every value to 100.`,`Even a correctly written number can lie outside the allowed range.`],feedback:`The conversion checks the number format and the value range of int, not your business limit of 0 to 100.`,code:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Usage: java Main <count 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0 || anzahl > 100) {
                System.out.println("Count must be between 0 and 100.");
                return;
            }
            System.out.println("Price: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Count must be a whole number.");
        }
    }
}`,starter:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Usage: java Main <count 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0) {
                System.out.println("Count must be between 0 and 100.");
                return;
            }
            System.out.println("Price: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Count must be a whole number.");
        }
    }
}`,solution:`public class Main {
    static int preis(int anzahl) {
        return anzahl * 4;
    }

    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Usage: java Main <count 0..100>");
            return;
        }
        try {
            int anzahl = Integer.parseInt(args[0]);
            if (anzahl < 0 || anzahl > 100) {
                System.out.println("Count must be between 0 and 100.");
                return;
            }
            System.out.println("Price: " + preis(anzahl));
        } catch (NumberFormatException fehler) {
            System.out.println("Count must be a whole number.");
        }
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main 3. Code is not run here. Afterwards also try java Main, java Main abc and java Main -1. The example shows messages but does not define any particular exit codes.`},"final-project-task-planner":{title:`Final Project: Study Planner`,body:`Combine the building blocks into a small study planner for the terminal. Tasks are collected as texts in a list. One method checks new entries, strips outer spaces and reports through a boolean whether an entry was accepted. Another method creates an immutable snapshot for output. This keeps the input rule, the stored state and the display clearly separated. Check valid and invalid entries as well as the independence of the snapshot. This manageable project stores data only during one program run and needs no additional library. Afterwards, extend it with your own ideas.`,why:`A small, complete project shows how input checking, collections, methods and checks work together.`,task:`Implement both methods. Treat null and whitespace as invalid, normalize Practice Java and show that a snapshot stays unchanged after a further entry.`,explanation:`Invalid texts do not change the list. strip normalizes the valid entry. The snapshot keeps one entry while the current plan contains two. The checks run without an external test library.`,question:`Which property does the comparison of stand after the second entry demonstrate?`,choices:[`That tasks are stored permanently on disk`,`That threads work in parallel`,`That the snapshot stays independent of later list changes`],feedback:`The snapshot holds on to the earlier state of the list. Permanent storage and concurrency are not part of this project.`,code:`import java.util.ArrayList;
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
        hinzufuegen(plan, " Practice Java ");
        for (String aufgabe : snapshot(plan)) {
            System.out.println("- " + aufgabe);
        }
    }
}`,starter:`import java.util.ArrayList;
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
        // Add checks and the final output.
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
        if (hinzufuegen(plan, "   ")) throw new AssertionError("Whitespace");
        if (!hinzufuegen(plan, " Practice Java ")) throw new AssertionError("Valid text");
        if (!plan.equals(List.of("Practice Java"))) throw new AssertionError("Normalization");
        List<String> stand = snapshot(plan);
        hinzufuegen(plan, "Read tests");
        if (!stand.equals(List.of("Practice Java"))) throw new AssertionError("Snapshot");
        if (plan.size() != 2) throw new AssertionError("Current plan");
        for (String aufgabe : plan) {
            System.out.println("- " + aufgabe);
        }
    }
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. strip() removes outer whitespace. All data lives in memory; there is no file and no database. The list parameters are always called with an existing list.`}};export{t as lessons,e as tracks};