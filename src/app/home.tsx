import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PawPrint, Play, Settings } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IconButton } from '@/components/common/IconButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { StarBadge } from '@/components/common/StarBadge';
import { Mascot } from '@/components/mascot/Mascot';
import { MascotMessage } from '@/components/mascot/MascotMessage';
import { colors } from '@/constants/colors';
import { mascotMessages } from '@/constants/messages';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { useProgress } from '@/hooks/useProgress';

const homeScene = require('../../assets/characters/home-scene.png');

export default function HomeScreen() {
  const router = useRouter();
  const { progress } = useProgress();
  const hasProgress = progress.totalStars > 0 || progress.completedQuestions > 0;
  const playLabel = hasProgress ? 'ITULOY ANG PAGBASA' : 'MAGLARO TAYO!';

  return (
    <ImageBackground
      source={homeScene}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.scrim} />
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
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
            <Mascot expression="excited" size={220} />
          </View>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label={playLabel}
            icon={Play}
            onPress={() => router.push('/map')}
            variant="secondary"
          />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 248, 231, 0.28)',
  },
  safe: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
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
});
