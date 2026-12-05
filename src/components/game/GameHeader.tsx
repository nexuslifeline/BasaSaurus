import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { ProgressBar } from '@/components/common/ProgressBar';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { useContentLayout } from '@/hooks/useContentLayout';
import { safeGoBack } from '@/utils/navigation';

interface GameHeaderProps {
  title: string;
  current: number;
  total: number;
}

export function GameHeader({ title, current, total }: GameHeaderProps) {
  const router = useRouter();
  const { headerSpacing } = useContentLayout();
  const progress = total > 0 ? current / total : 0;

  return (
    <View style={[styles.container, { marginBottom: headerSpacing }]}>
      <View style={styles.topRow}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => safeGoBack(router, '/map')}
          accessibilityLabel="Bumalik sa mapa"
          color={colors.text}
        />
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.counter}>
          {current}/{total}
        </Text>
      </View>
      <ProgressBar progress={progress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.text,
    textAlign: 'center',
  },
  counter: {
    fontFamily: fonts.display,
    fontSize: fontSizes.md,
    color: colors.text,
    minWidth: 52,
    textAlign: 'right',
  },
});
