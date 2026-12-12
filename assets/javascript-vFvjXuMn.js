var e={foundations:{title:`Your First JavaScript Steps`,level:`Beginner`,description:`From your first value to your own function: one new idea per lesson.`},core:{title:`Using JavaScript Deliberately`,level:`Intermediate`,description:`Objects, references, data processing and real JavaScript modules.`},runtime:{title:`Runtime, Errors and Interfaces`,level:`Advanced`,description:`Checkable contracts, asynchronous flows and reliable API boundaries.`},professional:{title:`Changing and Shipping Professionally`,level:`Practice`,description:`Contracts, meaningful checks, AI reviews and your own final project.`}},t={"variables-output":{title:`One Value, One Name, One Output`,body:`A program is made of statements that are read in order. The first line uses const to create a variable: a name for a value. To the right of the equals sign is the text in quotation marks. To the left is the variable name. console.log is a ready-made output command in JavaScript. You don't have to build it yourself. Between its parentheses you write the value you want to see. Here, the semicolon marks the end of a statement.`,why:`With named values and visible output, you can follow your first programs.`,task:`Read the code from top to bottom: Which value is stored in name, and which output do you predict before name is read? Optionally, make a small change: replace only the text in name with your own name and predict the new output.`,explanation:`First, name receives the text Ada as its value. Only the next line reads that value with console.log(name); the output is therefore Ada and not the identifier name. If you replace the text with Mina, only this stored value changes, and so does the output.`,question:`What appears for console.log(name) when name contains the text Ada?`,choices:[`Ada`,`name`,`const`],feedback:`Without quotation marks, JavaScript reads the value of the variable name. It does not print its identifier.`,code:`const name = 'Ada';
console.log(name);`,starter:`const name = 'Ada';
console.log(name);`,solution:`const name = 'Mina';
console.log(name); // Prediction: Mina`,codeNote:`Runs in a browser console or with Node.js. The output appears in the respective console.`},"number-values":{title:`Numbers as Values`,body:`You write a number without quotation marks. This tells JavaScript it is a number value rather than text. Decimal places are separated with a period in a program, even if you write a comma in German. A minus sign in front of the number marks a negative value. With const you can also name numbers and then print them. Choose a name that explains the meaning, so you don't have to guess later what a single number stands for.`,why:`Prices, temperatures and quantities need number values.`,task:`Follow the value in price: Is 12.5 a number or text here, and which output do you expect? Check why the period and the absence of quotation marks determine the meaning. Optionally, change price to -2.5 and predict which output appears instead.`,explanation:`12.5 has no quotation marks, so price stores the number value 12.5; the period separates the decimal places. console.log prints 12.5. 12.50 would be read as the same number value, because a zero after the last decimal place does not change the value.`,question:`Which notation is a decimal number in JavaScript?`,choices:[`'12.5'`,`12.5`,`12,5`],feedback:`The period separates decimal places. Quotation marks would turn it into text; a comma is not a decimal separator.`,code:`const temperature = -2.5;
console.log(temperature);`,starter:`const price = 12.5;
console.log(price);`,solution:`const price = 12.5;
console.log(price); // Prediction: 12.5`,codeNote:`Browser console or Node.js; decimal numbers use a period.`},"text-values":{title:`Joining Text`,body:`Text values are also called strings. Their quotation marks delimit the content and are not part of the output. With the plus sign you can join two texts together. JavaScript adds no spaces: a space must be part of one of the texts. An empty text is also a valid value. At first, use text on both sides of the plus sign so the meaning stays clear. A understandable variable name helps you reuse the finished text later.`,why:`Greetings and labels often consist of fixed and changing parts of text.`,task:`Read the assembly of display step by step: Which partial texts are joined, where does the space come from, and which output do you predict? Optionally, change only place to a different name and follow which part of the output changes and which stays the same.`,explanation:`The plus sign appends the content of place to the fixed text. The space is already in the first text after the colon; JavaScript adds none. The output is therefore Goal: Berlin. A different value in place replaces only the second part.`,question:`What does 'Good' + 'Day' produce?`,choices:[`Good Day`,`Good+Day`,`GoodDay`],feedback:`When joining, only the existing characters are kept. For a gap you need a space inside the text.`,code:`const name = 'Ada';
const greeting = 'Hello ' + name;
console.log(greeting);`,starter:`const place = 'Berlin';
const display = 'Goal: ' + place;
console.log(display);`,solution:`const place = 'Berlin';
const display = 'Goal: ' + place;
console.log(display); // Prediction: Goal: Berlin`,codeNote:`Browser console or Node.js.`},"mutable-state":{title:`Changing a Value with let`,body:`Some values stay the same during a flow, others change. For a variable to which you want to assign a different value later, you use let. On the first line, let comes before the name. For a later assignment, you write only the name and the equals sign. The old value is replaced. const, by contrast, prevents this reassignment. Use const as your starting point and let when your flow actually needs a change.`,why:`An order status can change during processing.`,task:`Follow status across both outputs: What value does the variable have at the first output, and which after the second assignment has run? Optionally, change only the new value to "shipped" and predict that the first output stays unchanged.`,explanation:`The first output reads open, because the assignment to done or shipped only comes afterwards. This later assignment needs no new let; it replaces the existing value. The second output is therefore the new value, while the first was already printed.`,question:`Which declaration allows a new assignment later?`,choices:[`let`,`const`,`console.log`],feedback:`let allows a new assignment. const binds the name permanently to the initial value.`,code:`let status = 'open';
console.log(status);
status = 'done';
console.log(status);`,starter:`let status = 'open';
console.log(status);
status = 'done';
console.log(status);`,solution:`let status = 'open';
console.log(status); // 1st prediction: open
status = 'shipped';
console.log(status); // 2nd prediction: shipped`,codeNote:`The statements run from top to bottom in a browser console or Node.js.`},arithmetic:{title:`Calculating with Numbers`,body:`With numbers, the plus sign means addition. Other operators are minus, the asterisk for multiplication and the slash for division. JavaScript first evaluates the expression to the right of the equals sign and then stores the result. As in written arithmetic, multiplication and division come before addition and subtraction. Parentheses set a different order. For now, keep all the values you use as numbers: mixing text and numbers can give surprising results with the plus sign, because plus also joins texts.`,why:`Totals and quantities can be calculated from a few starting values.`,task:`Work out the expression in total in your head: Which partial calculation happens first, and which sum do you predict? Then mentally check the edge case shipping equal to 0. Optionally, change only shipping to 0 and predict the new output.`,explanation:`Multiplication comes before addition: first price times quantity gives 12, and only then is shipping added. total receives 14 and exactly this number is printed. A parenthesis that sets a different partial calculation first would change the result.`,question:`What is the result of (2 + 3) * 4?`,choices:[`14`,`20`,`24`],feedback:`The parenthesis is evaluated first: 2 + 3 gives 5, and then 5 * 4 gives 20.`,code:`const price = 4;
const quantity = 3;
const total = price * quantity;
console.log(total);`,starter:`const price = 3;
const quantity = 4;
const shipping = 2;
const total = price * quantity + shipping;
console.log(total);`,solution:`const price = 3;
const quantity = 4;
const shipping = 2;
const total = price * quantity + shipping;
console.log(total); // Prediction: 3 * 4 = 12, 12 + 2 = 14`,codeNote:`Browser console or Node.js. In later applications, money amounts are often stored in whole cents.`},comparisons:{title:`Comparing Values`,body:`A comparison answers a question with true or false. These two values are called boolean values and appear in code without quotation marks. With === you check whether two values are equal, including their type. With >, <, >= and <= you compare sizes. The single equals sign remains an assignment and is not a comparison. Feel free to store the result in a variable whose name shows the question being answered.`,why:`Rules such as a minimum age need clear yes-or-no results.`,task:`Read the comparison in empty as a yes-or-no question: Which boolean value does empty get when stock equals 0, and which when stock equals 1? Predict both outputs before you check the variable. Optionally, change only stock to 1 and follow the effect.`,explanation:`When stock equals 0, the right and left values are the same number 0; the comparison returns true and empty gets true. With stock equal to 1, the same question would be false, so empty would contain false. A text value in quotation marks would also not be equal because of its type.`,question:`What does 3 === '3' produce?`,choices:[`true`,`3`,`false`],feedback:`The left side is a number, the right side is text. === takes this difference into account.`,code:`const age = 18;
const isAdult = age >= 18;
console.log(isAdult);`,starter:`const stock = 0;
const empty = stock === 0;
console.log(empty);`,solution:`const stock = 0;
const empty = stock === 0;
console.log(empty); // Prediction: true; with stock = 1 it would be false`,codeNote:`Browser console or Node.js. === avoids automatic type conversions in an equality comparison.`},"boolean-logic":{title:`Combining Conditions`,body:`Several boolean values can be combined into one shared condition. For booleans, && means "and": both sides must be true. || means "or": at least one side must be true. An exclamation mark inverts a boolean value. Start with boolean values that already have names, so you can read the rule. When several combinations come together, parentheses help readability. In this lesson we deliberately use only true and false as inputs.`,why:`Access often depends on more than one requirement.`,task:`Follow the condition for discount with both input values: Why does voucher or member give true here, even though one side is false? Also check both false values mentally. Optionally, set only member to false and predict the new output.`,explanation:`The or sign requires at least one true side. member is true, so discount gets true. If both sides were false, the result would be false too. With the and sign, by contrast, both sides would have to be true.`,question:`When does a && b give true for boolean values?`,choices:[`When both are true`,`When at least one is true`,`When both are false`],feedback:`&& requires both requirements at the same time. For at least one true requirement, use ||.`,code:`const loggedIn = true;
const enabled = false;
const access = loggedIn && enabled;
console.log(access);`,starter:`const voucher = false;
const member = true;
const discount = voucher || member;
console.log(discount);`,solution:`const voucher = false;
const member = true;
const discount = voucher || member;
console.log(discount); // Prediction: true; with member = false it would be false`,codeNote:`Browser console or Node.js.`},"if-condition":{title:`Running a Statement Only Sometimes`,body:`With if you decide whether a section is executed. After if comes a condition in round parentheses. The curly braces enclose the statements that run only when the condition is true. If the condition is false, that section is skipped. Then execution continues below the block. Indent the content so it is clear what belongs to it. A comparison from the previous lesson can serve directly as the condition, without an additional result variable.`,why:`A hint should appear only when its requirement is met.`,task:`Check the condition with temperature equal to 7: Which line runs, and which output do you predict? Then follow the same code mentally with 15. Optionally, change only temperature to 15 and predict what is left.`,explanation:`At 7, less than 10 is true, so the output in the block runs. At 15 the condition is false; the block is skipped and execution continues below. The condition switches off only the block, not the whole program.`,question:`What happens to the if block when the condition is false?`,choices:[`The whole program ends`,`The block is skipped`,`The block runs twice`],feedback:`Only the conditional block is skipped. Following statements keep running.`,code:`const stock = 0;
if (stock === 0) {
  console.log('Please reorder');
}
console.log('Check finished');`,starter:`const temperature = 7;
if (temperature < 10) {
  console.log('Take a jacket');
}`,solution:`const temperature = 15;
if (temperature < 10) {
  console.log('Take a jacket');
} // Prediction for 15: no output from the block`,codeNote:`Browser console or Node.js.`},"else-alternative":{title:`Choosing an Alternative with else`,body:`An else block adds an alternative to the if block. If the condition is true, the first block runs. Otherwise the second one runs. Of these two paths, exactly one is chosen. No new condition follows else: it covers the other case of the existing check. You can write shared statements after both blocks. Pay special attention to boundary values, such as whether an age of exactly 18 already belongs to the first path or still to the second.`,why:`Many responses need both a success case and an understandable alternative.`,task:`Follow both paths at the boundary: Which output does points equal to 49 give, and which does exactly 50 give? Predict why exactly one block runs. Optionally, change points to 50 and predict the new output.`,explanation:`49 is less than 50, so the else branch runs with "Keep practicing". The greater-than-or-equal sign includes 50: at exactly 50 the condition is true and only the first block runs. Both blocks are never active together.`,question:`How many of the two blocks run in an if with else?`,choices:[`Always both`,`None`,`Exactly one`],feedback:`The condition decides between two paths. else is the alternative, not an additional independent step.`,code:`const age = 18;
if (age >= 18) {
  console.log('Adult');
} else {
  console.log('Not yet an adult');
}`,starter:`const points = 49;
if (points >= 50) {
  console.log('Passed');
} else {
  console.log('Keep practicing');
}`,solution:`const points = 50;
if (points >= 50) {
  console.log('Passed');
} else {
  console.log('Keep practicing');
}`,codeNote:`Browser console or Node.js.`},"simple-arrays":{title:`Several Values in a List`,body:`An array groups several values into an ordered list. You write the values between square brackets and separate them with commas. Each entry has a position, the index. JavaScript starts at index 0, so the second entry is at position 1. With square brackets after the variable name you read an entry. The property length gives the number of entries. For a filled list, the count and the last index therefore differ by one.`,why:`Names, measurements and tasks can be handled as a related collection.`,task:`Read the list and the accesses separately: Which entry does index 1 return, and which number does length return? Predict both outputs. Optionally, change only the index to 0 and follow which entry appears instead.`,explanation:`Counting starts at 0: Bonn is at index 0, Kiel at index 1 and Ulm at index 2. length, by contrast, counts all three entries and is not a position. The last valid index is therefore one less than length.`,question:`Which index denotes the first entry?`,choices:[`0`,`1`,`length`],feedback:`Indexes start at 0. length describes the count and is not the index of the first entry.`,code:`const names = ['Ada', 'Linus', 'Grace'];
console.log(names[0]);
console.log(names.length);`,starter:`const places = ['Bonn', 'Kiel', 'Ulm'];
console.log(places[1]);
console.log(places.length);`,solution:`const places = ['Bonn', 'Kiel', 'Ulm'];
console.log(places[1]); // Prediction: Kiel
console.log(places.length); // Prediction: 3`,codeNote:`Browser console or Node.js. Access outside the list returns undefined, meaning no existing entry.`},"for-loop":{title:`Going Through a List with for`,body:`A for loop repeats a block. Its head has three parts: a start value, a condition and a change after each pass. Here the index starts at 0. As long as it is less than the list length, the matching entry is printed. Then i = i + 1 raises the index by one. Before the next pass, the condition is checked again. The strict less-than check prevents access past the end of the list and ensures the loop ends.`,why:`You can process lists of any length without writing each output individually.`,task:`Follow i through all passes: Which values does i take, which entry is read each time, and at which value does the loop end? Predict the outputs in order. Optionally, change only one price in the list and follow which output changes.`,explanation:`i starts at 0 and is increased by one after each pass. As long as i is less than length, prices[i] is read: 3, then 5, then 8. When i equals 3, the condition is false, because index 3 lies beyond the list; the loop ends.`,question:`Why is it i < prices.length here instead of <=?`,choices:[`Because the first value is skipped`,`Because length is already past the last index`,`Because arrays allow only two entries`],feedback:`With three entries, only 0, 1 and 2 are valid indexes. Index 3 is already beyond them.`,code:`const names = ['Ada', 'Grace'];
for (let i = 0; i < names.length; i = i + 1) {
  console.log(names[i]);
}`,starter:`const prices = [3, 5, 8];
for (let i = 0; i < prices.length; i = i + 1) {
  console.log(prices[i]);
}`,solution:`const prices = [3, 5, 8];
for (let i = 0; i < prices.length; i = i + 1) {
  console.log(prices[i]); // i = 0, 1, 2 give 3, 5, 8 in order
}`,codeNote:`Browser console or Node.js. Keep the increment and the limiting condition.`},"reading-errors":{title:`Reading and Narrowing Down Errors`,body:`An error message is a pointer to a specific place, not a judgment of your abilities. First read the error type and the message, then the line given in your code. A ReferenceError can point to an unknown variable name. Upper and lower case matter: price and Price are different names. Compare use and declaration character by character. Change only the suspected cause first and run the small snippet again, so you can attribute the effect.`,why:`Reading systematically saves random changes and makes errors fixable.`,task:`Read declaration and use character by character: Which name is declared, which is read when printing, and which error message do you expect? Name the smallest fix without changing the price. Optionally, correct only the spelling on the second line and predict the output.`,explanation:`What is declared is price with a lowercase first letter. The second line reads Price with a capital P; this name was not declared, so JavaScript reports a ReferenceError. After the fix, the output reads the same variable price, and the value 12 stays unchanged.`,question:`What do you check first for "Price is not defined"?`,choices:[`The internet connection`,`The number of comments`,`Spelling and declaration of Price`],feedback:`The message concerns a name that cannot be resolved. First check whether it was declared and spelled correctly.`,code:`const price = 12;
console.log(price);`,starter:`const price = 12;
console.log(Price);`,solution:`const price = 12;
console.log(price); // Fix: same spelling as in the declaration`,codeNote:`The example runs. The starter deliberately contains a ReferenceError; the exact message depends on the runtime.`},"first-function":{title:`Naming a Flow Yourself`,body:`A function of your own bundles statements under one name. With function, a name and round parentheses you create it. Its body sits between curly braces. The definition alone does not yet run this body. Only a call with the name and round parentheses starts it. This way you can use the same flow several times. This first function takes no inputs yet and returns no result of its own; it only performs its fixed output.`,why:`Recurring steps need only one shared definition.`,task:`Read the definition and the call separately: What happens when only the definition is read, and what happens only at the call notice? Predict the output for one call. Optionally, add a second call and follow how often the body runs.`,explanation:`The definition only sets which statements belong to the name notice; it prints nothing yet. Each call starts the body again. With two calls, "Take a break" therefore appears twice, even though the body is written only once.`,question:`When does the body of such a function run?`,choices:[`At the call`,`Only when the definition is written`,`At every variable name`],feedback:`The definition makes the function available. A call such as notice() starts its statements.`,code:`function greet() {
  console.log('Welcome!');
}
greet();`,starter:`function notice() {
  console.log('Take a break');
}
notice();`,solution:`function notice() {
  console.log('Take a break');
}
notice();
notice(); // Prediction: The output appears twice`,codeNote:`Browser console or Node.js. console.log remains the ready-made output command inside your own function.`},"parameters-return":{title:`Accepting Inputs, Returning Results`,body:`A parameter is a name for an input of your function. It stands in the round parentheses of the definition. At the call you put a concrete value there, the argument. With return, the function hands a result back to the calling place and ends this call. You can store this result or process it further. A return value is not console output: console.log displays something, while return makes a value available to the rest of the program.`,why:`A calculation becomes reusable with different inputs and can later be tested specifically.`,task:`Follow the call gross(100) through the function: Which value arrives as net, what does return deliver to the call site, and which line makes the result visible? Predict the output. Optionally, change only the argument to 50 and predict the new result with a reason.`,explanation:`At the call, 100 becomes the value of the parameter net. return ends the call with the value 119; this value then sits in the outer console.log statement and becomes visible only there. Parameter and return value carry the value, console.log only displays it.`,question:`What is return for?`,choices:[`For automatic display`,`For returning to the calling place`,`For renaming all variables`],feedback:`return delivers a value and ends the current function call. For visible output you still need something like console.log.`,code:`function double(number) {
  return number * 2;
}
const result = double(4);
console.log(result);`,starter:`function gross(net) {
  return net * 1.19;
}
console.log(gross(100));`,solution:`function gross(net) {
  return net * 1.19;
}
console.log(gross(100)); // net is 100, return delivers 119, console.log shows 119`,codeNote:`Browser console or Node.js.`},"object-properties":{title:`Related Data as an Object`,body:`An object groups named properties. Unlike an array, you don't access it through a numbered position but through a matching name. Inside curly braces are pairs of key and value, separated by a colon. You separate several pairs with commas. Dot notation reads a property. A property can in turn contain text, a number, a boolean or a collection. Start with a few properties that together describe exactly one thing.`,why:`A product needs a name and a price, without losing which belongs to which.`,task:`Read the object book as key-value pairs: Which property belongs to the title, which to the page count, and which output does book.pages return? Also check why access by name is safer to read than by position. Optionally, change only the page count and predict the new output.`,explanation:`title and pages are named properties of the same book. The dot notation book.pages looks up the key pages and reads its value 120. Unlike a list, the meaning does not depend on a numbered position.`,question:`How do you read the price from product?`,choices:[`product.price`,`product[price without quotation marks]`,`price.product`],feedback:`Dot notation names the object first and then the property. An alternative would be product['price'].`,code:`const product = { name: 'Notebook', price: 3 };
console.log(product.name);
console.log(product.price);`,starter:`const book = { title: 'Discovering JavaScript', pages: 120 };
console.log(book.pages);`,solution:`const book = { title: 'Discovering JavaScript', pages: 120 };
console.log(book.pages); // Prediction: 120`,codeNote:`Browser console or Node.js.`},"reference-identity":{title:`References and Shared Changes`,body:`With objects, an assignment does not take an independent copy of all the contents. Two variables can point to the same object. If you then change a property through one name, the change is also visible through the other. const only prevents a new assignment to the variable, not changes to the object. With the notation { ...original } you create a shallow copy. Its direct properties are taken over; contained objects, however, remain shared references.`,why:`Unintended shared changes are a common cause of hard-to-explain program errors.`,task:`Check the line copy equal to original like a review finding: Does it create a second copy or a second name for the same object? Predict the two outputs and name the line that changes original against expectation. Optionally, replace only this assignment with a shallow copy and follow both values again.`,explanation:`In the starter, original and copy point to the same object; copy.price equal to 5 therefore also changes original, and both outputs would be 5. With the spread notation a new shallow copy is created: only its direct property price becomes 5, and original stays at 3. Contained objects would still be shared in a shallow copy.`,question:`What does const protect for an object?`,choices:[`All nested properties`,`The binding of the variable`,`Every other reference`],feedback:`const prevents, for example, original = anotherObject. original.price = 5 remains allowed.`,code:`const original = { name: 'Ada' };
const alias = original;
alias.name = 'Grace';
console.log(original.name);`,starter:`const original = { price: 3 };
const copy = original;
copy.price = 5;
console.log(original.price, copy.price);`,solution:`const original = { price: 3 };
const copy = { ...original };
copy.price = 5;
console.log(original.price, copy.price); // Prediction: 3 and 5`,codeNote:`Browser console or Node.js. The three dots here are the spread syntax for copying direct properties.`},"array-transformations":{title:`Processing Lists with map and filter`,body:`Arrays come with ready-made methods for typical tasks. map produces a new result value for each entry. filter keeps only entries for which a check returns true. Both methods receive a function that they call for the entries: a callback. You can pass an already defined function without calling it yourself with parentheses. The methods produce new arrays. Our callbacks do not change their inputs, so the original list stays intact and easy to follow.`,why:`Price lists and search results can be prepared with clearly named processing steps.`,task:`Check the review suggestion on each entry of values: What does atLeastTen return for 4, 10 and 15, and what does map do with these results instead of keeping the numbers? Predict the output of the starter, name the wrong method and the edge case 10. Optionally, replace only the method with filter and follow the new list.`,explanation:`The check function returns false for 4, and true for 10 and 15. map turns every entry into exactly this false or true, so a list of boolean values would result. filter, by contrast, keeps the original numbers whose check is true; 10 is included because of greater than or equal, so the selection is 10 and 15.`,question:`Why is there no call after the name in filter(atLeastTen)?`,choices:[`Because the function never runs`,`Because filter accepts only text`,`Because filter calls the function itself later`],feedback:`The function itself is passed. filter supplies the current entry on each of its calls.`,code:`function double(number) {
  return number * 2;
}
const numbers = [1, 2, 3];
const doubled = numbers.map(double);
console.log(doubled);`,starter:`function atLeastTen(number) {
  return number >= 10;
}
const values = [4, 10, 15];
const selection = values.map(atLeastTen);
console.log(selection);`,solution:`function atLeastTen(number) {
  return number >= 10;
}
const values = [4, 10, 15];
const selection = values.filter(atLeastTen);
console.log(selection); // Prediction: [10, 15]`,codeNote:`Browser console or Node.js. map and filter are array methods, not additionally installed libraries.`},"arrow-functions":{title:`Short Functions with Arrow Notation`,body:`Arrow notation is another way to create a function. To the left of the arrow are its parameters, to the right is the body. With exactly one expression and no curly braces, its value is returned directly. With curly braces you need return again for a result. This form is common for short callbacks. It is not interchangeable with a normal function everywhere, especially with the keyword this. For our pure calculations, this difference doesn't matter yet.`,why:`You will often read arrow functions in modern JavaScript and want to recognize their return value.`,task:`Read the callback as a reviewer: Is number plus 1 only computed or also returned, and which list do you predict for increased? Distinguish a block body with curly braces from an expression body without braces. Optionally, fix only the callback with return or as an expression body.`,explanation:`In the starter, number plus 1 is a statement in the block, but without return. The expression is computed and discarded; the callback returns undefined for every entry. With return, or without block braces as an expression body, the value becomes the result of map instead.`,question:`What does (number) => number * 2 return for the input 3?`,choices:[`6`,`undefined`,`number`],feedback:`Without block braces, the expression to the right of the arrow automatically becomes the return value.`,code:`const prices = [3, 5];
const doubled = prices.map((price) => price * 2);
console.log(doubled);`,starter:`const numbers = [1, 4, 9];
const increased = numbers.map((number) => {
  number + 1;
});
console.log(increased);`,solution:`const numbers = [1, 4, 9];
const increased = numbers.map((number) => {
  return number + 1;
});
console.log(increased); // Prediction: [2, 5, 10]`,codeNote:`Browser console or Node.js. A function without an explicit or implicit return value returns undefined.`},"missing-values":{title:`Handling Missing Values Deliberately`,body:`JavaScript distinguishes several kinds of "nothing". undefined arises, for example, when you read a missing property. null is often set deliberately as an empty value. The number 0 and an empty text, by contrast, are existing values. The operator ?? uses its right-hand fallback value only when the left side is null or undefined. This sets it apart from ||, which also falls back for 0, false and empty text. Choose the rule by the meaning of your data, not by the shortest notation.`,why:`A valid quantity of zero items must not be accidentally replaced by a default value.`,task:`Check the suggestion against two cases: limit is explicitly 0, and limit is missing entirely. Which output does the or sign give in the first case, and why does that contradict the contract? Then predict what the nullish operator must return in both cases.`,explanation:`The or sign falls back for every falsy value, including the existing number 0; the starter returns 20 instead of the set limit. The operator ?? falls back only for null or undefined. It keeps 0 and returns the fallback 20 only when the value is missing.`,question:`For which left value does ?? use the fallback?`,choices:[`0`,`undefined`,`''`],feedback:`Only null and undefined trigger the fallback. Empty texts and false can also be valid inputs.`,code:`const setting = { amount: 0 };
console.log(setting.amount ?? 1);
console.log(setting.limit ?? 10);`,starter:`const options = { limit: 0 };
const limit = options.limit || 20;
console.log(limit);`,solution:`const options = { limit: 0 };
const limit = options.limit ?? 20;
console.log(limit); // Prediction: 0; if limit is missing entirely, it would be undefined and the fallback 20`,codeNote:`Runs in current browsers and current Node.js versions.`},"scope-closures":{title:`Scope and Closures`,body:`A variable is not automatically visible everywhere. let and const belong to the surrounding block; parameters belong to the function call. An inner function can also access variables of its outer function. This access is kept when the inner function is returned. This is called a closure. Each call of the outer function creates its own scope. With this you can build a function with a fixed setting, without storing that setting as a global variable for the whole program.`,why:`Independent configured functions avoid accidentally shared global state.`,task:`Check the inner function for its scope: Does it use the parameter factor from withFactor or a fixed value? Predict triple(4) for the starter and compare it with the expectation from the name triple. Optionally, fix only the expression in the callback.`,explanation:`The starter ignores factor and multiplies by a fixed 2; triple(4) would be 8, not the expectation from withFactor(3). In the fix, the returned function keeps access to the parameter of its own call, so factor equals 3. Each call of withFactor creates its own scope.`,question:`What does a closure keep?`,choices:[`Every variable on the computer`,`Only its own source text`,`Access to its outer scope`],feedback:`A closure connects a function with its surrounding scope, even after the outer call has ended.`,code:`function withSurcharge(surcharge) {
  return (price) => price + surcharge;
}
const withShipping = withSurcharge(3);
console.log(withShipping(10));`,starter:`function withFactor(factor) {
  return (number) => number * 2;
}
const triple = withFactor(3);
console.log(triple(4));`,solution:`function withFactor(factor) {
  return (number) => number * factor;
}
const triple = withFactor(3);
console.log(triple(4)); // Prediction: 12`,codeNote:`Browser console or Node.js. The returned function keeps access to surcharge.`},"es-modules":{title:`Splitting Code into Real Modules`,body:`A module is a file with its own scope. export makes selected values available to other modules. import brings these values in there under a name. A relative path starts, for example, with ./ and refers to a neighboring file. Named exports are listed in curly braces when imported. This keeps helper details inside a file while a small public interface becomes visible. In Node.js, the extension .mjs makes clear that the file should be treated as an ECMAScript module.`,why:`Separate modules keep growing programs understandable and make calculations reusable.`,task:`Check both file sections as a contract between the modules: Is halve provided or only defined, and can start.mjs therefore find the name? Name the missing word and predict the output after the fix. Optionally, fix only the export line in calc.mjs.`,explanation:`In the starter, halve exists only inside calc.mjs; without export, the named import cannot find the name there. With export, the file provides exactly this name. The import in start.mjs names the same name and the relative path, after which halve(10) returns the value 5.`,question:`What does ./calc.mjs mean in this example?`,choices:[`A file in the same folder`,`A package from the internet`,`A global variable`],feedback:`./ begins a relative path from the importing module. The file must actually exist there.`,code:`// File: calc.mjs
export function double(number) {
  return number * 2;
}

// File: start.mjs
import { double } from './calc.mjs';
console.log(double(5));`,starter:`// File: calc.mjs
function halve(number) {
  return number / 2;
}

// File: start.mjs
import { halve } from './calc.mjs';
console.log(halve(10));`,solution:`// File: calc.mjs
export function halve(number) {
  return number / 2;
}

// File: start.mjs
import { halve } from './calc.mjs';
console.log(halve(10)); // Prediction: 5`,codeNote:`Save the two sections as separate files in the same folder. Run with node start.mjs in Node.js; do not paste them together into one console.`},"json-boundary":{title:`JSON Is Text, Not an Object`,body:`JSON is a text format for exchanging data. It resembles JavaScript objects but requires, for example, double quotation marks around property names. JSON.parse turns valid JSON text into JavaScript values. JSON.stringify conversely produces JSON text. Functions are not part of the JSON data model. A successful conversion also does not yet guarantee data that makes sense for your domain: a price can still appear in the text as the wrong type. So separate reading the format from checking the expected contents.`,why:`Stored settings and API responses are often transported as JSON.`,task:`Read the JSON text and the types after parse carefully: Is amount a number or text in the text, and what happens with data.amount plus 1 in each case? Predict the output of the starter, name the unchecked assumption and a check point before calculating.`,explanation:`In the JSON text, 2 is in quotation marks, so amount is text after parse. The plus sign then joins text and gives the text 21, not the number 3. parse guarantees only valid JSON text, not the types your domain expects; so the number must be checked before calculating, before stringify may produce a new text at all.`,question:`What does JSON.parse guarantee on success?`,choices:[`That every field is correct for the domain`,`That the text was valid JSON`,`That all numbers are positive`],feedback:`The format was read. Which fields must be present and which values are allowed is for your program to check.`,code:`const text = '{"name":"Notebook","price":3}';
const product = JSON.parse(text);
console.log(product.price);
console.log(JSON.stringify(product));`,starter:`const text = '{"amount":"2"}';
const data = JSON.parse(text);
data.amount = data.amount + 1;
console.log(JSON.stringify(data));`,solution:`const text = '{"amount":"2"}';
const data = JSON.parse(text);
if (typeof data.amount !== 'number' || !Number.isFinite(data.amount)) {
  throw new TypeError('amount must be a finite number');
}
data.amount = data.amount + 1;
console.log(JSON.stringify(data));`,codeNote:`Browser console or Node.js. Invalid JSON text causes an error; catching it deliberately follows in the next track.`},"input-contracts":{title:`Checking Inputs at the Boundary`,body:`A function is easier to use when its allowed inputs are clear. typeof checks the basic JavaScript type, and Number.isFinite recognizes finite numbers without converting text. If a requirement fails, you can raise a meaningful error with throw new TypeError. The normal return value then stays reserved for the success case. Check foreign data as close to the entry point as possible. Inside the already checked flow, you then don't have to build in the same condition again and again at random.`,why:`Invalid inputs should show up close to their cause instead of producing wrong results later.`,task:`Check the function at the input boundary: What does square return for a finite number, and which inputs such as numeric text, NaN or Infinity slip through the multiplication without a check? Predict the unwanted behavior for text and for Infinity and name the missing check.`,explanation:`Without a check, the numeric text 3 would be converted by the multiplication to 9 and Infinity to an infinite result; both would look like a valid calculation result but violate the contract. Number.isFinite checks without conversion and rejects numeric text, NaN and Infinity. Only after this boundary may multiplication happen; square(3) therefore returns 9, while invalid inputs raise the TypeError at their cause.`,question:`What does Number.isFinite('3') return?`,choices:[`3`,`true`,`false`],feedback:`This check does not convert text. The string '3' is therefore not an accepted finite number.`,code:`function double(number) {
  if (!Number.isFinite(number)) {
    throw new TypeError('number must be finite');
  }
  return number * 2;
}
console.log(double(4));`,starter:`function square(number) {
  return number * number;
}
console.log(square(3));`,solution:`function square(number) {
  if (!Number.isFinite(number)) {
    throw new TypeError('number must be a finite number');
  }
  return number * number;
}
console.log(square(3)); // Prediction: 9`,codeNote:`Browser console or Node.js. The example uses valid data; an error that is raised and not handled ends the current flow.`},"handling-errors":{title:`Handling Errors Deliberately`,body:`try wraps a section in which an error can occur. If an error is raised there, execution jumps into the matching catch block. Its parameter holds the error. Use catching for a concrete reaction, such as an understandable message or an explicitly allowed fallback. An empty catch block, by contrast, hides problems. Keep the try section small and distinguish expected errors from unexpected ones. You can pass unexpected errors on with throw, so their cause is not lost.`,why:`A corrupted data text needs a helpful reaction instead of a silently wrong result.`,task:`Read try and catch like an error decision: Which error class arises for this text, and which other errors would a general catch wrongly report as a JSON error? Predict the output for the starter and name the check that separates expected from unexpected errors.`,explanation:`The text with only one opening brace is invalid JSON and produces a SyntaxError; the message in catch is intended for that. A general catch, however, would also swallow unexpected errors. The check with instanceof handles only the SyntaxError deliberately and passes everything else on with throw.`,question:`Why is an empty catch block a problem?`,choices:[`It can make errors invisible`,`It repeats try automatically`,`It prevents every module`],feedback:`Without a reaction or passing it on, the hint is missing later as to why the flow did not succeed.`,code:`try {
  const data = JSON.parse('{broken}');
  console.log(data);
} catch (error) {
  if (!(error instanceof SyntaxError)) throw error;
  console.log('The text is not valid JSON.');
}`,starter:`const text = '{';
try {
  console.log(JSON.parse(text));
} catch (error) {
  console.log('Please fix the JSON');
}`,solution:`const text = '{';
try {
  console.log(JSON.parse(text));
} catch (error) {
  if (!(error instanceof SyntaxError)) throw error;
  console.log('Please fix the JSON');
}`,codeNote:`Browser console or Node.js. instanceof checks the error class here; the intentional SyntaxError is handled.`},"node-tests":{title:`Capturing Behavior with Real Tests`,body:`A test describes a checkable expectation about observable behavior. Node.js includes a test runner and a module for assertions. test receives a descriptive name and a function. assert.equal compares the actual and the expected value; assert.throws checks for an expected error. Particularly useful are normal cases, boundary values and invalid inputs. Take expectations from the domain rule, not from the implementation. A passing test only shows that the cases actually checked fit.`,why:`Tests make changes checkable and protect important rules from unintended regressions.`,task:`Read the test as a specification: Which input is covered, which side of the boundary is missing, and which shipping value does the rule require for 49? Predict which accidental boundary change the existing test would not detect. Optionally, add only the test case for 49.`,explanation:`The existing test checks only the value on the boundary: 50 gets no shipping. For 49 the condition is false, so the rule requires 5 euros. Together, 49 and 50 detect a shift of the boundary in both directions, while a single case secures only one side.`,question:`Which additional value checks the boundary at 50 most usefully?`,choices:[`Just 50 again`,`49`,`Any comment`],feedback:`A value directly below the boundary complements the value on the boundary and checks the other decision path.`,code:`import test from 'node:test';
import assert from 'node:assert/strict';

function shipping(total) {
  return total >= 50 ? 0 : 5;
}

test('Shipping is free from 50', () => {
  assert.equal(shipping(50), 0);
});`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function shipping(total) {
  return total >= 50 ? 0 : 5;
}
test('Shipping is free from 50', () => {
  assert.equal(shipping(50), 0);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function shipping(total) {
  return total >= 50 ? 0 : 5;
}
test('Shipping is free from 50', () => {
  assert.equal(shipping(50), 0);
});
test('Below 50, shipping costs 5', () => {
  assert.equal(shipping(49), 5);
});`,codeNote:`Save as shipping.test.mjs and start it with a current Node.js LTS version via node --test shipping.test.mjs. condition ? a : b is the expression form of if/else.`},"promises-await":{title:`Results with Promise and await`,body:`A promise stands for a result that may be ready now or arrive later. It is either fulfilled or rejected. An async function always returns a promise. With await, inside this function, you wait for its result without stopping the whole JavaScript flow. After a successful fulfillment you get the value; a rejection behaves at this point like a thrown error. A try with catch can handle this error. At first we practice with local data instead of network access.`,why:`File access and server requests need the same understandable structure for delayed results.`,task:`Follow the type of points through show: Does the variable contain the number value or a promise, and on which line is the waiting missing? Predict which value therefore does not appear as a number and what is printed after adding await.`,explanation:`Calling an async function always returns a promise, even if the body contains only return 42. Without await, points therefore holds this promise and not the number. With await, show waits for the fulfillment and receives the value 42 for the output.`,question:`What does calling an async function always return?`,choices:[`Immediately the final number value`,`A new operating-system thread`,`A promise`],feedback:`Even a simple return 42 becomes available as a fulfilled promise in an async function.`,code:`async function loadName() {
  return 'Ada';
}
async function start() {
  const name = await loadName();
  console.log(name);
}
start().catch((error) => console.error(error.message));`,starter:`async function loadPoints() {
  return 42;
}
async function show() {
  const points = loadPoints();
  console.log(points);
}
show().catch((error) => console.error(error.message));`,solution:`async function loadPoints() {
  return 42;
}
async function show() {
  const points = await loadPoints();
  console.log(points); // Prediction: 42
}
show().catch((error) => console.error(error.message));`,codeNote:`Current browser or Node.js. The data is local; async does not automatically mean network access or parallel CPU work.`},"event-loop-order":{title:`Understanding the Order in the Event Loop`,body:`JavaScript first finishes the current synchronous section. Reactions to fulfilled promises come next as microtasks. Timer callbacks are processed in a later step. A timer with zero milliseconds therefore does not mean "immediately" and also guarantees no exactly measured wait time. This model helps you predict outputs. A long synchronous flow still blocks the processing of further tasks. async alone therefore does not turn an expensive calculation into work on another thread.`,why:`Ordering errors become easier to understand when you plan when a callback can run at all.`,task:`Predict the order of all three outputs: Which lines run in the immediate synchronous section, and when does the promise reaction run relative to them? Compare mentally with a timer with 0 milliseconds from the example above.`,explanation:`The two direct console.log lines belong to the synchronous section and run to completion first. then only registers the reaction; even for an already fulfilled promise it runs as a microtask only afterwards. That is why later appears after End, although its line comes before it in the code.`,question:`What does setTimeout(callback, 0) mean?`,choices:[`Schedule the callback for a later step`,`Run the callback synchronously`,`Give an exact timing guarantee`],feedback:`The current section and pending microtasks take priority. Zero is no guarantee of immediate execution.`,code:`console.log('A');
setTimeout(() => console.log('D'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('B');`,starter:`console.log('Start');
Promise.resolve().then(() => console.log('later'));
console.log('End');`,solution:`console.log('Start');
Promise.resolve().then(() => console.log('later'));
console.log('End'); // Order: Start, End, later`,codeNote:`Run in a fresh browser or Node.js script. For this example, the order is A, B, C, D.`},"async-composition":{title:`Starting Independent Tasks Together`,body:`Two independent asynchronous tasks don't have to be started one after the other. Promise.all takes several promises and returns a promise for their combined results. The result order matches the input order, not the order of finishing. If one is rejected, the combined promise is rejected too. Tasks that have already started are not canceled automatically. Use this form only when the second task does not build on the result of the first and the amount of work started at the same time stays manageable.`,why:`Loading independent things together can reduce waiting time without mixing up results.`,task:`Check the order in the Promise.all array against the labels of the output: Which value is at index 0, which at index 1, and which label is therefore wrong? Predict both outputs. Optionally, bring only the order of the calls into agreement with the labels.`,explanation:`Promise.all keeps the order of the inputs, not the order of finishing. In the starter, the shipping value 5 is therefore at index 0 and is wrongly labeled as the price. After the change, index and meaning match: price 20 at index 0, shipping 5 at index 1.`,question:`Does Promise.all automatically cancel all other tasks on a rejection?`,choices:[`Yes, always`,`No`,`Only tasks at even indexes`],feedback:`The combined expectation fails, but tasks that have started keep running without a cancellation mechanism of their own.`,code:`async function loadName() { return 'Ada'; }
async function loadPoints() { return 42; }
async function show() {
  const results = await Promise.all([loadName(), loadPoints()]);
  console.log(results[0], results[1]);
}
show().catch((error) => console.error(error.message));`,starter:`async function loadPrice() { return 20; }
async function loadShipping() { return 5; }
async function total() {
  const values = await Promise.all([loadShipping(), loadPrice()]);
  console.log('Price:', values[0], 'Shipping:', values[1]);
}
total().catch((error) => console.error(error.message));`,solution:`async function loadPrice() { return 20; }
async function loadShipping() { return 5; }
async function total() {
  const values = await Promise.all([loadPrice(), loadShipping()]);
  console.log('Price:', values[0], 'Shipping:', values[1]); // Prediction: Price 20, Shipping 5
}
total().catch((error) => console.error(error.message));`,codeNote:`Browser or Node.js. Local async functions simulate the interfaces, without real delay or network.`},"api-response-validation":{title:`Not Accepting an API Response Blindly`,body:`An API is an agreed interface between programs. For HTTP requests, fetch first returns a response with status information. Even an HTTP error such as 404 can lead to a fulfilled promise; that is why you check response.ok. Then you read the JSON content and check its shape. These steps answer different questions: Was the request successful, was the text readable, does the data fit? A request function passed in as an argument allows local practice and tests without needing a real server.`,why:`A technically received response is not yet a valid record for your application.`,task:`Read loadPrice as three gates: first status, then readable JSON, then data shape. Which responses get through the starter even though price is missing, null or arrives as text instead of a number? Predict the result for the local response and name the missing gate before the return.`,explanation:`The local response passes all gates and returns the price 12. Without the third gate, a missing price would slip through as undefined and a text price would be passed on as text, although the function promises a number. The check with the or sign already stops at null before price is read; only an object with a finite number reaches the return.`,question:`Why is a fulfilled fetch promise not enough?`,choices:[`Because JSON is always wrong`,`Because promises contain no data`,`Because HTTP errors can also deliver a response`],feedback:`Check status and data shape separately. A received HTTP result can have, for example, the status 404.`,code:`async function loadPrice(request) {
  const response = await request('/price');
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data = await response.json();
  if (data === null || typeof data !== 'object' || !Number.isFinite(data.price)) {
    throw new TypeError('Invalid price');
  }
  return data.price;
}
const local = async () => ({ ok: true, status: 200, json: async () => ({ price: 12 }) });
loadPrice(local).then(console.log).catch((error) => console.error(error.message));`,starter:`async function loadPrice(request) {
  const response = await request('/price');
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data = await response.json();
  return data.price;
}
const local = async () => ({ ok: true, status: 200, json: async () => ({ price: 12 }) });
loadPrice(local).then(console.log).catch((error) => console.error(error.message));`,solution:`async function loadPrice(request) {
  const response = await request('/price');
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data = await response.json();
  if (data === null || typeof data !== 'object' || !Number.isFinite(data.price)) {
    throw new TypeError('Invalid price');
  }
  return data.price;
}
const local = async () => ({ ok: true, status: 200, json: async () => ({ price: 12 }) });
loadPrice(local).then(console.log).catch((error) => console.error(error.message));`,codeNote:`Browser or Node.js, without network: local replaces fetch here. Real HTTP requests need a suitable URL and a runtime with fetch.`},"async-race-results":{title:`Recognizing Stale Results`,body:`With several requests started, an older request can finish later than a newer one. If both replace the same display unchecked, the old state suddenly appears again. A running number can record which job is current. Each call remembers its number and checks it again after await. Only the result that is still current is accepted. This prevents stale publications, but does not end the old work. A real cancellation would be an additional capability of the interface being used.`,why:`Search fields and previews should show the latest request, not whichever result happens to arrive last.`,task:`Follow number and current across both calls: Which number does the older call remember, which the newer one, and what does the starter print? Then predict which output the number check allows and which it suppresses. Note what the check does not do.`,explanation:`The older call remembers number 1, the newer one raises current to 2. Without the check, both results appear in the order they arrive. With the check, only the call whose number still matches current may publish; the older result is discarded, but its work is not canceled by that.`,question:`What does the number check do?`,choices:[`It prevents stale outputs`,`It ends every older request`,`It guarantees the order of completion`],feedback:`The check only controls whether the result is accepted. The underlying older task is not canceled automatically.`,code:`let current = 0;
async function show(load) {
  const number = current + 1;
  current = number;
  const text = await load();
  if (number === current) console.log(text);
}
Promise.all([
  show(async () => 'old'),
  show(async () => 'new'),
]).catch((error) => console.error(error.message));`,starter:`let current = 0;
async function show(load) {
  const number = current + 1;
  current = number;
  const text = await load();
  console.log(text);
}
Promise.all([
  show(async () => 'old'),
  show(async () => 'new'),
]).catch((error) => console.error(error.message));`,solution:`let current = 0;
async function show(load) {
  const number = current + 1;
  current = number;
  const text = await load();
  if (number === current) console.log(text);
}
Promise.all([
  show(async () => 'old'),
  show(async () => 'new'),
]).catch((error) => console.error(error.message)); // Prediction: only new is printed`,codeNote:`Browser or Node.js. Both calls start synchronously before the await continuations; here only republishing is prevented.`},"pure-domain-logic":{title:`Separating Calculation from Input and Output`,body:`A pure function computes its result solely from its inputs and changes nothing outside its call. This lets you use the same logic in a console, a web page or a test. The outer layer handles loading and displaying, the inner function handles the domain rule. Avoid hidden dependencies on global variables, the current time or random values. If such information is needed, pass it in explicitly. This separation needs no large class hierarchy and no additional library.`,why:`Domain rules become easier to check when they don't also load data or change displays.`,task:`Check finalPrice for hidden inputs: Which values are in the call and which come from outside, so that a global change alters the result without any code change in the function? Predict the effect of a different global setting and name the explicit alternative.`,explanation:`In the starter, the result depends on the global variable discount: with the value 2 the call returns 8, and with a different global value the output would change without the call showing it. In the fix, both needed values are in the call; finalPrice(10, 2) always returns 8, independent of global settings.`,question:`Which property makes a calculation easier to test?`,choices:[`A hidden global setting`,`All needed values as inputs`,`A network request in every addition`],feedback:`Explicit inputs make requirements visible. The test does not have to prepare foreign global state.`,code:`function total(prices) {
  let sum = 0;
  for (let i = 0; i < prices.length; i = i + 1) {
    sum = sum + prices[i];
  }
  return sum;
}
console.log(total([3, 5]));`,starter:`const discount = 2;
function finalPrice(price) {
  return price - discount;
}
console.log(finalPrice(10));`,solution:`function finalPrice(price, discount) {
  return price - discount;
}
console.log(finalPrice(10, 2)); // Prediction: 8`,codeNote:`Browser or Node.js. Contract: prices contains already checked, finite numbers.`},"behavior-contract-tests":{title:`Checking Boundaries and Properties`,body:`Individual examples are important, but they don't always describe the whole rule. Add properties that should hold for many valid inputs. For a non-negative discount, for example, the final price must not fall below zero and must not exceed the original price. Also check concrete edge cases, so a useless function that always returns zero doesn't slip through. Small systematic loops are a start; specialized property-test tools later generate more cases and shrink the counterexamples they find. Neither replaces a clearly stated contract.`,why:`Combined example and property tests uncover errors that a single lucky case hides.`,task:`Read the test as a contract with gaps: Which property does the loop already check for discounts from 0 to 20, which upper bound is missing, and why is the value range alone not enough? Predict whether a function that always returns 0 would pass all the existing checks. Optionally, add only the missing boundary check.`,explanation:`The loop secures only the lower bound: no discount may push the final price below 0. The missing upper bound additionally requires that the result is at most the original price 10. The concrete case 10 minus 3 equal to 7 prevents a useless function that always returns 0 from counting as correct.`,question:`Why does the test add the concrete case with result 7?`,choices:[`So the loop gets faster`,`So no inputs are needed anymore`,`So "always 0" doesn't pass all the checks`],feedback:`An allowed value range alone does not describe the calculation completely. A concrete expected result strengthens the contract.`,code:`import test from 'node:test';
import assert from 'node:assert/strict';
function finalPrice(price, discount) {
  return Math.max(0, price - discount);
}
test('Discount does not make prices negative', () => {
  for (let discount = 0; discount <= 20; discount = discount + 1) {
    assert.ok(finalPrice(10, discount) >= 0);
  }
  assert.equal(finalPrice(10, 3), 7);
});`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function finalPrice(price, discount) {
  return Math.max(0, price - discount);
}
test('Final price stays within the bounds', () => {
  for (let discount = 0; discount <= 20; discount = discount + 1) {
    const result = finalPrice(10, discount);
    assert.ok(result >= 0);
  }
  assert.equal(finalPrice(10, 3), 7);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function finalPrice(price, discount) {
  return Math.max(0, price - discount);
}
test('Final price stays within the bounds', () => {
  for (let discount = 0; discount <= 20; discount = discount + 1) {
    const result = finalPrice(10, discount);
    assert.ok(result >= 0);
    assert.ok(result <= 10);
  }
  assert.equal(finalPrice(10, 3), 7);
});`,codeNote:`Save as discount.test.mjs; run node --test discount.test.mjs with current Node.js. Math.max picks the largest value, assert.ok expects a true value.`},"ai-change-review":{title:`Reviewing an AI Change`,body:`A plausibly worded AI answer is not proof of correct behavior. First check a proposed change against the original task and the existing contract. Then read the actual difference: Which inputs are treated differently, which side effects are added, which assumptions remain unproven? Short JavaScript expressions in particular can change meaning for null, undefined or 0. Formulate a counterexample and run suitable checks in your environment. Accept a change only when you can explain its effect yourself.`,why:`A seemingly elegant suggestion can silently change valid inputs.`,task:`Audit this AI diff against the contract, line by line: Create a table for the inputs 0, undefined and null, predict the suggestion's return value for each, and mark the input where the diff breaks the contract. Only then decide whether to accept the change; as a small fix, replace only the operator and add the check for undefined.`,explanation:`The table shows the break: for 0 the or sign returns 1, although only null and undefined should get the default; the existing test for 0 must therefore fail. For undefined and null, both operators return 1. With ??, 0 is kept, and the added test secures the fallback rule for a missing value.`,question:`What is the strongest evidence for the fix?`,choices:[`The explained contract and matching passing checks`,`The AI's confident wording`,`A shorter line count`],feedback:`Checkable expectations and traceable changes support the decision. Style and persuasiveness are not enough.`,code:`function suggested(amount) {
  return amount || 1;
}
function agreed(amount) {
  return amount ?? 1;
}
console.log(suggested(0));
console.log(agreed(0));`,starter:`import test from 'node:test';
import assert from 'node:assert/strict';
function amountWithDefault(amount) {
  return amount || 1;
}
test('Default keeps a valid zero amount', () => {
  assert.equal(amountWithDefault(0), 0);
});`,solution:`import test from 'node:test';
import assert from 'node:assert/strict';
function amountWithDefault(amount) {
  return amount ?? 1;
}
test('Default keeps a valid zero amount', () => {
  assert.equal(amountWithDefault(0), 0);
  assert.equal(amountWithDefault(undefined), 1);
});`,codeNote:`Browser or Node.js. Contract: only null and undefined get the default 1; a quantity of 0 is valid.`},"behavior-preserving-refactoring":{title:`Refactoring Without Changing Behavior`,body:`Refactoring changes the internal structure while the agreed behavior is preserved. First secure relevant examples and boundaries. Then change one manageable part and check again. A small named function can make a repeated domain rule visible. Extra abstraction is not an end in itself, though: it should actually make reading or changing easier. Avoid mixing the restructuring with new rules, because otherwise it becomes unclear whether a difference is intended or was caused by the change.`,why:`Small, secured restructurings make later changes easier to follow.`,task:`First record the starting point: Read the two edge cases 49 and 50 in the starter and predict both invoice amounts. Then check the proposed restructuring like a diff: Do the boundary at 50, the shipping amount 5 and both results stay the same, and is no new rule added? Optionally, extract only the shipping rule into shippingCost and follow both edge cases again.`,explanation:`Before the restructuring: at 49 the shipping of 5 is added, so 54; at exactly 50 it stays at 50. The extracted function shippingCost only expresses the same decision under a name, without changing the boundary or the amount. Both results are therefore unchanged after the refactoring; a different free-shipping threshold would be a domain change instead.`,question:`Which change is a refactoring?`,choices:[`Raising the free-shipping threshold from 50 to 60`,`Extracting the same rule into a named function`,`Doubling the shipping costs`],feedback:`In refactoring, the observable agreed behavior stays the same. Different prices would be a domain change.`,code:`function shippingCost(total) {
  return total >= 50 ? 0 : 5;
}
function invoiceAmount(total) {
  return total + shippingCost(total);
}
console.log(invoiceAmount(49));
console.log(invoiceAmount(50));`,starter:`function invoiceAmount(total) {
  if (total >= 50) {
    return total;
  }
  return total + 5;
}
console.log(invoiceAmount(49), invoiceAmount(50));`,solution:`function shippingCost(total) {
  return total >= 50 ? 0 : 5;
}
function invoiceAmount(total) {
  return total + shippingCost(total);
}
console.log(invoiceAmount(49), invoiceAmount(50)); // Prediction as in the starter: 54 and 50`,codeNote:`Browser or Node.js. The boundary stays inclusive at 50; the output is 54 and 50.`},"retry-idempotency":{title:`Retries Without Duplicate Effects`,body:`A missing response does not prove that an action failed. Perhaps a booking was already processed before the connection dropped. Blindly retrying can then create a duplicate effect. A stable job key makes it possible to recognize the same job and return its stored result. The lookup must be checked before any new effects. Our synchronous example keeps it only in memory. A real distributed application needs durable storage and atomic safeguards; a local object alone does not solve concurrent access.`,why:`Repeated requests should not accidentally trigger several orders or bookings.`,task:`Follow the same key twice through book: Where would the recognition have to sit before any new effect, and which counts does the starter produce for a, a and b? Predict both counts and name the limit of this in-memory solution.`,explanation:`In the starter, every call raises count, so the counts 1, 2 and 3 result; the second call with a triggers a second effect. The recognition must therefore come before the increase and the storing: it returns the stored result 1, and only the new key b gets 2. The Map lives only in the memory of this process and does not replace durable, atomic storage under concurrent access.`,question:`What limitation does this Map solution have?`,choices:[`It needs the internet for every number`,`It prevents all concurrent server accesses`,`Its data is lost when the process ends`],feedback:`The Map lives only in current memory. Durable and concurrent processing requires additional storage and atomic rules.`,code:`const results = new Map();
let count = 0;
function book(key) {
  if (results.has(key)) return results.get(key);
  count = count + 1;
  results.set(key, count);
  return count;
}
console.log(book('job-a'), book('job-a'));`,starter:`const results = new Map();
let count = 0;
function book(key) {
  count = count + 1;
  results.set(key, count);
  return count;
}
console.log(book('a'), book('a'), book('b'));`,solution:`const results = new Map();
let count = 0;
function book(key) {
  if (results.has(key)) return results.get(key);
  count = count + 1;
  results.set(key, count);
  return count;
}
console.log(book('a'), book('a'), book('b')); // Prediction: 1, 1, 2`,codeNote:`Browser or Node.js, without a real booking. Map stores key-value pairs; has checks, get reads and set stores. Only one synchronous process is modeled.`},"final-project-cart":{title:`Final Project: Calculating a Cart Reliably`,body:`To finish, build a small module for a shopping cart. Inputs are items with an integer price in cents and an integer quantity. Negative values are invalid, a quantity of zero is allowed. The calculation does not change its input and returns a sum in cents. Separate the module from the test, secure the empty cart and invalid inputs, and also check that the original data is unchanged. Limit sums to safely representable integers. Then explain every check and every return path before you add more functions.`,why:`A manageable complete project combines data model, contracts, modules and verifiable quality.`,task:`Review this cart module like foreign code against its contract, instead of rebuilding it: Follow the empty cart, a zero quantity, negative and fractional quantities, and a sum above the safe integer limit. For each case, predict whether the starter calculates wrongly, runs through silently or changes the input, and name the missing checks. Optionally, add just one check as a small change and justify its order.`,explanation:`In the starter, the empty cart and zero quantity are already correct, because the loop then never runs or the product is 0; it also does not change the input, because it only reads items. But it lets negative or fractional quantities calculate silently and reports no limit for a sum that is too large. The fix therefore first checks the collection with Array.isArray, then each item for non-negative integers with Number.isSafeInteger, and finally each partial sum. This keeps the valid cases 500, 0 and 0, while invalid data is rejected with TypeError and an unsafe sum with RangeError.`,question:`Why does this project calculate in whole cents instead of euro decimals?`,choices:[`To avoid typical binary rounding problems with money amounts`,`Because JavaScript has no decimal numbers`,`So that any arbitrarily large sum stays exact`],feedback:`Whole cents avoid, for example, the typical inaccuracy of 0.1 + 0.2. The safe integer limit still has to be checked.`,code:`// File: cart.mjs
export function sumCents(items) {
  let sum = 0;
  for (const item of items) {
    sum = sum + item.priceCents * item.quantity;
  }
  return sum;
}

// File: start.mjs
import { sumCents } from './cart.mjs';
console.log(sumCents([{ priceCents: 250, quantity: 2 }]));`,starter:`// File: cart.mjs
export function sumCents(items) {
  let sum = 0;
  for (const item of items) {
    sum = sum + item.priceCents * item.quantity;
  }
  return sum;
}

// File: cart.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { sumCents } from './cart.mjs';
test('Simple sum', () => {
  assert.equal(sumCents([{ priceCents: 250, quantity: 2 }]), 500);
});`,solution:`// File: cart.mjs
export function sumCents(items) {
  if (!Array.isArray(items)) throw new TypeError('Array expected');
  let sum = 0;
  for (const item of items) {
    if (item === null || typeof item !== 'object') {
      throw new TypeError('Item expected');
    }
    if (!Number.isSafeInteger(item.priceCents) || item.priceCents < 0 ||
        !Number.isSafeInteger(item.quantity) || item.quantity < 0) {
      throw new TypeError('Price and quantity must be safe non-negative integers');
    }
    sum = sum + item.priceCents * item.quantity;
    if (!Number.isSafeInteger(sum)) throw new RangeError('Sum is too large');
  }
  return sum;
}

// File: cart.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { sumCents } from './cart.mjs';
test('Sum and unchanged input', () => {
  const items = [{ priceCents: 250, quantity: 2 }];
  const before = JSON.stringify(items);
  assert.equal(sumCents(items), 500);
  assert.equal(JSON.stringify(items), before);
});
test('Empty cart and zero quantity', () => {
  assert.equal(sumCents([]), 0);
  assert.equal(sumCents([{ priceCents: 250, quantity: 0 }]), 0);
});
test('Invalid data', () => {
  assert.throws(() => sumCents(null), TypeError);
  assert.throws(() => sumCents([null]), TypeError);
  assert.throws(() => sumCents([{ priceCents: 250, quantity: -1 }]), TypeError);
  assert.throws(() => sumCents([{ priceCents: 250, quantity: 1.5 }]), TypeError);
});
test('Overflow', () => {
  assert.throws(() => sumCents([{ priceCents: Number.MAX_SAFE_INTEGER, quantity: 2 }]), RangeError);
});`,codeNote:`Write the sections into separate .mjs files; node start.mjs. for...of reads each entry directly. The short example assumes valid data; the solution adds the contract and tests.`}};export{t as lessons,e as tracks};