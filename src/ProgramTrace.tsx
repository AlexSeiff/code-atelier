import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { curricula } from './curriculum';
import { getTraceScript, isRevealed, outputAt, predictionFor, usePredictionProgress, type TraceScript } from './traceScripts';
import './program-trace.css';

/**
 * Renders a step-by-step trace when one exists for this language and lesson:
 * the first lesson of every language keeps its original "How does Ada get into the result?" trace;
 * further lessons use the scripts in src/traceScripts. Returns null otherwise.
 */
export function ProgramTrace({ language, code, lessonId }: { language: string; code: string; lessonId: string }) {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const [progress] = usePredictionProgress(language, lessonId);
  // Prediction first: in lessons that ask for one, values stay hidden until it is checked or skipped.
  const masked = predictionFor(language, lessonId, locale) !== undefined && !isRevealed(progress);
  if (curricula[language]?.[0]?.lessons[0]?.id === lessonId) return <FirstLessonTrace language={language} code={code} masked={masked} />;
  const script = getTraceScript(language, lessonId, locale);
  if (!script) return null;
  return <ScriptedTrace language={language} code={code} script={script} masked={masked} />;
}

/** Placeholder for a value the learner should predict first; screen readers hear that it is hidden, not the answer. */
function Masked() {
  const { t } = useTranslation();
  return <b className="trace-masked"><span aria-hidden="true">?</span><span className="trace-sr-only">{t('app.trace.masked')}</span></b>;
}

function MaskedHint({ masked }: { masked: boolean }) {
  const { t } = useTranslation();
  return masked ? <p className="trace-masked-hint">{t('app.trace.maskedHint')}</p> : null;
}

function FirstLessonTrace({ language, code, masked }: { language: string; code: string; masked: boolean }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const sql = language === 'SQL';
  const lines = code.split('\n');
  const assignment = lines.findIndex(line => line.includes('Ada'));
  const selectedLine = step === 0 ? -1 : assignment + (sql ? 0 : step - 1);
  const captions = sql
    ? [t('app.trace.sqlCaptions.ready'), t('app.trace.sqlCaptions.select'), t('app.trace.sqlCaptions.alias')]
    : [t('app.trace.codeCaptions.idle'), t('app.trace.codeCaptions.bind'), t('app.trace.codeCaptions.output')];
  return <section className="program-trace" aria-label={t('app.trace.aria')}>
    <h3>{t('app.trace.title')}</h3>
    <div className="trace-source">{lines.map((line, i) =>
      <div key={i} aria-current={selectedLine === i ? 'step' : undefined}>
        <span aria-hidden="true">{i + 1}</span><code>{line}</code>
      </div>)}</div>
    <div aria-live="polite">
      <p>{t('app.trace.step', { step: step + 1 })} · {captions[step]}</p>
      <div className="trace-states">
        <div><small>{sql ? t('app.trace.selectedValue') : t('app.trace.variable')}</small>{step > 0 && masked ? <Masked /> : <b>{step > 0 ? 'Ada' : '—'}</b>}</div>
        <span aria-hidden="true">→</span>
        <div><small>{sql ? t('app.trace.resultTable') : t('app.trace.output')}</small>{step === 2 && masked
          ? <Masked />
          : sql && step === 2
            ? <table><thead><tr><th>name</th></tr></thead><tbody><tr><td>Ada</td></tr></tbody></table>
            : <b>{step === 2 ? 'Ada' : '—'}</b>}</div>
      </div>
    </div>
    <MaskedHint masked={masked} />
    <TraceControls step={step} last={2} onStep={setStep} />
    <LanguageRoute language={language} />
  </section>;
}

function ScriptedTrace({ language, code, script, masked }: { language: string; code: string; script: TraceScript; masked: boolean }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const sql = language === 'SQL';
  const lines = code.split('\n');
  const current = script.steps[step];
  const output = outputAt(script, step);
  return <section className="program-trace" aria-label={t('app.trace.aria')}>
    <h3>{script.title}</h3>
    {script.phases && <ol className="trace-phases" aria-label={t('app.trace2.phases')}>
      {script.phases.map(phase => <li key={phase} aria-current={current.phase === phase ? 'step' : undefined}>{phase}</li>)}
    </ol>}
    <div className="trace-source">{lines.map((line, i) =>
      <div key={i} aria-current={current.line === i ? 'step' : undefined} className={current.skip?.includes(i) ? 'trace-skipped' : undefined}>
        <span aria-hidden="true">{i + 1}</span><code>{current.line === i ? <Focused line={line} focus={current.focus} /> : line}</code>
      </div>)}</div>
    <div aria-live="polite">
      <p>{t('app.trace2.step', { step: step + 1, total: script.steps.length })} · {current.caption}</p>
      <div className="trace-states">
        {current.iteration !== undefined && <div className="trace-iteration"><small>{t('app.trace2.loop')}</small><b>{t('app.trace2.iteration', { i: current.iteration })}</b></div>}
        {current.round !== undefined && <div className="trace-iteration"><small>{t('app.trace2.loop')}</small><b>{t('app.trace2.round', { n: current.round })}</b></div>}
        <div className="trace-state"><small>{t('app.trace2.state')}</small>{masked && step > 0 ? <Masked /> : <b>{current.state}</b>}</div>
        <span aria-hidden="true">→</span>
        <div className="trace-output"><small>{sql ? t('app.trace.resultTable') : t('app.trace.output')}</small>{masked && output !== undefined ? <Masked /> : <b>{output ?? '—'}</b>}</div>
      </div>
    </div>
    <MaskedHint masked={masked} />
    <TraceControls step={step} last={script.steps.length - 1} onStep={setStep} />
    <LanguageRoute language={language} />
  </section>;
}

/** Marks the part of the line the current step is about; falls back to the plain line. */
function Focused({ line, focus }: { line: string; focus?: string }) {
  const at = focus ? line.indexOf(focus) : -1;
  if (!focus || at < 0) return <>{line}</>;
  return <>{line.slice(0, at)}<mark>{focus}</mark>{line.slice(at + focus.length)}</>;
}

function TraceControls({ step, last, onStep }: { step: number; last: number; onStep: (step: number) => void }) {
  const { t } = useTranslation();
  return <div className="trace-actions">
    <button className="outline-button" disabled={step === 0} onClick={() => onStep(step - 1)}>{t('app.trace.back')}</button>
    <button className="outline-button" disabled={step === last} onClick={() => onStep(step + 1)}>{t('app.trace.next')}</button>
  </div>;
}

function LanguageRoute({ language }: { language: string }) {
  const { t } = useTranslation();
  const route = t(`app.trace.routes.${language}`, { returnObjects: true }) as string[];
  return <details><summary>{t('app.trace.how', { language })}</summary>
    <ol className="language-route">{route.map(stage => <li key={stage}>{stage}</li>)}</ol>
  </details>;
}
