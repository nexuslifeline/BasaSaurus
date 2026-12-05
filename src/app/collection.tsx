import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { Screen } from '@/components/common/Screen';
import { StarBadge } from '@/components/common/StarBadge';
import { DinosaurCard } from '@/components/rewards/DinosaurCard';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { dinosaurs } from '@/data/dinosaurs';
import { useProgress } from '@/hooks/useProgress';
import { safeGoBack } from '@/utils/navigation';

export default function CollectionScreen() {
  const router = useRouter();
  const { progress } = useProgress();

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => safeGoBack(router, '/home')}
          accessibilityLabel="Bumalik"
        />
        <Text style={styles.title}>Mga Kaibigan</Text>
        <StarBadge stars={progress.totalStars} />
      </View>

      <Text style={styles.subtitle}>
        Kolektahin ang mga dinosaur sa pamamagitan ng pagbabasa!
      </Text>

      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {dinosaurs.map((dinosaur) => (
          <DinosaurCard
            key={dinosaur.id}
            dinosaur={dinosaur}
            unlocked={progress.unlockedDinosaurIds.includes(dinosaur.id)}
          />
        ))}
      </ScrollView>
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
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: spacing.xxl,
  },
});
