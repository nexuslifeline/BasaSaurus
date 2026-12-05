import { DEFAULT_QUESTIONS_PER_ROUND } from '@/constants/gameplay';
import type { WordQuestion } from '@/types/learning';
import { pickRandomFill, shuffle } from '@/utils/shuffle';

export interface SentenceQuestion {
  id: string;
  text: string;
  imageKey: string;
  choices: string[];
  correctAnswer: string;
  difficulty: number;
}

const sentenceBank: Array<{
  text: string;
  imageKey: string;
  correctAnswer: string;
  choices: string[];
}> = [
  {
    text: 'Ang pusa ay maliit.',
    imageKey: 'pusa',
    correctAnswer: 'PUSA',
    choices: ['PUSA', 'BAKA', 'DAGA'],
  },
  {
    text: 'Ang baka ay malaki.',
    imageKey: 'baka',
    correctAnswer: 'BAKA',
    choices: ['BAKA', 'PUSA', 'KAPE'],
  },
  {
    text: 'Si Ana ay bata.',
    imageKey: 'bata',
    correctAnswer: 'BATA',
    choices: ['BATA', 'KAMA', 'MESA'],
  },
  {
    text: 'Ako ay may bola.',
    imageKey: 'bola',
    correctAnswer: 'BOLA',
    choices: ['BOLA', 'BUKO', 'PUNO'],
  },
  {
    text: 'Mainit ang kape.',
    imageKey: 'kape',
    correctAnswer: 'KAPE',
    choices: ['KAPE', 'PUSA', 'MESA'],
  },
  {
    text: 'Ang buko ay sariwa.',
    imageKey: 'buko',
    correctAnswer: 'BUKO',
    choices: ['BUKO', 'ROSA', 'TASA'],
  },
  {
    text: 'Mataas ang puno.',
    imageKey: 'puno',
    correctAnswer: 'PUNO',
    choices: ['PUNO', 'MESA', 'KAMA'],
  },
  {
    text: 'May bibe sa sapa.',
    imageKey: 'bibe',
    correctAnswer: 'BIBE',
    choices: ['BIBE', 'BOLA', 'DAGA'],
  },
  {
    text: 'Uminom sa baso.',
    imageKey: 'baso',
    correctAnswer: 'BASO',
    choices: ['BASO', 'TASA', 'MESA'],
  },
  {
    text: 'Pula ang puso.',
    imageKey: 'puso',
    correctAnswer: 'PUSO',
    choices: ['PUSO', 'LOBO', 'DAMO'],
  },
];

export function createSentenceQuestions(
  count = DEFAULT_QUESTIONS_PER_ROUND,
): SentenceQuestion[] {
  const selected = pickRandomFill(sentenceBank, count);

  return selected.map((item, index) => ({
    id: `sentence-${index + 1}`,
    text: item.text,
    imageKey: item.imageKey,
    choices: shuffle(item.choices),
    correctAnswer: item.correctAnswer,
    difficulty: 1,
  }));
}

/** Compatibility helper if needed elsewhere. */
export function toWordLikeQuestions(
  questions: SentenceQuestion[],
): WordQuestion[] {
  return questions.map((question) => ({
    id: question.id,
    word: question.correctAnswer,
    syllables: [],
    imageKey: question.imageKey,
    choices: question.choices,
    correctAnswer: question.correctAnswer,
    difficulty: question.difficulty,
  }));
}
