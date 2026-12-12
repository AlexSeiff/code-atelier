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
    <p className="eyebrow">ÜBUNGSLABOR / {language.toUpperCase()}</p>
    <h1>{language}-Code verstehen</h1>
    <p className="alternate-lead">Lies und verfolge den Startcode. Nutze den Editor für Notizen oder kleine eigene Änderungen.</p>
    {error && <p className="storage-warning" role="alert">Entwurf konnte nicht gelesen oder gespeichert werden. Lade eine Kopie herunter, bevor du die Seite verlässt.</p>}
    <div className="lab-actions">
      <button className="primary-button" onClick={download}>{config.file} herunterladen</button>
      <button className="outline-button" onClick={() => setConfirmReset(true)}>Startcode wiederherstellen</button>
    </div>
    {confirmReset && <div className="storage-warning">Deinen {language}-Entwurf durch den Startcode ersetzen?
      <button onClick={() => { update(config.starter); setConfirmReset(false); }}>Entwurf ersetzen</button>
      <button onClick={() => setConfirmReset(false)}>Entwurf behalten</button>
    </div>}
    <LanguageEditor key={language} value={value} onChange={update} language={language} label={`${language}-Quellcode`} />
    {language === 'SQL' && <aside className="schema-panel"><h2>Später mit Tabellen üben</h2><p>Das Startbeispiel benötigt keine Tabelle. Für die vorgeschlagenen Tabellen- und Spaltennamen kannst du dieses Schema in einer frischen Datenbank anlegen:</p><pre>CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT, active INTEGER);</pre></aside>}
    <details className="run-help"><summary>Lokal ausführen</summary><p>Erfordert {language === 'SQL' ? 'die SQLite-Kommandozeile' : `die ${language}-Werkzeuge`}. Der Editor führt den Code nicht aus.</p><pre>{config.command}</pre></details>
  </section>;
}
