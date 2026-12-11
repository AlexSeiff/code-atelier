import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { rust } from '@codemirror/lang-rust';
import { sql, SQLite } from '@codemirror/lang-sql';
import { StreamLanguage } from '@codemirror/language';
import { csharp } from '@codemirror/legacy-modes/mode/clike';
import { completeFromList } from '@codemirror/autocomplete';

export const editorLanguages = {
  JavaScript: {
    file: 'main.js', command: 'node main.js',
    starter: 'function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("Ada"));\n',
    extension: () => javascript(),
  },
  TypeScript: {
    file: 'main.ts', command: 'npx tsc main.ts --target es2022 && node main.js',
    starter: 'type Member = { name: string };\n\nfunction greet(member: Member): string {\n  return `Hello, ${member.name}!`;\n}\n\nconsole.log(greet({ name: "Ada" }));\n',
    extension: () => javascript({ typescript: true }),
  },
  Python: {
    file: 'main.py', command: 'python main.py',
    starter: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"\n\n\nprint(greet("Ada"))\n',
    extension: () => python(),
  },
  Java: {
    file: 'Main.java', command: 'javac Main.java && java Main',
    starter: 'public class Main {\n    static String greet(String name) {\n        return "Hello, " + name + "!";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(greet("Ada"));\n    }\n}\n',
    extension: () => java(),
  },
  Rust: {
    file: 'main.rs', command: 'rustc main.rs -o greeting  (then run the produced executable)',
    starter: 'fn greet(name: &str) -> String {\n    format!("Hello, {}!", name)\n}\n\nfn main() {\n    println!("{}", greet("Ada"));\n}\n',
    extension: () => rust(),
  },
  'C#': {
    file: 'Program.cs', command: 'dotnet new console -n Greeting; replace Greeting/Program.cs with this file; dotnet run --project Greeting',
    starter: 'using System;\n\nclass Program\n{\n    static string Greet(string name) => $"Hello, {name}!";\n\n    static void Main()\n    {\n        Console.WriteLine(Greet("Ada"));\n    }\n}\n',
    extension: () => {
      const language = StreamLanguage.define(csharp);
      return [language, language.data.of({ autocomplete: completeFromList(
        ['using', 'class', 'public', 'private', 'static', 'void', 'string', 'int', 'bool', 'return', 'if', 'else', 'foreach', 'var', 'new', 'async', 'await', 'record', 'namespace']
          .map(label => ({ label, type: 'keyword' })),
      ) })];
    },
  },
  SQL: {
    file: 'query.sql', command: 'sqlite3 learning.db < query.sql',
    starter: "CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT, active INTEGER);\nINSERT INTO members (name, active) VALUES ('Ada', 1), ('Grace', 0);\n\nSELECT name\nFROM members\nWHERE active = 1;\n",
    extension: () => sql({ dialect: SQLite, upperCaseKeywords: true, schema: { members: ['id', 'name', 'active'] } }),
  },
};

export type EditorLanguage = keyof typeof editorLanguages;
export function editorConfig(language: string) {
  return editorLanguages[language as EditorLanguage] ?? editorLanguages.JavaScript;
}
