import { useTranslation } from 'react-i18next';
import { LanguageEditor } from './LanguageEditor';

// Remounted by key when the interface language changes, so the placeholder and labels follow it.

export function NotesEditor(props: { value: string; language: string; onChange: (value: string) => void }) {
  const { t } = useTranslation();
  return <LanguageEditor {...props} label={t('app.editor.notesLabel')} />;
}
