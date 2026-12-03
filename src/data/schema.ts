export type SandboxId =
  | 'layered-dependency'
  | 'arch-style-simulator'
  | 'design-metrics-lab'
  | 'quality-tradeoff-matrix'
  | 'uml-sequence-animator';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizData {
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface LessonStep {
  id: string;
  title: string;
  type: 'concept' | 'sandbox' | 'quiz';
  /** 80~160 词的精炼英文概念说明，支持段落数组 */
  paragraphs: string[];
  /** 可选的高亮要点列表 */
  keyPoints?: string[];
  /** 当 type === 'sandbox' 时必填 */
  sandboxId?: SandboxId;
  /** 当 type === 'quiz' 时必填 */
  quiz?: QuizData;
}

export interface Flashcard {
  front: string;
  back: string;
  tag: string;
}

export interface CourseModule {
  id: string;
  order: number;
  title: string;
  weeks: string;
  description: string;
  accentColor: 'indigo' | 'emerald' | 'amber' | 'rose' | 'cyan';
  steps: LessonStep[];
  flashcards: Flashcard[];
}
