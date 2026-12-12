var e={foundations:{title:`Your First Python Steps`,level:`Beginner`,description:`In 14 small steps, from a named value to your own function.`},core:{title:`Getting to Know Python's Tools`,level:`Deepen the basics`,description:`Fitting data structures, libraries, error handling and first functions you can check.`},runtime:{title:`Understanding the Runtime`,level:`Building up`,description:`Files, shared objects, lazy processing and controlled concurrency.`},professional:{title:`Evolving Code Reliably`,level:`Practice`,description:`Clear boundaries, reviewed changes and a small standalone final project.`}},t={"names-and-output":{title:`A Name for a Value`,body:`A variable gives a value a name. In the first line, the equals sign binds the name name to the text Ada. The double quotation marks mark the text; they are not part of its content. In the second line, Python reads the value of name. print is a built-in function: it outputs the value between its parentheses. If you run these two lines in Python, the final output is Ada, without quotation marks. The assignment alone shows nothing yet.`,why:`Named values make information reusable, instead of typing the same text everywhere.`,task:`Trace both lines: What value does name have when print is called, and what appears in the output? Write down your prediction. Then optionally change the name to Lina and think about what changes.`,explanation:`The assignment binds the text Ada to the name name. print reads the value behind the name; the quotation marks only delimit the text in the program. That is why Ada appears without delimiters. With Lina you only change the bound value, not the print line.`,question:`What appears for print(name) when name contains the text Ada?`,choices:[`name`,`Ada`,`'Ada' with quotation marks`],feedback:`The bound value Ada is output, not the name name. The quotation marks belong to the notation in the code and do not appear in the output.`,code:`name = "Ada"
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
    main()  # start guard: do not run on test import`,codeNote:`Python 3. The complete starter and the solution write lesson-report.txt in the working folder and overwrite existing content. The input data is assumed to be already validated here.`}};export{t as lessons,e as tracks};