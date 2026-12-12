import { useCallback, useSyncExternalStore } from 'react';

/**
 * Shared prediction progress per lesson, keyed `${language}:${lessonId}`.
 * BeginnerPlayground writes it; ProgramTrace reads it to keep its values masked
 * until the learner has checked a prediction or skipped it. Lives for the session,
 * so reopening a lesson keeps an answer that was already revealed.
 */
export type PredictionProgress = { guess: string | null; skipped: boolean };

const initial: PredictionProgress = { guess: null, skipped: false };
const progress = new Map<string, PredictionProgress>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function usePredictionProgress(language: string, lessonId: string) {
  const key = `${language}:${lessonId}`;
  const state = useSyncExternalStore(subscribe, () => progress.get(key) ?? initial);
  const update = useCallback((next: PredictionProgress) => {
    progress.set(key, next);
    listeners.forEach(listener => listener());
  }, [key]);
  return [state, update] as const;
}

export const isRevealed = (state: PredictionProgress) => state.guess !== null || state.skipped;
