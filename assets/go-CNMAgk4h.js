var e={foundations:{title:`Your first steps in Go`,level:`Getting started`,description:`From your first package to your own function: one new idea per lesson.`},core:{title:`Go types and data structures`,level:`Building up`,description:`Slices, maps, value copies, pointers, structs, methods and interfaces.`},runtime:{title:`Runtime, modules and concurrency`,level:`Advanced`,description:`Errors, packages, tests, resources, goroutines, context and HTTP APIs.`},professional:{title:`Reviewing and shipping professionally`,level:`In practice`,description:`Race conditions, AI reviews, refactoring, tooling and a capstone project.`}},t={"go-first-program":{title:`Your first Go program`,body:`A Go program begins with the keyword package and the name main. The line import "fmt" brings in a ready-made package for output. The code to run goes inside func main(). name := "Ada" creates a variable and stores the text Ada. fmt.Println(name) prints the stored value. package, import and func main are scaffolding here: they tell Go which file is a program, which tools it needs and where it starts. Println is already built and only needs to be called.`,why:`You quickly see where a Go program starts and which part produces the output.`,task:`Read the scaffolding from top to bottom: Which package starts the program, which line produces the output, and which text is printed? Optional: Replace only the text after name with your own name and predict the new output.`,explanation:`package main makes the file an executable program, import "fmt" provides the ready-made print function, and func main() marks the starting point. name := "Ada" stores the text in the variable name. fmt.Println(name) reads that value and prints it; the output is Ada, not the name of the variable. A different text after name only changes the stored value.`,question:`What does fmt.Println(name) print when name holds the text "Ada"?`,choices:[`Ada`,`name`,`fmt.Println`],feedback:`Println prints the stored value of the variable, not its identifier.`,code:`package main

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
}`,codeNote:`Two files in one package; go test ./... checks the contract. The query function stands in for a real server in local exercises.`}};export{t as lessons,e as tracks};