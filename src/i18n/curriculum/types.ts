import type { LearningTrack, Lesson } from '../../curriculum/types';

/** The lesson fields that are written prose. Code, ids and answers stay language-neutral. */
export type LessonText = Pick<Lesson, 'title' | 'body' | 'why' | 'task' | 'explanation' | 'question' | 'choices' | 'feedback'> & {
  /** Code keeps its structure; German comments and string literals are translated. */
  code: string;
  starter: string;
  solution: string;
  codeNote?: string;
};

export type TrackText = Pick<LearningTrack, 'title' | 'level' | 'description'>;

export type LocalizedLessons = Partial<Record<string, LessonText>>;
export type LocalizedTracks = Partial<Record<string, TrackText>>;

export type LanguageTexts = { tracks: LocalizedTracks; lessons: LocalizedLessons };
