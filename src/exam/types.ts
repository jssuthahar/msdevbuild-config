/**
 * Exam question bank: authoring types, shared by every MSDEVBUILD exam.
 *
 * Banks are read at build time only; pages never import them. The build seals
 * each question (answer keys hashed, explanations encoded, options
 * pre-shuffled) with sealPaper() from @msdevbuild/config/exam/build into a
 * paper.json the browser fetches after the candidate starts.
 */

interface Base {
  /** Unique and permanent, e.g. "py101-op-02". Never reuse a retired id. */
  id: string;
  /** Module id from the course outline. */
  module: string;
  /** Lesson slug to revise if missed (fills {lesson} in ExamRunner's revisionHref). */
  lesson: string;
  /** 1 easy, 2 medium, 3 hard. */
  difficulty: 1 | 2 | 3;
  /** The learning objective this question measures. */
  objective: string;
  /** The question. Accepts `inline code`. */
  prompt: string;
  /** Code shown under the prompt. For "complete", contains ___ once. */
  code?: string;
  /** Why the answer is right. Shown only after submission. */
  why: string;
  /** Marks (default 1). */
  marks?: number;
  /** Recommended seconds (default 60). */
  secs?: number;
  /** Review record: who wrote it, who approved it, when. */
  review: { author: string; approved?: string };
}

/** A: one correct option. E: what does this print. G: fill the blank. H: business scenario. */
export interface ChoiceQuestion extends Base {
  type: 'single' | 'output' | 'complete' | 'scenario';
  options: string[];
  answer: number;
}
/** B: choose all that apply. */
export interface MultiQuestion extends Base {
  type: 'multi';
  options: string[];
  answer: number[];
}
/** C: drag into order. `items` is written in the CORRECT order; the build shuffles it. */
export interface OrderQuestion extends Base {
  type: 'order';
  items: string[];
}
/** D: match each left card to one right card. `extra` adds distractors on the right. */
export interface MatchQuestion extends Base {
  type: 'match';
  pairs: [string, string][];
  extra?: string[];
}
/** F: click the line with the mistake (1-based). */
export interface ErrorQuestion extends Base {
  type: 'error';
  code: string;
  line: number;
}

export type ExamQuestion = ChoiceQuestion | MultiQuestion | OrderQuestion | MatchQuestion | ErrorQuestion;
export type QuestionType = ExamQuestion['type'];

export interface ExamMode {
  label: string;
  questions: number;
  minutes: number;
  pass: number;
  /** Previous-question button. Off in certification. */
  allowBack: boolean;
  /** "Question 3 of 50". Off in certification: progress bar and % only. */
  showCount: boolean;
  /** full = every answer and explanation; summary = score and module breakdown only. */
  review: 'full' | 'summary';
  /** Partial marks for multi-select, ordering and matching. */
  partial: boolean;
  /** Counts toward the course certificate. */
  certifies: boolean;
}

export interface ExamSpec {
  course: string;
  title: string;
  modes: { cert: ExamMode; practice: ExamMode };
  /** Module id → share of the exam. Sums to 50 for PY-101. */
  blueprint: Record<string, number>;
  bank: ExamQuestion[];
}
