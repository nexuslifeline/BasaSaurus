import type { StoryItem } from '@/types/learning';

export const stories: StoryItem[] = [
  {
    id: 'story-bibo-bola',
    title: 'Si Bibo at ang Bola',
    pages: [
      {
        text: 'Si Bibo ay may bola.',
        imageKey: 'bola',
      },
      {
        text: 'Ang bola ay pula.',
        imageKey: 'bola',
      },
      {
        text: 'Masaya si Bibo.',
        imageKey: 'bata',
      },
    ],
    question: {
      prompt: 'Ano ang meron si Bibo?',
      choices: ['BOLA', 'PUSA', 'KAMA'],
      correctAnswer: 'BOLA',
    },
  },
  {
    id: 'story-pusa-mesa',
    title: 'Ang Pusa sa Mesa',
    pages: [
      {
        text: 'May pusa sa mesa.',
        imageKey: 'pusa',
      },
      {
        text: 'Malaki ang mesa.',
        imageKey: 'mesa',
      },
      {
        text: 'Natulog ang pusa.',
        imageKey: 'pusa',
      },
    ],
    question: {
      prompt: 'Sino ang natulog?',
      choices: ['PUSA', 'BAKA', 'BOLA'],
      correctAnswer: 'PUSA',
    },
  },
];

export function getStoryById(id: string): StoryItem | undefined {
  return stories.find((story) => story.id === id);
}
