var e={foundations:{title:`Your first C# steps`,level:`Beginner`,description:`From a stored name to your own function: fourteen small steps that build on each other.`},core:{title:`Data and rules in C#`,level:`Intermediate`,description:`Classes, records, missing values and collections for small, understandable applications.`},runtime:{title:`Programs beyond the example`,level:`Practice`,description:`Understand the .NET runtime, work with files and control asynchronous work deliberately.`},professional:{title:`Securing changes you can trace`,level:`Advanced`,description:`Small tests, clear structure and reviewed changes, all the way to your own final project.`}},t={"variables-output":{title:`Storing and printing a name`,body:`A program is made of statements that run one after another. The first line creates a variable called name. A variable gives a stored value a name. string means that this value is text. Text is written in double quotes. The second line writes the stored name to the console, a simple text window. The semicolon ends each statement. Uppercase and lowercase letters matter in C#.`,why:`Named values make inputs and results easy to understand, such as the name in a greeting.`,task:`Read the code: Which value is stored in name, and which line prints it? Then change only the text inside the quotes to "Sam" to check the connection.`,explanation:`The first line stores the text "Ada" (or "Sam" after the small change) in name. WriteLine(name) reads exactly that stored value and prints it; the variable name itself does not appear in the output.`,question:`What does string in the first line describe?`,choices:[`The data type for text`,`The name of the program`,`A command for printing`],feedback:`string describes the kind of value. name is the variable name you chose yourself; WriteLine prints the content, not the word "name".`,code:`string name = "Ada";
System.Console.WriteLine(name);`,starter:`string name = "Ada";
System.Console.WriteLine(name);`,solution:`string name = "Sam";
System.Console.WriteLine(name);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"whole-and-decimal-numbers":{title:`Working with numbers`,body:`Not every value is text. For whole numbers such as a count, C# often uses int. For amounts of money, decimal is a good fit because it represents decimal fractions accurately. A decimal literal gets the suffix m here. In source code, a dot is the decimal separator, even if you normally write a comma. Numbers need no quotes. Depending on your computer's language settings, the output may still show a comma.`,why:`With suitable number types, you can calculate quantities and prices reliably later.`,task:`Read the code line by line: What output does each WriteLine line produce? Then change only the two numbers so that 5 tickets and a price of 8.75 are shown.`,explanation:`The first WriteLine prints the int value of tickets, the second prints the decimal value of price. For the small change, only the literals change: 5 stays an int, and 8.75m is a decimal literal (dot in source code, suffix m).`,question:`Which value fits decimal price directly?`,choices:[`"8,75"`,`8.75m`,`"eight euros"`],feedback:`8.75m is a decimal value. The other options are text in quotes and therefore strings, not numbers.`,code:`int tickets = 3;
decimal price = 12.50m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,starter:`int tickets = 3;
decimal price = 12.50m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,solution:`int tickets = 5;
decimal price = 8.75m;
System.Console.WriteLine(tickets);
System.Console.WriteLine(price);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"text-values":{title:`Joining text together`,body:`A string can hold a name, a sentence or even no characters at all. With the plus sign you join two texts into a new text. Spaces are not added automatically: you write them explicitly into one of the texts. The original name stays unchanged. You can store the result in another variable. That way every important intermediate step gets a clear name instead of staying hidden inside one long statement.`,why:`You need joined text for greetings, labels and simple messages.`,task:`Read the code and work out the output. Which variable supplies which part of the text? Then change only how the text is joined so that "Destination: Berlin" is produced.`,explanation:`message is built from two parts: the fixed text "Destination: " (including the space) and the value of city. The plus joins both into a new string; city itself stays "Berlin".`,question:`What does "Hello" + "Ada" produce?`,choices:[`Hello Ada`,`Hello+Ada`,`HelloAda`],feedback:`Joining adds no space. Since "Hello" ends without a space and "Ada" starts without one, the result is directly "HelloAda".`,code:`string name = "Ada";
string greeting = "Hello " + name;
System.Console.WriteLine(greeting);`,starter:`string city = "Berlin";
string message = "Destination: " + city;
System.Console.WriteLine(message);`,solution:`string city = "Berlin";
string message = "Destination: " + city;
System.Console.WriteLine(message);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"reassign-values":{title:`Changing a value`,body:`A variable may receive a new value while the program runs. When you first create it, you write the data type. In a later assignment you use only the name and the equals sign. The old value is replaced by the new one. Lines that were already printed do not change retroactively. So read the example from top to bottom and think after each line about which value is currently stored in places.`,why:`Programs need to change state, for example a score after a question has been answered.`,task:`Read the flow from top to bottom: Which value does the first output print, and which does the second? Follow when the assignment replaces the stored value.`,explanation:`After line 1, places is 2, so the first output prints 2. Line 3 assigns the value 1 without a new "int" and thereby replaces 2. The second output reads the current value and shows 1; the first line on the screen is not affected.`,question:`Which value is stored in places after places = 1?`,choices:[`1`,`2`,`Both values at the same time`],feedback:`A new assignment replaces the variable's previous value. places can hold only one current value at any time.`,code:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,starter:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,solution:`int places = 2;
System.Console.WriteLine(places);
places = 1;
System.Console.WriteLine(places);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},arithmetic:{title:`Calculating results`,body:`You can calculate with numbers: plus adds, minus subtracts, the asterisk multiplies and the slash divides. Parentheses decide which part is calculated first. Without parentheses, multiplication and division come before addition and subtraction, just like in school. Watch the data types when dividing: two int values give a whole number again, and the decimal places are cut off. A decimal value allows a result with decimal places. Store the result under a meaningful name.`,why:`Calculating combines individual figures into useful results such as a total price.`,task:`Read the code and work out which value total receives and what is printed. Check which variable supplies the quantity and which one the unit price.`,explanation:`count supplies the quantity (4), unitPrice the unit price (1.80m). The multiplication computes 4 * 1.80m = 7.20m; exactly this value is stored in total and printed. How the decimal places appear depends on the local language setting.`,question:`What is the result of 5 / 2 with two int values?`,choices:[`2.5`,`2`,`3`],feedback:`Integer division cuts off the fractional part: 5 / 2 gives 2. Only a decimal operand such as 5m / 2 gives 2.5.`,code:`int count = 3;
decimal unitPrice = 2.50m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,starter:`int count = 4;
decimal unitPrice = 1.80m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,solution:`int count = 4;
decimal unitPrice = 1.80m;
decimal total = count * unitPrice;
System.Console.WriteLine(total);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"string-interpolation":{title:`Inserting values into text`,body:`Longer output quickly becomes hard to read with many plus signs. A dollar sign in front of a text enables so-called string interpolation. Inside that text, you put variable names in curly braces. C# replaces these places with the respective values. The remaining characters stay normal text. With a format such as F2 after a colon, you can show two decimal places. This formatting changes only the display, not the stored number or later calculations.`,why:`Readable output helps people match numbers to a product or result at a glance.`,task:`Read the code and predict which complete sentence is printed. Notice which value belongs in which placeholder and what F2 changes about the display.`,explanation:`The leading $ enables interpolation. {name} is replaced by "Ada" and {points} by 12; the rest of the text stays unchanged. The output is therefore: Ada has 12 points.`,question:`What does F2 do when a decimal value is printed?`,choices:[`It doubles the value`,`It changes the data type`,`It shows two decimal places`],feedback:`F2 is a display instruction for the output. The stored decimal value itself stays unchanged and can still be used in calculations.`,code:`string product = "Notebook";
decimal price = 1.8m;
System.Console.WriteLine($"{product}: {price:F2} EUR");`,starter:`string name = "Ada";
int points = 12;
System.Console.WriteLine($"{name} has {points} points.");`,solution:`string name = "Ada";
int points = 12;
System.Console.WriteLine($"{name} has {points} points.");`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"booleans-comparisons":{title:`True or false?`,body:`The bool data type has exactly two values: true and false. A comparison produces such a truth value. With >= you check whether one number is at least as large as another. With == you compare two values for equality. The single = has a different job: it assigns a value. First store a comparison in a named variable so the meaning of the check is easy to read.`,why:`Comparisons express decisions, such as whether enough seats or points are available.`,task:`Read the code and work out the value of available. Which comparison is evaluated, and why is the result true or false?`,explanation:`The expression stock > 0 compares 3 with 0. Since 3 is greater than 0, the comparison gives true; exactly this bool value is stored in available and printed.`,question:`Which pair of characters checks for equality?`,choices:[`==`,`=`,`>=`],feedback:`== compares two values for equality. The single = assigns a value, and >= checks for "greater than or equal".`,code:`int age = 18;
bool isAdult = age >= 18;
System.Console.WriteLine(isAdult);`,starter:`int stock = 3;
bool available = stock > 0;
System.Console.WriteLine(available);`,solution:`int stock = 3;
bool available = stock > 0;
System.Console.WriteLine(available);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"conditional-if":{title:`Using a condition`,body:`With if you run certain statements only when a condition is true. The condition goes in parentheses and must produce a bool value. Curly braces enclose the statements that belong to it. If the condition is false, the program skips this block. Then it continues with the next statement. Indentation shows the grouping to humans; the curly braces define it for C#. So use both consistently.`,why:`Conditional actions prevent, for example, a warning from appearing even when the supply is sufficient.`,task:`Read the code and work out which lines run when points = 12. What would change if points were 9? Adjust only the condition so that it expresses the rule "at least ten".`,explanation:`The condition points >= 10 is true for 12, so the block runs and prints "Goal reached!". For 9 the comparison would be false and the if block would be skipped; the program would then continue normally.`,question:`What happens when an if condition is false?`,choices:[`The program always ends`,`The associated block is skipped`,`The block runs twice`],feedback:`Only the associated block is skipped. Statements after the if keep running regardless, unless they are conditional themselves.`,code:`int stock = 2;
if (stock < 3)
{
    System.Console.WriteLine("Reorder soon.");
}
System.Console.WriteLine("Check finished.");`,starter:`int points = 12;
if (points >= 10)
{
    System.Console.WriteLine("Goal reached!");
}`,solution:`int points = 12;
if (points >= 10)
{
    System.Console.WriteLine("Goal reached!");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"conditional-else":{title:`Choosing between two paths`,body:`Sometimes something should happen even when a condition is false. For that, you add an else block after the if block. Of these two blocks, exactly one runs. You do not need to write the opposite condition again. First think about which two cases occur in the real problem, and name them in clear output. Then try one value for each case, so you get to know both paths of your program deliberately and can follow them.`,why:`Two clear paths give users helpful feedback even when their wish cannot be met.`,task:`Read the code and work out which branch runs when temperature = -2. Which branch would run for 5 or for 0? Follow the condition without building new logic.`,explanation:`For -2, temperature < 0 is true, so the if block runs and prints "Frost". For 5 the condition is false; for 0 as well (0 is not less than 0). In both cases the else block runs and prints "No frost".`,question:`When does the else block run?`,choices:[`Always after the if block`,`Only when the program fails`,`When the if condition is false`],feedback:`else is the alternative path when the if condition is false. It never runs in addition to the if block, and not "always afterwards".`,code:`int seats = 0;
if (seats > 0)
{
    System.Console.WriteLine("Booking possible.");
}
else
{
    System.Console.WriteLine("Fully booked.");
}`,starter:`int temperature = -2;
if (temperature < 0)
{
    System.Console.WriteLine("Frost");
}
else
{
    System.Console.WriteLine("No frost");
}`,solution:`int temperature = -2;
if (temperature < 0)
{
    System.Console.WriteLine("Frost");
}
else
{
    System.Console.WriteLine("No frost");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"boolean-rules":{title:`Combining conditions`,body:`Decisions often depend on several pieces of information. With && you combine conditions with “and”: both must be true. With || the combination means “or”: at least one must be true. An exclamation mark reverses a bool value. Use meaningful names, and parentheses for mixed rules, so the intent stays visible. C# evaluates the right side of && or || only if it is still needed for the result.`,why:`Combined rules describe practical requirements such as available seats and a valid registration.`,task:`Read the code and work out the value of getsDiscount. Which part makes the result true, and would it still hold if both values were true?`,explanation:`isMember is false, hasVoucher is true. With || one true part is enough, so getsDiscount is true. Even if both were true, the result would stay true, because "or" requires at least one true value.`,question:`When does a && b produce true?`,choices:[`When both are true`,`When exactly one is true`,`When both are false`],feedback:`The logical and (&&) requires both sides to be true. For "at least one side true" you use ||.`,code:`bool hasTicket = true;
bool isBlocked = false;
if (hasTicket && !isBlocked)
{
    System.Console.WriteLine("Welcome!");
}`,starter:`bool isMember = false;
bool hasVoucher = true;
bool getsDiscount = isMember || hasVoucher;
System.Console.WriteLine(getsDiscount);`,solution:`bool isMember = false;
bool hasVoucher = true;
bool getsDiscount = isMember || hasVoucher;
System.Console.WriteLine(getsDiscount);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},arrays:{title:`Keeping several values`,body:`An array stores several values of the same type under one shared name. string[] describes an array of texts. In the example, the values sit between curly braces and are separated by commas. With an index in square brackets you reach a single entry. Counting starts at zero. Length gives the number of entries. After it is created, an array has a fixed length; its individual entries can still be changed.`,why:`A collection replaces many similarly named variables and keeps related data together.`,task:`Read the code and work out: Which entry is at index 1, and what is printed? Also follow that the length of the array stays the same.`,explanation:`Index 0 is "Milk", index 1 is first "Rice" and is then replaced by "Bread". The output therefore shows "Bread" and then 3. The value at the index changes, but the fixed length of the array stays three.`,question:`Which index refers to the first entry?`,choices:[`1`,`0`,`The length of the array`],feedback:`Arrays start at index 0. With three entries the valid indexes are 0, 1 and 2; Length is 3, but not an index.`,code:`string[] names = { "Ada", "Sam", "Mia" };
System.Console.WriteLine(names[0]);
System.Console.WriteLine(names.Length);`,starter:`string[] shopping = { "Milk", "Rice", "Apples" };
shopping[1] = "Bread";
System.Console.WriteLine(shopping[1]);
System.Console.WriteLine(shopping.Length);`,solution:`string[] shopping = { "Milk", "Rice", "Apples" };
shopping[1] = "Bread";
System.Console.WriteLine(shopping[1]);
System.Console.WriteLine(shopping.Length);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},foreach:{title:`Processing every entry`,body:`With foreach you visit each entry of a collection in turn. In the parentheses you give the type and a name for the current entry. After in comes the collection. The block runs once for each entry, and not at all for an empty array. You do not have to manage an index. A variable created outside can collect results. For now, change only that result variable and leave the collection you are looping over unchanged during the loop.`,why:`Loops do repeated work for any number of entries without copied statements.`,task:`Read the code and follow total pass by pass. Which value is in total after each entry, and what is printed at the end?`,explanation:`total starts at 0. Pass 1: price is 2, total becomes 2. Pass 2: price is 4, total becomes 6. Pass 3: price is 3, total becomes 9. After the loop, WriteLine prints 9.`,question:`How often does the block run for an empty array?`,choices:[`Once`,`Infinitely often`,`Never`],feedback:`foreach runs its block exactly once per existing entry. If the collection is empty, there is no pass and the block is skipped.`,code:`string[] names = { "Ada", "Sam" };
foreach (string name in names)
{
    System.Console.WriteLine($"Hello {name}!");
}`,starter:`int[] prices = { 2, 4, 3 };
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
System.Console.WriteLine(total);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"first-functions":{title:`Writing your own function`,body:`A function groups statements under one name. So far you have already used a built-in function with WriteLine. Now you define a small local function yourself in Program.cs. void means that it returns no result value. The empty parentheses show that it expects no input values. Only a call runs its block. The definition alone produces no output. You can call the same function several times and make changes in one central place.`,why:`A named step avoids repetition and makes the flow of your program easier to read.`,task:`Read the code and work out: Where is the definition and where is the call? How often will the output appear? If you like, change only the text in the output as a small experiment.`,explanation:`The definition is in the block of ShowMenu, but it only runs at the call ShowMenu();. Since there is only one call, "1: Start" appears exactly once. The definition alone would produce no output.`,question:`What does void mean?`,choices:[`The function returns no result value`,`The function must not print anything`,`The function runs automatically`],feedback:`A void function can print something, but gives the caller no return value. It also runs only when it is called.`,code:`ShowWelcome();
ShowWelcome();

void ShowWelcome()
{
    System.Console.WriteLine("Welcome to the learning atelier!");
}`,starter:`ShowMenu();

void ShowMenu()
{
    System.Console.WriteLine("1: Start");
}`,solution:`ShowMenu();

void ShowMenu()
{
    System.Console.WriteLine("1: Start");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. ShowWelcome is a local function in the top-level program.`},"parameters-return-values":{title:`Inputs and results of a function`,body:`Parameters give a function the values it should work with. You declare them with a type and a name in the parentheses. When you call the function, you pass matching arguments. Instead of void, the type of the result now stands in front of the function name. return hands this value back and ends the function call. The caller can store or print the result. That way the calculation stays independent of how you later display or reuse its result.`,why:`A calculation with clear inputs and one result is easy to reuse and check.`,task:`Read the code: Which value is passed to Double, what does return compute, and what ends up in WriteLine? Follow the data flow from the call to the result.`,explanation:`In the call Double(6), the parameter value receives 6. The expression value * 2 gives 12. return hands 12 back to the caller, and WriteLine prints exactly this return value.`,question:`What does return value * 2 do?`,choices:[`It prints the value directly`,`It returns the calculated result`,`It calls the function again`],feedback:`return hands a value back to the caller and ends the function call. The console output only appears here because the caller passes the return value to WriteLine.`,code:`int total = Add(3, 4);
System.Console.WriteLine(total);

int Add(int left, int right)
{
    return left + right;
}`,starter:`System.Console.WriteLine(Double(6));

int Double(int value)
{
    return value * 2;
}`,solution:`System.Console.WriteLine(Double(6));

int Double(int value)
{
    return value * 2;
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"classes-and-objects":{title:`Related data as a class`,body:`A class describes which data and behavior an object has. An object is a concrete instance of this description. You create one with new. A property provides a named value; get allows reading and set allows changing. public makes the property reachable from outside. In the example, the name starts with an empty text as its initial value. The class definition comes after the executable top-level statements. A second instance can independently store a different name.`,why:`Classes bundle details that belong together, such as a person, an order or a task.`,task:`Read the code and follow the data: Which object is created, which property is set, and which value is printed? Also notice where the type is and where the instance name is.`,explanation:`new Book() creates a concrete object of type Book. The variable book refers to it. book.Title = "Discover C#" sets the property, and WriteLine(book.Title) reads the same value back. Book is the type, book the concrete instance.`,question:`What does new Book() create?`,choices:[`A new source code file`,`A new data type`,`An instance of the class Book`],feedback:`The class describes the shape (the type). new Book() creates a concrete object from it, that is, an instance.`,code:`Person person = new Person();
person.Name = "Ada";
System.Console.WriteLine(person.Name);

class Person
{
    public string Name { get; set; } = "";
}`,starter:`Book book = new Book();
book.Title = "Discover C#";
System.Console.WriteLine(book.Title);

class Book
{
    public string Title { get; set; } = "";
}`,solution:`Book book = new Book();
book.Title = "Discover C#";
System.Console.WriteLine(book.Title);

class Book
{
    public string Title { get; set; } = "";
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. In this single example, type definitions come at the end of the file.`},"constructors-and-methods":{title:`Building objects with rules`,body:`A constructor runs when an object is created and receives its initial values. It has the name of the class and no return type. Methods are functions that belong to a type. Together they can prevent important changes from happening anywhere at random. private set allows the property to be changed only inside the class. Our counter gets a start value and is then increased through a named method. That makes its intended use clearly visible.`,why:`Limited access to state protects rules and makes later changes to how they are implemented easier.`,task:`Read the code and follow the state of counter: Which value does the constructor set, what does each Increment call change, and what is printed? Also notice why Value is not set from outside.`,explanation:`The constructor sets Value to 0 when the object is created. The first Increment raises it to 1, the second to 2. WriteLine prints 2. Because the setter is private, only code inside Counter can change Value; from outside, the method Increment is the intended way.`,question:`What does private set mean on a public property?`,choices:[`Readable from outside, settable only inside the class`,`Freely changeable from anywhere`,`Not readable anywhere`],feedback:`The public getter allows reading from outside. The private setter limits changes to the class itself, here through Increment().`,code:`Counter counter = new Counter(2);
counter.Increment();
System.Console.WriteLine(counter.Value);

class Counter
{
    public int Value { get; private set; }
    public Counter(int start) { Value = start; }
    public void Increment() { Value = Value + 1; }
}`,starter:`Counter counter = new Counter(0);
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
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"records-and-value-equality":{title:`Describing data values with records`,body:`A record suits data whose content is what matters. The short notation in the example creates a constructor and matching properties. Two such records compare their contained values instead of just their object identity. With with you create a copy in which selected properties get different values. The original stays intact. This copy is shallow: mutable objects inside would still be shared. Our simple text and number values keep this difference easy to follow for now.`,why:`Records help pass data states along clearly and express changes as new values.`,task:`Read the code and work out the output. Which values do first.City and second.City have after the with expression, and why does the original stay unchanged?`,explanation:`with creates a new record instance based on first, sets City to "Bonn" there and assigns it to second. first stays unchanged with City "Berlin". The output is therefore "Berlin / Bonn".`,question:`What happens in the with expression shown?`,choices:[`The original is overwritten`,`A copy with a changed value is created`,`All contained objects are deep-copied`],feedback:`with creates a shallow copy with the given changes. The original stays unchanged; "deep-copied" would be something else.`,code:`Product original = new Product("Notebook", 2m);
Product reduced = original with { Price = 1.50m };
System.Console.WriteLine($"{original.Price} / {reduced.Price}");

record Product(string Name, decimal Price);`,starter:`Address first = new Address("Berlin");
Address second = first with { City = "Bonn" };
System.Console.WriteLine($"{first.City} / {second.City}");

record Address(string City);`,solution:`Address first = new Address("Berlin");
Address second = first with { City = "Bonn" };
System.Console.WriteLine($"{first.City} / {second.City}");

record Address(string City);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. The positional record declaration creates init properties; with creates a new instance here.`},"nullable-values":{title:`Handling missing values explicitly`,body:`Not every piece of information is available. null means that no object value is present; it is not the same as an empty text. With nullable hints enabled, string? marks a text that may be missing. The ?? operator supplies a replacement when null is on the left. With ?. you access a member only if an object is present. The compiler's hints help with checking, but they do not replace a sensible decision about what a missing value means in the real problem.`,why:`Gaps that are handled explicitly avoid surprising errors and misleading default values.`,task:`Read the code and work out both outputs. What does ?? give, what does ?. give for a null value, and does destination itself change?`,explanation:`destination is null. So ?? chooses the replacement "Still open" (first output). destination?.Length does not access Length but gives null; then ?? gives 0 (second output). destination itself stays null, because both expressions only read.`,question:`When does destination ?? "Still open" give the replacement?`,choices:[`For every empty text`,`For every short name`,`When destination is null`],feedback:`?? checks only for null. An empty text "" is an existing value and would not be replaced by the fallback.`,code:`#nullable enable
string? destination = null;
string label = destination ?? "Still open";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,starter:`#nullable enable
string? destination = null;
string label = destination ?? "Still open";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,solution:`#nullable enable
string? destination = null;
string label = destination ?? "Still open";
System.Console.WriteLine(label);
System.Console.WriteLine(destination?.Length ?? 0);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. #nullable enable explicitly turns on nullable analysis for this file.`},"generic-lists":{title:`Growing collections with List`,body:`An array has a fixed length. List<T>, in contrast, is a collection to which you can add entries and from which you can remove entries. The T stands for the element type you want, such as string. Add appends an entry, and Count gives the current number. With foreach you can loop over the list like an array. The using statement at the top of the file makes type names from a namespace directly available. Do not change the list while a foreach loop is running.`,why:`Lists suit shopping lists and tasks whose number only emerges during use.`,task:`Read the code and work out: How many entries does the list contain after the Add calls, and in which order does foreach print them?`,explanation:`The list starts with two entries ("Read", "Practice"). Add("Test") appends a third entry at the end. Count is then 3, and foreach prints the entries in the same order: Read, Practice, Test.`,question:`Which property gives the number of entries in a List<string>?`,choices:[`Count`,`Length`,`Size()`],feedback:`List<T> uses Count for the current number. Arrays and strings use Length instead.`,code:`using System.Collections.Generic;

List<string> tasks = new List<string>();
tasks.Add("Read");
tasks.Add("Practice");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,starter:`using System.Collections.Generic;

List<string> tasks = new List<string> { "Read", "Practice" };
tasks.Add("Test");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,solution:`using System.Collections.Generic;

List<string> tasks = new List<string> { "Read", "Practice" };
tasks.Add("Test");
System.Console.WriteLine(tasks.Count);
foreach (string task in tasks)
{
    System.Console.WriteLine(task);
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. using System.Collections.Generic imports names; it does not load an additional package.`},"dictionary-lookup":{title:`Finding values by key`,body:`A Dictionary assigns a value to each unique key. In Dictionary<string, int>, the key is a text and the value is a whole number. You use it to look up a term instead of a position. TryGetValue checks whether the key exists and, on success, provides the value it found through out. That way you handle unknown keys without an exception. Direct access with square brackets, in contrast, assumes that the key you are looking for exists.`,why:`Lookup tables make mappings such as item to stock level or abbreviation to description directly accessible.`,task:`Read the code and work out: Which branch runs for the key "Pen", and why? Follow what TryGetValue returns and what happens with count.`,explanation:`The dictionary contains only the key "Notebook". For "Pen", TryGetValue returns false and sets no usable found value. So the if block is skipped and the else block prints "Unknown". Direct access stock["Pen"] would throw an exception here.`,question:`Why is TryGetValue suitable for unknown keys?`,choices:[`It adds every key you look for`,`It reports a missing key with false`,`It sorts the dictionary`],feedback:`TryGetValue only checks and reports through a bool whether the key exists. It does not change the dictionary and avoids an exception for missing keys.`,code:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int>();
stock["Notebook"] = 4;
if (stock.TryGetValue("Notebook", out int count))
{
    System.Console.WriteLine(count);
}`,starter:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int> { ["Notebook"] = 4 };
if (stock.TryGetValue("Pen", out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Unknown");
}`,solution:`using System.Collections.Generic;

Dictionary<string, int> stock = new Dictionary<string, int> { ["Notebook"] = 4 };
if (stock.TryGetValue("Pen", out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Unknown");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution.`},"exceptions-and-validation":{title:`Invalid input and exceptions`,body:`Not every text can be read as a number. For invalid input you can expect, int.TryParse is handy: it reports success or failure as a bool. Parse, in contrast, throws a FormatException for unsuitable text. An exception interrupts the normal flow. With try and a matching catch you handle such a case deliberately. Do not catch everything indiscriminately just to print a seemingly successful value afterwards. The error message should explain what failed and how to continue.`,why:`Clean error handling separates correctable input from unexpected program errors.`,task:`Read the code and work out: Which branch runs for the input "12x", and why? Compare mentally with Parse: Where would the flow be interrupted there?`,explanation:`"12x" is not a whole number. So TryParse returns false and writes no valid result value for the success case; the else branch runs and prints "Invalid number". int.Parse("12x") would instead throw a FormatException and interrupt the normal flow.`,question:`What fits best for number input that is expected to be invalid sometimes?`,choices:[`Ignore every error`,`Always print 0 as a success`,`TryParse and handle both outcomes`],feedback:`TryParse turns an expected input error into a normal, checkable result. That way you handle success and failure explicitly, instead of hiding errors or printing wrong values.`,code:`try
{
    int count = int.Parse("three");
    System.Console.WriteLine(count);
}
catch (System.FormatException)
{
    System.Console.WriteLine("Please enter a whole number.");
}`,starter:`string input = "12x";
if (int.TryParse(input, out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Invalid number");
}`,solution:`string input = "12x";
if (int.TryParse(input, out int count))
{
    System.Console.WriteLine(count);
}
else
{
    System.Console.WriteLine("Invalid number");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. FormatException is part of .NET. The exercise uses TryParse for this expected input error.`},"linq-filter-and-project":{title:`Querying collections with LINQ`,body:`LINQ offers named operations for collections. Where selects matching elements, and Select turns each selected element into a different value. The expression price => price >= 10 is a small unnamed function: its parameter is on the left, its result on the right. Many LINQ queries are evaluated only when you loop over them. ToArray runs the query immediately and stores the results in an array. That helps when you want to use a fixed snapshot several times.`,why:`Filters and transformations often express data questions more clearly than several nested loops.`,task:`Read the query step by step: Which values does Where let through, what does Select make of them, and what does selected contain at the end?`,explanation:`Where checks each element: 1 > 3 is false, 4 > 3 true, 2 > 3 false, 7 > 3 true. What remains is 4 and 7. ToArray runs the query immediately and stores exactly these two values in a new array; numbers stays unchanged.`,question:`What does ToArray do at the end of this query?`,choices:[`It evaluates the query and stores the results`,`It deletes the original array`,`It postpones evaluation until the output`],feedback:`ToArray materializes the query immediately into a new array. The original array stays unchanged; without materialization, many LINQ queries would only be evaluated when you loop over them.`,code:`using System.Linq;

int[] prices = { 5, 12, 20 };
string[] labels = prices
    .Where(price => price >= 10)
    .Select(price => $"{price} EUR")
    .ToArray();
foreach (string label in labels)
{
    System.Console.WriteLine(label);
}`,starter:`using System.Linq;

int[] numbers = { 1, 4, 2, 7 };
int[] selected = numbers
    .Where(number => number > 3)
    .ToArray();
System.Console.WriteLine(string.Join(", ", selected));`,solution:`using System.Linq;

int[] numbers = { 1, 4, 2, 7 };
int[] selected = numbers
    .Where(number => number > 3)
    .ToArray();
System.Console.WriteLine(string.Join(", ", selected));`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. System.Linq is part of the .NET library; no external package is required.`},"dotnet-build-and-runtime":{title:`From source code to a running program`,body:`C# is the language; .NET provides, among other things, the runtime and the standard library. The SDK contains tools for creating and building a project. dotnet build checks and compiles the source code. dotnet run normally builds when needed and starts the application. A compile error prevents that start; a runtime error only appears during execution. The version number printed belongs to the runtime actually in use. It does not have to match the version number of your configured C# language.`,why:`This distinction helps you investigate error messages in the right place.`,task:`Read the code and work out: Which information comes from the runtime, and which from the process? Predict what kind of output each line produces (version text or true/false).`,explanation:`Environment.Version reads the version of the running .NET runtime and prints it as text. Environment.Is64BitProcess is a bool value (True/False) that describes whether the current process runs as a 64-bit process. Both values come from the running process, not from the source code itself.`,question:`What is the job of dotnet build?`,choices:[`It only runs the browser`,`It checks and compiles the project`,`It automatically installs any SDK`],feedback:`dotnet build checks and compiles the source code. A compile error stops the build; dotnet run starts the app (and builds first when needed).`,code:`System.Console.WriteLine("The program is running.");
System.Console.WriteLine($"Runtime: {System.Environment.Version}");`,starter:`System.Console.WriteLine($"Runtime: {System.Environment.Version}");
System.Console.WriteLine($"64-bit process: {System.Environment.Is64BitProcess}");`,solution:`System.Console.WriteLine($"Runtime: {System.Environment.Version}");
System.Console.WriteLine($"64-bit process: {System.Environment.Is64BitProcess}");`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. “dotnet build” and “dotnet run” are terminal commands, not C# source code.`},"console-input":{title:`Reading real input`,body:`So far all values were written directly in the source code. Console.ReadLine reads a line from standard input and, in interactive use, waits for your input. If no more input is available, the result can be null. That is why we treat it as string?. Then we check the format with TryParse. The additional range check expresses a real-world rule. That keeps the questions “Is this a number?” and “Is this number allowed?” separate in your mind.`,why:`Input turns a fixed example into a program that responds to different wishes.`,task:`Read the code and follow three input cases: "25", "-4" and "abc". Which branch runs for each, and why is TryParse alone not enough?`,explanation:`"25": TryParse succeeds (age 25), 25 is within the range 0..120, so the success output runs. "-4": TryParse succeeds (age -4), but age >= 0 is false, so the else branch runs. "abc": TryParse fails, the condition as a whole is false, so the else branch runs. TryParse checks the format and value range of int, not the real-world age limit.`,question:`Why is TryParse alone not enough for this age rule?`,choices:[`It can only read text from files`,`It does not accept zero`,`-4 is also a valid whole number`],feedback:`TryParse only checks whether the text is a valid int number. The real-world rule (0 to 120) has to be checked in addition.`,code:`#nullable enable
System.Console.WriteLine("How old?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Age: {age}");
}
else
{
    System.Console.WriteLine("Please enter a whole number from 0 to 120.");
}`,starter:`#nullable enable
System.Console.WriteLine("Age?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Age: {age}");
}
else
{
    System.Console.WriteLine("Please enter a whole number from 0 to 120.");
}`,solution:`#nullable enable
System.Console.WriteLine("Age?");
string? input = System.Console.ReadLine();
if (int.TryParse(input, out int age) && age >= 0 && age <= 120)
{
    System.Console.WriteLine($"Age: {age}");
}
else
{
    System.Console.WriteLine("Please enter a whole number from 0 to 120.");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. This example needs an interactive terminal; ReadLine may wait for input there.`},"files-and-paths":{title:`Saving text to a file`,body:`A file keeps data after a program run ends. File.WriteAllText writes text and overwrites an existing file at the given path. File.ReadAllText reads its entire content back. Path.Combine joins path parts in a way that suits the operating system. We use a clearly named learning folder in the temporary directory so the storage location stays visible. Access or storage errors can occur there too. So print the path, and if there are problems, examine the specific error message.`,why:`Files enable simple notes, exports and saved results without a database.`,task:`Read the code and follow the data: Which path is built, what is the side effect of WriteAllText, and where does the text that ReadAllText prints come from?`,explanation:`Path.Combine builds a platform-appropriate path in the temporary folder. CreateDirectory makes sure the folder exists (a side effect on the file system). WriteAllText writes the text to the file and overwrites any existing content. ReadAllText then reads back exactly this file content; the last line prints the path.`,question:`What happens to an existing file with WriteAllText?`,choices:[`Its content is overwritten`,`The new text is always appended`,`The call is always skipped`],feedback:`WriteAllText has the side effect of replacing the file content. For appending, AppendAllText would be the right call.`,code:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "note.txt");
File.WriteAllText(path, "Today I practiced C#.");
System.Console.WriteLine(path);
System.Console.WriteLine(File.ReadAllText(path));`,starter:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "plan.txt");
File.WriteAllText(path, "Next step: files");
System.Console.WriteLine(File.ReadAllText(path));
System.Console.WriteLine(path);`,solution:`using System.IO;

string folder = Path.Combine(Path.GetTempPath(), "csharp-atelier");
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "plan.txt");
File.WriteAllText(path, "Next step: files");
System.Console.WriteLine(File.ReadAllText(path));
System.Console.WriteLine(path);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Writes or overwrites note.txt in the printed temporary learning folder. The file remains after the run.`},"using-and-resource-lifetime":{title:`Releasing resources with using`,body:`An open file access ties up operating system resources. Such resources should be released in time, even if an exception occurs in the block. A using statement with an object calls Dispose at the end for exactly that. This is different from using System.IO at the top of the file, which only makes names available. In the example, the writing block ends before reading. As a result, the writer is closed and its buffered text has been fully passed on to the file.`,why:`Clear lifetimes prevent locked files and content that is not yet fully written.`,task:`Read the code and explain the order: Why is the writing done inside the using block and the reading only afterwards? What happens to the writer at the end of the block?`,explanation:`The StreamWriter buffers output and keeps the file open. At the end of the using block, Dispose is called: buffers are written and the resource is released. Only then does ReadAllText safely read the complete, finished content.`,question:`What does using around a StreamWriter achieve?`,choices:[`It installs a file package`,`It ensures Dispose at the end of the block`,`It prevents every possible write error`],feedback:`using ensures release (Dispose) even with exceptions. It does not prevent write errors, but it prevents the resource from staying open.`,code:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-log.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Start");
    writer.WriteLine("Done");
}
System.Console.WriteLine(File.ReadAllText(path));`,starter:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-lines.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Line A");
    writer.WriteLine("Line B");
}
System.Console.WriteLine(File.ReadAllText(path));`,solution:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-lines.txt");
using (StreamWriter writer = new StreamWriter(path, append: false))
{
    writer.WriteLine("Line A");
    writer.WriteLine("Line B");
}
System.Console.WriteLine(File.ReadAllText(path));`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Creates or overwrites csharp-atelier-log.txt in the temporary directory. using around the writer limits its lifetime.`},"references-and-garbage-collection":{title:`Understanding references and memory`,body:`With a class, a variable holds a reference to an object. If you assign it to a second variable, normally no second object is created. Both names then refer to the same data. A change is visible through both. The .NET memory cleanup, called garbage collection, can later free managed objects that can no longer be reached. It does not necessarily run immediately. So for open files it is no replacement for using. Object identity, data content and resource lifetime are different things.`,why:`This knowledge explains surprising shared changes and helps you make copies deliberately instead of accidentally.`,task:`Read the code and predict the output. Do first and second point to the same object or to different ones? Which line causes the shared change?`,explanation:`Box is a class, so "second = first" copies only the reference. Both variables point to the same object. second.Value = 9 changes that one object; so first.Value also sees the value 9. The output is "9 / 9". An independent copy would need a new new Box(...).`,question:`What does Box second = first copy for a class?`,choices:[`Always all the data, deeply`,`Automatically a new Box`,`The reference to the same object`],feedback:`For class variables the reference is copied, not the object. Only a new of your own creates a second, independent instance.`,code:`Box first = new Box();
first.Value = 1;
Box second = first;
second.Value = 9;
System.Console.WriteLine(first.Value);

class Box
{
    public int Value { get; set; }
}`,starter:`Box first = new Box { Value = 1 };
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
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. The example uses a class. Value types such as int are copied as values in a normal assignment.`},"async-await":{title:`Awaiting asynchronous work`,body:`Some work consists mostly of waiting, for example for data from a file or a service. A Task describes an operation that is still running or already finished. Task<int> additionally promises a whole-number result. With await you wait inside the flow for completion, without simply blocking the waiting thread. async allows await in the function body. That does not automatically make a calculation faster, and it does not automatically start its own thread for every function.`,why:`Asynchronous waiting keeps applications more responsive during slow input and output.`,task:`Read the code and follow the flow: Where does it wait, what does LoadMessageAsync return, and what does WriteLine print at the end?`,explanation:`LoadMessageAsync starts and reaches await Task.Delay(100): the flow waits for the delay to finish. Then return "Ready" supplies the string as the result of the Task<string>. The outer await receives this value, and WriteLine prints "Ready".`,question:`What does Task<string> mean?`,choices:[`An operation with a string result available later`,`A new thread with a name`,`A list of texts`],feedback:`Task<T> stands for an operation that delivers a result of type T (here string). await waits for that result; a separate thread is not guaranteed by it.`,code:`using System.Threading.Tasks;

int result = await LoadCountAsync();
System.Console.WriteLine(result);

async Task<int> LoadCountAsync()
{
    await Task.Delay(100);
    return 3;
}`,starter:`using System.Threading.Tasks;

System.Console.WriteLine(await LoadMessageAsync());

async Task<string> LoadMessageAsync()
{
    await Task.Delay(100);
    return "Ready";
}`,solution:`using System.Threading.Tasks;

System.Console.WriteLine(await LoadMessageAsync());

async Task<string> LoadMessageAsync()
{
    await Task.Delay(100);
    return "Ready";
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Top-level programs may use await. Task.Delay simulates waiting time here; no network access takes place.`},"cooperative-cancellation":{title:`Cancelling asynchronous work`,body:`Cancellation in .NET is usually cooperative: a caller signals its wish, and the operation has to respect that signal. A CancellationTokenSource creates the signal; its token is passed along. Many asynchronous methods accept such a token. When cancellation is respected, await can throw an OperationCanceledException. Treat it as its own outcome rather than a successful completion. A token does not forcibly stop arbitrary code. The source itself is a resource and is released with using in our example.`,why:`Cancellation options save needless waiting time when users leave an action or a time limit is reached.`,task:`Read the code and follow the flow: Which branch runs, and why? What would be different if Task.Delay did not receive the token?`,explanation:`source.Cancel() sets the cancellation signal before waiting. Task.Delay receives source.Token and checks it: the cancellation becomes visible at the await as an OperationCanceledException. The catch block handles it and prints "Cancelled"; "Done" is never reached. Without passing the token, Delay would not know about the signal and would wait the full time.`,question:`Why does the token have to be passed along?`,choices:[`So that every thread is ended automatically`,`So that the operation can observe the cancellation signal`,`So that no exception is possible anymore`],feedback:`Cancellation is cooperative: only code that receives and respects the token reacts. Without a token there is no reaction; when cancellation is respected, an OperationCanceledException can occur.`,code:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Done");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Cancelled");
}`,starter:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Done");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Cancelled");
}`,solution:`using System.Threading;
using System.Threading.Tasks;

using CancellationTokenSource source = new CancellationTokenSource();
source.Cancel();
try
{
    await Task.Delay(1000, source.Token);
    System.Console.WriteLine("Done");
}
catch (System.OperationCanceledException)
{
    System.Console.WriteLine("Cancelled");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Calling Cancel before waiting makes the cancellation reproducible here. In real flows, a later signal or CancelAfter can be used.`},"async-files-and-failures":{title:`Reading files asynchronously`,body:`Asynchronous file operations combine familiar file paths with Task and await. Their errors also become visible when you await. A try block must therefore include the await if it is meant to handle those errors. Our example first writes a small practice file and then reads it asynchronously. An I/O error is reported explicitly instead of being disguised as empty content. For very small local files, asynchronous code is not automatically faster; what matters is the waiting behavior and the needs of the application.`,why:`Combining input and output with clear error handling prepares you for real data sources.`,task:`Read the code and follow the data flow and the error path: What is written, what is read, and what output is produced? Where would an I/O error become visible?`,explanation:`First "Lesson" is written to the file asynchronously (a side effect). Then the file content is read asynchronously; content is "Lesson". content.Length is 6, so 6 is printed. If an operation fails, the error becomes visible at the await; since both awaits are inside the try, the catch block catches an IOException.`,question:`Where must await be so that the catch shown handles an I/O error?`,choices:[`Always outside the try`,`Only in a comment`,`Inside the associated try block`],feedback:`A failed task throws its exception at the await. For catch to handle it, the await must be inside the try block.`,code:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-async.txt");
try
{
    await File.WriteAllTextAsync(path, "Hello file");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content);
}
catch (IOException error)
{
    System.Console.WriteLine($"File error: {error.Message}");
}`,starter:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-length.txt");
try
{
    await File.WriteAllTextAsync(path, "Lesson");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content.Length);
}
catch (IOException error)
{
    System.Console.WriteLine($"File error: {error.Message}");
}`,solution:`using System.IO;

string path = Path.Combine(Path.GetTempPath(), "csharp-atelier-length.txt");
try
{
    await File.WriteAllTextAsync(path, "Lesson");
    string content = await File.ReadAllTextAsync(path);
    System.Console.WriteLine(content.Length);
}
catch (IOException error)
{
    System.Console.WriteLine($"File error: {error.Message}");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Creates or overwrites csharp-atelier-async.txt in the temporary folder. IOException does not cover every possible error, such as missing access rights.`},"tests-without-packages":{title:`Checking expected behavior`,body:`A test compares an actual result with an expectation set beforehand. For first checks you need no extra test package: a console application can throw an exception when something differs. Choose examples from the real-world rule, not just from the code you have just written. Check normal values and important limits. This small check routine does not replace a full test runner, but it makes errors reproducible. A success message appears only after all planned comparisons have passed.`,why:`Repeatable checks show after a change whether promised behavior still holds.`,task:`Read the test code: Which inputs are checked, where does the expected value come from, and what happens when there is a mismatch? Predict whether the run ends successfully.`,explanation:`First test: Double(4) returns 8, the expectation is 8 -> matches. Second: Double(-3) returns -6, the expectation is -6 -> matches. ExpectEqual compares the expected and actual value independently; on a mismatch it throws an exception. Since both cases match, the program runs through to the success message.`,question:`Where should a test's expected output come from?`,choices:[`From the real-world rule`,`Always from the same function again`,`From a random value`],feedback:`The expectation comes from the real-world rule (independent of the code). If you used the same function to compute the expectation, the same error could go unnoticed.`,code:`ExpectEqual(0, Double(0));
ExpectEqual(8, Double(4));
System.Console.WriteLine("All checks passed.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
    {
        throw new System.Exception($"Expected {expected}, got {actual}");
    }
}`,starter:`ExpectEqual(8, Double(4));
ExpectEqual(-6, Double(-3));
System.Console.WriteLine("All checks passed.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Expected {expected}, got {actual}");
}`,solution:`ExpectEqual(8, Double(4));
ExpectEqual(-6, Double(-3));
System.Console.WriteLine("All checks passed.");

int Double(int value) { return value * 2; }
void ExpectEqual(int expected, int actual)
{
    if (expected != actual)
        throw new System.Exception($"Expected {expected}, got {actual}");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Standalone console check run without external packages. Start it with dotnet run, not with dotnet test.`},"separate-calculation-and-output":{title:`Organizing code by task`,body:`A clear program separates calculation from input and output. The calculation takes data and returns a result, without asking for input or printing messages itself. The outer flow takes care of that contact. That way you can later use the same rule in a console, a user interface or a test. You do not need many files or extra interfaces right away. Start with a small function whose name clearly describes its real-world job.`,why:`Independent calculations are easier to test and do not have to be rewritten for a new interface.`,task:`Read the code and separate the jobs mentally: Which line calculates, and which prints? What inputs and what return value does CalculateRemaining have?`,explanation:`CalculateRemaining receives two inputs (capacity 10, booked 4) and only returns the calculated value 6; it prints nothing. The outer flow stores the result in remaining and alone decides about the output. That way the same calculation can be tested elsewhere or displayed differently.`,question:`Which function is easiest to check independently?`,choices:[`A function that always asks for interactive input`,`A calculation with parameters and a return value`,`A function that only changes a screen`],feedback:`Pure calculations with clear inputs and a return value are easiest to check: call with known values, compare the result, with no console or UI.`,code:`decimal total = CalculateTotal(3, 2m);
System.Console.WriteLine($"Total: {total:F2} EUR");

 decimal CalculateTotal(int count, decimal unitPrice)
{
    return count * unitPrice;
}`,starter:`int remaining = CalculateRemaining(10, 4);
System.Console.WriteLine($"Remaining: {remaining}");

int CalculateRemaining(int capacity, int booked)
{
    return capacity - booked;
}`,solution:`int remaining = CalculateRemaining(10, 4);
System.Console.WriteLine($"Remaining: {remaining}");

int CalculateRemaining(int capacity, int booked)
{
    return capacity - booked;
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. The local function shows the separation within one file at first; larger projects can later spread types across their own files.`},"review-ai-change":{title:`Reviewing an AI change`,body:`A plausible AI suggestion is at first an unverified proposed change. Before accepting it, state the rule you want and look for an example at its edge. Here, shipping is free from 50 euros, so including 50. Changing >= to > looks small but changes exactly this case. Read the difference, check the affected rule and run suitable tests. A convincing explanation or a successful build alone does not prove the desired behavior.`,why:`Targeted reviews prevent inconspicuous AI changes from shifting business-rule boundaries.`,task:`Read the AI proposal like a review: Which business rule should hold? Which edge case breaks with >? Read the checks and work out which one fails and why.`,explanation:`Rule as specified: free from 50 EUR, so 50 included. The proposal uses total > 50m and returns false for exactly 50 - wrong. 49.99 returns false (correct), 50.01 returns true (correct). The edge case 50 exposes the defect directly. The fix is >= 50m; the three checks secure below, at and above the limit.`,question:`Which check finds the specific error most directly?`,choices:[`Only testing a total of 100`,`Only checking that the code compiles`,`Checking exactly 50 euros against true`],feedback:`The difference between > and >= shows up exactly at the limit 50. Compiling, or a value far above it, does not prove the business rule.`,code:`// Proposal under review: shipping should be free from 50 EUR.
System.Console.WriteLine(HasFreeShipping(50m));

bool HasFreeShipping(decimal total)
{
    return total > 50m; // Business-rule boundary error in the proposal.
}`,starter:`Check(49.99m, false);
Check(50m, true);
Check(50.01m, true);
System.Console.WriteLine("Review checks passed.");

bool HasFreeShipping(decimal total) { return total > 50m; }
void Check(decimal total, bool expected)
{
    if (HasFreeShipping(total) != expected)
        throw new System.Exception($"Wrong shipping rule for {total}");
}`,solution:`Check(49.99m, false);
Check(50m, true);
Check(50.01m, true);
System.Console.WriteLine("Review checks passed.");

bool HasFreeShipping(decimal total) { return total >= 50m; }
void Check(decimal total, bool expected)
{
    if (HasFreeShipping(total) != expected)
        throw new System.Exception($"Wrong shipping rule for {total}");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. The proposal is runnable but deliberately contains a business-rule error. The solution fixes it and checks three edge cases without a test package.`},"behavior-preserving-refactoring":{title:`Refactoring without changing rules`,body:`Refactoring changes the inner structure while the observable behavior stays the same. A good first step removes duplicate calculations and gives them a fitting name. Secure typical cases and limits with checks beforehand. Then move the existing rule, instead of inventing new special cases at the same time. That way it stays clear which change might have caused an error. Even a shorter solution is only better if it stays understandable and still meets the existing promises.`,why:`Small, secured structural improvements make later changes easier without accidental new rules.`,task:`Read the code as a review of a refactoring: Has the observable behavior changed? What stayed the same, and what is only structure? Check the three checks mentally.`,explanation:`The calculation (count * price) is the same, only named and centralized in Total. The outputs stay 6 and 12. The checks confirm known cases (2*3=6, 4*3=12) and an edge case (0*3=0). No new rule, no changed output: that is a refactoring.`,question:`Which change is a refactoring?`,choices:[`Moving an unchanged calculation into a named function`,`Introducing a new discount`,`Forbidding negative quantities for the first time`],feedback:`Refactoring changes structure, not behavior. New discounts or new prohibitions change business rules and are not pure refactorings.`,code:`decimal first = 2 * 3m;
decimal second = 4 * 3m;
System.Console.WriteLine(first);
System.Console.WriteLine(second);`,starter:`decimal first = Total(2, 3m);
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
        throw new System.Exception($"Expected {expected}, got {actual}");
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
        throw new System.Exception($"Expected {expected}, got {actual}");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Starting example with a duplicated price calculation. The solution additionally contains runnable console checks without packages.`},"debug-with-small-evidence":{title:`Finding errors with small examples`,body:`When hunting an error, a small counterexample helps more than many simultaneous changes. First note the expected and the actual result. Then follow the values at the key places, for example with temporary console output or a debugger in your development environment. In the example, the problem is not the display but integer division before the conversion. Fix the cause, check the original failing case again and add another case, so the fix stays easy to follow.`,why:`A reproducible failing case shortens the search and protects you from only hiding the visible symptom.`,task:`Read the code and find the cause of the error: What types do completed and total have? Where is the fractional part lost before the result becomes decimal? Predict what the faulty code produces.`,explanation:`completed and total are int. Without a conversion, completed / total would be an integer division: 1/2 gives 0, and only then would 0 be converted to decimal. The fractional part is already gone by then. (decimal)completed converts the left operand before the division, so decimal division is performed: 1m/2 = 0.5m, 3m/4 = 0.75m. The checks make the failing case visible.`,question:`Why is a decimal variable for the result not enough?`,choices:[`decimal cannot store fractions`,`The int division has already discarded the fractional part`,`WriteLine always rounds to zero`],feedback:`The expression on the right is evaluated first: int / int gives int (fractional part cut off). The type of the target variable no longer changes that evaluation.`,code:`int completed = 1;
int total = 2;
decimal ratio = completed / total;
System.Console.WriteLine(ratio); // Expected: 0.5; actual: 0.`,starter:`Check(0.5m, Ratio(1, 2));
Check(0.75m, Ratio(3, 4));
System.Console.WriteLine("Checks passed.");

decimal Ratio(int completed, int total)
{
    return (decimal)completed / total;
}
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Expected {expected}, got {actual}");
}`,solution:`Check(0.5m, Ratio(1, 2));
Check(0.75m, Ratio(3, 4));
System.Console.WriteLine("Checks passed.");

decimal Ratio(int completed, int total)
{
    return (decimal)completed / total;
}
void Check(decimal expected, decimal actual)
{
    if (expected != actual)
        throw new System.Exception($"Expected {expected}, got {actual}");
}`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. The deliberately faulty example compiles. The division happens as int before the result is assigned to decimal.`},"final-project-learning-planner":{title:`Final project: your study plan`,body:`To finish, build a small study plan made of several study units. Each unit has a title and a planned number of minutes. A list holds the entries, a separate function calculates the total duration and the outer flow shows the result. Also check the calculation with an empty list. Start with this manageable core before adding input or file storage. That way you combine data model, collection, function and check into a program whose behavior you can explain yourself.`,why:`A small finished project shows how the individual language features work together to solve a practical task.`,task:`Read the complete code as a small review: Where are the data model, calculation, output and checks? Follow how TotalMinutes builds the sum, and explain the result for the empty list.`,explanation:`Data model: record StudyUnit (Title, Minutes). Data: List<StudyUnit>. Calculation: TotalMinutes only sums and returns (no output). Output: foreach + WriteLine in the outer flow. Checks: Check compares expected and actual values. For the empty list, total starts at 0, the loop does not run, and return gives 0 - so Check(0, ...) passes.`,question:`What does TotalMinutes return for an empty list?`,choices:[`Because every empty list contains one entry with null`,`Because return is skipped for empty lists`,`Because total starts at 0 and no loop pass adds anything`],feedback:`The start value is 0. For an empty list there are no passes, so total stays 0 and is returned normally.`,code:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variables", 10),
    new StudyUnit("Functions", 20)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} minutes");
}

record StudyUnit(string Title, int Minutes);`,starter:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variables", 10),
    new StudyUnit("Functions", 20),
    new StudyUnit("Tests", 15)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} minutes");
}
int total = TotalMinutes(plan);
System.Console.WriteLine($"Total: {total} minutes");
Check(45, total);
Check(0, TotalMinutes(new List<StudyUnit>()));
System.Console.WriteLine("Checks passed.");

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
        throw new System.Exception($"Expected {expected}, got {actual}");
}

record StudyUnit(string Title, int Minutes);`,solution:`using System.Collections.Generic;

List<StudyUnit> plan = new List<StudyUnit>
{
    new StudyUnit("Variables", 10),
    new StudyUnit("Functions", 20),
    new StudyUnit("Tests", 15)
};
foreach (StudyUnit unit in plan)
{
    System.Console.WriteLine($"{unit.Title}: {unit.Minutes} minutes");
}
int total = TotalMinutes(plan);
System.Console.WriteLine($"Total: {total} minutes");
Check(45, total);
Check(0, TotalMinutes(new List<StudyUnit>()));
System.Console.WriteLine("Checks passed.");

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
        throw new System.Exception($"Expected {expected}, got {actual}");
}

record StudyUnit(string Title, int Minutes);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Complete local console app without additional packages or storage. The sample data uses only non-negative minutes.`}};export{t as lessons,e as tracks};