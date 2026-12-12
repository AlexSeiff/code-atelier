import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { rust } from '@codemirror/lang-rust';
import { sql, SQLite } from '@codemirror/lang-sql';
import { StreamLanguage } from '@codemirror/language';
import type { Extension } from '@codemirror/state';
import { csharp } from '@codemirror/legacy-modes/mode/clike';
import { completeFromList } from '@codemirror/autocomplete';
import { go } from '@codemirror/legacy-modes/mode/go';
import type { TFunction } from 'i18next';

const languages = {
  JavaScript: {
    file: 'main.js', command: 'node main.js',
    starter: () => 'const name = "Ada";\nconsole.log(name);\n',
    extension: () => javascript(),
  },
  TypeScript: {
    file: 'main.ts', command: 'npx tsc main.ts --target es2022 && node main.js',
    starter: () => 'const name: string = "Ada";\nconsole.log(name);\n',
    extension: () => javascript({ typescript: true }),
  },
  Python: {
    file: 'main.py', command: 'python main.py',
    starter: () => 'name = "Ada"\nprint(name)\n',
    extension: () => python(),
  },
  Java: {
    file: 'Main.java', command: 'javac Main.java && java Main',
    starter: (t: TFunction) => `// ${t('app.editor.starter.java')}\n\npublic class Main {\n    public static void main(String[] args) {\n        String name = "Ada";\n        System.out.println(name);\n    }\n}\n`,
    extension: () => java(),
  },
  Rust: {
    file: 'main.rs', command: 'rustc main.rs -o greeting  (then run the produced executable)',
    starter: (t: TFunction) => `// ${t('app.editor.starter.rust')}\n\nfn main() {\n    let name = "Ada";\n    println!("{}", name);\n}\n`,
    extension: () => rust(),
  },
  'C#': {
    file: 'Program.cs', command: 'dotnet new console -n Greeting; replace Greeting/Program.cs with this file; dotnet run --project Greeting',
    starter: (t: TFunction) => `// ${t('app.editor.starter.csharp')}\n\nstring name = "Ada";\nSystem.Console.WriteLine(name);\n`,
    extension: () => {
      const language = StreamLanguage.define(csharp);
      return [language, language.data.of({ autocomplete: completeFromList(
        ['using', 'class', 'public', 'private', 'static', 'void', 'string', 'int', 'bool', 'return', 'if', 'else', 'foreach', 'var', 'new', 'async', 'await', 'record', 'namespace']
          .map(label => ({ label, type: 'keyword' })),
      ) })];
    },
  },
  Go: {
    file: 'main.go', command: 'go run main.go',
    starter: (t: TFunction) => `// ${t('app.editor.starter.go')}\n\npackage main\n\nimport "fmt"\n\nfunc main() {\n\tname := "Ada"\n\tfmt.Println(name)\n}\n`,
    extension: () => {
      const language = StreamLanguage.define(go);
      return [language, language.data.of({ autocomplete: completeFromList(
        ['package', 'import', 'func', 'var', 'const', 'type', 'struct', 'interface', 'return', 'if', 'else', 'for', 'range', 'switch', 'case', 'defer', 'go', 'chan', 'select', 'map', 'make', 'new', 'error', 'nil', 'true', 'false']
          .map(label => ({ label, type: 'keyword' })),
      ) })];
    },
  },
  SQL: {
    file: 'query.sql', command: 'sqlite3 learning.db < query.sql',
    starter: (t: TFunction) => `-- ${t('app.editor.starter.sql')}\nSELECT 'Ada' AS name;\n`,
    extension: () => sql({ dialect: SQLite, upperCaseKeywords: true, schema: { members: ['id', 'name', 'active'] } }),
  },
};

export type EditorLanguage = keyof typeof languages;
export type EditorSettings = {
  file: string;
  command: string;
  /** The starter is resolved on each call so its comment follows the interface language. */
  starter: (t: TFunction) => string;
  extension: () => Extension;
};

export const editorLanguages: Record<string, EditorSettings> = languages;

export function editorConfig(language: string): EditorSettings {
  return editorLanguages[language] ?? editorLanguages.JavaScript;
}
