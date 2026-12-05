import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PawPrint, Settings } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { StarBadge } from '@/components/common/StarBadge';
import { Mascot } from '@/components/mascot/Mascot';
import { MascotMessage } from '@/components/mascot/MascotMessage';
import { mascotMessages } from '@/constants/messages';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { useProgress } from '@/hooks/useProgress';

export default function HomeScreen() {
  const router = useRouter();
  const { progress } = useProgress();
  const hasProgress = progress.totalStars > 0 || progress.completedQuestions > 0;

  return (
    <Screen>
      <View style={styles.topBar}>
        <StarBadge stars={progress.totalStars} />
        <View style={styles.topActions}>
          <IconButton
            icon={PawPrint}
            onPress={() => router.push('/collection')}
            accessibilityLabel="Koleksyon ng dinosaur"
            color={colors.primaryDark}
            backgroundColor={colors.primarySoft}
          />
          <IconButton
            icon={Settings}
            onPress={() => router.push('/settings')}
            accessibilityLabel="Settings para sa magulang"
          />
        </View>
      </View>

      <View style={styles.hero}>
        <Text style={styles.logo}>Basa-Saurus</Text>
        <Text style={styles.tagline}>
          Tara, magbasa kasama ang mga dinosaur!
        </Text>

        <View style={styles.mascotBlock}>
          <MascotMessage message={mascotMessages.homeGreeting} />
          <Mascot expression="excited" size={180} />
        </View>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label="MAGLARO TAYO!"
          onPress={() => router.push('/map')}
          variant="secondary"
        />
        {hasProgress ? (
          <PrimaryButton
            label="ITULOY ANG PAGBASA"
            onPress={() => router.push('/map')}
            variant="ghost"
            style={styles.continueButton}
          />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  topActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontFamily: fonts.display,
    fontSize: fontSizes.hero,
    color: colors.text,
    textAlign: 'center',
  },
  tagline: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  mascotBlock: {
    alignItems: 'center',
    gap: spacing.md,
  },
  actions: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  continueButton: {
    marginTop: spacing.xs,
  },
});
