import type { ErrorExercise } from './data';

type ExerciseText = Pick<ErrorExercise, 'explanation' | 'hint'>;

/** English overlay keyed by exercise id. Compiler output and code stay as they are. */
export const englishErrorExercises: Record<string, ExerciseText> = {
  'JavaScript:reading-errors:1': {
    explanation: 'The declared name is preis with a lowercase p, but the code reads Preis. To JavaScript these are two different names, and Preis does not exist. Fix only the spelling where the value is read; the value stays the same.',
    hint: 'The message names the unknown identifier. Find the line that reads exactly that name.',
  },
  'JavaScript:missing-values:1': {
    explanation: 'The message points to line 3, but that line only reads. The undefined comes from line 2: the object has titel, the code reads title. A missing property yields undefined, and only the access to length fails.',
    hint: 'Line 3 is just where it blows up. Ask yourself where the undefined value comes from.',
  },
  'TypeScript:typfehler-lesen:1': {
    explanation: "nachschub is the text '5'. A number plus a text gives a text in JavaScript, and bestand, typed as number, cannot hold it. The intent is arithmetic, so nachschub has to be a number.",
    hint: 'Line 3 only reports the result. Check which operand there is a text and where it comes from.',
  },
  'TypeScript:optionale-eigenschaften:1': {
    explanation: 'spitzname is optional, so its type is string | undefined. Line 3 still calls toUpperCase on it directly. The question mark in the type is intended; handle the missing case where you read the value, for example with ??.',
    hint: 'The question mark in the type is on purpose. Find the line that assumes the value is always there.',
  },
  'Python:names-and-output:1': {
    explanation: 'The code binds gruss but reads Gruss. Python is case-sensitive, and it even suggests the matching name. Fix only the print call.',
    hint: 'Read the last line of the traceback first: which name is missing, and where is it read?',
  },
  'Python:conditional-if:1': {
    explanation: 'After the colon, Python expects an indented block. Line 3 starts at the left margin, so it does not belong to the if. Indent it by four spaces; line 4 stays at the margin because it should always run.',
    hint: 'The if line itself is fine. Which line should belong to the block, and how does Python tell?',
  },
  'Java:variable-output:1': {
    explanation: 'Java’s text type is String with a capital S. There is no type called string, so Java cannot find the symbol. Line 1 shows the correct spelling.',
    hint: 'symbol: class string tells you Java is looking for a type. Compare the type names on every line.',
  },
  'Java:integer-values:1': {
    explanation: 'hefte is declared as int but receives the text "3". Java does not silently turn text into a number. Drop the quotes and 3 is a whole number.',
    hint: 'Look for a value that does not match its type. Watch the quotation marks.',
  },
  'Rust:ownership-weitergeben:1': {
    explanation: 'Line 3 moves the String into archiv; that move is intended. After it, original may no longer be read, yet line 4 does. Print the value through its new owner, archiv.',
    hint: 'The move on line 3 is on purpose. Find the line that still uses the old name afterwards.',
  },
  'Rust:veraenderbar-ausleihen:1': {
    explanation: 'The call on line 7 is correct: betonen needs a mutable borrow. But only a variable declared with mut can be borrowed mutably. So the cause is the declaration on line 6, and the help section shows exactly that fix.',
    hint: 'Rust reports the borrow but suggests the fix somewhere else. Read the help section.',
  },
  'C#:variables-output:1': {
    explanation: 'In C#, a semicolon ends every statement. It is missing at the end of line 2, so the compiler reports line 2, column 32: right after name.',
    hint: '(2,32) means line 2, column 32. What do lines 1 and 3 end with that line 2 does not?',
  },
  'C#:nullable-values:1': {
    explanation: 'destination is null on purpose. Line 2 handles that correctly with ??, but line 4 reads Length without a check. With ?. and a fallback, the missing value stays visible without crashing.',
    hint: 'The null on line 1 is intended. Find the member access that does not expect null.',
  },
  'Go:go-compile-errors:1': {
    explanation: 'Both messages have the same cause: line 7 reads Name instead of name. That is why Name is undefined and name stays unused. Fix line 7 and both errors disappear.',
    hint: 'The first message is a consequence of the second. Check which line reads a name that does not exist.',
  },
  'Go:go-compile-errors:2': {
    explanation: 'Go does not allow unused imports. strings is imported but never used. The smallest fix is to delete line 5.',
    hint: 'Read the file and line in the message: main.go:5:2 points straight at the spot.',
  },
  'SQL:select-table-columns:1': {
    explanation: 'After the comma, SQLite expects another column but finds FROM. The message names the word where parsing fails; the cause is the extra comma at the end of line 3.',
    hint: '"near FROM" means something right before FROM does not fit. Look at the end of the previous line.',
  },
  'SQL:where-equality:1': {
    explanation: "Without quotes, SQL reads offen as a column name, and there is no such column. The intended value is the text 'offen', so it belongs in single quotes.",
    hint: 'SQLite takes offen for a column. Where does offen appear without quotes?',
  },
};

/** German is the source; English swaps in the overlay per exercise id. */
export function localizeExercises(exercises: ErrorExercise[], locale: string): ErrorExercise[] {
  if (locale !== 'en') return exercises;
  return exercises.map(exercise => ({ ...exercise, ...englishErrorExercises[exercise.id] }));
}
