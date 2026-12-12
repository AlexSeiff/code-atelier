import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { decks, type VocabCard } from './decks';
import { englishVocab } from './en';
import { readStored, updateEntry } from '../storage';

export const storageKey = 'atelier-vocab';
export const boxes = [1, 2, 3, 4, 5] as const;
/** Days until a card in box n is due again, indexed by box - 1. */
export const intervals = [1, 2, 4, 8, 16] as const;

/** `due` is a local calendar date (YYYY-MM-DD), so a card becomes due at midnight. */
export interface CardState { box: number; due: string }
export type VocabProgress = Record<string, Record<string, CardState>>;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export function isoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(today: string, days: number): string {
  const [year, month, day] = today.split('-').map(Number);
  return isoDate(new Date(year, month - 1, day + days));
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const isCardState = (value: unknown): value is CardState =>
  isRecord(value) && Number.isInteger(value.box) && (value.box as number) >= 1 && (value.box as number) <= 5 &&
  typeof value.due === 'string' && datePattern.test(value.due);

/** Keeps every valid entry and drops the rest; `error` reports whether anything was dropped. */
export function parseProgress(raw: string | null): { value: VocabProgress; error: boolean } {
  if (raw === null) return { value: {}, error: false };
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return { value: {}, error: true }; }
  if (!isRecord(data)) return { value: {}, error: true };
  let error = false;
  const value: VocabProgress = {};
  for (const [language, cards] of Object.entries(data)) {
    if (!isRecord(cards)) { error = true; continue; }
    value[language] = {};
    for (const [id, state] of Object.entries(cards)) {
      if (isCardState(state)) value[language][id] = { box: state.box, due: state.due };
      else error = true;
    }
  }
  return { value, error };
}

export function readProgress(): { value: VocabProgress; error: boolean } {
  return readStored(storageKey, parseProgress);
}

/** Saves one card's state on top of what is stored now, so other tabs' ratings survive. */
export function writeCard(language: string, id: string, state: CardState): { value: VocabProgress | null; ok: boolean } {
  return updateEntry(storageKey, [language, id], state, parseProgress);
}

/** Untrained cards sit in box 1 and are due today. */
export const stateOf = (progress: VocabProgress, language: string, id: string, today: string): CardState =>
  progress[language]?.[id] ?? { box: 1, due: today };

export function rate(state: CardState, known: boolean, today: string): CardState {
  const box = known ? Math.min(state.box + 1, 5) : 1;
  return { box, due: addDays(today, intervals[box - 1]) };
}

export function localizeDeck(cards: VocabCard[], language: string, locale: string): VocabCard[] {
  const texts = englishVocab[language];
  if (locale !== 'en' || !texts) return cards;
  return cards.map(card => ({ ...card, ...texts[card.id] }));
}

export function useDeck(language: string): VocabCard[] {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  return useMemo(() => localizeDeck(decks[language] ?? [], language, locale), [language, locale]);
}
