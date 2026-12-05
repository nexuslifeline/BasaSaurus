import { DEFAULT_QUESTIONS_PER_ROUND } from '@/constants/gameplay';
import type { WordQuestion } from '@/types/learning';
import { pickRandomFill, shuffle } from '@/utils/shuffle';

export interface SentenceQuestion {
  id: string;
  /** Text before the blank, e.g. "Mainit ang ". */
  prefix: string;
  /** Text after the blank, e.g. ".". */
  suffix: string;
  /** Full sentence with the answer filled in (lowercase target word). */
  fullText: string;
  /** Spoken sentence with a pause at the blank (TTS fallback). */
  blankSpeakText: string;
  /** Audio asset key (matches generated sentence mp3 stem). */
  audioKey: string;
  imageKey: string;
  choices: string[];
  correctAnswer: string;
  difficulty: number;
}

const sentenceBank: Array<{
  prefix: string;
  suffix: string;
  correctAnswer: string;
  imageKey: string;
  choices: string[];
}> = [
  {
    prefix: 'Ang ',
    suffix: ' ay maliit.',
    correctAnswer: 'PUSA',
    imageKey: 'pusa',
    choices: ['PUSA', 'BAKA', 'DAGA'],
  },
  {
    prefix: 'Ang ',
    suffix: ' ay malaki.',
    correctAnswer: 'BAKA',
    imageKey: 'baka',
    choices: ['BAKA', 'PUSA', 'ASO'],
  },
  {
    prefix: 'Ang ',
    suffix: ' ay mataba.',
    correctAnswer: 'BATA',
    imageKey: 'bata',
    choices: ['BATA', 'KAMA', 'MESA'],
  },
  {
    prefix: 'Ako ay may ',
    suffix: '.',
    correctAnswer: 'BOLA',
    imageKey: 'bola',
    choices: ['BOLA', 'BUKO', 'PUNO'],
  },
  {
    prefix: 'Mainit ang ',
    suffix: '.',
    correctAnswer: 'KAPE',
    imageKey: 'kape',
    choices: ['KAPE', 'TASA', 'GATA'],
  },
  {
    prefix: 'Ang ',
    suffix: ' ay sariwa.',
    correctAnswer: 'BUKO',
    imageKey: 'buko',
    choices: ['BUKO', 'TASA', 'PASO'],
  },
  {
    prefix: 'Mataas ang ',
    suffix: '.',
    correctAnswer: 'PUNO',
    imageKey: 'puno',
    choices: ['PUNO', 'MESA', 'KAMA'],
  },
  {
    prefix: 'May ',
    suffix: ' sa sapa.',
    correctAnswer: 'BIBE',
    imageKey: 'bibe',
    choices: ['BIBE', 'BOLA', 'DAGA'],
  },
  {
    prefix: 'Uminom sa ',
    suffix: '.',
    correctAnswer: 'BASO',
    imageKey: 'baso',
    choices: ['BASO', 'KAMA', 'BOLA'],
  },
  {
    prefix: 'Pula ang ',
    suffix: '.',
    correctAnswer: 'PUSO',
    imageKey: 'puso',
    choices: ['PUSO', 'LOBO', 'DAMO'],
  },
  {
    prefix: 'Tulog sa ',
    suffix: '.',
    correctAnswer: 'KAMA',
    imageKey: 'kama',
    choices: ['KAMA', 'MESA', 'PASO'],
  },
  {
    prefix: 'Kumain sa ',
    suffix: '.',
    correctAnswer: 'MESA',
    imageKey: 'mesa',
    choices: ['MESA', 'KAMA', 'BASO'],
  },
  {
    prefix: 'Ang ',
    suffix: ' ay mabilis.',
    correctAnswer: 'ASO',
    imageKey: 'aso',
    choices: ['ASO', 'PUSA', 'BIBE'],
  },
  {
    prefix: 'Lumakad sa ',
    suffix: '.',
    correctAnswer: 'DAMO',
    imageKey: 'damo',
    choices: ['DAMO', 'LUPA', 'SAPA'],
  },
  {
    prefix: 'May bulaklak sa ',
    suffix: '.',
    correctAnswer: 'PASO',
    imageKey: 'paso',
    choices: ['PASO', 'BASO', 'TASA'],
  },
  {
    prefix: 'Buksan ang ',
    suffix: '.',
    correctAnswer: 'SUSI',
    imageKey: 'susi',
    choices: ['SUSI', 'PERA', 'TUBO'],
  },
  {
    prefix: 'Uminom sa ',
    suffix: '.',
    correctAnswer: 'TASA',
    imageKey: 'tasa',
    choices: ['TASA', 'KAMA', 'MESA'],
  },
  {
    prefix: 'May ',
    suffix: ' sa palayan.',
    correctAnswer: 'DAGA',
    imageKey: 'daga',
    choices: ['DAGA', 'BIBE', 'ASO'],
  },
  {
    prefix: 'Lumilipad ang ',
    suffix: '.',
    correctAnswer: 'LOBO',
    imageKey: 'lobo',
    choices: ['LOBO', 'PUSO', 'BOLA'],
  },
  {
    prefix: 'Matamis ang ',
    suffix: '.',
    correctAnswer: 'TUBO',
    imageKey: 'tubo',
    choices: ['TUBO', 'BUKO', 'GATA'],
  },
  {
    prefix: 'May ',
    suffix: ' sa bulsa.',
    correctAnswer: 'PERA',
    imageKey: 'pera',
    choices: ['PERA', 'SUSI', 'BOLA'],
  },
  {
    prefix: 'Malambot ang ',
    suffix: '.',
    correctAnswer: 'LUPA',
    imageKey: 'lupa',
    choices: ['LUPA', 'DAMO', 'SAPA'],
  },
  {
    prefix: 'Malinaw ang ',
    suffix: '.',
    correctAnswer: 'SAPA',
    imageKey: 'sapa',
    choices: ['SAPA', 'LUPA', 'GATA'],
  },
  {
    prefix: 'Masarap ang ',
    suffix: '.',
    correctAnswer: 'GATA',
    imageKey: 'gata',
    choices: ['GATA', 'KAPE', 'TASA'],
  },
  {
    prefix: 'Malaki ang ',
    suffix: '.',
    correctAnswer: 'MATA',
    imageKey: 'mata',
    choices: ['MATA', 'PUSA', 'ASO'],
  },
];

function fullTextFor(item: (typeof sentenceBank)[number]): string {
  return `${item.prefix}${item.correctAnswer.toLowerCase()}${item.suffix}`;
}

function blankSpeakTextFor(item: (typeof sentenceBank)[number]): string {
  const prefix = item.prefix.trimEnd();
  const suffix = item.suffix.trim();
  return suffix ? `${prefix} … ${suffix}` : `${prefix} …`;
}

export function createSentenceQuestions(
  count = DEFAULT_QUESTIONS_PER_ROUND,
): SentenceQuestion[] {
  const selected = pickRandomFill(sentenceBank, count);

  return selected.map((item, index) => ({
    id: `sentence-${index + 1}`,
    prefix: item.prefix,
    suffix: item.suffix,
    fullText: fullTextFor(item),
    blankSpeakText: blankSpeakTextFor(item),
    audioKey: item.imageKey,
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
