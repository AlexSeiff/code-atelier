import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Lesson } from './curriculum/types';
import { isRevealed, matchesPrediction, predictionFor, usePredictionProgress, type PredictionProgress } from './traceScripts';

type Member = { id: number; name: string; active: boolean; score: number; city: string | null };
const members: Member[] = [
  { id: 1, name: 'Ada', active: true, score: 9, city: 'Bonn' },
  { id: 2, name: 'Mina', active: false, score: 12, city: null },
  { id: 3, name: 'Lin', active: true, score: 7, city: 'Bonn' },
];

function NumberControl({ label, value, onChange, min = 0, max = 100 }: {
  label: string; value: number; onChange: (value: number) => void; min?: number; max?: number;
}) {
  return <label className="lab-control">{label}<input type="number" value={value} min={min} max={max} onChange={event => onChange(Number(event.target.value))} /></label>;
}

function TextControl({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label className="lab-control">{label}<input type="text" value={value} onChange={event => onChange(event.target.value)} /></label>;
}

/** True while the lesson waits for a prediction: result values are replaced by a placeholder. */
const MaskedContext = createContext(false);

/** Placeholder for a hidden value; screen readers hear that it is hidden, never the answer. */
function MaskedValue() {
  const { t } = useTranslation();
  return <span className="lab-masked"><span aria-hidden="true">?</span><span className="lab-sr-only">{t('app.predict.masked')}</span></span>;
}

function Output({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const masked = useContext(MaskedContext);
  return <div className="lab-output" aria-live="polite"><span>{t('app.playground.output')}</span><div className="lab-output-value">{masked ? <MaskedValue /> : children}</div></div>;
}

export function BeginnerPlayground({ language, lesson }: {
  language: string; lesson: Lesson;
}) {
  const { t } = useTranslation();
  const [name, setName] = useState('Ada');
  const [number, setNumber] = useState(4);
  const [other, setOther] = useState(3);
  const [text, setText] = useState(t('app.playground.defaults.greeting'));
  const [step, setStep] = useState(0);
  const [firstRule, setFirstRule] = useState(true);
  const [secondRule, setSecondRule] = useState(false);
  const [operator, setOperator] = useState<'&&' | '||'>('&&');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeOnly, setActiveOnly] = useState(true);
  const [minimum, setMinimum] = useState(8);
  const [scoreOnly, setScoreOnly] = useState(false);
  const [identifier, setIdentifier] = useState('Preis');
  const [sortDescending, setSortDescending] = useState(false);
  const [rowLimit, setRowLimit] = useState(2);
  const [nullOnly, setNullOnly] = useState(false);
  const [alias, setAlias] = useState('name');
  const [sqlRows, setSqlRows] = useState<Member[]>(members);
  const [newMemberName, setNewMemberName] = useState('Sam');

  let title = t('app.playground.titles.traceValues');
  let controls: React.ReactNode = null;
  let result: React.ReactNode = null;

  if (language === 'SQL') {
    title = t('app.playground.titles.exploreQuery');
    switch (lesson.id) {
      case 'select-first-value':
      case 'text-literals':
        controls = <TextControl label={t('app.playground.labels.textValue')} value={name} onChange={setName} />;
        result = <table className="result-table"><thead><tr><th>name</th></tr></thead><tbody><tr><td>{name}</td></tr></tbody></table>;
        break;
      case 'select-integer':
        controls = <NumberControl label={t('app.playground.labels.numberValue')} value={number} onChange={setNumber} />;
        result = <table className="result-table"><thead><tr><th>wert</th></tr></thead><tbody><tr><td>{number}</td></tr></tbody></table>;
        break;
      case 'arithmetic-expressions':
        controls = <><NumberControl label={t('app.playground.labels.leftValue')} value={number} onChange={setNumber} /><NumberControl label={t('app.playground.labels.rightValue')} value={other} onChange={setOther} /></>;
        result = <table className="result-table"><thead><tr><th>summe</th></tr></thead><tbody><tr><td>{number + other}</td></tr></tbody></table>;
        break;
      case 'column-alias':
        controls = <TextControl label={t('app.playground.labels.resultColumn')} value={alias} onChange={setAlias} />;
        result = <table className="result-table"><thead><tr><th>{alias || t('app.playground.labels.withoutName')}</th></tr></thead><tbody><tr><td>{name}</td></tr></tbody></table>;
        break;
      case 'multiple-values':
        controls = <><TextControl label={t('app.playground.labels.name')} value={name} onChange={setName} /><NumberControl label="Punktzahl" value={number} onChange={setNumber} /></>;
        result = <table className="result-table"><thead><tr><th>name</th><th>punkte</th></tr></thead><tbody><tr><td>{name}</td><td>{number}</td></tr></tbody></table>;
        break;
      case 'create-insert-read':
        controls = <><TextControl label={t('app.playground.labels.newRowName')} value={newMemberName} onChange={setNewMemberName} /><button className="outline-button" onClick={() => setSqlRows(rows => [...rows, { id: Math.max(0, ...rows.map(row => row.id)) + 1, name: newMemberName, active: true, score: 0, city: null }])}>{t('app.playground.labels.insertRow')}</button></>;
        result = <table className="result-table"><thead><tr><th>name</th><th>active</th></tr></thead><tbody>{sqlRows.map(row => <tr key={row.id}><td>{row.name}</td><td>{String(row.active)}</td></tr>)}</tbody></table>;
        break;
      case 'select-table-columns':
        controls = <label className="lab-control">{t('app.playground.labels.column')}<select value={selectedIndex} onChange={event => setSelectedIndex(Number(event.target.value))}><option value={0}>name</option><option value={1}>score</option><option value={2}>city</option></select></label>;
        result = <table className="result-table"><thead><tr><th>{['name', 'score', 'city'][selectedIndex]}</th></tr></thead><tbody>{sqlRows.map(row => <tr key={row.id}><td>{String(row[['name', 'score', 'city'][selectedIndex] as keyof Member] ?? 'NULL')}</td></tr>)}</tbody></table>;
        break;
      case 'where-equality':
        controls = <div className="lab-toggles"><label><input type="checkbox" checked={activeOnly} onChange={event => setActiveOnly(event.target.checked)} />{t('app.playground.labels.activeOnly')}</label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>active</th></tr></thead><tbody>{sqlRows.filter(row => !activeOnly || row.active).map(row => <tr key={row.id}><td>{row.name}</td><td>{String(row.active)}</td></tr>)}</tbody></table>;
        break;
      case 'numeric-comparison':
        controls = <NumberControl label={t('app.playground.labels.minimumScore')} value={minimum} onChange={setMinimum} />;
        result = <table className="result-table"><thead><tr><th>name</th><th>score</th></tr></thead><tbody>{sqlRows.filter(row => row.score >= minimum).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      case 'and-or-conditions': {
        const filtered = sqlRows.filter(row => {
          const conditions: boolean[] = [];
          if (activeOnly) conditions.push(row.active);
          if (scoreOnly) conditions.push(row.score >= 9);
          if (!conditions.length) return true;
          return operator === '&&' ? conditions.every(Boolean) : conditions.some(Boolean);
        });
        controls = <div className="lab-toggles"><label><input type="checkbox" checked={activeOnly} onChange={event => setActiveOnly(event.target.checked)} />{t('app.playground.labels.active')}</label><label><input type="checkbox" checked={scoreOnly} onChange={event => setScoreOnly(event.target.checked)} />{t('app.playground.labels.atLeastNine')}</label><label>{t('app.playground.labels.combine')}<select value={operator} onChange={event => setOperator(event.target.value as '&&' | '||')}><option value="&&">{t('app.playground.labels.and')}</option><option value="||">{t('app.playground.labels.or')}</option></select></label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>active</th><th>score</th></tr></thead><tbody>{filtered.map(row => <tr key={row.id}><td>{row.name}</td><td>{String(row.active)}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      }
      case 'order-results':
        controls = <div className="lab-toggles"><label>{t('app.playground.labels.sorting')}<select value={sortDescending ? 'desc' : 'asc'} onChange={event => setSortDescending(event.target.value === 'desc')}><option value="asc">{t('app.playground.labels.scoreAscending')}</option><option value="desc">{t('app.playground.labels.scoreDescending')}</option></select></label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>score</th></tr></thead><tbody>{[...sqlRows].sort((a, b) => sortDescending ? b.score - a.score : a.score - b.score).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      case 'limit-results': {
        const ranked = [...sqlRows].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
        controls = <NumberControl label={t('app.playground.labels.rowCount')} value={rowLimit} min={0} max={ranked.length} onChange={value => setRowLimit(Math.max(0, Math.min(ranked.length, Math.trunc(value))))} />;
        result = <table className="result-table"><thead><tr><th>name</th><th>score</th></tr></thead><tbody>{ranked.slice(0, rowLimit).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      }
      case 'missing-values':
        controls = <div className="lab-toggles"><label><input type="checkbox" checked={nullOnly} onChange={event => setNullOnly(event.target.checked)} />{t('app.playground.labels.missingCities')}</label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>city</th></tr></thead><tbody>{sqlRows.filter(row => nullOnly ? row.city === null : row.city !== null).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.city ?? 'NULL'}</td></tr>)}</tbody></table>;
        break;
    }
    return <InteractivePanel title={title} language={language} lesson={lesson}>{controls}<Output>{result}</Output></InteractivePanel>;
  }

  switch (lesson.id) {
    case 'variables-output':
    case 'go-first-program':
    case 'variable-output':
    case 'names-and-output':
    case 'variable-ausgeben':
    case 'name-ausgeben':
      title = t('app.playground.titles.changeName');
      controls = <TextControl label={t('app.playground.labels.valueForName')} value={name} onChange={setName} />;
      result = <><ValueRow label={t('app.playground.labels.nameContains')}>{name}</ValueRow><Output>{name}</Output></>;
      break;
    case 'number-values':
    case 'whole-and-decimal-numbers':
    case 'go-numbers-text':
    case 'integer-values':
    case 'double-values':
    case 'numeric-values':
    case 'zahlen-speichern':
      title = t('app.playground.titles.changeNumber');
      controls = <NumberControl label={t('app.playground.labels.numberValue')} value={number} onChange={setNumber} />;
      result = <><ValueRow label={t('app.playground.labels.storedValue')}>{number}</ValueRow><Output>{number}</Output></>;
      break;
    case 'text-values':
    case 'string-interpolation':
    case 'string-text':
    case 'join-text':
    case 'text-speichern':
    case 'ausgabe-formatieren':
    case 'texte-verbinden':
      title = t('app.playground.titles.joinText');
      controls = <><TextControl label={t('app.playground.labels.message')} value={text} onChange={setText} /><TextControl label={t('app.playground.labels.name')} value={name} onChange={setName} /></>;
      result = <Output>{text} {name}</Output>;
      break;
    case 'mutable-state':
    case 'reassign-values':
    case 'go-declaration-reassignment':
    case 'reassignment':
    case 'werte-veraendern':
    case 'werte-mit-let-aendern':
      title = t('app.playground.titles.traceChange');
      controls = <div className="trace-step"><p><strong>{t('app.playground.labels.stepOf', { step: Math.min(step + 1, 2) })}</strong> {step === 0 ? t('app.playground.labels.firstAssignment') : t('app.playground.labels.secondAssignment')}</p><button className="outline-button" onClick={() => setStep(step === 0 ? 1 : 0)}>{step === 0 ? t('app.playground.labels.nextAssignment') : t('app.playground.labels.fromStart')}</button></div>;
      result = <><ValueRow label={t('app.playground.labels.currentStatus')}>{step === 0 ? t('app.playground.values.open') : t('app.playground.values.done')}</ValueRow><Output>{step === 0 ? t('app.playground.values.open') : t('app.playground.values.done')}</Output></>;
      break;
    case 'arithmetic':
    case 'go-arithmetic':
    case 'einfach-rechnen':
    case 'gesamtpreis-berechnen':
      title = t('app.playground.titles.traceCalculation');
      controls = <><NumberControl label={t('app.playground.labels.price')} value={number} onChange={setNumber} /><NumberControl label={t('app.playground.labels.quantity')} value={other} onChange={setOther} /></>;
      result = <><ValueRow label={t('app.playground.labels.calculation')}>{number} × {other}</ValueRow><Output>{number * other}</Output></>;
      break;
    case 'comparisons':
    case 'booleans-comparisons':
    case 'go-comparisons':
    case 'boolean-values':
    case 'werte-vergleichen':
    case 'if-condition':
    case 'conditional-if':
    case 'bedingung-if':
    case 'mit-if-entscheiden':
      title = t('app.playground.titles.changeComparison');
      controls = <NumberControl label={t('app.playground.labels.age')} value={number} onChange={setNumber} />;
      result = <><ValueRow label={t('app.playground.labels.condition')}>{number} &gt;= 18</ValueRow><Output>{number >= 18 ? t('app.playground.labels.true') : t('app.playground.labels.false')}</Output></>;
      break;
    case 'else-alternative':
    case 'conditional-else':
    case 'go-if-else':
    case 'alternative-else':
      title = t('app.playground.titles.bothBranches');
      controls = <><NumberControl label={t('app.playground.labels.score')} value={number} onChange={setNumber} min={0} /><ValueRow label={t('app.playground.labels.rule')}>{t('app.playground.labels.passRule')}</ValueRow></>;
      result = <Output>{number >= 50 ? t('app.playground.labels.passIf') : t('app.playground.labels.passElse')}</Output>;
      break;
    case 'boolean-logic':
    case 'boolean-rules':
    case 'go-booleans':
    case 'bedingungen-verbinden':
    case 'boolsche-regeln':
      title = t('app.playground.titles.toggleConditions');
      controls = <div className="lab-toggles"><label><input type="checkbox" checked={firstRule} onChange={event => setFirstRule(event.target.checked)} />{t('app.playground.labels.signedIn')}</label><label><input type="checkbox" checked={secondRule} onChange={event => setSecondRule(event.target.checked)} />{t('app.playground.labels.unlocked')}</label><label>{t('app.playground.labels.combine')}<select value={operator} onChange={event => setOperator(event.target.value as '&&' | '||')}><option value="&&">{t('app.playground.labels.and')}</option><option value="||">{t('app.playground.labels.or')}</option></select></label></div>;
      result = <><ValueRow label={t('app.playground.labels.condition')}>{String(firstRule)} {operator} {String(secondRule)}</ValueRow><Output>{(operator === '&&' ? firstRule && secondRule : firstRule || secondRule) ? t('app.playground.labels.accessGranted') : t('app.playground.labels.accessDenied')}</Output></>;
      break;
    case 'simple-arrays':
    case 'arrays':
    case 'go-slices':
    case 'lists':
    case 'arrays-kennenlernen':
    case 'listen-als-arrays': {
      const values = ['Ada', 'Mina', 'Lin'];
      controls = <NumberControl label={t('app.playground.labels.indexPosition')} value={selectedIndex} min={0} max={values.length - 1} onChange={value => setSelectedIndex(Math.max(0, Math.min(values.length - 1, value)))} />;
      result = <><div className="array-cells">{values.map((value, i) => <span className={selectedIndex === i ? 'array-cell selected' : 'array-cell'} key={value}><small>{t('app.playground.labels.index')} {i}</small>{value}</span>)}</div><Output>{values[selectedIndex]}</Output></>;
      break;
    }
    case 'for-loop':
    case 'foreach':
    case 'go-for-loop':
    case 'loops':
    case 'for-loops':
    case 'for-wiederholen':
    case 'liste-durchlaufen': {
      const values = lesson.id === 'for-loop' ? ['Ada', 'Grace'] : ['Ada', 'Mina', 'Lin'];
      controls = <div className="trace-step"><p>{step < values.length ? t('app.playground.labels.loopRun', { run: step + 1, index: step, value: values[step] }) : t('app.playground.labels.loopEnds')}</p><div className="trace-actions"><button className="outline-button" onClick={() => setStep(Math.min(values.length, step + 1))} disabled={step >= values.length}>{t('app.playground.labels.nextRun')}</button><button className="outline-button" onClick={() => setStep(0)}>{t('app.playground.labels.reset')}</button></div></div>;
      result = <><ValueRow label={t('app.playground.labels.printedSoFar')}>{values.slice(0, step).join(', ') || t('app.playground.labels.nothingYet')}</ValueRow><Output>{step >= values.length ? t('app.playground.labels.loopFinished') : t('app.playground.labels.loopRunning')}</Output></>;
      break;
    }
    case 'reading-errors':
      title = t('app.playground.titles.readErrorName');
      controls = <><code>const preis = 12;</code><label className="lab-control">{t('app.playground.labels.nameInLog')}<select value={identifier} onChange={event => setIdentifier(event.target.value)}><option>Preis</option><option>preis</option></select></label></>;
      result = <Output>{identifier === 'preis' ? '12' : t('app.playground.labels.referenceError')}</Output>;
      break;
    case 'parameters-return':
    case 'parameters-return-values':
    case 'go-functions-2':
    case 'parameters-and-return':
    case 'parameter-rueckgabe':
    case 'parameter-und-rueckgabe':
      title = t('app.playground.titles.traceCall');
      controls = <><NumberControl label={t('app.playground.labels.inputValue')} value={number} onChange={setNumber} /><ValueRow label={t('app.playground.labels.call')}>{t('app.playground.labels.doubleCall', { number })}</ValueRow></>;
      result = <><div className="call-flow"><span>{t('app.playground.labels.argument')} <b>{number}</b></span><i>→</i><span>{t('app.playground.labels.parameter')} <b>value = {number}</b></span><i>→</i><span>{t('app.playground.labels.returnValue')} <b>{number * 2}</b></span></div><Output>{number * 2}</Output></>;
      break;
    default:
      title = t('app.playground.titles.defaultTitle');
      controls = <><pre>{lesson.starter}</pre><button className="outline-button" onClick={() => setStep(step === 0 ? 1 : 0)}>{step === 0 ? t('app.playground.labels.comparePrediction') : t('app.playground.labels.hideExplanation')}</button></>;
      result = step > 0 && <Output>{lesson.explanation}</Output>;
  }

  return <InteractivePanel title={title} language={language} lesson={lesson}>{controls}{result}</InteractivePanel>;
}

function InteractivePanel({ title, language, lesson, children }: { title: string; language: string; lesson: Lesson; children: React.ReactNode }) {
  const { t, i18n } = useTranslation();
  const accepted = predictionFor(language, lesson.id, i18n.resolvedLanguage ?? i18n.language);
  // Shared with ProgramTrace, which keeps its values masked until the prediction is checked or skipped.
  const [progress, setProgress] = usePredictionProgress(language, lesson.id);
  // The controls stay usable during the prediction step; only result values are hidden.
  const pending = accepted !== undefined && !isRevealed(progress);
  return <section className="beginner-playground" aria-label={t('app.playground.aria')}>
    <div className="beginner-playground-head"><span>{t('app.playground.kicker')}</span><strong>{title}</strong></div>
    <div className="beginner-playground-body">
      {accepted && <Prediction accepted={accepted} progress={progress} onChange={setProgress} />}
      <MaskedContext.Provider value={pending}>
        <div className={pending ? 'predict-exercise is-pending' : 'predict-exercise'}>{children}</div>
      </MaskedContext.Provider>
    </div>
    {language === 'JavaScript' && <JsSandbox code={lesson.code} />}
    <p>{t('app.playground.footnote')} {language === 'SQL' ? t('app.playground.footnoteSql') : t('app.playground.footnoteCode')}</p>
  </section>;
}

function Prediction({ accepted, progress, onChange }: {
  accepted: string[]; progress: PredictionProgress; onChange: (progress: PredictionProgress) => void;
}) {
  const { t } = useTranslation();
  const [guess, setGuess] = useState('');
  const reset = <div className="trace-actions"><button type="button" className="outline-button" onClick={() => { setGuess(''); onChange({ guess: null, skipped: false }); }}>{t('app.predict.reset')}</button></div>;
  if (progress.guess === null && !progress.skipped) {
    return <form className="predict" onSubmit={event => { event.preventDefault(); if (guess.trim()) onChange({ guess, skipped: false }); }}>
      <p className="predict-question">{t('app.predict.question')}</p>
      <label className="lab-control">{t('app.predict.label')}<input type="text" value={guess} onChange={event => setGuess(event.target.value)} /></label>
      <div className="trace-actions predict-actions">
        <button type="submit" className="outline-button" disabled={!guess.trim()}>{t('app.predict.check')}</button>
        <button type="button" className="outline-button" onClick={() => onChange({ guess: null, skipped: true })}>{t('app.predict.skip')}</button>
      </div>
      <p className="predict-hint">{t('app.predict.hint')}</p>
    </form>;
  }
  if (progress.guess === null) {
    return <div className="predict">
      <p className="predict-question">{t('app.predict.question')}</p>
      <p role="status" className="predict-feedback">{t('app.predict.skipped')}</p>
      <dl className="predict-compare"><dt>{t('app.predict.actual')}</dt><dd className="predict-actual">{accepted[0]}</dd></dl>
      {reset}
    </div>;
  }
  const correct = matchesPrediction(progress.guess, accepted);
  return <div className="predict">
    <p className="predict-question">{t('app.predict.question')}</p>
    <p role="status" className={correct ? 'predict-feedback is-correct' : 'predict-feedback is-wrong'}>{correct ? t('app.predict.correct') : t('app.predict.wrong')}</p>
    <dl className="predict-compare">
      <dt>{t('app.predict.yours')}</dt><dd>{progress.guess}</dd>
      <dt>{t('app.predict.actual')}</dt><dd className="predict-actual">{accepted[0]}</dd>
    </dl>
    {reset}
  </div>;
}

type SandboxLine = { kind: 'line' | 'error'; text: string };
type SandboxStatus = 'idle' | 'running' | 'done' | 'timeout';
const SANDBOX_TIMEOUT_MS = 2000;
/** Quiet time after the last timer before the worker reports "done"; lets promise callbacks settle. */
const SANDBOX_SETTLE_MS = 50;
/** Lines shown per run; more output is dropped so a printing loop cannot flood the page. */
const SANDBOX_MAX_LINES = 1000;

/**
 * Runs learner code without giving it access to this page, and keeps it killable.
 *
 * Safety model:
 * - The code never runs in this document: no eval or new Function here.
 * - Each run gets a fresh, hidden iframe with sandbox="allow-scripts" and deliberately
 *   WITHOUT allow-same-origin. The frame therefore has an opaque origin: it cannot read
 *   this page's DOM, cookies or localStorage, cannot navigate the top window, open popups
 *   or submit forms.
 * - The frame does not run the learner code either. It starts a dedicated Worker from a
 *   Blob URL (falling back to a data: URL) and only relays messages. The code runs in that
 *   worker: a separate thread without DOM, window or storage, inside the frame's opaque origin.
 * - The code reaches the frame only as an escaped JSON string literal (with "<" escaped), so it
 *   cannot close the surrounding <script> tag, and reaches the worker only as message data.
 * - We accept a message only if it comes from exactly that frame's window (event.source) and
 *   carries this run's id, and we render the received text as plain text.
 * - The worker reports completion once pending timers are done and promise callbacks had
 *   SANDBOX_SETTLE_MS to settle. Without it within SANDBOX_TIMEOUT_MS the frame is removed,
 *   which also terminates its worker. Because neither this page nor the frame runs learner
 *   code on its own thread, the timeout fires even in browsers that run sandboxed frames in
 *   the page's process (Firefox, Safari), so an endless loop cannot freeze the tab.
 */
function JsSandbox({ code }: { code: string }) {
  const { t } = useTranslation();
  const [source, setSource] = useState(code);
  const [lines, setLines] = useState<SandboxLine[]>([]);
  const [status, setStatus] = useState<SandboxStatus>('idle');
  const stopRun = useRef<(() => void) | null>(null);
  useEffect(() => () => stopRun.current?.(), []);

  function run() {
    stopRun.current?.();
    const runId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;
    iframe.style.display = 'none';
    iframe.srcdoc = sandboxDocument(source, runId, { noPage: t('app.sandbox.noPage'), truncated: t('app.sandbox.truncated') });
    const collected: SandboxLine[] = [];
    // Lines arrive as one message each; rendering them in batches keeps a burst of output cheap.
    let flushTimer: number | undefined;
    const flush = () => {
      window.clearTimeout(flushTimer);
      flushTimer = undefined;
      setLines([...collected]);
    };
    const stop = () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timer);
      flush();
      iframe.remove();
      if (stopRun.current === stop) stopRun.current = null;
    };
    function onMessage(event: MessageEvent) {
      if (event.source !== iframe.contentWindow) return;
      const data = event.data as { id?: unknown; type?: unknown; text?: unknown } | null;
      if (!data || data.id !== runId) return;
      if ((data.type === 'line' || data.type === 'error') && typeof data.text === 'string') {
        if (collected.length > SANDBOX_MAX_LINES) return;
        collected.push({ kind: data.type, text: data.text });
        flushTimer ??= window.setTimeout(flush, 16);
      } else if (data.type === 'done') {
        stop();
        setStatus('done');
      }
    }
    const timer = window.setTimeout(() => { stop(); setStatus('timeout'); }, SANDBOX_TIMEOUT_MS);
    window.addEventListener('message', onMessage);
    stopRun.current = stop;
    setLines([]);
    setStatus('running');
    document.body.appendChild(iframe);
  }

  // Collapsed by default: the lesson already shows this snippet; running it is an optional extra.
  return <details className="js-sandbox">
    <summary>{t('app.sandbox.title')}</summary>
    <div className="js-sandbox-body">
      <p className="js-sandbox-note">{t('app.sandbox.note')}</p>
      <textarea aria-label={t('app.sandbox.editor')} value={source} spellCheck={false} rows={Math.min(12, Math.max(3, source.split('\n').length + 1))} onChange={event => setSource(event.target.value)} />
      <div className="trace-actions">
        <button type="button" className="outline-button" onClick={run}>{t('app.sandbox.run')}</button>
        <button type="button" className="outline-button" disabled={source === code} onClick={() => setSource(code)}>{t('app.sandbox.reset')}</button>
      </div>
      <div className="js-sandbox-console" aria-live="polite">
        <span>{t('app.sandbox.console')}</span>
        <pre>{lines.map((line, i) => <span key={i} className={line.kind === 'error' ? 'js-sandbox-error' : undefined}>{line.text}{'\n'}</span>)}{status === 'running' && t('app.sandbox.running')}{status === 'done' && lines.length === 0 && t('app.sandbox.empty')}</pre>
        {status === 'timeout' && <p role="alert" className="js-sandbox-error">{t('app.sandbox.timeout')}</p>}
      </div>
    </div>
  </details>;
}

/**
 * Script of the worker that runs the learner code. It is constant: the code and the
 * translated texts arrive as message data, never as part of this source.
 */
const SANDBOX_WORKER = `
const post = (type, text) => postMessage({ type, text });
let texts = { noPage: '', truncated: '' };
let count = 0;
const print = (type, text) => {
  if (count < ${SANDBOX_MAX_LINES}) post(type, text);
  else if (count === ${SANDBOX_MAX_LINES}) post('error', texts.truncated);
  count++;
};
const show = value => {
  if (typeof value === 'string') return value;
  try { const json = JSON.stringify(value); return json === undefined ? String(value) : json; } catch { return String(value); }
};
const pageGlobal = /\\b(document|window|localStorage|sessionStorage|alert|prompt|confirm)\\b/;
const describe = error => {
  if (!error || !error.name) return show(error);
  const text = error.name + ': ' + error.message;
  return error.name === 'ReferenceError' && pageGlobal.test(error.message) ? text + ' (' + texts.noPage + ')' : text;
};
for (const method of ['log', 'info', 'warn', 'error', 'debug']) console[method] = (...args) => print('line', args.map(show).join(' '));
// preventDefault keeps the error inside the worker; it is reported once, as a console line.
self.addEventListener('error', event => { event.preventDefault(); print('error', event.error ? describe(event.error) : String(event.message)); });
self.addEventListener('unhandledrejection', event => { event.preventDefault(); print('error', describe(event.reason)); });
// "done" waits until every pending timer has fired or was cleared, plus a short settle time
// for promise callbacks and unhandled rejections. Timers that never end hit the parent's timeout.
const realSetTimeout = setTimeout, realClearTimeout = clearTimeout, realSetInterval = setInterval;
const pending = new Set();
let finished = false;
const settle = () => realSetTimeout(() => {
  if (!finished && pending.size === 0) { finished = true; post('done'); }
}, ${SANDBOX_SETTLE_MS});
// Timer callbacks report their own errors: WebKit hides details of uncaught worker errors ("Script error.").
const callable = (handler, args) => {
  const run = typeof handler === 'function' ? () => handler(...args) : () => (0, eval)(String(handler));
  return () => { try { run(); } catch (error) { print('error', describe(error)); } };
};
self.setTimeout = (handler, delay, ...args) => {
  const run = callable(handler, args);
  const handle = realSetTimeout(() => { pending.delete(handle); run(); settle(); }, delay);
  pending.add(handle);
  return handle;
};
self.setInterval = (handler, delay, ...args) => {
  const handle = realSetInterval(callable(handler, args), delay);
  pending.add(handle);
  return handle;
};
self.clearTimeout = self.clearInterval = handle => { pending.delete(handle); realClearTimeout(handle); settle(); };
self.onmessage = event => {
  self.onmessage = null;
  texts = event.data.texts;
  try { (0, eval)(event.data.code); }
  catch (error) { print('error', describe(error)); }
  settle();
};
post('ready');
`;

/** HTML for the sandboxed frame; the learner's code only ever appears as an escaped string literal. */
function sandboxDocument(code: string, runId: string, texts: { noPage: string; truncated: string }) {
  const literal = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
  return `<!doctype html><meta charset="utf-8"><script>
(() => {
  const id = ${literal(runId)};
  const start = { code: ${literal(code)}, texts: ${literal(texts)} };
  const source = ${literal(SANDBOX_WORKER)};
  // Output of the learner's own code is not secret; the opaque-origin frame cannot know a stricter target.
  const send = (type, text) => parent.postMessage({ id, type, text }, '*');
  // Blob URL first; a data: URL worker is the fallback if a browser refuses Blob workers here.
  const urls = [
    () => URL.createObjectURL(new Blob([source], { type: 'text/javascript' })),
    () => 'data:text/javascript;charset=utf-8,' + encodeURIComponent(source),
  ];
  const fail = text => { send('error', text); send('done'); };
  const launch = attempt => {
    let worker, ready = false;
    const next = error => attempt + 1 < urls.length ? launch(attempt + 1) : fail(String(error));
    try { worker = new Worker(urls[attempt]()); } catch (error) { next(error); return; }
    worker.onmessage = event => {
      const data = event.data;
      if (!data) return;
      if (data.type === 'ready') { ready = true; worker.postMessage(start); }
      else if ((data.type === 'line' || data.type === 'error') && typeof data.text === 'string') send(data.type, data.text);
      else if (data.type === 'done') send('done');
    };
    worker.onerror = event => {
      event.preventDefault();
      if (!ready) { worker.terminate(); next(event.message || 'Worker failed to start'); }
      else send('error', String(event.message));
    };
  };
  launch(0);
})();
</script>`;
}

function ValueRow({ label, children }: { label: string; children: React.ReactNode }) {
  const masked = useContext(MaskedContext);
  return <div className="value-row"><span>{label}</span><strong>{masked ? <MaskedValue /> : children}</strong></div>;
}
