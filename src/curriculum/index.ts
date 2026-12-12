import { javascriptTracks } from './javascript';
import { typescriptTracks } from './typescript';
import { pythonTracks } from './python';
import { javaTracks } from './java';
import { rustTracks } from './rust';
import { csharpTracks } from './csharp';
import { goTracks } from './go';
import { sqlTracks } from './sql';
import type { LearningTrack } from './types';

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

// Old positional completion keys cannot prove mastery of the new lessons.
// Retain them in storage, but count only the new stable identities.
export function lessonKey(language: string, id: string) {
  return `${language}:v2:${id}`;
}

export function findSavedLesson(key: string) {
  for (const [language, tracks] of Object.entries(curricula)) {
    for (const [trackIndex, track] of tracks.entries()) {
      for (const [index, lesson] of track.lessons.entries()) {
        if (lessonKey(language, lesson.id) === key) return { language, trackIndex, index, lesson };
      }
    }
  }
  return undefined;
}
