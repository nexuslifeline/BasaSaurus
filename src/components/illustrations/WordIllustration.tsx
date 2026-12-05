import { Image, StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';

import { renderWordSvg } from '@/components/illustrations/wordSvgs';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { getWordImageSource } from '@/data/imageRegistry';

interface WordIllustrationProps {
  imageKey: string;
  wordId?: string;
  size?: number;
}

/**
 * Prefers registered 3D PNG assets; falls back to clear SVG placeholders.
 * Never renders the Filipino word as text inside the illustration.
 */
export function WordIllustration({
  imageKey,
  wordId,
  size = 160,
}: WordIllustrationProps) {
  const source = getWordImageSource(imageKey, wordId);

  return (
    <View style={[styles.frame, { width: size + 24, height: size + 24 }]}>
      {source ? (
        <Image source={source} style={{ width: size, height: size }} resizeMode="contain" />
      ) : (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {renderWordSvg(imageKey)}
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
    borderRadius: radii.lg,
    padding: spacing.sm,
  },
});
