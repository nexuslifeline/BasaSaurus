import type { ActivityId } from './learning';

export type MascotExpression =
  | 'happy'
  | 'excited'
  | 'thinking'
  | 'surprised'
  | 'celebrating'
  | 'encouraging'
  | 'waving';

export type AnswerState = 'idle' | 'correct' | 'incorrect';

export interface GameSessionResult {
  activityId: ActivityId;
  totalQuestions: number;
  correctFirstTry: number;
  mistakes: number;
  starsEarned: number;
}

export interface GameAnswerEvent {
  questionId: string;
  isCorrect: boolean;
  isFirstAttempt: boolean;
}
