import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Map } from 'lucide-react-native';

import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { GameHeader } from '@/components/game/GameHeader';
import { GameIntro } from '@/components/game/GameIntro';
import { Mascot } from '@/components/mascot/Mascot';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { getActivityById } from '@/data/activities';
import { getGameIntro } from '@/data/gameIntros';
import { BuildWordGame } from '@/features/build-word/BuildWordGame';
import { FindPictureGame } from '@/features/find-picture/FindPictureGame';
import { GuessWordGame } from '@/features/guess-word/GuessWordGame';
import { SentencesGame } from '@/features/sentences/SentencesGame';
import { SyllablesGame } from '@/features/syllables/SyllablesGame';
import { useProgress } from '@/hooks/useProgress';
import type { ActivityId } from '@/types/learning';

export default function GameActivityScreen() {
  const router = useRouter();
  const { activity: activityId } = useLocalSearchParams<{ activity: string }>();
  const { progress, isReady, markActivityIntroSeen } = useProgress();
  const [introDismissed, setIntroDismissed] = useState(false);

  const activity = getActivityById(activityId ?? '');
  const intro = activityId ? getGameIntro(activityId) : null;
  const hasSeenIntro =
    !!activityId && progress.seenGameIntros.includes(activityId);
  const showIntro =
    isReady && !!activity && !!intro && !hasSeenIntro && !introDismissed;

  const handleStart = () => {
    setIntroDismissed(true);
    if (activity) {
      void markActivityIntroSeen(activity.id as ActivityId);
    }
  };

  if (!isReady) {
    return <Screen />;
  }

  if (showIntro && activity && intro) {
    return (
      <GameIntro title={activity.title} intro={intro} onStart={handleStart} />
    );
  }

  if (activityId === 'syllables') {
    return <SyllablesGame />;
  }
  if (activityId === 'build-word') {
    return <BuildWordGame />;
  }
  if (activityId === 'guess-word') {
    return <GuessWordGame />;
  }
  if (activityId === 'find-picture') {
    return <FindPictureGame />;
  }
  if (activityId === 'sentences') {
    return <SentencesGame />;
  }

  return (
    <Screen>
      <GameHeader title="Laro" current={0} total={0} />
      <View style={styles.center}>
        <Mascot expression="thinking" size={140} />
        <Text style={styles.message}>
          {activity ? 'Hindi pa handa ang larong ito.' : 'Hindi mahanap ang laro.'}
        </Text>
        <PrimaryButton
          label="BUMALIK SA MAPA"
          icon={Map}
          onPress={() => router.replace('/map')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  message: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.text,
    textAlign: 'center',
  },
});
