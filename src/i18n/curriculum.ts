import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { germanCurricula } from '../curriculum';
import type { LearningTrack } from '../curriculum/types';
import type { LanguageTexts } from './curriculum/types';
import { englishLessons } from './englishLessons';

/** German is the source language; other locales add an overlay per lesson id. */
export function localizeTracks(tracks: LearningTrack[], texts: LanguageTexts | undefined): LearningTrack[] {
  if (!texts) return tracks;
  return tracks.map(track => ({
    ...track,
    ...texts.tracks[track.id],
    lessons: track.lessons.map(lesson => ({ ...lesson, ...texts.lessons[lesson.id] })),
  }));
}

function useLocale() {
  const { i18n } = useTranslation();
  return i18n.resolvedLanguage ?? i18n.language;
}

/** Lessons of one programming language in the interface locale, downloaded on first use.
 *  `tracks` is undefined until the German curriculum has loaded (`status`); English keeps the
 *  German text until its overlay has loaded, and stays German if it fails (`textStatus`). */
export function useCurriculum(language: string) {
  const locale = useLocale();
  const german = germanCurricula.useChunk(language);
  const english = englishLessons.useChunk(language);
  useEffect(() => { germanCurricula.load(language); }, [language]);
  useEffect(() => { if (locale === 'en') englishLessons.load(language); }, [locale, language]);
  const texts = locale === 'en' && english.status === 'ready' ? english.value : undefined;
  const tracks = useMemo(() => german.status === 'ready' ? localizeTracks(german.value, texts) : undefined, [german, texts]);
  return { tracks, status: german.status, textStatus: locale === 'en' ? english.status : 'ready', localized: Boolean(texts) };
}

/** Downloads a language the learner is switching to. It is ready once its lessons can be shown in
 *  the interface locale; a failed English overlay does not block the switch, it only keeps German text. */
export function useLanguageDownload(language: string | undefined) {
  const locale = useLocale();
  const german = germanCurricula.useChunk(language ?? '');
  const english = englishLessons.useChunk(language ?? '');
  useEffect(() => {
    if (!language) return;
    germanCurricula.load(language);
    if (locale === 'en') englishLessons.load(language);
  }, [language, locale]);
  return languageStatus(german.status, locale === 'en' ? english.status : 'ready');
}

/** The same rule for a language that may already be in memory, without waiting for a render. */
export function isLanguageReady(language: string, locale: string) {
  return languageStatus(germanCurricula.get(language).status, locale === 'en' ? englishLessons.get(language).status : 'ready') === 'ready';
}

function languageStatus(german: string, english: string) {
  if (german === 'error') return 'error';
  return german === 'ready' && (english === 'ready' || english === 'error') ? 'ready' : 'loading';
}
