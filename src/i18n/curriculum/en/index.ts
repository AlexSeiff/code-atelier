import type { LanguageTexts } from '../types';
import * as javascript from './javascript';
import * as typescript from './typescript';
import * as python from './python';
import * as java from './java';
import * as rust from './rust';
import * as csharp from './csharp';
import * as go from './go';
import * as sql from './sql';

/** English lesson texts, keyed by language and then by the stable lesson id. */
export const englishCurriculum: Record<string, LanguageTexts> = {
  JavaScript: javascript,
  TypeScript: typescript,
  Python: python,
  Java: java,
  Rust: rust,
  'C#': csharp,
  Go: go,
  SQL: sql,
};
