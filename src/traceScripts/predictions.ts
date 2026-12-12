/**
 * Expected output of lesson.code for the first five track-0 lessons per language,
 * keyed `${language}:${lessonId}`. The first entry is shown after checking; further
 * entries are accepted alternatives (e.g. a decimal comma from a German .NET culture).
 * `en` is only given where the English lesson code prints something else.
 */
type Prediction = { de: string[]; en?: string[] };

const predictions: Record<string, Prediction> = {
  'JavaScript:variables-output': { de: ['Ada'] },
  'JavaScript:number-values': { de: ['-2.5'] },
  'JavaScript:text-values': { de: ['Hallo Ada'], en: ['Hello Ada'] },
  'JavaScript:mutable-state': { de: ['offen\nfertig'], en: ['open\ndone'] },
  'JavaScript:arithmetic': { de: ['12'] },

  'TypeScript:name-ausgeben': { de: ['Ada'] },
  'TypeScript:zahlen-speichern': { de: ['3\n2.5'] },
  'TypeScript:texte-verbinden': { de: ['Hallo Ada'], en: ['Hello Ada'] },
  'TypeScript:werte-mit-let-aendern': { de: ['offen\nfertig'], en: ['open\ndone'] },
  'TypeScript:erste-typannotation': { de: ['19'] },

  'Python:names-and-output': { de: ['Ada'] },
  'Python:numeric-values': { de: ['3\n2.5'] },
  'Python:text-values': { de: ['Hallo Ada'], en: ['Hello Ada'] },
  'Python:reassignment': { de: ['offen\nfertig'], en: ['open\ndone'] },
  'Python:arithmetic': { de: ['12'] },

  'Java:variable-output': { de: ['Ada'] },
  'Java:integer-values': { de: ['5\n3'] },
  'Java:double-values': { de: ['1.75\n62.5'] },
  'Java:string-text': { de: ['Hallo Ada\n9'], en: ['Hello Ada\n9'] },
  'Java:reassign-values': { de: ['3\n8'] },

  'C#:variables-output': { de: ['Ada'] },
  'C#:whole-and-decimal-numbers': { de: ['3\n12.50', '3\n12,50'] },
  'C#:text-values': { de: ['Hallo Ada'], en: ['Hello Ada'] },
  'C#:reassign-values': { de: ['2\n1'] },
  'C#:arithmetic': { de: ['7.50', '7,50'] },

  'Go:go-first-program': { de: ['Ada'] },
  'Go:go-numbers-text': { de: ['30 12.5 Ada'] },
  'Go:go-declaration-reassignment': { de: ['7 hallo'], en: ['7 hello'] },
  'Go:go-arithmetic': { de: ['12'] },
  'Go:go-comparisons': { de: ['true'] },

  'Rust:variable-ausgeben': { de: ['Ada'] },
  'Rust:zahlen-speichern': { de: ['4 Bücher, 21.5 Grad'], en: ['4 books, 21.5 degrees'] },
  'Rust:text-speichern': { de: ['Guten Morgen\nKöln'], en: ['Good morning\nCologne'] },
  'Rust:werte-veraendern': { de: ['0\n10'] },
  'Rust:einfach-rechnen': { de: ['22'] },

  'SQL:select-first-value': { de: ['Ada'] },
  'SQL:select-integer': { de: ['12'] },
  'SQL:arithmetic-expressions': { de: ['20'] },
  'SQL:text-literals': { de: ["Ada's Notiz"], en: ["Ada's note"] },
  'SQL:column-alias': { de: ['3'] },
};

/** Accepted answers for this lesson, or undefined when the lesson has no prediction step. */
export function predictionFor(language: string, lessonId: string, locale: string): string[] | undefined {
  const entry = predictions[`${language}:${lessonId}`];
  if (!entry) return undefined;
  return locale === 'en' && entry.en ? entry.en : entry.de;
}

/** Lenient comparison: case, quotes, commas between lines and extra whitespace do not matter. */
const normalize = (text: string) => text.toLowerCase().replace(/['"`]/g, '').replace(/,\s+/g, ' ').replace(/\s+/g, ' ').trim();

export function matchesPrediction(guess: string, accepted: string[]) {
  const value = normalize(guess);
  return value !== '' && accepted.some(answer => normalize(answer) === value);
}
