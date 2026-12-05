import { Image, StyleSheet, View, type ViewStyle } from 'react-native';

interface BrandWordmarkProps {
  size?: 'hero' | 'title' | 'compact';
  align?: 'center' | 'left';
  /** Kept for call-site compatibility; PNG lockup is always stacked. */
  stacked?: boolean;
  style?: ViewStyle;
}

const wordmarkSource = require('../../../assets/brand/basasaurus-wordmark.png');

/** Intrinsic asset ratio ≈ 1055×635 */
const WORDMARK_ASPECT = 1055 / 635;

const SIZE_WIDTH: Record<NonNullable<BrandWordmarkProps['size']>, number> = {
  hero: 280,
  title: 232,
  compact: 180,
};

/**
 * Playful PNG lockup: stacked Basa / Saurus with eye-letter “a”s and dino plates.
 */
export function BrandWordmark({
  size = 'hero',
  align = 'center',
  style,
}: BrandWordmarkProps) {
  const width = SIZE_WIDTH[size];
  const height = Math.round(width / WORDMARK_ASPECT);

  return (
    <View
      accessible
      accessibilityRole="header"
      accessibilityLabel="BasaSaurus"
      style={[
        styles.wrap,
        align === 'left' && styles.wrapLeft,
        style,
      ]}
    >
      <Image
        source={wordmarkSource}
        style={{ width, height }}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  wrapLeft: {
    alignItems: 'flex-start',
  },
});
