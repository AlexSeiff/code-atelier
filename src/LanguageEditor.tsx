import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Compartment, EditorState, type Extension } from '@codemirror/state';
import { EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers, placeholder } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentLess, indentMore, redo, undo } from '@codemirror/commands';
import { acceptCompletion, autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from '@codemirror/autocomplete';
import { bracketMatching, foldGutter, foldKeymap, HighlightStyle, indentOnInput, syntaxHighlighting } from '@codemirror/language';
import { openSearchPanel, searchKeymap } from '@codemirror/search';
import { tags } from '@lezer/highlight';
import { editorConfig, loadedLanguageSupport, loadLanguageSupport } from './editorLanguages';

// Colours and fonts come from the tokens in tokens.css, shared with the static code blocks.
const colors = HighlightStyle.define([
  { tag: tags.keyword, color: 'var(--syntax-keyword)' },
  { tag: [tags.string, tags.special(tags.string)], color: 'var(--syntax-string)' },
  { tag: tags.comment, color: 'var(--syntax-comment)' },
  { tag: [tags.number, tags.bool, tags.null], color: 'var(--syntax-number)' },
  { tag: [tags.typeName, tags.className], color: 'var(--syntax-type)' },
  { tag: tags.function(tags.variableName), color: 'var(--syntax-function)' },
  { tag: [tags.variableName, tags.propertyName], color: 'var(--syntax-variable)' },
]);

const theme = EditorView.theme({
  '&': { backgroundColor: 'var(--code-bg)', color: 'var(--code-text)', fontSize: 'var(--fs-16)' },
  '&.cm-focused': { outline: '2px solid var(--focus-ring)', outlineOffset: '2px' },
  '.cm-scroller': { overflow: 'auto', fontFamily: 'var(--font-mono)', lineHeight: '1.7', maxHeight: '600px' },
  '.cm-content': { minHeight: '230px', padding: '12px 0', caretColor: '#fff' },
  '.cm-gutters': { backgroundColor: 'var(--code-bar)', color: '#999', border: 'none' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: '#ffffff08' },
  '.cm-cursor': { borderLeftColor: '#fff' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: '#264f78' },
  '.cm-matchingBracket': { backgroundColor: '#3a5142', outline: '1px solid #8da78f' },
  '.cm-tooltip, .cm-panels': { backgroundColor: '#252526', color: '#eee', borderColor: '#666' },
  '.cm-tooltip-autocomplete ul li[aria-selected]': { backgroundColor: '#264f78', color: '#fff' },
  '.cm-search input': { color: '#fff', backgroundColor: '#333', border: '1px solid #666' },
}, { dark: true });

export function LanguageEditor({ value, language, onChange, label }: {
  value: string; language: string; onChange: (value: string) => void; label?: string;
}) {
  const { t } = useTranslation();
  const heading = label ?? t('app.editor.defaultLabel');
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const mode = useRef(new Compartment());
  const callback = useRef(onChange);
  callback.current = onChange;
  // The editor mounts once its language mode is ready (or after a short wait, as plain text).
  // Swapping the mode right after mount re-renders the lines and can drop a fresh selection,
  // so a learner's select-all-and-type would land in front of the existing text.
  const [startMode, setStartMode] = useState<Extension | null | undefined>(() => loadedLanguageSupport(language));

  useEffect(() => {
    if (startMode !== undefined) return;
    let current = true;
    const fallback = window.setTimeout(() => { if (current) setStartMode(null); }, 1500);
    loadLanguageSupport(language).then(
      extension => { if (current) setStartMode(extension); },
      () => { if (current) setStartMode(null); },
    ).finally(() => window.clearTimeout(fallback));
    return () => { current = false; window.clearTimeout(fallback); };
    // Only the first language decides when the editor appears; later switches swap the mode below.
  }, []);

  useEffect(() => {
    if (startMode === undefined || view.current) return;
    const editor = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [
          lineNumbers(), highlightActiveLineGutter(), history(), drawSelection(),
          indentOnInput(), bracketMatching(), closeBrackets(), autocompletion({ interactionDelay: 0 }),
          highlightActiveLine(), foldGutter(), syntaxHighlighting(colors), theme,
          EditorView.lineWrapping,
          placeholder(t('app.editor.placeholder')),
          EditorView.contentAttributes.of({ 'aria-label': heading, 'aria-multiline': 'true', spellcheck: 'false' }),
          keymap.of([{ key: 'Tab', run: acceptCompletion }, ...completionKeymap, ...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...searchKeymap, ...foldKeymap]),
          // Plain text until the language chunk arrives; see the language effect below.
          mode.current.of(loadedLanguageSupport(language) ?? startMode ?? []),
          EditorView.updateListener.of(update => {
            if (update.docChanged) callback.current(update.state.doc.toString());
          }),
        ],
      }),
    });
    view.current = editor;
    // Initial value and label belong to this editor session; external changes are applied below.
  }, [startMode]);

  useEffect(() => () => { view.current?.destroy(); view.current = null; }, []);

  useEffect(() => {
    const editor = view.current;
    if (editor && editor.state.doc.toString() !== value) {
      editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: value } });
    }
  }, [value]);

  useEffect(() => {
    // Swapping only the compartment keeps the document, selection and undo history intact.
    let current = true;
    const apply = (extension: Extension) => view.current?.dispatch({ effects: mode.current.reconfigure(extension) });
    const ready = loadedLanguageSupport(language);
    if (ready) apply(ready);
    else {
      apply([]);
      loadLanguageSupport(language).then(
        extension => { if (current) apply(extension); },
        // A missing mode chunk (offline, stale deploy) leaves a working plain-text editor.
        error => console.warn(`Code editor: ${language} mode unavailable`, error),
      );
    }
    return () => { current = false; };
  }, [language]);

  // The label belongs to the editor session, like its document; a language switch remounts the editor.
  function command(action: (editor: EditorView) => boolean) {
    if (view.current) { action(view.current); view.current.focus(); }
  }

  return <section className="language-editor" aria-label={t('app.editor.editorAria', { language })}>
    <div className="editor-heading"><strong>{heading}</strong><span>{editorConfig(language).file}</span></div>
    <div className="editor-toolbar" aria-label={t('app.editor.tools')}>
      <button onClick={() => command(undo)}>{t('app.editor.undo')}</button>
      <button onClick={() => command(redo)}>{t('app.editor.redo')}</button>
      <button onClick={() => command(indentMore)}>{t('app.editor.indent')}</button>
      <button onClick={() => command(indentLess)}>{t('app.editor.outdent')}</button>
      <button onClick={() => command(openSearchPanel)}>{t('app.editor.search')}</button>
    </div>
    <div ref={host} className="notes-editor-host">{startMode === undefined && <p role="status" className="editor-loading">{t('app.lab.loading')}</p>}</div>
    <p className="editor-shortcuts">{t('app.editor.shortcuts')}</p>
  </section>;
}
