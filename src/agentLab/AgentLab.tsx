import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { highlightCode } from '../CodeBlock';
import { localizePatterns, localizeSessions } from './en';
import { patterns as germanPatterns, type AgentPattern } from './patterns';
import { sessions as germanSessions, type AgentSession, type SessionStep } from './sessions';
import './agent-lab.css';

const tabs = ['sessions', 'patterns'] as const;
type Tab = typeof tabs[number];

export function AgentLab() {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const sessions = useMemo(() => localizeSessions(germanSessions, locale), [locale]);
  const patterns = useMemo(() => localizePatterns(germanPatterns, locale), [locale]);
  const [tab, setTab] = useState<Tab>('sessions');
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ sessions: null, patterns: null });

  function selectByKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = tabs.indexOf(tab);
    const next = event.key === 'ArrowRight' ? tabs[(index + 1) % tabs.length]
      : event.key === 'ArrowLeft' ? tabs[(index - 1 + tabs.length) % tabs.length]
        : event.key === 'Home' ? tabs[0]
          : event.key === 'End' ? tabs[tabs.length - 1]
            : null;
    if (!next) return;
    event.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  }

  return <section className="alternate-page agent-lab">
    <p className="eyebrow">{t('app.agent.eyebrow')}</p>
    <h1>{t('app.agent.title')}</h1>
    <p className="alternate-lead">{t('app.agent.lead')}</p>
    <div className="agent-tabs" role="tablist" aria-label={t('app.agent.tabsAria')} onKeyDown={selectByKey}>
      {tabs.map(id => <button key={id} ref={element => { tabRefs.current[id] = element; }} role="tab" id={`agent-tab-${id}`} aria-controls={`agent-panel-${id}`}
        aria-selected={tab === id} tabIndex={tab === id ? 0 : -1} onClick={() => setTab(id)}>
        {id === 'sessions' ? t('app.agent.tabs.sessions') : t('app.agent.tabs.patterns')}
      </button>)}
    </div>
    <div role="tabpanel" id="agent-panel-sessions" aria-labelledby="agent-tab-sessions" hidden={tab !== 'sessions'}>
      <SessionsPanel sessions={sessions} />
    </div>
    <div role="tabpanel" id="agent-panel-patterns" aria-labelledby="agent-tab-patterns" hidden={tab !== 'patterns'}>
      <p className="agent-panel-lead">{t('app.agent.patterns.lead')}</p>
      <div className="agent-patterns">{patterns.map(pattern => <PatternCard key={pattern.id} pattern={pattern} />)}</div>
    </div>
  </section>;
}

function SessionsPanel({ sessions }: { sessions: AgentSession[] }) {
  const { t } = useTranslation();
  const [sessionIndex, setSessionIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const current = useRef<HTMLLIElement>(null);
  const moved = useRef(false);
  const session = sessions[sessionIndex];
  const finished = step === session.steps.length;
  const checks = session.steps.filter(item => item.check);
  const correct = checks.filter(item => answers[`${session.id}:${item.id}`] === item.check?.answer).length;

  useEffect(() => {
    if (!moved.current) return;
    current.current?.scrollIntoView({ block: 'nearest' });
  }, [step, sessionIndex]);

  function go(next: number) {
    moved.current = true;
    setStep(next);
  }

  function chooseSession(index: number) {
    moved.current = false;
    setSessionIndex(index);
    setStep(0);
  }

  return <>
    <div className="agent-session-picker" role="group" aria-label={t('app.agent.sessions.pickerAria')}>
      {sessions.map((item, index) => <button key={item.id} className="outline-button" aria-pressed={index === sessionIndex} onClick={() => chooseSession(index)}>
        <span className="agent-session-number">{String(index + 1).padStart(2, '0')}</span>{item.title}
      </button>)}
    </div>
    <article className="agent-session" aria-labelledby="agent-session-title">
      <header className="agent-session-head">
        <p className="agent-fictional">{t('app.agent.sessions.fictional')}</p>
        <h2 id="agent-session-title">{session.title}</h2>
        <div className="agent-task"><strong>{t('app.agent.sessions.task')}</strong><p>{session.task}</p></div>
      </header>
      <p className="agent-progress" aria-live="polite">{finished
        ? t('app.agent.sessions.wrapProgress')
        : t('app.agent.sessions.progress', { step: step + 1, total: session.steps.length })}</p>
      <ol className="agent-steps" aria-label={t('app.agent.sessions.logAria')}>
        {session.steps.slice(0, step + 1).map((item, index) =>
          <StepItem key={item.id} ref={index === step ? current : undefined} step={item} number={index + 1} active={index === step}
            answer={answers[`${session.id}:${item.id}`]} onAnswer={choice => setAnswers({ ...answers, [`${session.id}:${item.id}`]: choice })} />)}
      </ol>
      {finished && <section className="agent-wrapup" aria-labelledby="agent-wrapup-title">
        <h3 id="agent-wrapup-title">{t('app.agent.sessions.missedTitle')}</h3>
        <ul>{session.missed.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>{t('app.agent.sessions.demandTitle')}</h3>
        <ul>{session.demand.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="agent-score">{t('app.agent.sessions.score', { correct, total: checks.length })}</p>
      </section>}
      <div className="agent-step-actions">
        <button className="outline-button" disabled={step === 0} onClick={() => go(step - 1)}>{t('app.agent.sessions.back')}</button>
        {finished
          ? <button className="primary-button" onClick={() => go(0)}>{t('app.agent.sessions.restart')}</button>
          : <button className="primary-button" onClick={() => go(step + 1)}>{t('app.agent.sessions.next')}</button>}
      </div>
    </article>
  </>;
}

type StepItemProps = {
  step: SessionStep;
  number: number;
  active: boolean;
  answer: number | undefined;
  onAnswer: (choice: number) => void;
  ref?: Ref<HTMLLIElement>;
};

function StepItem({ step, number, active, answer, onAnswer, ref }: StepItemProps) {
  const { t } = useTranslation();
  const check = step.check;
  const prompt = step.tool === 'run_command' ? '$ ' : '';
  return <li ref={ref} className={`agent-step ${active ? 'active' : ''} ${check ? 'critical' : ''}`} aria-current={active ? 'step' : undefined}>
    <div className="agent-step-head">
      <span className="agent-step-number">{String(number).padStart(2, '0')}</span>
      <code className="agent-tool">{step.tool}</code>
      {check && <span className="agent-critical">{t('app.agent.sessions.critical')}</span>}
    </div>
    <p className="agent-action">{step.action}</p>
    {step.command && <pre className="agent-command" aria-label={t('app.agent.sessions.command')}>{prompt}{step.command}</pre>}
    {step.output && <pre className="agent-output" aria-label={t('app.agent.sessions.output')}>{step.output}</pre>}
    <p className="agent-change"><strong>{t('app.agent.sessions.change')}</strong> {step.change}</p>
    {check && <div className="agent-check">
      <div className="exercise-label">{t('app.agent.sessions.check')}</div>
      <h3>{check.question}</h3>
      <div className="answer-list">{check.choices.map((choice, index) =>
        <button key={choice} aria-pressed={answer === index} className={`answer-option ${answer === index ? (index === check.answer ? 'correct' : 'incorrect') : ''}`} onClick={() => onAnswer(index)}>{choice}</button>)}
      </div>
      <p className="quiz-feedback agent-feedback" aria-live="polite">{answer !== undefined && <>
        {answer === check.answer ? t('app.agent.sessions.correct') : t('app.agent.sessions.incorrect')} {check.feedback[answer]}
      </>}</p>
    </div>}
  </li>;
}

function PatternCard({ pattern }: { pattern: AgentPattern }) {
  const { t } = useTranslation();
  const before = t('app.agent.patterns.before');
  const after = t('app.agent.patterns.after');
  return <details className="agent-pattern">
    <summary><span className="agent-pattern-name">{pattern.name}</span></summary>
    <div className="agent-pattern-body">
      <p>{pattern.description}</p>
      <div className="agent-snippets">
        <Snippet label={before} name={pattern.name} code={pattern.before} />
        <Snippet label={after} name={pattern.name} code={pattern.after} />
      </div>
      <h3>{t('app.agent.patterns.signs')}</h3>
      <ul>{pattern.signs.map(sign => <li key={sign}>{sign}</li>)}</ul>
    </div>
  </details>;
}

function Snippet({ label, name, code }: { label: string; name: string; code: string }) {
  const { t } = useTranslation();
  const highlighted = useMemo(() => highlightCode(code, 'JavaScript'), [code]);
  return <figure className="agent-snippet">
    <figcaption>{label}</figcaption>
    {/* Only the highlighter's escaped output is rendered as HTML. */}
    <pre className="syntax-block" tabIndex={0} aria-label={t('app.agent.patterns.snippetAria', { label, name })}>
      <code className="hljs" dangerouslySetInnerHTML={{ __html: highlighted }} />
    </pre>
  </figure>;
}
