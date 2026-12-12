import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './program-trace.css';

export function ProgramTrace({ language, code }: { language: string; code: string }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const sql = language === 'SQL';
  const lines = code.split('\n');
  const assignment = lines.findIndex(line => line.includes('Ada'));
  const selectedLine = step === 0 ? -1 : assignment + (sql ? 0 : step - 1);
  const route = t(`app.trace.routes.${language}`, { returnObjects: true }) as string[];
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
        <div><small>{sql ? t('app.trace.selectedValue') : t('app.trace.variable')}</small><b>{step > 0 ? 'Ada' : '—'}</b></div>
        <span aria-hidden="true">→</span>
        <div><small>{sql ? t('app.trace.resultTable') : t('app.trace.output')}</small>{sql && step === 2
          ? <table><thead><tr><th>name</th></tr></thead><tbody><tr><td>Ada</td></tr></tbody></table>
          : <b>{step === 2 ? 'Ada' : '—'}</b>}</div>
      </div>
    </div>
    <div className="trace-actions">
      <button className="outline-button" disabled={step === 0} onClick={() => setStep(step - 1)}>{t('app.trace.back')}</button>
      <button className="outline-button" disabled={step === 2} onClick={() => setStep(step + 1)}>{t('app.trace.next')}</button>
    </div>
    <details><summary>{t('app.trace.how', { language })}</summary>
      <ol className="language-route">{route.map(stage => <li key={stage}>{stage}</li>)}</ol>
    </details>
  </section>;
}
