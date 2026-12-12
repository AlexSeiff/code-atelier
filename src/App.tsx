import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { isNotes, isStrings, readSaved, save } from './storage';
import { CodeBlock } from './CodeBlock';
import { BeginnerPlayground } from './BeginnerPlayground';
import { ProgramTrace } from './ProgramTrace';
import { curricula, findSavedLesson, lessonKey } from './curriculum';

const NotesEditor = lazy(() => import('./NotesEditor').then(module => ({ default: module.NotesEditor })));
const PracticeLab = lazy(() => import('./PracticeLab').then(module => ({ default: module.PracticeLab })));

const languages = [
  { name: 'JavaScript', mark: 'JS', color: '#e9bd42', tagline: 'Mit Variablen anfangen. Schritt für Schritt das Web verstehen.' },
  { name: 'TypeScript', mark: 'TS', color: '#528bd4', tagline: 'Werte verstehen, dann mit Typen verlässlich modellieren.' },
  { name: 'Python', mark: 'Py', color: '#5593a6', tagline: 'Von der ersten Variable zu verständlichen Programmen.' },
  { name: 'Java', mark: '☕', color: '#d88350', tagline: 'Erst Werte und Entscheidungen, später Klassen und die JVM.' },
  { name: 'Rust', mark: 'Rs', color: '#bf7950', tagline: 'Klein anfangen. Ownership und sichere Systeme später erschließen.' },
  { name: 'C#', mark: 'C#', color: '#8a72bb', tagline: 'Von einfachen Ausgaben zu strukturierten .NET-Anwendungen.' },
  { name: 'Go', mark: 'Go', color: '#2096a6', tagline: 'Vom ersten Wert zu nebenläufigen, verlässlichen Diensten.' },
  { name: 'SQL', mark: 'SQL', color: '#4b927d', tagline: 'Mit einzelnen Werten beginnen, dann Tabellen und Abfragen verstehen.' },
];
const navigation = [
  ['◫', 'Overview', 'Übersicht'],
  ['◎', 'Learning paths', 'Lernpfade'],
  ['⌘', 'Practice lab', 'Übungslabor'],
  ['▤', 'My notes', 'Meine Notizen'],
] as const;

export default function App() {
  const [initial] = useState(() => {
    const completed = readSaved('atelier-completed', [], isStrings);
    const notes = readSaved('atelier-notes', {}, isNotes);
    let language = 'JavaScript';
    let error = completed.error || notes.error;
    try { language = localStorage.getItem('atelier-language') || language; } catch { error = true; }
    return { completed: completed.value, notes: notes.value, language, error };
  });
  const [languageName, setLanguageName] = useState(initial.language);
  const [activeNav, setActiveNav] = useState('Overview');
  const [activeTrack, setActiveTrack] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [lessonOpen, setLessonOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState<string[]>(initial.completed);
  const [notes, setNotes] = useState<Record<string, string>>(initial.notes);
  const [storageError, setStorageError] = useState(initial.error);
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [notice, setNotice] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const language = languages.find(item => item.name === languageName) ?? languages[0];
  const activeNavLabel = navigation.find(([, key]) => key === activeNav)?.[2] ?? 'Übersicht';
  const tracks = curricula[language.name];
  const track = tracks[activeTrack];
  const lesson = track.lessons[lessonIndex];
  const currentKey = lessonKey(language.name, lesson.id);
  const isComplete = (id: string) => completed.includes(lessonKey(language.name, id));
  const trackProgress = (index: number) => tracks[index].lessons.filter(item => isComplete(item.id)).length;
  const totalDone = tracks.reduce((sum, _, i) => sum + trackProgress(i), 0);
  const totalLessons = tracks.reduce((sum, item) => sum + item.lessons.length, 0);
  const percentage = Math.round(totalDone / totalLessons * 100);
  const resumeTrack = Math.max(0, tracks.findIndex((item, i) => trackProgress(i) < item.lessons.length));
  const resumeLesson = (index: number) => Math.max(0, tracks[index].lessons.findIndex(item => !isComplete(item.id)));
  const nextLesson = tracks[resumeTrack].lessons[resumeLesson(resumeTrack)];
  const searchResults = tracks.flatMap((item, trackIndex) => item.lessons.map((entry, index) => ({ ...entry, trackIndex, index, path: item.title })))
    .filter(result => `${result.title} ${result.path} ${result.body}`.toLocaleLowerCase('de').includes(search.trim().toLocaleLowerCase('de')));
  const savedNotes = Object.entries(notes).filter(([, text]) => text.trim());
  const oldProgress = completed.some(key => !key.includes(':v2:'));

  useEffect(() => {
    setShowAnswer(false);
    setSelectedAnswer(null);
    dialog.current?.querySelector('.lesson-scroll')?.scrollTo(0, 0);
  }, [currentKey, lessonOpen]);

  useEffect(() => {
    const keyboard = (event: KeyboardEvent) => {
      if (!lessonOpen && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.current?.focus();
      }
    };
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  }, [lessonOpen]);

  useEffect(() => {
    if (!lessonOpen) return;
    dialog.current?.showModal();
    return () => { dialog.current?.close(); opener.current?.focus(); };
  }, [lessonOpen]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 2400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function persist(key: string, value: unknown) {
    if (!save(key, value)) setStorageError(true);
  }

  function chooseLanguage(name: string) {
    setLanguageName(name);
    setActiveTrack(0);
    setLessonIndex(0);
    try { localStorage.setItem('atelier-language', name); } catch { setStorageError(true); }
  }

  function openLesson(trackIndex = resumeTrack, index = resumeLesson(trackIndex)) {
    opener.current = document.activeElement as HTMLElement | null;
    setActiveTrack(trackIndex);
    setLessonIndex(index);
    setSearch('');
    setLessonOpen(true);
  }

  function completeLesson() {
    const updated = completed.includes(currentKey) ? completed : [...completed, currentKey];
    setCompleted(updated);
    persist('atelier-completed', updated);
    setNotice('Lektion abgeschlossen');
  }

  function updateNote(text: string) {
    const updated = { ...notes, [currentKey]: text };
    setNotes(updated);
    persist('atelier-notes', updated);
  }

  function advance() {
    if (lessonIndex < track.lessons.length - 1) setLessonIndex(lessonIndex + 1);
    else if (activeTrack < tracks.length - 1) { setActiveTrack(activeTrack + 1); setLessonIndex(0); }
    else setLessonOpen(false);
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#" onClick={() => setActiveNav('Overview')}>
        <span className="brand-mark">&lt;/&gt;</span><span>code<span className="brand-light">atelier</span></span>
      </a>
      <div className="side-label">DEIN LERNBEREICH</div>
      <nav className="main-nav" aria-label="Hauptnavigation">
        {navigation.map(([icon, key, label]) =>
          <button key={key} aria-current={activeNav === key ? 'page' : undefined} className={`nav-item ${activeNav === key ? 'selected' : ''}`} onClick={() => setActiveNav(key)}>
            <span className="nav-icon" aria-hidden="true">{icon}</span>{label}
          </button>)}
      </nav>
      <div className="side-label language-label">PROGRAMMIERSPRACHEN</div>
      <div className="language-list">{languages.map(item =>
        <button key={item.name} className={`language-row ${language.name === item.name ? 'active' : ''}`} onClick={() => chooseLanguage(item.name)}>
          <span className="language-mark" style={{ '--lang-color': item.color } as React.CSSProperties}>{item.mark}</span>{item.name}
          {language.name === item.name && <span className="active-dot" />}
        </button>)}</div>
      <div className="sidebar-bottom"><div className="streak-card"><span className="streak-number">{totalDone} / {totalLessons} Lektionen in {language.name}</span></div></div>
    </aside>

    <main className="main-content">
      <header className="topbar">
        <div className="breadcrumbs"><span>Lernbereich</span><span>/</span><strong>{activeNavLabel}</strong></div>
        <div className="topbar-actions">
          <label className="search-box"><span>⌕</span><input ref={searchInput} aria-label="Lektionen suchen" placeholder="Lektionen suchen…" value={search} onChange={event => setSearch(event.target.value)} /><kbd>Strg K</kbd></label>
          <select aria-label="Programmiersprache wählen" value={language.name} onChange={event => chooseLanguage(event.target.value)}>{languages.map(item => <option key={item.name}>{item.name}</option>)}</select>
        </div>
      </header>
      <div className="page-wrap">
        {storageError && <p className="storage-warning" role="alert">Gespeicherte Daten konnten nicht gelesen oder geschrieben werden. Änderungen gehen beim Neuladen möglicherweise verloren. <button onClick={() => {
          const ok = save('atelier-completed', completed) && save('atelier-notes', notes);
          let languageSaved = false;
          try { localStorage.setItem('atelier-language', language.name); languageSaved = true; } catch { /* Keep the warning. */ }
          setStorageError(!ok || !languageSaved);
        }}>Erneut speichern</button></p>}
        {search.trim() && <section className="search-results" aria-label="Suchergebnisse"><h2>Lektionen</h2>
          {searchResults.length ? searchResults.map(result => <button key={result.id} onClick={() => openLesson(result.trackIndex, result.index)}>{result.title}<small>{result.path}</small></button>) : <p>Keine passenden Lektionen</p>}
        </section>}

        {activeNav === 'Overview' && <>
          <section className="welcome-row">
            <div><p className="eyebrow">SCHRITT FÜR SCHRITT</p><h1>Klein anfangen.<br /><em>Code verstehen.</em></h1></div>
            <div className="progress-ring" aria-label={`${percentage} Prozent Fortschritt für ${language.name}`}><svg viewBox="0 0 100 100"><circle className="ring-track" cx="50" cy="50" r="42" /><circle className="ring-progress" style={{ strokeDashoffset: 264 * (1 - percentage / 100) }} cx="50" cy="50" r="42" /></svg><span><strong>{percentage}%</strong><small>{language.name}</small></span></div>
          </section>
          <section className="language-banner">
            <div className="banner-copy"><span className="section-kicker">DEIN LERNPFAD</span><h2>{language.name}</h2><p>{language.tagline}</p></div>
            <div className="banner-controls"><button className="text-button" onClick={() => setActiveNav('Learning paths')}>{totalLessons} Lektionen ansehen ↗</button></div>
          </section>
          <div className="learning-sequence" aria-label="Lernreihenfolge">
            {(language.name === 'SQL'
              ? ['Werte lesen', 'Spalten verstehen', 'Tabellen verbinden', 'Ergebnisse filtern', 'Abfragen prüfen', 'Änderungen bewerten']
              : ['Werte erkennen', 'Abläufe verfolgen', 'Bedingungen lesen', 'Funktionen verstehen', 'Code verknüpfen', 'Änderungen prüfen']).map((item, i) => <span key={item}><small>{i + 1}</small>{item}</span>)}
          </div>
          {oldProgress && <p className="curriculum-info">Der Lernpfad wurde neu aufgebaut. Alte Notizen bleiben unter „Meine Notizen“ erhalten; frühere Abschlüsse werden nicht auf neue Inhalte übertragen.</p>}
          <section className="continue-card">
            <div className="continue-label">{totalDone === totalLessons ? 'ALLES ABGESCHLOSSEN · WIEDERHOLEN' : 'DEIN NÄCHSTER SCHRITT'}</div>
            <div className="continue-main"><div className="continue-number">{String(resumeLesson(resumeTrack) + 1).padStart(2, '0')}<span>/ {tracks[resumeTrack].lessons.length}</span></div>
              <div className="continue-text"><h3>{nextLesson.title}</h3><p>{tracks[resumeTrack].title} · ca. {nextLesson.minutes} Min.</p></div>
              <button className="continue-button" onClick={() => openLesson()}>{totalDone ? 'Weiterlernen' : 'Erste Lektion starten'} →</button>
            </div><div className="continue-progress"><span style={{ width: `${percentage}%` }} /></div>
          </section>
          <section className="section-block"><div className="section-heading"><h2>Deine Lernabschnitte</h2><button className="view-link" onClick={() => setActiveNav('Learning paths')}>Alle Lektionen ↗</button></div>
            <div className="track-grid">{tracks.map((item, i) =>
              <button className={`track-card ${i === 0 ? 'track-featured' : ''}`} key={item.id} onClick={() => openLesson(i, resumeLesson(i))}>
                <div className="track-card-top"><span className={`track-symbol symbol-${i}`}>{item.icon}</span><span>↗</span></div>
                <span className="track-level">{item.level}</span><h3>{item.title}</h3><p>{item.description}</p>
                <div className="track-meta">{trackProgress(i)} / {item.lessons.length} abgeschlossen</div>
                <div className="track-progress"><span style={{ width: `${trackProgress(i) / item.lessons.length * 100}%` }} /></div>
              </button>)}</div>
          </section>
          <section className="bottom-grid"><div className="daily-card"><div className="daily-icon">◉</div><div><h3>Ohne Vorkenntnisse starten</h3><p>Lesen, nachvollziehen, selbst einschätzen.</p></div><button onClick={() => openLesson(0, 0)} aria-label="Erste Lektion öffnen">→</button></div>
            <div className="ai-card"><div className="ai-mark">⌁</div><div><h3>KI-Änderungen nachvollziehen</h3><p>Wirkung, Annahmen und Risiken erkennen.</p></div><button onClick={() => openLesson(3, 2)} aria-label="KI-Code-Review-Lektion öffnen">↗</button></div></section>
        </>}

        {activeNav === 'Learning paths' && <section className="alternate-page"><p className="eyebrow">{language.name.toUpperCase()} · {totalLessons} LEKTIONEN</p><h1>Dein Lernpfad</h1>
          <p className="alternate-lead">Beginne oben und arbeite in deinem Tempo. Du kannst jede Lektion auch direkt öffnen.</p>
          <div className="path-list">{tracks.map((item, i) => <article className="path-row" key={item.id}>
            <div className={`track-symbol symbol-${i}`}>{item.icon}</div>
            <div className="path-detail"><span className="track-level">{item.level}</span><h2>{item.title}</h2><p>{item.description}</p>
              <ol className="lesson-list">{item.lessons.map((entry, index) => <li key={entry.id}><button onClick={() => openLesson(i, index)}><span className="lesson-list-number">{isComplete(entry.id) ? '✓' : String(index + 1).padStart(2, '0')}</span><span>{entry.title}</span><small>{entry.minutes} Min.</small></button></li>)}</ol>
            </div>
            <div className="path-side"><span>{trackProgress(i)} / {item.lessons.length}</span><button className="outline-button" onClick={() => openLesson(i, resumeLesson(i))}>Weiter →</button></div>
          </article>)}</div>
        </section>}
        {activeNav === 'Practice lab' && <Suspense fallback={<p role="status">Editor wird geladen…</p>}><PracticeLab key={language.name} language={language.name} /></Suspense>}
        {activeNav === 'My notes' && <section className="alternate-page"><h1>Meine Notizen</h1>
          {savedNotes.length ? savedNotes.map(([key, text]) => {
            const entry = findSavedLesson(key);
            return <article className="note-card" key={key}><h2>{entry ? `${entry.language} · ${entry.lesson.title}` : `${key.split(':')[0]} · Notiz aus dem bisherigen Lernpfad`}</h2><p>{text}</p>
              {entry && <button className="outline-button" onClick={() => { chooseLanguage(entry.language); openLesson(entry.trackIndex, entry.index); }}>Notiz bearbeiten</button>}</article>;
          }) : <div className="notes-empty"><h2>Noch keine Notizen</h2><button className="outline-button" onClick={() => openLesson()}>Lektion öffnen →</button></div>}
        </section>}
        <footer className="page-footer"><span>CODE ATELIER · CODE VERSTEHEN</span><button aria-expanded={curriculumOpen} onClick={() => setCurriculumOpen(!curriculumOpen)}>So lernst du mit dem Lernpfad</button></footer>
        {curriculumOpen && <p className="curriculum-info">Lies die Erklärung, verfolge das Beispiel, beantworte die Verständnisfrage und bearbeite die Übung. Sieh dir anschließend einen möglichen Denkweg an. Der Editor folgt deiner Sprachauswahl. Code wird nicht ausgeführt oder automatisch bewertet. „Als abgeschlossen markieren“ hält deine eigene Einschätzung fest. Für berufliche Sicherheit brauchst du zusätzlich eigene Projekte und Tests.</p>}
      </div>
    </main>

    {lessonOpen && <dialog ref={dialog} className="lesson-modal" aria-labelledby="lesson-title" onCancel={() => setLessonOpen(false)} onKeyDown={event => {
      if (event.key !== 'Tab') return;
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), textarea, input, select, summary, a[href], [tabindex="0"]'));
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }}>
      <header className="lesson-top"><span className="lesson-breadcrumb">LERNPFAD {String(activeTrack + 1).padStart(2, '0')} / LEKTION {lessonIndex + 1} VON {track.lessons.length}</span><button className="close-button" onClick={() => setLessonOpen(false)} aria-label="Lektion schließen">×</button></header>
      <div className="lesson-scroll">
        {storageError && <p className="storage-warning" role="alert">Speichern fehlgeschlagen. Kopiere deine Antwort vor dem Schließen dieser Seite.</p>}
        <div className="lesson-meta"><span className="lesson-tag">{track.level}</span><span>{language.name} · ca. {lesson.minutes} Min.</span></div>
        <h2 id="lesson-title">{lesson.title}</h2>
        {lesson.body.split('\n\n').map((paragraph, i) => <p className="lesson-intro" key={i}>{paragraph}</p>)}
        <div className="insight-box"><div><strong>Warum das wichtig ist</strong><p>{lesson.why}</p></div></div>
        <div className="code-example"><div className="code-head"><span>Beispiel Schritt für Schritt lesen</span><span>{language.name}</span></div><CodeBlock code={lesson.code} language={language.name} /></div>
        {lesson.codeNote && <p className="code-context">{lesson.codeNote}</p>}
        {activeTrack === 0 && lessonIndex === 0 && <ProgramTrace key={language.name} language={language.name} code={lesson.code} />}
        {activeTrack === 0 && <BeginnerPlayground key={`${language.name}:${lessonIndex}`} language={language.name} lessonIndex={lessonIndex} />}
        <section className="exercise-block"><div className="exercise-label">VERSTÄNDNISFRAGE</div><h3>{lesson.question}</h3>
          <div className="answer-list">{lesson.choices.map((choice, i) => <button key={choice} aria-pressed={selectedAnswer === i} className={`answer-option ${selectedAnswer === i ? (i === lesson.answer ? 'correct' : 'incorrect') : ''}`} onClick={() => setSelectedAnswer(i)}>{choice}</button>)}</div>
          {selectedAnswer !== null && <p role="status" className="quiz-feedback">{selectedAnswer === lesson.answer ? 'Richtig. ' : 'Noch nicht ganz. '}{lesson.feedback}</p>}
        </section>
        <div className="challenge-box"><span className="challenge-label">CODE VERSTEHEN</span><p>{lesson.task}</p></div>
        <Suspense fallback={<p role="status">Editor wird geladen…</p>}><NotesEditor key={currentKey} value={notes[currentKey] ?? lesson.starter} language={language.name} onChange={updateNote} /></Suspense>
        <p className="note-hint">Lies den Code zuerst. Verfolge Werte und Auswirkungen oder notiere deine Erklärung. Kleine Änderungen zum Prüfen sind optional. Code wird hier nicht ausgeführt oder bewertet.</p>
        <button className="outline-button" aria-expanded={showAnswer} onClick={() => setShowAnswer(!showAnswer)}>{showAnswer ? 'Erklärung ausblenden' : 'Beispielerklärung ansehen'}</button>
        {showAnswer && <section className="reference-answer"><h3>Ein möglicher Denkweg</h3><CodeBlock code={lesson.solution} language={language.name} /><p>{lesson.explanation}</p></section>}
      </div>
      <footer className="lesson-footer"><button disabled={lessonIndex === 0 && activeTrack === 0} className="lesson-prev" onClick={() => {
        if (lessonIndex > 0) setLessonIndex(lessonIndex - 1);
        else { setActiveTrack(activeTrack - 1); setLessonIndex(tracks[activeTrack - 1].lessons.length - 1); }
      }}>← Zurück</button><div className="lesson-actions"><button className="primary-button" disabled={isComplete(lesson.id)} onClick={completeLesson}>{isComplete(lesson.id) ? 'Abgeschlossen ✓' : 'Als abgeschlossen markieren'}</button><button className="next-lesson" onClick={advance}>{activeTrack === tracks.length - 1 && lessonIndex === track.lessons.length - 1 ? 'Lernpfad beenden' : 'Nächste Lektion →'}</button></div></footer>
    </dialog>}
    {notice && <div className="toast" role="status">{notice}</div>}
  </div>;
}
