import { traceScripts } from './data';
import { englishTraceScripts } from './en';
import type { TraceScript } from './types';

export type { TraceScript, TraceStep } from './types';
export { predictionFor, matchesPrediction } from './predictions';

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
