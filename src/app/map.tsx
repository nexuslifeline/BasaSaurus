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
  const { isLandscape, isWide } = useContentLayout();
  const recommendedId = getRecommendedActivityId(progress.activities);
  const useGrid = isLandscape || isWide;

  const handleActivityPress = (activityId: string, status: string) => {
    if (status === 'locked') {
      return;
    }
    router.push(`/game/${activityId}`);
  };

  const cards = activities.map((activity, index) => {
    const offset = useGrid ? 'none' : index % 2 === 0 ? 'left' : 'right';
    const bestStars = progress.activities[activity.id]?.bestStars ?? 0;

    return (
      <View key={activity.id} style={useGrid ? styles.gridItem : styles.pathItem}>
        <ActivityCard
          activity={activity}
          step={index + 1}
          bestStars={bestStars}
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
            <StarBadge stars={progress.totalStars} />
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.scrollContent,
              useGrid && styles.scrollContentGrid,
            ]}
            showsVerticalScrollIndicator={false}
          >
            {cards}
            <Text style={styles.hint}>{mascotMessages.encourage}</Text>
          </ScrollView>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: 12,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    flexGrow: 1,
  },
  scrollContentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  pathItem: {
    width: '100%',
  },
  gridItem: {
    width: '48%',
  },
  hint: {
    width: '100%',
    textAlign: 'center',
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    marginTop: spacing.sm,
  },
});
