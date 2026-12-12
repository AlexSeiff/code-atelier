import { useState } from 'react';
import './program-trace.css';

// Each route shows one common way to run the language.
const routes: Record<string, string[]> = {
  JavaScript: ['JavaScript-Datei', 'JavaScript-Engine im Browser', 'Browserkonsole'],
  TypeScript: ['TypeScript-Datei', 'TypeScript-Compiler erzeugt JavaScript', 'JavaScript-Engine', 'Konsole'],
  Python: ['Python-Datei', 'Python-Interpreter', 'Terminal'],
  Java: ['Java-Datei', 'Compiler erzeugt Bytecode', 'Java Virtual Machine', 'Terminal'],
  Rust: ['Rust-Datei', 'Compiler baut ein ausführbares Programm', 'Programm läuft', 'Terminal'],
  'C#': ['C#-Datei', 'Compiler erzeugt Zwischencode', '.NET-Laufzeit', 'Terminal'],
  Go: ['Go-Datei', 'go run kompiliert das Programm', 'Programm läuft', 'Terminal'],
  SQL: ['SQL-Abfrage', 'Datenbank wertet SELECT aus', 'Ergebnistabelle'],
};

export function ProgramTrace({ language, code }: { language: string; code: string }) {
  const [step, setStep] = useState(0);
  const sql = language === 'SQL';
  const lines = code.split('\n');
  const assignment = lines.findIndex(line => line.includes('Ada'));
  const selectedLine = step === 0 ? -1 : assignment + (sql ? 0 : step - 1);
  const captions = sql
    ? ['Die Abfrage liegt bereit.', 'SELECT wählt den Text Ada aus.', 'AS name gibt der Ergebnisspalte die Überschrift name.']
    : ['Der Programmablauf hat noch nicht begonnen.', 'Die markierte Zeile bindet den Text Ada an den Namen name.', 'Die Ausgabe liest name. Der gespeicherte Text bleibt gleich.'];
  return <section className="program-trace" aria-label="Programmablauf">
    <h3>Wie kommt Ada ins Ergebnis?</h3>
    <div className="trace-source">{lines.map((line, i) =>
      <div key={i} aria-current={selectedLine === i ? 'step' : undefined}>
        <span aria-hidden="true">{i + 1}</span><code>{line}</code>
      </div>)}</div>
    <div aria-live="polite">
      <p>Schritt {step + 1}/3 · {captions[step]}</p>
      <div className="trace-states">
        <div><small>{sql ? 'Ausgewählter Wert' : 'Variable name'}</small><b>{step > 0 ? 'Ada' : '—'}</b></div>
        <span aria-hidden="true">→</span>
        <div><small>{sql ? 'Ergebnistabelle' : 'Ausgabe'}</small>{sql && step === 2
          ? <table><thead><tr><th>name</th></tr></thead><tbody><tr><td>Ada</td></tr></tbody></table>
          : <b>{step === 2 ? 'Ada' : '—'}</b>}</div>
      </div>
    </div>
    <div className="trace-actions">
      <button className="outline-button" disabled={step === 0} onClick={() => setStep(step - 1)}>Schritt zurück</button>
      <button className="outline-button" disabled={step === 2} onClick={() => setStep(step + 1)}>Schritt weiter</button>
    </div>
    <details><summary>Wie läuft {language}?</summary>
      <ol className="language-route">{routes[language].map(stage => <li key={stage}>{stage}</li>)}</ol>
    </details>
  </section>;
}
