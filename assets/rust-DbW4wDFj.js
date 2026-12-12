var e={foundations:{title:`Starting Step by Step`,level:`Beginner`,description:`From small outputs, values and decisions to your first own functions.`},core:{title:`Understanding Rust Values`,level:`Core`,description:`Own and borrow text, use collections, and handle missing or failed results.`},runtime:{title:`Putting Programs Together`,level:`Practice`,description:`Your own data models, modules, tests and controlled input and output with the standard library.`},professional:{title:`Evolving with Care`,level:`Advanced`,description:`Shared capabilities, valid references, reviewed changes and a small final project.`}},t={"variable-ausgeben":{title:`One Name, One Output`,body:`A program is made of statements that the computer runs. Here, let stores a value under a name. The variable name then stands for the text Ada. Quotation marks mark text; the semicolon ends the statement. The line with println! is a ready-made output macro: it prints the stored text. The curly braces inside the quotation marks are a placeholder. At first you only replace the text and watch how the output changes.`,why:`Named values make information reusable, instead of typing the same text again everywhere.`,task:`Read the starter and predict which line is printed. Explain where the text comes from. Then change only the text in name and watch which output changes.`,explanation:`let name = "Ada" binds the name to the text Ada. The placeholder {} in println! is replaced by exactly this stored value. So the line Ada is printed; no new text is invented, a value is read. If you changed the name in the starter, only this one output line would change.`,question:`What does name stand for after the first statement in the example?`,choices:[`The stored text Ada`,`An output macro`,`The placeholder itself`],feedback:`let name = "Ada" connects the variable name with the text Ada.`,code:`fn main() {
    let name = "Ada";
    println!("{}", name);
}`,starter:`fn main() {
    let name = "Ada";
    println!("{}", name);
}`,solution:`fn main() {
    let name = "Ada";
    println!("{}", name); // Expected output: Ada
}`,codeNote:`fn main is the given starting frame of every program and is not yet a function learning goal of its own. println! is a ready-made output macro: the exclamation mark marks a macro, and the parentheses contain the text to print. The complete example goes into src/main.rs of a local Cargo project and runs with cargo run when Rust and Cargo are installed. It is not run automatically in the browser here.`},"zahlen-speichern":{title:`Working with Numbers`,body:`You write numbers without quotation marks. That is how Rust recognizes a numeric value instead of text. Whole numbers suit things like the number of books. Numbers with decimal places describe something like a temperature. In a program you use a dot for this, even if you would write a comma in German. Both values can be shown with the familiar output macro println!. We will calculate with them later; for now the goal is to get to know numbers as their own kind of value.`,why:`Quantities and measurements must be numbers so that a program can later calculate with them meaningfully.`,task:`Read the starter and name the values that fill the two placeholders. How can you tell that books is a whole number and temperature is a number with a decimal place?`,explanation:`Without quotation marks, Rust recognizes numeric values. 4 is a whole number, 21.5 a number with a decimal part (in German you would write 21,5). The placeholders are filled in the order of their arguments: first books, then temperature. No calculation happens here – both values are only read and turned into text.`,question:`How do you write a numeric value with a decimal place?`,choices:[`"19,5"`,`19.5`,`"19.5"`],feedback:`Without quotation marks and with a dot, this gives the numeric value 19.5.`,code:`fn main() {
    let books = 4;
    let temperature = 21.5;
    println!("{} books, {} degrees", books, temperature);
}`,starter:`fn main() {
    let books = 4;
    let temperature = 21.5;
    println!("{} books, {} degrees", books, temperature);
}`,solution:`fn main() {
    let books = 4;
    let temperature = 21.5;
    println!("{} books, {} degrees", books, temperature); // Expected output: 4 books, 21.5 degrees
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"text-speichern":{title:`Text as a Value`,body:`Text consists of characters and sits between double quotation marks. Spaces and umlauts are part of the content too. The quotation marks themselves do not appear in the output. You can store several texts under different names and show them separately. Choose names that describe the content, so you still understand the program later. A text like "12" looks like a number, but at first it is text and not a numeric value you can calculate with.`,why:`Greetings, place names and labels are typical information that programs process as text.`,task:`Follow the two println! lines in the starter. In what order do greeting and place appear, and why do the quotation marks not show up in the output?`,explanation:`Each println! call reads the value of its argument at the time of the call. The greeting comes first, then the place – the order of the lines in the source code decides the order of the output. The quotation marks only delimit the text in the program; its content is printed. Here too, "12" would be text, not a numeric value for a calculation.`,question:`Which expression is a text value?`,choices:[`12`,`19.5`,`"12"`],feedback:`The double quotation marks make "12" text.`,code:`fn main() {
    let place = "Cologne";
    let greeting = "Good morning";
    println!("{}", greeting);
    println!("{}", place);
}`,starter:`fn main() {
    let place = "Cologne";
    let greeting = "Good morning";
    println!("{}", greeting);
    println!("{}", place);
}`,solution:`fn main() {
    let place = "Cologne";
    let greeting = "Good morning";
    // First output line: Good morning
    // Second output line: Cologne
    println!("{}", greeting);
    println!("{}", place);
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"werte-veraendern":{title:`Changeable Variables with mut`,body:`A variable created with let may not get a new value by default. This protects you from accidental changes. If a value should change, you add mut right after let. Then you assign a new value with the equals sign. The name stays the same. Read the equals sign here as gets the value, not as a mathematical comparison. The second output therefore shows the current value and no longer the original one.`,why:`Scores, counters and current settings change while a program runs.`,task:`Read the starter and name the value each of the two outputs shows. Explain why the second line no longer shows 2.`,explanation:`mut allows the later assignment. Before the assignment, lives holds the value 2, afterwards the value 1. println! reads the current value each time – that is why the two lines differ. If lives had not been created with mut, the second assignment would be a compiler error. The equals sign assigns a value here; it does not compare.`,question:`What does mut allow?`,choices:[`Assigning a new value to a variable later`,`Automatically turning any number into text`,`An output without println!`],feedback:`mut marks a changeable variable. The type of the value stays the same.`,code:`fn main() {
    let mut points = 0;
    println!("{}", points);
    points = 10;
    println!("{}", points);
}`,starter:`fn main() {
    let mut lives = 2;
    println!("First output: {}", lives);
    lives = 1;
    println!("Second output: {}", lives);
}`,solution:`fn main() {
    let mut lives = 2;
    println!("First output: {}", lives); // 2
    lives = 1;
    println!("Second output: {}", lives); // 1
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"einfach-rechnen":{title:`Calculating with Values`,body:`You can calculate with numbers directly: plus adds, minus subtracts, a star multiplies and a slash divides. Variable names may stand in place of the numbers. Parentheses decide which part is calculated first. You can store the result under a new name again. Be careful with division of whole numbers: it gives a whole-number result without decimal places. For our first example we stay with a multiplication followed by a discount.`,why:`Total prices and remaining quantities can be calculated from a few starting values.`,task:`Follow the calculation in the starter step by step. What value does total hold, and why is it multiplied first and only then subtracted?`,explanation:`price and count are replaced by 8 and 3. Multiplication takes precedence over subtraction, so the result is 24 - 2 = 22. This value is stored under total and only turned into text in println!. Parentheses could change the order; without them the usual order of operations applies.`,question:`What value does 7 / 2 give with whole numbers?`,choices:[`3.5`,`3`,`4`],feedback:`Whole-number division drops the decimal part; here the result is 3.`,code:`fn main() {
    let price = 8;
    let count = 3;
    let total = price * count - 2;
    println!("{}", total);
}`,starter:`fn main() {
    let price = 8;
    let count = 3;
    let total = price * count - 2;
    println!("{}", total);
}`,solution:`fn main() {
    let price = 8;
    let count = 3;
    let total = price * count - 2; // 8 * 3 = 24; 24 - 2 = 22
    println!("{}", total); // Expected output: 22
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"ausgabe-formatieren":{title:`Joining Text with format!`,body:`With format! you build a new text from a text and several values. The curly braces are placeholders. Each placeholder is replaced by the next argument after the text, so the order matters. The exclamation mark marks a macro, as with println!. The resulting text belongs to you: you can store it under a name, print it later or keep using it. This turns several variables into one readable message for people, which you write in a single place.`,why:`Labeled messages make results understandable, because values and their meaning stand together.`,task:`Read the starter and explain how the value in message is built from name and points. What text does message hold after the format! line?`,explanation:`format! returns a finished text as a value; it is stored under message. The placeholders are filled from left to right with name and points, and the remaining words are fixed in the pattern. Unlike println!, format! prints nothing itself – only the next line puts the stored text on the screen.`,question:`Which value replaces the second placeholder in format!?`,choices:[`Always the first variable in the program`,`The text before the first comma`,`The second argument after the text`],feedback:`The arguments after the text are matched to the placeholders from left to right.`,code:`fn main() {
    let name = "Ada";
    let points = 12;
    let message = format!("{} has {} points.", name, points);
    println!("{}", message);
}`,starter:`fn main() {
    let name = "Ada";
    let points = 12;
    let message = format!("{} has {} points.", name, points);
    println!("{}", message);
}`,solution:`fn main() {
    let name = "Ada";
    let points = 12;
    let message = format!("{} has {} points.", name, points); // "Ada has 12 points."
    println!("{}", message);
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. println! uses the same placeholders as format!. The difference: format! returns the finished text as a value, while println! prints it immediately.`},"werte-vergleichen":{title:`True or False`,body:`Some questions have exactly two answers: true or false. Rust uses the values true and false for this; this kind of value is called bool. A comparison produces such a truth value. With >= you check, for example, whether a number is at least as large as another. For equality you use two equals signs. That separates the comparison from an assignment, which uses just one equals sign. First store the result in a variable and print it.`,why:`Comparisons are the basis for age limits, free seats and other decisions.`,task:`In the starter, follow how a truth value is produced from age. What value does adult hold, and why?`,explanation:`age >= 18 is a comparison that returns a bool value. With age = 18 the condition is met, so adult is true. If age were 17, the value would be false. Two equals signs check equality, a single one assigns a value – this difference decides here what kind of statement it is.`,question:`Which sign checks equality?`,choices:[`==`,`=`,`>=`],feedback:`== asks for equality; = assigns a value and >= checks for at least as large.`,code:`fn main() {
    let age = 18;
    let adult = age >= 18;
    println!("{}", adult);
}`,starter:`fn main() {
    let age = 18;
    let adult = age >= 18;
    println!("{}", adult);
}`,solution:`fn main() {
    let age = 18;
    let adult = age >= 18; // true
    println!("{}", adult); // Expected output: true
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"bedingung-if":{title:`Only Sometimes Do Something`,body:`With if you run statements only when a condition is true. After if comes a truth value or a comparison. The statements that belong to it sit in curly braces. If the condition is false, the program skips this block and carries on after it. Indent the lines in the block so the connection stays visible. Try one value above and one below the limit and compare the output each time.`,why:`A hint often should appear only when a particular situation has actually occurred.`,task:`Read the starter and decide beforehand which output lines appear with temperature = 30. Justify your answer using the condition.`,explanation:`30 >= 28 is true, so the if block runs and "Take water" appears. The last line is outside the block and runs regardless of the condition – so with 30 both lines appear. If temperature were 20, only "Check finished" would appear.`,question:`What happens when an if condition is false?`,choices:[`The whole program ends`,`The block that belongs to it is skipped`,`The block runs twice`],feedback:`Only the if block is skipped. The program then carries on.`,code:`fn main() {
    let temperature = 30;
    if temperature >= 28 {
        println!("Take water");
    }
    println!("Check finished");
}`,starter:`fn main() {
    let temperature = 30;
    if temperature >= 28 {
        println!("Take water");
    }
    println!("Check finished");
}`,solution:`fn main() {
    let temperature = 30;
    if temperature >= 28 { // true → block runs
        println!("Take water");
    }
    println!("Check finished"); // always runs
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"alternative-else":{title:`Offering an Alternative`,body:`An if can get an alternative with else. If the condition is true, the first block runs. Otherwise the second block after else runs. In this simple branch, exactly one of the two blocks is executed. else needs no extra condition, because it covers all remaining cases. Pay special attention to the boundary value of a comparison. Whether you use > or >= changes which path is chosen exactly at this boundary.`,why:`Programs often need two clear answers, such as available or sold out.`,task:`Follow the branch in the starter. Which block runs with seats = 0, and what changes with seats = 1? Explain the role of the boundary value.`,explanation:`With seats = 0 the condition is false, so the else block runs and "Fully booked" appears. With 1 the condition would be true and "Booking possible" would be the only output. Exactly one of the two blocks is executed. Whether you write > or >= matters only at the boundary – here 0 is clearly fully booked.`,question:`When does the else block run?`,choices:[`Additionally after every if block`,`Only for a number greater than zero`,`When the if condition is false`],feedback:`else is the alternative for the case where its condition evaluates to false.`,code:`fn main() {
    let seats = 0;
    if seats > 0 {
        println!("Booking possible");
    } else {
        println!("Fully booked");
    }
}`,starter:`fn main() {
    let seats = 0;
    if seats > 0 {
        println!("Booking possible");
    } else {
        println!("Fully booked");
    }
}`,solution:`fn main() {
    let seats = 0;
    if seats > 0 { // false → else runs
        println!("Booking possible");
    } else {
        println!("Fully booked"); // Expected output for 0
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"bedingungen-verbinden":{title:`Combining Several Rules`,body:`A decision often depends on several conditions. With && you require both conditions to be true. With || at least one true condition is enough. An exclamation mark in front of a truth value reverses it: true becomes false and the other way round. Use descriptive names for the individual rules before you combine them. That makes a decision easier to read. Parentheses help as well when several combinations come together; to begin with, a single combination is enough.`,why:`Access, discounts and warnings often depend on more than one requirement.`,task:`Evaluate the condition in the starter for has_ticket = true, is_open = true, and then for false/true. When does "Welcome" appear?`,explanation:`&& requires both sides to be true. With true/true the condition is met and "Welcome" appears. As soon as one side is false, the block is skipped; || would instead be satisfied by one true side. The best way to read such combinations is to evaluate each part of the condition on its own.`,question:`When is a && b true?`,choices:[`When a and b are both true`,`When only a is true`,`When both are false`],feedback:`&& means and: both requirements must be met.`,code:`fn main() {
    let has_ticket = true;
    let is_open = true;
    if has_ticket && is_open {
        println!("Welcome");
    }
}`,starter:`fn main() {
    let has_ticket = true;
    let is_open = true;
    if has_ticket && is_open {
        println!("Welcome");
    }
}`,solution:`fn main() {
    let has_ticket = true;
    let is_open = true;
    if has_ticket && is_open { // true && true = true
        println!("Welcome");
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"arrays-kennenlernen":{title:`Keeping Several Values Together`,body:`An array stores several values of the same kind in a fixed order. You write the values in square brackets and separate them with commas. With an index you access a single entry. Important: the first entry has index zero, the second index one. The length of an array is fixed. Access only existing positions; access outside the array is an error and can abort the program.`,why:`Small fixed collections such as weekdays or three measurements can be stored together clearly.`,task:`In the starter, count to find which values the two outputs show. Why is values[0] the first entry and values.len() equal to 3?`,explanation:`Counting starts at 0, so values[0] holds the value 12. .len() returns the fixed length of the array, here 3. The valid indexes are 0, 1 and 2; values[3] would be out of bounds and an error. The length does not change – unlike a Vec, which can grow.`,question:`Which index denotes the first element?`,choices:[`1`,`0`,`The length of the array`],feedback:`Arrays start at index 0. With three entries, 0, 1 and 2 are valid.`,code:`fn main() {
    let values = [12, 15, 18];
    println!("First value: {}", values[0]);
    println!("Count: {}", values.len());
}`,starter:`fn main() {
    let values = [12, 15, 18];
    println!("First value: {}", values[0]);
    println!("Count: {}", values.len());
}`,solution:`fn main() {
    let values = [12, 15, 18];
    println!("First value: {}", values[0]); // 12, not 15
    println!("Count: {}", values.len()); // 3
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. .len() is a ready-made query for the number of elements.`},"for-wiederholen":{title:`Going Through All Entries`,body:`A for loop runs the same block for several values one after another. After for comes a freely chosen name for the current value, after in the collection. On each pass, this name receives the next entry. So you do not have to write the output separately for each index. For number sequences there are also ranges: 1..4 gives one, two and three, but not four. Start with a small array and follow the passes by hand.`,why:`Lists can be processed completely with a single statement, instead of multiplying code.`,task:`Follow the loop in the starter and name the three output lines in order. Which values does name take on in the individual passes?`,explanation:`On each pass, name receives the next entry of the array: first Ada, then Mira, then Sam. There are exactly three passes because the array has three elements. A range loop like 1..4 would instead give 1, 2 and 3 – the upper bound is excluded.`,question:`Which numbers does 2..5 give?`,choices:[`2, 3, 4, 5`,`3, 4, 5`,`2, 3, 4`],feedback:`The start is included, the upper bound is not: 2, 3 and 4.`,code:`fn main() {
    let names = ["Ada", "Mira", "Sam"];
    for name in names {
        println!("Hello {}", name);
    }
}`,starter:`fn main() {
    let names = ["Ada", "Mira", "Sam"];
    for name in names {
        println!("Hello {}", name);
    }
}`,solution:`fn main() {
    let names = ["Ada", "Mira", "Sam"];
    for name in names { // Ada, then Mira, then Sam
        println!("Hello {}", name);
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"eigene-funktion":{title:`Your Own Function`,body:`So far, fn main was just your given starting frame. Now you define another function yourself for the first time. A function bundles statements under a name. Its definition begins with fn, followed by the name, round parentheses and the block. It runs only when you call it with its name and round parentheses. main stays the entry point of the program and can call your function several times. This gives a recurring task a clear, understandable name.`,why:`Recurring steps can be written once and used reliably in several places.`,task:`Read the starter and count how often the block in greet is executed. Explain what would happen if the call in main were missing.`,explanation:`The definition determines what the function does but does not run it itself. Only the two calls in main make the block run twice. If one call were missing, "Welcome" would appear only once; with no call at all, not at all. main stays the entry point, even though the function is written above it.`,question:`What makes the self-defined function greet run?`,choices:[`The call greet()`,`Its definition alone`,`The file name`],feedback:`A function runs through its call; the definition alone does not start it. In the starter the call appears twice.`,code:`fn greet() {
    println!("Welcome");
}

fn main() {
    greet();
    greet();
}`,starter:`fn greet() {
    println!("Welcome");
}

fn main() {
    greet();
    greet();
}`,solution:`fn greet() {
    println!("Welcome");
}

fn main() {
    greet(); // first run
    greet(); // second run → "Welcome" appears twice
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. Your own function sits outside main in the same file.`},"parameter-rueckgabe":{title:`Values In and Out`,body:`A function can take in values and return a result. The inputs are called parameters and sit in the round parentheses. Rust requires a type here: i32 means a signed whole number. After an arrow comes the type of the result. The last expression in the function block is returned as the result, without a semicolon. At the call you plug in concrete values. So the calculation stays the same while you can use it with different inputs.`,why:`A calculation can be named and reused independently of concrete starting values.`,task:`Follow the values in the starter: What value does result get, and why is exactly this printed? Explain the missing semicolon.`,explanation:`In the call double(4), the parameter number is set to 4. The last expression number * 2 gives 8 and is returned as the result without a semicolon; result stores this 8. With a semicolon, the block would be a statement with no return value and would not match the declared -> i32.`,question:`Which line returns the last expression in double?`,choices:[`number * 2;`,`number * 2`,`println!("{}", number * 2);`],feedback:`Without a semicolon, number * 2 gives the value of the function block.`,code:`fn double(number: i32) -> i32 {
    number * 2
}

fn main() {
    let result = double(4);
    println!("{}", result);
}`,starter:`fn double(number: i32) -> i32 {
    number * 2
}

fn main() {
    let result = double(4);
    println!("{}", result);
}`,solution:`fn double(number: i32) -> i32 {
    number * 2
}

fn main() {
    let result = double(4); // number = 4 → 8
    println!("{}", result); // Expected output: 8
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. i32 is the number type for the parameter and return value here.`},"string-und-textsicht":{title:`String and &str`,body:`The texts in quotation marks you have used so far can be used as &str: a borrowed view of text. A String, by contrast, owns its text memory and can grow. String::from creates such a value from a text. With push_str you append more text; for that the variable must be changeable. Both forms can be printed. You do not need to know all the memory rules yet: for now, just tell apart an own, extendable text from a view of existing text.`,why:`Composed messages often need a String, while functions often only need to read text.`,task:`Read the starter and tell the three values apart: What is greeting, what does String::from create, and what content does message have after push_str? Why is mut needed?`,explanation:`greeting is a borrowed view of the fixed text "Hello". String::from(greeting) creates an own, extendable String from it. push_str changes exactly this String and appends ", Ada" – that is why message must be created with mut. The &str stays unchanged; it only points to the original text.`,question:`Which text form owns an extendable text memory?`,choices:[`bool`,`&str`,`String`],feedback:`String owns its text. &str is a borrowed view of text.`,code:`fn main() {
    let greeting: &str = "Hello";
    let mut message = String::from(greeting);
    message.push_str(", Ada");
    println!("{}", message);
}`,starter:`fn main() {
    let greeting: &str = "Hello";
    let mut message = String::from(greeting);
    message.push_str(", Ada");
    println!("{}", message);
}`,solution:`fn main() {
    let greeting: &str = "Hello"; // borrowed view
    let mut message = String::from(greeting); // own String
    message.push_str(", Ada"); // message = "Hello, Ada"
    println!("{}", message);
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. String and its methods come from the standard library; no extra package is needed.`},"ownership-weitergeben":{title:`One Value, One Owner`,body:`Rust assigns an owner to a String. When you assign it to another variable, ownership normally moves there. This is called a move. The old name may no longer access the moved String afterwards. As soon as the new owner leaves its scope, the memory is freed automatically. So you need no cleanup statement of your own. Simple numbers behave differently: they are copied in such assignments. For now, deliberately look only at the String.`,why:`Clear ownership prevents several parts of a program from accidentally freeing the same memory or using it after it is invalid.`,task:`Follow the ownership in the starter. Who owns the String before and after the assignment, and why is the output through archive valid? What would happen if you printed original instead?`,explanation:`let archive = original moves the ownership of the String. Afterwards, archive is the only valid name for this memory. Printing through original would be a compiler error, because Rust does not let the same value be owned twice. With simple numbers it would copy; with a String it does not do so automatically. At the end of main, archive frees the memory without you writing anything.`,question:`What happens with let archive = original for a String?`,choices:[`Ownership is moved to archive`,`Both names automatically own independent copies`,`The text is deleted immediately`],feedback:`The assignment moves the String; an independent copy is not created automatically.`,code:`fn main() {
    let original = String::from("Note");
    let archive = original;
    println!("{}", archive);
}`,starter:`fn main() {
    let original = String::from("Note");
    let archive = original;
    println!("{}", archive);
}`,solution:`fn main() {
    let original = String::from("Note");
    let archive = original; // move: archive becomes the owner
    println!("{}", archive); // "Note"; original is no longer valid
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. Accessing original after the move would be a compiler error and is therefore not part of the runnable example.`},"ownership-funktion-kopie":{title:`Ownership in a Function Call`,body:`A function can also take ownership of a String. That happens when its parameter has the type String and you pass in an existing String. The function may edit the value and then return it. The caller can store this result under a name. Sometimes you need two independent texts instead. Then clone explicitly makes a copy. Copying costs extra memory and work; use it deliberately and not as an automatic answer to every error message.`,why:`You can tell whether a function consumes a value or gives you back an edited one.`,task:`Read the starter and follow the String's path: Who owns text before the call, who inside the function, and what does done store? Explain when clone would be needed instead of a move.`,explanation:`The parameter of type String takes over ownership; using text in main afterwards would be an error. mut on the parameter allows push_str. The last line text without a semicolon returns the changed String, which done stores. If you also need the original text, original.clone() is the explicit copy – then both names own independent Strings.`,question:`When does clone make sense here?`,choices:[`At every function call without exception`,`When both the original and the edited copy are needed`,`So that a String becomes a number`],feedback:`A copy fits when two independent values are really needed.`,code:`fn mark(mut text: String) -> String {
    text.push_str("!");
    text
}

fn main() {
    let text = String::from("Hello");
    let done = mark(text);
    println!("{}", done);
}`,starter:`fn mark(mut text: String) -> String {
    text.push_str("!");
    text
}

fn main() {
    let text = String::from("Hello");
    let done = mark(text);
    println!("{}", done);
}`,solution:`fn mark(mut text: String) -> String {
    text.push_str("!"); // changes the String it took over
    text // returns it
}

fn main() {
    let text = String::from("Hello");
    let done = mark(text); // ownership moves into the function
    println!("{}", done); // "Hello!"
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. mut on the parameter lets the function change the String it took over.`},"text-ausleihen":{title:`Reading Without Changing Ownership`,body:`When a function only needs to read a text, it does not have to own it. It can borrow a reference. A parameter of type &str takes a borrowed view of text. With & in front of a String, you lend its text for the duration of the call. Afterwards the original String is still usable. Such immutable borrows may exist at the same time, as long as the text is not changed meanwhile. Rust checks these rules at compile time, before your program even starts.`,why:`Reading functions can use existing texts without causing unnecessary copies or ownership changes.`,task:`Read the starter and explain why title may still be printed after the call to show. What does the parameter &str mean, and what does &title mean at the call?`,explanation:`text: &str is a borrowed text view; the function takes no ownership. With &title, the String is only lent for the duration of the call. Afterwards it still belongs to title, so the second output is valid. Rust checks these rules at compile time ��� a simultaneous mutable borrow of the same value would not be allowed.`,question:`What does the parameter text: &str mean here?`,choices:[`The function deletes the text`,`The function always gets a new copy`,`The function borrows a text view for reading`],feedback:`&str allows read access here without transferring ownership of the String.`,code:`fn show(text: &str) {
    println!("{}", text);
}

fn main() {
    let title = String::from("Learning Rust");
    show(&title);
    println!("Still here: {}", title);
}`,starter:`fn show(text: &str) {
    println!("{}", text);
}

fn main() {
    let title = String::from("Learning Rust");
    show(&title);
    println!("Still here: {}", title);
}`,solution:`fn show(text: &str) {
    println!("{}", text); // read only
}

fn main() {
    let title = String::from("Learning Rust");
    show(&title); // borrow, no change of ownership
    println!("Still here: {}", title); // title stays valid
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. Rust converts &String into a &str text view appropriately at the call.`},"veraenderbar-ausleihen":{title:`Changing Borrowed Values`,body:`A function can also change an existing value without taking it over. For that it receives a mutable reference, here &mut String. At the call you write &mut as well; the original variable must be created with mut. While this mutable borrow is actively in use, no competing borrow of the same value may be used. This prevents contradictory accesses. After the call you can use the String yourself again and see the change directly in the original value.`,why:`Helper functions can edit existing data in a targeted way, without copying new values back and forth.`,task:`In the starter, follow which borrow changes the String. Why are both mut on greeting and &mut at the call needed, and what is in greeting afterwards?`,explanation:`&mut String is a mutable borrow; greeting must be created with mut for it. While the borrow is active, no second borrow of the same value may be used – this prevents contradictory accesses. push_str changes the original String directly, without returning a new value. After the call, greeting holds "Hello!".`,question:`Which way of passing allows the function to change the original String?`,choices:[`&mut greeting`,`&greeting`,`greeting.clone()`],feedback:`&mut greeting lends the existing String exclusively for changing.`,code:`fn emphasize(text: &mut String) {
    text.push_str("!");
}

fn main() {
    let mut greeting = String::from("Hello");
    emphasize(&mut greeting);
    println!("{}", greeting);
}`,starter:`fn emphasize(text: &mut String) {
    text.push_str("!");
}

fn main() {
    let mut greeting = String::from("Hello");
    emphasize(&mut greeting);
    println!("{}", greeting);
}`,solution:`fn emphasize(text: &mut String) {
    text.push_str("!"); // changes the borrowed String
}

fn main() {
    let mut greeting = String::from("Hello");
    emphasize(&mut greeting); // exclusive, mutable borrow
    println!("{}", greeting); // "Hello!"
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"vec-wachsen-lassen":{title:`Growing Lists with Vec`,body:`An array has a fixed length; a Vec, by contrast, can grow. With vec! you conveniently create a list from starting values. push adds an entry at the end, if the variable is changeable. All elements have the same type. A loop over &list borrows the collection instead of consuming it. So afterwards you can still query its length or add more entries. Start with a short shopping list and extend it by one entry.`,why:`Shopping lists and collected measurements usually have no number of entries fixed in advance.`,task:`In the starter, count the outputs and explain why "Count: 3" appears at the end. What does &list in the loop do compared with list?`,explanation:`vec! starts with two entries, push adds Apples – so the Vec grows to three. The loop over &list only borrows the collection; a loop over list would consume it. That is why list.len() can still be called afterwards and returns 3. All elements have the same type, here &str.`,question:`What distinguishes a Vec from an array here?`,choices:[`A Vec may contain only texts`,`A Vec can change its length`,`A Vec starts at index 1`],feedback:`A Vec can grow through push; the length of an array is fixed.`,code:`fn main() {
    let mut list = vec!["Bread", "Milk"];
    list.push("Apples");
    for entry in &list {
        println!("{}", entry);
    }
    println!("Count: {}", list.len());
}`,starter:`fn main() {
    let mut list = vec!["Bread", "Milk"];
    list.push("Apples");
    for entry in &list {
        println!("{}", entry);
    }
    println!("Count: {}", list.len());
}`,solution:`fn main() {
    let mut list = vec!["Bread", "Milk"];
    list.push("Apples"); // list grows to three entries
    for entry in &list { // only borrowed
        println!("{}", entry); // Bread / Milk / Apples
    }
    println!("Count: {}", list.len()); // 3
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. vec! is a ready-made creation helper from the standard library.`},"option-fehlende-werte":{title:`A Value Can Be Missing`,body:`Not every search finds a value. Rust describes this explicitly with Option: Some holds an existing value, None means no value. The get method of a list returns such an Option, instead of aborting directly on an invalid index. With match you tell the two cases apart. Each branch describes what should happen for its pattern. In the Some branch, the found value gets a name. This way you must also deliberately handle the missing case.`,why:`Empty lists and missing search results become expected situations instead of surprising program crashes.`,task:`Read the starter and decide which match branch runs. What value does names.get(1) return, and why is the None branch important here?`,explanation:`The list has exactly one entry at index 0. get(1) finds nothing and returns None – the program does not abort. match forces you to handle both cases: Some(name) for an existing value, None for its absence. With get(0), name would get the value Ada and the first branch would run.`,question:`What does None stand for?`,choices:[`An empty string as an existing value`,`The number zero`,`The absence of a value`],feedback:`None holds no value; an existing empty text would be Some("") instead.`,code:`fn main() {
    let names = vec!["Ada"];
    match names.get(1) {
        Some(name) => println!("Found: {}", name),
        None => println!("No entry"),
    }
}`,starter:`fn main() {
    let names = vec!["Ada"];
    match names.get(1) {
        Some(name) => println!("Found: {}", name),
        None => println!("No entry"),
    }
}`,solution:`fn main() {
    let names = vec!["Ada"];
    match names.get(1) { // None: there is only index 0
        Some(name) => println!("Found: {}", name),
        None => println!("No entry"), // Expected output
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. In match, => separates the pattern from its action.`},"result-fehler-behandeln":{title:`Success or Error`,body:`Some operations can fail and give a reason for it. Result distinguishes Ok for success and Err for an error. When converting text into a number, a letter can get in the way. The notation parse::<i32>() specifies which kind of number should result. With match you handle success and error separately. Unlike with Option, it matters here not only that a value is missing, but that an operation failed and why.`,why:`Invalid inputs can be reported clearly, instead of letting a program crash with unwrap.`,task:`In the starter, follow which value parse::<i32>() returns and which branch runs. How does Result differ from Option here?`,explanation:`For "12", parse::<i32>() returns an Ok with the value 12; the Ok branch calculates 12 * 2 and shows 24. For "twelve", the value would be an Err with a ParseIntError, which the second branch could print. Unlike Option, Result carries a cause in the error case – that is why it suits operations that can fail.`,question:`Which variants belong to Result?`,choices:[`Ok and Err`,`Some and None`,`true and false`],feedback:`Result describes success with Ok and an error with Err.`,code:`fn main() {
    let input = "12";
    match input.parse::<i32>() {
        Ok(number) => println!("Double: {}", number * 2),
        Err(error) => println!("Not a valid number: {}", error),
    }
}`,starter:`fn main() {
    let input = "12";
    match input.parse::<i32>() {
        Ok(number) => println!("Double: {}", number * 2),
        Err(error) => println!("Not a valid number: {}", error),
    }
}`,solution:`fn main() {
    let input = "12";
    match input.parse::<i32>() { // Ok(12)
        Ok(number) => println!("Double: {}", number * 2), // 24
        Err(error) => println!("Not a valid number: {}", error),
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. The type selection between ::< and > is used here only for the ready-made parse method.`},"struct-daten-gruppieren":{title:`Data That Belongs Together`,body:`A struct describes your own data type with named fields. Instead of managing a title and a number of minutes loosely side by side, you combine them as a task. The definition contains the field names and their types. When you create a concrete value, you give the field values. With a dot you then access a field. The type name usually starts with a capital letter. Such a model makes visible which pieces of information belong together in one thing.`,why:`Named fields prevent mix-ups and keep the information of a real-world thing together.`,task:`Read the starter and name the fields of the struct with their types. What values does task hold, and how do you access the minutes field?`,explanation:`The struct describes the type Task with the fields title: String and minutes: u32. The concrete value task holds "Reading" and 15. With task.title and task.minutes you read the fields; the dot connects the value with the field name. A wrong field name would be a compiler error – that is exactly what makes the model robust.`,question:`How do you read the field minutes of a variable task?`,choices:[`task[ minutes ]`,`task.minutes`,`minutes::task`],feedback:`The dot connects the concrete value with its field name.`,code:`struct Task {
    title: String,
    minutes: u32,
}

fn main() {
    let task = Task {
        title: String::from("Reading"),
        minutes: 15,
    };
    println!("{}: {} minutes", task.title, task.minutes);
}`,starter:`struct Task {
    title: String,
    minutes: u32,
}

fn main() {
    let task = Task {
        title: String::from("Reading"),
        minutes: 15,
    };
    println!("{}: {} minutes", task.title, task.minutes);
}`,solution:`struct Task {
    title: String,
    minutes: u32,
}

fn main() {
    let task = Task {
        title: String::from("Reading"),
        minutes: 15,
    };
    println!("{}: {} minutes", task.title, task.minutes); // Reading: 15 minutes
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. u32 is a whole number without a negative sign.`},"enum-zustaende":{title:`Clear States`,body:`An enum describes several possible variants of a value. A task can, for example, be open or done. Unlike arbitrary text, this type allows only the explicitly defined variants. With match you handle every possibility. If you add another variant later, the compiler points out incomplete case distinctions. Option and Result from the previous lessons follow the same basic idea. To start, you now define your own state with exactly two simple variants.`,why:`A limited set of valid states prevents typos and unclear combinations of several bool values.`,task:`Follow the loop in the starter. Which variants does status take, and which output belongs to which? Why does the compiler report something if a variant is missing?`,explanation:`The array contains exactly the two defined variants. On each pass, status holds one of them and the matching branch runs: Open → "Still to do", Done → "Finished". If you added a third variant but did not extend the match, the compiler would report an incomplete case. That is the advantage over a freely typed status text.`,question:`What advantage does this enum have over a freely typed status text?`,choices:[`It automatically saves files`,`It prevents every kind of program error`,`It limits the value to defined variants`],feedback:`The type allows only its defined variants; arbitrary spellings are not valid status values.`,code:`enum Status {
    Open,
    Done,
}

fn main() {
    let states = [Status::Open, Status::Done];
    for status in states {
        match status {
            Status::Open => println!("Still to do"),
            Status::Done => println!("Finished"),
        }
    }
}`,starter:`enum Status {
    Open,
    Done,
}

fn main() {
    let states = [Status::Open, Status::Done];
    for status in states {
        match status {
            Status::Open => println!("Still to do"),
            Status::Done => println!("Finished"),
        }
    }
}`,solution:`enum Status {
    Open,
    Done,
}

fn main() {
    let states = [Status::Open, Status::Done];
    for status in states { // Open, then Done
        match status {
            Status::Open => println!("Still to do"),
            Status::Done => println!("Finished"),
        }
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here.`},"impl-methoden":{title:`Behavior Next to the Data`,body:`With an impl block you define behavior for your own type. A method is a function that you call on a concrete value. Its first parameter describes the access to this value: &self reads it as a borrow, &mut self may change it. Inside the method, self means the current value. You already know the dot call from push_str. Now you build a small method yourself that increases a counter and bundles that change in one place.`,why:`Rules for a data type stay close to its fields and do not have to be written again everywhere.`,task:`Read the starter and follow the call counter.increase(). What is changed through &mut self, and what value does counter.value have afterwards? Why is the variable created with mut?`,explanation:`self stands for the concrete Counter the method is called on. &mut self is a mutable borrow of this value, so the method may write self.value += 1. The call changes the original – afterwards value is 1. Without mut on counter, the mutable borrow would not be allowed.`,question:`Which parameter allows a change to the current value?`,choices:[`&mut self`,`&self`,`No parameter`],feedback:`&mut self stands for a mutable borrow of the value the method is called on.`,code:`struct Counter { value: u32 }

impl Counter {
    fn increase(&mut self) {
        self.value += 1;
    }
}

fn main() {
    let mut counter = Counter { value: 0 };
    counter.increase();
    println!("{}", counter.value);
}`,starter:`struct Counter { value: u32 }

impl Counter {
    fn increase(&mut self) {
        self.value += 1;
    }
}

fn main() {
    let mut counter = Counter { value: 0 };
    counter.increase();
    println!("{}", counter.value);
}`,solution:`struct Counter { value: u32 }

impl Counter {
    fn increase(&mut self) {
        self.value += 1; // 0 → 1
    }
}

fn main() {
    let mut counter = Counter { value: 0 };
    counter.increase(); // changes the original
    println!("{}", counter.value); // 1
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. += 1 is the short form for adding 1 followed by an assignment.`},"module-grenzen":{title:`Organizing Code into Modules`,body:`A module groups related code under one name. You create it with mod; inside this area there can be functions. By default, the details of a module stay hidden from the outside. pub makes a chosen function accessible. The call uses the module name and two colons. This lets you offer a small public interface and keep helper functions internal. To begin with, everything is in one file; larger projects can later spread modules across their own files.`,why:`Modules create clear responsibilities and limit which details other parts of the program need to know.`,task:`Read the starter and explain the call prices::total(4, 3). What does pub do, and what would happen without this word? What value does the call return?`,explanation:`The inline module prices bundles the function. pub makes total visible outside the module; the double colon is the path for the call. Without pub, the call from main would be a compiler error even though the function exists. main sees only the public interface, not the internal calculation – which gives 12.`,question:`What does pub do for this function?`,choices:[`It runs it automatically`,`It makes it accessible outside its module`,`It copies it into main`],feedback:`pub makes the function visible; it is still called explicitly through its path.`,code:`mod prices {
    pub fn total(single: i32, count: i32) -> i32 {
        single * count
    }
}

fn main() {
    println!("{}", prices::total(4, 3));
}`,starter:`mod prices {
    pub fn total(single: i32, count: i32) -> i32 {
        single * count
    }
}

fn main() {
    println!("{}", prices::total(4, 3));
}`,solution:`mod prices {
    pub fn total(single: i32, count: i32) -> i32 {
        single * count
    }
}

fn main() {
    println!("{}", prices::total(4, 3)); // 4 * 3 = 12
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. The inline module needs no additional file. With mod prices; Rust would expect a module file instead.`},"cargo-tests":{title:`Checking Behavior with Tests`,body:`Cargo manages Rust projects and also runs tests. A function marked #[test] is run during a test run. With assert_eq! you compare an actual result with the expected value. If the two differ, the test fails. The test thus documents a concrete expectation, not just an example output. A module marked #[cfg(test)] belongs only to the test setup. Check the boundaries of your rules in particular, such as exactly the score from which a check should count as passed.`,why:`Automatic checks catch unintended changes in behavior faster than repeated manual trying.`,task:`Read the starter and predict whether the check would pass. Which two expectations does the test record, and why is exactly the value 10 decisive?`,explanation:`passed(10) returns true, passed(9) false – both assert_eq! checks hold. The test records the boundary: if someone replaced >= with >, exactly the check with 10 would fail. A test makes an expectation verifiable instead of just printing an example; use super brings the function in from the parent module.`,question:`Which command runs the functions marked with #[test]?`,choices:[`cargo new`,`cargo run`,`cargo test`],feedback:`cargo test builds the test run and executes the marked tests.`,code:`fn passed(points: u32) -> bool {
    points >= 10
}

fn main() {
    println!("{}", passed(10));
}

#[cfg(test)]
mod tests {
    use super::passed;

    #[test]
    fn boundary_counts() {
        assert_eq!(passed(10), true);
        assert_eq!(passed(9), false);
    }
}`,starter:`fn passed(points: u32) -> bool {
    points >= 10
}

fn main() {
    println!("{}", passed(10));
}

#[cfg(test)]
mod tests {
    use super::passed;

    #[test]
    fn boundary_counts() {
        assert_eq!(passed(10), true);
        assert_eq!(passed(9), false);
    }
}`,solution:`fn passed(points: u32) -> bool {
    points >= 10
}

fn main() {
    println!("{}", passed(10));
}

#[cfg(test)]
mod tests {
    use super::passed;

    #[test]
    fn boundary_counts() {
        assert_eq!(passed(10), true); // boundary included
        assert_eq!(passed(9), false); // just below
    }
}`,codeNote:`The whole file is src/main.rs. Create a project locally with cargo new learning-project, change into it and replace its main.rs. cargo run starts main; cargo test runs the tests. Rust and Cargo are required; nothing runs automatically in the browser.`},"eingaben-validieren":{title:`Checking Input at the Boundary`,body:`External input is at first text and can contain spaces or invalid characters. So separate the conversion from the later processing. trim removes outer spaces from the borrowed text view. Then parse tries to produce a matching numeric value. An additional rule can reject numbers that are invalid for the domain, even though the conversion technically worked. Our function returns the allowed count on success and otherwise an understandable error text. This keeps the calling code easy to follow.`,why:`A clear input boundary prevents invalid data from being processed deep inside the program.`,task:`In the starter, follow the path of the input " 3 ": Which branch runs and why? Explain the difference between trim, parse and the domain rule.`,explanation:`trim removes the outer spaces, parse produces the number 3 from it. The addition if number > 0 checks the domain rule; both hold, so the result is Ok(3). With "0" the conversion would succeed but the rule would be violated – then the second branch would run. With "x", parse already fails. {:?} makes the Result value visible for inspection.`,question:`Why is a successful parse alone not always enough?`,choices:[`A readable number can violate the domain rule`,`parse never returns numbers`,`trim turns every number into zero`],feedback:`Technical conversion and domain validity are different checks.`,code:`fn count(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() {
        Ok(number) if number > 0 => Ok(number),
        Ok(_) => Err("Count must be positive"),
        Err(_) => Err("Please enter a positive whole number"),
    }
}

fn main() {
    println!("{:?}", count(" 3 "));
}`,starter:`fn count(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() {
        Ok(number) if number > 0 => Ok(number),
        Ok(_) => Err("Count must be positive"),
        Err(_) => Err("Please enter a positive whole number"),
    }
}

fn main() {
    println!("{:?}", count(" 3 "));
}`,solution:`fn count(text: &str) -> Result<u32, &str> {
    match text.trim().parse::<u32>() { // " 3 " → "3" → Ok(3)
        Ok(number) if number > 0 => Ok(number), // 3 > 0 → Ok(3)
        Ok(_) => Err("Count must be positive"),
        Err(_) => Err("Please enter a positive whole number"),
    }
}

fn main() {
    println!("{:?}", count(" 3 ")); // Ok(3)
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. The input is hard-coded here, not a terminal query. {:?} shows the Result for inspection; if in the match branch is an additional condition.`},"datei-lesen":{title:`Reading a File with Control`,body:`So far all values lived directly in the program. With std::fs you can read text from a file. read_to_string returns a String on success and an error if, for example, the file is missing or its content is not valid UTF-8 text. Handle both cases with match. Relative paths refer to the current working directory of the started program. So using it also requires a clear explanation of where the file should be and how the program is started.`,why:`Programs can read existing notes or configuration data and report missing files clearly.`,task:`Read the starter and explain the two branches. What decides which one runs, and why is the Err branch still needed even if the file is usually there?`,explanation:`fs::read_to_string returns a Result<String, io::Error>. With an existing, valid file, Ok runs and the content appears; otherwise Err runs and eprintln! reports the reason. The path note.txt is read from the current working directory, not from the source code folder. The error branch is no formality: a missing or invalidly encoded file is a perfectly normal case.`,question:`What does the relative path note.txt refer to?`,choices:[`Always the src folder`,`The current working directory of the program`,`Always the Downloads folder`],feedback:`Relative file paths are resolved from the working directory, not automatically from the source code folder.`,code:`use std::fs;

fn main() {
    match fs::read_to_string("note.txt") {
        Ok(text) => println!("{}", text),
        Err(error) => eprintln!("File not readable: {}", error),
    }
}`,starter:`use std::fs;

fn main() {
    match fs::read_to_string("note.txt") {
        Ok(text) => println!("{}", text),
        Err(error) => eprintln!("File not readable: {}", error),
    }
}`,solution:`use std::fs;

fn main() {
    match fs::read_to_string("note.txt") {
        Ok(text) => println!("{}", text), // content of the file
        Err(error) => eprintln!("File not readable: {}", error), // e.g. it is missing
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. For the success case, create note.txt in the project folder and run cargo run there. Without the file, the example shows the error case. eprintln! writes to the error output.`},"fehler-weiterreichen":{title:`Passing Errors On with ?`,body:`A helper function does not always have to print an error itself. It can pass it on to its caller. On Ok, the ? operator takes out the contained value, and on Err it ends the current function with a matching error. For that the function needs a suitable Result return type. The outer place then decides on the message. This keeps the actual processing readable, while responsibility for user output sits in one clearly recognizable place.`,why:`Several error-prone steps can be combined without mixing output logic into every function.`,task:`In the starter, follow what ? does on a read error and what happens on success. Who decides on the message, and what does lines().next().unwrap_or("") return?`,explanation:`On Ok(text), ? takes out the String and the function carries on. On Err, ? ends first_line immediately and passes the error to main – that is where the message is produced. lines().next() returns the first line as an Option; unwrap_or("") replaces its absence with an empty text. So the helper function mixes no output into the processing.`,question:`What does ? do on an Err in this example?`,choices:[`It ignores the error`,`It automatically retries the file access`,`It returns the error from the current function`],feedback:`? passes the error on. A retry or output does not happen automatically.`,code:`use std::{fs, io};

fn first_line(path: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(path)?;
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match first_line("note.txt") {
        Ok(line) => println!("{}", line),
        Err(error) => eprintln!("Reading failed: {}", error),
    }
}`,starter:`use std::{fs, io};

fn first_line(path: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(path)?;
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match first_line("note.txt") {
        Ok(line) => println!("{}", line),
        Err(error) => eprintln!("Reading failed: {}", error),
    }
}`,solution:`use std::{fs, io};

fn first_line(path: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(path)?; // on Err: return immediately
    Ok(text.lines().next().unwrap_or("").to_string())
}

fn main() {
    match first_line("note.txt") { // Ok(line) or Err(error)
        Ok(line) => println!("{}", line),
        Err(error) => eprintln!("Reading failed: {}", error),
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. note.txt is read relative to the working directory. lines().next() returns the first line as an Option; unwrap_or("") uses a safe fallback value for an empty file.`},"traits-generische-grenzen":{title:`Describing Shared Capabilities`,body:`A trait describes a capability that different types can provide. Its method signatures form an agreement. With impl TraitName for TypeName you fulfill this agreement for a concrete type. A generic function uses a type placeholder like T and can require the needed capability with T: TraitName. This keeps the function flexible without allowing arbitrary unknown operations. Start with a single method and one concrete type before introducing further abstractions for possible future cases.`,why:`Shared behavior can be reused without hard-wiring concrete data types everywhere.`,task:`Read the starter and explain how greet gets to the method name. What does T: Named promise, and why is &self.name enough as a return?`,explanation:`The trait bound T: Named promises that the passed type offers a method name(&self) -> &str. This lets the generic function call value.name() without knowing the concrete type. The implementation for Person returns &self.name – a borrowed view whose validity depends on self. A type without this method would be a compiler error.`,question:`What does T: Named require?`,choices:[`The type used must implement Named`,`T must always be a String`,`Every value is copied automatically`],feedback:`The trait bound guarantees the generic function that it may call name.`,code:`trait Named {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Named for Person {
    fn name(&self) -> &str { &self.name }
}

fn greet<T: Named>(value: &T) {
    println!("Hello {}", value.name());
}

fn main() {
    let person = Person { name: String::from("Ada") };
    greet(&person);
}`,starter:`trait Named {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Named for Person {
    fn name(&self) -> &str { &self.name }
}

fn greet<T: Named>(value: &T) {
    println!("Hello {}", value.name());
}

fn main() {
    let person = Person { name: String::from("Ada") };
    greet(&person);
}`,solution:`trait Named {
    fn name(&self) -> &str;
}

struct Person { name: String }

impl Named for Person {
    fn name(&self) -> &str { &self.name } // borrowed view
}

fn greet<T: Named>(value: &T) {
    println!("Hello {}", value.name()); // Ada
}

fn main() {
    let person = Person { name: String::from("Ada") };
    greet(&person);
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. T is a type placeholder, Named is its required capability. The returned text view is tied to the borrow of self.`},"lifetimes-verstehen":{title:`How Long a Reference Is Valid`,body:`A reference must not be used longer than the value it refers to exists. Often Rust recognizes this relationship by itself. But when a function returns one of several borrowed inputs, an explicit lifetime may be needed. A name like 'a describes the relationship between the borrows, not a duration in seconds. It also does not extend any memory. In our example, the returned text view must stay within the shared valid borrow scope of both inputs, because it could point to either of them.`,why:`Lifetime relationships explain why returned references stay valid and why some borrows are rejected.`,task:`Read the starter and determine which String name points to. What does 'a mean in this example, and why is no new String created? What would the call have to be for Ada to appear?`,explanation:`With false, the function picks right, so name points to "Mira". 'a connects the borrows: the returned &str must not stay valid longer than left and right. It extends nothing and copies nothing – it only describes that the result is a borrowed view. With true, name would pick left and "Ada" would appear.`,question:`What does the lifetime marker do?`,choices:[`It automatically extends the life of both Strings`,`It describes relationships between valid borrows`,`It copies the chosen text`],feedback:`Lifetimes describe validity relationships. They create neither copies nor extra memory.`,code:`fn choose<'a>(left: &'a str, right: &'a str, take_left: bool) -> &'a str {
    if take_left { left } else { right }
}

fn main() {
    let left = String::from("Ada");
    let right = String::from("Mira");
    let name = choose(&left, &right, false);
    println!("{}", name);
}`,starter:`fn choose<'a>(left: &'a str, right: &'a str, take_left: bool) -> &'a str {
    if take_left { left } else { right }
}

fn main() {
    let left = String::from("Ada");
    let right = String::from("Mira");
    let name = choose(&left, &right, false);
    println!("{}", name);
}`,solution:`fn choose<'a>(left: &'a str, right: &'a str, take_left: bool) -> &'a str {
    if take_left { left } else { right }
}

fn main() {
    let left = String::from("Ada");
    let right = String::from("Mira");
    let name = choose(&left, &right, true); // picks left → "Ada"
    println!("{}", name);
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. 'a is a freely named lifetime marker. Both Strings stay in scope here until after the output.`},"ki-aenderung-pruefen":{title:`Reviewing an AI Change`,body:`A proposed change is first of all a claim about correct behavior, even when it comes from an AI. First state the requirement in your own words and look for cases that could disprove the proposal. Boundary values, empty inputs and error cases are especially helpful. Our contract reads: from ten points, a check counts as passed. A proposal with > instead of >= compiles without problems but violates this contract. A targeted test makes the deviation visible and verifiable.`,why:`You can check plausible proposals against concrete requirements, instead of confusing style or confidence with correctness.`,task:`Compare the starter with the contract "passed from 10 points". Find the deviating spot and justify which of the three checks makes the error visible. Correct only the comparison.`,explanation:`The proposal with > compiles but is wrong for the domain: with exactly 10 points it returns false, although the contract requires true. The check assert!(passed(10)) exposes exactly this deviation; 9 and 11 secure the neighbors. Compiling says nothing about correctness – a change is accepted only when all three expectations are met.`,question:`Which check exposes the error of > 10 most precisely?`,choices:[`Only checking whether the code compiles`,`Only testing a value of 100`,`Expecting exactly 10 points to pass`],feedback:`The difference between > and >= lies exactly at the boundary 10.`,code:`fn passed(points: u32) -> bool { points >= 10 }

fn main() {
    assert!(!passed(9));
    assert!(passed(10));
    assert!(passed(11));
    println!("Edge cases checked");
}`,starter:`fn passed(points: u32) -> bool { points > 10 }

fn main() {
    assert!(!passed(9));
    assert!(passed(10));
    assert!(passed(11));
    println!("Edge cases checked");
}`,solution:`fn passed(points: u32) -> bool { points >= 10 } // >= instead of >

fn main() {
    assert!(!passed(9));
    assert!(passed(10)); // exposes the error
    assert!(passed(11));
    println!("Edge cases checked");
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. assert! checks a truth value. The starter is deliberately wrong in terms of behavior: it compiles but aborts at the boundary check.`},"refactoring-vertrag-erhalten":{title:`Refactoring: Change Structure, Keep Behavior`,body:`Refactoring improves the internal structure without changing the agreed behavior. First secure important examples, then change in small steps. A repeated domain rule can, for example, be moved into a named function. Afterwards, the same expectations check whether the meaning has been preserved. Keep an eye on inputs, outputs and error cases. A shorter solution is not automatically easier to understand; a good name explains the intent and prevents the same rule from drifting apart later.`,why:`Small, secured structural improvements make later changes easier and reduce rules that are maintained twice.`,task:`Compare starter and solution: Which domain rule appeared twice before, and why does the behavior stay the same despite the restructuring? Explain what the additional checks secure.`,explanation:`In the starter, the same rule – from 50 shipping costs 0, otherwise 5 – appears twice. The solution moves it into shipping and calls the function twice; a and b keep their values 5 and 0. In addition, assert_eq!(shipping(49), 5) and assert_eq!(shipping(50), 0) check the boundary directly. Refactoring means: change structure, keep the agreed behavior – the checks make that verifiable.`,question:`What characterizes a refactoring?`,choices:[`The structure gets better, the agreed contract is kept`,`Any change to the output is automatically allowed`,`Tests become unnecessary thanks to shorter code`],feedback:`Refactoring changes the organization of the code while the agreed behavior stays the same.`,code:`fn shipping(cost: u32) -> u32 {
    if cost >= 50 { 0 } else { 5 }
}

fn main() {
    assert_eq!(shipping(49), 5);
    assert_eq!(shipping(50), 0);
    println!("Shipping: {}", shipping(30));
}`,starter:`fn main() {
    let small = 30;
    let large = 60;
    let a = if small >= 50 { 0 } else { 5 };
    let b = if large >= 50 { 0 } else { 5 };
    assert_eq!((a, b), (5, 0));
    println!("{} / {}", a, b);
}`,solution:`fn shipping(cost: u32) -> u32 {
    if cost >= 50 { 0 } else { 5 }
}

fn main() {
    let small = 30;
    let large = 60;
    let a = shipping(small); // 5
    let b = shipping(large); // 0
    assert_eq!((a, b), (5, 0));
    assert_eq!(shipping(49), 5); // just below
    assert_eq!(shipping(50), 0); // exactly at the boundary
    println!("{} / {}", a, b);
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. The checks run in main here so that the example stays a single runnable file. In a project, #[test] functions suit this too.`},"threads-besitz-uebertragen":{title:`Work in a Thread`,body:`A thread can run a task alongside the main thread. std::thread::spawn starts a closure for this, a small callable block of code. The empty vertical bars || show that this block receives no parameters of its own. With move it takes ownership of the values it uses. This lets it work independently of the original local name. The returned handle lets you wait for its result with join. Also handle a possible thread abort; concurrency replaces neither error handling nor a clear division of tasks.`,why:`Independent calculations can be offloaded, while ownership rules limit uncontrolled shared changes.`,task:`Read the starter and follow the ownership of the Vec. What does move do, what does the closure calculate, and what does join return on success? Why is the Err branch needed?`,explanation:`move transfers numbers into the closure; the Vec then belongs to the thread, no longer to main. The closure adds 1 + 2 + 3 to get 6. join waits for the end and returns a Result: Ok(6) on a successful run, Err if it was aborted by a panic. That is why the second branch is no formality. spawn also guarantees no speedup.`,question:`What does join do?`,choices:[`It automatically starts a second identical thread`,`It waits for the thread to end and returns its result`,`It copies all values back into their old variables`],feedback:`join synchronizes with the end of the thread and tells a return value apart from an abort by panic.`,code:`use std::thread;

fn main() {
    let numbers = vec![1, 2, 3];
    let handle = thread::spawn(move || {
        let mut sum = 0;
        for number in numbers { sum += number; }
        sum
    });
    match handle.join() {
        Ok(sum) => println!("{}", sum),
        Err(_) => eprintln!("Thread aborted"),
    }
}`,starter:`use std::thread;

fn main() {
    let numbers = vec![1, 2, 3];
    let handle = thread::spawn(move || {
        let mut sum = 0;
        for number in numbers { sum += number; }
        sum
    });
    match handle.join() {
        Ok(sum) => println!("{}", sum),
        Err(_) => eprintln!("Thread aborted"),
    }
}`,solution:`use std::thread;

fn main() {
    let numbers = vec![1, 2, 3];
    let handle = thread::spawn(move || { // ownership goes to the thread
        let mut sum = 0;
        for number in numbers { sum += number; } // 1 + 2 + 3 = 6
        sum
    });
    match handle.join() { // Ok(6) or Err
        Ok(sum) => println!("{}", sum), // 6
        Err(_) => eprintln!("Thread aborted"),
    }
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. The example needs a native Rust runtime with thread support. It shares no mutable memory and guarantees no speedup.`},"abschlussprojekt-lernplan":{title:`Final Project: A Study Plan`,body:`Combine the building blocks into a small study plan. Each task gets a title, a duration and a done status. One function calculates only the minutes of open tasks and borrows the list for that. main takes care of sample data and output. Check an empty list, only completed tasks and a mixed list. This gives you a manageable program with clear responsibilities. Only once the calculation is right is it worth extending it with file input or additional controls.`,why:`A complete small project shows how data model, borrows, loops and verifiable rules work together.`,task:`Read the starter and explain what open_minutes does with the borrowed list and why the result is 15. Why is a borrowed view (&[Task]) enough? Name the third expectation that would have to be checked after Reading is completed.`,explanation:`The function runs over the borrowed tasks and adds only the minutes where done is false: 15 + 0 = 15. It does not change the list; main keeps ownership and may keep reading afterwards. After plan[0].done = true, Reading is done too and the sum becomes 0. The three checks cover empty, mixed and fully completed.`,question:`Why does open_minutes receive a borrowed list?`,choices:[`So that the tasks are completed automatically`,`So that a thread is created for each task`,`Because the calculation only needs to read and main keeps the tasks`],feedback:`The calculation needs no change of ownership and no modification. A borrowed view is enough.`,code:`struct Task {
    title: String,
    minutes: u32,
    done: bool,
}

fn open_minutes(tasks: &[Task]) -> u32 {
    let mut sum = 0;
    for task in tasks {
        if !task.done { sum += task.minutes; }
    }
    sum
}

fn main() {
    let plan = vec![
        Task { title: String::from("Reading"), minutes: 15, done: false },
        Task { title: String::from("Practice"), minutes: 20, done: true },
    ];
    for task in &plan { println!("{}", task.title); }
    assert_eq!(open_minutes(&plan), 15);
    println!("{} minutes left", open_minutes(&plan));
}`,starter:`struct Task {
    title: String,
    minutes: u32,
    done: bool,
}

fn open_minutes(tasks: &[Task]) -> u32 {
    let mut sum = 0;
    for task in tasks {
        if !task.done { sum += task.minutes; }
    }
    sum
}

fn main() {
    let plan = vec![
        Task { title: String::from("Reading"), minutes: 15, done: false },
        Task { title: String::from("Practice"), minutes: 20, done: true },
    ];
    assert_eq!(open_minutes(&[]), 0);
    assert_eq!(open_minutes(&plan), 15);
    for task in &plan { println!("{}", task.title); }
    println!("{} minutes left", open_minutes(&plan));
}`,solution:`struct Task {
    title: String,
    minutes: u32,
    done: bool,
}

fn open_minutes(tasks: &[Task]) -> u32 {
    let mut sum = 0;
    for task in tasks {
        if !task.done { sum += task.minutes; } // count only open ones
    }
    sum
}

fn main() {
    let mut plan = vec![
        Task { title: String::from("Reading"), minutes: 15, done: false },
        Task { title: String::from("Practice"), minutes: 20, done: true },
    ];
    assert_eq!(open_minutes(&[]), 0); // empty
    assert_eq!(open_minutes(&plan), 15); // mixed
    plan[0].done = true;
    assert_eq!(open_minutes(&plan), 0); // all done
    for task in &plan { println!("{}", task.title); }
    println!("{} minutes left", open_minutes(&plan));
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. &[Task] is a borrowed view of several tasks, also called a slice. &Vec is converted appropriately at the call. This project does not yet store data permanently.`}};export{t as lessons,e as tracks};