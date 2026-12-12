import type { LanguageTexts } from './curriculum/types';

/** The English lesson overlays are a separate chunk, so the German default path never downloads them. */
export type EnglishLessons =
  | { status: 'idle' | 'loading' | 'error' }
  | { status: 'ready'; texts: Record<string, LanguageTexts> };

let state: EnglishLessons = { status: 'idle' };
const listeners = new Set<() => void>();

function update(next: EnglishLessons) {
  state = next;
  listeners.forEach(listener => listener());
}

/** Starts the download once; after a failure the next call tries again. */
export function loadEnglishLessons() {
  if (state.status === 'loading' || state.status === 'ready') return;
  update({ status: 'loading' });
  import('./curriculum/en').then(
    module => update({ status: 'ready', texts: module.englishCurriculum }),
    () => update({ status: 'error' }),
  );
}

export function subscribeEnglishLessons(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function getEnglishLessons() {
  return state;
}
