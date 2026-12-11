import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { isNotes, isStrings, readSaved, save } from './storage';
import { practice } from './practice';
import { CodeBlock } from './CodeBlock';
const NotesEditor = lazy(() => import('./NotesEditor').then(module => ({ default: module.NotesEditor })));
const PracticeLab = lazy(() => import('./PracticeLab').then(module => ({ default: module.PracticeLab })));

type Language = {
  name: string;
  mark: string;
  color: string;
  level: string;
  tagline: string;
  code: string;
  question: string;
  choices: string[];
  answer: number;
};

const languages: Language[] = [
  {
    name: 'JavaScript', mark: 'JS', color: '#e9bd42', level: 'Beginner · 12% complete',
    tagline: 'From browser basics to asynchronous systems.',
    code: 'const greet = (name) => `Hello, ${name}!`;\n\nconsole.log(greet("world"));',
    question: 'What does the arrow function return here?',
    choices: ['The greeting string', 'A function name', 'Nothing — it needs return'],
    answer: 0,
  },
  {
    name: 'TypeScript', mark: 'TS', color: '#528bd4', level: 'Beginner · 8% complete',
    tagline: 'Make JavaScript easier to reason about at scale.',
    code: 'type Member = { name: string };\n\nfunction greet(person: Member) {\n  return `Hello, ${person.name}!`;\n}',
    question: 'When is the Member type checked?',
    choices: ['While the program runs', 'Before JavaScript is emitted', 'Only by the browser'],
    answer: 1,
  },
  {
    name: 'Python', mark: 'Py', color: '#5593a6', level: 'Beginner · 4% complete',
    tagline: 'Write clearly, then explore what the runtime does.',
    code: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"\n\nprint(greet("world"))',
    question: 'What does the return statement do?',
    choices: ['Displays text in the terminal', 'Sends a value back to the caller', 'Defines a new variable'],
    answer: 1,
  },
  {
    name: 'Java', mark: '☕', color: '#d88350', level: 'Beginner · 0% complete',
    tagline: 'Understand objects, the JVM, and production systems.',
    code: 'record Member(String name) {}\n\nclass Example {\n    static String greet(Member person) {\n        return "Hello, " + person.name();\n    }\n}',
    question: 'What is a record useful for?',
    choices: ['A concise data-carrying type', 'Starting a new thread', 'Reading a file'],
    answer: 0,
  },
  {
    name: 'Rust', mark: 'Rs', color: '#bf7950', level: 'Beginner · 0% complete',
    tagline: 'Build a mental model of ownership, borrowing, and safety.',
    code: 'struct Member { name: String }\n\nfn greet(person: &Member) -> String {\n    format!("Hello, {}!", person.name)\n}',
    question: 'Why does greet take &Member?',
    choices: ['To borrow without taking ownership', 'To make a copy automatically', 'To mark it as mutable'],
    answer: 0,
  },
  {
    name: 'C#', mark: 'C#', color: '#8a72bb', level: 'Beginner · 0% complete',
    tagline: 'Go from your first types to modern .NET applications.',
    code: 'static string Greet(Member person) =>\n    $"Hello, {person.Name}!";\n\nConsole.WriteLine(Greet(new Member("world")));\nrecord Member(string Name);',
    question: 'What does the $ prefix enable in this string?',
    choices: ['String interpolation', 'A static variable', 'A nullable type'],
    answer: 0,
  },
  {
    name: 'SQL', mark: 'SQL', color: '#4b927d', level: 'Beginner · 16% complete',
    tagline: 'Ask better questions of data and understand query plans.',
    code: 'SELECT name, joined_at\nFROM members\nWHERE active = TRUE\nORDER BY joined_at DESC;',
    question: 'Which clause filters rows before they are returned?',
    choices: ['ORDER BY', 'WHERE', 'SELECT'],
    answer: 1,
  },
];

const tracks = [
  { title: 'First principles', level: 'FOUNDATIONS', lessons: 8, time: '2h 20m', icon: '◉', description: 'Values, expressions, variables, and the journey from source code to a running program.', progress: 35, topics: ['What is a program?', 'Values & expressions', 'Names and state', 'Conditions & decisions', 'Loops and repetition', 'Functions as building blocks', 'Reading errors', 'Mini project: a tip calculator'] },
  { title: 'Build with confidence', level: 'CORE SKILLS', lessons: 8, time: '2h 40m', icon: '⌘', description: 'Data structures, reusable modules, error handling, and tests that explain your intent.', progress: 0, topics: ['Collections & data shapes', 'Choosing a data structure', 'Modules & imports', 'Errors as values', 'Testing behavior', 'Debugging with evidence', 'Working with files', 'Mini project: a task tracker'] },
  { title: 'Under the hood', level: 'DEEPER MODELS', lessons: 8, time: '3h', icon: '⌬', description: 'Runtime behavior, memory, types, concurrency, and the trade-offs behind idiomatic code.', progress: 0, topics: ['How the runtime executes code', 'Memory & object lifetime', 'Type systems in practice', 'Async and concurrency', 'Performance trade-offs', 'API design', 'Resilient services', 'Mini project: a resilient service'] },
  { title: 'Professional practice', level: 'ADVANCED', lessons: 8, time: '3h 30m', icon: '↗', description: 'Review unfamiliar code, evaluate AI changes, and make safe changes in real projects.', progress: 0, topics: ['Read a codebase before changing it', 'Trace a change across layers', 'Review an AI-generated diff', 'Refactor without changing behavior', 'Security & trust boundaries', 'Architecture decision records', 'Ship safely', 'Capstone: ship a feature'] },
];

const curriculumDetails = [
  [
    { body: 'A program transforms input into output by following instructions. A language lets you describe those instructions; a runtime gives them a place to execute.', why: 'Trace values from where they enter to where they leave. This is more reliable than guessing from names.', challenge: 'Change the example to greet Ada. Point to the line that creates the result and the line that displays it.' },
    { body: 'A value is information; an expression computes a value. Variables give values names, while reassignment changes the program’s state.', why: 'When reviewing an AI edit, predict what each expression produces before accepting the change.', challenge: 'Predict the output first. Then change the starting value and trace each update.' },
    { body: 'A name refers to a value. State is the information a program retains as it runs. Updating a name and changing a shared object are different operations.', why: 'Shared state can make a change affect callers you did not expect.', challenge: 'Write pseudocode that starts count at 1, adds 2, and prints count. Explain which instruction changes state and predict the result.' },
    { body: 'A condition selects a path based on a true-or-false expression. Each branch should represent a decision the program needs to make.', why: 'Boundary cases often hide in conditions: exactly zero, an empty string, or the largest allowed value.', challenge: 'Write a decision that admits someone aged 18 or older. Trace it for ages 17, 18, and 19.' },
    { body: 'A loop repeats work while a condition holds or for each item in a collection. Its stopping rule is part of the logic, not just syntax.', why: 'Off-by-one errors come from unclear start and end conditions. Trace the first and last iteration.', challenge: 'Trace the loop with an empty collection and with one item. Does either case behave unexpectedly?' },
    { body: 'A function names a piece of behavior. Parameters are inputs; a return value carries a result to the caller. A function can also cause a side effect.', why: 'When AI extracts a helper, check that its purpose is clear and its dependencies are visible in its inputs.', challenge: 'Add a second call with a different input. Identify its argument, return value, and any side effect.' },
    { body: 'A runtime error happens while code executes; a syntax or type error can stop the program earlier. The message and stack trace are evidence about where things went wrong.', why: 'Read the first useful line in the trace and follow the call path. Fix the cause instead of hiding the symptom.', challenge: 'Find the line that first receives an unexpected value. What assumption did the code make?' },
    { body: 'A small project combines input, decisions, reusable functions, and output. A tip calculator is useful because its behavior has clear rules and edge cases.', why: 'A project makes you connect concepts instead of solving each one in isolation.', challenge: 'Add a zero-total case and explain what the program should return.' },
  ],
  [
    { body: 'Lists, maps, sets, and records model different shapes of data. The best fit depends on whether order, uniqueness, or keyed lookup matters.', why: 'An AI-generated data structure is a design choice. Check its lookup cost and whether it preserves the needed information.', challenge: 'Choose a structure for a set of unique tags and explain what operation you need most.' },
    { body: 'Data modeling gives names and boundaries to information. Separate a stable identity from properties that can change over time.', why: 'A clear model prevents duplicated facts and makes invalid states harder to represent.', challenge: 'Model a task with an id, title, completion state, and optional due date.' },
    { body: 'Modules group related code and define what other parts of a program can use. Imports make those dependencies explicit.', why: 'When tracing an AI change, follow imports to find the source of a function rather than assuming its behavior.', challenge: 'Identify what should be public from a module and what can stay private.' },
    { body: 'Errors are part of a function’s contract. A caller needs to know whether a result can fail and how that failure is represented.', why: 'Catching every error can hide bugs; catching none can make a system hard to recover. Handle errors where you have useful context.', challenge: 'Name one expected failure and decide whether to return it or raise it.' },
    { body: 'A test checks observable behavior for a chosen input. Good tests describe the contract, including important edge cases, rather than mirroring every implementation detail.', why: 'Tests let you refactor safely and verify that an AI change preserves existing behavior.', challenge: 'Write one normal case and one edge case for a function that filters active users.' },
    { body: 'Debugging is a loop: reproduce, gather evidence, isolate a cause, change one thing, and verify. Logs, breakpoints, and small inputs make behavior visible.', why: 'A minimal reproduction distinguishes the actual cause from nearby code that only looks suspicious.', challenge: 'Reduce a failing example to the smallest input that still shows the problem.' },
    { body: 'File and network operations cross a boundary between your program and the outside world. They can be slow, unavailable, or return malformed data.', why: 'Treat external data as untrusted and handle failure at the boundary before it spreads through the program.', challenge: 'List two ways reading a configuration file can fail and what a useful response would be.' },
    { body: 'A task tracker combines a data model, operations, persistence, and tests. Build a small vertical slice first, then improve one responsibility at a time.', why: 'A vertical slice exposes how the pieces fit together before you invest in more features.', challenge: 'Add one operation, write its test, and explain which module owns the behavior.' },
  ],
  [
    { body: 'Source code is parsed, checked, and executed by language-specific tooling. Some languages interpret or compile at runtime; others compile to an intermediate form first.', why: 'Knowing the execution model explains where errors appear, what a build produces, and what must exist in production.', challenge: 'Trace this language’s path from source file to running process. Which step can catch an error?' },
    { body: 'Memory holds values while a program runs. Languages differ in how they allocate, share, and release that memory, from garbage collection to explicit ownership.', why: 'Object lifetime and sharing affect performance and correctness, especially when data crosses function or thread boundaries.', challenge: 'Find a value shared by two parts of a program. Who owns it, and how long must it live?' },
    { body: 'A type system describes which values an operation accepts and what it returns. Static checks catch some mistakes before execution; runtime checks handle others.', why: 'Types are useful documentation and constraints, but they do not prove that business logic is correct.', challenge: 'State one error a type checker could catch here and one it could not.' },
    { body: 'Asynchronous code lets a program make progress while waiting. Concurrency coordinates overlapping work; parallelism runs work at the same time.', why: 'These models introduce ordering, cancellation, and shared-state concerns. Avoid adding concurrency unless it solves a real bottleneck.', challenge: 'Mark what must happen before the result is available and what work can safely overlap.' },
    { body: 'Performance is a property of measured behavior under a representative workload. A faster algorithm can matter more than a small syntax-level optimization.', why: 'Measure first, find the bottleneck, and compare the same workload before and after a change.', challenge: 'Choose a metric and workload that would show whether this optimization helped.' },
    { body: 'An API is a contract between callers and an implementation. Good boundaries communicate valid inputs, results, errors, and compatibility expectations.', why: 'A narrow, explicit API limits how far a change can ripple through a codebase.', challenge: 'Review a function signature: what can its caller know, and what is still hidden?' },
    { body: 'Resilient services expect timeouts, retries, and partial failure. Each recovery strategy needs limits so a temporary issue does not become a cascading failure.', why: 'Retries can duplicate effects or amplify load. Make operations safe to repeat and bound the work.', challenge: 'Which request could be safely retried? What limit would you set?' },
    { body: 'A service project brings together an API boundary, data model, error policy, tests, and observability. Keep each decision tied to an operational need.', why: 'Architecture earns its complexity by making change, reliability, or understanding measurably better.', challenge: 'Draw the request path and mark where validation, business rules, and persistence belong.' },
  ],
  [
    { body: 'Before changing a codebase, map its entry points, module boundaries, tests, and data flow. Read the nearby conventions before introducing a new pattern.', why: 'AI can produce a locally plausible edit that conflicts with architecture or project conventions. Context is part of correctness.', challenge: 'Name the entry point, the owner of the behavior, and one test you would read first.' },
    { body: 'A feature often crosses UI, domain logic, persistence, and external services. Trace the path in both directions: from user input to stored effect, then back to the displayed result.', why: 'Following the whole flow shows where validation belongs and which contracts a change can break.', challenge: 'Sketch the path of one value through three layers of the application.' },
    { body: 'Review an AI-generated diff as a proposal. Check the goal, changed files, assumptions, tests, error paths, and whether the code introduces unnecessary complexity.', why: 'A fluent explanation is not proof. Verify behavior against the code and run the narrowest meaningful checks.', challenge: 'Write one question you would ask about the assumptions behind this change.' },
    { body: 'A safe refactor changes structure while preserving observable behavior. Small steps and characterization tests make the boundary between structure and behavior visible.', why: 'If a bug fix and a refactor are mixed together, it becomes harder to tell which change caused a regression.', challenge: 'Separate one structural edit from a behavior change and describe how you would verify each.' },
    { body: 'Security starts at trust boundaries: validate input, limit authority, protect secrets, and make unsafe states difficult to reach.', why: 'Generated code may assume data is trusted or credentials are harmless. Inspect both data flow and permissions.', challenge: 'Identify one untrusted input and the check it needs before use.' },
    { body: 'An architecture decision record captures context, the chosen option, alternatives, and consequences. It helps future maintainers understand why a trade-off was made.', why: 'Without context, a later developer may undo a deliberate constraint or repeat an old investigation.', challenge: 'Write one sentence for the context and one for the consequence of a design choice.' },
    { body: 'A production change needs a clear owner, focused tests, observability, and a rollback or recovery plan. The implementation is only one part of shipping safely.', why: 'Professional work includes how a change behaves after release and how the team detects problems.', challenge: 'Choose one signal that would tell you this feature is failing in production.' },
    { body: 'The capstone combines reading, design, implementation, review, and verification. Explain the path from requirement to code so another person can maintain it.', why: 'Being able to explain why each piece exists is a strong test of whether you understand how the system fits together.', challenge: 'Summarize the feature’s data flow, key trade-off, tests, and the riskiest assumption.' },
  ],
];

function App() {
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

  const language = languages.find((item) => item.name === languageName) ?? languages[0];
  const trackProgress = (index: number) => tracks[index].topics.filter((_, n) => completed.includes(`${language.name}:${index}:${n}`)).length;
  const totalDone = tracks.reduce((sum, _, i) => sum + trackProgress(i), 0);
  const totalLessons = tracks.reduce((sum, track) => sum + track.topics.length, 0);
  const percentage = Math.round(totalDone / totalLessons * 100);
  const resumeTrack = Math.max(0, tracks.findIndex((track, i) => trackProgress(i) < track.topics.length));
  const resumeLesson = (index: number) => Math.max(0, tracks[index].topics.findIndex((_, n) => !completed.includes(`${language.name}:${index}:${n}`)));
  const searchResults = tracks.flatMap((track, trackIndex) => track.topics.map((title, index) => ({ title, trackIndex, index, path: track.title })))
    .filter(result => `${result.title} ${result.path}`.toLowerCase().includes(search.trim().toLowerCase()));
  const lesson = curriculumDetails[activeTrack][lessonIndex];
  const lessonTitle = tracks[activeTrack].topics[lessonIndex % tracks[activeTrack].topics.length];
  const lessonKey = `${language.name}:${activeTrack}:${lessonIndex}`;
  const done = completed.includes(lessonKey);
  const exercise = practice[activeTrack][lessonIndex];

  useEffect(() => {
    setShowAnswer(false);
  }, [lessonKey, lessonOpen]);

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
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.showModal();
    return () => { dialog.current?.close(); previous?.focus(); };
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
    try { localStorage.setItem('atelier-language', name); } catch { setStorageError(true); }
  }

  function completeLesson() {
    const updated = completed.includes(lessonKey) ? completed : [...completed, lessonKey];
    setCompleted(updated);
    persist('atelier-completed', updated);
    setNotice('Lesson complete');
  }

  function openLesson(trackIndex = activeTrack, index = 0) {
    setActiveTrack(trackIndex);
    setLessonIndex(index);
    setSelectedAnswer(null);
    setSearch('');
    setLessonOpen(true);
  }

  function updateNote(text: string) {
    const updated = { ...notes, [lessonKey]: text };
    setNotes(updated);
    persist('atelier-notes', updated);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActiveNav('Overview')}>
          <span className="brand-mark"><span>&lt;</span><i>/</i><span>&gt;</span></span>
          <span>code<span className="brand-light">atelier</span></span>
        </a>
        <div className="side-label">YOUR WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {[['◫', 'Overview'], ['◎', 'Learning paths'], ['⌘', 'Practice lab'], ['▤', 'My notes']].map(([icon, label]) => (
            <button key={label} className={`nav-item ${activeNav === label ? 'selected' : ''}`} onClick={() => setActiveNav(label)}>
              <span className="nav-icon">{icon}</span>{label}
              {label === 'Learning paths' && <span className="nav-count">4</span>}
            </button>
          ))}
        </nav>
        <div className="side-label language-label">LANGUAGES</div>
        <div className="language-list">
          {languages.map((item) => (
            <button key={item.name} className={`language-row ${language.name === item.name ? 'active' : ''}`} onClick={() => chooseLanguage(item.name)}>
              <span className="language-mark" style={{ '--lang-color': item.color } as React.CSSProperties}>{item.mark}</span>
              <span>{item.name}</span>
              {language.name === item.name && <span className="active-dot" />}
            </button>
          ))}
        </div>
        <div className="sidebar-bottom">
          <div className="streak-card"><span className="streak-number">{totalDone} / {totalLessons} lessons completed in {language.name}</span></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{activeNav}</strong></div>
          <div className="topbar-actions">
            <label className="search-box"><span>⌕</span><input ref={searchInput} aria-label="Search lessons" placeholder="Search lessons..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>Ctrl K</kbd></label>
            <select aria-label="Learning language" value={language.name} onChange={event => chooseLanguage(event.target.value)}>{languages.map(item => <option key={item.name}>{item.name}</option>)}</select>
          </div>
        </header>

        <div className="page-wrap">
          {storageError && <p className="storage-warning" role="alert">Saved data could not be read or written. Current changes may be lost on reload. <button onClick={() => {
            const ok = save('atelier-completed', completed) && save('atelier-notes', notes);
            let languageSaved = false;
            try { localStorage.setItem('atelier-language', language.name); languageSaved = true; } catch { /* Keep the warning visible. */ }
            setStorageError(!ok || !languageSaved);
          }}>Retry saving current data</button></p>}
          {search.trim() && <section className="search-results" aria-label="Search results"><h2>Lessons</h2>{searchResults.length ? searchResults.map(result => <button key={`${result.trackIndex}:${result.index}`} onClick={() => openLesson(result.trackIndex, result.index)}>{result.title}<small>{result.path}</small></button>) : <p>No matching lessons</p>}</section>}
          {activeNav === 'Overview' && (
            <>
              <section className="welcome-row">
                <div><p className="eyebrow"><span className="eyebrow-dot" /> YOUR LEARNING</p><h1>Make the code<br /><em>make sense.</em></h1></div>
                <div className="progress-ring" aria-label={`${percentage} percent ${language.name} progress`}><svg viewBox="0 0 100 100"><circle className="ring-track" cx="50" cy="50" r="42" /><circle className="ring-progress" style={{ strokeDashoffset: 264 * (1 - percentage / 100) }} cx="50" cy="50" r="42" /></svg><span><strong>{percentage}%</strong><small>{language.name}</small></span></div>
              </section>

              <section className="language-banner">
                <div className="banner-copy"><span className="section-kicker">CURRENT LANGUAGE</span><h2>{language.name}</h2><p>{language.tagline}</p></div>
                <div className="banner-controls">
                  <label className="select-wrap"><span className="language-mark large" style={{ '--lang-color': language.color } as React.CSSProperties}>{language.mark}</span><select id="language-picker" value={language.name} onChange={(e) => chooseLanguage(e.target.value)} aria-label="Choose programming language">{languages.map((item) => <option key={item.name}>{item.name}</option>)}</select><span className="select-chevron">⌄</span></label>
                  <button className="text-button" onClick={() => setActiveNav('Learning paths')}>All paths <span>↗</span></button>
                </div>
                <div className="banner-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><span className="art-bracket">{'{ }'}</span><span className="art-spark">✳</span></div>
              </section>

              <section className="continue-card">
                <div className="continue-label"><span className="play-dot">▶</span> {totalDone === totalLessons ? 'PATHS COMPLETE — REVIEW' : 'NEXT LESSON'}</div>
                <div className="continue-main">
                  <div className="continue-number">{String(resumeLesson(resumeTrack) + 1).padStart(2, '0')}<span>/ 08</span></div>
                  <div className="continue-text"><h3>{tracks[resumeTrack].topics[resumeLesson(resumeTrack)]}</h3><p>{tracks[resumeTrack].title}</p></div>
                  <button className="continue-button" onClick={() => openLesson(resumeTrack, resumeLesson(resumeTrack))}>{totalDone ? 'Continue lesson' : 'Start learning'} <span>→</span></button>
                </div>
                <div className="continue-progress"><span style={{ width: `${percentage}%` }} /></div>
              </section>

              <section className="section-block">
                <div className="section-heading"><div><p className="eyebrow">YOUR CURRICULUM</p><h2>Choose a path</h2></div><button className="view-link" onClick={() => setActiveNav('Learning paths')}>Explore all <span>↗</span></button></div>
                <div className="track-grid">
                  {tracks.map((track, i) => (
                    <button className={`track-card ${i === 0 ? 'track-featured' : ''}`} key={track.title} onClick={() => openLesson(i, resumeLesson(i))}>
                      <div className="track-card-top"><span className={`track-symbol symbol-${i}`}>{track.icon}</span><span className="track-arrow">↗</span></div>
                      <span className="track-level">{track.level}</span><h3>{track.title}</h3><p>{track.description}</p>
                      <div className="track-meta"><span>{trackProgress(i)} / {track.topics.length} completed</span></div>
                      <div className="track-progress"><span style={{ width: `${trackProgress(i) / track.topics.length * 100}%` }} /></div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="bottom-grid">
                <div className="daily-card"><div className="daily-icon">✳</div><div><span className="section-kicker">TODAY’S MOMENT</span><h3>Follow the value</h3><p>Trace one value through a function call.</p></div><button onClick={() => openLesson(0, 0)} aria-label="Start today's moment">→</button></div>
                <div className="ai-card"><div className="ai-mark">⌁</div><div><span className="section-kicker">AI CODE REVIEW</span><h3>Understand the diff</h3><p>Practice asking what changed, and why.</p></div><button onClick={() => openLesson(3, 2)} aria-label="Open AI code review">↗</button></div>
              </section>
            </>
          )}

          {activeNav === 'Learning paths' && (
            <section className="alternate-page"><p className="eyebrow">CURRICULUM / {language.name.toUpperCase()}</p><h1>Learning paths</h1><div className="path-list">{tracks.map((track, i) => <article className="path-row" key={track.title}><div className={`track-symbol symbol-${i}`}>{track.icon}</div><div className="path-detail"><span className="track-level">{track.level}</span><h2>{track.title}</h2><p>{track.description}</p><div className="topic-chips">{track.topics.map((topic, index) => <button key={topic} onClick={() => openLesson(i, index)}>{completed.includes(`${language.name}:${i}:${index}`) ? '✓ ' : ''}{topic}</button>)}</div></div><div className="path-side"><span>{trackProgress(i)} / {track.topics.length} completed</span><button className="outline-button" onClick={() => openLesson(i, resumeLesson(i))}>{trackProgress(i) ? 'Continue' : 'Start path'} <span>→</span></button></div></article>)}</div></section>
          )}
          {activeNav === 'Practice lab' && (
            <Suspense fallback={<p role="status">Loading editor…</p>}><PracticeLab key={language.name} language={language.name} /></Suspense>
          )}
          {activeNav === 'My notes' && (
            <section className="alternate-page"><h1>My notes</h1>{Object.entries(notes).filter(([, text]) => text.trim()).length ? Object.entries(notes).filter(([, text]) => text.trim()).map(([key, text]) => {
              const [name, track, index] = key.split(':');
              const title = tracks[Number(track)]?.topics[Number(index)];
              return <article className="note-card" key={key}><h2>{name} · {title ?? 'Saved note'}</h2><p>{text}</p>{title && <button className="outline-button" onClick={() => { chooseLanguage(name); openLesson(Number(track), Number(index)); }}>Edit note</button>}</article>;
            }) : <div className="notes-empty"><h2>No notes yet</h2><button className="outline-button" onClick={() => openLesson()}>Open a lesson →</button></div>}</section>
          )}

          <footer className="page-footer"><span>CODE ATELIER <i>·</i> LEARN BY UNDERSTANDING</span><button aria-expanded={curriculumOpen} onClick={() => setCurriculumOpen(!curriculumOpen)}>How this curriculum works</button></footer>
          {curriculumOpen && <p className="curriculum-info">Start with foundations, then move through core skills, runtime concepts, and professional practice. Lessons can be opened in any order. Completion records your self-assessment, not certified mastery. Notes and progress are stored on this device. These short lessons are an introduction; professional proficiency also requires projects and language-specific reference material.</p>}
        </div>
      </main>

      {lessonOpen && <dialog ref={dialog} className="lesson-modal" aria-labelledby="lesson-title" onCancel={() => setLessonOpen(false)} onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), textarea, input, select, a[href], [tabindex="0"]'));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}>
          <header className="lesson-top"><span className="lesson-breadcrumb">PATH {String(activeTrack + 1).padStart(2, '0')} <i>/</i> LESSON {String(lessonIndex + 1).padStart(2, '0')}</span><button className="close-button" onClick={() => setLessonOpen(false)} aria-label="Close lesson">×</button></header>
          <div className="lesson-scroll">
            {storageError && <p className="storage-warning" role="alert">Browser saving failed or saved data was unreadable. Keep a copy of your answer before closing this page.</p>}
            <div className="lesson-meta"><span className="lesson-tag">{tracks[activeTrack].level}</span><span>{language.name}</span></div>
            <h2 id="lesson-title">{lessonTitle}</h2>
            <p className="lesson-intro">{lesson.body}</p>
            <div className="insight-box"><span className="insight-star">✳</span><div><strong>Why it matters</strong><p>{lesson.why}</p></div></div>
            {activeTrack === 0 && lessonIndex === 0 && <><div className="code-example"><div className="code-head"><span>Read the example</span><span>{language.name}</span></div><CodeBlock code={language.code} language={language.name} /></div>
            <div className="exercise-block"><h3>{language.question}</h3><div className="answer-list">{language.choices.map((choice, i) => <button key={choice} className={`answer-option ${selectedAnswer === i ? (i === language.answer ? 'correct' : 'incorrect') : ''}`} onClick={() => setSelectedAnswer(i)}>{choice}</button>)}</div>{selectedAnswer !== null && <p role="status">{selectedAnswer === language.answer ? `Correct: ${language.choices[language.answer]}.` : 'Try again. Read the example and compare the choices.'}</p>}</div></>}
            {!(activeTrack === 0 && lessonIndex === 0) && <div className="code-example"><div className="code-head">Pseudocode / scenario — not executable {language.name}</div><CodeBlock code={exercise.code} /></div>}
            <div className="challenge-box"><span className="challenge-label">YOUR TURN · PRACTICE</span><p>{activeTrack === 0 && lessonIndex === 0 ? (language.name === 'SQL' ? 'Rewrite the query to return inactive members instead of active members. Explain which clause changes.' : 'Identify the input and return value of the example. Write a call that greets Ada.') : exercise.task}</p></div>
            <Suspense fallback={<p role="status">Loading editor…</p>}><NotesEditor key={lessonKey} value={notes[lessonKey] ?? ''} language={language.name} onChange={updateNote} /></Suspense>
            <p className="note-hint">Saved on this device when browser storage is available. Code is not executed or graded.</p>
            <button className="outline-button" aria-expanded={showAnswer} onClick={() => setShowAnswer(!showAnswer)}>{showAnswer ? 'Hide reference answer' : 'Compare with reference answer'}</button>
            {showAnswer && <div className="insight-box"><p>{activeTrack === 0 && lessonIndex === 0 && language.name === 'SQL' ? 'Change WHERE active = TRUE to WHERE active = FALSE. This changes row filtering; SELECT and ORDER BY can stay the same.' : exercise.answer}</p></div>}
          </div>
          <footer className="lesson-footer"><button disabled={lessonIndex === 0} className="lesson-prev" onClick={() => { setLessonIndex(lessonIndex - 1); setSelectedAnswer(null); }}>← Previous</button><div className="lesson-actions"><button className="primary-button" disabled={done} onClick={completeLesson}>{done ? 'Completed ✓' : 'Mark complete'}</button><button className="next-lesson" onClick={() => {
            if (lessonIndex < tracks[activeTrack].topics.length - 1) setLessonIndex(lessonIndex + 1);
            else if (activeTrack < tracks.length - 1) { setActiveTrack(activeTrack + 1); setLessonIndex(0); }
            else setLessonOpen(false);
            setSelectedAnswer(null);
            dialog.current?.querySelector('.lesson-scroll')?.scrollTo(0, 0);
          }}>{activeTrack === tracks.length - 1 && lessonIndex === tracks[activeTrack].topics.length - 1 ? 'Finish review' : 'Next lesson →'}</button></div></footer>
        </dialog>}
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
}

export default App;
