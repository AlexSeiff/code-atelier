import { LanguageEditor } from './LanguageEditor';

export function NotesEditor(props: { value: string; language: string; onChange: (value: string) => void }) {
  return <LanguageEditor {...props} label="Code lesen und Notizen festhalten" />;
}
