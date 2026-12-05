import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Home } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { Screen } from '@/components/common/Screen';
import { StarBadge } from '@/components/common/StarBadge';
import { ActivityCard } from '@/components/game/ActivityCard';
import { colors } from '@/constants/colors';
import { mascotMessages } from '@/constants/messages';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { activities } from '@/data/activities';
import { useProgress } from '@/hooks/useProgress';
import { safeGoBack } from '@/utils/navigation';

export default function MapScreen() {
  const router = useRouter();
  const { progress } = useProgress();

  const handleActivityPress = (activityId: string, status: string) => {
    if (status === 'locked') {
      return;
    }
    router.push(`/game/${activityId}`);
  };

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => safeGoBack(router, '/home')}
          accessibilityLabel="Bumalik"
        />
        <Text style={styles.title}>Pulo ng Pagbasa</Text>
        <IconButton
          icon={Home}
          onPress={() => router.replace('/home')}
          accessibilityLabel="Umuwi"
          backgroundColor={colors.primarySoft}
          color={colors.primaryDark}
        />
      </View>

      <View style={styles.header}>
        <Text style={styles.subtitle}>Pumili ng laro</Text>
        <StarBadge stars={progress.totalStars} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {activities.map((activity) => {
          const activityProgress = progress.activities[activity.id];
          const bar =
            activity.status === 'coming-soon'
              ? 0
              : Math.min(1, (activityProgress?.completedCount ?? 0) / 3);

          return (
            <ActivityCard
              key={activity.id}
              activity={activity}
              progress={bar}
              onPress={() => handleActivityPress(activity.id, activity.status)}
            />
          );
        })}
        <Text style={styles.hint}>{mascotMessages.encourage}</Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.textSoft,
  },
  list: {
    paddingBottom: spacing.xxl,
  },
  hint: {
    textAlign: 'center',
    marginTop: spacing.sm,
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
  },
});
