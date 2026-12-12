var e={foundations:{title:`From Zero to Your First Program`,level:`Beginner`,description:`Fourteen small steps: understand values, make decisions, and only then write your own functions.`},core:{title:`Describing Data with TypeScript`,level:`Intermediate`,description:`Object types, variants, safe input boundaries and first tests, building on the basics.`},runtime:{title:`TypeScript Meets Runtime`,level:`Advanced`,description:`Generics, erased types, asynchronous flows and validated data at real program boundaries.`},professional:{title:`Delivering Changes You Can Trace`,level:`Professional`,description:`Record contracts and edge cases, review AI changes, refactor with care and finish a small project.`}},t={"name-ausgeben":{title:`A Variable and an Output`,body:`A program consists of statements that are read in order. With const you give a value a name. Here the name is name and the stored text is Ada. The quotation marks mark text; they are not part of the output. The annotation : string marks the value as text. console.log is a ready-made output statement of the runtime environment. You don't have to build anything yourself. Inside the parentheses goes what should be printed. The semicolon ends each statement.`,why:`Named values make information reusable. An output shows you which value your program is currently using.`,task:`Read both lines and explain why the output is Ada and not name. Then change only the stored text to your first name and predict what the console shows.`,explanation:`The variable name stores the text Ada. console.log receives the expression name, reads the stored value and prints Ada. If name were in quotation marks, it would be the fixed text name instead. If you change only the value to Mira, the statement stays the same and the output becomes Mira.`,question:`What appears for console.log(name) in the example?`,choices:[`name`,`Ada`,`const`],feedback:`name refers to the stored text Ada. Quotation marks would only be needed for text written directly.`,code:`const name: string = "Ada";
console.log(name);`,starter:`const name: string = "Ada";
console.log(name);
// Checkpoints:
// 1. Which value is stored in name?
// 2. Does console.log print the variable name or the value?`,solution:`const name: string = "Mira";
console.log(name);
// name now contains the text "Mira".
// The output follows the value: Mira`,codeNote:`A standalone start without imports or packages. The examples are reading and writing exercises; to run them locally you need a TypeScript-capable environment with a console.`},"zahlen-speichern":{title:`Numbers Are Not Text`,body:`You write a number without quotation marks. That tells TypeScript the value is meant for calculating. A text made of digits looks similar but is a different type of value. Numbers can also get a descriptive name. For now, use simple words without spaces for names. A decimal number is written with a dot in a program, not with the German decimal comma. console.log can print numbers just like the text from the first lesson.`,why:`Prices, quantities and distances must be numbers if you want to calculate with them reliably later.`,task:`Compare "4" as text with 4 as a number. Predict what console.log shows in each case and explain why the output alone doesn't reveal the difference. Then replace only the quotation marks with a real number.`,explanation:`The quotation marks make "4" a text. The console shows text without quotation marks, so the output alone is no proof of the type. For a calculation the difference is decisive: the number 4 plus 1 gives 5, but the text "4" gives "41". price is a decimal number with 2.5; you write the dot, not the German comma.`,question:`Which notation contains a decimal number?`,choices:[`2.5`,`'2.5'`,`'two and a half'`],feedback:`2.5 is a numeric value. Both variants with quotation marks are text.`,code:`const count = 3;
const price = 2.5;
console.log(count);
console.log(price);`,starter:`const cards = "4";
const price = 2.5;
console.log(cards);
console.log(price);
// Checkpoints:
// 1. Which value is text and which is a number?
// 2. Why does "4" look almost like 4 in the console?`,solution:`const cards = 4;
const price = 2.5;
console.log(cards);
console.log(price);
// cards is now a number.
// The text "4" and the number 4 can look the same but calculate differently.`,codeNote:`A standalone TypeScript example; when run locally, the outputs appear in the console.`},"texte-verbinden":{title:`Joining Text`,body:`Text is called string in TypeScript. You can join two texts with the plus sign. The program does not add spaces by itself: a needed space belongs in one of the texts. For a sentence made of fixed words and a stored name, this notation is enough. Read the expression to the right of the equals sign first: that is where a new text is created. Then this finished text receives the name on the left after const.`,why:`Greetings, labels and short messages are often built from fixed pieces of text and changing content.`,task:`Follow the right side of the assignment: which text results from "Hello" + name? Note the content of greeting and the output. Then add only the missing space and explain what changes.`,explanation:`Here the plus sign joins two texts into a new text. First "HelloAda" is created to the right of the equals sign, and only then does greeting receive this value. TypeScript does not add a space automatically; it must be written explicitly in one of the pieces of text. With "Hello " the result is "Hello Ada".`,question:`What does 'Good' + 'Day' give?`,choices:[`Good Day`,`An error`,`GoodDay`],feedback:`Texts are joined directly. You must write a space explicitly into one of the pieces of text.`,code:`const name = 'Ada';
const greeting = 'Hello ' + name;
console.log(greeting);`,starter:`const name = "Ada";
const greeting = "Hello" + name;
console.log(greeting);
// Checkpoints:
// 1. What does "Hello" + name give?
// 2. Where would a space have to go?`,solution:`const name = "Ada";
const greeting = "Hello " + name;
console.log(greeting);
// "Hello " already contains the space.
// The output is: Hello Ada`,codeNote:`A standalone example without additional files. Here the plus sign joins only text.`},"werte-mit-let-aendern":{title:`Changing a Value`,body:`Some values stay the same during a run, others change. const prevents you from assigning a different value to the same variable later. For such a change you use let. When first creating it, let comes before the name; in a later assignment only the name appears. The equals sign here means assign, not compare. The statements run one after another: an output after the change already sees the new value of the variable.`,why:`Progress or a current status changes during a program and therefore needs a new assignment.`,task:`Follow the statements from top to bottom. Note both outputs and explain why the second assignment needs no second let. Then change only the value 5 to 10 and predict what the second output shows.`,explanation:`let allows a new value to be assigned to the variable later. The statements run one after another: the first output sees 0, the second sees the most recently assigned value. A second let points would instead report a duplicate declaration in the same block. With const, even the first change would be a type-check error.`,question:`Which statement changes a variable that was already created with let?`,choices:[`points = 10;`,`const points = 10;`,`let = 10;`],feedback:`In a repeated assignment, only the existing variable name stands to the left of the equals sign.`,code:`let status = 'open';
console.log(status);
status = 'done';
console.log(status);`,starter:`let points = 0;
console.log(points);
points = 5;
console.log(points);`,solution:`let points = 0;
console.log(points); // 0
points = 10;
console.log(points); // 10
// The second assignment uses the existing variable,
// so there is no let there anymore.`,codeNote:`A standalone example. The console first shows open and then done.`},"erste-typannotation":{title:`Writing Down the Expected Type`,body:`For many variables, TypeScript recognizes by itself whether you stored a number or a text. You can also write down the expected type explicitly. After the name come a colon and, for example, number. This is a type annotation. It helps the type check report unsuitable assignments. This check happens before execution, for example in the editor or during the build. The annotation does not automatically turn a text into a number and is not additional runtime protection.`,why:`A visible type expectation tells other people and the type check which values are intended at a given place.`,task:`Read the code and explain which type TypeScript infers from 18 and what the annotation : number additionally specifies. Predict whether age = "19" is accepted or rejected by the check. Then add only the annotation number to temperature.`,explanation:`TypeScript infers the type number from the initial value 18; the annotation is therefore not needed there. For temperature, : number makes the expectation visible. An annotation is a statement for the type check before execution: it converts no text into a number and creates no runtime protection. age = "19" would therefore be reported during checking, even though JavaScript could run the assignment at runtime.`,question:`What does : number do?`,choices:[`It converts any text.`,`It describes the expectation for the type check.`,`It prevents all runtime errors.`],feedback:`The annotation describes a type at check time. It converts no values and does not replace a runtime check.`,code:`let age: number = 18;
age = 19;
console.log(age);`,starter:`let age = 18;
age = 19;
console.log(age);

const temperature = 21;
console.log(temperature);`,solution:`let age = 18;
age = 19;
console.log(age);

const temperature: number = 21;
console.log(temperature);
// age is inferred as number from 18.
// The annotation on temperature states the same type explicitly.`,codeNote:`A TypeScript source file; the annotation is removed when compiling to JavaScript. To check it, tsc --noEmit works in a set-up TypeScript project.`},"gesamtpreis-berechnen":{title:`Calculating with Numbers`,body:`You can calculate directly with numbers: plus adds, minus subtracts, the star multiplies and the slash divides. A calculation expression can stand to the right of the equals sign. Its result is then stored. As in mathematics, multiplication comes before addition. Parentheses make a different order explicitly visible. Choose names that also explain the unit, such as priceCent. Whole cent amounts are simpler for this exercise than euro amounts with decimal places and their possible rounding deviations.`,why:`Totals and remaining amounts are everyday tasks, for example with orders or a simple household overview.`,task:`Follow the calculation in the right order: first 2 * notebookCent, then the subtraction. Note the intermediate result and the output. Then change only the number of notebooks to 3 and predict by how much smaller the remainder becomes.`,explanation:`Multiplication comes before addition: first 3 * 350 = 1050 is calculated, then 2000 - 1050 = 950. With two notebooks it would be 1300; one more notebook costs 350 cents. Parentheses would not be needed here but could make the intent visible. Whole cent amounts avoid the rounding questions of decimal numbers.`,question:`What is the result of (2 + 3) * 4?`,choices:[`14`,`9`,`20`],feedback:`The parenthesis is calculated first. Then 5 is multiplied by 4.`,code:`const priceCent = 250;
const count = 3;
const totalCent = priceCent * count;
console.log(totalCent);`,starter:`const budgetCent = 2000;
const notebookCent = 350;
const remainderCent = budgetCent - 2 * notebookCent;
console.log(remainderCent);`,solution:`const budgetCent = 2000;
const notebookCent = 350;
const remainderCent = budgetCent - 3 * notebookCent; // 2000 - 1050
console.log(remainderCent); // 950`,codeNote:`A standalone calculation with small whole cent amounts; not a complete model for money calculations.`},"werte-vergleichen":{title:`Asking a Question About Values`,body:`A comparison does not return an explanatory sentence but a truth value: true means true, false means false. This type of value is called boolean. With greater than or less than you compare numbers. For equality you use three equals signs, that is ===. This distinguishes the comparison from the assignment with one equals sign. You can store the result in a variable and print it. That turns a practical question like Is the supply enough into a checkable statement in the program.`,why:`Comparisons are the basis for decisions, for example whether enough seats are free or a goal has been reached.`,task:`Read the comparison and determine the truth value before you look at the output. Explain why the result is boolean and not the number 5. Then change only ordered to 7 and predict what happens.`,explanation:`The comparison 5 >= 3 asks a question: is the supply at least as large as the order? The answer is a truth value of type boolean, here true. The numbers involved are not changed. With ordered = 7 the answer is false, because 5 is not greater than or equal to 7. For equality, === would be the right comparison, not the single = of assignment.`,question:`What type is the result of 4 < 2?`,choices:[`number`,`boolean`,`string`],feedback:`Every such comparison gives a truth value; here that value is false.`,code:`const supply = 5;
const ordered = 3;
const enough = supply >= ordered;
console.log(enough);`,starter:`const supply = 5;
const ordered = 3;
const enough = supply >= ordered;
console.log(enough);`,solution:`const supply = 5;
const ordered = 7;
const enough = supply >= ordered;
console.log(enough); // false
// With ordered = 3, enough would be true.`,codeNote:`A standalone example. >= means greater than or equal; the output is true.`},"mit-if-entscheiden":{title:`Choosing Between Two Paths`,body:`With if you run statements only when a condition is true. The condition goes in round parentheses. Curly braces group the statements of this path. A following else describes the other path, taken when the condition is false. Exactly one of these two blocks runs. Indentation does not change the result but helps with reading. For now, use short blocks with one output each, so the decision stays easy to follow.`,why:`Programs should react appropriately to different situations instead of always printing the same message.`,task:`Run the code in your head for 50, 51 and 49 points. Note which branch runs each time and explain why 50 is surprising. Then fix exactly one operator so that 50 counts as passed.`,explanation:`With > 50 the condition is false at exactly 50, so the else block runs. That contradicts the rule at least 50. >= includes the boundary value. Indentation does not affect execution; it only shows which statements belong to which block. For 51 and 49 the corrected operator does not change the result.`,question:`When does the else block run?`,choices:[`When the if condition is false.`,`Always after the if block.`,`Only on a type error.`],feedback:`else is the alternative path for a false condition, not a second step that always runs.`,code:`const seats = 2;
if (seats > 0) {
  console.log('Seat available');
} else {
  console.log('Fully booked');
}`,starter:`const points = 50;
if (points > 50) {
  console.log('Passed');
} else {
  console.log('Keep practicing');
}`,solution:`const points = 50;
if (points >= 50) {
  console.log('Passed');
} else {
  console.log('Keep practicing');
}
// 50 -> Passed, 51 -> Passed, 49 -> Keep practicing`,codeNote:`A standalone example. Here the curly braces delimit statement blocks, not objects.`},"boolsche-regeln":{title:`Combining Conditions`,body:`Often a single condition is not enough. With && you require both statements to be true. With || at least one true statement is enough. An exclamation mark before a truth value reverses it: true becomes false and vice versa. Use only truth values here, so the rules stay clear. Descriptive names like hasTicket make such expressions readable. With several rules, parentheses help show the intended grouping clearly to other people.`,why:`Access and approvals often depend on several requirements that must be checked together.`,task:`Evaluate the expression step by step: first !blocked, then hasTicket && !blocked. Note the result. Then set only blocked to true and explain why the result becomes false.`,explanation:`The expression is read from the inside out: !blocked turns false into true. true && true gives true, so the person may enter. && requires both sides to be true; with || one true side would be enough. With blocked = true, !blocked becomes false and the overall result becomes false.`,question:`When does a && b give true for truth values?`,choices:[`As soon as a is true.`,`When at least one is true.`,`Only when both are true.`],feedback:`&& requires both conditions. For at least one true condition, || would be the right choice.`,code:`const hasTicket = true;
const blocked = false;
const mayEnter = hasTicket && !blocked;
console.log(mayEnter);`,starter:`const hasTicket = true;
const blocked = false;
const mayEnter = hasTicket && !blocked;
console.log(mayEnter);`,solution:`const hasTicket = true;
const blocked = true;
const mayEnter = hasTicket && !blocked;
console.log(mayEnter); // false
// Before: true && true gave true.`,codeNote:`A standalone logic exercise with boolean values. Real access control additionally needs a trustworthy check on the server.`},"listen-als-arrays":{title:`Several Values in a List`,body:`An array stores several values in an ordered list. The values stand between square brackets and are separated by commas. With length you read the number of entries. You reach a single entry through its position in square brackets. Important: the first position is 0, the second is 1. A position outside the list gives undefined at runtime, meaning no existing value. For the start we therefore use a visibly filled list.`,why:`Purchases, appointments or measurements fit better in one shared list than in many individually named variables.`,task:`Read the list and note the length, the first and the second entry. Explain why fruit[1] refers to the second entry. Then replace only the index 0 with 1 and predict what is printed.`,explanation:`The list contains three values, so length is 3. Indexes count from 0: fruit[0] is Apple, fruit[1] is Pear, fruit[2] is Plum. An index outside the list gives undefined at runtime; depending on a compiler option, TypeScript can report that as a possibly missing value. length is not a position but the number of entries.`,question:`Which index refers to the first entry?`,choices:[`1`,`0`,`The length of the list`],feedback:`Arrays count their positions from 0. The length, in contrast, counts the existing entries.`,code:`const fruit = ['Apple', 'Pear', 'Plum'];
console.log(fruit.length);
console.log(fruit[0]);`,starter:`const fruit = ['Apple', 'Pear', 'Plum'];
console.log(fruit.length);
console.log(fruit[0]);`,solution:`const fruit = ['Apple', 'Pear', 'Plum'];
console.log(fruit.length); // 3
console.log(fruit[1]);     // Pear
// Index 0 would be Apple, index 2 Plum.`,codeNote:`A standalone example. Depending on compiler options, TypeScript also accounts for a possibly missing value on an index access.`},"liste-durchlaufen":{title:`A Loop for All Entries`,body:`A loop repeats statements. With for and of you go through the values of a list one after another. On each pass, a new variable receives the current entry. The block in curly braces describes what happens with this entry. You don't need to manage an index. If a sum should grow over several passes, you create it beforehand with let. An empty list does not run the loop block at all; the starting sum is then kept.`,why:`A loop processes all entries even if a list later becomes longer or shorter.`,task:`Follow the loop entry by entry: for each temperature, note whether it is less than 0 and what frostDays is afterwards. Explain why 0 doesn't count. Then change only the condition to <= 0 and predict how the result changes.`,explanation:`The loop runs four times, once per entry. -2 and -1 satisfy < 0, and the counter rises to 2. 3 and 0 do not satisfy the condition. With <= 0, the 0 would also count and the counter would rise to 3. An empty list would run the block zero times and print 0.`,question:`How often does the block of for-of run for an empty list?`,choices:[`Zero times`,`Once`,`Infinitely often`],feedback:`Without entries there is no pass. Values created beforehand stay unchanged.`,code:`const amounts = [2, 4, 1];
let sum = 0;
for (const amount of amounts) {
  sum = sum + amount;
}
console.log(sum);`,starter:`const temperatures = [-2, 3, -1, 0];
let frostDays = 0;
for (const temperature of temperatures) {
  if (temperature < 0) {
    frostDays = frostDays + 1;
  }
}
console.log(frostDays);`,solution:`const temperatures = [-2, 3, -1, 0];
let frostDays = 0;
for (const temperature of temperatures) {
  if (temperature <= 0) {
    frostDays = frostDays + 1;
  }
}
console.log(frostDays); // 3
// With < 0 it would be 2, because 0 then doesn't count.`,codeNote:`A standalone example. The variable amount is valid only inside the loop block.`},"typfehler-lesen":{title:`Understanding an Error Message`,body:`An error message is a hint about a specific inconsistency, not a judgment of your abilities. First read the affected line, then the expected and the found type. If a number is expected but a text is assigned, check the intent: should it calculate, or should it create a label? Fix the value to match the intent. Don't simply suppress the message. A successfully checked type also does not prove that the practical calculation is correct.`,why:`If you read messages step by step, you find causes faster and avoid changes that only hide errors.`,task:`Read the message TypeScript is expected to give for the second line: stock is declared as number but receives "5". Explain why this need not be a runtime error. Then fix only the assignment and increase the stock by 1.`,explanation:`The annotation number specifies that stock should only receive numbers. "5" is a text, so the type check reports an inconsistency before execution. The intent matters: if you want to calculate, the number 5 is right; if a label should be created, the type string would fit. With stock = 5 and the following addition, the result is 6. A passed type check does not yet prove that the practical calculation is correct.`,question:`What should you check first on a type error?`,choices:[`How to switch off all checks.`,`Whether the variable name can be shorter.`,`Expected type, existing value and intent.`],feedback:`The right fix comes from the intent and the types involved, not from the message merely disappearing.`,code:`let count: number = 3;
count = 4;
console.log(count);`,starter:`let stock: number = 2;
stock = '5';
console.log(stock);`,solution:`let stock: number = 2;
stock = 5;
stock = stock + 1;
console.log(stock); // 6`,codeNote:`The example is corrected. The draft intentionally contains a type error that a TypeScript checker should report.`},"erste-eigene-funktion":{title:`Naming Your Own Statement`,body:`So far you have used ready-made outputs and written statements directly one after another. Now you can group several statements under your own name. This is called a function. function starts the definition, followed by the name, round parentheses and the statement block. The definition alone does not run the block yet. Only a call with the name and round parentheses starts it. Our first own function receives no inputs and returns no value; it only shows a message.`,why:`A named function makes a recurring action recognizable and saves you from writing out its steps repeatedly.`,task:`Read the definition and the two calls. Explain why two outputs appear although the block was written only once. Then add only a third call and predict how many messages appear.`,explanation:`function defines a named action but does not run it. Each call greet() jumps into the block and runs its statement again. That is why Welcome! appears twice, or three times after the small change. The definition itself produces no output.`,question:`When is the function block executed?`,choices:[`Immediately whenever the name is read.`,`On a call like greet().`,`Only when compiling to JavaScript.`],feedback:`The definition creates the function. Only the parentheses in the call cause it to run.`,code:`function greet() {
  console.log('Welcome!');
}

greet();`,starter:`function greet() {
  console.log('Welcome!');
}

greet();
greet();`,solution:`function greet() {
  console.log('Welcome!');
}

greet();
greet();
greet();
// Three calls run the block three times.`,codeNote:`A standalone example; this is the first function you define yourself in the course. console.log remains the environment's ready-made output.`},"parameter-und-rueckgabe":{title:`Accepting Inputs, Returning Results`,body:`A function becomes more versatile when it accepts inputs. These named inputs are called parameters and stand in the round parentheses of the definition. In the call, you put in concrete values for them. With return, the function hands back a result and ends this call. The return type comes after the round parentheses. A return value is not a console output: you can store the result, process it further or print it explicitly. This keeps calculation and display separate.`,why:`A calculation can be reused with different inputs and later checked specifically against expected results.`,task:`Follow the call: which values do budget and costs receive, and what does the function return? Explain why the output only becomes visible through console.log. Then change only the first number in the call to 60 and predict what appears.`,explanation:`In the call, 50 becomes budget and 18 becomes costs. The function calculates 32 and returns this value with return. return ends the call and writes nothing to the console itself; only the surrounding console.log makes the result visible. With 60 instead of 50, the result is 42. The number annotations describe the expected input and output types for the type check.`,question:`What does return do in this function?`,choices:[`Delivers a value and ends the call.`,`Always writes to the console.`,`Changes the parameter types.`],feedback:`return hands the result to the caller. A visible output has to be done separately.`,code:`function double(value: number): number {
  return value * 2;
}

const result = double(4);
console.log(result);`,starter:`function remainingBudget(budget: number, costs: number): number {
  return budget - costs;
}

console.log(remainingBudget(50, 18));`,solution:`function remainingBudget(budget: number, costs: number): number {
  return budget - costs;
}

console.log(remainingBudget(60, 18)); // 42
// return hands the value to the caller; console.log prints it.`,codeNote:`A standalone TypeScript example. Parameter and return annotations serve the type check before execution.`},"objekt-typen":{title:`Bundling Related Data`,body:`After variables, lists and functions, objects now join in. An object bundles related details under property names. Between curly braces stand name and value, separated by a colon. With a dot you access a property. With type you give a type description a reusable name. This description specifies which properties are expected. It creates no object itself and is not built into the executed JavaScript as a check.`,why:`An item, for example, has a name and a price. A shared type keeps these details together in an understandable way.`,task:`Read the type and the object next to it. Explain which properties TypeScript requires and what item.name returns. Then change only the price in the object and also print it with item.priceCent.`,explanation:`type Item describes only the shape: a text property name and a number property priceCent. The type creates no object and disappears when compiling. The concrete object is created by the object expression. item.name reads the one property; you only see the changed price with item.priceCent. If a required property is missing or has the wrong type, the type check reports it.`,question:`What does type Item = ... create at runtime?`,choices:[`A finished item object.`,`An automatic input check.`,`No JavaScript value.`],feedback:`A type alias describes values for the type check. The actual object is created only by the object expression.`,code:`type Item = { name: string; priceCent: number };
const item: Item = { name: 'Notebook', priceCent: 250 };
console.log(item.name);`,starter:`type Item = { name: string; priceCent: number };
const item: Item = { name: 'Notebook', priceCent: 250 };
console.log(item.name);`,solution:`type Item = { name: string; priceCent: number };
const item: Item = { name: 'Notebook', priceCent: 300 };
console.log(item.name);
console.log(item.priceCent); // 300`,codeNote:`A standalone TypeScript file; assumes functions and simple type annotations from the basics.`},"optionale-eigenschaften":{title:`Accounting for Missing Details`,body:`Not every detail is always present. A question mark after a property name marks that property as optional. When reading, you must therefore also account for a missing value. The operator ?? provides a replacement when the left side is null or undefined. An empty text, however, is kept. This distinction is useful when empty may be a deliberate input. For the following lessons, work with strict type checking so that possible missing values become visible.`,why:`Optional details like nicknames should lead to a suitable display instead of appearing as undefined in an interface.`,task:`Explain why profile.nickname has the type string | undefined. Predict what ?? returns for a missing nickname and for an empty text. Then change only the replacement text and check both cases in your head.`,explanation:`The question mark makes nickname optional; when reading, undefined is therefore possible. ?? only applies for null or undefined. For a missing value the replacement appears; in the second case the empty text is present and is not replaced. || would instead treat the empty text as false too and output the replacement.`,question:`What does '' ?? 'Fallback' give?`,choices:[`Fallback`,`An empty text`,`undefined`],feedback:`An empty text is neither null nor undefined. So the replacement of ?? does not apply.`,code:`type Profile = { name: string; nickname?: string };
const profile: Profile = { name: 'Ada' };
console.log(profile.nickname ?? profile.name);`,starter:`type Profile = { name: string; nickname?: string };
const without: Profile = { name: 'Ada' };
const empty: Profile = { name: 'Ada', nickname: '' };
console.log(without.nickname ?? without.name);
console.log(empty.nickname ?? empty.name);`,solution:`type Profile = { name: string; nickname?: string };
const without: Profile = { name: 'Ada' };
const empty: Profile = { name: 'Ada', nickname: '' };
console.log(without.nickname ?? 'Unknown'); // Unknown
console.log(empty.nickname ?? 'Unknown'); // (empty text)`,codeNote:`TypeScript with strict: true in tsconfig.json is recommended. The example itself needs no imports.`},"union-und-narrowing":{title:`Narrowing Several Possible Types`,body:`Sometimes an input may take several forms. A union type joins these possibilities with a vertical bar. Before a type-specific operation, you check which form is actually present. typeof examines primitive values at runtime. TypeScript uses this condition to narrow the type inside the matching branch; this is called narrowing. The check is real JavaScript code. This way you can read text lengths without wrongly expecting that property on a number too.`,why:`At transitions between parts of a program, allowed variants can be described explicitly and then handled specifically.`,task:`Read which operations are allowed in which branch. Explain why value.length is allowed only after the typeof check. Then change only the input to a number and predict which branch runs.`,explanation:`The union type string | number allows both forms. length exists only on texts, so typeof value === "string" first checks the actual value. In the if branch, TypeScript knows through narrowing that value is a string; in the rest of the code, number remains. The check is real JavaScript code at runtime, and the narrowing is the type checker's conclusion from it. With 2026, the second branch runs.`,question:`What narrows string | number to string?`,choices:[`typeof value === 'string'`,`value = string`,`Any console output`],feedback:`The typeof condition checks the value at runtime and at the same time provides a basis for narrowing.`,code:`function describe(value: string | number): string {
  if (typeof value === 'string') {
    return 'Text length: ' + value.length;
  }
  return 'Number: ' + value;
}
console.log(describe('Hello'));`,starter:`function describe(value: string | number): string {
  if (typeof value === 'string') {
    return 'Text length: ' + value.length;
  }
  return 'Number: ' + value;
}
console.log(describe('Hello'));`,solution:`function describe(value: string | number): string {
  if (typeof value === 'string') {
    return 'Text length: ' + value.length;
  }
  return 'Number: ' + value;
}
console.log(describe(2026)); // Number: 2026
// The string branch is not reachable here.`,codeNote:`A standalone example; assumes functions, if and simple type annotations.`},"status-als-varianten":{title:`Modeling States Clearly`,body:`Different states often need different data. A successful search has results, an error has a message. Instead of making all properties optional, you describe each state as its own object shape. A shared property with fixed text values tells the variants apart. If you check this property, TypeScript knows the other details of the respective branch. This makes contradictory combinations visible during type checking. At runtime these objects remain normal JavaScript objects whose external origin must still be checked.`,why:`Clear state variants prevent your own code from, for example, producing a success without a result.`,task:`Read the union type and the function. Explain why search.hits is allowed only after the status check. Then add only the variant pending without further data and return the text Loading for it.`,explanation:`Each variant has a fixed status as its distinguishing feature. After search.status === "done", TypeScript knows the other properties of this variant; hits does not exist in the other variants. The check is a runtime condition, while the knowledge about the variant arises during type checking. After the two early returns only the error variant remains, so search.message is allowed at the end. New variants must be added everywhere status is checked.`,question:`Why is status helpful here?`,choices:[`It loads data automatically.`,`It removes all runtime errors.`,`It distinguishes the allowed object shapes.`],feedback:`The fixed status values serve as the distinguishing feature. After the check, the matching properties are accessible.`,code:`type Search =
  | { status: 'done'; hits: number }
  | { status: 'error'; message: string };
function show(search: Search): string {
  if (search.status === 'done') return 'Hits: ' + search.hits;
  return search.message;
}`,starter:`type Search =
  | { status: 'done'; hits: number }
  | { status: 'error'; message: string };
function show(search: Search): string {
  if (search.status === 'done') return 'Hits: ' + search.hits;
  return search.message;
}
console.log(show({ status: 'error', message: 'Offline' }));`,solution:`type Search =
  | { status: 'pending' }
  | { status: 'done'; hits: number }
  | { status: 'error'; message: string };
function show(search: Search): string {
  if (search.status === 'pending') return 'Loading';
  if (search.status === 'done') return 'Hits: ' + search.hits;
  return search.message;
}
console.log(show({ status: 'pending' })); // Loading`,codeNote:`Standalone type and function definitions. A call like show({ status: "done", hits: 2 }) returns a text.`},"unknown-pruefen":{title:`Check Unknown Values First`,body:`An unknown value deserves the type unknown. It honestly says that there is not yet a usable promise about its shape. Unlike any, unknown does not simply allow every access and call. You must first narrow the value, for example with typeof. After that you can use suitable operations. This small hurdle protects you during development from unfounded assumptions. The actual runtime check, however, comes from your condition, not from the word unknown in the type annotation alone.`,why:`Data that is read in and error values can have unexpected shapes. A check makes their further use traceable.`,task:`Explain why textOrFallback(42) returns the fallback and not 42. Why would any have allowed an unchecked access here? Then change only the call to "Hello" and predict what appears.`,explanation:`unknown allows no operation before the shape has been checked. typeof value === "string" is the necessary runtime check; only in the true branch may value be used as text. 42 is a number, so the fallback runs. With "Hello" the check would give true and the text itself would be returned. any would not enforce the check, but it doesn't make the value safer.`,question:`What distinguishes unknown from any?`,choices:[`unknown converts data automatically.`,`unknown requires narrowing before suitable operations.`,`any checks data more thoroughly.`],feedback:`unknown keeps the obligation to check. any bypasses many type checks without actually making the values safer.`,code:`function textOrFallback(value: unknown): string {
  if (typeof value === 'string') return value;
  return 'Unknown';
}
console.log(textOrFallback(42));`,starter:`function textOrFallback(value: unknown): string {
  if (typeof value === "string") return value;
  return "Unknown";
}
console.log(textOrFallback(42));`,solution:`function textOrFallback(value: unknown): string {
  if (typeof value === "string") return value;
  return "Unknown";
}
console.log(textOrFallback("Hello")); // Hello
// 42 is not a string and ends up with the fallback.`,codeNote:`A standalone example without an external data source. unknown is later also used for API responses.`},"listen-transformieren":{title:`Filtering and Reshaping Lists`,body:`You can already process lists with loops. For common tasks there are also filter and map. filter creates a new list with the entries for which your function returns true. map creates a new list from the results of your function. Both receive a function as an argument. An arrow function is a short notation for that. In the example, items are first selected and then reshaped. The original list stays unchanged by these two operations.`,why:`A selection list or results display often needs only certain records and a few details from each.`,task:`Follow the chain: which numbers does filter let through? What does map make of them? Note the intermediate list and the output. Then change only the condition to num % 2 === 1 and predict what appears.`,explanation:`filter checks each entry with the arrow function and keeps only those for which true comes back. In the original example these are 2 and 4; map doubles them to [4, 8]. With the odd condition, [1, 3] remains and map turns it into [2, 6]. Both methods create new lists; numbers itself stays unchanged. The order of the chain is decisive: first filter, then reshape.`,question:`What is the job of map?`,choices:[`Create a result value for every entry.`,`Always shorten the original list.`,`Allow only truth values.`],feedback:`map turns every entry into a new value. For selecting by a condition you use filter.`,code:`const numbers = [1, 2, 3, 4];
const evenDoubled = numbers
  .filter((num) => num % 2 === 0)
  .map((num) => num * 2);
console.log(evenDoubled);`,starter:`const numbers = [1, 2, 3, 4];
const evenDoubled = numbers
  .filter((num) => num % 2 === 0)
  .map((num) => num * 2);
console.log(evenDoubled);`,solution:`const numbers = [1, 2, 3, 4];
const evenDoubled = numbers
  .filter((num) => num % 2 === 1)
  .map((num) => num * 2);
console.log(evenDoubled); // [2, 6]
// filter keeps 1 and 3, map doubles them.`,codeNote:`A standalone example. => marks an arrow function; % gives the remainder of a division. Without a block, the expression is returned directly.`},"module-aufteilen":{title:`Splitting Code Across Files`,body:`When a program grows, modules help with splitting it up. A file exports specific values or functions that other files may use. There, an import brings these names in. The path names the module, not an internet address. Which file extension and path resolution fit depends on the project. For this example we use an already set-up TypeScript project with a bundler. Keep the first split small: one calculation in one file, its call in another.`,why:`Several parts of a program can use the same calculation without copying its source code.`,task:`Read both files. Explain what export makes visible and why the import needs no second function body. Then change only the call to 200 and predict what appears.`,explanation:`export marks gross as part of the visible module interface. app.ts imports exactly this name via the path ./price; the function is not copied but referenced across the module boundary. The call with 200 gives 238. The path is a module path, not an internet address; file extension and resolution depend on the project (bundler, Node and so on).`,question:`What role does export have?`,choices:[`It installs a package.`,`It runs the function immediately.`,`It makes a name available to other modules.`],feedback:`export defines the visible interface of a module. The function is still only run when it is called.`,code:`// price.ts
export function gross(net: number): number {
  return net * 1.19;
}

// app.ts
import { gross } from "./price";
console.log(gross(100));`,starter:`// price.ts
export function gross(net: number): number {
  return net * 1.19;
}

// app.ts
import { gross } from "./price";
console.log(gross(100));`,solution:`// price.ts
export function gross(net: number): number {
  return net * 1.19;
}

// app.ts
import { gross } from "./price";
console.log(gross(200)); // 238`,codeNote:`Two separate files in a set-up bundler project, for example with Vite. Do not paste them as one file. Native Node ESM projects need a matching module configuration and often .js import paths.`},"erste-verhaltenstests":{title:`Checking Expected Behavior`,body:`Type checking and behavior tests answer different questions. A function can accept only numbers and still calculate wrongly. A test calls it with known inputs and compares the result with an expectation. Start with a normal case and one important boundary. Here a simple condition is enough that triggers an error when the result is wrong. A test tool later offers more convenient reports, but the decisive work stays the same: setting sensible expected results.`,why:`A small test makes it visible when a later change breaks an edge case that used to be correct.`,task:`Read the function and the check. Explain which error the check would find for 5000 and why the type check does not notice it. Then fix only the comparison operator and add a check for 4999.`,explanation:`With > 5000, 5000 gives the value 490, the condition !== 0 is true and the check throws. The type number is right in both cases; the type check only sees that a number comes back, not whether the boundary is correct for the practical rule. >= includes 5000. The second test secures the lower side: 4999 must still cost 490. The expression condition ? a : b selects only one of the two values.`,question:`What does the type check alone not detect here?`,choices:[`A text return with number.`,`The practically wrong boundary comparison.`,`An unknown variable name.`],feedback:`Both > and >= give boolean and are type-correct. Which boundary is right for the practical rule has to be checked by a behavior test.`,code:`function shippingCent(orderValue: number): number {
  return orderValue >= 5000 ? 0 : 490;
}
if (shippingCent(5000) !== 0) {
  throw new Error('From 5000 cents shipping must be free');
}`,starter:`function shippingCent(orderValue: number): number {
  return orderValue > 5000 ? 0 : 490;
}
if (shippingCent(5000) !== 0) {
  throw new Error("From 5000 cents shipping must be free");
}`,solution:`function shippingCent(orderValue: number): number {
  return orderValue >= 5000 ? 0 : 490;
}
if (shippingCent(5000) !== 0) {
  throw new Error("From 5000 cents shipping must be free");
}
if (shippingCent(4999) !== 490) {
  throw new Error("Below 5000 cents shipping costs money");
}`,codeNote:`A standalone example without a test package. condition ? a : b selects a value. throw new Error ends this flow with an error message; run it in a local TS environment.`},"generics-beziehungen":{title:`Generics Preserve Type Relationships`,body:`A function can work the same for different types and still return precise results. For that you use a type parameter, often called T. It stands for the type that is filled in or inferred from the arguments at each call. Unlike unknown, T here describes a relationship between input and output. It is not a runtime value. For a function returning the first list entry, undefined must also stay possible, because an empty list is allowed too.`,why:`Reusable helper functions should keep information about their inputs instead of returning every result as unknown.`,task:`Explain why first([10, 20]) has the type number and not unknown. What is possible for an empty list? Then change only the call to a list of texts and predict which type the result has.`,explanation:`T is a type parameter, not a runtime value. For the call with [10, 20], TypeScript infers T as number; the result is therefore number | undefined. For an empty list, values[0] is genuinely not present, so undefined is honest in the return type. With a list of texts, T becomes string and the result string | undefined. unknown would lose the connection between input and output.`,question:`What does T stand for in this function?`,choices:[`A type determined per call.`,`An automatically created object.`,`Always string.`],feedback:`The type parameter describes the relationship between list elements and return value, without itself existing at runtime.`,code:`function first<T>(values: readonly T[]): T | undefined {
  return values[0];
}
const num = first([10, 20]);
console.log(num);`,starter:`function first<T>(values: readonly T[]): T | undefined {
  return values[0];
}
const num = first([10, 20]);
console.log(num);`,solution:`function first<T>(values: readonly T[]): T | undefined {
  return values[0];
}
const text = first(["Ada", "Mira"]);
console.log(text); // Ada
// T becomes string here; for an empty list, undefined would be possible.`,codeNote:`A standalone example; strict: true is recommended. readonly allows reading the list, but no changes through this parameter.`},"type-erasure-verstehen":{title:`What Remains After Type Checking`,body:`JavaScript runs your program; TypeScript checks additional type information beforehand. Annotations, type aliases and type assertions are removed during compilation. An assertion with as therefore only claims something to the type check. It neither converts nor validates the value. This is especially important for data that is read in. Use real JavaScript conditions to check it. Separately verify whether your project actually runs type checking: some tools compile TypeScript quickly without reporting type errors as their own check step.`,why:`You avoid false trust in assertions when data originates outside your controlled source code.`,task:`Explain why claimed is a string at runtime even though it was typed as number. What would input as number change about the actual number? Then replace only the assertion with Number(...) and check the result.`,explanation:`as number is only a claim to the type check. At runtime the value remains the text "42", so typeof shows string. TypeScript removes annotations and assertions during compilation; in the executed JavaScript, as no longer exists. Number("42"), in contrast, actually creates a number, so the value is of type number, and 42 + 1 gives 43. An assertion replaces neither conversion nor validation.`,question:`What does value as number do to the runtime value?`,choices:[`It converts it into a number.`,`It rejects invalid data.`,`It does not change it.`],feedback:`as only affects the type check. Conversion and validation need executable JavaScript code.`,code:`const input: unknown = '42';
const claimed = input as number;
console.log(typeof claimed); // string`,starter:`const input: unknown = '42';
const claimed = input as number;
console.log(typeof claimed);`,solution:`const input: unknown = '42';
const num = Number(input);
console.log(typeof num); // number
console.log(num + 1); // 43`,codeNote:`A deliberately misleading type assertion as a demonstration. The example performs no number operation; it shows the unchanged runtime type.`},"referenzen-und-kopien":{title:`Recognizing Shared Objects`,body:`A variable holding an object contains a reference to that object. If you copy the variable, you therefore do not automatically get an independent object. Both names can reach the same data. Even const only prevents a new assignment to the name, not changes to properties. With spread syntax you create a new outer object. This copy is shallow: contained objects stay shared without a further copy. Decide deliberately which level of your data must become independent.`,why:`Unexpected shared changes are a common reason why a saved starting state suddenly changes too.`,task:`Follow which objects are copied. Change move.address.city and explain why profile.address.city changes too. Then fix only the copy of the address and check both outputs.`,explanation:`The spread copy is shallow: it creates a new outer object, but address points to the same inner object in both objects. A change to move.address.city is therefore also visible through profile.address. Only { ...profile.address, city: "Bonn" } creates an independent address. const protects only the binding of the name, not the properties of the object.`,question:`What does const guarantee for an object?`,choices:[`All properties are unchangeable.`,`The variable name is not assigned any other value.`,`All nested objects are copied.`],feedback:`const concerns the binding of the variable. Properties can still be changed if their type and the object allow it.`,code:`const original = { name: 'Ada', points: 1 };
const copy = { ...original, points: 2 };
console.log(original.points);
console.log(copy.points);`,starter:`const profile = { name: 'Ada', address: { city: 'Cologne' } };
const move = { ...profile };
move.address.city = 'Bonn';
console.log(profile.address.city);
console.log(move.address.city);`,solution:`const profile = { name: 'Ada', address: { city: 'Cologne' } };
const move = {
  ...profile,
  address: { ...profile.address, city: 'Bonn' },
};
console.log(profile.address.city); // Cologne
console.log(move.address.city);  // Bonn`,codeNote:`A standalone JavaScript-compatible example. ...original copies the existing properties into a new outer object.`},"async-und-await":{title:`Waiting for Results`,body:`A promise stands for a result that may still be pending. An async function always returns a promise, even if it directly returns a value. With await you wait inside such a function for its fulfillment. This does not stop the whole program. Other work can keep running. The order after the await stays understandable for this flow. Start with an already fulfilled promise so you first learn the notation and the difference between promise and result.`,why:`File access and network requests often deliver their results later. async and await make such flows readable.`,task:`Explain what greeting() returns before await is finished and why then is needed. What would be the difference if await were missing? Then change only the resolved text and predict what appears.`,explanation:`An async function always returns a promise. await waits inside the function for the result of Promise.resolve; only then is "Hello Ada" created. then attaches a follow-up action to the promise that prints the finished text. Without await, name would contain the promise object and the output would be "Hello [object Promise]". The text appears asynchronously, so not necessarily in the order in which you read the code.`,question:`What does an async function return in general?`,choices:[`A promise`,`Always undefined`,`Always an immediately available text`],feedback:`async returns a promise. The actual result value becomes accessible through await or a then function.`,code:`async function greeting(): Promise<string> {
  const name = await Promise.resolve('Ada');
  return 'Hello ' + name;
}
greeting().then((text) => console.log(text));`,starter:`async function greeting(): Promise<string> {
  const name = await Promise.resolve("Ada");
  return "Hello " + name;
}
greeting().then((text) => console.log(text));`,solution:`async function greeting(): Promise<string> {
  const name = await Promise.resolve("Mira");
  return "Hello " + name;
}
greeting().then((text) => console.log(text)); // Hello Mira`,codeNote:`A standalone example in a modern JavaScript runtime. Promise.resolve simulates a successful result without a network and without real waiting time.`},"async-fehler-behandeln":{title:`Handling Failures Deliberately`,body:`A promise can be fulfilled successfully or rejected with an error. await turns a rejection into an error at this point of the flow. With try and catch you can handle it where a sensible reaction is possible. The caught value does not necessarily have to be an Error object. Under strict type checking you therefore treat it as unknown first. instanceof Error narrows it and allows reading its message. Success and failure must not be confused unnoticed.`,why:`A clear error path prevents a failed action from being wrongly shown as successful.`,task:`Follow the flow: what happens after the rejection, and why does Loaded not appear? Explain why error is unknown and instanceof Error is checked. Then change only the error text and predict what the output shows.`,explanation:`Promise.reject creates a rejection; await throws the error at this point. The jump goes straight to catch, and the Loaded line is skipped. Under strict type checking, the caught value is unknown, because JavaScript can also throw texts or numbers. instanceof Error narrows it and justifies access to message. With "Offline" the output is Offline.`,question:`Why is the catch value checked?`,choices:[`Because catch always returns a text.`,`Because await converts all errors into numbers.`,`Because values other than Error can be thrown too.`],feedback:`JavaScript allows any thrown values. instanceof Error justifies access to message.`,code:`async function load(): Promise<void> {
  try {
    await Promise.reject(new Error('Service unreachable'));
    console.log('Loaded');
  } catch (error: unknown) {
    console.log(error instanceof Error ? error.message : 'Unknown error');
  }
}
load();`,starter:`async function load(): Promise<void> {
  try {
    await Promise.reject(new Error('Service unreachable'));
    console.log('Loaded');
  } catch (error: unknown) {
    console.log(error instanceof Error ? error.message : 'Unknown error');
  }
}
load();`,solution:`async function load(): Promise<void> {
  try {
    await Promise.reject(new Error('Offline'));
    console.log('Loaded');
  } catch (error: unknown) {
    console.log(error instanceof Error ? error.message : 'Unknown error');
  }
}
load(); // Offline`,codeNote:`A standalone error simulation without a network. Promise<void> means that on success no usable result value is delivered.`},"api-daten-validieren":{title:`Validating Data at the Boundary`,body:`A response from outside is not trustworthy just because you defined a matching type. Treat it as unknown first and check the properties you need. For objects you must rule out null separately, because typeof null also gives object. Then check that the properties exist and what types they have. A parser can build a new, checked object from that or report an error. This way the responsibility for unsuitable data sits at a clearly recognizable boundary.`,why:`A changed API format should trigger an understandable message instead of failing later at some arbitrary property.`,task:`Read the check conditions in order. Why is typeof value === "object" alone not enough? Which condition protects the access to value.name? Then add only the check for an empty name and explain which input is now rejected.`,explanation:`typeof null also gives object, so null must be excluded explicitly. The in check ensures the property exists; only after that is value.name accessible at all. The string check justifies the text type. trim() === "" rejects an empty name or one made up only of spaces. All conditions run at runtime; the return type Person is only the promise about the checked structure.`,question:`Why is a type assertion not enough for an API response?`,choices:[`APIs generally do not return objects.`,`An assertion performs no runtime check.`,`TypeScript cannot describe texts.`],feedback:`External data must be validated through executable checks. An as expression cannot guarantee their actual shape.`,code:`type Person = { name: string };
function readPerson(value: unknown): Person {
  if (typeof value !== 'object' || value === null ||
      !('name' in value) || typeof value.name !== 'string') {
    throw new Error('Invalid person');
  }
  return { name: value.name };
}
console.log(readPerson({ name: 'Ada' }));`,starter:`type Person = { name: string };
function readPerson(value: unknown): Person {
  if (typeof value !== 'object' || value === null ||
      !('name' in value) || typeof value.name !== 'string') {
    throw new Error('Invalid person');
  }
  return { name: value.name };
}
console.log(readPerson({ name: 'Ada' }));`,solution:`type Person = { name: string };
function readPerson(value: unknown): Person {
  if (typeof value !== 'object' || value === null ||
      !('name' in value) || typeof value.name !== 'string' ||
      value.name.trim() === '') {
    throw new Error('Invalid person');
  }
  return { name: value.name };
}
console.log(readPerson({ name: 'Ada' })); // { name: 'Ada' }`,codeNote:`A standalone parser for data that has already been read in, TypeScript 4.9 or newer. A real network request follows in the next lesson.`},"http-status-und-json":{title:`Checking HTTP and Content Separately`,body:`fetch returns a promise for an HTTP response. An HTTP error like 404 normally does not automatically lead to a rejected request. So check response.ok first. After that, reading with json can also fail, for example with invalid JSON. Even successfully read JSON does not yet have a checked practical shape. Keep these steps apart: transport, status, reading and validating. This makes error messages more precise and prevents a server error message from being processed by accident as a valid record.`,why:`A robust data-loading function detects both HTTP errors and unexpected content and reports them to its caller.`,task:`Break loadJson into four steps: request, status check, reading JSON, handling the type. Explain why a 404 response does not automatically end the function and why data is still unknown. Then change only the error message and predict when it appears.`,explanation:`fetch rejects only on network problems; a 404 or 500 response is at first a fulfilled promise with a response. That is why response.ok checks the status. json() can still fail if the content is not valid JSON. Even valid JSON is only unknown: its practical shape has not been checked yet. The changed message appears exactly when the status is outside the success range.`,question:`What does a fulfilled fetch request mean on its own?`,choices:[`An HTTP response exists whose status still needs to be checked.`,`The status is always 200.`,`The content already satisfies your TypeScript type.`],feedback:`Responses with 404 or 500 can fulfill fetch too. Status and data shape are separate checks.`,code:`async function loadJson(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data: unknown = await response.json();
  return data;
}`,starter:`async function loadJson(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("HTTP " + response.status);
  const data: unknown = await response.json();
  return data;
}`,solution:`async function loadJson(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Request failed: " + response.status);
  const data: unknown = await response.json();
  return data;
}`,codeNote:`Needs an environment with fetch, for example Node.js 22 with matching type definitions. A real URL and network access are required. The example only defines a function and starts no request.`},"parallel-oder-nacheinander":{title:`Starting Independent Tasks Together`,body:`Two independent asynchronous tasks don't have to start one after another. You can start both and wait for their promises together with Promise.all. The result contains the values in the order of the promises you passed, not in the order they finished. If one task fails, the combined promise is rejected. The remaining tasks are not automatically cancelled by this. So use this form deliberately for tasks whose combined result you need and whose start does not depend on each other.`,why:`Independent reads can run together, which removes unnecessary waiting between them.`,task:`Explain why both promises already exist before the await and why Promise.all still waits for both. What happens on a rejection? Then change only the order of the two values in Promise.all and predict how the extraction changes.`,explanation:`Promise.resolve creates immediately fulfilled promises; they run independently of each other. Promise.all waits for all of them and returns the results in the order of the input array. So the names on the left must match the position: if you swap the entries but not the destructuring, points gets the text and name gets the number. On a rejection, the combined promise is rejected; the remaining tasks keep running unless they are cancelled themselves.`,question:`What does Promise.all do on a rejection?`,choices:[`It guaranteed cancels all tasks.`,`It returns only the successful values.`,`It rejects without automatically cancelling other tasks.`],feedback:`Promise.all bundles results and errors, but it is not an automatic cancellation mechanism.`,code:`async function overview(): Promise<void> {
  const [name, points] = await Promise.all([
    Promise.resolve('Ada'),
    Promise.resolve(12),
  ]);
  console.log(name, points);
}
overview();`,starter:`async function overview(): Promise<void> {
  const [name, points] = await Promise.all([
    Promise.resolve("Ada"),
    Promise.resolve(12),
  ]);
  console.log(name, points);
}
overview();`,solution:`async function overview(): Promise<void> {
  const [points, name] = await Promise.all([
    Promise.resolve(12),
    Promise.resolve("Ada"),
  ]);
  console.log(name, points); // Ada 12
}
overview();`,codeNote:`A standalone simulation without a network. The square brackets on the left pull out the two results by destructuring.`},"eingabevertrag-festlegen":{title:`Stating a Checkable Contract`,body:`Before you extend a helper function, describe its contract: which inputs does it accept, which results does it return and how does it signal invalid inputs? A number type does not answer all practical questions. It also allows negative numbers and NaN, for example. A contract for quantities can therefore additionally require safe integers. Keep the check close to the entry point. A small clear contract is easier to test and use than many silent special rules.`,why:`Callers should know which values are allowed and whether an invalid value is rejected or silently changed.`,task:`Read the check and state the contract: which quantity is allowed, and which guarantees are missing for stock and quantity? What does the function return for stock = 10, quantity = 3, and what happens for quantity = 0? Then add only the check for stock and the boundary quantity > stock.`,explanation:`number also allows negative numbers, fractions, NaN and infinity; the check narrows the contract to non-negative safe integers. For stock = 10 and quantity = 3, the function returns 7. quantity = 0 stays allowed, because 0 is not negative and not greater than the stock. The second check handles the practical boundary: a reservation must not exceed the stock. Errors are thrown explicitly instead of silently returning a wrong value.`,question:`What guarantee is missing from the type number alone?`,choices:[`That the value is typed as a number.`,`That the value is a non-negative safe integer.`,`That numbers may be compared.`],feedback:`number describes a broad set of values. Practical restrictions must be checked explicitly.`,code:`function checkQuantity(quantity: number): number {
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new Error('Quantity must be a non-negative safe integer');
  }
  return quantity;
}`,starter:`function reserve(stock: number, quantity: number): number {
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new Error("Quantity must be a non-negative safe integer");
  }
  return stock - quantity;
}`,solution:`function reserve(stock: number, quantity: number): number {
  if (!Number.isSafeInteger(stock) || stock < 0 ||
      !Number.isSafeInteger(quantity) || quantity < 0) {
    throw new Error("Stock and quantity must be valid integers");
  }
  if (quantity > stock) throw new Error("Stock is not enough");
  return stock - quantity;
}`,codeNote:`A standalone function. The contract concerns values that are already numbers; unknown external data needs a type check beforehand.`},"grenzfaelle-systematisch-testen":{title:`Deriving Edge Cases from Rules`,body:`Good tests come from rules and risks, not from as many similar examples as possible. Distinguish an ordinary case, valid boundaries and invalid inputs. When you expect an error, check explicitly that an error really occurs. A test must not pass only because its check path was never reached. Small standalone checks are enough for learning here. In a team project, a test tool takes over running and reporting, while the practical expectations are still set by you.`,why:`Edge case tests find typical comparison errors and preserve agreed rejections during later changes.`,task:`Read the function and the two boundary tests. Explain why 0 and 100 are valid boundaries. Then add only the check that 101 is actually rejected, without confusing the test's own error with the expected error.`,explanation:`0 and 100 are the outermost allowed values; 0 / 100 is 0, 100 / 100 is 1. 101 lies outside and must trigger an error. The try block contains only the call, while noting the rejection and the check stand outside it. This way the test's own error cannot accidentally be counted as the expected rejection. A test that passes only because of a check path that is never reached would be worthless.`,question:`Why does the last check stand outside try?`,choices:[`So its own error isn't caught as the expected rejection.`,`Because if is forbidden in try.`,`So that 101 is allowed after all.`],feedback:`Only the function call should trigger the expected rejection. The test's own error must stay visible outwardly.`,code:`function square(value: number): number { return value * value; }
for (const [input, expected] of [[0, 0], [3, 9], [-2, 4]] as const) {
  if (square(input) !== expected) throw new Error('Square wrong');
}`,starter:`function percent(value: number): number {
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new Error('Out of range');
  }
  return value / 100;
}
if (percent(0) !== 0) throw new Error('Lower boundary');
if (percent(100) !== 1) throw new Error('Upper boundary');`,solution:`function percent(value: number): number {
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new Error('Out of range');
  }
  return value / 100;
}
if (percent(0) !== 0) throw new Error('Lower boundary');
if (percent(100) !== 1) throw new Error('Upper boundary');
let rejected = false;
try {
  percent(101);
} catch {
  rejected = true;
}
if (!rejected) throw new Error('101 was accepted');`,codeNote:`Standalone tests without a package. as const keeps the fixed test pairs for the type check here and validates no external data.`},"ki-aenderung-pruefen":{title:`Checking an AI Change for Behavior`,body:`An AI suggestion is a change that needs the same review as any other contribution. First read the requirement, then the diff, meaning the changed lines. For every change, ask which behavior it alters. Pay special attention to removed checks, new assertions and changed boundary values. A short plausible explanation is no substitute for evidence. Accept only changes you can follow, and add a test for the specific behavior at risk instead of merely retyping the suggested code.`,why:`Even well-worded AI suggestions can quietly weaken rules while type checking and simple success examples still pass.`,task:`Read the diff and the current function. Explain for which input the behavior changes and why the type check does not notice. Then fix only the operator and add tests for 17 and 18.`,explanation:`> 18 rejects exactly 18, while >= 18 allows 18. Only this boundary value changes; 17 and 19 behave the same. Both variants return string, so the type check sees no difference. The test for 18 fails with > and passes with >=; the test for 17 secures the other side. A plausible justification from the AI replaces no test at the boundary at risk.`,question:`Which evidence best evaluates this diff?`,choices:[`The AI calls it an optimization.`,`The function still has a return type.`,`A test for the changed boundary 18.`],feedback:`The relevant behavior change lies at the boundary value. That is exactly where the evidence must start.`,code:`// Diff to review:
// - if (age >= 18) return 'Access';
// + if (age > 18) return 'Access';
function access(age: number): string {
  if (age >= 18) return 'Access';
  return 'No access';
}`,starter:`// Suggestion:
// - if (age >= 18) return 'Access';
// + if (age > 18) return 'Access';
function access(age: number): string {
  if (age > 18) return 'Access';
  return 'No access';
}`,solution:`function access(age: number): string {
  if (age >= 18) return 'Access';
  return 'No access';
}
if (access(17) !== 'No access') throw new Error('17 must be rejected');
if (access(18) !== 'Access') throw new Error('18 must be allowed');`,codeNote:`The diff is shown as a comment; the function below shows the current contract. No AI connection or additional dependency is required.`},"refactoring-mit-verhaltensschutz":{title:`Refactoring Without Changing Rules`,body:`A refactoring changes the structure of the code while its agreed behavior is preserved. So first secure important examples, then change one manageable part. A common improvement is merging rules that are truly the same. Identical strings alone are not enough for that; what matters is the same practical meaning. Keep return values, error behavior and side effects in view during the change. If you implement a new requirement at the same time, it is harder later to see which change caused an error.`,why:`A commonly named rule can be understood and maintained in one place when several callers truly need the same decision.`,task:`Read both functions and compare their boundary. Explain why a shared function hasBulkDiscount must not change the behavior. Then extract only the rule and add checks for 9 and 10.`,explanation:`Both functions use exactly the same decision quantity >= 10; only their consequences differ. The shared function names this rule once. What matters is practical equality, not a coincidentally identical number. The tests at 9 and 10 prove the boundary is preserved: 9 belongs to Normal or 0, 10 to Discount or 5. A new requirement at the same time would mix up this evidence.`,question:`What characterizes a refactoring?`,choices:[`Every change automatically gets new functions.`,`The structure changes while the agreed behavior is preserved.`,`Tests are always removed.`],feedback:`Refactoring improves the structure. A changed discount boundary would instead be an additional behavior change.`,code:`function isAdult(age: number): boolean {
  return age >= 18;
}
function mayBook(age: number): boolean {
  return isAdult(age);
}`,starter:`function label(quantity: number): string {
  return quantity >= 10 ? 'Discount' : 'Normal';
}
function discountPercent(quantity: number): number {
  return quantity >= 10 ? 5 : 0;
}
console.log(label(10), discountPercent(10));`,solution:`function hasBulkDiscount(quantity: number): boolean {
  return quantity >= 10;
}
function label(quantity: number): string {
  return hasBulkDiscount(quantity) ? 'Discount' : 'Normal';
}
function discountPercent(quantity: number): number {
  return hasBulkDiscount(quantity) ? 5 : 0;
}
console.log(label(10), discountPercent(10)); // Discount 5
if (label(9) !== 'Normal' || discountPercent(9) !== 0) throw new Error('Boundary 9');
if (label(10) !== 'Discount' || discountPercent(10) !== 5) throw new Error('Boundary 10');`,codeNote:`A standalone structure example. Both functions explicitly use the same boundary; this implies no general equality of other practical rules.`},"abhaengigkeiten-testbar-machen":{title:`Treating Time as an Input`,body:`Some functions silently depend on the environment, such as the current time. This makes repeatable tests harder: the same call can return something different tomorrow. Make such a dependency an explicit input when the decision can be independent of how the value is obtained. A function then calculates the result from the values passed in, while the calling part of the program reads the real time. For this you need neither a big pattern nor an additional test package at first.`,why:`Explicit time values enable reliable tests right before, at and after an expiry time.`,task:`Explain why remainingTime with Date.now is hard to test and what passing nowMs improves. What does Math.max(0, ...) mean for an expired time? Then remove only Date.now and check two fixed points in time.`,explanation:`Date.now() reads a changing environment; the same call can return different results at different times. With nowMs as a parameter, obtaining the time is separated from calculating. Math.max prevents negative remaining time after expiry. The fixed values 800 and 1200 make the tests repeatable: 200 before expiry, 0 after. The calling part of the program can still pass Date.now().`,question:`Why is nowMs passed in?`,choices:[`So the decision can be checked with fixed times.`,`So the clock runs faster.`,`So TypeScript validates time values automatically.`],feedback:`The explicit input separates obtaining the time from the calculation and allows reproducible edge case tests.`,code:`function isExpired(expiryMs: number, nowMs: number): boolean {
  return nowMs >= expiryMs;
}
console.log(isExpired(1000, 999));
console.log(isExpired(1000, 1000));`,starter:`function remainingTime(expiryMs: number): number {
  return expiryMs - Date.now();
}
// Tests would depend on the current time.`,solution:`function remainingTime(expiryMs: number, nowMs: number): number {
  return Math.max(0, expiryMs - nowMs);
}
if (remainingTime(1000, 800) !== 200) throw new Error('Remaining time before expiry');
if (remainingTime(1000, 1200) !== 0) throw new Error('Remaining time after expiry');`,codeNote:`A standalone calculation with millisecond values. In the real caller, Date.now() can supply the current time; tests use fixed numbers.`},"abschlussprojekt-bestellpruefung":{title:`Final Project: Checking an Order`,body:`To finish, you combine input checking, type model, calculation and tests in a small order check. The input counts as unknown, even if the local example looks correct. Only after checked properties does a usable record arise. Keep this boundary separate from the price calculation, so both tasks stay manageable. Use safe whole cent amounts and also check the calculated result. The project is deliberately local: a later API connection can use the same validation without rewriting the practical rule.`,why:`A complete small data path shows how TypeScript promises, real runtime checks and behavior tests work together.`,task:`Follow the data path from unknown to the output. Which invalid values get through the existing checks? Why can even a formally valid order produce an unsafe sum? Then add only the missing number checks as well as the tests for success, zero quantity, text quantity and overflow.`,explanation:`read checks the object shape and the types, but not the practical number boundaries: a negative price or an unsafe integer would get through. totalCent multiplies without checking the result; two valid factors can produce an unsafe sum. The added conditions exclude negative, fractional and unsafely large values, and the sum check catches the overflow. The tests secure success (750), zero quantity (0), text quantity and overflow. The type Order describes only the checked result; it replaces no runtime check of external data.`,question:`Which task remains necessary despite the type Order?`,choices:[`Confirm all values unchecked with as.`,`Accept every number automatically as a price.`,`Check external inputs and practical number boundaries at runtime.`],feedback:`The type supports your own code. Only executable validation and result checks secure the assumed rules for values that are actually read in.`,code:`type Order = { priceCent: number; quantity: number };
function totalCent(order: Order): number {
  const sum = order.priceCent * order.quantity;
  if (!Number.isSafeInteger(sum)) throw new Error('Sum too large');
  return sum;
}`,starter:`type Order = { priceCent: number; quantity: number };
function read(value: unknown): Order {
  if (typeof value !== 'object' || value === null ||
      !('priceCent' in value) || typeof value.priceCent !== 'number' ||
      !('quantity' in value) || typeof value.quantity !== 'number') {
    throw new Error('Invalid order');
  }
  return { priceCent: value.priceCent, quantity: value.quantity };
}
function totalCent(order: Order): number {
  return order.priceCent * order.quantity;
}
const input: unknown = { priceCent: 250, quantity: 3 };
console.log(totalCent(read(input)));`,solution:`type Order = { priceCent: number; quantity: number };
function read(value: unknown): Order {
  if (typeof value !== 'object' || value === null ||
      !('priceCent' in value) || typeof value.priceCent !== 'number' ||
      !Number.isSafeInteger(value.priceCent) || value.priceCent < 0 ||
      !('quantity' in value) || typeof value.quantity !== 'number' ||
      !Number.isSafeInteger(value.quantity) || value.quantity < 0) {
    throw new Error('Invalid order');
  }
  return { priceCent: value.priceCent, quantity: value.quantity };
}
function totalCent(order: Order): number {
  const sum = order.priceCent * order.quantity;
  if (!Number.isSafeInteger(sum)) throw new Error('Sum too large');
  return sum;
}
const input: unknown = { priceCent: 250, quantity: 3 };
if (totalCent(read(input)) !== 750) throw new Error('Wrong sum');
if (totalCent(read({ priceCent: 250, quantity: 0 })) !== 0) throw new Error('Zero quantity');
for (const invalid of [
  { priceCent: 250, quantity: '3' },
  { priceCent: Number.MAX_SAFE_INTEGER, quantity: 2 },
]) {
  let rejected = false;
  try { totalCent(read(invalid)); } catch { rejected = true; }
  if (!rejected) throw new Error('Invalid case was accepted');
}
console.log('All checks passed');`,codeNote:`A local final project without imports, network or packages. The calculation assumes validated non-negative values; the parser in the solution produces these for the data path.`}};export{t as lessons,e as tracks};