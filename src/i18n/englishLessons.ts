import { createChunkStore } from '../curriculum';
import type { LanguageTexts } from './curriculum/types';

/** English lesson overlays, one chunk per programming language, so the German default path never
 *  downloads them and English only downloads the active language. */
export const englishLessons = createChunkStore<LanguageTexts>({
  JavaScript: () => import('./curriculum/en/javascript'),
  TypeScript: () => import('./curriculum/en/typescript'),
  Python: () => import('./curriculum/en/python'),
  Java: () => import('./curriculum/en/java'),
  Rust: () => import('./curriculum/en/rust'),
  'C#': () => import('./curriculum/en/csharp'),
  Go: () => import('./curriculum/en/go'),
  SQL: () => import('./curriculum/en/sql'),
});
