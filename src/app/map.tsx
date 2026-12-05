import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContentFrame } from '@/components/common/ContentFrame';
import { IconButton } from '@/components/common/IconButton';
import { SceneBackground } from '@/components/common/SceneBackground';
import { StarBadge } from '@/components/common/StarBadge';
import { ActivityCard } from '@/components/game/ActivityCard';
import { colors } from '@/constants/colors';
import { mascotMessages } from '@/constants/messages';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { activities } from '@/data/activities';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useProgress } from '@/hooks/useProgress';
import { safeGoBack } from '@/utils/navigation';

const mapScene = require('../../assets/characters/map-scene.png');

function getRecommendedActivityId(
  completedById: Record<string, { completedCount?: number } | undefined>,
): string | null {
  const unlocked = activities.filter((activity) => activity.status === 'unlocked');
  const incomplete = unlocked.find(
    (activity) => (completedById[activity.id]?.completedCount ?? 0) < 3,
  );
  return incomplete?.id ?? unlocked[0]?.id ?? null;
}

export default function MapScreen() {
  const router = useRouter();
  const { progress } = useProgress();
  const { isLandscape, isWide, isShort } = useContentLayout();
  const recommendedId = getRecommendedActivityId(progress.activities);
  const useGrid = isLandscape || isWide;

  const handleActivityPress = (activityId: string, status: string) => {
    if (status === 'locked') {
      return;
    }
    router.push(`/game/${activityId}`);
  };

  const cards = activities.map((activity, index) => {
    const activityProgress = progress.activities[activity.id];
    const bar =
      activity.status === 'coming-soon'
        ? 0
        : Math.min(1, (activityProgress?.completedCount ?? 0) / 3);
    const offset = useGrid ? 'none' : index % 2 === 0 ? 'left' : 'right';

    return (
      <View
        key={activity.id}
        style={[
          useGrid ? styles.gridItem : styles.pathItem,
          !useGrid && !isShort && styles.pathItemFlex,
        ]}
      >
        <ActivityCard
          activity={activity}
          progress={bar}
          step={index + 1}
          recommended={activity.id === recommendedId}
          offset={offset}
          compact
          onPress={() => handleActivityPress(activity.id, activity.status)}
        />
      </View>
    );
  });

  return (
    <SceneBackground source={mapScene} scrimColor="rgba(255, 248, 231, 0.34)">
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <ContentFrame>
          <View style={styles.topBar}>
            <IconButton
              icon={ArrowLeft}
              onPress={() => safeGoBack(router, '/home')}
              accessibilityLabel="Bumalik"
            />
            <View style={styles.titleBlock}>
              <Text style={styles.title} numberOfLines={1}>
                Pulo ng Pagbasa
              </Text>
              <Text style={styles.subtitle}>{mascotMessages.mapGreeting}</Text>
            </View>
            <StarBadge stars={progress.totalStars} />
          </View>

          {isShort && !useGrid ? (
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {cards}
              <Text style={styles.hint}>{mascotMessages.encourage}</Text>
            </ScrollView>
          ) : (
            <View style={[styles.board, useGrid && styles.boardGrid]}>
              {cards}
              <Text style={styles.hint}>{mascotMessages.encourage}</Text>
            </View>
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
    paddingBottom: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  titleBlock: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    textAlign: 'center',
    marginTop: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  board: {
    flex: 1,
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  boardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    justifyContent: 'space-between',
  },
  pathItem: {
    width: '100%',
  },
  pathItemFlex: {
    flex: 1,
    justifyContent: 'center',
  },
  gridItem: {
    width: '48%',
    marginBottom: spacing.sm,
  },
  hint: {
    width: '100%',
    textAlign: 'center',
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    marginTop: spacing.xs,
  },
});
