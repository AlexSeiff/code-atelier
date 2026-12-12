import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { curricula } from '../curriculum';
import type { LearningTrack } from '../curriculum/types';
import type { LanguageTexts } from './curriculum/types';
import { getEnglishLessons, loadEnglishLessons, subscribeEnglishLessons } from './englishLessons';

/** German is the source language; other locales add an overlay per lesson id. */
export function localizeTracks(tracks: LearningTrack[], texts: LanguageTexts | undefined): LearningTrack[] {
  if (!texts) return tracks;
  return tracks.map(track => ({
    ...track,
    ...texts.tracks[track.id],
    lessons: track.lessons.map(lesson => ({ ...lesson, ...texts.lessons[lesson.id] })),
  }));
}

/** Lessons in the interface locale. English keeps the German text until its chunk has loaded,
 *  and stays German if it fails; `status` tells the app which case applies. */
export function useCurriculum(language: string) {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const english = useSyncExternalStore(subscribeEnglishLessons, getEnglishLessons);
  useEffect(() => { if (locale === 'en') loadEnglishLessons(); }, [locale]);
  const texts = locale === 'en' && english.status === 'ready' ? english.texts[language] : undefined;
  const tracks = useMemo(() => localizeTracks(curricula[language], texts), [language, texts]);
  return { tracks, status: locale === 'en' ? english.status : 'ready', localized: Boolean(texts) };
}
