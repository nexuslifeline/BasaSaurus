import { useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

/**
 * Asset naming is by which side of the *drawn frame* the dino stood on,
 * not which screen edge to use. After stripping the phone:
 * - peek-left: body left of grip → hang on the RIGHT bezel (face peeks inward)
 * - peek-right: body right of grip → hang on the LEFT bezel (face peeks inward)
 */
const peekFromLeftBezel = require('../../../assets/characters/mascot/peek-right.png');
const peekFromRightBezel = require('../../../assets/characters/mascot/peek-left.png');

/** Grip column as a fraction of asset width (hands on the cut edge). */
const GRIP_FRAC = {
  /** peek-right.png — leftmost opaque edge in the mid band */
  left: 0.44,
  /** peek-left.png — rightmost opaque edge in the mid band */
  right: 0.65,
} as const;

interface PeekingMascotProps {
  size?: number;
  side: 'left' | 'right';
  /** Vertical placement from top, as a fraction of screen feel. */
  topPercent?: `${number}%`;
  delayMs?: number;
}

/**
 * Physical-screen-edge hang: face on-screen, hands on the real bezel.
 */
export function PeekingMascot({
  size = 140,
  side,
  topPercent = '30%',
  delayMs = 0,
}: PeekingMascotProps) {
  // Put the grip line on the screen edge so the face sits inward.
  const alignX =
    side === 'left'
      ? -(size * GRIP_FRAC.left)
      : size * (1 - GRIP_FRAC.right);
  // Gentle sway: peek a bit further in, then ease back.
  const shownX = side === 'left' ? alignX + size * 0.05 : alignX - size * 0.05;
  const hiddenX = side === 'left' ? alignX - size * 0.04 : alignX + size * 0.04;
  const translateX = useSharedValue(hiddenX);

  useEffect(() => {
    translateX.value = hiddenX;
    translateX.value = withDelay(
      delayMs,
      withRepeat(
        withSequence(
          withTiming(shownX, {
            duration: 1100,
            easing: Easing.out(Easing.quad),
          }),
          withTiming(hiddenX, {
            duration: 1100,
            easing: Easing.inOut(Easing.quad),
          }),
        ),
        -1,
        true,
      ),
    );
  }, [delayMs, hiddenX, shownX, translateX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.wrap,
        side === 'left' ? styles.left : styles.right,
        {
          width: size,
          height: size,
          top: topPercent,
          marginTop: -(size * 0.2),
        },
        animatedStyle,
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={side === 'left' ? peekFromLeftBezel : peekFromRightBezel}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    zIndex: 5,
  },
  left: {
    left: 0,
  },
  right: {
    right: 0,
  },
});
