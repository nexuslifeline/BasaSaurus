import { type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContentFrame } from '@/components/common/ContentFrame';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';

interface ScreenProps {
  children?: ReactNode;
  style?: ViewStyle;
  edges?: ('top' | 'right' | 'bottom' | 'left')[];
  /** Cap/center content for tablet. Default true. */
  constrainContent?: boolean;
}

export function Screen({
  children,
  style,
  edges = ['top', 'left', 'right', 'bottom'],
  constrainContent = true,
}: ScreenProps) {
  return (
    <LinearGradient
      colors={[colors.skyLight, colors.sky, '#9FD89A']}
      locations={[0, 0.45, 1]}
      style={styles.gradient}
    >
      <SafeAreaView edges={edges} style={[styles.safe, style]}>
        <View style={styles.decorTop} />
        <View style={styles.decorBottom} />
        {constrainContent ? <ContentFrame>{children}</ContentFrame> : children}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    // Extra air below the status-bar / notch safe inset.
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  decorTop: {
    position: 'absolute',
    top: 40,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  decorBottom: {
    position: 'absolute',
    bottom: 80,
    left: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,217,61,0.16)',
  },
});
