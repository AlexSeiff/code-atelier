/** The programming languages the atelier teaches, in display order. */
export const languages = [
  { name: 'JavaScript', mark: 'JS', color: '#e9bd42' },
  { name: 'TypeScript', mark: 'TS', color: '#528bd4' },
  { name: 'Python', mark: 'Py', color: '#5593a6' },
  { name: 'Java', mark: '☕', color: '#d88350' },
  { name: 'Rust', mark: 'Rs', color: '#bf7950' },
  { name: 'C#', mark: 'C#', color: '#8a72bb' },
  { name: 'Go', mark: 'Go', color: '#2096a6' },
  { name: 'SQL', mark: 'SQL', color: '#4b927d' },
] as const;

export const languageNames: readonly string[] = languages.map(language => language.name);
