import { useEffect, useId, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { highlightCode } from '../CodeBlock';
import { languageNames as languages } from '../languages';
import { isString, parseEntries, readStored, updateEntry, useStorageSync, type Read } from '../storage';
import { useDiffScenarios } from './en';
import { parseUnifiedDiff, type ParsedRow } from './parseDiff';
import { gradeScenario, isChangedRow, type DiffPattern, type DiffRow } from './scenarios';
import './ai-diff.css';

const questionKeys = ['behavior', 'assumptions', 'edgeCases', 'test'] as const;
type QuestionKey = (typeof questionKeys)[number];
type Answers = Partial<Record<QuestionKey, string>>;
interface Draft { diff: string; answers: Answers; updatedAt?: number }
/**
 * The one own review in progress. The older 'atelier-diff-notes' (answers keyed by a hash of the
 * diff) is no longer written but left in storage untouched.
 */
const draftKey = 'atelier-diff-review';
const draftFields = ['diff', 'answers', 'updatedAt'] as const;

// Keeps every readable field when another one is damaged.
function parseDraft(raw: string | null): Read<Draft> {
  const fields = parseEntries(raw, (value): value is unknown => value !== undefined);
  const { diff, answers, updatedAt } = fields.value;
  const readAnswers = parseEntries(answers === undefined ? null : JSON.stringify(answers), isString);
  return {
    value: {
      diff: isString(diff) ? diff : '',
      answers: Object.fromEntries(Object.entries(readAnswers.value).filter(([key]) => (questionKeys as readonly string[]).includes(key))),
      updatedAt: typeof updatedAt === 'number' ? updatedAt : undefined,
    },
    error: fields.error || readAnswers.error || (diff !== undefined && !isString(diff)),
  };
}

const extensions: Record<string, string> = {
  js: 'JavaScript', jsx: 'JavaScript', mjs: 'JavaScript', cjs: 'JavaScript', ts: 'TypeScript', tsx: 'TypeScript',
  py: 'Python', java: 'Java', rs: 'Rust', cs: 'C#', go: 'Go', sql: 'SQL',
};
const languageOfPath = (path: string, fallback: string) => extensions[path.split('.').pop()?.toLowerCase() ?? ''] ?? fallback;

const exampleDiff = `diff --git a/src/cart.js b/src/cart.js
--- a/src/cart.js
+++ b/src/cart.js
@@ -1,5 +1,5 @@
 export function addItem(cart, item, quantity = 1) {
-  if (quantity <= 0) throw new RangeError('quantity');
+  const amount = Math.max(quantity, 1);
+  cart.items.push({ ...item, quantity: amount });
-  cart.items.push({ ...item, quantity });
   return cart;
 }
`;

/** One side of a row: highlighted code, or an explicit gap for pure insertions and deletions. */
function CodeCell({ code, language, side }: { code: string | null; language: string; side: 'before' | 'after' }) {
  const { t } = useTranslation();
  const label = side === 'before' ? t('app.diff.before') : t('app.diff.after');
  if (code === null) return <span className={`diff-cell diff-gap diff-${side}`}><span className="diff-sr">{label}: {t('app.diff.noLine')}</span></span>;
  // highlightCode escapes the source, so only its own markup reaches the DOM.
  return <span className={`diff-cell diff-${side}`}>
    <span className="diff-sr">{label}: </span>
    <code className="hljs diff-code" dangerouslySetInnerHTML={{ __html: highlightCode(code, language) || ' ' }} />
  </span>;
}

function rowKind(row: DiffRow) {
  return !isChangedRow(row) ? 'context' : row.original === null ? 'insert' : row.changed === null ? 'delete' : 'change';
}

function DiffHead() {
  const { t } = useTranslation();
  return <div className="diff-head" aria-hidden="true"><span /><span>{t('app.diff.before')}</span><span>{t('app.diff.after')}</span></div>;
}

function usePatternLabel() {
  const { t } = useTranslation();
  // Literal keys keep the locale files statically checkable by x18n.
  return (pattern: DiffPattern) =>
    pattern === 'Verschluckte Fehler' ? t('app.diff.patterns.swallowed')
      : pattern === 'Stille Default-Änderungen' ? t('app.diff.patterns.silentDefault')
        : pattern === 'Grenzwert geändert' ? t('app.diff.patterns.boundary')
          : pattern === 'Name verschattet' ? t('app.diff.patterns.shadowed')
            : pattern === 'Ungeprüfte Eingaben' ? t('app.diff.patterns.unchecked')
              : t('app.diff.patterns.dependency');
}

function Exercises({ language }: { language: string }) {
  const { t } = useTranslation();
  const scenarios = useDiffScenarios(language);
  const patternLabel = usePatternLabel();
  const [index, setIndex] = useState(0);
  const [marked, setMarked] = useState<Set<number>>(() => new Set());
  const [checked, setChecked] = useState(false);
  const instructionsId = useId();
  const scenario = scenarios[index % scenarios.length];
  const grade = useMemo(() => gradeScenario(scenario, marked), [scenario, marked]);

  useEffect(() => { setIndex(0); setMarked(new Set()); setChecked(false); }, [language]);

  function toggle(row: number) {
    const next = new Set(marked);
    if (next.has(row)) next.delete(row); else next.add(row);
    setMarked(next);
    setChecked(false);
  }

  function nextScenario() {
    setIndex((index + 1) % scenarios.length);
    setMarked(new Set());
    setChecked(false);
  }

  const feedback = (row: number) => {
    const result = grade.results.find(item => item.index === row);
    if (!checked || !result) return null;
    const text = result.changesBehavior
      ? result.marked ? t('app.diff.feedback.hit') : t('app.diff.feedback.missed')
      : result.marked ? t('app.diff.feedback.falseAlarm') : t('app.diff.feedback.cosmetic');
    return { text, correct: result.marked === result.changesBehavior };
  };

  return <section className="diff-exercise" aria-labelledby="diff-scenario-title">
    <div className="diff-scenario-bar">
      <div><span className="diff-count">{t('app.diff.exerciseCount', { index: index + 1, total: scenarios.length })}</span>
        <h2 id="diff-scenario-title">{scenario.title}</h2></div>
      <button className="outline-button" onClick={nextScenario}>{t('app.diff.next')}</button>
    </div>
    <p className="diff-instructions" id={instructionsId}>{t('app.diff.instructions')}</p>
    <DiffHead />
    <ol className="diff-table">
      {scenario.rows.map((row, i) => {
        const kind = rowKind(row);
        const cells = <>
          <span className="diff-number">{t('app.diff.row', { number: i + 1 })}</span>
          <CodeCell code={row.original} language={language} side="before" />
          <CodeCell code={row.changed} language={language} side="after" />
        </>;
        if (kind === 'context') return <li key={i} className="diff-line diff-context"><div className="diff-row">{cells}</div></li>;
        const note = feedback(i);
        const pressed = marked.has(i);
        return <li key={i} className={`diff-line diff-${kind}`}>
          <button className={`diff-row diff-toggle ${pressed ? 'is-marked' : ''}`} aria-pressed={pressed}
            aria-describedby={note ? `${instructionsId}-f${i}` : instructionsId} onClick={() => toggle(i)}>
            {cells}
            {pressed && <span className="diff-mark">{t('app.diff.changesBehavior')}</span>}
          </button>
          {note && <p id={`${instructionsId}-f${i}`} className={`diff-feedback ${note.correct ? 'is-correct' : 'is-wrong'}`}>{note.correct ? '✓ ' : '✗ '}{note.text}</p>}
        </li>;
      })}
    </ol>
    <div className="lab-actions"><button className="primary-button" onClick={() => setChecked(true)}>{t('app.diff.check')}</button></div>
    <div role="status" className="diff-status">
      {checked && <div className={`diff-result ${grade.correct === grade.total ? 'is-success' : ''}`}>
        <p className="diff-score">{t('app.diff.score', { correct: grade.correct, total: grade.total })}</p>
        {grade.correct === grade.total && <p>{t('app.diff.success')}</p>}
        {grade.missed && <p>{t('app.diff.missedHint')}</p>}
        {grade.falseAlarm && <p>{t('app.diff.falseAlarmHint')}</p>}
        <p className="diff-pattern">{t('app.diff.pattern', { pattern: patternLabel(scenario.pattern) })}</p>
        <p>{scenario.explanation}</p>
      </div>}
    </div>
  </section>;
}

function OwnDiff({ language }: { language: string }) {
  const { t } = useTranslation();
  const [initial] = useState(() => readStored(draftKey, parseDraft));
  const [draft, setDraft] = useState<Draft>(initial.value);
  const [storageError, setStorageError] = useState(initial.error);
  const { diff: text, answers } = draft;
  const files = useMemo(() => parseUnifiedDiff(text), [text]);
  const inputId = useId();
  const started = Boolean(text || Object.values(answers).some(Boolean));

  useStorageSync([draftKey], () => setDraft(readStored(draftKey, parseDraft).value));

  // Each field is written on its own, so another tab's edits to the other fields survive.
  function write(path: string[], value: unknown, local: Draft) {
    let saved = updateEntry(draftKey, path, value, parseDraft);
    if (saved.ok) saved = updateEntry(draftKey, ['updatedAt'], Date.now(), parseDraft);
    setDraft(saved.value ?? local);
    setStorageError(!saved.ok);
  }

  const setText = (diff: string) => write(['diff'], diff, { ...draft, diff });
  const answer = (key: QuestionKey, value: string) =>
    write(['answers', key], value, { ...draft, answers: { ...answers, [key]: value } });

  function startOver() {
    if (!window.confirm(t('app.diff.own.startOverConfirm'))) return;
    let ok = true;
    for (const field of draftFields) ok = updateEntry(draftKey, [field], undefined, parseDraft).ok && ok;
    setDraft({ diff: '', answers: {} });
    setStorageError(!ok);
  }

  const question = (key: QuestionKey) =>
    key === 'behavior' ? t('app.diff.own.questions.behavior')
      : key === 'assumptions' ? t('app.diff.own.questions.assumptions')
        : key === 'edgeCases' ? t('app.diff.own.questions.edgeCases')
          : t('app.diff.own.questions.test');

  return <section className="diff-own">
    <label className="diff-label" htmlFor={inputId}>{t('app.diff.own.label')}</label>
    <p className="diff-hint" id={`${inputId}-hint`}>{t('app.diff.own.hint')}</p>
    <textarea id={inputId} className="diff-input" aria-describedby={`${inputId}-hint`} spellCheck={false} value={text} onChange={event => setText(event.target.value)} />
    <div className="lab-actions">
      <button className="outline-button" onClick={() => setText(exampleDiff)}>{t('app.diff.own.example')}</button>
      <button className="outline-button" disabled={!text} onClick={() => setText('')}>{t('app.diff.own.clear')}</button>
      <button className="outline-button diff-start-over" disabled={!started} onClick={startOver}>{t('app.diff.own.startOver')}</button>
    </div>
    {storageError && <p className="storage-warning" role="alert">{t('app.diff.own.storageError')}</p>}
    {text.trim() && !files.length && <p className="storage-warning" role="status">{t('app.diff.own.empty')}</p>}
    {files.map((file, f) => {
      const fileLanguage = languageOfPath(file.newPath === '/dev/null' ? file.oldPath : file.newPath, language);
      return <article className="diff-file" key={f}>
        <h2 className="diff-file-name">{file.newPath && file.newPath !== '/dev/null' ? file.newPath : file.oldPath || t('app.diff.own.unnamed')}</h2>
        {file.hunks.map((hunk, h) => <div key={h} className="diff-hunk">
          <p className="diff-hunk-header">{hunk.header}</p>
          <DiffHead />
          <ol className="diff-table">{hunk.rows.map((row: ParsedRow, r) =>
            <li key={r} className={`diff-line diff-${rowKind(row)}`}><div className="diff-row">
              <span className="diff-number"><span className="diff-sr">{t('app.diff.row', { number: r + 1 })}</span><span className="diff-line-numbers" aria-hidden="true"><span>{row.oldLine ?? ''}</span><span>{row.newLine ?? ''}</span></span></span>
              <CodeCell code={row.original} language={fileLanguage} side="before" />
              <CodeCell code={row.changed} language={fileLanguage} side="after" />
            </div></li>)}</ol>
        </div>)}
      </article>;
    })}
    {files.length > 0 && <section className="diff-checklist" aria-labelledby={`${inputId}-checklist`}>
      <h2 id={`${inputId}-checklist`}>{t('app.diff.own.checklist')}</h2>
      <p className="diff-hint">{t('app.diff.own.checklistLead')}</p>
      {questionKeys.map(key => <label key={key} className="diff-question">
        <span>{question(key)}</span>
        <textarea value={answers[key] ?? ''} onChange={event => answer(key, event.target.value)} />
      </label>)}
    </section>}
  </section>;
}

export function DiffReviewer({ language: initialLanguage }: { language: string }) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<'exercises' | 'own'>('exercises');
  const selectId = useId();
  const [language, setLanguage] = useState(languages.includes(initialLanguage) ? initialLanguage : languages[0]);

  useEffect(() => { if (languages.includes(initialLanguage)) setLanguage(initialLanguage); }, [initialLanguage]);

  return <section className="alternate-page diff-page">
    <p className="eyebrow">{t('app.diff.eyebrow')}</p>
    <h1>{t('app.diff.title')}</h1>
    <p className="alternate-lead">{t('app.diff.lead')}</p>
    <div className="diff-controls">
      <div className="diff-modes" role="group" aria-label={t('app.diff.modeAria')}>
        <button aria-pressed={mode === 'exercises'} onClick={() => setMode('exercises')}>{t('app.diff.modeExercises')}</button>
        <button aria-pressed={mode === 'own'} onClick={() => setMode('own')}>{t('app.diff.modeOwn')}</button>
      </div>
      <div className="diff-language">
        <label htmlFor={selectId}>{t('app.diff.languageLabel')}</label>
        <select id={selectId} value={language} onChange={event => setLanguage(event.target.value)}>{languages.map(name => <option key={name}>{name}</option>)}</select>
      </div>
    </div>
    {mode === 'exercises' ? <Exercises language={language} /> : <OwnDiff language={language} />}
  </section>;
}
