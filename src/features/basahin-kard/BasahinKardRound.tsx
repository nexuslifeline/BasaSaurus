import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

import { AudioButton } from '@/components/common/AudioButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { WordIllustration } from '@/components/illustrations/WordIllustration';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { kardDecks } from '@/data/kardDecks';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useProgress } from '@/hooks/useProgress';
import type { KardDeckId, KardItem } from '@/types/learning';
import { formatAnswerCasing } from '@/utils/formatAnswerCasing';

interface BasahinKardRoundProps {
  deckId: KardDeckId;
  cards: KardItem[];
  onBackToDecks: () => void;
}

export function BasahinKardRound({
  deckId,
  cards,
  onBackToDecks,
}: BasahinKardRoundProps) {
  const { progress } = useProgress();
  const { speakSyllable, speakWord, speakMadalas } = useAudio();
  const { illustrationSize, isLandscape } = useContentLayout();
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(false);

  const deck = kardDecks.find((item) => item.id === deckId);
  const current = cards[index];
  const total = cards.length;
  const isLast = index >= total - 1;

  const speakCurrent = async (card: KardItem) => {
    if (card.audioKind === 'syllable') {
      return speakSyllable(card.text);
    }
    if (card.audioKind === 'word') {
      return speakWord(card.text);
    }
    return speakMadalas(card.text);
  };

  useActivityCompletion({
    activityId: 'basahin-kard',
    completed,
    starsEarned: 2,
    totalQuestions: total,
  });

  const goNext = () => {
    if (isLast) {
      setCompleted(true);
      return;
    }
    setIndex((value) => value + 1);
  };

  const goPrev = () => {
    if (index <= 0) {
      onBackToDecks();
      return;
    }
    setIndex((value) => value - 1);
  };

  if (!current) {
    return null;
  }

  const artSize = isLandscape
    ? Math.min(illustrationSize, 120)
    : Math.min(illustrationSize, 160);
  const displayText = formatAnswerCasing(current.text, progress.answerCasing);

  return (
    <Screen>
      <GameHeader
        title={deck?.title ?? 'Basahin ang Kard'}
        current={index + 1}
        total={total}
      />

      <View style={styles.body}>
        <QuestionCard prompt="Basahin at pakinggan">
          {current.imageKey ? (
            <WordIllustration imageKey={current.imageKey} size={artSize} />
          ) : null}
          <Text
            style={[
              styles.cardText,
              current.text.length <= 3 && styles.cardTextShort,
            ]}
          >
            {displayText}
          </Text>
          <View style={styles.audioRow}>
            <AudioButton
              onPress={() => {
                void speakCurrent(current);
              }}
            />
          </View>
        </QuestionCard>
      </View>

      <View style={styles.footer}>
        <PrimaryButton
          label={index === 0 ? 'MGA KARD' : 'NAKARAAN'}
          icon={ChevronLeft}
          onPress={goPrev}
          variant="ghost"
          style={styles.footerBtn}
        />
        <PrimaryButton
          label={isLast ? 'TAPOS' : 'SUSUNOD'}
          icon={ChevronRight}
          onPress={goNext}
          variant="secondary"
          style={styles.footerBtn}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    justifyContent: 'center',
  },
  cardText: {
    marginTop: spacing.md,
    fontFamily: fonts.reading,
    fontSize: fontSizes.word,
    color: colors.text,
    textAlign: 'center',
    letterSpacing: 2,
  },
  cardTextShort: {
    fontSize: fontSizes.syllable,
    letterSpacing: 4,
  },
  audioRow: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  footerBtn: {
    flex: 1,
  },
});
