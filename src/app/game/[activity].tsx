import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { GameHeader } from '@/components/game/GameHeader';
import { Mascot } from '@/components/mascot/Mascot';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { getActivityById } from '@/data/activities';
import { BuildWordGame } from '@/features/build-word/BuildWordGame';
import { FindPictureGame } from '@/features/find-picture/FindPictureGame';
import { GuessWordGame } from '@/features/guess-word/GuessWordGame';
import { SentencesGame } from '@/features/sentences/SentencesGame';
import { StoriesGame } from '@/features/stories/StoriesGame';
import { SyllablesGame } from '@/features/syllables/SyllablesGame';

export default function GameActivityScreen() {
  const router = useRouter();
  const { activity: activityId } = useLocalSearchParams<{ activity: string }>();
  const activity = getActivityById(activityId ?? '');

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
  if (activityId === 'stories') {
    return <StoriesGame />;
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
