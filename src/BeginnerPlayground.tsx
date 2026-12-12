import { useState } from 'react';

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

function Output({ children }: { children: React.ReactNode }) {
  return <div className="lab-output" aria-live="polite"><span>ERGEBNIS</span><div className="lab-output-value">{children}</div></div>;
}

export function BeginnerPlayground({ language, lessonIndex }: {
  language: string; lessonIndex: number;
}) {
  const [name, setName] = useState('Ada');
  const [number, setNumber] = useState(4);
  const [other, setOther] = useState(3);
  const [text, setText] = useState('Hallo');
  const [step, setStep] = useState(0);
  const [firstRule, setFirstRule] = useState(true);
  const [secondRule, setSecondRule] = useState(false);
  const [operator, setOperator] = useState<'&&' | '||'>('&&');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeOnly, setActiveOnly] = useState(true);
  const [minimum, setMinimum] = useState(8);
  const [sortDescending, setSortDescending] = useState(false);
  const [rowLimit, setRowLimit] = useState(2);
  const [nullOnly, setNullOnly] = useState(false);
  const [alias, setAlias] = useState('name');
  const [sqlRows, setSqlRows] = useState<Member[]>(members);
  const [newMemberName, setNewMemberName] = useState('Sam');

  if (lessonIndex < 0 || lessonIndex >= 14) return null;

  let title = 'Werte verfolgen';
  let controls: React.ReactNode = null;
  let result: React.ReactNode = null;

  if (language === 'SQL') {
    title = 'Erkunde die Abfrage';
    switch (lessonIndex) {
      case 0:
      case 3:
        controls = <TextControl label="Textwert" value={name} onChange={setName} />;
        result = <table className="result-table"><thead><tr><th>name</th></tr></thead><tbody><tr><td>{name}</td></tr></tbody></table>;
        break;
      case 1:
        controls = <NumberControl label="Zahlenwert" value={number} onChange={setNumber} />;
        result = <table className="result-table"><thead><tr><th>wert</th></tr></thead><tbody><tr><td>{number}</td></tr></tbody></table>;
        break;
      case 2:
        controls = <><NumberControl label="Linker Wert" value={number} onChange={setNumber} /><NumberControl label="Rechter Wert" value={other} onChange={setOther} /></>;
        result = <table className="result-table"><thead><tr><th>summe</th></tr></thead><tbody><tr><td>{number + other}</td></tr></tbody></table>;
        break;
      case 4:
        controls = <TextControl label="Spaltenname im Ergebnis" value={alias} onChange={setAlias} />;
        result = <table className="result-table"><thead><tr><th>{alias || '(ohne Namen)'}</th></tr></thead><tbody><tr><td>{name}</td></tr></tbody></table>;
        break;
      case 5:
        controls = <><TextControl label="Name" value={name} onChange={setName} /><NumberControl label="Punktzahl" value={number} onChange={setNumber} /></>;
        result = <table className="result-table"><thead><tr><th>name</th><th>punkte</th></tr></thead><tbody><tr><td>{name}</td><td>{number}</td></tr></tbody></table>;
        break;
      case 6:
        controls = <><TextControl label="Name für die neue Zeile" value={newMemberName} onChange={setNewMemberName} /><button className="outline-button" onClick={() => setSqlRows(rows => [...rows, { id: Math.max(0, ...rows.map(row => row.id)) + 1, name: newMemberName, active: true, score: 0, city: null }])}>Zeile einfügen</button></>;
        result = <table className="result-table"><thead><tr><th>name</th><th>active</th></tr></thead><tbody>{sqlRows.map(row => <tr key={row.id}><td>{row.name}</td><td>{String(row.active)}</td></tr>)}</tbody></table>;
        break;
      case 7:
        controls = <label className="lab-control">Spalte<select value={selectedIndex} onChange={event => setSelectedIndex(Number(event.target.value))}><option value={0}>name</option><option value={1}>score</option><option value={2}>city</option></select></label>;
        result = <table className="result-table"><thead><tr><th>{['name', 'score', 'city'][selectedIndex]}</th></tr></thead><tbody>{sqlRows.map(row => <tr key={row.id}><td>{String(row[['name', 'score', 'city'][selectedIndex] as keyof Member] ?? 'NULL')}</td></tr>)}</tbody></table>;
        break;
      case 8:
        controls = <div className="lab-toggles"><label><input type="checkbox" checked={activeOnly} onChange={event => setActiveOnly(event.target.checked)} />Nur aktive</label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>active</th></tr></thead><tbody>{sqlRows.filter(row => !activeOnly || row.active).map(row => <tr key={row.id}><td>{row.name}</td><td>{String(row.active)}</td></tr>)}</tbody></table>;
        break;
      case 9:
        controls = <NumberControl label="Mindestpunktzahl" value={minimum} onChange={setMinimum} />;
        result = <table className="result-table"><thead><tr><th>name</th><th>score</th></tr></thead><tbody>{sqlRows.filter(row => row.score >= minimum).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      case 10:
        controls = <div className="lab-toggles"><label><input type="checkbox" checked={activeOnly} onChange={event => setActiveOnly(event.target.checked)} />Aktiv</label><label><input type="checkbox" checked={minimum > 8} onChange={event => setMinimum(event.target.checked ? 9 : 8)} />Mindestens 9 Punkte</label><label>Verknüpfung<select value={operator} onChange={event => setOperator(event.target.value as '&&' | '||')}><option value="&&">UND</option><option value="||">ODER</option></select></label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>active</th><th>score</th></tr></thead><tbody>{sqlRows.filter(row => operator === '&&' ? (!activeOnly || row.active) && (minimum <= 8 || row.score >= 9) : (!activeOnly || row.active) || (minimum > 8 && row.score >= 9)).map(row => <tr key={row.id}><td>{row.name}</td><td>{String(row.active)}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      case 11:
        controls = <div className="lab-toggles"><label>Sortierung<select value={sortDescending ? 'desc' : 'asc'} onChange={event => setSortDescending(event.target.value === 'desc')}><option value="asc">Punkte aufsteigend</option><option value="desc">Punkte absteigend</option></select></label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>score</th></tr></thead><tbody>{[...sqlRows].sort((a, b) => sortDescending ? b.score - a.score : a.score - b.score).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      case 12:
        controls = <NumberControl label="Anzahl der Zeilen" value={rowLimit} min={1} max={sqlRows.length} onChange={setRowLimit} />;
        result = <table className="result-table"><thead><tr><th>name</th><th>score</th></tr></thead><tbody>{sqlRows.slice(0, rowLimit).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.score}</td></tr>)}</tbody></table>;
        break;
      case 13:
        controls = <div className="lab-toggles"><label><input type="checkbox" checked={nullOnly} onChange={event => setNullOnly(event.target.checked)} />Nur fehlende Städte</label></div>;
        result = <table className="result-table"><thead><tr><th>name</th><th>city</th></tr></thead><tbody>{sqlRows.filter(row => nullOnly ? row.city === null : row.city !== null).map(row => <tr key={row.id}><td>{row.name}</td><td>{row.city ?? 'NULL'}</td></tr>)}</tbody></table>;
        break;
    }
    return <InteractivePanel title={title} language={language}>{controls}<Output>{result}</Output></InteractivePanel>;
  }

  switch (lessonIndex) {
    case 0:
      title = 'Ändere den Wert von name';
      controls = <TextControl label="Wert für name" value={name} onChange={setName} />;
      result = <><ValueRow label="name enthält">{name}</ValueRow><Output>{name}</Output></>;
      break;
    case 1:
      title = 'Verändere einen Zahlenwert';
      controls = <NumberControl label="Zahlenwert" value={number} onChange={setNumber} />;
      result = <><ValueRow label="Gespeicherter Wert">{number}</ValueRow><Output>{number}</Output></>;
      break;
    case 2:
    case 5:
      title = lessonIndex === 2 ? 'Setze Textteile zusammen' : 'Setze Werte in eine Nachricht';
      controls = <><TextControl label="Nachricht" value={text} onChange={setText} /><TextControl label="Name" value={name} onChange={setName} /></>;
      result = <Output>{lessonIndex === 2 ? `${text} ${name}` : `${text}, ${name}!`}</Output>;
      break;
    case 3:
      title = 'Verfolge die Änderung';
      controls = <div className="trace-step"><p><strong>Schritt {Math.min(step + 1, 2)} von 2:</strong> {step === 0 ? 'status bekommt zuerst den Wert „offen“.' : 'status wird danach auf „fertig“ gesetzt.'}</p><button className="outline-button" onClick={() => setStep(step === 0 ? 1 : 0)}>{step === 0 ? 'Nächste Zuweisung' : 'Von vorn'}</button></div>;
      result = <><ValueRow label="Aktueller Wert von status">{step === 0 ? 'offen' : 'fertig'}</ValueRow><Output>{step === 0 ? 'offen' : 'fertig'}</Output></>;
      break;
    case 4:
      title = 'Verfolge die Rechnung';
      controls = <><NumberControl label="Preis je Stück" value={number} onChange={setNumber} /><NumberControl label="Anzahl" value={other} onChange={setOther} /></>;
      result = <><ValueRow label="Rechnung">{number} × {other}</ValueRow><Output>{number * other}</Output></>;
      break;
    case 6:
    case 7:
      title = 'Verändere den Vergleichswert';
      controls = <NumberControl label="Alter" value={number} onChange={setNumber} />;
      result = <><ValueRow label="Bedingung">{number} &gt;= 18</ValueRow><Output>{number >= 18 ? 'wahr — der if-Zweig läuft' : 'falsch — der if-Zweig wird übersprungen'}</Output></>;
      break;
    case 8:
      title = 'Sieh dir beide Wege an';
      controls = <><NumberControl label="Punktzahl" value={number} onChange={setNumber} min={0} /><ValueRow label="Regel">ab 50 bestanden</ValueRow></>;
      result = <Output>{number >= 50 ? 'if-Zweig: bestanden' : 'else-Zweig: weiter üben'}</Output>;
      break;
    case 9:
      title = 'Schalte Voraussetzungen um';
      controls = <div className="lab-toggles"><label><input type="checkbox" checked={firstRule} onChange={event => setFirstRule(event.target.checked)} />Angemeldet</label><label><input type="checkbox" checked={secondRule} onChange={event => setSecondRule(event.target.checked)} />Freigeschaltet</label><label>Verknüpfung<select value={operator} onChange={event => setOperator(event.target.value as '&&' | '||')}><option value="&&">UND</option><option value="||">ODER</option></select></label></div>;
      result = <><ValueRow label="Bedingung">{String(firstRule)} {operator} {String(secondRule)}</ValueRow><Output>{(operator === '&&' ? firstRule && secondRule : firstRule || secondRule) ? 'Zugang erlaubt' : 'Zugang gesperrt'}</Output></>;
      break;
    case 10: {
      const values = ['Ada', 'Mina', 'Lin'];
      controls = <NumberControl label="Index (Position ab 0)" value={selectedIndex} min={0} max={values.length - 1} onChange={value => setSelectedIndex(Math.max(0, Math.min(values.length - 1, value)))} />;
      result = <><div className="array-cells">{values.map((value, i) => <span className={selectedIndex === i ? 'array-cell selected' : 'array-cell'} key={value}><small>Index {i}</small>{value}</span>)}</div><Output>{values[selectedIndex]}</Output></>;
      break;
    }
    case 11: {
      const values = ['Ada', 'Mina', 'Lin'];
      controls = <div className="trace-step"><p>{step < values.length ? `Durchlauf ${step + 1}: i = ${step}, Ausgabe ${values[step]}` : 'Die Bedingung ist falsch. Die Schleife endet.'}</p><div className="trace-actions"><button className="outline-button" onClick={() => setStep(Math.min(values.length, step + 1))} disabled={step >= values.length}>Nächster Durchlauf</button><button className="outline-button" onClick={() => setStep(0)}>Zurücksetzen</button></div></div>;
      result = <><ValueRow label="Bisher ausgegeben">{values.slice(0, step).join(', ') || 'Noch nichts'}</ValueRow><Output>{step >= values.length ? 'Schleife beendet' : 'Schleife läuft'}</Output></>;
      break;
    }
    case 12:
    case 13:
      title = 'Verfolge den Funktionsaufruf';
      controls = <><NumberControl label="Eingabewert" value={number} onChange={setNumber} /><ValueRow label="Aufruf">{lessonIndex === 12 ? `verdoppeln(${number})` : `verdoppeln(wert: ${number})`}</ValueRow></>;
      result = <><div className="call-flow"><span>Argument <b>{number}</b></span><i>→</i><span>Parameter <b>wert = {number}</b></span><i>→</i><span>Rückgabe <b>{number * 2}</b></span></div><Output>{number * 2}</Output></>;
      break;
  }

  return <InteractivePanel title={title} language={language}>{controls}{result}</InteractivePanel>;
}

function InteractivePanel({ title, language, children }: { title: string; language: string; children: React.ReactNode }) {
  return <section className="beginner-playground" aria-label="Interaktive Mini-Übung">
    <div className="beginner-playground-head"><span>MINI-ÜBUNG</span><strong>{title}</strong></div>
    <div className="beginner-playground-body">{children}</div>
    <p>Vorschau zum Nachvollziehen — der Code wird nicht ausgeführt. {language === 'SQL' ? 'Die Tabelle enthält drei Beispieldatensätze.' : 'Die Vorschau zeigt nur diese kleine Codeidee.'}</p>
  </section>;
}

function ValueRow({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="value-row"><span>{label}</span><strong>{children}</strong></div>;
}
