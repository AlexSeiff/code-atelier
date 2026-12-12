/** One step of a scripted program trace. Line numbers are 0-based indices into lesson.code. */
export type TraceStep = {
  line: number;
  /** Text inside the selected line to emphasise, e.g. the clause SQL evaluates right now. */
  focus?: string;
  /** Lines the program skips in this step, e.g. the branch that is not taken. */
  skip?: number[];
  /** Short state line: variables, condition result or current rows. */
  state: string;
  /** Everything printed so far; lines separated by \n. Steps without it keep the previous output. */
  output?: string;
  /** Index loops only (the code really has i): shown as i = 0, 1, 2 … */
  iteration?: number;
  /** For-each loops without an index variable: 1-based round number. */
  round?: number;
  /** SQL evaluation phase (FROM, WHERE, SELECT, ORDER BY, LIMIT). */
  phase?: string;
  caption: string;
};

export type TraceScript = {
  title: string;
  /** SQL only: evaluation order shown as a strip above the source. */
  phases?: string[];
  steps: TraceStep[];
};

/** Translation overlay: same step order; missing fields fall back to German. */
export type TraceScriptText = {
  title: string;
  steps: Array<{ caption: string; state?: string; output?: string; focus?: string }>;
};
