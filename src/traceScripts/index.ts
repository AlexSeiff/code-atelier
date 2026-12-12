import { traceScripts } from './data';
import { englishTraceScripts } from './en';
import type { TraceScript } from './types';

export type { TraceScript, TraceStep } from './types';
export { predictionFor, matchesPrediction } from './predictions';
export { usePredictionProgress, isRevealed, type PredictionProgress } from './predictionStore';

/** Output printed up to and including step `index`: steps without `output` keep the latest one. */
export function outputAt(script: TraceScript, index: number): string | undefined {
  for (let i = index; i >= 0; i--) if (script.steps[i]?.output !== undefined) return script.steps[i].output;
  return undefined;
}

export const traceKey = (language: string, lessonId: string) => `${language}:${lessonId}`;

/** German is the source; English overlays texts step by step, like localizeTracks. */
export function getTraceScript(language: string, lessonId: string, locale: string): TraceScript | undefined {
  const key = traceKey(language, lessonId);
  const script = traceScripts[key];
  const texts = locale === 'en' ? englishTraceScripts[key] : undefined;
  if (!script || !texts) return script;
  return {
    ...script,
    title: texts.title,
    steps: script.steps.map((step, i) => ({ ...step, ...texts.steps[i] })),
  };
}
