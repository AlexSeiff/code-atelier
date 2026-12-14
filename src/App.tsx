import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { addToList, isString, parseEntries, parseList, readStored, updateEntry, useStorageSync } from './storage';
import { languages } from './languages';
import { CodeBlock } from './CodeBlock';
import { BeginnerPlayground } from './BeginnerPlayground';
import { ProgramTrace } from './ProgramTrace';
import { findSavedLesson, germanCurricula, languageStorageKey, lessonKey } from './curriculum';
import { isLanguageReady, useCurriculum, useLanguageDownload } from './i18n/curriculum';
import { englishLessons } from './i18n/englishLessons';
import { LocaleSwitch } from './i18n/LocaleSwitch';
import { ErrorTrainer } from './errorTrainer/ErrorTrainer';
import { VocabTrainer } from './vocab/VocabTrainer';
import { DiffReviewer } from './aiDiff/DiffReviewer';
import { AgentLab } from './agentLab/AgentLab';
import { CliGuide } from './cliGuide/CliGuide';
import { AgentIcon, CliIcon, DiffIcon, LabIcon, NotesIcon, OverviewIcon, PathsIcon, VocabIcon } from './icons';

const NotesEditor = lazy(() => import('./NotesEditor').then(module => ({ default: module.NotesEditor })));
const PracticeLab = lazy(() => import('./PracticeLab').then(module => ({ default: module.PracticeLab })));

// The second entry names the page; its label comes from the locale files.
const navigation = [
  [OverviewIcon, 'Overview'],
  [PathsIcon, 'Learning paths'],
  [LabIcon, 'Practice lab'],
  [VocabIcon, 'Vocabulary'],
  [DiffIcon, 'AI diff'],
  [AgentIcon, 'Agent lab'],
  [CliIcon, 'CLI guide'],
  [NotesIcon, 'My notes'],
] as const;
type Page = (typeof navigation)[number][1];
const completedKey = 'atelier-completed';
const notesKey = 'atelier-notes';
const parseNotes = (raw: string | null) => parseEntries(raw, isString);
const sequenceKeys = ['values', 'traces', 'conditions', 'functions', 'linking', 'changes'] as const;
const sqlSequenceKeys = ['values', 'columns', 'tables', 'filters', 'queries', 'changes'] as const;
/** A language the learner picked whose lessons are still downloading; `open` is [track, lesson] to open afterwards. */
type LanguageSwitch = { language: string; open?: readonly [number, number] };

export default function App() {
  const { t, i18n } = useTranslation();
  const [initial] = useState(() => {
    const completed = readStored(completedKey, parseList);
    const notes = readStored(notesKey, parseNotes);
    let language = 'JavaScript';
    let error = completed.error || notes.error;
    try { language = localStorage.getItem(languageStorageKey) || language; } catch { error = true; }
    return { completed: completed.value, notes: notes.value, language, error };
  });
  const [languageName, setLanguageName] = useState(initial.language);
  const [languageSwitch, setLanguageSwitch] = useState<LanguageSwitch | null>(null);
  const [activeNav, setActiveNav] = useState<Page>('Overview');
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
  const [editorToggles, setEditorToggles] = useState<Record<string, boolean>>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const language = languages.find(item => item.name === languageName) ?? languages[0];
  // Literal keys keep the locale files statically checkable by x18n.
  // The switch is exhaustive over Page, so a new or misspelled page fails to compile.
  const navLabel = (page: Page): string => {
    switch (page) {
      case 'Overview': return t('app.nav.overview');
      case 'Learning paths': return t('app.nav.paths');
      case 'Practice lab': return t('app.nav.lab');
      case 'Vocabulary': return t('app.nav.vocab');
      case 'AI diff': return t('app.nav.diff');
      case 'Agent lab': return t('app.nav.agent');
      case 'CLI guide': return t('app.nav.cli');
      case 'My notes': return t('app.nav.notes');
    }
  };
  // Short labels for the narrow mobile rail; each is part of the full label, which stays the accessible name.
  const navShortLabel = (page: Page): string => {
    switch (page) {
      case 'Overview': return t('app.nav.short.overview');
      case 'Learning paths': return t('app.nav.short.paths');
      case 'Practice lab': return t('app.nav.short.lab');
      case 'Vocabulary': return t('app.nav.short.vocab');
      case 'AI diff': return t('app.nav.short.diff');
      case 'Agent lab': return t('app.nav.short.agent');
      case 'CLI guide': return t('app.nav.short.cli');
      case 'My notes': return t('app.nav.short.notes');
    }
  };
  const activeNavLabel = navLabel(activeNav);
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const { tracks: loadedTracks, status: curriculumStatus, textStatus: lessonTexts, localized } = useCurriculum(language.name);
  // Until the first curriculum has downloaded, the overview keeps its layout with placeholders.
  const ready = loadedTracks !== undefined;
  const tracks = loadedTracks ?? [];
  const track = tracks.at(activeTrack);
  const lesson = track?.lessons.at(lessonIndex);
  const currentKey = lesson ? lessonKey(language.name, lesson.id) : '';
  const isComplete = (id: string) => completed.includes(lessonKey(language.name, id));
  const trackProgress = (index: number) => tracks[index].lessons.filter(item => isComplete(item.id)).length;
  const totalDone = tracks.reduce((sum, _, i) => sum + trackProgress(i), 0);
  const totalLessons = tracks.reduce((sum, item) => sum + item.lessons.length, 0);
  const percentage = totalLessons ? Math.round(totalDone / totalLessons * 100) : 0;
  const resumeTrack = Math.max(0, tracks.findIndex((item, i) => trackProgress(i) < item.lessons.length));
  const resumeLesson = (index: number) => Math.max(0, tracks.at(index)?.lessons.findIndex(item => !isComplete(item.id)) ?? 0);
  const nextLesson = tracks.at(resumeTrack)?.lessons[resumeLesson(resumeTrack)];
  const switchStatus = useLanguageDownload(languageSwitch?.language);
  const failedLanguage = languageSwitch && switchStatus === 'error' ? languageSwitch.language : curriculumStatus === 'error' ? language.name : undefined;
  const loadingLabel = t('app.curriculum.loading');
  const searchResults = tracks.flatMap((item, trackIndex) => item.lessons.map((entry, index) => ({ ...entry, trackIndex, index, path: item.title })))
    .filter(result => `${result.title} ${result.path} ${result.body}`.toLocaleLowerCase(i18n.language).includes(search.trim().toLocaleLowerCase(i18n.language)));
  const savedNotes = Object.entries(notes).filter(([, text]) => text.trim());
  const oldProgress = completed.some(key => !key.includes(':v2:'));
  const sequence = (language.name === 'SQL' ? sqlSequenceKeys : sequenceKeys).map(key => t(`app.sequence.${language.name === 'SQL' ? 'sql' : 'code'}.${key}`));
  const shortcutModifier = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : t('app.search.ctrl');
  const editorOpen = editorToggles[currentKey] ?? Boolean(notes[currentKey]?.trim());

  // Other tabs write the same keys; show their changes here too.
  useStorageSync([completedKey, notesKey], key => {
    if (key !== notesKey) setCompleted(readStored(completedKey, parseList).value);
    if (key !== completedKey) setNotes(readStored(notesKey, parseNotes).value);
  });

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

  // The dialog only exists while its lesson is loaded, so it opens as a modal exactly when it appears.
  const dialogShown = lessonOpen && lesson !== undefined;
  useEffect(() => {
    if (!dialogShown) return;
    dialog.current?.showModal();
    return () => { dialog.current?.close(); opener.current?.focus(); };
  }, [dialogShown]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 2400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // A switch to a language that is still downloading keeps the current lessons on screen until it is ready.
  useEffect(() => {
    if (languageSwitch && switchStatus === 'ready') showLanguage(languageSwitch);
  }, [languageSwitch, switchStatus]);

  function chooseLanguage(name: string, open?: LanguageSwitch['open']) {
    if (isLanguageReady(name, locale)) showLanguage({ language: name, open });
    else setLanguageSwitch({ language: name, open });
  }

  function showLanguage({ language: name, open }: LanguageSwitch) {
    setLanguageSwitch(null);
    setLanguageName(name);
    setActiveTrack(0);
    setLessonIndex(0);
    try { localStorage.setItem(languageStorageKey, name); } catch { setStorageError(true); }
    if (open) openLesson(...open);
  }

  function openLesson(trackIndex = resumeTrack, index = resumeLesson(trackIndex)) {
    opener.current = document.activeElement as HTMLElement | null;
    setActiveTrack(trackIndex);
    setLessonIndex(index);
    setSearch('');
    setLessonOpen(true);
  }

  function completeLesson() {
    const saved = addToList(completedKey, currentKey);
    if (saved.value) setCompleted(saved.value);
    else setCompleted(current => current.includes(currentKey) ? current : [...current, currentKey]);
    if (!saved.ok) setStorageError(true);
    setNotice(t('app.lesson.completedNotice'));
  }

  function updateNote(text: string) {
    const saved = updateEntry(notesKey, [currentKey], text, parseNotes);
    if (saved.value) setNotes(saved.value);
    else setNotes(current => ({ ...current, [currentKey]: text }));
    if (!saved.ok) setStorageError(true);
  }

  /** Writes this tab's entries into storage one by one, so nothing it could not read is replaced. */
  function retrySave() {
    let ok = completed.every(key => addToList(completedKey, key).ok);
    ok = Object.entries(notes).every(([key, text]) => updateEntry(notesKey, [key], text, parseNotes).ok) && ok;
    try { localStorage.setItem(languageStorageKey, language.name); } catch { ok = false; }
    if (ok) {
      setCompleted(readStored(completedKey, parseList).value);
      setNotes(readStored(notesKey, parseNotes).value);
    }
    setStorageError(!ok);
  }

  function advance() {
    if (!track) return;
    if (lessonIndex < track.lessons.length - 1) setLessonIndex(lessonIndex + 1);
    else if (activeTrack < tracks.length - 1) { setActiveTrack(activeTrack + 1); setLessonIndex(0); }
    else setLessonOpen(false);
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#" onClick={() => setActiveNav('Overview')}>
        <span className="brand-mark">&lt;/&gt;</span><span className="brand-name">code<span className="brand-light">atelier</span></span>
      </a>
      <div className="side-label">{t('app.sidebar.area')}</div>
      <nav className="main-nav" aria-label={t('app.nav.aria')}>
        {navigation.map(([Icon, label]) =>
          <button key={label} aria-current={activeNav === label ? 'page' : undefined} className={`nav-item ${activeNav === label ? 'selected' : ''}`} onClick={() => setActiveNav(label)}>
            <Icon /><span className="nav-label">{navLabel(label)}</span><span className="nav-short" aria-hidden="true">{navShortLabel(label)}</span>
          </button>)}
      </nav>
      <div className="side-label language-label">{t('app.sidebar.languages')}</div>
      <div className="language-list">{languages.map(item =>
        <button key={item.name} className={`language-row ${language.name === item.name ? 'active' : ''}`} aria-busy={languageSwitch?.language === item.name && switchStatus === 'loading'} onClick={() => chooseLanguage(item.name)}>
          <span className="language-mark" style={{ '--lang-color': item.color } as React.CSSProperties}>{item.mark}</span>{item.name}
          {languageSwitch?.language === item.name && switchStatus === 'loading' && <small className="language-loading" role="status">{t('app.curriculum.switching')}</small>}
          {language.name === item.name && <span className="active-dot" />}
        </button>)}</div>
      <div className="sidebar-bottom">
        <div className="streak-card"><span className="streak-number">{ready ? t('app.sidebar.progress', { done: totalDone, total: totalLessons, language: language.name }) : loadingLabel}</span></div>
      </div>
    </aside>

    <main className="main-content">
      <header className="topbar">
        <div className="breadcrumbs"><span>{t('app.breadcrumb.area')}</span><span>/</span><strong>{activeNavLabel}</strong></div>
        <div className="topbar-actions">
          <label className="search-box"><span>⌕</span><input ref={searchInput} aria-label={t('app.search.aria')} placeholder={t('app.search.placeholder')} value={search} onChange={event => setSearch(event.target.value)} /><kbd>{t('app.search.shortcut', { modifier: shortcutModifier })}</kbd></label>
          <LocaleSwitch />
          <select aria-label={t('app.language.aria')} value={languageSwitch?.language ?? language.name} onChange={event => chooseLanguage(event.target.value)}>{languages.map(item => <option key={item.name}>{item.name}</option>)}</select>
        </div>
      </header>
      <div className="page-wrap">
        {storageError && <p className="storage-warning" role="alert">{t('app.storage.readError')} <button onClick={retrySave}>{t('app.storage.retry')}</button></p>}
        {failedLanguage && <p className="storage-warning" role="alert">{t('app.curriculum.loadError', { language: failedLanguage })} <button onClick={() => germanCurricula.load(failedLanguage)}>{t('app.curriculum.retry')}</button></p>}
        {lessonTexts === 'error' && <p className="storage-warning" role="alert">{t('app.locale.loadError')} <button onClick={() => englishLessons.load(language.name)}>{t('app.locale.retry')}</button></p>}
        {search.trim() && <section className="search-results" aria-label={t('app.search.results')}><h2>{t('app.search.heading')}</h2>
          {searchResults.length ? searchResults.map(result => <button key={result.id} onClick={() => openLesson(result.trackIndex, result.index)}>{result.title}<small>{result.path}</small></button>) : <p>{ready ? t('app.search.empty') : loadingLabel}</p>}
        </section>}

        {activeNav === 'Overview' && <>
          <section className="welcome-row">
            <div><p className="eyebrow">{t('app.overview.eyebrow')}</p><h1>{t('app.overview.title')}<br /><em>{t('app.overview.titleAccent')}</em></h1></div>
            <div className="progress-ring" aria-busy={!ready} aria-label={ready ? t('app.overview.progressAria', { percentage, language: language.name }) : loadingLabel}><svg viewBox="0 0 100 100"><circle className="ring-track" cx="50" cy="50" r="42" /><circle className="ring-progress" style={{ strokeDashoffset: 264 * (1 - percentage / 100) }} cx="50" cy="50" r="42" /></svg><span><strong>{ready ? `${percentage}%` : '…'}</strong><small>{language.name}</small></span></div>
          </section>
          <section className="language-banner">
            <div className="banner-copy"><span className="section-kicker">{t('app.overview.kicker')}</span><h2>{language.name}</h2><p>{t(`app.languages.${language.name}`)}</p></div>
            <div className="banner-controls"><button className="text-button" onClick={() => setActiveNav('Learning paths')}>{ready ? t('app.overview.viewLessons', { count: totalLessons }) : loadingLabel}</button></div>
          </section>
          <div className="learning-sequence" aria-label={t('app.overview.sequenceAria')}>
            {sequence.map((item, i) => <span key={item}><small>{i + 1}</small>{item}</span>)}
          </div>
          {oldProgress && <p className="curriculum-info">{t('app.overview.legacy')}</p>}
          <section className="continue-card" aria-busy={!ready}>
            <div className="continue-label">{ready && totalDone === totalLessons ? t('app.overview.completedAll') : t('app.overview.nextStep')}</div>
            <div className="continue-main"><div className="continue-number">{String(resumeLesson(resumeTrack) + 1).padStart(2, '0')}<span>/ {tracks.at(resumeTrack)?.lessons.length ?? '–'}</span></div>
              <div className="continue-text"><h3>{nextLesson?.title ?? loadingLabel}</h3><p>{nextLesson ? t('app.overview.minutes', { track: tracks[resumeTrack].title, minutes: nextLesson.minutes }) : ' '}</p></div>
              <button className="continue-button" disabled={!ready} onClick={() => openLesson()}>{totalDone ? t('app.overview.continueCta') : t('app.overview.startCta')} →</button>
            </div><div className="continue-progress"><span style={{ width: `${percentage}%` }} /></div>
          </section>
          <section className="section-block"><div className="section-heading"><h2>{t('app.overview.tracksHeading')}</h2><button className="view-link" onClick={() => setActiveNav('Learning paths')}>{t('app.overview.allLessons')}</button></div>
            <div className="track-grid">{tracks.map((item, i) =>
              <button className={`track-card ${i === 0 ? 'track-featured' : ''}`} key={item.id} onClick={() => openLesson(i, resumeLesson(i))}>
                <div className="track-card-top"><span className={`track-symbol symbol-${i}`}>{item.icon}</span><span>↗</span></div>
                <span className="track-level">{item.level}</span><h3>{item.title}</h3><p>{item.description}</p>
                <div className="track-meta">{t('app.overview.trackDone', { done: trackProgress(i), total: item.lessons.length })}</div>
                <div className="track-progress"><span style={{ width: `${trackProgress(i) / item.lessons.length * 100}%` }} /></div>
              </button>)}</div>
          </section>
          <section className="bottom-grid"><div className="daily-card"><div className="daily-icon">◉</div><div><h3>{t('app.overview.beginnerTitle')}</h3><p>{t('app.overview.beginnerText')}</p></div><button disabled={!ready} onClick={() => openLesson(0, 0)} aria-label={t('app.overview.beginnerAria')}>→</button></div>
            <div className="ai-card"><div className="ai-mark">⌁</div><div><h3>{t('app.overview.aiTitle')}</h3><p>{t('app.overview.aiText')}</p></div><button disabled={!ready} onClick={() => openLesson(3, 2)} aria-label={t('app.overview.aiAria')}>↗</button></div></section>
        </>}

        {activeNav === 'Learning paths' && <section className="alternate-page"><p className="eyebrow">{t('app.paths.eyebrow', { language: language.name.toUpperCase(), count: totalLessons })}</p><h1>{t('app.paths.title')}</h1>
          <p className="alternate-lead">{t('app.paths.lead')}</p>
          {!ready && curriculumStatus !== 'error' && <p role="status">{loadingLabel}</p>}
          <div className="path-list">{tracks.map((item, i) => <article className="path-row" key={item.id}>
            <div className={`track-symbol symbol-${i}`}>{item.icon}</div>
            <div className="path-detail"><span className="track-level">{item.level}</span><h2>{item.title}</h2><p>{item.description}</p>
              <ol className="lesson-list">{item.lessons.map((entry, index) => <li key={entry.id}><button onClick={() => openLesson(i, index)}><span className="lesson-list-number">{isComplete(entry.id) ? '✓' : String(index + 1).padStart(2, '0')}</span><span>{entry.title}</span><small>{t('app.paths.minutes', { minutes: entry.minutes })}</small></button></li>)}</ol>
            </div>
            <div className="path-side"><span>{trackProgress(i)} / {item.lessons.length}</span><button className="outline-button" onClick={() => openLesson(i, resumeLesson(i))}>{t('app.paths.next')}</button></div>
          </article>)}</div>
        </section>}
        {activeNav === 'Practice lab' && <Suspense fallback={<p role="status">{t('app.lab.loading')}</p>}><PracticeLab key={language.name} language={language.name} /></Suspense>}
        {activeNav === 'Vocabulary' && <VocabTrainer language={language.name} />}
        {activeNav === 'AI diff' && <DiffReviewer language={language.name} />}
        {activeNav === 'Agent lab' && <AgentLab />}
        {activeNav === 'CLI guide' && <CliGuide />}
        {activeNav === 'My notes' && <section className="alternate-page"><h1>{t('app.notes.title')}</h1>
          {savedNotes.length ? savedNotes.map(([key, text]) => {
            const entry = findSavedLesson(key);
            return <article className="note-card" key={key}><h2>{entry ? `${entry.language} · ${locale === 'en' ? entry.englishTitle : entry.title}` : t('app.notes.legacy', { language: key.split(':')[0] })}</h2><p>{text}</p>
              {entry && <button className="outline-button" onClick={() => chooseLanguage(entry.language, [entry.trackIndex, entry.index])}>{t('app.notes.edit')}</button>}</article>;
          }) : <div className="notes-empty"><h2>{t('app.notes.emptyTitle')}</h2><button className="outline-button" disabled={!ready} onClick={() => openLesson()}>{t('app.notes.emptyCta')}</button></div>}
        </section>}
        <footer className="page-footer"><span>{t('app.footer.tagline')}</span><button aria-expanded={curriculumOpen} onClick={() => setCurriculumOpen(!curriculumOpen)}>{t('app.footer.how')}</button></footer>
        {curriculumOpen && <p className="curriculum-info">{t('app.footer.howText')}</p>}
      </div>
    </main>

    {lessonOpen && track && lesson && <dialog ref={dialog} className="lesson-modal" aria-labelledby="lesson-title" onCancel={() => setLessonOpen(false)} onKeyDown={event => {
      if (event.key !== 'Tab') return;
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), textarea, input, select, summary, a[href], [tabindex="0"]'));
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }}>
      <header className="lesson-top"><span className="lesson-breadcrumb">{t('app.lesson.breadcrumb', { track: String(activeTrack + 1).padStart(2, '0'), index: lessonIndex + 1, total: track.lessons.length })}</span><button className="close-button" onClick={() => setLessonOpen(false)} aria-label={t('app.lesson.close')}>×</button></header>
      <div className="lesson-scroll">
        {storageError && <p className="storage-warning" role="alert">{t('app.storage.lessonWriteError')}</p>}
        <div className="lesson-meta"><span className="lesson-tag">{track.level}</span><span>{t('app.lesson.minutes', { language: language.name, minutes: lesson.minutes })}</span></div>
        <h2 id="lesson-title">{lesson.title}</h2>
        {lesson.body.split('\n\n').map((paragraph, i) => <p className="lesson-intro" key={i}>{paragraph}</p>)}
        <div className="insight-box"><div><strong>{t('app.lesson.why')}</strong><p>{lesson.why}</p></div></div>
        <div className="code-example"><div className="code-head"><span>{t('app.lesson.example')}</span><span>{language.name}</span></div><CodeBlock code={lesson.code} language={language.name} /></div>
        {lesson.codeNote && <p className="code-context">{lesson.codeNote}</p>}
        {activeTrack === 0 && <ProgramTrace key={`${currentKey}:trace`} language={language.name} code={lesson.code} lessonId={lesson.id} />}
        {activeTrack === 0 && <BeginnerPlayground key={currentKey} language={language.name} lesson={lesson} />}
        <section className="exercise-block"><div className="exercise-label">{t('app.lesson.question')}</div><h3>{lesson.question}</h3>
          <div className="answer-list">{lesson.choices.map((choice, i) => <button key={choice} aria-pressed={selectedAnswer === i} className={`answer-option ${selectedAnswer === i ? (i === lesson.answer ? 'correct' : 'incorrect') : ''}`} onClick={() => setSelectedAnswer(i)}>{choice}</button>)}</div>
          {selectedAnswer !== null && <p role="status" className="quiz-feedback">{selectedAnswer === lesson.answer ? t('app.lesson.correct') : t('app.lesson.incorrect')}{lesson.feedback}</p>}
        </section>
        <ErrorTrainer key={`errors:${currentKey}`} language={language.name} lessonId={lesson.id} />
        <div className="challenge-box"><span className="challenge-label">{t('app.lesson.challenge')}</span><p>{lesson.task}</p></div>
        <button className="outline-button editor-toggle" aria-expanded={editorOpen} aria-controls={editorOpen ? 'lesson-editor' : undefined} onClick={() => setEditorToggles(current => ({ ...current, [currentKey]: !editorOpen }))}>{t('app.lesson.openEditor')}</button>
        {editorOpen && <div id="lesson-editor" className="lesson-editor">
          <Suspense fallback={<p role="status">{t('app.lab.loading')}</p>}><NotesEditor key={`${currentKey}:${i18n.language}:${localized}`} value={notes[currentKey] ?? lesson.starter} language={language.name} onChange={updateNote} /></Suspense>
          <p className="note-hint">{t('app.lesson.hint')}</p>
        </div>}
        <button className="outline-button" aria-expanded={showAnswer} onClick={() => setShowAnswer(!showAnswer)}>{showAnswer ? t('app.lesson.hideAnswer') : t('app.lesson.showAnswer')}</button>
        {showAnswer && <section className="reference-answer"><h3>{t('app.lesson.reference')}</h3><CodeBlock code={lesson.solution} language={language.name} /><p>{lesson.explanation}</p></section>}
      </div>
      <footer className="lesson-footer"><button disabled={lessonIndex === 0 && activeTrack === 0} className="lesson-prev" onClick={() => {
        if (lessonIndex > 0) setLessonIndex(lessonIndex - 1);
        else { setActiveTrack(activeTrack - 1); setLessonIndex(tracks[activeTrack - 1].lessons.length - 1); }
      }}>{t('app.lesson.back')}</button><div className="lesson-actions"><button className="primary-button" disabled={isComplete(lesson.id)} onClick={completeLesson}>{isComplete(lesson.id) ? t('app.lesson.done') : t('app.lesson.markDone')}</button><button className="next-lesson" onClick={advance}>{activeTrack === tracks.length - 1 && lessonIndex === track.lessons.length - 1 ? t('app.lesson.finish') : t('app.lesson.next')}</button></div></footer>
    </dialog>}
    {notice && <div className="toast" role="status">{notice}</div>}
  </div>;
}
