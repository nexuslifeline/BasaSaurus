import { useEffect } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { DinosaurSvg } from '@/components/mascot/DinosaurSvg';
import { getMascotImage } from '@/data/mascotRegistry';
import type { MascotExpression } from '@/types/game';

interface MascotProps {
  expression?: MascotExpression;
  size?: number;
  bounce?: boolean;
  /** Extra wave/wiggle energy for intro moments. */
  playful?: boolean;
  /** Tap/press handler — mascot reacts with a squish. */
  onPress?: () => void;
  accessibilityLabel?: string;
}

export function Mascot({
  expression = 'happy',
  size = 160,
  bounce = true,
  playful = false,
  onPress,
  accessibilityLabel = 'Basa-Saurus',
}: MascotProps) {
  const translateY = useSharedValue(0);
  const rotate = useSharedValue(0);
  const scale = useSharedValue(1);
  const pressScale = useSharedValue(1);
  const source = getMascotImage(expression);

  useEffect(() => {
    if (!bounce) {
      translateY.value = 0;
      rotate.value = 0;
      scale.value = 1;
      return;
    }

    if (playful) {
      translateY.value = withRepeat(
        withSequence(
          withTiming(-14, { duration: 520, easing: Easing.out(Easing.quad) }),
          withTiming(0, { duration: 520, easing: Easing.in(Easing.quad) }),
        ),
        -1,
        false,
      );
      rotate.value = withRepeat(
        withSequence(
          withTiming(-8, { duration: 480 }),
          withTiming(8, { duration: 960 }),
          withTiming(0, { duration: 480 }),
        ),
        -1,
        false,
      );
      scale.value = withRepeat(
        withSequence(
          withTiming(1.06, { duration: 520 }),
          withTiming(1, { duration: 520 }),
        ),
        -1,
        false,
      );
      return;
    }

    rotate.value = 0;
    scale.value = 1;
    translateY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 700 }),
        withTiming(0, { duration: 700 }),
      ),
      -1,
      false,
    );
  }, [bounce, playful, rotate, scale, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
      { scale: scale.value * pressScale.value },
    ],
  }));

  const handlePress = () => {
    pressScale.value = withSequence(
      withTiming(0.88, { duration: 90 }),
      withSpring(1.08, { damping: 8, stiffness: 220 }),
      withSpring(1, { damping: 12, stiffness: 180 }),
    );
    onPress?.();
  };

  const content = (
    <Animated.View style={animatedStyle}>
      {source ? (
        <Image
          source={source}
          style={{ width: size, height: size }}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
      ) : (
        <DinosaurSvg expression={expression} size={size} />
      )}
    </Animated.View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={styles.wrap}
      >
        {content}
      </Pressable>
    );
  }

  return <View style={styles.wrap}>{content}</View>;
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
