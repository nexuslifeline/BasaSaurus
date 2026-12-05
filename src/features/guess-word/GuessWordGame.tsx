import { useState } from 'react';

import { GuessWordLevelSelect } from '@/features/guess-word/GuessWordLevelSelect';
import { GuessWordRound } from '@/features/guess-word/GuessWordRound';
import { createGuessWordRound } from '@/data/words';
import { useProgress } from '@/hooks/useProgress';
import type { WordLevelId, WordQuestion } from '@/types/learning';

export function GuessWordGame() {
  const { progress } = useProgress();
  const [selectedLevel, setSelectedLevel] = useState<WordLevelId | null>(null);
  const [sessionQuestions, setSessionQuestions] = useState<WordQuestion[]>([]);

  if (!selectedLevel) {
    return (
      <GuessWordLevelSelect
        onSelectLevel={(levelId) => {
          setSessionQuestions(
            createGuessWordRound(levelId, progress.questionsPerRound),
          );
          setSelectedLevel(levelId);
        }}
      />
    );
  }

  return (
    <GuessWordRound
      key={`${selectedLevel}-${sessionQuestions.map((q) => q.id).join('-')}`}
      levelId={selectedLevel}
      questions={sessionQuestions}
    />
  );
}
