import { completeFromList } from '@codemirror/autocomplete';
import { StreamLanguage, type StreamParser } from '@codemirror/language';
import type { Extension } from '@codemirror/state';
import type { TFunction } from 'i18next';

/** Legacy modes have no completion source of their own, so they get a keyword list. */
function legacyMode(parser: StreamParser<unknown>, keywords: string[]): Extension {
  const language = StreamLanguage.define(parser);
  return [language, language.data.of({ autocomplete: completeFromList(keywords.map(label => ({ label, type: 'keyword' }))) })];
}

// Each language mode is its own chunk: `load` is only called for the language the editor shows.
const languages = {
  JavaScript: {
    file: 'main.js', command: 'node main.js',
    starter: () => 'const name = "Ada";\nconsole.log(name);\n',
    load: () => import('@codemirror/lang-javascript').then(mode => mode.javascript()),
  },
  TypeScript: {
    file: 'main.ts', command: 'npx tsc main.ts --target es2022 && node main.js',
    starter: () => 'const name: string = "Ada";\nconsole.log(name);\n',
    load: () => import('@codemirror/lang-javascript').then(mode => mode.javascript({ typescript: true })),
  },
  Python: {
    file: 'main.py', command: 'python main.py',
    starter: () => 'name = "Ada"\nprint(name)\n',
    load: () => import('@codemirror/lang-python').then(mode => mode.python()),
  },
  Java: {
    file: 'Main.java', command: 'javac Main.java && java Main',
    starter: (t: TFunction) => `// ${t('app.editor.starter.java')}\n\npublic class Main {\n    public static void main(String[] args) {\n        String name = "Ada";\n        System.out.println(name);\n    }\n}\n`,
    load: () => import('@codemirror/lang-java').then(mode => mode.java()),
  },
  Rust: {
    file: 'main.rs', command: 'rustc main.rs -o greeting  (then run the produced executable)',
    starter: (t: TFunction) => `// ${t('app.editor.starter.rust')}\n\nfn main() {\n    let name = "Ada";\n    println!("{}", name);\n}\n`,
    load: () => import('@codemirror/lang-rust').then(mode => mode.rust()),
  },
  'C#': {
    file: 'Program.cs', command: 'dotnet new console -n Greeting; replace Greeting/Program.cs with this file; dotnet run --project Greeting',
    starter: (t: TFunction) => `// ${t('app.editor.starter.csharp')}\n\nstring name = "Ada";\nSystem.Console.WriteLine(name);\n`,
    load: () => import('@codemirror/legacy-modes/mode/clike').then(mode => legacyMode(mode.csharp,
      ['using', 'class', 'public', 'private', 'static', 'void', 'string', 'int', 'bool', 'return', 'if', 'else', 'foreach', 'var', 'new', 'async', 'await', 'record', 'namespace'])),
  },
  Go: {
    file: 'main.go', command: 'go run main.go',
    starter: (t: TFunction) => `// ${t('app.editor.starter.go')}\n\npackage main\n\nimport "fmt"\n\nfunc main() {\n\tname := "Ada"\n\tfmt.Println(name)\n}\n`,
    load: () => import('@codemirror/legacy-modes/mode/go').then(mode => legacyMode(mode.go,
      ['package', 'import', 'func', 'var', 'const', 'type', 'struct', 'interface', 'return', 'if', 'else', 'for', 'range', 'switch', 'case', 'defer', 'go', 'chan', 'select', 'map', 'make', 'new', 'error', 'nil', 'true', 'false'])),
  },
  SQL: {
    file: 'query.sql', command: 'sqlite3 learning.db < query.sql',
    starter: (t: TFunction) => `-- ${t('app.editor.starter.sql')}\nSELECT 'Ada' AS name;\n`,
    load: () => import('@codemirror/lang-sql').then(mode => mode.sql({ dialect: mode.SQLite, upperCaseKeywords: true, schema: { members: ['id', 'name', 'active'] } })),
  },
};

export type EditorLanguage = keyof typeof languages;
export type EditorSettings = {
  file: string;
  command: string;
  /** The starter is resolved on each call so its comment follows the interface language. */
  starter: (t: TFunction) => string;
  /** Loads the language support (highlighting, indentation, completions) on demand. */
  load: () => Promise<Extension>;
};

export const editorLanguages: Record<string, EditorSettings> = languages;

export function editorConfig(language: string): EditorSettings {
  return editorLanguages[language] ?? editorLanguages.JavaScript;
}

const loaded = new Map<EditorSettings, Extension>();
const pending = new Map<EditorSettings, Promise<Extension>>();

/** The language support if it has already been loaded, so a remounted editor highlights at once. */
export function loadedLanguageSupport(language: string): Extension | undefined {
  return loaded.get(editorConfig(language));
}

/** Loads the language support once; a failed load is forgotten so a later mount can retry. */
export function loadLanguageSupport(language: string): Promise<Extension> {
  const config = editorConfig(language);
  let promise = pending.get(config);
  if (!promise) {
    promise = config.load().then(
      extension => { loaded.set(config, extension); return extension; },
      error => { pending.delete(config); throw error; },
    );
    pending.set(config, promise);
  }
  return promise;
}
