import { type ReactNode } from 'react';
import {
  ImageBackground,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type ViewStyle,
} from 'react-native';

interface SceneBackgroundProps {
  source: ImageSourcePropType;
  children: ReactNode;
  /** Soft cream wash over the art for readable UI. */
  scrimColor?: string;
  style?: ViewStyle;
}

/**
 * Full-bleed scene art that reliably fills phones and tablets.
 * Prefer wide landscape assets; cover crops safely on portrait.
 */
export function SceneBackground({
  source,
  children,
  scrimColor = 'rgba(255, 248, 231, 0.32)',
  style,
}: SceneBackgroundProps) {
  return (
    <ImageBackground
      source={source}
      style={[styles.background, style]}
      imageStyle={styles.image}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={[styles.scrim, { backgroundColor: scrimColor }]} />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    // Let edge peeks hang past the bezel without a nested clip box.
    overflow: 'visible',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
  },
});
