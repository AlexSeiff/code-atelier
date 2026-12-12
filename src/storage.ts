import { useEffect, useRef } from 'react';

/** Result of reading one stored value: `error` reports unreadable storage or dropped entries. */
export interface Read<T> { value: T; error: boolean }

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export const isString = (value: unknown): value is string => typeof value === 'string';

/** Parses a stored object and keeps every entry `valid` accepts; the rest are dropped and reported. */
export function parseEntries<V>(raw: string | null, valid: (value: unknown) => value is V): Read<Record<string, V>> {
  if (raw === null) return { value: {}, error: false };
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return { value: {}, error: true }; }
  if (!isRecord(data)) return { value: {}, error: true };
  const value: Record<string, V> = {};
  let error = false;
  for (const [key, entry] of Object.entries(data)) {
    if (valid(entry)) value[key] = entry;
    else error = true;
  }
  return { value, error };
}

/** Parses a stored list of strings and keeps the valid items. */
export function parseList(raw: string | null): Read<string[]> {
  if (raw === null) return { value: [], error: false };
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return { value: [], error: true }; }
  if (!Array.isArray(data)) return { value: [], error: true };
  const value = data.filter(isString);
  return { value, error: value.length !== data.length };
}

/** Reads `key` with `parse`; storage that throws counts as an error with the parser's empty value. */
export function readStored<T>(key: string, parse: (raw: string | null) => Read<T>): Read<T> {
  try { return parse(localStorage.getItem(key)); } catch { return { ...parse(null), error: true }; }
}

/** Keeps a stored value that is not valid JSON of the expected shape before it gets replaced. */
function backUp(key: string, raw: string) {
  const backupKey = `${key}-unreadable`;
  if (localStorage.getItem(backupKey) === null) localStorage.setItem(backupKey, raw);
}

/**
 * Re-reads `key`, changes one entry and writes the result back, so changes from other tabs survive.
 * `path` names the entry, for example `[lessonKey]` or `[language, cardId]`; `undefined` deletes it.
 * Entries the app cannot read are left untouched in storage. Returns the freshly parsed value,
 * or `null` with `ok: false` when storage is blocked.
 */
export function updateEntry<T>(key: string, path: string[], entry: unknown, parse: (raw: string | null) => Read<T>): { value: T | null; ok: boolean } {
  try {
    const raw = localStorage.getItem(key);
    let data: unknown = null;
    if (raw !== null) {
      try { data = JSON.parse(raw); } catch { /* Replaced below after a backup. */ }
      if (!isRecord(data)) backUp(key, raw);
    }
    const root: Record<string, unknown> = isRecord(data) ? data : {};
    let parent = root;
    for (const step of path.slice(0, -1)) {
      const child = parent[step];
      parent = parent[step] = isRecord(child) ? child : {};
    }
    const last = path[path.length - 1];
    if (entry === undefined) delete parent[last];
    else parent[last] = entry;
    const next = JSON.stringify(root);
    localStorage.setItem(key, next);
    return { value: parse(next).value, ok: true };
  } catch {
    return { value: null, ok: false };
  }
}

/** Re-reads a stored list, adds `item` if missing and writes it back; unreadable items stay. */
export function addToList(key: string, item: string): { value: string[] | null; ok: boolean } {
  try {
    const raw = localStorage.getItem(key);
    let data: unknown = null;
    if (raw !== null) {
      try { data = JSON.parse(raw); } catch { /* Replaced below after a backup. */ }
      if (!Array.isArray(data)) backUp(key, raw);
    }
    const list: unknown[] = Array.isArray(data) ? data : [];
    if (!list.includes(item)) list.push(item);
    const next = JSON.stringify(list);
    localStorage.setItem(key, next);
    return { value: parseList(next).value, ok: true };
  } catch {
    return { value: null, ok: false };
  }
}

/** Reads a whole value that must match `valid`; prefer `readStored` with a lenient parser. */
export function readSaved<T>(key: string, fallback: T, valid: (value: unknown) => value is T): Read<T> {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return { value: fallback, error: false };
    const value: unknown = JSON.parse(raw);
    return valid(value) ? { value, error: false } : { value: fallback, error: true };
  } catch {
    return { value: fallback, error: true };
  }
}

/** Writes a whole value; prefer `updateEntry` for shared keys so other tabs' entries survive. */
export function save(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const isStrings = (value: unknown): value is string[] => Array.isArray(value) && value.every(isString);

export const isNotes = (value: unknown): value is Record<string, string> =>
  isRecord(value) && Object.values(value).every(isString);

/** Calls `onChange` when another tab changes `key` (or clears storage). */
export function useStorageSync(keys: string[], onChange: (key: string | null) => void) {
  const latest = useRef(onChange);
  useEffect(() => { latest.current = onChange; });
  const watched = keys.join('\n');
  useEffect(() => {
    const list = watched.split('\n');
    const listener = (event: StorageEvent) => {
      if (event.key === null || list.includes(event.key)) latest.current(event.key);
    };
    window.addEventListener('storage', listener);
    return () => window.removeEventListener('storage', listener);
  }, [watched]);
}
