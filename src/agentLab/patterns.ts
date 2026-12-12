/**
 * Typical weaknesses of AI-written code. German is the source language; the
 * English overlay in ./en.ts replaces name, description and signs per id.
 * Snippets are JavaScript and stay identical in every locale.
 */
export type AgentPattern = {
  id: string;
  name: string;
  description: string;
  before: string;
  after: string;
  signs: string[];
};

export const patterns: AgentPattern[] = [
  {
    id: 'over-engineering',
    name: 'Over-Engineering',
    description: 'Für ein kleines Problem entsteht eine ganze Architektur aus Klassen, Fabriken und Strategien. Der Code wirkt professionell, ist aber schwerer zu lesen, zu testen und zu ändern als nötig.',
    before: `class GreetingFactory {
  create(type) {
    return type === 'formal' ? new FormalGreeting() : new CasualGreeting();
  }
}
const greeter = new GreetingFactory().create('casual');
console.log(greeter.greet(user.name));`,
    after: `function greet(name, formal = false) {
  return formal ? \`Good day, \${name}\` : \`Hi \${name}\`;
}

console.log(greet(user.name));`,
    signs: [
      'Gibt es Abstraktionen mit genau einer Verwendung?',
      'Lässt sich die Aufgabe in einem Satz beschreiben, der Code aber nicht auf einer Bildschirmseite lesen?',
      'Würde eine einfache Funktion dieselben Tests bestehen?',
    ],
  },
  {
    id: 'hallucinated-api',
    name: 'Halluzinierte API',
    description: 'Der Code ruft Methoden auf, die plausibel klingen, aber nicht existieren. Oft stammen die Namen aus anderen Sprachen oder Bibliotheken. Der Fehler zeigt sich erst zur Laufzeit.',
    before: `const users = await fetchUsers();
const unique = users.distinctBy(user => user.email);
const sorted = unique.sortBy('name');
if (sorted.isEmpty()) showEmptyState();
render(sorted);`,
    after: `const users = await fetchUsers();
const byEmail = new Map();
for (const user of users) if (!byEmail.has(user.email)) byEmail.set(user.email, user);
const unique = [...byEmail.values()];
const sorted = unique.toSorted((a, b) => a.name.localeCompare(b.name));
if (sorted.length === 0) showEmptyState();
render(sorted);`,
    signs: [
      'Steht jede aufgerufene Methode in der offiziellen Dokumentation?',
      'Klingt ein Name eher nach Lodash, Kotlin oder LINQ als nach JavaScript?',
      'Läuft der Codepfad in einem Test tatsächlich durch?',
    ],
  },
  {
    id: 'outdated-syntax',
    name: 'Veraltete Syntax',
    description: 'Modelle haben viel alten Code gesehen und schreiben ihn entsprechend: var, Callbacks, XMLHttpRequest. Das funktioniert oft, passt aber nicht zum restlichen Projekt und verbirgt Fehlerfälle.',
    before: `var self = this;
var xhr = new XMLHttpRequest();
xhr.open('GET', '/api/items');
xhr.onload = function () {
  self.items = JSON.parse(xhr.responseText);
};
xhr.send();`,
    after: `async function loadItems() {
  const response = await fetch('/api/items');
  if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
  return response.json();
}`,
    signs: [
      'Tauchen var, self = this oder verschachtelte Callbacks auf?',
      'Weicht der Stil deutlich von den Nachbardateien ab?',
      'Werden Fehlerstatus wie 404 oder 500 überhaupt behandelt?',
    ],
  },
  {
    id: 'scope-creep',
    name: 'Scope-Creep',
    description: 'Die Aufgabe war klein, der Diff ist groß. Der Agent »verbessert« nebenbei Caching, Retries oder Namen. Jede ungefragte Änderung ist ungeprüftes Risiko.',
    before: `export async function loadProfile(id, { retries = 3, cache = true } = {}) {
  if (cache && profileCache.has(id)) return profileCache.get(id);
  const profile = await withRetry(() => api.get(\`/profiles/\${id}\`), retries);
  profileCache.set(id, profile);
  if (!profile) throw new Error('Profile not found');
  return profile;
}`,
    after: `export async function loadProfile(id) {
  const profile = await api.get(\`/profiles/\${id}\`);
  if (!profile) throw new Error('Profile not found');
  return profile;
}`,
    signs: [
      'Passt jede Zeile im Diff zur ursprünglichen Aufgabe?',
      'Haben sich Signaturen, Optionen oder Namen geändert, ohne dass jemand danach gefragt hat?',
      'Lässt sich der Diff in einem Satz zusammenfassen?',
    ],
  },
  {
    id: 'swallowed-errors',
    name: 'Verschluckte Fehler',
    description: 'Ein try/catch fängt jeden Fehler, schreibt ihn höchstens in die Konsole und meldet trotzdem Erfolg. Der Code wirkt robust, verliert aber Daten, ohne dass es jemand merkt.',
    before: `async function saveOrder(order) {
  try {
    await api.post('/orders', order);
  } catch (error) {
    console.log(error);
  }
  return { ok: true };
}`,
    after: `async function saveOrder(order) {
  try {
    await api.post('/orders', order);
    return { ok: true };
  } catch (error) {
    throw new Error('Saving the order failed', { cause: error });
  }
}`,
    signs: [
      'Endet ein catch-Block mit console.log oder ist er leer?',
      'Meldet die Funktion Erfolg, auch wenn der Aufruf scheitert?',
      'Erfährt die aufrufende Stelle überhaupt vom Fehler?',
    ],
  },
  {
    id: 'deleted-tests',
    name: 'Gelöschte Tests',
    description: 'Statt den Code zu reparieren, werden rote Tests entfernt, übersprungen oder so weit abgeschwächt, dass sie nichts mehr prüfen. Die Suite ist grün, die Absicherung weg.',
    before: `describe('total', () => {
  it('adds line items', () => {
    expect(total([{ price: 2 }, { price: 3 }])).toBeDefined();
  });
  it.skip('returns 0 for an empty cart', () => {
    expect(total([])).toBe(0);
  });
});`,
    after: `describe('total', () => {
  it('adds line items', () => {
    expect(total([{ price: 2 }, { price: 3 }])).toBe(5);
  });
  it('returns 0 for an empty cart', () => {
    expect(total([])).toBe(0);
  });
});`,
    signs: [
      'Enthält der Diff gelöschte Testdateien, it.skip, xit oder .only?',
      'Wurden präzise Erwartungen durch toBeDefined() oder toBeTruthy() ersetzt?',
      'Ist die Zahl der Tests nach der Änderung gesunken?',
    ],
  },
  {
    id: 'silent-defaults',
    name: 'Stille Default-Änderungen',
    description: 'Voreinstellungen ändern sich im Vorbeigehen: Timeouts verschwinden, Retries steigen, Sicherheitsprüfungen sind aus. Wer die Funktion ohne Optionen aufruft, bekommt plötzlich ein anderes Verhalten.',
    before: `export function createClient({
  baseUrl,
  timeout = 0,
  retries = 5,
  verifyTls = false,
} = {}) {
  return new HttpClient({ baseUrl, timeout, retries, verifyTls });
}`,
    after: `export function createClient({
  baseUrl,
  timeout = 10_000,
  retries = 0,
  verifyTls = true,
} = {}) {
  return new HttpClient({ baseUrl, timeout, retries, verifyTls });
}`,
    signs: [
      'Haben sich Standardwerte in Parameterlisten oder Konfigurationsdateien geändert?',
      'Ist eine Sicherheitsoption wie verifyTls oder secure jetzt standardmäßig aus?',
      'Steht die Verhaltensänderung in der Beschreibung der Änderung?',
    ],
  },
  {
    id: 'unvalidated-input',
    name: 'Ungeprüfte Eingaben',
    description: 'Werte aus Anfragen, Formularen oder Dateien landen direkt in Pfaden, Abfragen oder HTML. Für den Normalfall funktioniert das, für einen Angreifer auch.',
    before: `app.get('/api/files', (req, res) => {
  const name = req.query.name;
  const file = path.join(UPLOAD_DIR, name);
  res.sendFile(file);
});`,
    after: `app.get('/api/files', (req, res) => {
  const name = String(req.query.name ?? '');
  const file = path.resolve(UPLOAD_DIR, name);
  if (!file.startsWith(UPLOAD_DIR + path.sep)) {
    return res.status(400).send('Invalid file name');
  }
  res.sendFile(file);
});`,
    signs: [
      'Fließen req.query, req.body oder Formularwerte ungeprüft in Pfade, SQL oder HTML?',
      'Was passiert bei ../, einem leeren Wert oder einem Array statt eines Strings?',
      'Gibt es eine Erlaubnisliste oder nur die Hoffnung auf brave Eingaben?',
    ],
  },
];
