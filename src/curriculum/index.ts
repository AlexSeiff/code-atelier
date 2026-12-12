import { useSyncExternalStore } from 'react';
import { languageNames } from '../languages';
import { lessonIndex } from './lessonIndex';
import type { LearningTrack } from './types';

// Old positional completion keys cannot prove mastery of the new lessons.
// Retain them in storage, but count only the new stable identities.
export function lessonKey(language: string, id: string) {
  return `${language}:v2:${id}`;
}

export const languageStorageKey = 'atelier-language';

/** The programming language saved by the last visit, or JavaScript. */
export function savedLanguage() {
  try {
    const saved = localStorage.getItem(languageStorageKey);
    if (saved && languageNames.includes(saved)) return saved;
  } catch { /* Storage errors are reported by the app; the default still works. */ }
  return languageNames[0];
}

export type Chunk<T> = { status: 'idle' | 'loading' | 'error' } | { status: 'ready'; value: T };

/** Downloads one chunk per language on demand and lets React subscribe to each one.
 *  A failed download stays failed until `load` is called again. */
export function createChunkStore<T>(loaders: Record<string, () => Promise<T>>) {
  const idle: Chunk<T> = { status: 'idle' };
  const loading: Chunk<T> = { status: 'loading' };
  const failed: Chunk<T> = { status: 'error' };
  const states = new Map<string, Chunk<T>>();
  const listeners = new Set<() => void>();
  const set = (key: string, next: Chunk<T>) => {
    states.set(key, next);
    listeners.forEach(listener => listener());
  };
  const get = (key: string) => states.get(key) ?? idle;
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  };
  return {
    get,
    load(key: string) {
      const loader = loaders[key];
      const status = get(key).status;
      if (!loader || status === 'loading' || status === 'ready') return;
      set(key, loading);
      loader().then(value => set(key, { status: 'ready', value }), () => set(key, failed));
    },
    useChunk(key: string) {
      return useSyncExternalStore(subscribe, () => get(key));
    },
  };
}

/** Each German curriculum is its own chunk, so the start only downloads the active language. */
export const germanCurricula = createChunkStore<LearningTrack[]>({
  JavaScript: () => import('./javascript').then(module => module.javascriptTracks),
  TypeScript: () => import('./typescript').then(module => module.typescriptTracks),
  Python: () => import('./python').then(module => module.pythonTracks),
  Java: () => import('./java').then(module => module.javaTracks),
  Rust: () => import('./rust').then(module => module.rustTracks),
  'C#': () => import('./csharp').then(module => module.csharpTracks),
  Go: () => import('./go').then(module => module.goTracks),
  SQL: () => import('./sql').then(module => module.sqlTracks),
});

/** Language, position and titles of a saved lesson key, without downloading that curriculum. */
export function findSavedLesson(key: string) {
  for (const [language, tracks] of Object.entries(lessonIndex)) {
    for (const [trackIndex, lessons] of tracks.entries()) {
      for (const [index, [id, title, englishTitle]] of lessons.entries()) {
        if (lessonKey(language, id) === key) return { language, trackIndex, index, id, title, englishTitle };
      }
    }
  }
  return undefined;
}

/** The first lesson of every language keeps its own trace. */
export function isFirstLesson(language: string, id: string) {
  return lessonIndex[language]?.[0]?.[0]?.[0] === id;
}
