export type Lesson = {
  /** Stable within the language; never use the lesson's array position as identity. */
  id: string;
  title: string;
  minutes: number;
  body: string;
  why: string;
  code: string;
  /** Explain scaffolding, runtime requirements, or which file a snippet belongs in. */
  codeNote?: string;
  task: string;
  starter: string;
  solution: string;
  explanation: string;
  question: string;
  choices: [string, string, string];
  answer: number;
  feedback: string;
};

export type LearningTrack = {
  id: string;
  title: string;
  level: string;
  icon: string;
  description: string;
  lessons: Lesson[];
};
