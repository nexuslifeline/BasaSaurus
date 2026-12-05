import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { DinosaurSvg } from '@/components/mascot/DinosaurSvg';
import { getMascotImage } from '@/data/mascotRegistry';
import type { MascotExpression } from '@/types/game';

interface MascotProps {
  expression?: MascotExpression;
  size?: number;
  bounce?: boolean;
}

export function Mascot({
  expression = 'happy',
  size = 160,
  bounce = true,
}: MascotProps) {
  const translateY = useSharedValue(0);
  const source = getMascotImage(expression);

  useEffect(() => {
    if (!bounce) {
      translateY.value = 0;
      return;
    }

    translateY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 700 }),
        withTiming(0, { duration: 700 }),
      ),
      -1,
      false,
    );
  }, [bounce, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View style={styles.wrap}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
