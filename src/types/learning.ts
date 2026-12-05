export type ActivityId =
  | 'syllables'
  | 'build-word'
  | 'guess-word'
  | 'find-picture'
  | 'sentences'
  | 'stories';

export type ActivityStatus = 'unlocked' | 'locked' | 'coming-soon';

export type WordLevelId = 1 | 2 | 3;

export interface ActivityDefinition {
  id: ActivityId;
  title: string;
  description: string;
  accentColor: string;
  iconKey: ActivityId;
  status: ActivityStatus;
  order: number;
}

export interface DinosaurDefinition {
  id: string;
  name: string;
  personality: string;
  starsRequired: number;
  color: string;
}

export interface WordDefinition {
  id: string;
  word: string;
  syllables: string[];
  imageKey: string;
  audioKey?: string;
  imagePrompt: string;
  difficulty: WordLevelId;
}

export interface WordQuestion {
  id: string;
  word: string;
  syllables: string[];
  imageKey: string;
  audioKey?: string;
  choices: string[];
  correctAnswer: string;
  difficulty: number;
}

export interface WordLevelDefinition {
  id: WordLevelId;
  title: string;
  subtitle: string;
  description: string;
  words: WordDefinition[];
}

export interface SyllableQuestion {
  id: string;
  syllable: string;
  choices: string[];
  correctAnswer: string;
  audioKey?: string;
  difficulty: number;
}

export interface FindPictureQuestion {
  id: string;
  word: string;
  imageChoices: string[];
  correctImageKey: string;
  /** Same as correctImageKey — used by useGameSession. */
  correctAnswer: string;
  audioKey?: string;
  difficulty: number;
}

export interface SentenceItem {
  id: string;
  text: string;
  imageKey: string;
  audioKey?: string;
  difficulty: number;
}

export interface StoryPage {
  text: string;
  imageKey: string;
  audioKey?: string;
}

export interface StoryItem {
  id: string;
  title: string;
  pages: StoryPage[];
  question: {
    prompt: string;
    choices: string[];
    correctAnswer: string;
  };
}
