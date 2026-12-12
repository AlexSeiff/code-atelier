import type { TraceScriptText } from './types';

/**
 * English overlay for src/traceScripts/data.ts. Same keys and step order;
 * state/output/focus are only given where the English lesson code uses other names.
 */
export const englishTraceScripts: Record<string, TraceScriptText> = {
  'JavaScript:for-loop': {
    title: 'The loop, one round at a time',
    steps: [
      { state: "names = ['Ada', 'Grace']", caption: 'The list names is created with two entries.' },
      { caption: 'The loop starts with i = 0. The condition i < names.length is true.' },
      { state: "names[0] = 'Ada'", caption: 'The body reads names[0] and prints Ada.' },
      { caption: 'i grows by 1. The condition is still true.' },
      { state: "names[1] = 'Grace'", caption: 'The same body runs again, now with names[1].' },
      { focus: 'i < names.length', caption: 'At i = 2 the condition is false. The loop ends.' },
      { state: 'loop finished', caption: 'Execution continues after the closing brace.' },
    ],
  },
  'TypeScript:liste-durchlaufen': {
    title: 'The sum grows round by round',
    steps: [
      { state: 'amounts = [2, 4, 1] · sum = 0', caption: 'sum starts at 0 before the loop begins.' },
      { state: 'amount = 2', caption: 'First round: amount takes the first entry.' },
      { state: 'sum = 0 + 2 = 2', caption: 'The body adds amount to sum.' },
      { state: 'amount = 4', caption: 'Second round: amount takes the next entry.' },
      { state: 'sum = 2 + 4 = 6', caption: 'sum keeps its old value and keeps growing.' },
      { state: 'amount = 1', caption: 'Third and last round.' },
      { state: 'sum = 6 + 1 = 7', caption: 'No entries are left. The loop ends.' },
      { state: 'sum = 7', caption: 'sum is printed only after the loop.' },
    ],
  },
  'Python:for-loops': {
    title: 'The loop, one round at a time',
    steps: [
      { caption: 'The list names is created with two entries.' },
      { caption: 'First round: name takes the first entry.' },
      { state: "'Hello ' + 'Ada'", output: 'Hello Ada', caption: 'The indented body prints the greeting.' },
      { caption: 'Second round: name takes the next entry.' },
      { state: "'Hello ' + 'Lina'", output: 'Hello Ada\nHello Lina', caption: 'The same body runs with the new value.' },
      { state: 'no entries left', output: 'Hello Ada\nHello Lina', caption: 'The list is done. The loop ends.' },
    ],
  },
  'Java:loops': {
    title: 'The sum grows round by round',
    steps: [
      { caption: 'summe starts at 0 before the loop begins.' },
      { caption: 'First round: menge takes the first entry.' },
      { caption: 'The body adds menge to summe.' },
      { caption: 'Second round: menge takes the next entry.' },
      { caption: 'summe keeps its old value and keeps growing.' },
      { caption: 'Third and last round.' },
      { caption: 'No entries are left. The loop ends.' },
      { caption: 'summe is printed only after the loop.' },
    ],
  },
  'C#:foreach': {
    title: 'The loop, one round at a time',
    steps: [
      { caption: 'The array names is created with two entries.' },
      { caption: 'First round: name takes the first entry.' },
      { state: '$"Hello {name}!" → Hello Ada!', output: 'Hello Ada!', caption: 'The body inserts name into the text and prints it.' },
      { caption: 'Second round: name takes the next entry.' },
      { state: '$"Hello {name}!" → Hello Sam!', output: 'Hello Ada!\nHello Sam!', caption: 'The same body runs with the new value.' },
      { state: 'no entries left', output: 'Hello Ada!\nHello Sam!', caption: 'The array is done. The loop ends.' },
    ],
  },
  'Go:go-for-loop': {
    title: 'The loop, one round at a time',
    steps: [
      { caption: 'The slice preise is created with three entries.' },
      { caption: 'The loop starts with i = 0. The condition is true.' },
      { caption: 'The body prints preise[0].' },
      { caption: 'i++ increases i by 1. The condition is still true.' },
      { caption: 'The same body runs with the next index.' },
      { caption: 'i is now 2. One round is left.' },
      { caption: 'The last entry is printed.' },
      { caption: 'At i = 3 the condition is false. The loop ends.' },
    ],
  },
  'Rust:for-wiederholen': {
    title: 'The loop, one round at a time',
    steps: [
      { state: 'names = ["Ada", "Mira", "Sam"]', caption: 'The array names is created with three entries.' },
      { caption: 'First round: name takes the first entry.' },
      { state: 'Hello {} ← "Ada"', output: 'Hello Ada', caption: 'println! puts name where {} stands.' },
      { caption: 'Second round: name takes the next entry.' },
      { state: 'Hello {} ← "Mira"', output: 'Hello Ada\nHello Mira', caption: 'The same body runs with the new value.' },
      { caption: 'Third and last round.' },
      { state: 'Hello {} ← "Sam"', output: 'Hello Ada\nHello Mira\nHello Sam', caption: 'No entries are left.' },
      { state: 'loop finished', output: 'Hello Ada\nHello Mira\nHello Sam', caption: 'The loop ends at the closing brace.' },
    ],
  },

  'JavaScript:else-alternative': {
    title: 'Which branch runs?',
    steps: [
      { state: 'age = 18', caption: 'age gets the value 18.' },
      { focus: 'age >= 18', caption: 'The condition is true, so the if branch is taken.' },
      { state: 'if branch runs', output: 'Adult', caption: 'Only the chosen branch runs. The else branch is skipped.' },
      { state: 'else branch skipped', output: 'Adult', caption: 'Execution continues below the closing brace.' },
    ],
  },
  'TypeScript:mit-if-entscheiden': {
    title: 'Which branch runs?',
    steps: [
      { state: 'seats = 2', caption: 'seats gets the value 2.' },
      { focus: 'seats > 0', caption: 'The condition is true, so the if branch is taken.' },
      { state: 'if branch runs', output: 'Seat available', caption: 'Only the chosen branch runs. The else branch is skipped.' },
      { state: 'else branch skipped', output: 'Seat available', caption: 'Execution continues below the closing brace.' },
    ],
  },
  'Python:conditional-else': {
    title: 'Which branch runs?',
    steps: [
      { caption: 'stock gets the value 0.' },
      { caption: 'The condition is false. The indented if block is skipped.' },
      { state: 'else applies', caption: 'Because if did not match, Python jumps to else.' },
      { state: 'else branch runs', output: 'Sold out', caption: 'Only the else branch prints something.' },
    ],
  },
  'Java:else-alternative': {
    title: 'Which branch runs?',
    steps: [
      { caption: 'plaetze gets the value 2.' },
      { caption: 'The condition is true, so the if branch is taken.' },
      { state: 'if branch runs', output: 'Registration possible', caption: 'Only the chosen branch runs. The else branch is skipped.' },
      { state: 'else branch skipped', output: 'Registration possible', caption: 'Execution continues below the closing brace.' },
    ],
  },
  'C#:conditional-else': {
    title: 'Which branch runs?',
    steps: [
      { caption: 'seats gets the value 0.' },
      { caption: 'The condition is false. The if block is skipped.' },
      { state: 'else applies', caption: 'Because if did not match, execution continues at else.' },
      { state: 'else branch runs', output: 'Fully booked.', caption: 'Only the else branch prints something.' },
    ],
  },
  'Go:go-if-else': {
    title: 'Which branch runs?',
    steps: [
      { caption: 'punkte gets the value 49.' },
      { caption: 'The condition is false. The if block is skipped.' },
      { state: 'else applies', caption: 'Because if did not match, execution continues at else.' },
      { state: 'else branch runs', output: 'Keep practicing', caption: 'Only the else branch prints something.' },
    ],
  },
  'Rust:alternative-else': {
    title: 'Which branch runs?',
    steps: [
      { state: 'seats = 0', caption: 'seats gets the value 0.' },
      { focus: 'seats > 0', caption: 'The condition is false. The if block is skipped.' },
      { state: 'else applies', caption: 'Because if did not match, execution continues at else.' },
      { state: 'else branch runs', output: 'Fully booked', caption: 'Only the else branch prints something.' },
    ],
  },

  'JavaScript:parameters-return': {
    title: 'Argument → parameter → return',
    steps: [
      { state: 'double is defined', caption: 'The function is only defined. Its body does not run yet.' },
      { focus: 'double(4)', state: 'Argument: 4', caption: 'The call passes the argument 4.' },
      { focus: 'number', state: 'Parameter number = 4', caption: 'The parameter number takes the value 4.' },
      { focus: 'return number * 2', state: '4 * 2 = 8 → returns 8', caption: 'return sends 8 back to the call site.' },
      { focus: 'const result', state: 'result = 8', caption: 'The return value is stored in result.' },
      { state: 'result = 8', caption: 'console.log shows the stored value.' },
    ],
  },
  'TypeScript:parameter-und-rueckgabe': {
    title: 'Argument → parameter → return',
    steps: [
      { state: 'double is defined', caption: 'The function is only defined. Its body does not run yet.' },
      { focus: 'double(4)', state: 'Argument: 4', caption: 'The call passes the argument 4.' },
      { focus: 'value: number', state: 'Parameter value = 4', caption: 'The parameter value takes 4. The type number fits.' },
      { focus: 'return value * 2', state: '4 * 2 = 8 → returns 8', caption: 'return sends 8 back to the call site.' },
      { focus: 'const result', state: 'result = 8', caption: 'The return value is stored in result.' },
      { state: 'result = 8', caption: 'console.log shows the stored value.' },
    ],
  },
  'Python:parameters-and-return': {
    title: 'Argument → parameter → return',
    steps: [
      { state: 'double is defined', caption: 'def only defines the function. Its body does not run yet.' },
      { state: 'Argument: 4', caption: 'The call passes the argument 4.' },
      { caption: 'The parameter number takes the value 4.' },
      { state: '4 * 2 = 8 → returns 8', caption: 'return sends 8 back to the call site.' },
      { caption: 'The return value is stored in result.' },
      { caption: 'print shows the stored value.' },
    ],
  },
  'Java:parameters-return': {
    title: 'Argument → parameter → return',
    steps: [
      { state: 'verdoppeln is defined', caption: 'The method is only defined. Its body does not run yet.' },
      { state: 'Argument: 4', caption: 'The call passes the argument 4.' },
      { caption: 'The parameter zahl takes the value 4.' },
      { state: '4 * 2 = 8 → returns 8', caption: 'return sends 8 back to the call site.' },
      { caption: 'The return value is stored in ergebnis.' },
      { caption: 'println shows the stored value.' },
    ],
  },
  'C#:parameters-return-values': {
    title: 'Argument → parameter → return',
    steps: [
      { state: 'Arguments: 3, 4', caption: 'The call passes two arguments. The local function may be declared further down.' },
      { caption: 'The parameters take the values in the same order.' },
      { state: '3 + 4 = 7 → returns 7', caption: 'return sends 7 back to the call site.' },
      { caption: 'The return value is stored in total.' },
      { caption: 'WriteLine shows the stored value.' },
    ],
  },
  'Go:go-functions-2': {
    title: 'Argument → parameter → return',
    steps: [
      { state: 'main starts', caption: 'The program starts in main. brutto is only defined.' },
      { state: 'Argument: 100', caption: 'The call passes the argument 100.' },
      { caption: 'The parameter netto takes the value 100.' },
      { state: '100 * 1.19 = 119 → returns 119', caption: 'return sends 119 back to the call site.' },
      { caption: 'The return value now sits inside fmt.Println and is printed.' },
    ],
  },
  'Rust:parameter-rueckgabe': {
    title: 'Argument → parameter → return',
    steps: [
      { state: 'main starts', caption: 'The program starts in main. double is only defined.' },
      { focus: 'double(4)', state: 'Argument: 4', caption: 'The call passes the argument 4.' },
      { focus: 'number: i32', state: 'Parameter number = 4', caption: 'The parameter number takes the value 4.' },
      { focus: 'number * 2', state: '4 * 2 = 8 → returns 8', caption: 'The last expression without a semicolon is the return value.' },
      { focus: 'let result', state: 'result = 8', caption: 'The return value is stored in result.' },
      { state: 'result = 8', caption: 'println! shows the stored value.' },
    ],
  },

  'SQL:where-equality': {
    title: 'In which order does SQL evaluate?',
    steps: [
      { state: 'aufgaben (titel, status) – empty', caption: 'CREATE TABLE creates the empty table.' },
      { state: 'Reading/open · Practice/done · Planning/open', caption: 'INSERT adds three rows.' },
      { state: 'Reading/open · Practice/done · Planning/open', caption: 'First the database reads FROM: every row of aufgaben.' },
      { focus: "WHERE status = 'open'", state: 'Reading/open · Planning/open', caption: 'WHERE keeps only rows whose status equals open. Practice drops out.' },
      { state: 'titel: Reading · Planning', output: 'titel\nReading\nPlanning', caption: 'Only now does SELECT pick the column titel, even though SELECT comes first.' },
    ],
  },
  'SQL:order-results': {
    title: 'In which order does SQL evaluate?',
    steps: [
      { caption: 'INSERT adds three rows, in this order.' },
      { caption: 'FROM reads every row of punkte. No order is guaranteed.' },
      { state: 'Columns: name, wert', caption: 'SELECT fixes the columns of the result.' },
      { caption: 'ORDER BY sorts by wert descending first. Lin and Mira both have 8.' },
      { caption: 'On a tie, name ascending decides: Lin before Mira.' },
    ],
  },
  'SQL:limit-results': {
    title: 'In which order does SQL evaluate?',
    steps: [
      { caption: 'INSERT adds three rows.' },
      { caption: 'FROM reads every row of punkte.' },
      { state: 'Columns: name, wert', caption: 'SELECT fixes the columns of the result.' },
      { caption: 'ORDER BY sorts by wert descending.' },
      { caption: 'LIMIT comes last and keeps the first two sorted rows.' },
    ],
  },
};
