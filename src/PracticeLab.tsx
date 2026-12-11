import { useState } from 'react';
import { LanguageEditor } from './LanguageEditor';
import { editorConfig } from './editorLanguages';
import { isNotes, readSaved, save } from './storage';

export function PracticeLab({ language }: { language: string }) {
  const [initial] = useState(() => readSaved('atelier-drafts', {}, isNotes));
  const [drafts, setDrafts] = useState(initial.value);
  const [error, setError] = useState(initial.error);
  const [confirmReset, setConfirmReset] = useState(false);
  const config = editorConfig(language);
  const value = drafts[language] ?? config.starter;

  function update(text: string) {
    const next = { ...drafts, [language]: text };
    setDrafts(next);
    setError(!save('atelier-drafts', next));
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
    <p className="eyebrow">PRACTICE / {language.toUpperCase()}</p>
    <h1>{language} editor</h1>
    {error && <p className="storage-warning" role="alert">Draft could not be loaded or saved. Download a copy before leaving this page.</p>}
    <div className="lab-actions">
      <button className="primary-button" onClick={download}>Download {config.file}</button>
      <button className="outline-button" onClick={() => setConfirmReset(true)}>Restore starter</button>
    </div>
    {confirmReset && <div className="storage-warning">Replace the current {language} draft with its starter?
      <button onClick={() => { update(config.starter); setConfirmReset(false); }}>Replace draft</button>
      <button onClick={() => setConfirmReset(false)}>Keep draft</button>
    </div>}
    <LanguageEditor key={language} value={value} onChange={update} language={language} label={`${language} source code`} />
    {language === 'SQL' && <aside className="schema-panel"><h2>Starter schema</h2><code>members(id INTEGER, name TEXT, active INTEGER)</code><p>The starter creates this table and inserts Ada and Grace. Run it in a fresh database.</p></aside>}
    <details className="run-help"><summary>Run locally</summary><p>Requires the {language === 'SQL' ? 'SQLite CLI' : `${language} toolchain`}. This editor does not execute code.</p><pre>{config.command}</pre></details>
  </section>;
}
