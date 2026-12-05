import { Image, StyleSheet, View, type ViewStyle } from 'react-native';

interface BrandTaglineProps {
  /** Width relative to the wordmark; keep smaller than the name. */
  width?: number;
  align?: 'center' | 'left';
  style?: ViewStyle;
}

const taglineSource = require('../../../assets/brand/tara-magbasa-tagline.png');

/** Intrinsic asset ≈ 1000×207 */
const TAGLINE_ASPECT = 1000 / 207;

/**
 * Soft PNG tagline under the wordmark: “Tara, magbasa!”
 */
export function BrandTagline({
  width = 168,
  align = 'center',
  style,
}: BrandTaglineProps) {
  const height = Math.round(width / TAGLINE_ASPECT);

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel="Tara, magbasa!"
      style={[styles.wrap, align === 'left' && styles.wrapLeft, style]}
    >
      <Image
        source={taglineSource}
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
