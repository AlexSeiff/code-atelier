import { useId, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { exercisesFor } from './data';
import { localizeExercises } from './en';
import './error-trainer.css';

/** Find the line that causes a real error message. Mount with key={lessonKey} so each lesson starts fresh. */
export function ErrorTrainer({ language, lessonId }: { language: string; lessonId: string }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const exercises = useMemo(() => localizeExercises(exercisesFor(language), locale), [language, locale]);
  const first = exercises.findIndex(exercise => exercise.lessonId === lessonId);
  const [index, setIndex] = useState(Math.max(first, 0));
  const [picked, setPicked] = useState<number | null>(null);
  const id = useId();
  if (first < 0) return null;
  const exercise = exercises[index];
  const solved = picked === exercise.culpritLine;
  const next = () => { setIndex((index + 1) % exercises.length); setPicked(null); };

  return <section className="error-trainer" aria-labelledby={`${id}-title`}>
    <div className="error-trainer-head"><span>{t('app.errors.kicker')}</span><strong id={`${id}-title`}>{t('app.errors.title')}</strong>
      <small>{t('app.errors.progress', { current: index + 1, total: exercises.length })}</small></div>
    <pre className="error-message" role="region" aria-label={t('app.errors.message')} tabIndex={0}>{exercise.errorText}</pre>
    <ol className="error-lines" aria-label={t('app.errors.code')}>{exercise.codeLines.map((line, i) =>
      <li key={i}><button type="button" aria-label={t('app.errors.line', { line: i + 1 })} aria-describedby={`${id}-l${i}`} aria-pressed={picked === i}
        className={picked === i ? (solved ? 'correct' : 'incorrect') : undefined} onClick={() => setPicked(i)}>
        <span className="error-line-number" aria-hidden="true">{i + 1}</span><code id={`${id}-l${i}`}>{line || ' '}</code>
      </button></li>)}</ol>
    <div className="error-feedback" aria-live="polite">
      {picked !== null && (solved
        ? <><p><strong>{t('app.errors.correct', { line: picked + 1 })}</strong> {exercise.explanation}</p>
          <div className="error-fix"><span>{t('app.errors.fix')}</span>{exercise.fix ? <code>{exercise.fix}</code> : <em>{t('app.errors.deleteLine', { line: picked + 1 })}</em>}</div></>
        : <p><strong>{t('app.errors.wrong', { line: picked + 1 })}</strong> {exercise.hint}</p>)}
    </div>
    {exercises.length > 1 && <button type="button" className="outline-button error-next" onClick={next}>{t('app.errors.next')}</button>}
  </section>;
}
