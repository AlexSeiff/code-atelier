import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import python from 'highlight.js/lib/languages/python';
import java from 'highlight.js/lib/languages/java';
import rust from 'highlight.js/lib/languages/rust';
import csharp from 'highlight.js/lib/languages/csharp';
import sql from 'highlight.js/lib/languages/sql';
import go from 'highlight.js/lib/languages/go';

const grammars = { javascript, typescript, python, java, rust, csharp, sql, go };
for (const [name, grammar] of Object.entries(grammars)) hljs.registerLanguage(name, grammar);

export function highlightCode(code: string, language?: string) {
  const grammar = language === 'C#' ? 'csharp' : language?.toLowerCase();
  return grammar && hljs.getLanguage(grammar)
    ? hljs.highlight(code, { language: grammar, ignoreIllegals: true }).value
    : code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function CodeBlock({ code, language }: { code: string; language?: string }) {
  const { t } = useTranslation();
  const label = language ?? t('app.editor.pseudocode');
  const highlighted = useMemo(() => highlightCode(code, language), [code, language]);

  // Only the highlighter's escaped output is rendered as HTML, never raw source.
  return <pre className="syntax-block" tabIndex={0} aria-label={t('app.editor.codeAria', { language: label })}>
    <code className="hljs" dangerouslySetInnerHTML={{ __html: highlighted }} />
  </pre>;
}
