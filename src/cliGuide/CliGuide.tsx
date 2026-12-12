import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { CliDecision, CliRisk } from './commands';
import { useCliGuide } from './localize';
import './cli-guide.css';

const risks: CliRisk[] = ['safe', 'caution', 'danger'];
const decisions: CliDecision[] = ['allow', 'check', 'deny'];

export function CliGuide() {
  const { t, i18n } = useTranslation();
  const { commands, scenarios } = useCliGuide();
  const [risk, setRisk] = useState<CliRisk | 'all'>('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, CliDecision>>({});

  // Literal keys keep the locale files statically checkable by x18n.
  const riskLabel = (value: CliRisk) =>
    value === 'safe' ? t('app.cli.risk.safe') : value === 'caution' ? t('app.cli.risk.caution') : t('app.cli.risk.danger');
  const decisionLabel = (value: CliDecision) =>
    value === 'allow' ? t('app.cli.quiz.allow') : value === 'check' ? t('app.cli.quiz.check') : t('app.cli.quiz.deny');

  const needle = query.trim().toLocaleLowerCase(i18n.language);
  const matchesText = commands.filter(entry => !needle || [entry.command, entry.does, entry.destroys, entry.check, entry.windows ?? '', riskLabel(entry.risk)]
    .join(' ').toLocaleLowerCase(i18n.language).includes(needle));
  const visible = matchesText.filter(entry => risk === 'all' || entry.risk === risk);
  const score = scenarios.filter(entry => answers[entry.id] === entry.answer).length;

  const toggle = (id: string) => setOpen(open.includes(id) ? open.filter(item => item !== id) : [...open, id]);
  const retry = (id: string) => setAnswers(Object.fromEntries(Object.entries(answers).filter(([key]) => key !== id)));

  return <section className="alternate-page cli-guide">
    <p className="eyebrow">{t('app.cli.eyebrow')}</p>
    <h1>{t('app.cli.title')}</h1>
    <p className="alternate-lead">{t('app.cli.lead')}</p>

    <section className="cli-section" aria-labelledby="cli-reference-heading">
      <h2 id="cli-reference-heading">{t('app.cli.referenceHeading')}</h2>
      <div className="cli-toolbar">
        <div className="cli-filters" role="group" aria-label={t('app.cli.filterAria')}>
          <button aria-pressed={risk === 'all'} onClick={() => setRisk('all')}>{t('app.cli.filterAll', { number: matchesText.length })}</button>
          {risks.map(value => <button key={value} className={`cli-filter-${value}`} aria-pressed={risk === value} onClick={() => setRisk(value)}>
            {t('app.cli.filterRisk', { label: riskLabel(value), number: matchesText.filter(entry => entry.risk === value).length })}
          </button>)}
        </div>
        <label className="cli-search"><span>{t('app.cli.searchLabel')}</span>
          <input type="search" value={query} placeholder={t('app.cli.searchPlaceholder')} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <p className="cli-count" role="status">{t('app.cli.resultCount', { shown: visible.length, total: commands.length })}</p>
      {visible.length ? <ul className="cli-list">{visible.map(entry => {
        const expanded = open.includes(entry.id);
        const panel = `cli-panel-${entry.id}`;
        return <li key={entry.id} className={`cli-card risk-${entry.risk}`}>
          <h3>
            <button className="cli-card-toggle" aria-expanded={expanded} aria-controls={panel} onClick={() => toggle(entry.id)}>
              <code>{entry.command}</code>
              <span className={`cli-badge badge-${entry.risk}`}>{riskLabel(entry.risk)}</span>
              <span className="cli-chevron" aria-hidden="true">{expanded ? '−' : '+'}</span>
            </button>
          </h3>
          <p className="cli-does">{entry.does}</p>
          {expanded && <div className="cli-panel" id={panel}>
            <h4>{t('app.cli.destroys')}</h4><p>{entry.destroys}</p>
            <div className="cli-check"><h4>{t('app.cli.check')}</h4><p>{entry.check}</p></div>
            {entry.windows && <><h4>{t('app.cli.windows')}</h4><p>{entry.windows}</p></>}
          </div>}
        </li>;
      })}</ul> : <p className="cli-empty">{t('app.cli.empty')}</p>}
    </section>

    <section className="cli-section cli-quiz" aria-labelledby="cli-quiz-heading">
      <div className="cli-quiz-head">
        <h2 id="cli-quiz-heading">{t('app.cli.quiz.heading')}</h2>
        <p className="cli-score" role="status">{t('app.cli.quiz.score', { score, total: scenarios.length })}</p>
      </div>
      <p className="alternate-lead">{t('app.cli.quiz.lead')}</p>
      <ol className="cli-scenarios">{scenarios.map((entry, index) => {
        const chosen = answers[entry.id];
        const correct = chosen === entry.answer;
        return <li key={entry.id} className="cli-scenario">
          <h3>{t('app.cli.quiz.scenario', { number: index + 1 })}</h3>
          <p>{entry.situation}</p>
          <p className="cli-proposed"><span>{t('app.cli.quiz.proposed')}</span><code>{entry.command}</code></p>
          <div className="cli-choices" role="group" aria-label={t('app.cli.quiz.choicesAria', { number: index + 1 })}>
            {/* aria-disabled instead of disabled keeps keyboard focus on the chosen button. */}
            {decisions.map(value => <button key={value} aria-pressed={chosen === value} aria-disabled={chosen !== undefined}
              className={chosen === value ? (correct ? 'correct' : 'incorrect') : ''} onClick={() => { if (!chosen) setAnswers({ ...answers, [entry.id]: value }); }}>
              {decisionLabel(value)}
            </button>)}
          </div>
          <div aria-live="polite">{chosen && <div className={`cli-feedback ${correct ? 'correct' : 'incorrect'}`}>
            <p><strong>{correct ? t('app.cli.quiz.correct') : t('app.cli.quiz.incorrect')}</strong> {entry.explanation}</p>
            {!correct && <button className="outline-button" onClick={() => retry(entry.id)}>{t('app.cli.quiz.retry')}</button>}
          </div>}</div>
        </li>;
      })}</ol>
    </section>
  </section>;
}
