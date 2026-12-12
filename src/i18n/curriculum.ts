import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { curricula } from '../curriculum';
import type { LearningTrack } from '../curriculum/types';
import { englishCurriculum } from './curriculum/en';

/** German is the source language; other locales add an overlay per lesson id. */
export function localizeTracks(tracks: LearningTrack[], language: string, locale: string): LearningTrack[] {
  const texts = englishCurriculum[language];
  if (locale !== 'en' || !texts) return tracks;
  return tracks.map(track => ({
    ...track,
    ...texts.tracks[track.id],
    lessons: track.lessons.map(lesson => ({ ...lesson, ...texts.lessons[lesson.id] })),
  }));
}

export function useCurriculum(language: string): LearningTrack[] {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  return useMemo(() => localizeTracks(curricula[language], language, locale), [language, locale]);
}
