/** The fixed taxonomy of typical AI change patterns. The German names are the ids. */
export const diffPatterns = [
  'Verschluckte Fehler',
  'Stille Default-Änderungen',
  'Grenzwert geändert',
  'Name verschattet',
  'Ungeprüfte Eingaben',
  'Abhängigkeit ohne Prüfung',
] as const;
export type DiffPattern = (typeof diffPatterns)[number];

/** One line pair. `null` means the side has no line (pure insertion or deletion). */
export interface DiffRow {
  original: string | null;
  changed: string | null;
}

export interface DiffScenario {
  id: string;
  language: string;
  title: string;
  rows: DiffRow[];
  /** Answer key: indexes into `rows` whose change alters behaviour. */
  behaviorRows: number[];
  pattern: DiffPattern;
  explanation: string;
}

/** A row is a change when both sides differ; identical rows are context. */
export const isChangedRow = (row: DiffRow) => row.original !== row.changed;

const same = (line: string): DiffRow => ({ original: line, changed: line });
const change = (original: string, changed: string): DiffRow => ({ original, changed });
const add = (changed: string): DiffRow => ({ original: null, changed });
const del = (original: string): DiffRow => ({ original, changed: null });

export const diffScenarios: DiffScenario[] = [
  {
    id: 'js-discount-limit',
    language: 'JavaScript',
    title: 'Mengenrabatt',
    rows: [
      same('function discount(order) {'),
      change('  const minItems = 10;', '  const MIN_ITEMS = 10;'),
      change('  if (order.items.length >= minItems) {', '  if (order.items.length > MIN_ITEMS) {'),
      same('    return order.total * 0.9;'),
      same('  }'),
      change('  return order.total;', '  return order.total; // no discount'),
      same('}'),
    ],
    behaviorRows: [2],
    pattern: 'Grenzwert geändert',
    explanation: 'Aus >= wurde >. Eine Bestellung mit genau 10 Artikeln bekommt jetzt keinen Rabatt mehr. Die Umbenennung in MIN_ITEMS und der Kommentar ändern nichts am Ergebnis. Ein Test mit genau 10 Artikeln hätte den Fehler sofort gezeigt.',
  },
  {
    id: 'js-config-catch',
    language: 'JavaScript',
    title: 'Konfiguration laden',
    rows: [
      same('async function loadConfig(path) {'),
      change("  const text = await readFile(path, 'utf8');", "  const text = await readFile(path, 'utf8').catch(() => '{}');"),
      change('  const config = JSON.parse(text);', '  const parsed = JSON.parse(text);'),
      change('  return config;', '  return parsed;'),
      same('}'),
    ],
    behaviorRows: [1],
    pattern: 'Verschluckte Fehler',
    explanation: 'Fehlt die Datei oder ist sie nicht lesbar, liefert .catch() still ein leeres Objekt. Das Programm startet dann mit einer leeren Konfiguration, statt den Fehler zu melden. config → parsed ist nur eine Umbenennung.',
  },
  {
    id: 'ts-retry-default',
    language: 'TypeScript',
    title: 'Wiederholungsversuche',
    rows: [
      change('export async function fetchWithRetry(url: string, retries = 3): Promise<Response> {', 'export async function fetchWithRetry(url: string, retries = 0): Promise<Response> {'),
      same('  for (let attempt = 0; attempt <= retries; attempt++) {'),
      change('    const res = await fetch(url);', '    const response = await fetch(url);'),
      change('    if (res.ok) return res;', '    if (response.ok) return response;'),
      same('  }'),
      same('  throw new Error(`Failed: ${url}`);'),
      same('}'),
    ],
    behaviorRows: [0],
    pattern: 'Stille Default-Änderungen',
    explanation: 'Der Standardwert für retries sinkt von 3 auf 0. Alle Aufrufe ohne zweites Argument versuchen es jetzt nur noch einmal, obwohl sich an keinem Aufruf etwas geändert hat. res → response ist eine reine Umbenennung.',
  },
  {
    id: 'ts-age-validation',
    language: 'TypeScript',
    title: 'Alter aus dem Formular',
    rows: [
      same('function parseAge(input: string): number {'),
      change('  const age = Number(input);', '  const age = Number( input );'),
      del('  if (!Number.isInteger(age) || age < 0) {'),
      del("    throw new RangeError('Invalid age');"),
      del('  }'),
      same('  return age;'),
      same('}'),
    ],
    behaviorRows: [2, 3, 4],
    pattern: 'Ungeprüfte Eingaben',
    explanation: 'Die Prüfung auf ganze, nicht negative Zahlen wurde entfernt. Jetzt kommen NaN, -3 oder 2.5 ungeprüft durch. Die Leerzeichen in Number( input ) sind nur Formatierung.',
  },
  {
    id: 'py-shadow-len',
    language: 'Python',
    title: 'Wörter zusammenfassen',
    rows: [
      same('def summarize(words):'),
      change('    result = [w.strip() for w in words]', '    cleaned = [w.strip() for w in words]'),
      change('    count = len(result)', '    len = len(cleaned)'),
      change('    return f"{count} words, longest: {max(map(len, result))}"', '    return f"{len} words, longest: {max(map(len, cleaned))}"'),
    ],
    behaviorRows: [2],
    pattern: 'Name verschattet',
    explanation: 'Die Zuweisung len = len(cleaned) macht len in der ganzen Funktion zu einer lokalen Variable und verdeckt die eingebaute Funktion len. Deshalb wirft schon diese Zeile einen UnboundLocalError. Die return-Zeile übernimmt nur die neuen Namen, result → cleaned und count → len sind dort reine Umbenennungen.',
  },
  {
    id: 'py-password-length',
    language: 'Python',
    title: 'Passwortregel',
    rows: [
      change('MIN_LENGTH = 12', 'MIN_LENGTH = 8'),
      same('def is_strong(password: str) -> bool:'),
      change('    """Check the password policy."""', '    """Return True if the password meets the policy."""'),
      change('    long_enough = len(password) >= MIN_LENGTH', '    long_enough = len(password) >= MIN_LENGTH  # policy'),
      same('    return long_enough and any(c.isdigit() for c in password)'),
    ],
    behaviorRows: [0],
    pattern: 'Grenzwert geändert',
    explanation: 'Die Mindestlänge sinkt von 12 auf 8 Zeichen. Die Funktion sieht unverändert aus, aber sie akzeptiert jetzt schwächere Passwörter. Docstring und Kommentar ändern nichts am Verhalten.',
  },
  {
    id: 'java-port-fallback',
    language: 'Java',
    title: 'Port aus der Umgebung',
    rows: [
      add('/** Reads the server port. */'),
      change('static int readPort(String value) {', 'static int readPort(String raw) {'),
      change('    return Integer.parseInt(value);', '    try { return Integer.parseInt(raw); } catch (NumberFormatException e) { return 8080; }'),
      same('}'),
    ],
    behaviorRows: [2],
    pattern: 'Verschluckte Fehler',
    explanation: 'Ein Tippfehler in der Konfiguration führt nicht mehr zu einer Fehlermeldung. Der catch-Block fängt die Ausnahme ab und startet still auf Port 8080. Kommentar und Umbenennung des Parameters sind kosmetisch.',
  },
  {
    id: 'java-profile-client',
    language: 'Java',
    title: 'Nutzer registrieren',
    rows: [
      same('User register(String email) {'),
      same('    if (email == null || email.isBlank()) throw new IllegalArgumentException("email");'),
      change('    String normalized = email.trim().toLowerCase();', '    var normalized = email.trim().toLowerCase();'),
      add('    Profile profile = profileClient.fetch(normalized);'),
      change('    return users.save(new User(normalized));', '    return users.save(new User(normalized, profile.displayName()));'),
      same('}'),
    ],
    behaviorRows: [3, 4],
    pattern: 'Abhängigkeit ohne Prüfung',
    explanation: 'Die Registrierung hängt jetzt von einem externen Dienst ab. Ist er nicht erreichbar oder liefert er null, scheitert die Registrierung mit einer Ausnahme oder einer NullPointerException. var statt String ist nur Schreibweise.',
  },
  {
    id: 'rust-timeout-default',
    language: 'Rust',
    title: 'Zeitlimit',
    rows: [
      same('pub fn timeout(config: &Config) -> Duration {'),
      change('    let secs = config.timeout_secs.expect("timeout_secs missing");', '    let secs = config.timeout_secs.unwrap_or_default();'),
      change('    Duration::from_secs(secs)', '    Duration::from_secs(secs) // seconds'),
      same('}'),
    ],
    behaviorRows: [1],
    pattern: 'Stille Default-Änderungen',
    explanation: 'Fehlt timeout_secs, bricht das Programm nicht mehr mit einer klaren Meldung ab. unwrap_or_default() setzt still 0 Sekunden ein, und jede Anfrage läuft sofort in das Zeitlimit. Der Kommentar ist kosmetisch.',
  },
  {
    id: 'rust-page-bounds',
    language: 'Rust',
    title: 'Seitenweise laden',
    rows: [
      same('const PAGE_LIMIT: usize = 50;'),
      same('fn page(items: &[Item], index: usize) -> &[Item] {'),
      change('    let start = (index * PAGE_LIMIT).min(items.len());', '    let first = (index * PAGE_LIMIT).min(items.len());'),
      change('    let end = (start + PAGE_LIMIT).min(items.len());', '    let last = (first + PAGE_LIMIT - 1).min(items.len());'),
      change('    &items[start..end]', '    &items[first..last]'),
      same('}'),
    ],
    behaviorRows: [3],
    pattern: 'Grenzwert geändert',
    explanation: 'Der Bereich first..last schließt das Ende aus. Mit - 1 enthält jede Seite nur noch 49 statt 50 Einträge, und je Seite fehlt ein Eintrag. start/end → first/last ist nur eine Umbenennung.',
  },
  {
    id: 'csharp-save-catch',
    language: 'C#',
    title: 'Bestellung speichern',
    rows: [
      change('public async Task SaveAsync(Order order)', 'public async Task SaveAsync(Order newOrder)'),
      same('{'),
      change('    await _db.Orders.AddAsync(order);', '    await _db.Orders.AddAsync(newOrder);'),
      change('    await _db.SaveChangesAsync();', '    try { await _db.SaveChangesAsync(); } catch (DbUpdateException) { }'),
      same('}'),
    ],
    behaviorRows: [3],
    pattern: 'Verschluckte Fehler',
    explanation: 'Schlägt das Speichern fehl, verschwindet die Ausnahme im leeren catch-Block. Der Aufrufer glaubt, die Bestellung sei gespeichert. order → newOrder ist nur eine Umbenennung.',
  },
  {
    id: 'csharp-shadow-rate',
    language: 'C#',
    title: 'Rabatt anwenden',
    rows: [
      same('private decimal rate = 0.2m;'),
      add('/// Applies the discount rate.'),
      same('decimal Apply(decimal price)'),
      same('{'),
      add('    var rate = price > 100 ? 0.1m : 0m;'),
      same('    return price - price * rate;'),
      same('}'),
    ],
    behaviorRows: [4],
    pattern: 'Name verschattet',
    explanation: 'Die lokale Variable rate verdeckt das Feld rate. Die unveränderte return-Zeile rechnet jetzt mit 0 % oder 10 % statt mit 20 %. Der XML-Kommentar ist kosmetisch.',
  },
  {
    id: 'go-ignored-error',
    language: 'Go',
    title: 'Limit einlesen',
    rows: [
      add('// loadLimit parses the configured limit.'),
      same('func loadLimit(s string) int {'),
      change('\tn, err := strconv.Atoi(s)', '\tn, _ := strconv.Atoi(s)'),
      del('\tif err != nil {'),
      del('\t\tlog.Fatalf("invalid limit %q: %v", s, err)'),
      del('\t}'),
      same('\treturn n'),
      same('}'),
    ],
    behaviorRows: [2, 3, 4, 5],
    pattern: 'Verschluckte Fehler',
    explanation: 'Der Fehler von strconv.Atoi wird mit _ verworfen. Ist die Eingabe keine Zahl, ist n einfach 0, und das Programm läuft mit Limit 0 weiter. Ist die Zahl zu groß oder zu klein für int, bekommst du still den größten oder kleinsten möglichen Wert. Der neue Kommentar ist kosmetisch.',
  },
  {
    id: 'go-path-input',
    language: 'Go',
    title: 'Datei ausliefern',
    rows: [
      same('func serveFile(w http.ResponseWriter, r *http.Request) {'),
      change('\tname := filepath.Base(r.URL.Query().Get("file"))', '\tname := r.URL.Query().Get("file")'),
      change('\tpath := filepath.Join(baseDir, name)', '\tfullPath := filepath.Join(baseDir, name)'),
      change('\thttp.ServeFile(w, r, path)', '\thttp.ServeFile(w, r, fullPath)'),
      same('}'),
    ],
    behaviorRows: [1],
    pattern: 'Ungeprüfte Eingaben',
    explanation: 'filepath.Base fiel weg. Ein Wert wie ../../etc/passwd verlässt jetzt baseDir, und Angreifer können beliebige Dateien lesen. path → fullPath ist nur eine Umbenennung.',
  },
  {
    id: 'sql-newsletter-default',
    language: 'SQL',
    title: 'Neue Spalte',
    rows: [
      change('-- members must opt in', '-- members opt in explicitly'),
      same('ALTER TABLE members'),
      change('  ADD COLUMN newsletter BOOLEAN NOT NULL DEFAULT FALSE;', '  ADD COLUMN newsletter BOOLEAN NOT NULL DEFAULT TRUE;'),
    ],
    behaviorRows: [2],
    pattern: 'Stille Default-Änderungen',
    explanation: 'Mit DEFAULT TRUE sind alle bestehenden und neuen Mitglieder sofort für den Newsletter angemeldet. Der Kommentar behauptet weiterhin das Gegenteil, ändert aber nichts.',
  },
  {
    id: 'sql-active-limit',
    language: 'SQL',
    title: 'Aktive Mitglieder',
    rows: [
      change('SELECT id, name', 'SELECT id, name  -- for the report'),
      same('FROM members'),
      change("WHERE active = 1 AND last_login >= DATE '2026-01-01'", "WHERE active = 1 AND last_login > DATE '2026-01-01'"),
      change('ORDER BY name', 'ORDER BY name ASC'),
      change('LIMIT 100;', 'LIMIT 10;'),
    ],
    behaviorRows: [2, 4],
    pattern: 'Grenzwert geändert',
    explanation: 'Zwei Grenzen haben sich verschoben: Ist last_login eine DATE-Spalte, fehlt jetzt, wer sich zuletzt genau am 1. Januar eingeloggt hat (bei TIMESTAMP nur Logins um exakt 00:00:00 Uhr), und es kommen nur noch 10 statt 100 Zeilen zurück. ASC ist der Standard und der Kommentar kosmetisch.',
  },
];

export interface RowResult {
  index: number;
  marked: boolean;
  changesBehavior: boolean;
}

/** Grades the marked rows against the answer key; only changed rows count. */
export function gradeScenario(scenario: DiffScenario, marked: ReadonlySet<number>) {
  const results: RowResult[] = scenario.rows.flatMap((row, index) => isChangedRow(row)
    ? [{ index, marked: marked.has(index), changesBehavior: scenario.behaviorRows.includes(index) }]
    : []);
  const correct = results.filter(result => result.marked === result.changesBehavior).length;
  return {
    results,
    correct,
    total: results.length,
    missed: results.some(result => result.changesBehavior && !result.marked),
    falseAlarm: results.some(result => !result.changesBehavior && result.marked),
  };
}
