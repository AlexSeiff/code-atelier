export function readSaved<T>(key: string, fallback: T, valid: (value: unknown) => value is T): { value: T; error: boolean } {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return { value: fallback, error: false };
    const value: unknown = JSON.parse(raw);
    return valid(value) ? { value, error: false } : { value: fallback, error: true };
  } catch {
    return { value: fallback, error: true };
  }
}

export function save(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const isStrings = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(item => typeof item === 'string');

export const isNotes = (value: unknown): value is Record<string, string> =>
  value !== null && typeof value === 'object' && !Array.isArray(value) &&
  Object.values(value).every(item => typeof item === 'string');
