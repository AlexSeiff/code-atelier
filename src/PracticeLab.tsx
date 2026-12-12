import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageEditor } from './LanguageEditor';
import { editorConfig } from './editorLanguages';
import { isString, parseEntries, readStored, updateEntry } from './storage';

const draftsKey = 'atelier-drafts';
const parseDrafts = (raw: string | null) => parseEntries(raw, isString);

export function PracticeLab({ language }: { language: string }) {
  const { t, i18n } = useTranslation();
  const [initial] = useState(() => readStored(draftsKey, parseDrafts));
  const [drafts, setDrafts] = useState(initial.value);
  const [error, setError] = useState(initial.error);
  const [confirmReset, setConfirmReset] = useState(false);
  const config = editorConfig(language);
  const starter = useMemo(() => config.starter(t), [config, t]);
  const value = drafts[language] ?? starter;

  function update(text: string) {
    const saved = updateEntry(draftsKey, [language], text, parseDrafts);
    setDrafts(saved.value ?? { ...drafts, [language]: text });
    setError(!saved.ok);
  }

  function download() {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = config.file;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <section className="alternate-page">
    <p className="eyebrow">{t('app.lab.eyebrow', { language: language.toUpperCase() })}</p>
    <h1>{t('app.lab.title', { language })}</h1>
    <p className="alternate-lead">{t('app.lab.lead')}</p>
    {error && <p className="storage-warning" role="alert">{t('app.lab.storageError')}</p>}
    <div className="lab-actions">
      <button className="primary-button" onClick={download}>{t('app.lab.download', { file: config.file })}</button>
      <button className="outline-button" onClick={() => setConfirmReset(true)}>{t('app.lab.restore')}</button>
    </div>
    {confirmReset && <div className="storage-warning">{t('app.lab.confirm', { language })}
      <button onClick={() => { update(starter); setConfirmReset(false); }}>{t('app.lab.replace')}</button>
      <button onClick={() => setConfirmReset(false)}>{t('app.lab.keep')}</button>
    </div>}
    <LanguageEditor key={`${language}:${i18n.language}`} value={value} onChange={update} language={language} label={t('app.lab.editorAria', { language })} />
    {language === 'SQL' && <aside className="schema-panel"><h2>{t('app.lab.sqlTitle')}</h2><p>{t('app.lab.sqlBody')}</p><pre>CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT, active INTEGER);</pre></aside>}
    <details className="run-help"><summary>{t('app.lab.runSummary')}</summary><p>{t('app.lab.runRequires', { tools: language === 'SQL' ? t('app.lab.sqlTools') : t('app.lab.otherTools', { language }) })}</p><pre>{config.command}</pre></details>
  </section>;
}
