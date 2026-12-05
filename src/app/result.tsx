import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Map, RotateCcw } from 'lucide-react-native';

import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { Mascot } from '@/components/mascot/Mascot';
import { StarReward } from '@/components/rewards/StarReward';
import { colors } from '@/constants/colors';
import { mascotMessages } from '@/constants/messages';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { getActivityById } from '@/data/activities';

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    activity?: string;
    stars?: string;
    level?: string;
  }>();

  const activity = getActivityById(params.activity ?? '');
  const stars = Number(params.stars ?? '1') || 1;
  const levelLabel = params.level ? `Antas ${params.level}` : null;

  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.title}>Ang galing mo!</Text>
        <Text style={styles.subtitle}>
          {levelLabel
            ? `${activity?.title ?? 'Hulaan ang Salita'} · ${levelLabel}`
            : (activity?.title ?? 'Natapos ang laro')}
        </Text>

        <Mascot expression="celebrating" size={170} />
        <Text style={styles.message}>{mascotMessages.celebrate}</Text>
        <StarReward count={Math.min(3, Math.max(1, stars))} />
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label="ULITIN"
          icon={RotateCcw}
          onPress={() => {
            if (activity) {
              router.replace(`/game/${activity.id}`);
            } else {
              router.replace('/map');
            }
          }}
          variant="secondary"
        />
        <PrimaryButton
          label="BUMALIK SA MAPA"
          icon={Map}
          onPress={() => router.replace('/map')}
          variant="ghost"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.hero,
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.textSoft,
    textAlign: 'center',
  },
  message: {
    fontFamily: fonts.body,
    fontSize: fontSizes.lg,
    color: colors.text,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
});
