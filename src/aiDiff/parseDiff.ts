import type { DiffRow } from './scenarios';

export interface ParsedRow extends DiffRow {
  oldLine: number | null;
  newLine: number | null;
}

export interface ParsedHunk {
  header: string;
  rows: ParsedRow[];
}

export interface ParsedFile {
  oldPath: string;
  newPath: string;
  hunks: ParsedHunk[];
}

const hunkHeader = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/;

function cleanPath(raw: string) {
  const path = raw.split('\t')[0].trim();
  return path === '/dev/null' ? path : path.replace(/^[ab]\//, '');
}

/**
 * Parses a unified diff (git or plain diff -u) into side-by-side rows.
 * A run of removed lines followed by added lines is paired line by line;
 * leftovers become pure deletion or insertion rows. Line counts from the
 * hunk header decide where a hunk ends, so a removed line such as
 * "-- comment" is not mistaken for a file header, and text after a
 * complete hunk is ignored. When the counts are too high, a following
 * "--- / +++ / @@" file header still starts the next file; lines beyond
 * counts that are too low are dropped.
 */
export function parseUnifiedDiff(text: string): ParsedFile[] {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  const files: ParsedFile[] = [];
  let file: ParsedFile | null = null;
  let hunk: ParsedHunk | null = null;
  let oldLeft = 0, newLeft = 0, oldLine = 0, newLine = 0;
  let removed: ParsedRow[] = [], added: ParsedRow[] = [];

  const flush = () => {
    if (!hunk) return;
    const pairs = Math.max(removed.length, added.length);
    for (let i = 0; i < pairs; i++) {
      hunk.rows.push({
        original: removed[i]?.original ?? null,
        changed: added[i]?.changed ?? null,
        oldLine: removed[i]?.oldLine ?? null,
        newLine: added[i]?.newLine ?? null,
      });
    }
    removed = [];
    added = [];
  };
  const newFile = (oldPath = '', newPath = ''): ParsedFile => {
    flush();
    const created = { oldPath, newPath, hunks: [] };
    files.push(created);
    return created;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const header = hunkHeader.exec(line);
    const countsDone = oldLeft <= 0 && newLeft <= 0;
    const headerPair = line.startsWith('--- ') && lines[i + 1]?.startsWith('+++ ');
    // Inside a hunk, "--- x" + "+++ y" + "@@" is the next file's header unless the two lines
    // would use up the counts exactly (a removed "-- comment" and an added "++ x" closing the hunk).
    const fileHeader = headerPair && (countsDone || !hunk ||
      (hunkHeader.test(lines[i + 2] ?? '') && !(oldLeft === 1 && newLeft === 1)));

    if (line.startsWith('diff --git ')) {
      const match = /^diff --git a\/(.+) b\/(.+)$/.exec(line);
      file = newFile(match?.[1] ?? '', match?.[2] ?? '');
      hunk = null;
      continue;
    }
    if (header) {
      flush();
      file ??= newFile();
      hunk = { header: line, rows: [] };
      file.hunks.push(hunk);
      oldLine = Number(header[1]);
      newLine = Number(header[3]);
      oldLeft = header[2] === undefined ? 1 : Number(header[2]);
      newLeft = header[4] === undefined ? 1 : Number(header[4]);
      continue;
    }
    if (fileHeader) {
      flush();
      // "diff --git" already opened this file; plain "diff -u" output starts here.
      if (!file || file.hunks.length) file = newFile();
      file.oldPath = cleanPath(line.slice(4));
      file.newPath = cleanPath(lines[i + 1].slice(4));
      hunk = null;
      i++;
      continue;
    }
    if (!hunk) continue;
    if (line.startsWith('\\')) continue; // "\ No newline at end of file"
    if (countsDone) {
      // The hunk is complete: anything else, even "- bullet" prose, is trailing text.
      flush();
      hunk = null;
      continue;
    }

    const marker = line[0];
    const content = line.slice(1);
    if (marker === '-') {
      if (added.length) flush();
      removed.push({ original: content, changed: null, oldLine: oldLine++, newLine: null });
      oldLeft--;
    } else if (marker === '+') {
      added.push({ original: null, changed: content, oldLine: null, newLine: newLine++ });
      newLeft--;
    } else if (marker === ' ' || line === '') {
      // Some editors strip the single space from empty context lines.
      flush();
      hunk.rows.push({ original: content, changed: content, oldLine: oldLine++, newLine: newLine++ });
      oldLeft--;
      newLeft--;
    }
  }
  flush();
  return files.filter(item => item.hunks.length);
}

/** Small, stable string hash (djb2) used as a storage key; not for security. */
export function hashText(text: string): string {
  let hash = 5381;
  const normalized = text.replace(/\r\n?/g, '\n').trim();
  for (let i = 0; i < normalized.length; i++) hash = ((hash << 5) + hash + normalized.charCodeAt(i)) | 0;
  return (hash >>> 0).toString(36);
}
