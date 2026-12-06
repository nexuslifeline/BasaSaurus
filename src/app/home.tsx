import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Play, Settings } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandTagline } from '@/components/brand/BrandTagline';
import { BrandWordmark } from '@/components/brand/BrandWordmark';
import { ContentFrame } from '@/components/common/ContentFrame';
import { IconButton } from '@/components/common/IconButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { SceneBackground } from '@/components/common/SceneBackground';
import { StarBadge } from '@/components/common/StarBadge';
import { Mascot } from '@/components/mascot/Mascot';
import { spacing } from '@/constants/spacing';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useProgress } from '@/hooks/useProgress';

const homeScene = require('../../assets/characters/home-scene.png');

export default function HomeScreen() {
  const router = useRouter();
  const { progress } = useProgress();
  const { homeMascotSize, isLandscape } = useContentLayout();
  const hasProgress = progress.totalStars > 0 || progress.completedQuestions > 0;
  const playLabel = hasProgress ? 'ITULOY ANG PAGBASA' : 'MAGLARO TAYO!';

  return (
    <SceneBackground source={homeScene} scrimColor="rgba(255, 248, 231, 0.28)">
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <ContentFrame>
          <View style={styles.topBar}>
            <StarBadge
              stars={progress.totalStars}
              completedQuestions={progress.completedQuestions}
            />
            <View style={styles.topActions}>
              <IconButton
                icon={Settings}
                onPress={() => router.push('/settings')}
                accessibilityLabel="Settings para sa magulang"
              />
            </View>
          </View>

          {isLandscape ? (
            <View style={[styles.hero, styles.heroLandscape]}>
              <View style={[styles.copy, styles.copyLandscape]}>
                <BrandWordmark size="title" align="left" stacked />
                <BrandTagline width={148} align="left" style={styles.tagline} />
                <View style={styles.actionsInline}>
                  <PrimaryButton
                    label={playLabel}
                    icon={Play}
                    onPress={() => router.push('/map')}
                    variant="secondary"
                  />
                </View>
              </View>
              <View style={styles.mascotBlock}>
                <Mascot
                  expression="waving"
                  size={homeMascotSize}
                  playful
                  accessibilityLabel="BasaSaurus"
                />
              </View>
            </View>
          ) : (
            <>
              <View style={styles.brandTop}>
                <BrandWordmark size="hero" align="center" stacked />
                <BrandTagline width={172} align="center" style={styles.tagline} />
              </View>
              <View style={styles.mascotStage}>
                <Mascot
                  expression="waving"
                  size={homeMascotSize}
                  playful
                  accessibilityLabel="BasaSaurus"
                />
              </View>
              <View style={styles.actions}>
                <PrimaryButton
                  label={playLabel}
                  icon={Play}
                  onPress={() => router.push('/map')}
                  variant="secondary"
                />
              </View>
            </>
          )}
        </ContentFrame>
      </SafeAreaView>
    </SceneBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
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
  brandTop: {
    alignItems: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  tagline: {
    marginTop: spacing.xs,
  },
  mascotStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLandscape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
  },
  copy: {
    alignItems: 'center',
  },
  copyLandscape: {
    flex: 1,
    alignItems: 'flex-start',
    maxWidth: 420,
  },
  mascotBlock: {
    alignItems: 'center',
  },
  actions: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  actionsInline: {
    width: '100%',
    marginTop: spacing.sm,
  },
});
