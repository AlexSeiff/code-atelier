import { javascriptTracks } from './javascript';
import { typescriptTracks } from './typescript';
import { pythonTracks } from './python';
import { javaTracks } from './java';
import { rustTracks } from './rust';
import { csharpTracks } from './csharp';
import { goTracks } from './go';
import { sqlTracks } from './sql';
import type { LearningTrack } from './types';

/** Every German curriculum at once, for tests and scripts. The app loads them one by one
 *  through `germanCurricula` in ./index; importing this file from src would bundle all of them. */
export const curricula: Record<string, LearningTrack[]> = {
  JavaScript: javascriptTracks,
  TypeScript: typescriptTracks,
  Python: pythonTracks,
  Java: javaTracks,
  Rust: rustTracks,
  'C#': csharpTracks,
  Go: goTracks,
  SQL: sqlTracks,
};
