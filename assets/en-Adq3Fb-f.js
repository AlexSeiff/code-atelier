import{c as e}from"./index-D1iKEqbq.js";var t=e({lessons:()=>r,tracks:()=>n}),n={foundations:{title:`Your First JavaScript Steps`,level:`Beginner`,description:`From your first value to your own function: one new idea per lesson.`},core:{title:`Using JavaScript Deliberately`,level:`Intermediate`,description:`Objects, references, data processing and real JavaScript modules.`},runtime:{title:`Runtime, Errors and Interfaces`,level:`Advanced`,description:`Checkable contracts, asynchronous flows and reliable API boundaries.`},professional:{title:`Changing and Shipping Professionally`,level:`Practice`,description:`Contracts, meaningful checks, AI reviews and your own final project.`}},r={"variables-output":{title:`One Value, One Name, One Output`,body:`A program is made of statements that are read in order. The first line uses const to create a variable: a name for a value. To the right of the equals sign is the text in quotation marks. To the left is the variable name. console.log is a ready-made output command in JavaScript. You don't have to build it yourself. Between its parentheses you write the value you want to see. Here, the semicolon marks the end of a statement.`,why:`With named values and visible output, you can follow your first programs.`,task:`Read the code from top to bottom: Which value is stored in name, and which output do you predict before name is read? Optionally, make a small change: replace only the text in name with your own name and predict the new output.`,explanation:`First, name receives the text Ada as its value. Only the next line reads that value with console.log(name); the output is therefore Ada and not the identifier name. If you replace the text with Mina, only this stored value changes, and so does the output.`,question:`What appears for console.log(name) when name contains the text Ada?`,choices:[`Ada`,`name`,`const`],feedback:`Without quotation marks, JavaScript reads the value of the variable name. It does not print its identifier.`,code:`const name = 'Ada';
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
});`,codeNote:`Write the sections into separate .mjs files; node start.mjs. for...of reads each entry directly. The short example assumes valid data; the solution adds the contract and tests.`}},i=e({lessons:()=>o,tracks:()=>a}),a={foundations:{title:`From Zero to Your First Program`,level:`Beginner`,description:`Fourteen small steps: understand values, make decisions, and only then write your own functions.`},core:{title:`Describing Data with TypeScript`,level:`Intermediate`,description:`Object types, variants, safe input boundaries and first tests, building on the basics.`},runtime:{title:`TypeScript Meets Runtime`,level:`Advanced`,description:`Generics, erased types, asynchronous flows and validated data at real program boundaries.`},professional:{title:`Delivering Changes You Can Trace`,level:`Professional`,description:`Record contracts and edge cases, review AI changes, refactor with care and finish a small project.`}},o={"name-ausgeben":{title:`A Variable and an Output`,body:`A program consists of statements that are read in order. With const you give a value a name. Here the name is name and the stored text is Ada. The quotation marks mark text; they are not part of the output. The annotation : string marks the value as text. console.log is a ready-made output statement of the runtime environment. You don't have to build anything yourself. Inside the parentheses goes what should be printed. The semicolon ends each statement.`,why:`Named values make information reusable. An output shows you which value your program is currently using.`,task:`Read both lines and explain why the output is Ada and not name. Then change only the stored text to your first name and predict what the console shows.`,explanation:`The variable name stores the text Ada. console.log receives the expression name, reads the stored value and prints Ada. If name were in quotation marks, it would be the fixed text name instead. If you change only the value to Mira, the statement stays the same and the output becomes Mira.`,question:`What appears for console.log(name) in the example?`,choices:[`name`,`Ada`,`const`],feedback:`name refers to the stored text Ada. Quotation marks would only be needed for text written directly.`,code:`const name: string = "Ada";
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
console.log('All checks passed');`,codeNote:`A local final project without imports, network or packages. The calculation assumes validated non-negative values; the parser in the solution produces these for the data path.`}},s=e({lessons:()=>l,tracks:()=>c}),c={foundations:{title:`Your First Python Steps`,level:`Beginner`,description:`In 14 small steps, from a named value to your own function.`},core:{title:`Getting to Know Python's Tools`,level:`Deepen the basics`,description:`Fitting data structures, libraries, error handling and first functions you can check.`},runtime:{title:`Understanding the Runtime`,level:`Building up`,description:`Files, shared objects, lazy processing and controlled concurrency.`},professional:{title:`Evolving Code Reliably`,level:`Practice`,description:`Clear boundaries, reviewed changes and a small standalone final project.`}},l={"names-and-output":{title:`A Name for a Value`,body:`A variable gives a value a name. In the first line, the equals sign binds the name name to the text Ada. The double quotation marks mark the text; they are not part of its content. In the second line, Python reads the value of name. print is a built-in function: it outputs the value between its parentheses. If you run these two lines in Python, the final output is Ada, without quotation marks. The assignment alone shows nothing yet.`,why:`Named values make information reusable, instead of typing the same text everywhere.`,task:`Trace both lines: What value does name have when print is called, and what appears in the output? Write down your prediction. Then optionally change the name to Lina and think about what changes.`,explanation:`The assignment binds the text Ada to the name name. print reads the value behind the name; the quotation marks only delimit the text in the program. That is why Ada appears without delimiters. With Lina you only change the bound value, not the print line.`,question:`What appears for print(name) when name contains the text Ada?`,choices:[`name`,`Ada`,`'Ada' with quotation marks`],feedback:`The bound value Ada is output, not the name name. The quotation marks belong to the notation in the code and do not appear in the output.`,code:`name = "Ada"
print(name)`,starter:`name = "Ada"
print(name)`,solution:`name = "Ada"
print(name)  # Output: Ada
# With "Lina" the output would be Lina, also without quotation marks.`,codeNote:`Requires Python 3. The examples are not run automatically here.`},"numeric-values":{title:`Numbers as Values`,body:`Besides text, Python can also store numbers. You write a whole number without quotation marks, for example 3. In Python it is called int. A number with decimal places is called float and uses a period in the program instead of a comma. These names describe kinds of values; you do not have to write them in your code yet. The assignment and print work exactly as they do with text. When typing it out, remember that a number in quotation marks would be text again.`,why:`Prices, quantities and measurements need numbers so that you can calculate with them later.`,task:`Read the four lines and write down which two values are stored and which two output lines appear. Notice the difference between 3 and 2.5. Optionally change quantity to 7 and price to 4.5 and think about what changes in the output.`,explanation:`3 is a whole number, 2.5 a floating-point number. print shows only the value each time, not the type; the period separates the decimal places. 4,5 with a comma would not be a single decimal number in Python. With 7 and 4.5, only the two output values change.`,question:`Which notation is a number with a decimal place?`,choices:[`'4.5'`,`4,5`,`4.5`],feedback:`Python uses a period for a single decimal number. 4,5 would be read as two separate numbers, and quotation marks turn 4.5 into text.`,code:`quantity = 3
price = 2.5
print(quantity)
print(price)`,starter:`quantity = 3
price = 2.5
print(quantity)
print(price)`,solution:`quantity = 3
price = 2.5
print(quantity)  # 3
print(price)     # 2.5
# With 7 and 4.5 the outputs would be 7 and 4.5.`,codeNote:`Python 3; the two print calls produce two output lines.`},"text-values":{title:`Reading Text Precisely`,body:`A text value is called a string in Python. You can delimit it with single or double quotation marks, as long as the start and end match. Spaces inside these boundaries are part of the value. Spaces outside them usually only help readability. A sentence with an apostrophe is conveniently wrapped in double quotation marks. Python does not treat the content as a statement: even words like print are just text inside a string. The output shows exactly the stored content, without the outer delimiters.`,why:`Messages, names and user input are text; precise boundaries prevent confusing typing mistakes.`,task:`Examine the text value: Which characters belong to the content, and which only to the notation? Write down what print outputs. Optionally change the text to Let’s go! and pay attention to which quotation marks must be on the outside.`,explanation:`Everything between the outer double quotation marks is content, including the space. The delimiters themselves are not output. An apostrophe in the text does not clash with double outer characters; with single outer characters it would have to be escaped.`,question:`What is part of the stored text in "Hello Ada"?`,choices:[`The space between the words`,`The outer quotation marks`,`The equals sign of the assignment`],feedback:`Everything between the delimiters belongs to the string, including the space. The outer quotation marks and the equals sign are program characters, not text content.`,code:`message = "Hello Ada"
print(message)`,starter:`message = "Hello Ada"
print(message)`,solution:`message = "Hello Ada"
print(message)  # Output: Hello Ada
# Optional: "Let's go!" is valid because double quotation marks are on the outside.`,codeNote:`Python 3; single and double quotation marks create the same kind of text value.`},reassignment:{title:`Replacing a Value`,body:`Programs normally work through their lines from top to bottom. You can later assign a different value to an existing name. The equals sign here does not mean a timeless mathematical equality, but an assignment at this point in the flow. At the first print, the first value is still in place; at the second, the new one. An earlier output does not change retroactively. Read the example slowly, line by line, and write down the currently valid value after each assignment.`,why:`A game score or a processing status changes while a program runs.`,task:`Trace status line by line. After each assignment, write down the current value and both outputs. Explain why the first output stays open. Optionally change the two texts to planned and started.`,explanation:`Python works through the lines from top to bottom. Each assignment replaces the binding at that point; print reads the value that is valid at that moment. An output that has already happened is not changed retroactively. With planned and started, those two texts appear accordingly.`,question:`Does a later assignment change text that was already output?`,choices:[`Yes, every output is updated`,`No, only later accesses read the new value`,`Only for text values`],feedback:`The first output has already happened. The new binding only affects following accesses, regardless of whether the value is text or a number.`,code:`status = 'open'
print(status)
status = 'done'
print(status)`,starter:`status = 'open'
print(status)
status = 'done'
print(status)`,solution:`status = 'open'
print(status)   # open
status = 'done'
print(status)   # done
# The first output stays open; only later accesses see 'done'.`,codeNote:`Python 3; the output is first open, then done.`},arithmetic:{title:`Calculating with Numbers`,body:`The right side of an assignment may contain a calculation. Python first computes its result and then binds the name to it. The plus sign adds numbers, the minus sign subtracts them, an asterisk multiplies and a slash divides. As in mathematics, multiplication and division come before addition and subtraction; round parentheses can set the order. In the example, the quantity is multiplied by the price first. Both starting values are preserved, because the result gets its own name.`,why:`This is how you calculate costs or remaining amounts from existing data instead of entering results by hand.`,task:`Break down the calculation: What values do quantity and price have, and what value does total get? Write down the output. Optionally change 3 to 5 and 4 to 6 and think about what result total then gets.`,explanation:`Python computes the right side first: 3 * 4 gives 12. Only then is 12 bound to total. quantity and price are preserved. With 5 and 6, the result is 30.`,question:`Which character multiplies two numbers?`,choices:[`x`,`+`,`*`],feedback:`The asterisk is the multiplication operator. An x would be a name, and the plus sign adds numbers or joins text.`,code:`quantity = 3
price = 4
total = quantity * price
print(total)`,starter:`quantity = 3
price = 4
total = quantity * price
print(total)`,solution:`quantity = 3
price = 4
total = quantity * price  # 3 * 4 = 12
print(total)             # 12
# With 5 and 6 total would be 30.`,codeNote:`Python 3; whole numbers are enough for this example.`},"join-text":{title:`Putting Text Together`,body:`With two text values, the plus sign means something different than with numbers: it joins them into a new string. The original texts are preserved. Python does not add spaces on its own. If you want a gap between a greeting and a name, it must appear in one of the texts. For this step we join only strings. A number cannot simply be added to a string; this difference in meaning depends on the kind of values involved.`,why:`You can build personal messages from fixed words and changing names.`,task:`Read the assignment of message: Where does the space come from, and what does print output? Write down the output. Optionally change the fixed text to Welcome and check in your head whether the output still contains a space.`,explanation:`The plus sign joins two strings into a new value. The space is at the end of the fixed text; without it, Hello and Ada would be joined directly. name itself stays unchanged. With Welcome, the output still contains a space because it is part of the fixed text.`,question:`What does 'Hello' + 'Ada' give?`,choices:[`HelloAda`,`Hello Ada`,`A number`],feedback:`Joining text adds no gap. Without a space in the fixed text or in the name, the words end up directly together.`,code:`name = 'Ada'
message = 'Hello ' + name
print(message)`,starter:`name = 'Ada'
message = 'Hello ' + name
print(message)`,solution:`name = 'Ada'
message = 'Hello ' + name   # 'Hello ' + 'Ada' -> 'Hello Ada'
print(message)              # Hello Ada
# Optional: 'Welcome ' + 'Ada' -> 'Welcome Ada'`,codeNote:`Python 3; the space is inside the text Hello.`},comparisons:{title:`Comparing Values`,body:`A comparison asks a question about values. Its result is either True or False. These two special values are called boolean values and appear in code without quotation marks. Two equals signs check equality; a single one still assigns a value. The > sign checks whether the left value is greater, and < checks for less. With >= and <= respectively, equality counts as well. In the example, the result of the comparison is stored like any other value.`,why:`Comparisons provide the basis for decisions about quantities, limits or suitable input.`,task:`Compare the two checks quantity >= 5 and quantity == 5. Write down the result for both and explain the difference. Optionally change quantity to 6 and think about which results then appear.`,explanation:`>= asks whether the left side is at least 5; == asks for exact equality. At 5, both conditions are true. At 6, >= stays true while == becomes false. This shows that a comparison does not only check whether a limit has been reached.`,question:`Which expression checks equality?`,choices:[`quantity = 5`,`quantity == 5`,`quantity + '5'`],feedback:`== compares two values. A single = assigns, and quantity + "5" would add a number and text and raise a TypeError.`,code:`age = 18
is_adult = age >= 18
print(is_adult)`,starter:`quantity = 5
print(quantity >= 5)
print(quantity == 5)`,solution:`quantity = 5
print(quantity >= 5)  # True
print(quantity == 5)  # True
# With quantity = 6: >= 5 stays True, == 5 becomes False.`,codeNote:`Python 3; True and False each start with a capital letter.`},"boolean-rules":{title:`Combining Conditions`,body:`Several boolean conditions can be combined into one rule. and requires both conditions to be true. or requires at least one true condition; both may be true as well. not reverses a boolean value. Here we use these words only with True and False, so that their effect stays easy to see. The names to the left and right of and stand for values that are already stored. The result is again a value that you can store and inspect with print.`,why:`Many approvals need several prerequisites, such as an existing card and a valid reservation.`,task:`Trace the two stored truth values. Write down what the combination with and gives and what the combination with or gives, and explain the difference. Optionally change the and combination to or and think about why the output changes.`,explanation:`and requires both sides to be true. Here has_reservation is false, so the combination gives False. For or, one true side is enough; because has_ticket is true, it gives True. The stored values themselves are not changed.`,question:`When is True and False true?`,choices:[`Always`,`When the first condition is true`,`Never, both would have to be true`],feedback:`and returns True only if both sides are true. A single false side makes the overall result False, no matter what the other side is.`,code:`has_ticket = True
has_reservation = False
can_enter = has_ticket and has_reservation
print(can_enter)`,starter:`has_ticket = True
has_reservation = False
print(has_ticket and has_reservation)
print(has_ticket or has_reservation)`,solution:`has_ticket = True
has_reservation = False
print(has_ticket and has_reservation)  # False
print(has_ticket or has_reservation)   # True
# can_enter from the example would be False with and.`,codeNote:`Python 3; and, or and not are keywords and are written in lowercase.`},"conditional-if":{title:`Acting Only When Needed`,body:`With if, you run a statement only when a condition is true. After if comes the comparison or a boolean value, followed by a colon. The statements that belong to it are indented on the next lines. Use four spaces for this. In Python, this indentation is part of the meaning and not just decoration. A line that starts at the left again no longer belongs to the if block. It is reached even when Python has skipped the indented part.`,why:`A warning should appear only when a limit has actually been reached.`,task:`Read the if block: Which condition is checked, and which line belongs to the block? Write down what is output for stock = 2. Optionally change stock to 3 and think about which output is then missing.`,explanation:`2 is less than 3, so the indented block runs. The last line is not indented and does not belong to the if; it runs regardless of the condition. With stock = 3, the condition is false, and only Check finished appears.`,question:`How does Python recognize the statements inside if?`,choices:[`By their indentation`,`By a closing curly brace`,`By their variable name`],feedback:`The colon opens the block; the indentation determines which lines belong to it. A line that starts at the left again is outside the block.`,code:`stock = 2
if stock < 3:
    print('Please reorder')
print('Check finished')`,starter:`stock = 2
if stock < 3:
    print('Please reorder')
print('Check finished')`,solution:`stock = 2
if stock < 3:
    print('Please reorder')  # is output
print('Check finished')      # is always output
# With stock = 3 the first output is skipped.`,codeNote:`Python 3; keep the four spaces before the conditional output.`},"conditional-else":{title:`Offering an Alternative`,body:`An else adds the alternative to an if block. If the condition is true, the if part runs. If it is false, the else part runs. With this pair, exactly one of the two parts is executed. else gets no condition of its own, but it does get a colon. It sits at the same indentation level as if. The statements below it are indented again. This way you express two possible paths without having to write an opposite condition a second time and change both later.`,why:`A check can deliver both a success message and a helpful alternative.`,task:`Trace score = 8 through if and else. Which branch runs, and which message appears? Write down the output. Optionally change score to 10 and explain which branch then runs.`,explanation:`8 does not satisfy score >= 10, so only the else block runs. At 10, the condition is true, and only the if block runs. With this pair, exactly one of the two branches is always executed; else is not error handling.`,question:`When does the else part run?`,choices:[`After every if part`,`When the if condition is false`,`Only on a program error`],feedback:`else is the alternative path for a false condition. When the condition is true, else is skipped, and a program error is something different.`,code:`stock = 0
if stock > 0:
    print('Available')
else:
    print('Sold out')`,starter:`score = 8
if score >= 10:
    print('Passed')
else:
    print('Keep practicing')`,solution:`score = 8
if score >= 10:
    print('Passed')           # is skipped
else:
    print('Keep practicing')  # is output
# With score = 10 the if branch runs: Passed.`,codeNote:`Python 3; if and else both start at the far left here.`},lists:{title:`Collecting Several Values`,body:`A list collects several values in a fixed order. You write its elements between square brackets and separate them with commas. A list can also be empty. With a number in square brackets after the list name, you access a position. This position number is called the index and starts at zero: the first entry has index 0, the second index 1. An index outside the existing positions causes an error instead of returning an empty placeholder value.`,why:`Purchases, tasks or measurements can be handled as one shared collection.`,task:`Examine the list: What index do Ada, Lina and Mika have? Write down both outputs of print. Optionally change the index to 1 and think about which name then appears.`,explanation:`The list keeps its order. print(names) shows the whole list with square brackets and quotation marks; names[0] reads only the element at index 0, which is Ada. Index 1 refers to the second entry, Lina. An index outside the existing positions raises an IndexError.`,question:`What index does the first list element have?`,choices:[`1`,`-100`,`0`],feedback:`Python counts list positions from zero. For the first entry you use [0], for the second [1].`,code:`names = ['Ada', 'Lina', 'Mika']
print(names)
print(names[0])`,starter:`names = ['Ada', 'Lina', 'Mika']
print(names)
print(names[0])`,solution:`names = ['Ada', 'Lina', 'Mika']  # Indexes: 0, 1, 2
print(names)     # ['Ada', 'Lina', 'Mika']
print(names[0])  # Ada
# names[1] would be Lina.`,codeNote:`Python 3; the first output shows the list, the second only its first text value.`},"for-loops":{title:`Processing Values One by One`,body:`A for loop visits the values of a collection one after another. Between for and in is a freely chosen name for the current value. After in comes the collection, followed by a colon. The indented block runs once per element. On each pass, the loop name gets the next value. You do not need position numbers for this. If the list is empty, the block never runs. A line that is no longer indented afterward runs only after the whole loop has finished.`,why:`You can process any number of entries without writing a separate line of code for each one.`,task:`Trace the loop: What value does name have on each pass, and which two lines appear? Write down the trace. Optionally add Mika to the list and think about which extra output appears.`,explanation:`The loop binds name to Ada and then Lina in turn and runs the indented block once for each. After the last element, it ends. A third list entry would trigger a third pass; the list itself is not changed.`,question:`How often does the loop block run for a list with three entries?`,choices:[`Three times`,`Once`,`Until the list is deleted`],feedback:`for visits each entry exactly once. The number of passes equals the number of elements; the loop deletes nothing.`,code:`names = ['Ada', 'Lina']
for name in names:
    print('Hello ' + name)`,starter:`names = ['Ada', 'Lina']
for name in names:
    print('Hello ' + name)`,solution:`names = ['Ada', 'Lina']
for name in names:
    print('Hello ' + name)  # 1st pass: Hello Ada
                           # 2nd pass: Hello Lina
# With 'Mika' in the list, Hello Mika would be added.`,codeNote:`Python 3; the loop block is indented by four spaces, like an if block.`},"define-functions":{title:`Naming Your Own Action`,body:`A function groups statements under one name. You define it with def, a name of your choice, round parentheses and a colon. The indented function body describes the action. Defining it does not run the body yet. Only a call with the name and round parentheses starts it. Our first own function needs no input, so the parentheses stay empty. Several calls run the same body again each time, without you having to copy the lines it contains.`,why:`Recurring actions get an understandable name and can be changed in one place.`,task:`Read the definition and the two calls. When is the function body executed, and how many outputs appear? Write down the trace. Optionally change the text in the body to See you soon! and think about what both calls then output.`,explanation:`def only creates the function; the indented body waits for a call. Each call greet() runs it again. That is why two identical lines appear, and a change in the body affects both calls.`,question:`What starts the body of an already defined function greet?`,choices:[`Only the name greet without parentheses`,`The call greet()`,`A blank line`],feedback:`The parentheses mark the call. The bare name would only refer to the function, and a definition alone does not run its body.`,code:`def greet():
    print('Hello!')

greet()
greet()`,starter:`def greet():
    print('Hello!')

greet()
greet()`,solution:`def greet():
    print('Hello!')  # runs only on a call

greet()  # Output: Hello!
greet()  # Output: Hello!
# With 'See you soon!' both calls would output See you soon!.`,codeNote:`Python 3; the calls are outside the indented function body.`},"parameters-and-return":{title:`Inputs and Results`,body:`A parameter is a name in the parentheses of a function definition. On a call, it receives the passed value, the argument. This lets the same function process different inputs. return sends a result back to the calling place and ends that function call. A return value does not show anything on the screen yet. You can store it, process it further or output it with print. In the example, number belongs to the respective call; result then takes in its computed return value. This separates calculation from display.`,why:`A calculation becomes reusable when inputs can vary and the result can be processed further.`,task:`Trace the call double(4): What value does number get, what does return compute, and what does print output? Write down the trace. Optionally change the argument to 7 and think about what result then contains.`,explanation:`On the call, the argument 4 is bound to the parameter number. return computes 8 and sends this value back to the call site; the assignment stores it in result. print shows the stored value. return itself produces no output.`,question:`What distinguishes return from print?`,choices:[`return always displays text`,`Both always do the same thing`,`return delivers a value to the calling place`],feedback:`return makes a value available to the calling place. print is responsible for visible output; without print, the result would stay invisible.`,code:`def double(number):
    return number * 2

result = double(4)
print(result)`,starter:`def double(number):
    return number * 2

result = double(4)
print(result)`,solution:`def double(number):
    return number * 2  # number = 4, return value 8

result = double(4)  # result = 8
print(result)       # 8
# With double(7) result would be 14.`,codeNote:`Python 3; return is inside the indented function body.`},"dictionary-keys":{title:`Storing Values Under Keys`,body:`A dictionary maps keys to values. Curly braces enclose the entries; within an entry, a colon separates key and value. Commas separate several entries. Unlike with a list, you do not look things up by position here, but by something like a descriptive text key. Square brackets read the associated value. An assignment to the same key replaces it. Each key appears only once. Accessing a missing key causes a KeyError, which you can handle deliberately later.`,why:`Related details such as a name and a score are easier to understand through keys than through position numbers.`,task:`Trace the dictionary: What value does score have before and after the assignment? Write down both print outputs. Explain why access is by key and not by position. Optionally change the name to Lina and think about which output changes.`,explanation:`The value under the key score is 3 at first. The assignment replaces it with 5; the name entry stays untouched. Access with square brackets looks up the key, not the second position. A missing key would raise a KeyError.`,question:`What does 'score' denote in player['score']?`,choices:[`A key`,`The second list position`,`A function`],feedback:`A dictionary is addressed through its keys. The order of the entries is not decisive for access, and score is not a function.`,code:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5
print(player['name'])
print(player['score'])`,starter:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5
print(player['name'])
print(player['score'])`,solution:`player = {'name': 'Ada', 'score': 3}
player['score'] = 5       # replaces 3 with 5
print(player['name'])     # Ada
print(player['score'])    # 5
# 'name' and 'score' are keys, not list positions.`,codeNote:`Python 3; the keys here are strings and are therefore in quotation marks.`},"unique-sets":{title:`Avoiding Duplicate Values`,body:`A set is a collection of distinct values. You can write it with curly braces and values without colons. Equal values that are named several times are stored only once. The function len returns the number of elements. With in you check whether a value is contained; the result is boolean. Sets have no reliable positional order and do not support access through an index. For an empty set you need set(), because empty curly braces already create an empty dictionary.`,why:`Unique categories or already visited identifiers can be collected without a duplicate check of your own.`,task:`Examine the set: How many elements remain, and what does the test for python give? Write down both outputs. Explain why the duplicate mention does not matter. Optionally work out in your head what 'web' in tags gives.`,explanation:`The set stores python only once; python and learn remain, so two elements. The in test checks membership and returns True. A position like tags[0] does not exist for sets, and the output order is not reliable.`,question:`How many elements does {1, 1, 2} contain?`,choices:[`Three`,`Two`,`One`],feedback:`Sets store equal values only once. From {1, 1, 2}, 1 and 2 remain, so two elements.`,code:`tags = {'python', 'learn', 'python'}
print(len(tags))
print('python' in tags)`,starter:`tags = {'python', 'learn', 'python'}
print(len(tags))
print('python' in tags)`,solution:`tags = {'python', 'learn', 'python'}
print(len(tags))          # 2
print('python' in tags)   # True
# 'web' in tags would be False.`,codeNote:`Python 3; the example prints a count and a membership test, not a set order.`},"tuples-and-unpacking":{title:`Unpacking Related Values`,body:`A tuple holds values in an order but does not allow replacing individual entries. In the example, round parentheses and commas mark the pair of values. What defines a tuple is the comma; with a single entry it must be there too. With unpacking, you can assign the contained values to several names at once. The number of names must match the number of values. A tuple is handy for fixed groupings, but it does not automatically make contained mutable objects immutable.`,why:`A coordinate pair or two return values get understandable individual names when unpacked.`,task:`Trace point, x and y. What value does each name get when unpacking, and what do the two print calls output? Write down the trace. Optionally change point to (7, 2) and think about which outputs appear.`,explanation:`When unpacking, the values are distributed in order: first 3 to x, then 5 to y. The number of names must match the number of values. The tuple itself stays unchanged; x and y are their own names for the contained values.`,question:`What happens with x, y = (3, 5)?`,choices:[`Both names get the whole tuple`,`The values are added`,`x gets 3 and y gets 5`],feedback:`Unpacking distributes the values to the names by position. It adds nothing and does not assign the whole tuple to both names.`,code:`point = (3, 5)
x, y = point
print(x)
print(y)`,starter:`point = (3, 5)
x, y = point
print(x)
print(y)`,solution:`point = (3, 5)
x, y = point      # x = 3, y = 5
print(x)          # 3
print(y)          # 5
# With (7, 2): x = 7, y = 2.`,codeNote:`Python 3; when unpacking, two comma-separated names stand to the left of =.`},"standard-library-imports":{title:`Importing Existing Tools`,body:`Python comes with a standard library. Its tools are organized in modules, which you make available with import. import math, for example, binds the name math to the math module. A period accesses a name inside it. math.sqrt, with the parentheses after it, calls the square root function. You do not have to install this module separately. The module name keeps it visible, while reading, where the function comes from. Importing does not, however, mean that every conceivable additional package is already available.`,why:`Proven library functions save you from writing your own implementations for common tasks.`,task:`Read the import and the call: Where does sqrt come from, and what value does print output? Write down the output and explain why math.sqrt(81) returns a floating-point number. Optionally change 81 to 144.`,explanation:`import math binds the module name. The period selects sqrt from that module; the parentheses pass 81. sqrt returns the square root as a float, so 9.0 rather than 9. The module is part of the standard library and does not need to be installed separately.`,question:`What does import math make available?`,choices:[`The standard library module math`,`All external Python packages`,`A variable with the value 81`],feedback:`import math loads exactly this module. The period accesses a name inside it; no further packages or a variable with the value 81 are created by it.`,code:`import math

root = math.sqrt(81)
print(root)`,starter:`import math

root = math.sqrt(81)
print(root)`,solution:`import math

root = math.sqrt(81)  # math is the module, sqrt the function
print(root)           # 9.0
# With 144: 12.0`,codeNote:`Python 3; math is part of the standard library and needs no package installation.`},"specific-exceptions":{title:`Handling Expected Errors`,body:`Some operations can fail even though the program text is valid. int, for example, converts suitable text into a whole number, but it cannot read a number from the word three. This raises an exception of type ValueError. A try block contains the risky step. The matching except block names the exception you want to handle. Only for this error does its indented alternative run. Catch known errors as specifically as possible, so that unexpected program errors stay visible and do not vanish as an apparent success.`,why:`Invalid input needs an understandable reaction instead of an uncontrolled program crash.`,task:`Trace the try block with text = 'three'. Which statement fails, which except block runs, and what appears? Write down the output. Optionally change text to '12' and think about which path then runs.`,explanation:`int cannot convert three into a whole number and raises ValueError. The rest of the try block is skipped and the matching except block is executed. With 12, the conversion succeeds, quantity contains 12, and the error alternative stays unused.`,question:`Which exception do we handle specifically for int("three")?`,choices:[`KeyError`,`ValueError`,`Every conceivable exception at once`],feedback:`The text is unsuitable as a number; int reports this with ValueError. KeyError belongs to missing dictionary keys, and the except block names exactly one type.`,code:`text = 'three'
try:
    quantity = int(text)
    print(quantity)
except ValueError:
    print('Please enter a whole number')`,starter:`text = 'three'
try:
    quantity = int(text)
    print(quantity)
except ValueError:
    print('Please enter a whole number')`,solution:`text = 'three'
try:
    quantity = int(text)  # fails with ValueError
    print(quantity)       # is skipped
except ValueError:
    print('Please enter a whole number')  # is output
# With '12': quantity = 12, output 12; except does not run.`,codeNote:`Python 3; try and except each end with a colon and have indented blocks.`},"string-methods":{title:`Cleaning Up Text`,body:`Values can provide matching functions through a period. Such functions are called methods. On a string, strip() removes outer spaces and line breaks, while lower() converts letters to lowercase. The empty parentheses run the respective method. Both methods return a new string; the original text stays unchanged. We deliberately store the intermediate results under their own names, so that each step is visible. strip does not remove spaces in the middle of the text. Cleanup should always fit the business rules of your application.`,why:`Superfluous spaces and different capitalization should not needlessly get in the way of simple search comparisons.`,task:`Trace raw, trimmed and normalized. What value does each name have, and what does print output? Write down the trace. Optionally change raw to '  Yes  ' and think about whether the comparison with 'yes' gives True.`,explanation:`strip removes outer spaces and line breaks, lower converts all letters to lowercase. Both methods return new strings; raw and trimmed stay unchanged. That is why the next step needs its own name. With  Yes  you get yes, and the comparison with yes would be True.`,question:`Does raw.strip() change the string in raw itself?`,choices:[`Always`,`Only with capital letters`,`No, it returns a new string`],feedback:`Strings are immutable; strip returns a new value. You must store the return value or use it directly, otherwise raw stays unchanged.`,code:`raw = '  PYTHON  '
trimmed = raw.strip()
normalized = trimmed.lower()
print(normalized)`,starter:`raw = '  PYTHON  '
trimmed = raw.strip()
normalized = trimmed.lower()
print(normalized)`,solution:`raw = '  PYTHON  '          # contains outer spaces
trimmed = raw.strip()       # 'PYTHON'
normalized = trimmed.lower()  # 'python'
print(normalized)           # python
# With '  Yes  ' -> 'yes'; the comparison with 'yes' would be True.`,codeNote:`Python 3; the methods here belong to string values, not to an imported module.`},"unit-tests":{title:`Checking Behavior with unittest`,body:`A test compares an actual result with an expectation. unittest is part of the standard library. The line class DoubleTests(unittest.TestCase) creates a test class as a given frame; you do not have to design classes yourself for this yet. An indented method inside it starts with test_ so that unittest finds it. self refers to the current test object. self.assertEqual compares two values and reports a mismatch. unittest.main() starts the test run when this file is run directly. A passing example test does not prove correctness for all possible inputs, though.`,why:`Repeatable checks show when a later change breaks behavior that was already expected.`,task:`Read the test without running it here: Which call does test_positive check, and which expectation does assertEqual compare? Explain what a failure would mean. Optionally add a method test_zero for double(0).`,explanation:`test_positive calls double(3) and compares the return value 6 with the expectation 6. A failure would mean that the actual value differs; the test does not repair the code. test_zero checks the edge case 0. The method name must start with test_ so that unittest finds the method during the test run.`,question:`What does assertEqual(actual, expected) do?`,choices:[`It checks both values for equality`,`It changes actual to match the expectation`,`It proves all properties of the function`],feedback:`An assertion checks one concrete expectation. It does not change the actual value and does not automatically cover all cases.`,code:`import unittest

def double(number):
    return number * 2

class DoubleTests(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(double(3), 6)

unittest.main()`,starter:`import unittest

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
        self.assertEqual(double(3), 6)  # actual 6, expected 6

    # Optional:
    def test_zero(self):
        self.assertEqual(double(0), 0)

unittest.main()`,codeNote:`Save as a standalone file test_double.py and start it with python test_double.py. Not meant for an interactive notebook cell.`},"list-comprehensions":{title:`Deriving a New List`,body:`A list comprehension describes a new list built from an existing collection. Inside square brackets comes first the expression for each new value, followed by for, an element name, in and the source collection. Read the example as: compute number times two for each number in numbers. Unlike an ordinary loop block, this notation needs no colon. The source list is not changed. Use this form for short, readable transformations; several actions or complicated decisions fit better in an ordinary loop.`,why:`Simple transformations of whole collections become concise, without overwriting the original data.`,task:`Read the comprehension as a short loop: What value does number have on each pass, and how does doubled come about? Write down the output. Optionally change number * 2 to number * number and think about which new list results.`,explanation:`The comprehension reads numbers from left to right and computes the expression before the for for each element. The results form a new list; numbers stays [1, 2, 3]. A colon is not needed here, because no statement block follows. With number * number you get the squares 1, 4 and 9.`,question:`Does this list comprehension change numbers?`,choices:[`Yes, its entries are replaced`,`No, a new list is created`,`Yes, it is emptied`],feedback:`The comprehension reads numbers and builds its own result list. The source list is neither changed nor emptied.`,code:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]
print(doubled)`,starter:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]
print(doubled)`,solution:`numbers = [1, 2, 3]
doubled = [number * 2 for number in numbers]  # [2, 4, 6]
print(doubled)                                # [2, 4, 6]
# With number * number: [1, 4, 9].`,codeNote:`Python 3; the entire result list is built immediately in memory.`},"files-with-context":{title:`Closing Files Reliably`,body:`open opens a file and returns a file object. The mode w writes and replaces existing content; r reads. encoding="utf-8" sets the text encoding explicitly. These named arguments consist of a parameter name, an equals sign and a value. with manages the opened file, and as binds it to a name inside the block. When the block is left, the file is closed even if an exception occurs. write writes text, read reads it. The character sequence \\n in the string stands for a line break.`,why:`File contents remain after the program ends; closing in a controlled way reliably frees the associated resources.`,task:`Read the two with blocks: What is in the file after the first block, and what does the second block output? Explain what encoding and with are for. Optionally change the written text to Learn Python and work out the output.`,explanation:`The mode w empties the file and writes the text. The character sequence \\n in the string stands for a line break. The second block reads exactly this content; print appends a line break of its own. with closes the file even if an exception occurs and frees the resource; encoding sets the text encoding explicitly.`,question:`What does the file mode w mean for an existing file?`,choices:[`It only reads`,`It always appends at the end`,`It replaces its previous content`],feedback:`w opens for writing and empties existing content. That is why the example belongs in a practice folder; for reading you would need r, for appending a.`,code:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hello\\n')

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()
print(text)`,starter:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hello\\n')

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()
print(text)`,solution:`with open('lesson-note.txt', 'w', encoding='utf-8') as file:
    file.write('Hello\\n')  # File content: Hello plus a line break
                           # with closes the file at the end of the block

with open('lesson-note.txt', 'r', encoding='utf-8') as file:
    text = file.read()     # text = 'Hello\\n'
print(text)                # Hello, plus an extra line break from print
# With 'Learn Python\\n', Learn Python appears accordingly.`,codeNote:`Python 3 with write permission in the working folder. Overwrites lesson-note.txt. Use a practice folder; print adds another line break.`},"references-and-mutation":{title:`Two Names, One List`,body:`For a list, an assignment does not automatically copy its content. After shared = original, both names refer to the same list object. The method append adds a value to this object. That is why the change is visible through both names. copy(), by contrast, creates a new outer list. This copy is shallow: contained lists or other mutable objects would still be shared. Our example contains only numbers, so a shallow copy is enough for the separation we want.`,why:`Unexpected shared changes are a common source of errors when lists are passed around.`,task:`Trace the two names: Why is append(3) also visible in original? Write down both outputs. Explain what copy() would change. Optionally replace shared = original with shared = original.copy().`,explanation:`The assignment does not copy a list; it binds a second name to the same object. append changes the object, so both names see the 3. copy() creates a new outer list; a later change to the copy then no longer reaches original. The copy is shallow, which is enough for the numbers here.`,question:`What happens with shared = original for a list?`,choices:[`Both names refer to the same list`,`All contained objects are deep-copied`,`original is deleted`],feedback:`A plain assignment binds another name to the existing object. No copy is made, and original is not deleted.`,code:`original = [1, 2]
shared = original
shared.append(3)
print(original)`,starter:`original = [1, 2]
shared = original
shared.append(3)
print(original)
print(shared)`,solution:`original = [1, 2]
shared = original          # both names point to the same list object
shared.append(3)           # changes this one object
print(original)            # [1, 2, 3]
print(shared)              # [1, 2, 3]
# With shared = original.copy(), original would stay [1, 2].`,codeNote:`Python 3; append changes the list directly and does not return a new list object as a result.`},"iterator-consumption":{title:`Iteration Has State`,body:`You can loop over a list several times. An iterator, by contrast, remembers the current position within one pass. iter creates an iterator from a suitable collection, and next requests its next value. When nothing is left, next without a default value raises StopIteration. A for loop does this advancing and stopping for you. list collects all values still available from an iterator into a list. Values that were already consumed do not appear again. A new iterator over the same list starts from the beginning again.`,why:`File streams and many library results deliver values step by step; reading ahead by accident can consume data.`,task:`Trace the iterator: What value does the first next return, and which values remain for list? Write down both outputs. Explain why a second list(iterator) does not show all the names again. Optionally add a second next call.`,explanation:`iter creates an iterator with positional state. next returns Ada and moves on; list collects only the values not yet consumed, Lina and Mika. A second list call would then find nothing, because the iterator is exhausted. A new iter(names) call, on the other hand, would start at Ada again.`,question:`What does list(iterator) contain after a value has already been read?`,choices:[`Always all the original values`,`Only the values still available`,`Always an empty list`],feedback:`An iterator remembers its progress. list does not reset it, but reads only the remaining values; after the last value, the list would be empty.`,code:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))
print(list(iterator))`,starter:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))
print(list(iterator))`,solution:`names = ['Ada', 'Lina', 'Mika']
iterator = iter(names)
print(next(iterator))  # Ada
print(list(iterator))  # ['Lina', 'Mika']
# After one more next (Lina), only ['Mika'] would remain for list.`,codeNote:`Python 3; the output first shows Ada, then the remaining list with Lina and Mika.`},"generator-yield":{title:`Producing Values on Demand`,body:`A function with yield is a generator function. Calling it first returns a generator, which provides values step by step, like an iterator. yield hands out a value and pauses the function at that point. On the next request, it continues after that point. return, by contrast, would end the call. In the example, range(3) produces the numbers zero to two in turn; the upper limit is not included. The for loop requests only the next generator value each time, instead of building a result list beforehand.`,why:`Large amounts of data can be processed step by step, without storing all results at the same time.`,task:`Trace squares(): What values does range(3) produce, and what does the for loop output? Write down the trace. Explain when the generator pauses. Optionally change range(3) to range(4) and think about the extra output.`,explanation:`range(3) yields 0, 1 and 2; the upper limit is not included. yield hands out the square each time and pauses; the loop requests the next value only when needed. That is why no complete result list is created in advance. range(4) adds the value 9.`,question:`What distinguishes yield from return?`,choices:[`yield automatically saves a file`,`yield always runs everything immediately`,`yield pauses and can resume later`],feedback:`A generator remembers its position after yield and continues there on the next request. return would end the call, and a file is not saved automatically.`,code:`def squares():
    for number in range(3):
        yield number * number

for value in squares():
    print(value)`,starter:`def squares():
    for number in range(3):
        yield number * number

for value in squares():
    print(value)`,solution:`def squares():
    for number in range(3):      # 0, 1, 2
        yield number * number    # pauses after each value is handed out

for value in squares():
    print(value)                 # 0, 1, 4 (one line each)
# range(4) adds 9.`,codeNote:`Python 3; a consumed generator does not start over. A new function call creates a new generator.`},"annotations-and-runtime":{title:`Type Hints Are Not a Runtime Check`,body:`Type annotations describe the expected kinds of values. After a parameter name, : int marks an expected whole number. After the parentheses, -> int describes the return value. Python normally does not enforce these hints on a call. Editors and additional type checkers can, however, use them to detect unsuitable calls. In the example, multiplication also works for text and repeats it, even though the annotation expects int. If a program should reject input at runtime, it needs additional checks or suitable validation at its input boundary.`,why:`Type hints document interfaces, but they do not replace checking data that is actually read in.`,task:`Read the annotations and both calls. What values are passed, and what does double('ha') output? Explain why the annotation does not prevent the second call. Optionally change 'ha' to 4 and work out both outputs.`,explanation:`The annotation describes the expectation: number should be an int, and so should the return value. Python still binds ha to number on the call; the asterisk repeats text, hence haha. A type checker could report the call, the runtime does not. Real checks need validation at the input boundary.`,question:`What does : int on a parameter normally do?`,choices:[`It describes the expected type for people and tools`,`It automatically converts any text`,`It prevents every unsuitable call at runtime`],feedback:`Annotations are hints for people and tools. They convert nothing and normally enforce no runtime check; the call with text remains possible.`,code:`def double(number: int) -> int:
    return number * 2

print(double(3))
print(double('ha'))`,starter:`def double(number: int) -> int:
    return number * 2

print(double(3))
print(double('ha'))`,solution:`def double(number: int) -> int:
    return number * 2

print(double(3))     # 6
print(double('ha'))  # haha; the annotation does not check at runtime
# With double(4): 6 and 8.`,codeNote:`Python 3; the second call deliberately violates the type hint. A type checker should report it; Python itself outputs haha.`},"async-await":{title:`Waiting for Work Without Blocking`,body:`async def defines an asynchronous function. Calling it creates a coroutine object; the body does not start running yet. Inside such a function, await waits for a suitable asynchronous operation and can hand control back to the event loop. asyncio.run starts this loop for our standalone program. asyncio.sleep stands in for a waiting time here, without blocking the thread the way a normal sleep would. Several awaits used one after another are still organized one after another and do not automatically make work simultaneous.`,why:`During slow input or output, an application can handle other tasks that are ready.`,task:`Trace main: When does greet start, when does await pause, and what does print output? Write down the order. Explain why two consecutive awaits do not automatically run in parallel. Optionally change the return text to Ready.`,explanation:`The call greet() creates a coroutine; only await starts it and waits for the result. sleep pauses without blocking the thread, after which greet returns Hello. main continues only after this await; two awaits in a row are therefore ordered one after another. asyncio.run starts the loop for the standalone program.`,question:`Do two directly consecutive awaits automatically run at the same time?`,choices:[`Yes, always on two processor cores`,`No, the second one only begins after the first here`,`Only if both return text`],feedback:`await waits at this point; the second call only begins after the first. Scheduling things at the same time needs additional tools such as gather or tasks.`,code:`import asyncio

async def greet():
    await asyncio.sleep(0.01)
    return 'Hello'

async def main():
    message = await greet()
    print(message)

asyncio.run(main())`,starter:`import asyncio

async def greet():
    await asyncio.sleep(0.01)
    return 'Hello'

async def main():
    message = await greet()
    print(message)

asyncio.run(main())`,solution:`import asyncio

async def greet():
    await asyncio.sleep(0.01)  # pauses and hands control back
    return 'Hello'

async def main():
    message = await greet()    # waits for the result
    print(message)             # Hello

asyncio.run(main())            # starts the event loop
# With 'Ready', Ready appears.`,codeNote:`Run as a Python 3.10+ script. asyncio is part of the standard library. asyncio.run must not be started inside an event loop that is already running.`},"concurrent-gather":{title:`Starting Independent Tasks Together`,body:`asyncio.gather schedules several asynchronous operations together and waits for their results. This lets waiting times overlap. The result list follows the order of the operations you passed, not the order in which they finish. Concurrency is not a guarantee of parallel computation on several processor cores. CPU-intensive loops still block the event loop unless they are moved elsewhere. Our tasks only return their own results and change no shared state. That makes it easier to understand; shared changes, errors and cancellations need additional planning.`,why:`Independent input and output tasks do not have to wait for each other unnecessarily.`,task:`Read gather: Why can the waiting times overlap, and in what order are the results? Write down the output. Explain what changes with a third load('C'). Optionally add load('C').`,explanation:`gather schedules all three coroutines together; their waiting times can therefore overlap. The result list stays in the order of the arguments A, B, C, even if one task finishes earlier. Concurrency here does not automatically mean parallel CPU work; a blocking loop would still halt the event loop.`,question:`What order do successful gather results have?`,choices:[`Always sorted alphabetically`,`The order of completion`,`The order of the operations passed in`],feedback:`gather assigns the results to the passed arguments, regardless of when they finish. No sorting takes place.`,code:`import asyncio

async def load(name):
    await asyncio.sleep(0.01)
    return name

async def main():
    results = await asyncio.gather(load('A'), load('B'))
    print(results)

asyncio.run(main())`,starter:`import asyncio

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

asyncio.run(main())`,codeNote:`Python 3.10+ as a standalone script. sleep simulates waiting; no network calls are made.`},"json-persistence":{title:`Saving Structured Data`,body:`JSON is a text format for simple structured data. The standard module json can write suitable Python values into this format and read them back. dump writes a value to an open file object, and load reads a value back from it. The familiar with block takes care of closing. Not every Python object fits into JSON unchanged: sets, for example, are not directly supported, and dictionaries should use text keys here. Data that has been read in also deserves a check before your program relies on particular keys or kinds of values.`,why:`Settings and small collections of data should be kept in a structured form between program runs.`,task:`Trace writing and reading: Which Python value is stored, which value comes back, and what does print output? Write down the output. Explain why the JSON text contains double quotation marks. Optionally change dark to light.`,explanation:`dump translates the dictionary into JSON text; JSON uses double quotation marks for keys and text values. load reads this text and creates a dictionary again. Access through the key theme returns dark. The program should check the data it reads in before relying on particular keys or kinds of values.`,question:`What job does json.load(file) do?`,choices:[`Read JSON from an open file`,`Automatically validate any Python class`,`Only close a file`],feedback:`load reads and interprets JSON. Business checks of the resulting data remain a separate task; the with block closes the file.`,code:`import json

settings = {'theme': 'dark'}
with open('lesson-settings.json', 'w', encoding='utf-8') as file:
    json.dump(settings, file)

with open('lesson-settings.json', 'r', encoding='utf-8') as file:
    restored = json.load(file)
print(restored['theme'])`,starter:`import json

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
    restored = json.load(file)  # a dictionary again
print(restored['theme'])        # dark
# With 'light', light appears.`,codeNote:`Python 3 with write permission. Overwrites lesson-settings.json in the working folder. Invalid JSON can raise an error when read.`},"module-entry-point":{title:`Separating Calculation from Program Start`,body:`A Python file can be started directly or imported as a module. For this, Python sets the special name __name__: on a direct start it contains the text __main__, on an import the module name. The condition in the example therefore lets main run only on a direct start. The calculation function stays independent of the output and can later be imported and tested. main collects the steps of the actual program. This small structure is enough for many first projects; additional files should only be added with an understandable responsibility.`,why:`An import should provide reusable functions without unintentionally starting the whole program.`,task:`Compare direct start and import: When is __name__ equal to "__main__", and when does main run? Write down what appears on a direct start. Explain why the import does not print 7. Optionally change the list to [5, 6, 7] and work out the output.`,explanation:`On a direct start, Python sets __name__ to __main__, the condition is true, and main runs. On an import, __name__ holds the module name, the condition is false; total stays importable without the output starting. sum adds 3 and 4 to 7; with [5, 6, 7] it would be 18.`,question:`When is __name__ equal to "__main__"?`,choices:[`On every import`,`When the file is started directly`,`Only inside a class`],feedback:`The start guard distinguishes direct execution from an import. On an import, __name__ contains the module name, not __main__.`,code:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))

if __name__ == '__main__':
    main()`,starter:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))

if __name__ == '__main__':
    main()`,solution:`def total(prices):
    return sum(prices)

def main():
    print(total([3, 4]))  # direct start: 7; not executed on import

if __name__ == '__main__':
    main()  # true only on a direct start
# With [5, 6, 7] the output would be 18.`,codeNote:`Save as totals.py with Python 3. sum adds the values of a collection. The start guard prevents main from running on import.`},"validate-boundaries":{title:`Rejecting Invalid Input Early`,body:`A function needs a clear contract: Which inputs does it accept, and what does it return? For a quantity, we require a non-negative whole number here. type(quantity) returns the concrete kind of value; is not checks whether it is not exactly int. This also rules out boolean values, even though Python treats them like numbers in some calculations. raise explicitly triggers an exception. TypeError denotes the wrong kind of value here, ValueError an unacceptable value of the right kind. Only after these checks does the calculation begin.`,why:`Clear input boundaries prevent invalid data from causing hard-to-understand follow-up errors later.`,task:`Read the contract of cost: Which inputs are allowed, and which raise TypeError or ValueError? Trace cost(3), cost('3'), cost(True) and cost(-1) in your head. Optionally add a try block for cost(-1) that outputs Check quantity.`,explanation:`The contract requires an exact int and a non-negative value. "3" is text, True is bool; both fail the type check with TypeError. -1 is an int but negative, so ValueError. The try block catches only this expected value error; cost(3) returns 15.`,question:`Which input leads to ValueError under this contract?`,choices:[`'3'`,`True`,`-1`],feedback:`-1 is a whole number but violates the non-negative condition. '3' and True already fail the exact type check and raise TypeError.`,code:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Whole number required')
    if quantity < 0:
        raise ValueError('Quantity must not be negative')
    return quantity * 5

print(cost(3))`,starter:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Whole number required')
    if quantity < 0:
        raise ValueError('Quantity must not be negative')
    return quantity * 5

print(cost(3))`,solution:`def cost(quantity):
    if type(quantity) is not int:
        raise TypeError('Whole number required')
    if quantity < 0:
        raise ValueError('Quantity must not be negative')
    return quantity * 5

print(cost(3))  # 15
# cost('3') -> TypeError; cost(True) -> TypeError (bool is not exactly int)
# cost(-1) -> ValueError

try:
    print(cost(-1))
except ValueError:
    print('Check quantity')  # is output`,codeNote:`Python 3; the exact type check is a deliberate contract decision of this example, not a general obligation for every function.`},"review-ai-change":{title:`Reviewing an AI Change`,body:`A convincingly explained AI change is not yet evidence of correct behavior. First check the concrete requirement, and then the lines that were actually changed. Here the contract is: free shipping applies from 50 euros, including exactly 50. A proposed > overlooks this boundary value. The unittest comparison makes the deviation reproducible. Also read whether new dependencies or side effects were added. Accept a fix only after your own check and a suitable test run; neither a comment nor an AI assurance replaces these steps.`,why:`Small, plausible-looking changes can shift business boundaries even though the code still runs.`,task:`Check the AI proposal against the rule: free shipping from 50 euros inclusive. Which case does test_threshold cover, and why does it fail with >? Optionally fix the comparison and add the boundary tests for 49 and 51.`,explanation:`With >, shipping(50) returns 5, the test expects 0 and fails. This is the only case that tells > and >= apart under this rule. >= includes the boundary; the tests for 49 and 51 secure both sides. Only after this proof should the change be accepted.`,question:`Which test exposes the difference between > and >= here?`,choices:[`shipping(50) must give 0`,`shipping(100) must give 0`,`shipping(10) must give 5`],feedback:`Only the exact boundary value 50 separates the two comparisons. 100 is above it in both cases, 10 below; there > and >= give the same results.`,code:`import unittest

def shipping(total):
    if total > 50:
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)

unittest.main()`,starter:`import unittest

def shipping(total):
    if total > 50:
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)

unittest.main()`,solution:`import unittest

def shipping(total):
    if total >= 50:   # Fix: include 50
        return 0
    return 5

class ShippingTests(unittest.TestCase):
    def test_threshold(self):
        self.assertEqual(shipping(50), 0)  # exposes >

    def test_below(self):
        self.assertEqual(shipping(49), 5)

    def test_above(self):
        self.assertEqual(shipping(51), 0)

unittest.main()`,codeNote:`Python 3 as a standalone test file. This review example deliberately contains a boundary error; the test fails before the fix.`},"behavior-preserving-refactoring":{title:`Refactoring Without Changing Behavior`,body:`Refactoring changes the internal structure while the agreed behavior stays the same. Our function already sums numbers correctly, but it writes its own loop to do so. sum does exactly this job for the lists of whole numbers agreed on here. Before the change, you record examples, including an empty list and negative values. Afterwards you check the same expectations again. Do not mix the simplification with new input rules or a different return type on the side. Small, separate changes are easier to understand and to trace when problems occur.`,why:`Simpler code reduces maintenance work, as long as existing users keep getting the same result.`,task:`Compare the loop with the proposal return sum(numbers). What results do both give for [2, 3], [] and [-2, 3]? Explain why this is a refactoring. Optionally replace the loop with sum and keep the tests unchanged.`,explanation:`sum adds the elements and returns 5 for [2, 3], 0 for [] and 1 for [-2, 3]. These are the same results as with the loop. Because the contract and all return values stay the same, the structural change is a refactoring. New error cases or a different return type would be behavior changes instead.`,question:`Which change is a refactoring here?`,choices:[`Suddenly rejecting empty lists`,`Replacing the loop with sum under the same contract`,`Returning a string instead of a number`],feedback:`Refactoring preserves observable behavior. Additionally rejecting empty lists or returning a string would be a behavior change, not a pure restructuring.`,code:`def total(numbers):
    result = 0
    for number in numbers:
        result = result + number
    return result

print(total([2, 3]))`,starter:`import unittest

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
    return sum(numbers)  # same results for the agreed contract

class TotalTests(unittest.TestCase):
    def test_values(self):
        self.assertEqual(total([2, 3]), 5)
        self.assertEqual(total([]), 0)
        self.assertEqual(total([-2, 3]), 1)

unittest.main()`,codeNote:`Python 3; the contract considered covers lists of whole numbers, including empty lists.`},"temporary-file-tests":{title:`Testing File Behavior in Isolation`,body:`File tests should neither depend on old files nor overwrite real user data. TemporaryDirectory from tempfile provides a temporary folder of its own for this and cleans it up after the with block. Path from pathlib describes file paths; the slash here joins a Path object with a file name. write_text and read_text write or read text respectively and close the file internally. Passing the path as a parameter keeps the function flexible. The test controls content and environment itself and is therefore repeatable.`,why:`Isolated tests check real file access without assuming a fixed working folder.`,task:`Read the test: Why does save_note work in a temporary folder, and why does the check fail when an empty string is written? Trace save_note(path, 'Learning'). Optionally replace the empty string with text.`,explanation:`TemporaryDirectory provides a folder of its own and cleans it up after the with block; the test therefore does not depend on old files. save_note receives the path and the text. If write_text receives an empty string, the file would stay empty, and the comparison with Learning would fail. With text, it contains the passed value, and read_text reads it back.`,question:`Why does the test create a temporary folder?`,choices:[`So that no file is written`,`So that all errors disappear automatically`,`So that file access has its own tidy environment`],feedback:`Real file access takes place, but in a controlled environment that is cleaned up afterwards. Errors do not disappear because of it.`,code:`from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / 'note.txt'
    path.write_text('Hello', encoding='utf-8')
    print(path.read_text(encoding='utf-8'))`,starter:`import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

def save_note(path, text):
    path.write_text('', encoding='utf-8')

class NoteTests(unittest.TestCase):
    def test_saved_text(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / 'note.txt'
            save_note(path, 'Learning')
            self.assertEqual(path.read_text(encoding='utf-8'), 'Learning')

unittest.main()`,solution:`import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

def save_note(path, text):
    path.write_text(text, encoding='utf-8')  # writes the passed text

class NoteTests(unittest.TestCase):
    def test_saved_text(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / 'note.txt'
            save_note(path, 'Learning')
            self.assertEqual(path.read_text(encoding='utf-8'), 'Learning')

unittest.main()`,codeNote:`Python 3; from … import … imports individual names. Requires write permission in the temporary directory and cleans up the folder it created afterwards.`},"project-learning-report":{title:`Final Project: Your Learning Report`,body:`Combine the building blocks you know into a small learning report. A list contains dictionaries with a title and a boolean completion status. The function completed_titles collects only the titles of completed tasks into a new list. The method join connects their texts with a separator; here it uses a line break. main handles the file output, while the selection function stays checkable without file access. Work on the selection rule first, then check empty and mixed task lists, and only afterwards deliberately run the file part in a practice folder.`,why:`A manageable, complete program shows how data model, calculation, tests and output work together.`,task:`Read the complete flow: How does report come from the tasks, which titles end up in lesson-report.txt, and why does the start guard prevent output on a test import? Also check the selection for an empty and a mixed list. Optionally add the missing done condition and the two tests.`,explanation:`Without the done condition, every title would be collected; with the condition, only Variables remains. join connects the list with line breaks, and main writes the result to the file. The tests import the module; __name__ is then not __main__, main does not run, and the file is not overwritten. python -m unittest learning_report runs the tests, python learning_report.py writes the report.`,question:`Why does the selection function stay free of file access?`,choices:[`So that its results can be checked independently of the file system`,`Because Python forbids functions with files`,`So that the tests automatically validate all inputs`],feedback:`A pure selection can be checked directly with inputs and expected results. The file output has its own responsibility in main; the tests do not validate inputs.`,code:`def completed_titles(tasks):
    titles = []
    for task in tasks:
        if task['done']:
            titles.append(task['title'])
    return titles

print(completed_titles([{'title': 'Lists', 'done': True}]))`,starter:`def completed_titles(tasks):
    titles = []
    for task in tasks:
        titles.append(task['title'])
    return titles

def main():
    tasks = [
        {'title': 'Variables', 'done': True},
        {'title': 'Generators', 'done': False},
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
        if task['done']:          # only completed tasks
            titles.append(task['title'])
    return titles

class ReportTests(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(completed_titles([]), [])

    def test_mixed(self):
        tasks = [
            {'title': 'Variables', 'done': True},
            {'title': 'Generators', 'done': False},
        ]
        self.assertEqual(completed_titles(tasks), ['Variables'])

def main():
    tasks = [
        {'title': 'Variables', 'done': True},
        {'title': 'Generators', 'done': False},
    ]
    report = '\\n'.join(completed_titles(tasks))  # 'Variables'
    with open('lesson-report.txt', 'w', encoding='utf-8') as file:
        file.write(report)
    print(report)

if __name__ == '__main__':
    main()  # start guard: do not run on test import`,codeNote:`Python 3. The complete starter and the solution write lesson-report.txt in the working folder and overwrite existing content. The input data is assumed to be already validated here.`}},u=e({lessons:()=>f,tracks:()=>d}),d={foundations:{title:`Your First Steps in Java`,level:`Beginner`,description:`Store, compare and repeat values in JShell: fourteen small steps, each with one new idea.`},core:{title:`Building Java Programs`,level:`Intermediate`,description:`From the class skeleton through objects and collections to checks without any external libraries.`},runtime:{title:`Understanding Java at Runtime`,level:`Advanced`,description:`Use the JVM, references, memory, resources and concurrent tasks with intent.`},professional:{title:`Evolving Code Reliably`,level:`Practice`,description:`Write idiomatic Java, narrow down errors, review AI changes and finish a project.`}},f={"variable-output":{title:`A Name, an Output`,body:`A variable is a named place for a value. In the first line, this place is called name. String tells Java that it holds text. We write text between double quotation marks. The equals sign assigns the text, and the semicolon ends the statement. The second line shows the stored value in the terminal. System.out.println is a ready-made way to produce output from the Java standard library: it writes the value to the terminal. You simply use it as it is and do not need to write your own method or class yet.`,why:`Named values make information reusable, for example a name in a greeting.`,task:`Store your name in name and print the variable.`,explanation:`Mina is just one possible name. The output uses name without quotation marks and therefore shows the stored text.`,question:`What does System.out.println(name) do?`,choices:[`It shows the value of the variable name.`,`It creates a new variable.`,`It always shows the word name.`],feedback:`Without quotation marks, name stands for the variable. println shows its current content.`,code:`String name = "Ada";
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
}`,codeNote:`Complete content of the file Main.java with JDK 17 or newer. Compile it in the file's folder with javac -encoding UTF-8 Main.java and start it with java Main. Code is not run here. strip() removes outer whitespace. All data lives in memory; there is no file and no database. The list parameters are always called with an existing list.`}},p=e({lessons:()=>h,tracks:()=>m}),m={foundations:{title:`Starting Step by Step`,level:`Beginner`,description:`From small outputs, values and decisions to your first own functions.`},core:{title:`Understanding Rust Values`,level:`Core`,description:`Own and borrow text, use collections, and handle missing or failed results.`},runtime:{title:`Putting Programs Together`,level:`Practice`,description:`Your own data models, modules, tests and controlled input and output with the standard library.`},professional:{title:`Evolving with Care`,level:`Advanced`,description:`Shared capabilities, valid references, reviewed changes and a small final project.`}},h={"variable-ausgeben":{title:`One Name, One Output`,body:`A program is made of statements that the computer runs. Here, let stores a value under a name. The variable name then stands for the text Ada. Quotation marks mark text; the semicolon ends the statement. The line with println! is a ready-made output macro: it prints the stored text. The curly braces inside the quotation marks are a placeholder. At first you only replace the text and watch how the output changes.`,why:`Named values make information reusable, instead of typing the same text again everywhere.`,task:`Read the starter and predict which line is printed. Explain where the text comes from. Then change only the text in name and watch which output changes.`,explanation:`let name = "Ada" binds the name to the text Ada. The placeholder {} in println! is replaced by exactly this stored value. So the line Ada is printed; no new text is invented, a value is read. If you changed the name in the starter, only this one output line would change.`,question:`What does name stand for after the first statement in the example?`,choices:[`The stored text Ada`,`An output macro`,`The placeholder itself`],feedback:`let name = "Ada" connects the variable name with the text Ada.`,code:`fn main() {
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
}`,codeNote:`The complete example belongs in src/main.rs of a local Cargo project. Start it with cargo run; Rust and Cargo must be installed. fn main is the starting frame. Compiler warnings in the starter usually just show you which step is still missing. The exercise is not run automatically in the browser here. &[Task] is a borrowed view of several tasks, also called a slice. &Vec is converted appropriately at the call. This project does not yet store data permanently.`}},g=e({lessons:()=>v,tracks:()=>_}),_={foundations:{title:`Your first C# steps`,level:`Beginner`,description:`From a stored name to your own function: fourteen small steps that build on each other.`},core:{title:`Data and rules in C#`,level:`Intermediate`,description:`Classes, records, missing values and collections for small, understandable applications.`},runtime:{title:`Programs beyond the example`,level:`Practice`,description:`Understand the .NET runtime, work with files and control asynchronous work deliberately.`},professional:{title:`Securing changes you can trace`,level:`Advanced`,description:`Small tests, clear structure and reviewed changes, all the way to your own final project.`}},v={"variables-output":{title:`Storing and printing a name`,body:`A program is made of statements that run one after another. The first line creates a variable called name. A variable gives a stored value a name. string means that this value is text. Text is written in double quotes. The second line writes the stored name to the console, a simple text window. The semicolon ends each statement. Uppercase and lowercase letters matter in C#.`,why:`Named values make inputs and results easy to understand, such as the name in a greeting.`,task:`Read the code: Which value is stored in name, and which line prints it? Then change only the text inside the quotes to "Sam" to check the connection.`,explanation:`The first line stores the text "Ada" (or "Sam" after the small change) in name. WriteLine(name) reads exactly that stored value and prints it; the variable name itself does not appear in the output.`,question:`What does string in the first line describe?`,choices:[`The data type for text`,`The name of the program`,`A command for printing`],feedback:`string describes the kind of value. name is the variable name you chose yourself; WriteLine prints the content, not the word "name".`,code:`string name = "Ada";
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

record StudyUnit(string Title, int Minutes);`,codeNote:`Complete contents of Program.cs in a console app with C# 10+ and .NET 6+. Prepare it once by running “dotnet new console” in the project folder with the .NET SDK installed, then replace Program.cs and run “dotnet run” there. Top-level statements need no Program class and no Main method. No automatic browser execution. Complete local console app without additional packages or storage. The sample data uses only non-negative minutes.`}},y=e({lessons:()=>x,tracks:()=>b}),b={foundations:{title:`Your first steps in Go`,level:`Getting started`,description:`From your first package to your own function: one new idea per lesson.`},core:{title:`Go types and data structures`,level:`Building up`,description:`Slices, maps, value copies, pointers, structs, methods and interfaces.`},runtime:{title:`Runtime, modules and concurrency`,level:`Advanced`,description:`Errors, packages, tests, resources, goroutines, context and HTTP APIs.`},professional:{title:`Reviewing and shipping professionally`,level:`In practice`,description:`Race conditions, AI reviews, refactoring, tooling and a capstone project.`}},x={"go-first-program":{title:`Your first Go program`,body:`A Go program begins with the keyword package and the name main. The line import "fmt" brings in a ready-made package for output. The code to run goes inside func main(). name := "Ada" creates a variable and stores the text Ada. fmt.Println(name) prints the stored value. package, import and func main are scaffolding here: they tell Go which file is a program, which tools it needs and where it starts. Println is already built and only needs to be called.`,why:`You quickly see where a Go program starts and which part produces the output.`,task:`Read the scaffolding from top to bottom: Which package starts the program, which line produces the output, and which text is printed? Optional: Replace only the text after name with your own name and predict the new output.`,explanation:`package main makes the file an executable program, import "fmt" provides the ready-made print function, and func main() marks the starting point. name := "Ada" stores the text in the variable name. fmt.Println(name) reads that value and prints it; the output is Ada, not the name of the variable. A different text after name only changes the stored value.`,question:`What does fmt.Println(name) print when name holds the text "Ada"?`,choices:[`Ada`,`name`,`fmt.Println`],feedback:`Println prints the stored value of the variable, not its identifier.`,code:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name)
}`,starter:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name)
}`,solution:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name) // Prediction: Ada
}`,codeNote:`Save as main.go and run with go run main.go (Go 1.22+). fmt is part of the standard library, so no installation is needed.`},"go-numbers-text":{title:`Integers, decimals and text`,body:`Go distinguishes number types. int stands for whole numbers such as 7 or -3. float64 stands for decimal numbers with a point, for example 12.5. Text values are called string and sit in double quotes, for example "Ada". A value without quotes is read as a number, one with quotes as text. The type a variable gets decides what you may later calculate or print with the value.`,why:`Numbers and text must not be mixed up before you know their type.`,task:`Read each line: Which values are integers, which are decimals, and which value is text? Predict the three outputs. Optional: Change only preis to 9.99 and compare the new output.`,explanation:`alter is an integer, preis a decimal number and name a text value. fmt.Println prints the values separated by spaces: first 30, then 12.5 and finally Ada. The type determines which operations are allowed on the value later.`,question:`Which type is meant for decimal numbers such as 12.5?`,choices:[`int`,`float64`,`string`],feedback:`int is for whole numbers and string for text; float64 stores decimal numbers.`,code:`package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name)
}`,starter:`package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name)
}`,solution:`package main

import "fmt"

func main() {
	var alter int = 30
	var preis float64 = 12.5
	var name string = "Ada"
	fmt.Println(alter, preis, name) // Prediction: 30 12.5 Ada
}`,codeNote:`Written inside func main(); run with go run. Go fixes the type as soon as you assign a value.`},"go-declaration-reassignment":{title:`Short declaration and reassignment`,body:`Inside a function, name := "Ada" writes the declaration and the first assignment in one step. The equals sign alone, for example name = "Grace", then replaces the stored value without writing := again. var name string, on the other hand, creates a variable and gives it the zero value, an empty text for string. Both have their place: := for a quick start with a value, var when the value is only known later.`,why:`You need to tell whether a name is newly introduced or just overwritten.`,task:`Follow count and text: What value does count have after the first line, what after the second, and what is printed for text? Optional: Change only the new number to 3 and predict the output.`,explanation:`count := 5 declares the variable and assigns the value 5. The second statement count = 7 replaces the value without declaring count again. var text string starts with the zero value, an empty text; text = "hello" then writes hello into it. The output is therefore 7 and hello.`,question:`What does name = "Grace" do when name already exists?`,choices:[`It declares name again`,`It replaces the stored value`,`It deletes the variable`],feedback:`The single equals sign assigns a new value without declaring the name again.`,code:`package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hello"
	fmt.Println(count, text)
}`,starter:`package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hello"
	fmt.Println(count, text)
}`,solution:`package main

import "fmt"

func main() {
	count := 5
	count = 7
	var text string
	text = "hello"
	fmt.Println(count, text) // Prediction: 7 hello
}`,codeNote:`Only valid inside func main() or another function; := does not work at package level.`},"go-arithmetic":{title:`Calculating with numbers`,body:`Go calculates with the symbols +, -, * and /. Integer division discards the remainder: 7 / 2 gives 3. Decimal numbers with float64 keep the remainder. Parentheses decide which part is calculated first; otherwise multiplication and division come before addition and subtraction. Go first evaluates the whole expression to the right of the equals sign and only then stores the result in the variable. Choose suitable types so that whole numbers are not cut off unexpectedly.`,why:`Prices and quantities must have the expected calculation type.`,task:`Work it out: What value ends up in flaeche, and what output do you expect? What happens mentally with 7 / 2 for int? Optional: Change only breite to 5.`,explanation:`breite times hoehe gives 12, which is stored in flaeche and then printed. With int, 7 / 2 comes out as 3 because the remainder is dropped; with float64, 3.5 would be kept. Type and operator together determine the result.`,question:`What does 7 / 2 give for int?`,choices:[`3`,`3.5`,`4`],feedback:`Integer division in Go discards the remainder, so 3 is left.`,code:`package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche)
}`,starter:`package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche)
}`,solution:`package main

import "fmt"

func main() {
	breite := 4
	hoehe := 3
	flaeche := breite * hoehe
	fmt.Println(flaeche) // Prediction: 12
}`,codeNote:`Inside func main(); int division rounds down to the next smaller whole number.`},"go-comparisons":{title:`Comparing values`,body:`A comparison produces a truth value: true for yes and false for no. Go has == for equality, != for inequality and <, >, <=, >= for size comparisons. The result has the type bool. Make sure to compare only values of the same type: an int and a float64 cannot be compared directly with ==. A single = is an assignment, not a comparison. Store the result in a variable whose name states the question.`,why:`Rules such as a minimum age need clear yes-or-no answers.`,task:`Read the comparison as a question: What value does volljaehrig get for alter 18, and what for 17? Predict both outputs. Optional: Change only alter to 16.`,explanation:`18 >= 18 is true, so volljaehrig gets the value true and the output is true. With 17 the condition would be false and volljaehrig would be false. The comparison answers a yes-or-no question and itself produces a boolean value.`,question:`What is the type of the result of alter >= 18?`,choices:[`int`,`bool`,`string`],feedback:`Comparisons always produce a truth value of type bool.`,code:`package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig)
}`,starter:`package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig)
}`,solution:`package main

import "fmt"

func main() {
	alter := 18
	volljaehrig := alter >= 18
	fmt.Println(volljaehrig) // alter 18 → true; alter 17 → false
}`,codeNote:`bool values are written without quotes; Go requires equal types in a comparison.`},"go-booleans":{title:`Combining truth values`,body:`Several bool values can be combined with &&, || and !. && means "and": both sides must be true. || means "or": it is enough if one side is true. ! reverses a value: true becomes false and the other way round. Start with truth values that already have names, so you can read the combination directly. Parentheses help when several checks come together. The result is itself a bool value.`,why:`Access often depends on several requirements at the same time.`,task:`Follow zugriff with the two values: Why is the result false even though angemeldet is true? Predict what !freigeschaltet prints. Optional: Set only freigeschaltet to true.`,explanation:`&& requires both sides to be true; freigeschaltet is false, so zugriff is false. !freigeschaltet reverses false into true. The output is therefore false, and a reversed value would be true.`,question:`When does && produce true?`,choices:[`When both are true`,`When at least one is true`,`When both are false`],feedback:`&& requires both sides to be true at the same time.`,code:`package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff)
}`,starter:`package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff)
}`,solution:`package main

import "fmt"

func main() {
	angemeldet := true
	freigeschaltet := false
	zugriff := angemeldet && freigeschaltet
	fmt.Println(zugriff) // false
}`,codeNote:`&& and || short-circuit: the second side is only checked when needed.`},"go-if-else":{title:`If, then and else`,body:`With if you control whether a block runs. After if comes a condition; the statements in curly braces run only if the condition is true. An optional else block handles the other case. Exactly one of the two branches is chosen. If both blocks share tasks, write them after the blocks. Watch the boundary values: alter >= 18 includes exactly 18 in the first branch.`,why:`A message appears only when its requirement is met.`,task:`Check the boundary values: What output does 49 give, and what does 50 give? Predict why exactly one block runs. Optional: Change only punkte to 50.`,explanation:`With 49, punkte >= 50 is false, so the else branch runs and prints "Keep practicing". With exactly 50 the condition is true because >= includes the boundary; then only the if block runs, with "Passed". Both blocks never run at the same time.`,question:`How many branches run in an if with else?`,choices:[`Always both`,`None`,`Exactly one`],feedback:`The condition decides between two paths; else is the alternative, not an additional independent step.`,code:`package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Passed")
	} else {
		fmt.Println("Keep practicing")
	}
}`,starter:`package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Passed")
	} else {
		fmt.Println("Keep practicing")
	}
}`,solution:`package main

import "fmt"

func main() {
	punkte := 49
	if punkte >= 50 {
		fmt.Println("Passed")
	} else {
		fmt.Println("Keep practicing")
	} // 49 → Keep practicing; 50 → Passed
}`,codeNote:`Go always requires the curly braces, even for a single statement in the block.`},"go-slices":{title:`Slices`,body:`A slice groups several values of the same type. You write it with square brackets and commas, for example []int{3, 5, 8}. The first entry has index 0. With orte[1] you read one entry, and len(orte) gives the number of all entries. The last valid index is therefore len(orte) - 1. Access outside the list makes the program stop. So check indexes before reading, especially with data from outside.`,why:`Lists such as prices or names can be processed as a collection.`,task:`Read the list and the accesses separately: Which entry does index 1 give, and which number does len give? Predict both outputs. Optional: Change only the index to 0.`,explanation:`Counting starts at 0: Bonn is at index 0, Kiel at index 1 and Ulm at index 2. len, on the other hand, counts all three entries and is not a position. The output is therefore Kiel and then 3.`,question:`Which index denotes the first entry?`,choices:[`0`,`1`,`len(orte)`],feedback:`Indexes start at 0; len is the count, not the index of the first entry.`,code:`package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1])
	fmt.Println(len(orte))
}`,starter:`package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1])
	fmt.Println(len(orte))
}`,solution:`package main

import "fmt"

func main() {
	orte := []string{"Bonn", "Kiel", "Ulm"}
	fmt.Println(orte[1]) // Prediction: Kiel
	fmt.Println(len(orte)) // Prediction: 3
}`,codeNote:`[]string{...} creates a slice; index 0 is the first entry.`},"go-for-loop":{title:`The only loop`,body:`Go has only one loop: for. It repeats a block as long as a condition is true. The form for i := 0; i < n; i++ counts upward. The form for index, wert := range liste runs over all entries of a slice. Note: range copies each value, so changing the copy does not change the list. Both forms end on their own when the condition becomes false or the slice runs out.`,why:`Lists of any length can be processed without writing out each print.`,task:`Follow i through all passes: Which values does i take, which entry is read, and when does the loop end? Predict the outputs in order. Optional: Change only one price.`,explanation:`i starts at 0 and is increased by one after each pass. As long as i is less than len(preise), preise[i] is read: 3, then 5, then 8. When i equals 3, the condition is false, because index 3 lies beyond the list; the loop ends.`,question:`With three entries, which index is the last valid one?`,choices:[`0`,`1`,`2`],feedback:`With three entries the valid indexes are 0, 1 and 2. Index 3 is already past the end.`,code:`package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i])
	}
}`,starter:`package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i])
	}
}`,solution:`package main

import "fmt"

func main() {
	preise := []int{3, 5, 8}
	for i := 0; i < len(preise); i++ {
		fmt.Println(preise[i]) // i = 0, 1, 2 give 3, 5, 8 in order
	}
}`,codeNote:`i++ is shorthand for i = i + 1. The condition is checked before every pass.`},"go-constants":{title:`Constants`,body:`Some values do not change during the whole run. const fixes such a value, for example const steuerSatz = 0.19. After the declaration the value can no longer be overwritten. This protects against accidental changes and makes the code more readable: a name explains what the number means. Use const for fixed rules and := or var for values that can actually change.`,why:`Fixed rules should have the same value everywhere.`,task:`Check the contract: What value does brutto get, and what happens if someone tries to write steuerSatz = 0.2? Predict the effect before and after the protection. Optional: Change only the rate to 0.07.`,explanation:`100 times 0.19 gives 19, plus the 100 itself makes 119. brutto therefore gets 119, and exactly this number is printed. If someone tried to write steuerSatz = 0.2, the compiler would report an error, because const permanently binds the name to its first value.`,question:`What happens if someone tries to write steuerSatz = 0.2?`,choices:[`It works`,`The compiler reports an error`,`The value is set to 0`],feedback:`const permanently binds the name to its initial value. A new assignment is not allowed.`,code:`package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto)
}`,starter:`package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto)
}`,solution:`package main

import "fmt"

func main() {
	const steuerSatz = 0.19
	netto := 100
	brutto := netto + netto*steuerSatz
	fmt.Println(brutto) // 119
}`,codeNote:`const may only be used for values that Go already knows at compile time.`},"go-compile-errors":{title:`Reading compiler error messages`,body:`Go checks the code line by line before running it. If a curly brace is missing, a name is misspelled or a package is imported but not used, the compiler reports an error with file and line number. Read the error message itself first, then the indicated place in the code. Change only the suspected cause and run the program again, so you can link the effect to the change. Case matters: Name and name are different names.`,why:`Reading errors systematically saves you from random guessing.`,task:`Read declaration and use character by character: Which name was declared, which was read when printing, and which error message do you expect? Name the smallest fix without changing the text. Optional: Correct only the spelling in the second line.`,explanation:`What is declared is name with a lowercase first letter. Name with a capital N was not declared, so the compiler reports "undefined: Name". After the fix, the output reads the same variable name, and the text Ada stays unchanged.`,question:`What do you check first for "undefined: Name"?`,choices:[`The internet connection`,`The spelling and declaration of Name`,`The number of comments`],feedback:`The message is about an unresolved name. First check whether it was declared and spelled correctly.`,code:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(Name)
}`,starter:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(Name)
}`,solution:`package main

import "fmt"

func main() {
	name := "Ada"
	fmt.Println(name) // Fix: same spelling as in the declaration
}`,codeNote:`The starter contains an error on purpose: Name is not declared. Running go run main.go shows the message.`},"go-data-flow":{title:`Following the data flow`,body:`A program changes values step by step. Each line reads existing variables and possibly writes new values. To understand the program, follow the value of each variable from top to bottom instead of looking only at the last line. Intermediate states can be printed without changing the program. When a variable is written several times, only the currently stored value counts for all later lines. This helps you trace other people's code and AI-generated sections line by line.`,why:`Tracing step by step makes errors in other people's code visible.`,task:`Follow preis, rabatt and endpreis line by line: What value is in endpreis, and what output appears? Predict both values. Optional: Change only rabatt to 5.`,explanation:`preis gets 10 and rabatt gets 2. endpreis calculates 10 minus 2 and stores 8. fmt.Println then prints 8. Later lines always see only the currently stored value of a variable, not its history.`,question:`What does a variable hold after it has been written again?`,choices:[`Only the first value`,`Only the most recently stored value`,`All values at once`],feedback:`A variable always holds only its current value; older values are overwritten.`,code:`package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis)
}`,starter:`package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis)
}`,solution:`package main

import "fmt"

func main() {
	preis := 10
	rabatt := 2
	endpreis := preis - rabatt
	fmt.Println(endpreis) // 8
}`,codeNote:`Inside func main(); the output shows the current value at the time of the call.`},"go-functions-1":{title:`Your own functions without parameters`,body:`A function of your own bundles statements under one name. With func name() you create it, and the body sits in curly braces. The definition alone does not run the body yet. Only a call with the name and parentheses starts it. This way the same sequence can be used several times. This first function takes no input yet and returns no result of its own; it simply runs its fixed statements.`,why:`Recurring steps need only one shared definition.`,task:`Read definition and call separately: What happens when only the definition is read, and what only at the call? How often does the output appear with two calls? Optional: Add a third call.`,explanation:`The definition only sets which statements belong to the name pausche; it prints nothing yet. Each call starts the body again. With three calls, "Take a break" appears three times, although the body is written only once.`,question:`When does the body of such a function run?`,choices:[`At the call`,`Only when the definition is written`,`At every package import`],feedback:`The definition makes the function available. A call such as pausche() starts its statements.`,code:`package main

import "fmt"

func pausche() {
	fmt.Println("Take a break")
}

func main() {
	pausche()
	pausche()
}`,starter:`package main

import "fmt"

func pausche() {
	fmt.Println("Take a break")
}

func main() {
	pausche()
	pausche()
}`,solution:`package main

import "fmt"

func pausche() {
	fmt.Println("Take a break")
}

func main() {
	pausche()
	pausche()
	pausche() // Prediction: "Take a break" three times
}`,codeNote:`func main() is the starting point; each call of pausche() starts the body again.`},"go-functions-2":{title:`Taking input and returning results`,body:`A parameter is a name for an input of the function and sits in the parentheses of the definition. At the call you put a concrete value there, the argument. With return the function hands a result back to the calling place and ends the call. return is not console output: fmt.Println displays something, while return makes a value available to the rest of the program. Feel free to store the result in a variable.`,why:`Calculations become reusable and checkable with different inputs.`,task:`Follow the call brutto(100): What value arrives as the parameter, what does return deliver, and which line makes the result visible? Predict the output. Optional: Change only the argument to 50.`,explanation:`At the call, 100 becomes the value of the parameter netto. return ends the call with the value 119; this value then sits in the outer fmt.Println statement and only becomes visible there. Parameter and return value carry the value, while fmt.Println only displays it.`,question:`What is return used for in a function?`,choices:[`For automatic display`,`For handing a value back to the calling place`,`For renaming all variables`],feedback:`return delivers a value and ends the current function call. For visible output you still need something like fmt.Println.`,code:`package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100))
}`,starter:`package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100))
}`,solution:`package main

import "fmt"

func brutto(netto float64) float64 {
	return netto * 1.19
}

func main() {
	fmt.Println(brutto(100)) // Prediction: 119
}`,codeNote:`float64 after the parentheses is the return type; return delivers a value of that same type.`},"go-slices-deep":{title:`Copying and growing slices`,body:`A slice consists of a pointer to the underlying array, a length and a capacity. append adds entries; if there is not enough room, Go provides a larger array and copies the values over. Two slices can therefore point to the same array, even if they have different lengths. Assigning one slice to another copies only the header data, not the values in the array. After append, check whether both slices show the same contents.`,why:`Shared underlying arrays explain surprising changes to slices.`,task:`Follow the difference: Do zahlen and mehr share the same array after append? What is printed for both slices, and which line changes the contents of both? Predict the outputs. Optional: Copy the slice before append with append([]int{}, zahlen...).`,explanation:`The starting array has room for exactly three elements, so append creates a new array for more. zahlen and mehr then point to different arrays; zahlen[0] = 99 changes only zahlen. The output is [99 2 3] and then [1 2 3 4].`,question:`What does assigning one slice to another copy?`,choices:[`Only the header data`,`The underlying array too`,`Nothing`],feedback:`Only pointer, length and capacity are copied; the array stays shared unless you copy explicitly.`,code:`package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr)
}`,starter:`package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr)
}`,solution:`package main

import "fmt"

func main() {
	zahlen := []int{1, 2, 3}
	mehr := append(zahlen, 4)
	zahlen[0] = 99
	fmt.Println(zahlen, mehr) // [99 2 3] [1 2 3 4]
}`,codeNote:`append may create a new array; then zahlen and mehr are independent of each other.`},"go-maps":{title:`Map keys and values`,body:`A map stores values under keys, for example map[string]int for prices by product name. You read a value with preise["Notebook"] and write with preise["Notebook"] = 3. A missing key returns the zero value of the value type, so 0 for int. Assigning to a nil map causes a runtime stop; create maps with make or with a map literal. Use a second return value to test whether a key is really present.`,why:`Prices or stock levels can be found quickly by name.`,task:`Check both queries: Which value and which truth value are printed for "Notebook", and which for "Ruler"? What does the second return value say about a missing key? Optional: Change only the searched key to "Pen".`,explanation:`The comma-ok pattern returns the value and true for existing keys. For the missing key "Ruler" it returns the zero value 0 and false. This lets you tell whether a key is missing or whether the stored value itself is 0.`,question:`What does the second return value give for a missing key?`,choices:[`The key itself`,`false`,`The zero value of the key`],feedback:`missing → ok is false; present → ok is true.`,code:`package main

import "fmt"

func main() {
	preise := map[string]int{"Notebook": 3, "Pen": 2}
	wert, vorhanden := preise["Notebook"]
	fmt.Println(wert, vorhanden)
	wert, vorhanden = preise["Ruler"]
	fmt.Println(wert, vorhanden)
}`,starter:`package main

import "fmt"

func main() {
	preise := map[string]int{"Notebook": 3, "Pen": 2}
	wert, vorhanden := preise["Notebook"]
	fmt.Println(wert, vorhanden)
	wert, vorhanden = preise["Ruler"]
	fmt.Println(wert, vorhanden)
}`,solution:`package main

import "fmt"

func main() {
	preise := map[string]int{"Notebook": 3, "Pen": 2}
	wert, vorhanden := preise["Notebook"]
	fmt.Println(wert, vorhanden) // 3 true
	wert, vorhanden = preise["Ruler"]
	fmt.Println(wert, vorhanden) // 0 false
}`,codeNote:`The second return value tells whether the key is in the map.`},"go-value-semantics":{title:`Understanding value copies`,body:`Assignments in Go copy values. For a slice, only the header is copied: pointer, length and capacity. Both slices then point to the same underlying array; a change through the index of one slice is visible through the other. Integers, text and bool values, on the other hand, are independent copies. If you want a full copy of a slice, you must create a new array and copy the entries one by one.`,why:`Shared arrays explain why a seemingly local change affects other places.`,task:`Follow the two slices: Are they independent after the assignment? What value is printed for liste[0] after kopie[0] was changed? Predict both outputs. Optional: Replace the assignment with a real element-by-element copy.`,explanation:`After kopie := liste, both slices point to the same underlying array. kopie[0] = 9 therefore changes the shared array, and liste[0] reads the same value 9. The slices are not independent; only the header was copied.`,question:`What is copied by kopie := liste?`,choices:[`Only the header data of the slice`,`All elements in the array too`,`Nothing at all`],feedback:`Pointer, length and capacity are copied; the array stays shared.`,code:`package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0])
}`,starter:`package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0])
}`,solution:`package main

import "fmt"

func main() {
	liste := []int{1, 2, 3}
	kopie := liste
	kopie[0] = 9
	fmt.Println(liste[0], kopie[0]) // 9 9
}`,codeNote:`kopie := liste copies the slice header, not the elements in the array.`},"go-pointers":{title:`Pointers and shared values`,body:`A pointer stores the memory address of a value. With &name you get the address, and with *name you read or write the value at that address. A function normally receives a copy; if you pass a pointer instead, the function can change the original value. Pointers are useful for passing large data without copying or for representing a missing value with nil. Never dereference a nil pointer.`,why:`Through pointers, several places can read and change the same value.`,task:`Follow the address: What does zeiger store, what effect does *zeiger = 7 have, and what output results for punkte? Optional: Change only the new value to 0.`,explanation:`zeiger stores the memory address of punkte. *zeiger = 7 writes the value 7 to exactly that address, so it changes the original variable. fmt.Println then prints 7. The two names refer to the same memory location.`,question:`What does &punkte mean?`,choices:[`The value of punkte`,`The memory address of punkte`,`A copy of punkte`],feedback:`& gives the address; with * you access the value at the address.`,code:`package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte)
}`,starter:`package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte)
}`,solution:`package main

import "fmt"

func main() {
	punkte := 42
	zeiger := &punkte
	*zeiger = 7
	fmt.Println(punkte) // 7
}`,codeNote:`&punkte gives the address, *zeiger accesses the value behind it.`},"go-structs":{title:`Structs`,body:`A struct groups named fields of different types, for example a product with a name and a price in cents. You create a struct with produkt := Produkt{Name: "Notebook", Preis: 3}. With the dot you read and write fields, for example produkt.Preis. Structs are copied like other values: an assignment copies all fields. Fields that are linked still remain plain values, not references to other structs.`,why:`Data that belongs together stays connected through named fields.`,task:`Read the struct as key-value pairs: Which field holds the title, which the price, and which two values are printed? Optional: Change only the price to 5.`,explanation:`Name holds the text "Notebook" and Preis the number 3. With the dot you read the matching field each time, and fmt.Println prints both values in the order given: Notebook and then 3.`,question:`How do you read a field of a struct?`,choices:[`struktur[Feld]`,`struktur.Feld`,`Feld.struktur`],feedback:`With the dot: first the struct, then the field name.`,code:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Notebook", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis)
}`,starter:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Notebook", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis)
}`,solution:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func main() {
	artikel := Produkt{Name: "Notebook", Preis: 3}
	fmt.Println(artikel.Name, artikel.Preis) // Notebook 3
}`,codeNote:`type Produkt struct defines the type outside func main(); fields with a capital first letter are visible outside the package.`},"go-methods":{title:`Methods with receivers`,body:`A function can be bound to a type; this is called a method. The receiver sits in parentheses before the function name, for example func (p Produkt) PreisMitSteuer() float64. Inside the method, p accesses the fields of the struct. A pointer receiver, for example func (p *Produkt), allows changes to the original struct. Value receivers work on a copy and do not change the original.`,why:`Methods connect data with the operations that make sense for it.`,task:`Follow the call: What value does p.Preis have, what does the method calculate, and what output appears? Predict the method for price 3. Optional: Change only the price in the struct to 7.`,explanation:`With the value receiver, artikel is copied into p. p.Preis is 3, and float64(3) times 1.19 gives 3.57. The method returns 3.57 and fmt.Println prints it. The original artikel stays unchanged.`,question:`What does a value receiver do in a method?`,choices:[`It changes the original permanently`,`It works on a copy`,`It deletes the struct`],feedback:`The receiver gets a copy of the struct; changes to p do not affect the original variable.`,code:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Notebook", Preis: 3}
	fmt.Println(artikel.MitSteuer())
}`,starter:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Notebook", Preis: 3}
	fmt.Println(artikel.MitSteuer())
}`,solution:`package main

import "fmt"

type Produkt struct {
	Name  string
	Preis int
}

func (p Produkt) MitSteuer() float64 {
	return float64(p.Preis) * 1.19
}

func main() {
	artikel := Produkt{Name: "Notebook", Preis: 3}
	fmt.Println(artikel.MitSteuer()) // 3.57
}`,codeNote:`The value receiver p copies the struct; float64(p.Preis) converts int to float64.`},"go-interfaces":{title:`Interfaces`,body:`An interface describes which methods a type must have, for example type Preisträger interface { Preis() int }. Any type that has this method satisfies the interface automatically; there is no explicit implementing. This lets you treat different types through the same interface. A variable of an interface type can hold any value that provides the required methods. Before use, check whether a value satisfies the interface.`,why:`Different types can be used interchangeably through shared methods.`,task:`Check the contract: Does Heft satisfy the interface Bezahlbar, which method must it have, and what output does z.Betrag() give? Optional: Change only the price to 8.`,explanation:`Heft has the required method Betrag() int and therefore satisfies Bezahlbar automatically, without an explicit keyword. The variable z of the interface type takes the Heft value, and z.Betrag() returns the stored price 5.`,question:`How does a type satisfy an interface in Go?`,choices:[`Through an explicit implements`,`Automatically, when all methods are present`,`Only through inheritance`],feedback:`Go checks implicitly: if the type has all required methods, it satisfies the interface.`,code:`package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag())
}`,starter:`package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag())
}`,solution:`package main

import "fmt"

type Bezahlbar interface {
	Betrag() int
}

type Heft struct{ Preis int }

func (h Heft) Betrag() int { return h.Preis }

func main() {
	var z Bezahlbar = Heft{Preis: 5}
	fmt.Println(z.Betrag()) // 5
}`,codeNote:`Heft satisfies Bezahlbar implicitly through the method Betrag; there is no separate implements keyword.`},"go-nil-empty":{title:`Telling nil and empty values apart`,body:`nil means "no value" and is the zero value for pointers, slices, maps, functions and interfaces. An empty slice []int{}, by contrast, has length 0 but is not nil. This matters: you can read from a nil slice and get the zero value; writing to a nil map causes a runtime stop. structs have no nil values; their fields receive the zero values of their type. Check for nil deliberately before you write values.`,why:`nil and empty behave differently, especially when writing.`,task:`Read the code like an audit: What is the difference between nil and empty, where does the program stop, and how would you create the slice safely? Optional: Replace the declaration with liste := []int{}.`,explanation:`var liste []int creates a nil slice with length 0; reading len is safe and prints 0. A write such as liste[0] = 1, however, would end in a runtime stop, because no array stands behind it. An empty slice []int{} would not be nil and could be written to.`,question:`What is the difference between nil and an empty slice?`,choices:[`There is no difference`,`nil is no value, an empty slice has length 0`,`Only empty slices have elements`],feedback:`nil means not present; []int{} is present but empty.`,code:`package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste))
	liste[0] = 1
}`,starter:`package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste))
	liste[0] = 1
}`,solution:`package main

import "fmt"

func main() {
	var liste []int
	fmt.Println(len(liste)) // 0, safe to read
	if liste == nil {
		fmt.Println("nil")
	}
}`,codeNote:`The starter stops with a runtime error, because a nil slice has no elements.`},"go-errors":{title:`Handling errors explicitly`,body:`Go does not throw errors automatically; it returns them as a separate return value, usually in last position. An error has the type error; nil means everything went well. Check with if err != nil right after a call whether something went wrong, and react there, for example with a return or a message. An ignored error can later lead to silently wrong results. Every function that can fail should document its contract through the error return value.`,why:`Errors become visible where they arise, instead of blurring their causes later.`,task:`Follow the path: What return values does leseZahl give, what does if err != nil check, and what output appears? Optional: Replace only the message with your own text.`,explanation:`leseZahl always returns the value 0 and an error. if err != nil detects the error, prints "Error: not available" and ends main with return. fmt.Println(wert) is therefore never reached and the value 0 is never printed.`,question:`What does err == nil mean after a call?`,choices:[`An error occurred`,`Everything went well`,`The value is 0`],feedback:`nil signals that there is no error and the normal return value can be used.`,code:`package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("not available")
}

func main() {
	wert, err := leseZahl("Notebook")
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Println(wert)
}`,starter:`package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("not available")
}

func main() {
	wert, err := leseZahl("Notebook")
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Println(wert)
}`,solution:`package main

import "fmt"

func leseZahl(text string) (int, error) {
	return 0, fmt.Errorf("not available")
}

func main() {
	wert, err := leseZahl("Notebook")
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Println(wert) // Error: not available
}`,codeNote:`if err != nil checks right after the call; return ends main early on an error.`},"go-error-wrapping":{title:`Wrapping and checking errors`,body:`With fmt.Errorf and the verb %w you can wrap an error and add information without losing the original error. Later you use errors.Is to check whether a particular error is in the chain, and errors.As to check whether an error has a particular type. This lets you tell expected errors, for example "not found", from technical problems. A hidden error without %w can no longer be found by errors.Is.`,why:`Causes stay traceable in an error chain.`,task:`Follow the chain: What error does suche(7) produce, will errors.Is recognize it as errNichtGefunden, and what output appears? Optional: Replace only %w with %s and predict the effect on errors.Is.`,explanation:`%w wraps the original error in a new error with additional context. errors.Is searches the whole chain and finds errNichtGefunden again, so the output is true. Without %w the original error would be hidden.`,question:`What is %w used for in fmt.Errorf?`,choices:[`Only for text formatting`,`For wrapping an error together with its cause`,`For ignoring the error`],feedback:`%w keeps the original error available to errors.Is, so it can be recognized again later.`,code:`package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element not found")

func suche(id int) error {
	return fmt.Errorf("search %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden))
}`,starter:`package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element not found")

func suche(id int) error {
	return fmt.Errorf("search %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden))
}`,solution:`package main

import (
	"errors"
	"fmt"
)

var errNichtGefunden = fmt.Errorf("element not found")

func suche(id int) error {
	return fmt.Errorf("search %d: %w", id, errNichtGefunden)
}

func main() {
	err := suche(7)
	fmt.Println(errors.Is(err, errNichtGefunden)) // true
}`,codeNote:`errors.Is searches the chain of wrapped errors; %w makes the wrapping visible.`},"go-packages-modules":{title:`Packages and modules`,body:`A package groups related code in one folder. The package name follows package and must be identical in all files of the folder. Only names with a capital first letter are visible outside the package. A module is started with go init and identified by a go.mod file with a module path. You import other packages with this path and the package name. Keep packages small and name them after their purpose.`,why:`Visibility rules protect internal details and define a public interface.`,task:`Check the two files: Which name is visible outside the package, which module path is imported, and what output appears? Optional: Change only the amount to 3.75.`,explanation:`CentBetrag starts with a capital letter and is therefore visible outside the package; a lowercase function would stay internal. The import uses the module path beispiel.de/warenkorb/preis and the package name preis. 2.50 times 100 gives 250, and the integer conversion yields 250.`,question:`Which names are visible outside a package?`,choices:[`All names`,`Only names with a capital first letter`,`Only function names`],feedback:`The capital first letter is Go's export rule: only exported names can be used by other packages.`,code:`// File: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// File: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50))
}`,starter:`// File: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// File: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50))
}`,solution:`// File: preis/paket.go
package preis

func CentBetrag(euro float64) int {
	return int(euro * 100)
}

// File: main.go
package main

import (
	"fmt"

	"beispiel.de/warenkorb/preis"
)

func main() {
	fmt.Println(preis.CentBetrag(2.50)) // 250
}`,codeNote:`Two files in a module with go.mod; run with go run main.go in the module folder.`},"go-testing":{title:`Writing and reading tests`,body:`The testing package provides test functions that begin with Test and receive *testing.T as a parameter. t.Error or t.Fail mark a failed test when the actual output differs from the expectation. Table-driven tests collect many cases in a list and run each case with t.Run. Check normal cases, boundary values and invalid inputs separately. A passing test proves only the cases checked, not overall correctness.`,why:`Tests make changes verifiable and protect rules from regressions.`,task:`Read the test as a specification: Which call is checked, which value is expected, and what happens on a mismatch? Optional: Add just one more case for summe(0, 0).`,explanation:`summe(2, 3) returns 5, which matches the expected value; t.Errorf is not called and the test passes. On a mismatch, t.Errorf would write the difference into the test result and mark the test as failed. The additional case covers the boundary value 0.`,question:`What marks a failed test?`,choices:[`fmt.Println`,`t.Errorf on a mismatch`,`A return value`],feedback:`t.Errorf writes the mismatch into the test result and marks the test as failed, without stopping the program.`,code:`package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; want %d", got, want)
	}
}`,starter:`package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; want %d", got, want)
	}
}`,solution:`package main

import "testing"

func summe(a, b int) int {
	return a + b
}

func TestSumme(t *testing.T) {
	got := summe(2, 3)
	want := 5
	if got != want {
		t.Errorf("summe(2, 3) = %d; want %d", got, want)
	}
}

func TestSummeNull(t *testing.T) {
	got := summe(0, 0)
	want := 0
	if got != want {
		t.Errorf("summe(0, 0) = %d; want %d", got, want)
	}
}`,codeNote:`The file ends in _test.go; run with go test ./... in the module folder.`},"go-defer":{title:`Releasing resources with defer`,body:`defer schedules a function call for the moment when the surrounding function returns. Whether the function ends normally or stops early because of an error, the deferred call still runs. This is ideal for closing files or releasing resources right after opening them. Several defer calls run in reverse order: the last one deferred runs first. Open a resource and plan its release in the same step.`,why:`Releases happen reliably even on early error returns.`,task:`Follow the three lines: Which output appears first, when do the deferred calls run, and in what order? Optional: Add a third defer.`,explanation:`fmt.Println("Work done") runs immediately and prints first. When main returns, the defer calls run in reverse order of registration: first "Free memory", then "Flush buffer", last "Close file". Even an early return would not skip the deferred calls.`,question:`In what order do several defer calls run?`,choices:[`In the order they were scheduled`,`In reverse of the scheduling`,`At the same time`],feedback:`The last one deferred runs first (last in, first out).`,code:`package main

import "fmt"

func main() {
	defer fmt.Println("Flush buffer")
	defer fmt.Println("Close file")
	fmt.Println("Work done")
}`,starter:`package main

import "fmt"

func main() {
	defer fmt.Println("Flush buffer")
	defer fmt.Println("Close file")
	fmt.Println("Work done")
}`,solution:`package main

import "fmt"

func main() {
	defer fmt.Println("Flush buffer")
	defer fmt.Println("Close file")
	defer fmt.Println("Free memory")
	fmt.Println("Work done")
}`,codeNote:`No external file: defer shows the order of deferred calls; in practice you use it to close files, for example.`},"go-goroutines-channels":{title:`Goroutines and channels`,body:`With go followed by a function call you start a lightweight concurrent flow that runs independently of the main program. The main flow does not wait for goroutines automatically; when main ends, the whole program ends. A channel of type chan int transfers values between goroutines: <- sends or receives depending on the arrow direction. Channel operations block until the other side is ready. Use channels to pass results safely instead of changing shared variables without protection.`,why:`Goroutines do work on the side, and channels make the exchange safe.`,task:`Follow the data flow: What value does the goroutine send, what value does the main flow receive, and why does the program not end too early? Optional: Change only the sent number to 3.`,explanation:`go sende(kanal) starts the goroutine alongside the main flow. The goroutine sends 7 into the channel, and fmt.Println(<-kanal) receives it. The receive blocks until the value arrives, so main waits and the program does not end too early. The output is 7.`,question:`What happens if main ends before a goroutine?`,choices:[`The goroutine waits forever`,`The whole program ends`,`The goroutine repeats itself`],feedback:`When main ends, no Go code runs any more; goroutines that were started are not executed further.`,code:`package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal)
}`,starter:`package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal)
}`,solution:`package main

import "fmt"

func sende(kanal chan<- int) {
	kanal <- 7
}

func main() {
	kanal := make(chan int)
	go sende(kanal)
	fmt.Println(<-kanal) // 7
}`,codeNote:`chan<- int may only send; <-kanal receives. The main flow waits for the receive.`},"go-context":{title:`Context and cancellation`,body:`context.Context carries deadlines, cancellation signals and values across API and function boundaries. context.WithCancel creates a context with a cancel function; when you call it, all receivers learn of the cancellation through the context. ctx.Done() returns a channel that is closed as soon as a cancellation occurs. A goroutine checks this channel and ends its work cleanly. A cancellation does not interrupt a running intermediate step by itself; it only signals the stop.`,why:`Long queries can be controlled and ended cleanly when needed.`,task:`Follow the cancellation: Is the context cancelled before the goroutine reads, what message does it send, and what does ctx.Done() mean? Optional: Think about what happens if the cancel function is never called.`,explanation:`context.WithCancel returns a context and a cancel function. abbrechen() closes the channel ctx.Done(), so the goroutine continues and sends "cancelled". The main flow receives the message and prints it. Without abbrechen(), the main flow would wait on <-kanal until the context ends some other way.`,question:`What does ctx.Done() mean?`,choices:[`A channel that is closed on cancellation`,`The current timestamp`,`A copy of the context`],feedback:`ctx.Done is closed as soon as the context is cancelled or its deadline has passed; receivers can react to it.`,code:`package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "cancelled"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal)
}`,starter:`package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "cancelled"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal)
}`,solution:`package main

import (
	"context"
	"fmt"
)

func melde(ctx context.Context, kanal chan<- string) {
	<-ctx.Done()
	kanal <- "cancelled"
}

func main() {
	ctx, abbrechen := context.WithCancel(context.Background())
	kanal := make(chan string)
	go melde(ctx, kanal)
	abbrechen()
	fmt.Println(<-kanal) // cancelled
}`,codeNote:`context.WithCancel creates a cancellable context; the cancellation becomes visible through the closed channel ctx.Done().`},"go-http-json":{title:`Checking HTTP responses and JSON`,body:`An HTTP response can arrive technically and still carry an error status such as 404; resp.StatusCode shows this. You decode JSON data with json.Unmarshal into a struct or map. Check the status first, then the shape of the data, and prefer targeted structs over map[string]any, so that missing or wrong types stand out. A successful HTTP status does not yet guarantee valid content. Handle the network error and the decoding error separately.`,why:`A received response is not yet a reliable data record.`,task:`Check the decoding: Which JSON fields end up under which map keys, what does json.Unmarshal return for valid data, and what output appears? Optional: Change only the number in the JSON to 7.`,explanation:`The JSON field betrag ends up under the key "betrag" with the value 12, and wahr under "wahr" with the value true. For valid JSON, json.Unmarshal returns nil as the error, so the if condition is skipped and the values are printed. A wrong type or malformed JSON would take the error path instead.`,question:`What does a successful HTTP status alone not guarantee?`,choices:[`That the body is readable`,`That the data is valid in content`,`That JSON can be decoded`],feedback:`The status only says that the response arrived. Content, shape and types must be checked separately by the program.`,code:`package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{"betrag": 12, "wahr": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("invalid:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"])
}`,starter:`package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{"betrag": 12, "wahr": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("invalid:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"])
}`,solution:`package main

import (
	"encoding/json"
	"fmt"
)

func main() {
	daten := []byte("{"betrag": 12, "wahr": true}")
	var p map[string]any
	if err := json.Unmarshal(daten, &p); err != nil {
		fmt.Println("invalid:", err)
		return
	}
	fmt.Println(p["betrag"], p["wahr"]) // 12 true
}`,codeNote:`json.Unmarshal converts JSON bytes into Go values; map keys correspond to the fields in the JSON.`},"go-race-conditions":{title:`Spotting race conditions`,body:`When several goroutines read and write the same variable at the same time without coordination, a race condition arises. The result then depends on timing and differs from run to run. A shared counter without protection is a classic example. go test -race detects such accesses at runtime. To protect it, use sync.Mutex with Lock and Unlock, or atomic operations from sync/atomic. Be careful: even seemingly short accesses can collide.`,why:`Data races cause hard-to-reproduce errors in concurrency.`,task:`Review this code like a security finding: Are both accesses to zaehler coordinated, what can turn out differently with the same timing, and how would you protect the counter? Optional: Just add sync.Mutex with Lock and Unlock around the access.`,explanation:`In the starter, both goroutines access zaehler at the same time without a lock; the end result depends on the schedule and can be 0 or 1. The fix protects the access with a mutex and waits for both goroutines with a WaitGroup, so that 2 is printed reliably.`,question:`What is the main problem with simultaneous unprotected writes?`,choices:[`The program always stops`,`The result depends on timing and is unpredictable`,`Goroutines cannot run at the same time`],feedback:`Without coordination, the result depends on the timing order and differs from run to run.`,code:`package main

import "fmt"

var zaehler int

func inkrementiere() {
	zaehler = zaehler + 1
}

func main() {
	go inkrementiere()
	go inkrementiere()
	fmt.Println(zaehler)
}`,starter:`package main

import "fmt"

var zaehler int

func inkrementiere() {
	zaehler = zaehler + 1
}

func main() {
	go inkrementiere()
	go inkrementiere()
	fmt.Println(zaehler)
}`,solution:`package main

import (
	"fmt"
	"sync"
)

var zaehler int
var mu sync.Mutex

func inkrementiere(wg *sync.WaitGroup) {
	defer wg.Done()
	mu.Lock()
	zaehler = zaehler + 1
	mu.Unlock()
}

func main() {
	var wg sync.WaitGroup
	wg.Add(2)
	go inkrementiere(&wg)
	go inkrementiere(&wg)
	wg.Wait()
	fmt.Println(zaehler) // Prediction: 2
}`,codeNote:`This example has a data race; go test -race or go run -race makes it visible. The result cannot be predicted.`},"go-edge-cases":{title:`Catching edge cases safely`,body:`Empty slices, nil maps and zero values are common sources of runtime stops. Writing to a nil map stops the program immediately; an empty slice, by contrast, is harmless. An empty struct has all fields at their zero values. For missing map keys, access returns the zero value of the value type. Before writing, check whether a map is initialized, and use the second return value to tell missing keys from an existing zero value.`,why:`Edge cases occur constantly with real data and must be recognized.`,task:`Read the code like an audit: What value and truth value are printed for the missing key, where does the program stop, and how should the map be created safely? Optional: Replace only the nil map with make(map[string]int).`,explanation:`The missing key returns the zero value 0 and ok is false. The nil map lager can be read but not written to; the write triggers a runtime stop. make(map[string]int) initializes the map, so the write works and 3 is printed.`,question:`What happens when you write to a nil map?`,choices:[`The value is ignored`,`A runtime stop (panic)`,`The map is created automatically`],feedback:`nil maps can be read but not written to. make creates a usable, initialized map.`,code:`package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Pen"]
	fmt.Println(wert, ok)

	var lager map[string]int
	lager["Pen"] = 3
}`,starter:`package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Pen"]
	fmt.Println(wert, ok)

	var lager map[string]int
	lager["Pen"] = 3
}`,solution:`package main

import "fmt"

func main() {
	bestand := map[string]int{}
	wert, ok := bestand["Pen"]
	fmt.Println(wert, ok) // 0 false

	lager := make(map[string]int)
	lager["Pen"] = 3
	fmt.Println(lager["Pen"]) // 3
}`,codeNote:`The second part of the starter stops with a runtime error, because it writes to a nil map.`},"go-ai-review":{title:`Reviewing an AI change`,body:`Code suggested by AI often looks plausible but must satisfy the existing contract. Read the difference line by line: Are other inputs handled? Are new side effects added? Do assumptions stay unproven? A typical Go problem is the operator ||: a quantity of 0 is valid but gets the same default as a missing value. Compare the suggestion and the original with concrete inputs before you accept a change. Accept only code whose effect you can explain yourself.`,why:`AI suggestions must be checked against the actual contract.`,task:`Check this AI suggestion against the contract: What does the function return for the inputs 0, 5 and -1, which input violates the contract, and what would the fix look like? Optional: Replace only the condition with a direct return of menge.`,explanation:`The contract says: 0 is a valid quantity and must be returned unchanged. The AI suggestion returns the default 1 for 0 and thereby violates the contract. The fix returns menge unchanged, so 0 is printed as 0 and 5 as 5.`,question:`What is the strongest evidence for a fix?`,choices:[`The AI's explanation`,`The contract and checked examples`,`A shorter line count`],feedback:`Checkable expectations and traceable changes support the decision. Style and persuasiveness are not enough.`,code:`package main

import "fmt"

func mengeMitStandard(menge int) int {
	if menge == 0 {
		return 1
	}
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,starter:`package main

import "fmt"

func mengeMitStandard(menge int) int {
	if menge == 0 {
		return 1
	}
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,solution:`package main

import "fmt"

func mengeMitStandard(menge int) int {
	return menge
}

func main() {
	fmt.Println(mengeMitStandard(0))
	fmt.Println(mengeMitStandard(5))
}`,codeNote:`The suggestion treats 0 like a missing value; the contract allows 0 as a valid quantity.`},"go-refactoring":{title:`Refactoring without changing behavior`,body:`Refactoring changes the internal structure but preserves the agreed behavior. First secure relevant examples and boundary values. Then pull a repeated rule into a function of its own, without adding new rules. Afterwards check both edge cases again. A restructuring is only finished when the results for all secured cases are identical to the original. Do not mix restructuring with new rules, otherwise it is unclear whether a difference is intended.`,why:`Small, secured restructurings keep later changes traceable.`,task:`Record the starting point: Predict the two outputs for 100, 30 and 100, 100. Then check the proposed restructuring: Do the boundary rule, the results and the absence of new rules stay the same? Optional: Pull out only the rule into a function of its own and trace both edge cases again.`,explanation:`The original code prints 70 for 100 and 30, and 0 for 100 and 100. The restructuring calculates the same discount amount under a new name and changes neither the boundary nor the results. Both outputs therefore stay identical; a different threshold would be a business change, not refactoring.`,question:`What must you watch for in refactoring?`,choices:[`Only reduce the line count`,`The observable behavior stays identical`,`Every function must be tested again`],feedback:`Behavior and results must not change; only the internal structure may be rebuilt.`,code:`package main

import "fmt"

func endpreis(preis int, rabatt int) int {
	if rabatt >= preis {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 100))
}`,starter:`package main

import "fmt"

func endpreis(preis int, rabatt int) int {
	if rabatt >= preis {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 100))
}`,solution:`package main

import "fmt"

func rabattBetrag(preis int, rabatt int) int {
	if rabatt >= preis {
		return preis
	}
	return rabatt
}

func endpreis(preis int, rabatt int) int {
	return preis - rabattBetrag(preis, rabatt)
}

func main() {
	fmt.Println(endpreis(100, 30)) // 70
	fmt.Println(endpreis(100, 100)) // 0
}`,codeNote:`Behavior: rabatt ≥ preis → 0, otherwise preis - rabatt; results 70 and 0.`},"go-hygiene":{title:`Tools and conventions`,body:`Go ships with tools that make code uniform and find problems early. gofmt indents consistently and removes unnecessary spaces. go vet checks the code for common mistakes, for example formatted strings with the wrong number of arguments. go test runs all test files, and go test -race additionally looks for data races. Doc comments above types and functions explain the contract to other developers. Keep the code so that it can be understood without explanation.`,why:`Uniform code and static checks make other people's code easier to read.`,task:`Read the comment like a contract: Which rule does the comment explain, which case returns 0, and what output does endpreis(100, 120) give? Optional: Change only the condition to preis < rabatt and compare.`,explanation:`The comment states the rule: the discount must not reduce the price below zero. endpreis(100, 30) calculates 70 and prints it; endpreis(100, 120) would be -20, which is below zero, so the function prints 0. A doc comment makes expectations visible to readers and to AI suggestions.`,question:`What does a doc comment above a function describe?`,choices:[`Only the author's name`,`The contract and behavior of the function`,`The line number of the error`],feedback:`The contract makes expectations visible to readers and to AI suggestions.`,code:`package main

import "fmt"

// Calculates the final price after subtracting the discount.
// The discount must not reduce the price below zero.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 120))
}`,starter:`package main

import "fmt"

// Calculates the final price after subtracting the discount.
// The discount must not reduce the price below zero.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30))
	fmt.Println(endpreis(100, 120))
}`,solution:`package main

import "fmt"

// Calculates the final price after subtracting the discount.
// The discount must not reduce the price below zero.
func endpreis(preis int, rabatt int) int {
	if preis-rabatt < 0 {
		return 0
	}
	return preis - rabatt
}

func main() {
	fmt.Println(endpreis(100, 30)) // 70
	fmt.Println(endpreis(100, 120)) // 0
}`,codeNote:`A doc comment begins with the name of the function and describes its contract.`},"go-capstone":{title:`Capstone project: a small JSON HTTP API`,body:`To finish, build a small package for a price request. It accepts a product ID, calls a query function you pass in, checks the HTTP status, decodes JSON and validates that the amount is a non-negative integer. Keep package and test separate, cover the empty and invalid body, and check that the input data is not modified. Explain every return path and every check before you add more functions. The project ties together modules, errors, JSON, HTTP and verifiable quality.`,why:`A finished project ties all previous lessons into one verifiable unit.`,task:`Check this package against the contract: Which return paths exist, which check is missing for negative amounts, and is the body modified? For a response with amount -5, predict what the starter does and what the contract requires. Optional: Add only the negative-amount check.`,explanation:`The starter checks network errors, HTTP status and JSON decoding, but does not reject negative amounts. A response with amount -5 would therefore return -5, although the contract requires a non-negative integer. The fix checks the amount with a type assertion after decoding and rejects missing or negative amounts with an error; the body is not modified, because json.Unmarshal copies.`,question:`Which check completes the contract most importantly?`,choices:[`Only the HTTP status`,`Also rejecting the negative amount`,`More comments`],feedback:`The contract requires non-negative amounts; without the check, a value like -5 slips through and would count as a valid price.`,code:`// File: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, _ := antwort["betrag"].(float64)
	return int(betrag), nil
}

// File: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("expected 12, nil; got %d, %v", got, err)
	}
}`,starter:`// File: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, _ := antwort["betrag"].(float64)
	return int(betrag), nil
}

// File: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("expected 12, nil; got %d, %v", got, err)
	}
}`,solution:`// File: preisapi/preis.go
package preisapi

import (
	"encoding/json"
	"fmt"
)

type HTTPResponse struct {
	StatusCode int
	Body       []byte
}

func LadeBetrag(anfrage func(string) (HTTPResponse, error), id string) (int, error) {
	resp, err := anfrage(id)
	if err != nil {
		return 0, err
	}
	if resp.StatusCode != 200 {
		return 0, fmt.Errorf("status %d", resp.StatusCode)
	}
	var antwort map[string]any
	if err := json.Unmarshal(resp.Body, &antwort); err != nil {
		return 0, err
	}
	betrag, ok := antwort["betrag"].(float64)
	if !ok || betrag < 0 {
		return 0, fmt.Errorf("amount must not be negative")
	}
	return int(betrag), nil
}

// File: preisapi/preis_test.go
package preisapi

import "testing"

func TestLadeBetrag(t *testing.T) {
	gut := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": 12}")}, nil
	}
	got, err := LadeBetrag(gut, "a")
	if err != nil || got != 12 {
		t.Errorf("expected 12, nil; got %d, %v", got, err)
	}
	schlecht := func(id string) (HTTPResponse, error) {
		return HTTPResponse{StatusCode: 200, Body: []byte("{"betrag": -5}")}, nil
	}
	if _, err := LadeBetrag(schlecht, "a"); err == nil {
		t.Error("expected error for negative amount")
	}
}`,codeNote:`Two files in one package; go test ./... checks the contract. The query function stands in for a real server in local exercises.`}},S=e({lessons:()=>w,tracks:()=>C}),C={foundations:{title:`First Results with SQL`,level:`Getting started`,description:`Fourteen small steps: first single values without a table, then your own table with columns, filters and sorting.`},core:{title:`Combining and Analyzing Data`,level:`Deepening the basics`,description:`Groups, joins and subqueries for meaningful results.`},runtime:{title:`Storing Data Reliably`,level:`Practice`,description:`Tables, changes, transactions and the interface to the application in SQLite.`},professional:{title:`Checking and Improving Queries`,level:`Advanced`,description:`Indexes, execution plans, reviewed AI changes, refactoring and a final report.`}},w={"select-first-value":{title:`Your First Result`,body:`SQL is a language for databases. You describe the result you want; the database takes care of running it. This is called declarative. Here, SELECT outputs a result: one row with a single value, the text Ada. The single quotes mark text and are not part of the output. AS name gives the result column the heading name. This alias is not a variable. A semicolon can end the statement. You do not need a table for this example.`,why:`This lets you read a database query before tables and stored data come into play.`,task:`Read the query and predict how many rows and columns the result contains and which value appears in the column name. Also say what AS name does and what it does not do.`,explanation:`SELECT without FROM evaluates the expression and needs no table to do so. The single quotes enclose the text Ada but are not part of the result. AS name gives the only result column the heading name; no variable or table is created. Counted out, that gives exactly one row with the value Ada.`,question:`What does AS name do?`,choices:[`It stores a variable.`,`It names the result column.`,`It creates a table.`],feedback:`Here AS only assigns a heading to the result column.`,code:`SELECT 'Ada' AS name`,starter:`SELECT 'Ada' AS name;`,solution:`SELECT 'Ada' AS name; -- Prediction: 1 row, 1 column with the heading name, value Ada`,codeNote:`Runs without a table in any fresh SQLite database, for example in the SQLite command-line shell. The editor in this app only displays SQL and does not run it.`},"select-integer":{title:`Selecting Numbers`,body:`Besides text, SELECT can also output numbers. Write a whole number without quotes. SQLite then treats 12 as a number and not as text. In SQL code, a decimal value uses a period, such as 12.5. This holds even if you write a decimal comma in everyday life. This query also needs no table: SELECT without FROM evaluates the expression directly. The query only produces a result and stores nothing permanently. With AS you can give the number a clear heading so its meaning stays visible.`,why:`Numbers are the basis for quantities, prices and later calculations.`,task:`Predict whether SELECT 12 AS anzahl returns the value as a number or as text, and why. Optionally, as a small change: afterwards output the number 7 under the heading tage and predict the result.`,explanation:`Without quotes, SQLite reads 12 as a number and not as text; only text in quotes would be a text value. SELECT without FROM evaluates both statements separately: the first returns anzahl = 12, the second tage = 7. The alias only changes the heading of the result column, not the value. In code, a decimal value would be written with a period, such as 12.5.`,question:`How do you write a decimal value in SQLite?`,choices:[`12.5`,`12,5`,`twelve point five`],feedback:`In SQL code, the period separates the whole part from the decimal places.`,code:`SELECT 12 AS anzahl;`,starter:`SELECT 12 AS anzahl;`,solution:`SELECT 12 AS anzahl; -- Prediction: 12 as a number, not as text
SELECT 7 AS tage; -- Prediction: tage = 7`,codeNote:`Standalone SQLite query without a table; runs in any fresh database.`},"arithmetic-expressions":{title:`Calculating with Values`,body:`SELECT can evaluate an expression. An expression combines, for example, two numbers with an operator. You write addition, subtraction and multiplication with +, - and *. Parentheses decide which part of the calculation belongs together. Without parentheses, multiplication comes before addition. When you divide two whole numbers, SQLite returns an integer quotient. Use at least one decimal value if you need decimal places. You are still describing a desired result, not a sequence of changeable variables.`,why:`Calculated columns deliver things like total prices directly from existing values.`,task:`Work out the expression in your head: which part of the calculation happens first, and which value do you predict for gesamt? Optionally: afterwards calculate the price of three items at 4.5 each and predict the result.`,explanation:`Parentheses take precedence: 3 + 2 gives 5, multiplied by 4 that makes 20. Without parentheses, multiplication would come before addition. The price returns 13.5 because 4.5 with a period is read as a number with decimal places; with two whole-number operands, SQLite instead discards the fractional part. SELECT without FROM outputs the calculated values directly and stores nothing.`,question:`Which result does SELECT 5 / 2 return in SQLite?`,choices:[`2.5`,`2`,`A syntax error`],feedback:`With two whole-number operands, SQLite discards the fractional part here.`,code:`SELECT (3 + 2) * 4 AS gesamt;`,starter:`SELECT (3 + 2) * 4 AS gesamt;`,solution:`SELECT (3 + 2) * 4 AS gesamt; -- Prediction: 20
SELECT 3 * 4.5 AS gesamtpreis; -- Prediction: 13.5`,codeNote:`Standalone SQLite query without a table. For comparison, 5 / 2 returns 2, but 5.0 / 2 returns 2.5.`},"text-literals":{title:`Text and Quotes`,body:`A text value is written in single quotes. This is how SQLite knows that Berlin is meant to be a value and not a column name. Digits can be text too: a postal code is often better stored as text so that a leading zero is kept. If a single quote itself should appear in the text, you write it twice. The example therefore shows two adjacent characters in the code but only one in the result. In SQLite, double quotes are meant for names and do not reliably replace a text value.`,why:`Names, addresses and identifiers need an unambiguous way of being written as text.`,task:`Count the single quotes in the code and predict how many of them appear in the title result. Optionally: afterwards output the postal code 01234 as text under the heading plz and predict the output.`,explanation:`Two single quotes in a row stand for one in the text, so the result contains only one between Ada and s. In the second statement, the quotes preserve the leading zero: written as a number, 01234 would become 1234. Both statements need no table; in SQLite, double quotes mark names, not a text value.`,question:`Which notation is a text value in SQLite?`,choices:[`Berlin`,`[Berlin]`,`'Berlin'`],feedback:`Single quotes mark a text value.`,code:`SELECT 'Ada''s note' AS titel;`,starter:`SELECT 'Ada''s note' AS titel;`,solution:`SELECT 'Ada''s note' AS titel; -- Prediction: Ada's note with one single quote
SELECT '01234' AS plz; -- Prediction: 01234 including the leading zero`,codeNote:`Standalone SQLite query without a table. Two single quotes next to each other produce one single quote in the text.`},"column-alias":{title:`An Alias Is Not a Variable`,body:`An alias makes the output easier to understand. In SELECT 3 AS menge, the result column is called menge and its value stays 3. This creates neither a storage location for later statements nor a changeable variable. In ordinary SQL statements, SQLite has no variables like many programming languages. Loops or case distinctions are not part of such a query either. Instead, you formulate the result you want. Also, do not rely on reusing an alias in another expression of the same SELECT list. To start with, write the value you need directly into each query.`,why:`Meaningful headings make results readable and prevent false ideas about SQL.`,task:`Predict which part of the result changes if only the alias switches from wert to sitzplaetze, and which part stays the same. Optionally, as a small change: write this swap into the editor and check your prediction.`,explanation:`The value 24 stays unchanged; only the heading of the result column is now sitzplaetze. An alias creates no storage location and no variable that later queries could use; a second statement does not know it either. Without FROM, the result remains one row with one value.`,question:`What remains available for later queries after SELECT 3 AS menge?`,choices:[`Nothing; menge is only a column heading.`,`A changeable variable menge.`,`A global constant menge.`],feedback:`An alias names an output and does not create an ordinary variable.`,code:`SELECT 3 AS menge;`,starter:`SELECT 24 AS wert;`,solution:`SELECT 24 AS sitzplaetze; -- Prediction: only the heading changes, the value stays 24`,codeNote:`Standalone SQLite query without a table. The alias only names the result column of this query.`},"multiple-values":{title:`Several Values in One Row`,body:`A result row can contain several values. Separate the expressions after SELECT with commas. Each expression produces its own column and can get its own alias. The order of your expressions determines the order of the columns. An extra column therefore does not create an extra row. In the example, the name and the age belong to one result row. This query still needs no table, because SELECT without FROM outputs exactly the values you write down. Multiple rows only appear once you read a table later. Watch for the comma between the expressions.`,why:`Related details can be shown as a clear result row.`,task:`Count the columns of the result and predict whether name and age appear in the same row or in separate rows. Also check whether a third expression would create a third row.`,explanation:`The comma separates two expressions, so two columns appear – but only one row, because both expressions belong to the same result. The order after SELECT determines the order of the columns. A third expression with a comma would create a third column and still no additional row; multiple rows only appear when reading a table.`,question:`What separates two expressions in the list after SELECT?`,choices:[`A comma`,`A colon`,`A semicolon`],feedback:`Commas separate the expressions within the SELECT list; the semicolon ends the statement.`,code:`SELECT 'Ada' AS name, 36 AS alter_jahre;`,starter:`SELECT 'Ada' AS name, 36 AS alter_jahre;`,solution:`SELECT 'Ada' AS name, 36 AS alter_jahre; -- Prediction: 1 row with the 2 columns name and alter_jahre`,codeNote:`Standalone SQLite query without a table. The column is called alter_jahre because ALTER is a keyword in SQLite and cannot be used as a name without quotes.`},"create-insert-read":{title:`Creating and Reading a Table`,body:`A table arranges data in rows and columns. Here, each row describes one person and each column one property. CREATE TABLE sets up the structure. TEXT stands for text, INTEGER for whole numbers. INSERT INTO adds sample rows. These two statements only prepare practice data here; you do not have to design them yourself yet. SELECT then reads from the table with FROM. The asterisk means all columns. Without ORDER BY, the order of the output rows is not guaranteed.`,why:`Most practical queries read stored records instead of single hard-coded values.`,task:`Follow the three statements from top to bottom and predict which rows and columns SELECT * FROM personen returns. Also check why you must not rely on their order.`,explanation:`CREATE TABLE sets up the two columns, INSERT adds Ada and Lin as rows, and SELECT * reads both rows with all columns. Whether Ada or Lin appears first is not defined without ORDER BY; you must not rely on insertion order. After reading, the data stays unchanged, and the asterisk only stands for all columns of the output.`,question:`What does FROM personen stand for?`,choices:[`A column heading`,`The table being read`,`A name as a text value`],feedback:`FROM names the data source of the query.`,code:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT * FROM personen;`,starter:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT * FROM personen;`,solution:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT * FROM personen; -- Prediction: 2 rows with name and alter_jahre; without ORDER BY the order is not guaranteed`,codeNote:`Run the entire snippet in a fresh SQLite database, because CREATE TABLE requires a table that does not exist yet. Use a fresh database again for every further attempt.`},"select-table-columns":{title:`Selecting Specific Columns`,body:`Instead of the asterisk, you can name the columns you need explicitly. This keeps your output clear even when a table contains many properties. Column names appear here without single quotes, because you want to read the stored values and not output the name as text. Selecting does not change the table itself. The order of the selected columns may also differ from the table structure. An alias can still assign a clear heading to the output.`,why:`Targeted column lists avoid unnecessary data and make the purpose of a query visible.`,task:`Compare both SELECT statements: which columns do they return, in which order, and how many rows does each return? Predict whether either of them changes the table.`,explanation:`The list after SELECT determines the choice and order of the output columns: the first statement returns only name, the second alter_jahre first and then name. Both read the same two rows twice and change nothing – a selection does not delete a column. Column names appear without quotes because you want to read the stored values; an alias could additionally label any output column.`,question:`What does SELECT name FROM personen do?`,choices:[`It deletes other columns.`,`It always returns the text name.`,`It reads the values of the column name.`],feedback:`A column name without quotes refers to the stored values.`,code:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT name FROM personen;`,starter:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT name FROM personen;
SELECT alter_jahre, name FROM personen;`,solution:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 36), ('Lin', 28);
SELECT name FROM personen; -- Prediction: 1 column name, 2 rows
SELECT alter_jahre, name FROM personen; -- Prediction: alter_jahre first, then name, still 2 rows`,codeNote:`Run each complete snippet in a fresh SQLite database in which personen does not exist yet.`},"where-equality":{title:`Selecting Rows with WHERE`,body:`WHERE limits which rows appear in the result. The condition is checked for each row; only rows where it is true make it into the result. The = sign checks equality. It is not an assignment operator as in many programming languages, but a comparison. Text values go in single quotes, numbers without. For not equal you write <>. WHERE does not change the stored data; it only describes which result you want to see. It helps to read the condition as a sentence: give me all tasks whose status is open.`,why:`Filters find exactly the records you need for a specific question.`,task:`Check WHERE status = open for each of the three input rows and predict which titles appear in the result. For each row, note whether it is let through.`,explanation:`WHERE is checked for each input row individually and a row is kept only if the condition is true. Reading and Planning have the status open and stay; Practice has done and drops out; the result therefore contains two rows, whose order is not defined without ORDER BY. The equals sign compares, it assigns nothing, and the stored data stays unchanged.`,question:`What does the equals sign mean in the WHERE condition?`,choices:[`It checks a column value for equality.`,`It stores a value in a variable.`,`It renames the column.`],feedback:`Inside WHERE, the equals sign compares a column value with a value.`,code:`CREATE TABLE aufgaben (titel TEXT, status TEXT);
INSERT INTO aufgaben VALUES ('Reading', 'open'), ('Practice', 'done'), ('Planning', 'open');
SELECT titel FROM aufgaben WHERE status = 'open';`,starter:`CREATE TABLE aufgaben (titel TEXT, status TEXT);
INSERT INTO aufgaben VALUES ('Reading', 'open'), ('Practice', 'done'), ('Planning', 'open');
SELECT titel FROM aufgaben WHERE status = 'open';`,solution:`CREATE TABLE aufgaben (titel TEXT, status TEXT);
INSERT INTO aufgaben VALUES ('Reading', 'open'), ('Practice', 'done'), ('Planning', 'open');
SELECT titel FROM aufgaben WHERE status = 'open'; -- Prediction: Reading and Planning, Practice drops out – 2 rows`,codeNote:`Complete snippet for a fresh SQLite database in which the table aufgaben does not exist yet.`},"numeric-comparison":{title:`Comparing Numbers`,body:`There are more comparison operators for numbers. > means greater than, < means less than, >= means greater than or equal to, and <= means less than or equal to. Write the number in the comparison without quotes; quotes mark a text value. Test a condition on a concrete row: 31 is greater than or equal to 30, 28 is not. SQLite puts exactly the rows whose condition is true into the result. The condition still only describes which rows you want to see. It does not set an order for the result.`,why:`Ages, stock levels and prices are mostly filtered with range conditions.`,task:`Check alter_jahre >= 30 on all three rows and predict who appears. Then mentally run the same query with < instead of >= and name the new result set.`,explanation:`For Ada, 36 is greater than or equal to 30, for Mira 31 is too, for Lin 28 is not; so the result contains Ada and Mira. With the < sign this flips: then only Lin would be younger than 30. The number appears without quotes, otherwise you would be comparing text. The condition only filters the result; it does not sort and does not change the table.`,question:`Which condition selects rows with a value of at most 10?`,choices:[`wert < 10`,`wert <= 10`,`wert >= 10`],feedback:`<= includes the value 10; < would exclude exactly 10.`,code:`CREATE TABLE personen (name TEXT, stadt TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 'Bonn', 36), ('Lin', 'Bonn', 28), ('Mira', 'Kiel', 31);
SELECT name, alter_jahre FROM personen WHERE alter_jahre >= 30;`,starter:`CREATE TABLE personen (name TEXT, stadt TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 'Bonn', 36), ('Lin', 'Bonn', 28), ('Mira', 'Kiel', 31);
SELECT name, alter_jahre FROM personen WHERE alter_jahre >= 30;`,solution:`CREATE TABLE personen (name TEXT, stadt TEXT, alter_jahre INTEGER);
INSERT INTO personen VALUES ('Ada', 'Bonn', 36), ('Lin', 'Bonn', 28), ('Mira', 'Kiel', 31);
SELECT name, alter_jahre FROM personen WHERE alter_jahre >= 30; -- Prediction: Ada and Mira; with < only Lin would appear`,codeNote:`Complete snippet for a fresh SQLite database in which the table personen does not exist yet.`},"and-or-conditions":{title:`Combining Conditions`,body:`With AND, both connected conditions must hold. With OR, at least one matching condition is enough. This lets you ask more precise questions, such as people above a certain age in a certain city. When AND and OR appear together, AND binds more tightly. Use parentheses when you need a different grouping or want to make your intent clear. First read the condition in everyday language, then check it against each sample row. This helps you spot filters that are accidentally too broad.`,why:`Combined filters model real search criteria such as place and age range.`,task:`Compare the AI suggestion without parentheses with the intended condition row by row: which person appears only in the first statement, and why does SQLite read it that way there? Then decide which of the two sentences describes your intent.`,explanation:`AND binds more tightly than OR, so the first statement reads the condition as stadt = 'Bonn' OR (stadt = 'Kiel' AND alter_jahre >= 30) and lets Lin, who is 28 and in Bonn, through. The second statement checks the city first and the age afterwards, so only Ada and Mira appear. Always read a combined condition as a sentence and check it against each row; parentheses make the intent visible, even if two variants happen to look the same on particular data.`,question:`When is A AND B satisfied?`,choices:[`As soon as A holds`,`When both conditions hold`,`When exactly one condition holds`],feedback:`AND requires both conditions and binds more tightly than OR; parentheses make the grouping explicit.`,code:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER, stadt TEXT);
INSERT INTO personen VALUES ('Ada', 36, 'Bonn'), ('Lin', 28, 'Bonn'), ('Mira', 31, 'Kiel');
SELECT name FROM personen WHERE alter_jahre >= 30 AND stadt = 'Bonn';`,starter:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER, stadt TEXT);
INSERT INTO personen VALUES ('Ada', 36, 'Bonn'), ('Lin', 28, 'Bonn'), ('Mira', 31, 'Kiel');
-- AI suggestion without parentheses:
SELECT name FROM personen WHERE stadt = 'Bonn' OR stadt = 'Kiel' AND alter_jahre >= 30;
-- Intended condition:
SELECT name FROM personen WHERE (stadt = 'Bonn' OR stadt = 'Kiel') AND alter_jahre >= 30;`,solution:`CREATE TABLE personen (name TEXT, alter_jahre INTEGER, stadt TEXT);
INSERT INTO personen VALUES ('Ada', 36, 'Bonn'), ('Lin', 28, 'Bonn'), ('Mira', 31, 'Kiel');
-- AI suggestion without parentheses:
SELECT name FROM personen WHERE stadt = 'Bonn' OR stadt = 'Kiel' AND alter_jahre >= 30; -- Prediction: Ada, Lin, Mira
-- Intended condition:
SELECT name FROM personen WHERE (stadt = 'Bonn' OR stadt = 'Kiel') AND alter_jahre >= 30; -- Prediction: Ada and Mira`,codeNote:`Run each snippet in a fresh SQLite database in which the table personen does not exist yet.`},"order-results":{title:`Sorting Results`,body:`Without ORDER BY, a query result has no guaranteed order. Even if an output looks the same repeatedly, you must not rely on it. ORDER BY names the sort columns. ASC sorts ascending and is the default, DESC sorts descending. When values are equal, a further sort column decides. Where possible, choose a unique attribute for this if a fully determined order matters. Sorting only affects this result and does not permanently reorder the stored table.`,why:`Lists become reliable when their order is set explicitly.`,task:`Note the row order of the result and predict which row would remain at an unknown position without the second sort column name. Also check whether the table gets reordered by the sort.`,explanation:`wert DESC puts Ada with 12 in first place. Lin and Mira both have 8 points, so the second sort column name, ascending, decides: Lin before Mira. Without this second key, the order of the two rows would be undefined. Only the result is sorted, the table stays unchanged, and without ORDER BY SQLite guarantees no order at all.`,question:`Which order is guaranteed without ORDER BY?`,choices:[`Insertion order`,`Alphabetical order`,`No particular order`],feedback:`A reliable result order requires ORDER BY.`,code:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 8);
SELECT name, wert FROM punkte ORDER BY wert DESC, name ASC;`,starter:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 8);
SELECT name, wert FROM punkte ORDER BY wert DESC, name ASC;`,solution:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 8);
SELECT name, wert FROM punkte ORDER BY wert DESC, name ASC; -- Prediction: Ada 12, then Lin 8 and Mira 8 – name decides on a tie`,codeNote:`Complete snippet for a fresh SQLite database; the names are unique here.`},"limit-results":{title:`Only the First Matches`,body:`LIMIT restricts the number of result rows. LIMIT 2 means at most two rows, not two columns. If fewer matching rows exist, you get correspondingly fewer. Together with ORDER BY, you can select, for example, the two highest scores. Without sorting, it would be unclear which rows fall under the limit. Also think about equal sort values: a second, unique sort column makes the selection traceable. LIMIT changes neither the table nor the number of records stored in it.`,why:`Limited results suit previews and small rankings.`,task:`Predict which rows LIMIT 2 keeps and which row is discarded. Then check whether the sort needs a second sort column here and whether the table gets smaller.`,explanation:`ORDER BY puts Ada with 12 in first place and Mira with 10 in second; LIMIT keeps exactly these two rows and discards Lin. Since no two values are equal, the sort needs no second column here – on a tie it would be needed, otherwise it would be unclear which row makes it in. LIMIT only restricts the result, the table stays complete.`,question:`What does LIMIT 2 restrict?`,choices:[`The number of result rows`,`The number of table columns`,`The length of each text value`],feedback:`LIMIT restricts the row count of the result.`,code:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 10);
SELECT name, wert FROM punkte ORDER BY wert DESC, name LIMIT 2;`,starter:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 10);
SELECT name, wert FROM punkte ORDER BY wert DESC, name LIMIT 2;`,solution:`CREATE TABLE punkte (name TEXT, wert INTEGER);
INSERT INTO punkte VALUES ('Lin', 8), ('Ada', 12), ('Mira', 10);
SELECT name, wert FROM punkte ORDER BY wert DESC, name LIMIT 2; -- Prediction: Ada 12 and Mira 10, Lin with 8 drops out`,codeNote:`Complete snippet for a fresh SQLite database in which the table punkte does not exist yet.`},"missing-values":{title:`Missing Values with NULL`,body:`NULL marks a missing or unknown value. It is neither the number zero nor an empty text. The text NULL in quotes is something different as well. An ordinary comparison with an unknown value does not simply come out true. That is why you look for missing data with IS NULL and for present data with IS NOT NULL. WHERE keeps only rows with a true condition. With every query, consider whether missing values can occur and how you want to handle them.`,why:`Optional details such as phone numbers must be filtered differently from present values.`,task:`Check both WHERE variants against the two contacts: which rows do they return, and why does the second variant return no row even for Ada? Predict both results.`,explanation:`NULL marks absence and is neither the number 0 nor the text NULL. A comparison with NULL is never true, so WHERE telefon = NULL keeps no row – not even Ada's. IS NULL checks for absence explicitly and finds Ada; Lin has an existing text and would only match with IS NOT NULL. With every filter, check whether NULL can occur, because ordinary comparisons do not cope with it.`,question:`How do you check for a missing value?`,choices:[`telefon = NULL`,`telefon IS NULL`,`telefon = 'NULL'`],feedback:`IS NULL checks for the missing value; the text NULL is not a missing value.`,code:`CREATE TABLE kontakte (name TEXT, telefon TEXT);
INSERT INTO kontakte VALUES ('Ada', NULL), ('Lin', '1234');
SELECT name FROM kontakte WHERE telefon IS NULL;`,starter:`CREATE TABLE kontakte (name TEXT, telefon TEXT);
INSERT INTO kontakte VALUES ('Ada', NULL), ('Lin', '1234');
SELECT name FROM kontakte WHERE telefon IS NULL;
SELECT name FROM kontakte WHERE telefon = NULL;`,solution:`CREATE TABLE kontakte (name TEXT, telefon TEXT);
INSERT INTO kontakte VALUES ('Ada', NULL), ('Lin', '1234');
SELECT name FROM kontakte WHERE telefon IS NULL; -- Prediction: Ada, 1 row
SELECT name FROM kontakte WHERE telefon = NULL; -- Prediction: no row, not even for Ada`,codeNote:`Complete snippet for a fresh SQLite database in which the table kontakte does not exist yet.`},"count-rows":{title:`Counting Rows and Values`,body:`Aggregate functions combine several rows into one result. COUNT(*) counts all rows that remain after a possible filter. COUNT(column), by contrast, counts only rows with a non-missing value in that column. This difference is crucial for optional details. Without GROUP BY, you get one combined evaluation of the entire selection. Even for an empty selection, COUNT returns the number 0 and not NULL. You need no loop and no counter that you increase step by step yourself.`,why:`Counts show both the size of a data set and missing details.`,task:`Predict which number COUNT(*) and which COUNT(email) return for these two sign-ups, and explain why the numbers differ. Then check how the number for email comes about without GROUP BY.`,explanation:`COUNT(*) counts all rows after a possible filter, so here both sign-ups. COUNT(email) counts only rows with an existing value in that column; Lin has NULL and is not counted, hence 1. Without GROUP BY, one combined row appears for the whole selection. Even for an empty selection, COUNT returns 0 and not NULL. For the missing addresses you would need WHERE email IS NULL; then COUNT(*) counts 1.`,question:`What does COUNT(email) count?`,choices:[`All rows, including missing emails`,`Only distinct email addresses`,`Rows with a non-missing email`],feedback:`COUNT(column) skips NULL but counts equal existing values more than once.`,code:`CREATE TABLE anmeldungen (name TEXT, email TEXT);
INSERT INTO anmeldungen VALUES ('Ada', 'ada@example.org'), ('Lin', NULL);
SELECT COUNT(*) AS personen, COUNT(email) AS mit_email FROM anmeldungen;`,starter:`CREATE TABLE anmeldungen (name TEXT, email TEXT);
INSERT INTO anmeldungen VALUES ('Ada', 'ada@example.org'), ('Lin', NULL);
SELECT COUNT(*) AS personen, COUNT(email) AS mit_email FROM anmeldungen;`,solution:`CREATE TABLE anmeldungen (name TEXT, email TEXT);
INSERT INTO anmeldungen VALUES ('Ada', 'ada@example.org'), ('Lin', NULL);
SELECT COUNT(*) AS personen, COUNT(email) AS mit_email FROM anmeldungen; -- Prediction: personen = 2, mit_email = 1`,codeNote:`Run each snippet in a fresh SQLite database in which the table anmeldungen does not exist yet.`},"group-aggregates":{title:`Sums per Group`,body:`GROUP BY forms groups from rows with equal grouping values. An aggregate function then calculates one result for each group. SUM adds the existing numbers, AVG forms their average. MIN and MAX find the smallest and largest existing value. These functions skip NULL; with no existing values, they return NULL. Alongside aggregates, select only columns that belong to the grouping. SQLite does allow further columns, but their selected single value would often be ill-defined for your analysis.`,why:`Grouped analyses answer questions such as revenue per city or quantity per item.`,task:`Predict how many result rows GROUP BY stadt returns and which value SUM gives for each city. Then mentally run the same query with AVG and name both averages.`,explanation:`GROUP BY forms groups with the same stadt, so exactly two result rows appear. Bonn sums 10 + 20 = 30, Kiel only 15. AVG converts the same groups into averages: Bonn 15.0 from two sales, Kiel 15.0 from one. SUM and AVG would skip NULL and return NULL when no values exist. Alongside the aggregates, you name only grouping columns, otherwise the selected single value is not well-defined.`,question:`How many result rows does GROUP BY stadt produce for two cities?`,choices:[`One per city`,`Always one in total`,`One per sale`],feedback:`Each distinct group gets one result row.`,code:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt ORDER BY stadt;`,starter:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt ORDER BY stadt;`,solution:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt ORDER BY stadt; -- Prediction: 2 rows – Bonn 30, Kiel 15; AVG would give 15.0 for each`,codeNote:`Run each snippet in a fresh SQLite database in which the table verkauf does not exist yet. The amounts are simplified whole units.`},"having-group-filter":{title:`Filtering Groups with HAVING`,body:`WHERE filters individual input rows before groups are formed. HAVING, by contrast, filters the resulting groups by their properties. If you only want to see cities with at least two sales, the condition on COUNT therefore belongs in HAVING. Both filters can appear together: first you select, say, the sales of one month, then the cities with enough sales in that month. This order describes the meaning of the query; the database planner may choose a different execution path internally, as long as the result stays the same.`,why:`HAVING hides groups whose summarized values do not meet your conditions.`,task:`Compare WHERE and HAVING in the query: which data does each act on, and which cities remain after HAVING? Predict the result rows and name the group that is discarded.`,explanation:`WHERE runs before grouping and affects individual rows, HAVING runs after and affects the groups formed. Bonn has two sales and passes COUNT(*) >= 2, Kiel with one drops out; the result contains one row. A condition on SUM or COUNT therefore belongs in HAVING – in WHERE the value would not be calculated yet. The meaning is fixed, while the database is free to choose the internal execution path.`,question:`Which clause filters groups that have already been formed?`,choices:[`WHERE`,`HAVING`,`LIMIT alone`],feedback:`HAVING checks group results, WHERE checks individual input rows.`,code:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, COUNT(*) AS anzahl FROM verkauf
GROUP BY stadt HAVING COUNT(*) >= 2 ORDER BY stadt;`,starter:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, COUNT(*) AS anzahl FROM verkauf
GROUP BY stadt HAVING COUNT(*) >= 2 ORDER BY stadt;`,solution:`CREATE TABLE verkauf (stadt TEXT, betrag INTEGER);
INSERT INTO verkauf VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15);
SELECT stadt, COUNT(*) AS anzahl FROM verkauf
GROUP BY stadt HAVING COUNT(*) >= 2 ORDER BY stadt; -- Prediction: only Bonn with 2 sales; Kiel with 1 drops out`,codeNote:`Run each complete snippet in a fresh SQLite database.`},"inner-join":{title:`Joining Matching Table Rows`,body:`Data is often spread across several tables. An order, for example, holds the identifier of a person instead of storing their name many times. JOIN connects matching rows using a condition after ON. The plain JOIN is an INNER JOIN and shows only matching combinations. Short table aliases like p and b help assign columns unambiguously. If a person has several orders, they appear in several result rows. A JOIN therefore does not automatically promise a single result row per person.`,why:`Joins combine separately stored information into a usable view.`,task:`Explain in one sentence what this query does in business terms. Then follow the ON condition for both orders: which row combinations arise, and why does Ada appear twice and Lin not at all?`,explanation:`JOIN compares every order with every person and keeps the pairs with matching identifiers. Both orders point to Ada, so she appears in two rows; Lin has no order and is missing entirely with an INNER JOIN. The aliases p and b assign the columns unambiguously, and ON describes the connection. A JOIN does not promise one row per person – if you need that, you later summarize the result with GROUP BY.`,question:`Why does Ada appear twice in the original example?`,choices:[`JOIN always copies every person.`,`PRIMARY KEY has no effect.`,`Two orders match her identifier.`],feedback:`A JOIN returns all matching row combinations.`,code:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1), (11, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
JOIN bestellungen AS b ON b.person_id = p.id ORDER BY b.id;`,starter:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1), (11, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
JOIN bestellungen AS b ON b.person_id = p.id ORDER BY b.id;`,solution:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1), (11, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
JOIN bestellungen AS b ON b.person_id = p.id ORDER BY b.id; -- Prediction: (Ada, 10) and (Ada, 11); Lin is missing`,codeNote:`Run each complete snippet in a fresh SQLite database. Foreign key rules are added in a later lesson.`},"left-join-missing":{title:`Keeping Rows Without a Partner`,body:`A LEFT JOIN keeps every row of the left table. If no matching row exists on the right, its output columns are NULL. This is how you find, for example, people without an order. For this, check a right-hand column that is never NULL for real matches, such as the primary key. Watch out for extra filters: a WHERE condition that demands a specific right-hand value removes the rows without a partner again. If a restriction belongs to the search for matching partners, it is often better placed in ON.`,why:`Missing relationships are important information too, such as customers without an order.`,task:`Note what appears in the right-hand column of each row and predict which value Lin gets. Then mentally add WHERE b.id = 10: which row is missing from the result?`,explanation:`LEFT JOIN keeps every left row: Ada finds order 10 on the right, Lin finds no partner and therefore gets NULL. A condition like b.id = 10 demands a specific right-hand value and discards the row with NULL again. To keep Lin, you check b.id IS NULL or leave the restriction in ON. Always test such filters against the person without a partner, since that is the case where the two variants diverge.`,question:`What appears on the right when no partner matches in a LEFT JOIN?`,choices:[`NULL`,`Always the number 0`,`The last matching row`],feedback:`Missing right-hand rows are shown as NULL values in the output.`,code:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
LEFT JOIN bestellungen AS b ON b.person_id = p.id ORDER BY p.id;`,starter:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
LEFT JOIN bestellungen AS b ON b.person_id = p.id ORDER BY p.id;`,solution:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (id INTEGER PRIMARY KEY, person_id INTEGER);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
INSERT INTO bestellungen VALUES (10, 1);
SELECT p.name, b.id AS bestellung FROM personen AS p
LEFT JOIN bestellungen AS b ON b.person_id = p.id ORDER BY p.id; -- Prediction: Ada with 10, Lin with NULL; WHERE b.id = 10 would leave only Ada`,codeNote:`Run each complete snippet in a fresh SQLite database.`},"scalar-subquery":{title:`A Query Inside a Query`,body:`A subquery is a query inside another statement. In our example, it calculates the average of all prices. The outer query compares each item price with this result. Parentheses delimit the subquery. A subquery in this position should return exactly one column and a single matching value. AVG without grouping meets that. Although SQLite uses the first row when a scalar subquery returns several, you should not rely on an arbitrary pick.`,why:`Subqueries allow comparisons with values that are only calculated from the data.`,task:`Read the subquery first: which value does it return for this data? Then compare both comparison operators and predict which items appear in each variant.`,explanation:`The subquery is evaluated first and returns exactly one value: the average 5, or the maximum price 9. The outer query compares each item price with it; > 5 leaves only the Folder with 9, and = 9 does the same. With =, all items with the same maximum price would also be included, while > excludes the limit itself. Although SQLite takes the first row when a scalar subquery returns several, you should not rely on that.`,question:`What does the subquery SELECT MAX(preis) FROM artikel return?`,choices:[`The name of the most expensive item`,`The highest existing price`,`All item rows`],feedback:`The aggregate function MAX returns the highest price value, not automatically the other columns that belong to it.`,code:`CREATE TABLE artikel (name TEXT, preis INTEGER);
INSERT INTO artikel VALUES ('Notebook', 2), ('Pen', 4), ('Folder', 9);
SELECT name FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel) ORDER BY name;`,starter:`CREATE TABLE artikel (name TEXT, preis INTEGER);
INSERT INTO artikel VALUES ('Notebook', 2), ('Pen', 4), ('Folder', 9);
SELECT name FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel) ORDER BY name;
SELECT name FROM artikel WHERE preis = (SELECT MAX(preis) FROM artikel) ORDER BY name;`,solution:`CREATE TABLE artikel (name TEXT, preis INTEGER);
INSERT INTO artikel VALUES ('Notebook', 2), ('Pen', 4), ('Folder', 9);
SELECT name FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel) ORDER BY name; -- Prediction: only Folder, because AVG = 5
SELECT name FROM artikel WHERE preis = (SELECT MAX(preis) FROM artikel) ORDER BY name; -- Prediction: also only Folder, because MAX = 9`,codeNote:`Run each snippet in a fresh SQLite database in which the table artikel does not exist yet. AVG returns exactly one result value here.`},"named-cte":{title:`Naming Subqueries with WITH`,body:`WITH gives a subquery a name. This named subquery is called a Common Table Expression, or CTE for short. The main query that follows can use it like a data source. Its name is valid only within the statement it belongs to and creates no permanent table or variable. A CTE can also provide small sample data with VALUES. Each group in parentheses is then one row. CTEs help you structure longer queries around meaningful intermediate results, without prescribing a procedural flow or a fixed execution order.`,why:`Named subqueries make more complex analyses easier to read and to check.`,task:`Explain what the subquery is called, which rows it returns and how long its name is valid. Predict how many rows the filter preis >= 4 lets through, and which.`,explanation:`WITH names the VALUES subquery preise; it returns three rows and is visible only within this statement – neither a table nor a variable is left behind. The outer filter checks each price: 2 drops out, 4 and 9 stay, so two rows in ascending order. The name structures the result in business terms, without prescribing a procedural flow or a fixed execution order.`,question:`How long is the name preise from WITH available here?`,choices:[`Until the database is closed`,`For all following statements`,`Only within the statement it belongs to`],feedback:`A CTE is a named subquery whose validity is limited to this statement.`,code:`WITH preise(name, preis) AS (
  VALUES ('Notebook', 2), ('Pen', 4), ('Folder', 9)
)
SELECT name, preis FROM preise WHERE preis >= 4 ORDER BY preis, name;`,starter:`WITH preise(name, preis) AS (
  VALUES ('Notebook', 2), ('Pen', 4), ('Folder', 9)
)
SELECT name, preis FROM preise WHERE preis >= 4 ORDER BY preis, name;`,solution:`WITH preise(name, preis) AS (
  VALUES ('Notebook', 2), ('Pen', 4), ('Folder', 9)
)
SELECT name, preis FROM preise WHERE preis >= 4 ORDER BY preis, name; -- Prediction: Pen 4 and Folder 9, so 2 rows`,codeNote:`Standalone SQLite statement without an existing table; runs in any fresh database.`},"distinct-and-union":{title:`Understanding Duplicate Results`,body:`SELECT initially returns duplicate result rows too. DISTINCT removes repeats based on all selected columns together. UNION combines the results of two queries and also removes duplicate rows. UNION ALL, by contrast, keeps every row and avoids the extra duplicate removal. Both sides must return the same number of columns; their meanings should fit together. Decide in business terms whether two equal values should really appear only once. Two purchases at the same price, for example, are two events and must not accidentally collapse into one.`,why:`Handling duplicates deliberately prevents lost events and repeated entries in selection lists.`,task:`Count the rows of both variants and predict in which one Bonn appears twice. Then decide in business terms which variant is meant for a combined list of cities.`,explanation:`UNION ALL keeps both Bonn rows and returns four rows, UNION removes the repeat and returns Bonn, Kiel, Ulm. You decide which variant is right in business terms: two purchases at the same price must not collapse, while a combined list of cities may. DISTINCT would have done the same on a single list. Both sides need the same number of columns with matching meaning.`,question:`When do duplicate rows remain when combining?`,choices:[`With UNION ALL`,`With UNION without ALL`,`With SELECT DISTINCT`],feedback:`UNION ALL keeps all rows of both sides, including repeats.`,code:`WITH kontakte(stadt) AS (VALUES ('Bonn'), ('Bonn'), ('Kiel'))
SELECT DISTINCT stadt FROM kontakte ORDER BY stadt;`,starter:`WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION ALL
SELECT stadt FROM b
ORDER BY stadt;
WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION
SELECT stadt FROM b
ORDER BY stadt;`,solution:`WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION ALL
SELECT stadt FROM b
ORDER BY stadt; -- Prediction: 4 rows, Bonn twice
WITH a(stadt) AS (VALUES ('Bonn'), ('Kiel')),
     b(stadt) AS (VALUES ('Bonn'), ('Ulm'))
SELECT stadt FROM a
UNION
SELECT stadt FROM b
ORDER BY stadt; -- Prediction: 3 rows – Bonn, Kiel, Ulm`,codeNote:`Standalone SQLite statements with CTEs; they need no existing tables and change no data.`},"create-table-types":{title:`Designing a Table Structure`,body:`CREATE TABLE describes the name of a table and its columns. In SQLite, an INTEGER PRIMARY KEY serves as a unique whole-number row identifier. TEXT suits names, INTEGER suits things like quantities or amounts of money in cents. Ordinary SQLite tables are more flexible about data types than many other database systems: a declared type does not always enforce only that value type. STRICT tables restrict the allowed types more tightly. First design what a row means in business terms, then choose clear column names and suitable constraints.`,why:`A clear schema makes later queries easier and prevents inconsistent data.`,task:`Read the definition and the INSERT as a contract: which values appear in the single result row, and which inputs would the schema reject, under which rule? Predict both answers.`,explanation:`CREATE TABLE describes three columns: id as a unique whole-number row identifier, and name and preis_cent with NOT NULL. The INSERT lists the values in column order and creates exactly one row, which the SELECT outputs unchanged. A missing value in name or preis_cent would make the change be rejected. On normal SQLite tables, the declared type does not enforce only that value type; STRICT tables restrict the allowed values more tightly.`,question:`What matters about normal SQLite tables?`,choices:[`TEXT generally forbids any number.`,`Type declarations are more flexible than in many other systems.`,`Columns have no names.`],feedback:`SQLite normally uses type affinities; STRICT restricts the allowed storage more tightly.`,code:`CREATE TABLE artikel (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  preis_cent INTEGER NOT NULL
) STRICT;
INSERT INTO artikel VALUES (1, 'Notebook', 250);
SELECT id, name, preis_cent FROM artikel;`,starter:`CREATE TABLE artikel (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  preis_cent INTEGER NOT NULL
) STRICT;
INSERT INTO artikel VALUES (1, 'Notebook', 250);
SELECT id, name, preis_cent FROM artikel;`,solution:`CREATE TABLE artikel (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  preis_cent INTEGER NOT NULL
) STRICT;
INSERT INTO artikel VALUES (1, 'Notebook', 250);
SELECT id, name, preis_cent FROM artikel; -- Prediction: 1 row – 1, Notebook, 250; NULL in name or preis_cent would be rejected`,codeNote:`Run each snippet in a fresh SQLite database of version 3.37 or later, because STRICT was introduced there. Cents avoid binary floating-point rounding problems here.`},"insert-explicit-columns":{title:`Inserting New Rows`,body:`INSERT INTO adds new rows to a table. Name the target columns explicitly so the mapping stays unambiguous when reading. The values inside each parenthesized group must be in the same order as these columns. Omitted columns get their default value or, if allowed, NULL. For an INTEGER PRIMARY KEY, SQLite can assign an identifier itself. Such an identifier is not a gapless business number sequence. Several value groups in one INSERT statement insert several rows.`,why:`Explicit column lists make writes easier to understand and less dependent on the table's column order.`,task:`Follow both INSERT statements and predict which value each column gets in which row. Explain what determines how the values are matched up and how id comes about.`,explanation:`The target column list determines the mapping: the first INSERT names only name, so it leaves id to SQLite and bestand to DEFAULT 0. The second names name and bestand, so Pen gets 12. The values follow the order of their target columns, not the alphabetical order of the names. An omitted column needs a default value or must allow NULL; an assigned identifier is not a gapless business number sequence.`,question:`What determines the order of the INSERT values?`,choices:[`The alphabetical order of the names`,`The alias names of earlier queries`,`The given target column list`],feedback:`Each value belongs to the target column at the same position.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT NOT NULL, bestand INTEGER NOT NULL DEFAULT 0);
INSERT INTO artikel (name) VALUES ('Notebook');
SELECT id, name, bestand FROM artikel;`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT NOT NULL, bestand INTEGER NOT NULL DEFAULT 0);
INSERT INTO artikel (name) VALUES ('Notebook');
INSERT INTO artikel (name, bestand) VALUES ('Pen', 12);
SELECT id, name, bestand FROM artikel ORDER BY id;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT NOT NULL, bestand INTEGER NOT NULL DEFAULT 0);
INSERT INTO artikel (name) VALUES ('Notebook');
INSERT INTO artikel (name, bestand) VALUES ('Pen', 12);
SELECT id, name, bestand FROM artikel ORDER BY id; -- Prediction: Notebook with id 1 and bestand 0, Pen with id 2 and bestand 12`,codeNote:`Run each snippet in a fresh SQLite database in which the table artikel does not exist yet. DEFAULT 0 sets an omitted stock level to the number 0.`},"update-targeted-rows":{title:`Changing Existing Rows`,body:`UPDATE changes stored rows. After SET you describe the new column values, after WHERE the affected rows. An expression may use the current value of the same row, such as bestand + 3. This is a data change and not an ordinary program variable. Without WHERE, UPDATE affects all rows of the table. When working with real data, check the planned filter with SELECT first. A unique identifier is better than a name that might occur several times for addressing exactly one record.`,why:`Targeted changes keep stock levels and other stored details up to date.`,task:`Check the AI suggestion without WHERE like an audit: which rows would it change and what stock levels result? Predict both values. Optionally, as a small change: set WHERE id = 2 and bestand = 20, so that only the pen is affected.`,explanation:`Without WHERE, UPDATE changes every row of the table: Notebook would go to 8 and Pen to 12, regardless of your intent. With WHERE id = 2, the statement checks the identifier and sets only Pen to 20; Notebook stays at 5. Before a real change, you check the filter with a SELECT query – between 1 and 2 affected rows lies the difference between a targeted correction and a change across the whole table. A unique identifier suits this better than a name that can occur several times.`,question:`Which rows does UPDATE change without WHERE?`,choices:[`All rows of the table`,`Only the first row`,`No row`],feedback:`Without WHERE, nothing restricts the affected rows; so check the filter with SELECT beforehand.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, bestand INTEGER);
INSERT INTO artikel VALUES (1, 'Notebook', 5), (2, 'Pen', 9);
UPDATE artikel SET bestand = bestand + 3 WHERE id = 1;
SELECT id, name, bestand FROM artikel ORDER BY id;`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, bestand INTEGER);
INSERT INTO artikel VALUES (1, 'Notebook', 5), (2, 'Pen', 9);
-- AI suggestion without WHERE:
UPDATE artikel SET bestand = bestand + 3;
SELECT id, name, bestand FROM artikel ORDER BY id;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, bestand INTEGER);
INSERT INTO artikel VALUES (1, 'Notebook', 5), (2, 'Pen', 9);
-- Without WHERE both rows would be affected (8 and 12); filtered to id = 2:
UPDATE artikel SET bestand = 20 WHERE id = 2;
SELECT id, name, bestand FROM artikel ORDER BY id; -- Prediction: Notebook stays 5, Pen is 20`,codeNote:`Run each complete snippet in a fresh SQLite database.`},"delete-targeted-rows":{title:`Deleting Rows Deliberately`,body:`DELETE FROM removes entire rows from a table. WHERE determines which rows are affected. The table structure is preserved, so you can still insert new rows afterwards. Without WHERE, all rows are removed. If you only want to clear a single column value, UPDATE with a suitable value or NULL is the right tool, provided the column allows it. Check the filter with a SELECT query before a real deletion. For our exercise, we use only freshly created sample data.`,why:`Expired or mistakenly created records can be removed in a controlled way.`,task:`Predict how many rows the AI suggestion without WHERE removes and what is left of the table afterwards. Optionally, as a small change: set WHERE id = 2 and check which row alone disappears then.`,explanation:`DELETE without WHERE removes every row: both tasks would be deleted and only the table structure would remain. With WHERE id = 2, the statement checks the identifier and removes Practice; Reading stays and the table remains writable. So never delete without first checking the filter with SELECT: you cannot undo a deletion, and a filter that is too broad affects more rows than you had in mind. To clear just one column value, you would use UPDATE instead of DELETE.`,question:`What does DELETE FROM aufgaben WHERE id = 2 remove?`,choices:[`The column id`,`The matching entire row`,`The table structure`],feedback:`DELETE removes records, not individual columns or the table structure.`,code:`CREATE TABLE aufgaben (id INTEGER PRIMARY KEY, titel TEXT, erledigt INTEGER);
INSERT INTO aufgaben VALUES (1, 'Reading', 1), (2, 'Practice', 0);
DELETE FROM aufgaben WHERE erledigt = 1;
SELECT id, titel FROM aufgaben ORDER BY id;`,starter:`CREATE TABLE aufgaben (id INTEGER PRIMARY KEY, titel TEXT, erledigt INTEGER);
INSERT INTO aufgaben VALUES (1, 'Reading', 1), (2, 'Practice', 0);
-- AI suggestion without WHERE:
DELETE FROM aufgaben;
SELECT id, titel FROM aufgaben ORDER BY id;`,solution:`CREATE TABLE aufgaben (id INTEGER PRIMARY KEY, titel TEXT, erledigt INTEGER);
INSERT INTO aufgaben VALUES (1, 'Reading', 1), (2, 'Practice', 0);
-- Without WHERE both rows would be gone; filtered to id = 2 only Practice:
DELETE FROM aufgaben WHERE id = 2;
SELECT id, titel FROM aufgaben ORDER BY id; -- Prediction: only Reading with id 1 remains, the table still exists`,codeNote:`Run each complete snippet in a fresh SQLite database. 0 and 1 serve here as agreed status values.`},"atomic-transactions":{title:`Keeping Changes Together`,body:`A transaction groups several changes into one unit. BEGIN starts it, COMMIT confirms it and ROLLBACK discards its not-yet-confirmed changes. This way a transfer can change two balances together. Other connections do not see a half-finished confirmed transfer. However, an error does not automatically end every SQLite transaction completely; the application has to check for errors and roll back when needed. SQLite allows only one writer at a time. So keep transactions short and check the results of writes, instead of hoping indefinitely for free access.`,why:`Related changes must not be stored as a half-finished state.`,task:`Follow the transaction step by step: which balances stand before BEGIN and which would be saved after COMMIT? Predict what remains of the changes after a ROLLBACK.`,explanation:`Before BEGIN, 1000 and 500 cents belong to the accounts. The two UPDATEs move 200 within the transaction; with COMMIT, 800 and 700 would be saved. ROLLBACK discards the state of the transaction, so the 1000 and 500 saved before BEGIN remain. Other connections see no half-finished state; whether a transaction completes is up to the application, which has to check for errors and roll back itself when needed.`,question:`What does ROLLBACK do here?`,choices:[`It deletes the entire database.`,`It confirms only the first UPDATE.`,`It discards both unconfirmed changes.`],feedback:`ROLLBACK resets the running transaction; earlier confirmed data remains.`,code:`CREATE TABLE konten (id INTEGER PRIMARY KEY, cent INTEGER NOT NULL CHECK (cent >= 0));
INSERT INTO konten VALUES (1, 1000), (2, 500);
BEGIN;
UPDATE konten SET cent = cent - 200 WHERE id = 1;
UPDATE konten SET cent = cent + 200 WHERE id = 2;
COMMIT;
SELECT id, cent FROM konten ORDER BY id;`,starter:`CREATE TABLE konten (id INTEGER PRIMARY KEY, cent INTEGER NOT NULL CHECK (cent >= 0));
INSERT INTO konten VALUES (1, 1000), (2, 500);
BEGIN;
UPDATE konten SET cent = cent - 200 WHERE id = 1;
UPDATE konten SET cent = cent + 200 WHERE id = 2;
COMMIT;
SELECT id, cent FROM konten ORDER BY id;`,solution:`CREATE TABLE konten (id INTEGER PRIMARY KEY, cent INTEGER NOT NULL CHECK (cent >= 0));
INSERT INTO konten VALUES (1, 1000), (2, 500);
BEGIN;
UPDATE konten SET cent = cent - 200 WHERE id = 1;
UPDATE konten SET cent = cent + 200 WHERE id = 2;
ROLLBACK;
SELECT id, cent FROM konten ORDER BY id; -- Prediction: 1000 and 500, because ROLLBACK discards both UPDATEs`,codeNote:`Run each snippet in a fresh SQLite database; all statements must use the same connection. The example contains no deliberate error.`},"constraints-and-foreign-keys":{title:`Rules in the Database`,body:`Constraints are rules that the database checks on every change. NOT NULL requires an existing value, UNIQUE prevents duplicate existing values and CHECK tests a condition. Because CHECK does not automatically fail on NULL, required values need NOT NULL as well. A foreign key points to a key in another table. In SQLite, you turn on its checking explicitly per connection with PRAGMA foreign_keys = ON, outside a running transaction. Such rules protect the data even when several applications write to it.`,why:`Data rules prevent invalid stock levels and references to records that do not exist.`,task:`Read all rules as a contract and predict which four inputs the database would reject, and by which rule: name = NULL, a second Paper, kategorie_id 99, bestand -1. Then check why CHECK alone is not enough for required values.`,explanation:`NOT NULL requires a name, UNIQUE does not allow a second Paper, CHECK bestand >= 0 rejects -1, and the foreign key requires a category that really exists; 99 does not. The row with id 11 meets all rules and appears next to id 10 in the result. CHECK does not kick in on NULL automatically, so NOT NULL belongs with it. You turn on foreign key checking with PRAGMA per connection, outside a running transaction.`,question:`When must PRAGMA foreign_keys = ON be taken into account?`,choices:[`For every new connection, outside a running transaction`,`Only once when installing SQLite`,`Only right after each query's COMMIT`],feedback:`The setting belongs to the connection and cannot be switched in the middle of a transaction.`,code:`PRAGMA foreign_keys = ON;
CREATE TABLE kategorien (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie_id INTEGER NOT NULL REFERENCES kategorien(id), bestand INTEGER NOT NULL CHECK (bestand >= 0));
INSERT INTO kategorien VALUES (1, 'Paper');
INSERT INTO artikel VALUES (10, 1, 5);
SELECT id, bestand FROM artikel;`,starter:`PRAGMA foreign_keys = ON;
CREATE TABLE kategorien (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie_id INTEGER NOT NULL REFERENCES kategorien(id), bestand INTEGER NOT NULL CHECK (bestand >= 0));
INSERT INTO kategorien VALUES (1, 'Paper');
INSERT INTO artikel VALUES (10, 1, 5);
SELECT id, bestand FROM artikel;`,solution:`PRAGMA foreign_keys = ON;
CREATE TABLE kategorien (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie_id INTEGER NOT NULL REFERENCES kategorien(id), bestand INTEGER NOT NULL CHECK (bestand >= 0));
INSERT INTO kategorien VALUES (1, 'Paper');
INSERT INTO artikel VALUES (10, 1, 5);
-- Rejected would be: name NULL (NOT NULL), second Paper (UNIQUE), kategorie_id 99 (foreign key), bestand -1 (CHECK).
INSERT INTO artikel VALUES (11, 1, 0);
SELECT id, bestand FROM artikel; -- Prediction: 2 rows – (10, 5) and (11, 0)`,codeNote:`Run each snippet in a fresh SQLite database. Run PRAGMA before BEGIN; foreign key checking applies per connection.`},"bound-parameters":{title:`Passing Values as Parameters`,body:`An application should pass inputs to SQLite as bound parameters. In the SQL text, a placeholder like :name stands in for the value; the database driver binds the actual value separately before execution. The value is thereby not interpreted as SQL code. This prevents SQL injection at this value position. A placeholder is not an ordinary SQL variable and does not replace table or column names. In SQLite, unbound parameters count as NULL. The example is valid SQLite SQL, but for a matching search result it needs a binding from your tool.`,why:`Parameters keep data and SQL structure separate and allow safe, reusable queries.`,task:`Explain what the placeholder :name means in the SQL text, which value has to be bound, and why the input is not executed as code. Predict what comes out without a binding.`,explanation:`The SQL text contains only the placeholder :name; the tool binds the value separately from the code before execution, so the input is never interpreted as SQL – this prevents SQL injection at this position. Without a binding, SQLite treats the parameter as NULL, and a comparison with NULL returns no row. A placeholder replaces only a data value, not table names, column names or keywords; such identifiers need separately controlled, allowed SQL structure.`,question:`What can a bound parameter replace?`,choices:[`Any SQL keyword`,`A data value`,`A table name`],feedback:`Parameters supply values. Dynamic identifiers need separately controlled, allowed SQL structure.`,code:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
SELECT id, name FROM personen WHERE name = :name;`,starter:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
SELECT id, name FROM personen WHERE name = :name;`,solution:`CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin');
SELECT id, name FROM personen WHERE name = :name; -- Prediction: without a binding :name counts as NULL → no row; with :name = 'Ada', Ada appears`,codeNote:`Run each snippet in a fresh SQLite database. Run CREATE and INSERT first. Then prepare the SELECT through an SQLite API and bind :name to the text Ada. Without a binding, this comparison returns no rows.`},"sqlite-dialect-dates":{title:`Using SQLite Deliberately`,body:`SQL differs between database systems. SQLite runs as an embedded database library and needs no database server of its own. It has no storage class of its own for dates or truth values. You often store truth values as 0 and 1, and time values as an agreed text or number value. The built-in date functions help with calculations. A consistent ISO date format can be compared sensibly as text. Do not mix time zones or formats. When porting queries, check in particular the functions, type rules and version-dependent syntax of the target system.`,why:`Deliberate format and dialect decisions prevent surprises when storing and moving data.`,task:`Read the query: which row is active, which follow-up date does date calculate, and why does the second row not appear? Predict the result date and check the spelling of the format.`,explanation:`WHERE aktiv = 1 keeps only Practice, so the result contains one row; Pause drops out. date reads the calendar text YYYY-MM-DD and adds seven days: 2026-03-10 becomes 2026-03-17. With '+14 days' you would land on 2026-03-24. Because SQLite has no date type of its own, everything depends on the agreed format – do not mix time zones or spellings, and when porting, check whether the target systems know the same functions.`,question:`Which statement fits SQLite?`,choices:[`Every SQLite function exists identically in every SQL system.`,`SQLite always needs a separate database server.`,`Dates and truth values need deliberately chosen storage formats.`],feedback:`SQLite stores these details through other storage classes; format and business rules have to fit together.`,code:`WITH termine(titel, datum, aktiv) AS (
  VALUES ('Practice', '2026-03-10', 1), ('Pause', '2026-03-12', 0)
)
SELECT titel, date(datum, '+7 days') AS folgetermin
FROM termine WHERE aktiv = 1 ORDER BY datum, titel;`,starter:`WITH termine(titel, datum, aktiv) AS (
  VALUES ('Practice', '2026-03-10', 1), ('Pause', '2026-03-12', 0)
)
SELECT titel, date(datum, '+7 days') AS folgetermin
FROM termine WHERE aktiv = 1 ORDER BY datum, titel;`,solution:`WITH termine(titel, datum, aktiv) AS (
  VALUES ('Practice', '2026-03-10', 1), ('Pause', '2026-03-12', 0)
)
SELECT titel, date(datum, '+7 days') AS folgetermin
FROM termine WHERE aktiv = 1 ORDER BY datum, titel; -- Prediction: Practice with 2026-03-17, Pause drops out`,codeNote:`Standalone SQLite query without an existing table; runs in any fresh database. The date values are pure calendar dates in the format YYYY-MM-DD, without time of day or time zone.`},"indexes-for-lookups":{title:`Targeted Access with Indexes`,body:`An index is an additional search structure over selected columns. It can make matching rows quicker to find without checking every table row. In return, it needs storage space and must be maintained on changes. A composite index orders by several columns; the column order matters for which search conditions can use it. The planner decides whether an index is worthwhile. On tiny tables, a full scan can be cheaper. So create indexes for real query patterns and verify their benefit with representative data.`,why:`Suitable indexes can speed up frequent searches without changing the business query.`,task:`Which columns does the index cover, which condition of the query can it support with that, and does it change the result? Predict which rows the WHERE condition lets through, and name the costs the index causes.`,explanation:`The composite index orders the rows by kategorie and then preis_cent. The condition requires kategorie = Paper and preis_cent < 400, so SQLite can search in the index instead of checking all three rows; the result is id 1 with 250, since Pens and the 500 drop out. An index never changes the result, only the access path – and costs storage as well as maintenance on changes. On three rows a full scan is cheap anyway, so the plan counts, not the syntax.`,question:`What costs does an additional index cause?`,choices:[`Storage space and maintenance on data changes`,`It deletes duplicate rows automatically.`,`It makes every query guaranteed slower.`],feedback:`Indexes are a trade-off between faster access and additional storage and write effort.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Paper', 250), (2, 'Paper', 500), (3, 'Pens', 150);
CREATE INDEX artikel_kategorie_preis ON artikel(kategorie, preis_cent);
SELECT id, preis_cent FROM artikel
WHERE kategorie = 'Paper' AND preis_cent < 400 ORDER BY preis_cent, id;`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Paper', 250), (2, 'Paper', 500), (3, 'Pens', 150);
CREATE INDEX artikel_kategorie_preis ON artikel(kategorie, preis_cent);
SELECT id, preis_cent FROM artikel
WHERE kategorie = 'Paper' AND preis_cent < 400 ORDER BY preis_cent, id;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, kategorie TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Paper', 250), (2, 'Paper', 500), (3, 'Pens', 150);
CREATE INDEX artikel_kategorie_preis ON artikel(kategorie, preis_cent);
SELECT id, preis_cent FROM artikel
WHERE kategorie = 'Paper' AND preis_cent < 400 ORDER BY preis_cent, id; -- Prediction: only id 1 with 250; the result stays the same without the index`,codeNote:`Run each snippet in a fresh SQLite database. Three rows show only the syntax, not a measurable speed gain.`},"explain-query-plan":{title:`Reading the Execution Plan`,body:`EXPLAIN QUERY PLAN shows the planned access of an SQLite query. SEARCH points to a targeted lookup, SCAN to a pass over the data; a SCAN can also pass over an index. Further hints may mention an additional sorting structure. The plan explains no measured runtime and does not run the actual SELECT query as a result query. Its exact presentation can change between SQLite versions. So compare access strategies rather than complete text output, and also measure important queries with realistic data volumes and the same data distribution.`,why:`A plan shows whether a presumed optimization is taken into account in the actual access.`,task:`Read the plan line and predict whether SEARCH with the index or a SCAN appears. Optionally: add the same search on name without a matching index, compare both plan lines and say what the plan does not prove.`,explanation:`EXPLAIN QUERY PLAN describes the planned access, not the results and no measured time. For preis_cent, SQLite finds the matching index and chooses SEARCH instead of SCAN; for name without an index, a pass over the table remains. The exact wording can differ between SQLite versions, so compare strategies rather than complete texts. Also measure important queries with realistic data volumes, because the plan is the planner's estimate and not a timing.`,question:`What does EXPLAIN QUERY PLAN return?`,choices:[`A binding runtime in milliseconds`,`The planned access strategy`,`Always the normal result rows`],feedback:`The plan describes accesses. Runtimes require separate measurements.`,code:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Notebook', 250), (2, 'Pen', 150);
CREATE INDEX artikel_preis ON artikel(preis_cent);
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE preis_cent = 250;`,starter:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Notebook', 250), (2, 'Pen', 150);
CREATE INDEX artikel_preis ON artikel(preis_cent);
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE preis_cent = 250;`,solution:`CREATE TABLE artikel (id INTEGER PRIMARY KEY, name TEXT, preis_cent INTEGER);
INSERT INTO artikel VALUES (1, 'Notebook', 250), (2, 'Pen', 150);
CREATE INDEX artikel_preis ON artikel(preis_cent);
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE preis_cent = 250; -- Prediction: SEARCH using the index artikel_preis instead of a full SCAN
EXPLAIN QUERY PLAN
SELECT id FROM artikel WHERE name = 'Notebook'; -- Prediction: SCAN artikel, because name has no index`,codeNote:`Run each snippet in a fresh SQLite database. Plan text and index choice can differ depending on version and data.`},"review-ai-sql-change":{title:`Reviewing an AI Change`,body:`A plausibly worded AI change can silently alter the meaning of a query. First check the business requirement, then look for a small counterexample. Here, all people should appear, even without an order. A suggested switch from LEFT JOIN to JOIN removes exactly those people. Also compare duplicates, NULL values, grouping and filter positions. The claim that a change is faster replaces neither a plan nor a measurement. Accept a change only when the expected results still hold for important edge cases.`,why:`Small counterexamples make semantic errors in automatically generated SQL changes visible.`,task:`Audit the AI diff against the requirement to show both people with their order count, Lin with 0: which result does the suggestion return and where does it break the requirement? Then write the corrected query.`,explanation:`The suggestion with INNER JOIN makes Lin disappear because no order matches her, and COUNT(*) counts at least the one joined row per person. LEFT JOIN keeps both people, and COUNT(b.id) skips the NULL value from the right side: Ada gets 2, Lin 0. The grouping by p.id and p.name stays the same. Check AI changes against a counterexample – here the person without an order – and not only against the main set; the claim that a variant is faster replaces a plan and a measurement.`,question:`Which edge case exposes the switch from LEFT JOIN to JOIN?`,choices:[`A person with exactly one order`,`Two prices of different amounts`,`A person without an order`],feedback:`Without a matching order, the person disappears in an INNER JOIN but is kept in a LEFT JOIN.`,code:`WITH personen(id, name) AS (VALUES (1, 'Ada'), (2, 'Lin')),
     bestellungen(id, person_id) AS (VALUES (10, 1), (11, 1))
SELECT p.id, p.name, COUNT(b.id) AS anzahl
FROM personen AS p LEFT JOIN bestellungen AS b ON b.person_id = p.id
GROUP BY p.id, p.name ORDER BY p.id;`,starter:`WITH personen(id, name) AS (VALUES (1, 'Ada'), (2, 'Lin')),
     bestellungen(id, person_id) AS (VALUES (10, 1), (11, 1))
SELECT p.id, p.name, COUNT(*) AS anzahl
FROM personen AS p JOIN bestellungen AS b ON b.person_id = p.id
GROUP BY p.id, p.name ORDER BY p.id;`,solution:`WITH personen(id, name) AS (VALUES (1, 'Ada'), (2, 'Lin')),
     bestellungen(id, person_id) AS (VALUES (10, 1), (11, 1))
-- The AI suggestion with INNER JOIN and COUNT(*) would leave Lin out entirely and count Ada as 2.
SELECT p.id, p.name, COUNT(b.id) AS anzahl
FROM personen AS p LEFT JOIN bestellungen AS b ON b.person_id = p.id
GROUP BY p.id, p.name ORDER BY p.id; -- Prediction: Ada 2, Lin 0`,codeNote:`Standalone SQLite queries without existing tables. The starter contains a business-wise wrong but runnable AI change.`},"refactor-query-with-cte":{title:`Refactoring: Restructuring a Query`,body:`Refactoring changes the structure of a query without changing its business result. A nested subquery can be expressed, for example, as a named CTE. Choose a name that describes the meaning of the intermediate result. Compare the same rows, columns, duplicates and NULL cases before and after the change. For an ordered comparison, both queries need a matching ORDER BY. A CTE guarantees neither faster execution nor a cached table. Readability and runtime are separate properties that you have to check each in its own way.`,why:`Well-named subqueries make later changes and business checks easier.`,task:`First note the result of both versions: which rows do they return and what value does summe have for Bonn? Then check as a diff whether only the structure changes and no business rule.`,explanation:`Both statements group the same three sales: Bonn gets 10 + 20 = 30, Kiel 15. The filter summe >= 25 keeps only Bonn, and ORDER BY places it first unambiguously. The CTE merely names the intermediate result differently; it creates neither a stored table nor a faster execution. What counts is the behavior: same rows, same duplicates, same NULL behavior – and for that you need an ORDER BY on both sides, otherwise you cannot compare the order.`,question:`What must be preserved in this refactoring?`,choices:[`The business result including duplicates and NULL behavior`,`The exact number of lines of code`,`The unchanged text of each execution plan`],feedback:`Refactoring preserves behavior. A different structure can still produce a different plan.`,code:`WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15))
SELECT stadt, summe FROM (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
) AS stadtumsatz
WHERE summe >= 25 ORDER BY stadt;`,starter:`WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15))
SELECT stadt, summe FROM (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
) AS stadtumsatz
WHERE summe >= 25 ORDER BY stadt;
WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15)),
stadtumsatz AS (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
)
SELECT stadt, summe FROM stadtumsatz
WHERE summe >= 25 ORDER BY stadt;`,solution:`WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15))
SELECT stadt, summe FROM (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
) AS stadtumsatz
WHERE summe >= 25 ORDER BY stadt; -- Prediction: exactly one row, Bonn with 30
WITH verkauf(stadt, betrag) AS (VALUES ('Bonn', 10), ('Bonn', 20), ('Kiel', 15)),
stadtumsatz AS (
  SELECT stadt, SUM(betrag) AS summe FROM verkauf GROUP BY stadt
)
SELECT stadt, summe FROM stadtumsatz
WHERE summe >= 25 ORDER BY stadt; -- Prediction: same result, just named differently`,codeNote:`Standalone SQLite queries without existing tables. The original query and the solution should both return only Bonn with 30.`},"window-running-total":{title:`Window Functions Without Collapsing`,body:`A window function calculates a value across several related rows but keeps the individual result rows. OVER describes this window. PARTITION BY separates, for example, accounts from each other, and ORDER BY orders the rows within a partition. An explicitly set ROWS frame can include all rows from the start up to the current row and thereby form a running total. Use a unique sort key when there are ties. The sorting inside OVER does not replace the outer ORDER BY for a guaranteed ordered overall output.`,why:`Running totals or rank numbers can be calculated without losing the original detail rows.`,task:`Follow the running total row by row and predict the balance of each row. Check which rows form the same partition, and name the balance of a fourth movement of 20 for account A.`,explanation:`PARTITION BY konto separates A from B. Within A, the frame adds from the start up to the current row: 100, then 100 - 30 = 70; B has only one row and stays 50. A fourth movement of 20 on A would give 90. Unlike GROUP BY, all detail rows keep their original values. The sorting in OVER only orders the window; the outer ORDER BY determines the output order.`,question:`What distinguishes this window function from GROUP BY?`,choices:[`It changes the stored rows.`,`It keeps every detail row in the result.`,`It needs no data values.`],feedback:`The window function adds calculated values to detail rows instead of collapsing them into one group row.`,code:`WITH bewegungen(id, konto, cent) AS (VALUES (1, 'A', 100), (2, 'A', -30), (3, 'B', 50))
SELECT id, konto, cent,
  SUM(cent) OVER (PARTITION BY konto ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS saldo
FROM bewegungen ORDER BY id;`,starter:`WITH bewegungen(id, konto, cent) AS (VALUES (1, 'A', 100), (2, 'A', -30), (3, 'B', 50))
SELECT id, konto, cent,
  SUM(cent) OVER (PARTITION BY konto ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS saldo
FROM bewegungen ORDER BY id;`,solution:`WITH bewegungen(id, konto, cent) AS (VALUES (1, 'A', 100), (2, 'A', -30), (3, 'B', 50))
SELECT id, konto, cent,
  SUM(cent) OVER (PARTITION BY konto ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS saldo
FROM bewegungen ORDER BY id; -- Prediction: balances 100, 70 and 50; a fourth A row with 20 would give 90`,codeNote:`Standalone query without an existing table, for SQLite version 3.25 or later. The identifiers determine a unique order here.`},"project-library-report":{title:`Final Project: Analyzing Loans`,body:`You build a report for a small library. Every person should appear, even without a loan. Only open loans are counted, those whose return date is missing. So join the people with their matching open loans and count their existing identifiers. Group by person identifier and name so that equal names do not collapse. Sort by count descending and, on a tie, by identifier. Check the cases of several open loans, only returned loans and no loan at all. This is how you connect business requirements with verifiable results.`,why:`A complete report connects data model, missing values, joins, grouping and verifiable results.`,task:`Compare the detail query and the report on the three edge cases – several open loans, only returned loans, no loan: which rows and which value per person do you predict? Explain why the filter sits in ON and not in WHERE.`,explanation:`The detail query returns four rows: Ada with the two open loans 10 and 11, Lin with the returned loan 12, and Mira with NULL on the right. The report restricts the right side in ON to open loans but still keeps every person. COUNT(a.id) counts real matches, so Ada 2, Lin 0, Mira 0 – a WHERE on rueckgabe would remove Lin entirely. GROUP BY p.id and p.name protects against people with the same name, and ORDER BY offene DESC, p.id ASC gives the order.`,question:`Why does rueckgabe IS NULL belong in the ON condition here?`,choices:[`So that returned loans are deleted`,`So that COUNT(a.id) always returns 0`,`So that people without an open loan are kept`],feedback:`ON restricts the matching right-hand rows. LEFT JOIN still keeps every person for the report.`,code:`PRAGMA foreign_keys = ON;
CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ausleihen (id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL REFERENCES personen(id), rueckgabe TEXT);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin'), (3, 'Mira');
INSERT INTO ausleihen VALUES (10, 1, NULL), (11, 1, NULL), (12, 2, '2026-03-01');
SELECT p.id, p.name, COUNT(a.id) AS offene FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id AND a.rueckgabe IS NULL
GROUP BY p.id, p.name ORDER BY offene DESC, p.id ASC;`,starter:`PRAGMA foreign_keys = ON;
CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ausleihen (id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL REFERENCES personen(id), rueckgabe TEXT);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin'), (3, 'Mira');
INSERT INTO ausleihen VALUES (10, 1, NULL), (11, 1, NULL), (12, 2, '2026-03-01');
SELECT p.id, p.name, a.id AS ausleihe FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id ORDER BY p.id, a.id;
SELECT p.id, p.name, COUNT(a.id) AS offene FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id AND a.rueckgabe IS NULL
GROUP BY p.id, p.name ORDER BY offene DESC, p.id ASC;`,solution:`PRAGMA foreign_keys = ON;
CREATE TABLE personen (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ausleihen (id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL REFERENCES personen(id), rueckgabe TEXT);
INSERT INTO personen VALUES (1, 'Ada'), (2, 'Lin'), (3, 'Mira');
INSERT INTO ausleihen VALUES (10, 1, NULL), (11, 1, NULL), (12, 2, '2026-03-01');
SELECT p.id, p.name, a.id AS ausleihe FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id ORDER BY p.id, a.id; -- Prediction: 4 rows, Mira with NULL on the right
SELECT p.id, p.name, COUNT(a.id) AS offene FROM personen AS p
LEFT JOIN ausleihen AS a ON a.person_id = p.id AND a.rueckgabe IS NULL
GROUP BY p.id, p.name ORDER BY offene DESC, p.id ASC; -- Prediction: Ada 2, Lin 0, Mira 0`,codeNote:`Run each complete snippet in a fresh SQLite database. Expected final report: Ada 2, Lin 0, Mira 0.`}},T={JavaScript:t,TypeScript:i,Python:s,Java:u,Rust:p,"C#":g,Go:y,SQL:S};export{T as englishCurriculum};