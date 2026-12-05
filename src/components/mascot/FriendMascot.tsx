import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

type FriendId = 'trixie' | 'stego';

const FRIEND_SOURCES = {
  trixie: require('../../../assets/characters/mascot/friend-trixie.png'),
  stego: require('../../../assets/characters/mascot/friend-stego.png'),
} as const;

interface FriendMascotProps {
  friend: FriendId;
  size?: number;
  /** Stagger idle bounce so friends don't move in sync. */
  delayMs?: number;
  flip?: boolean;
}

/** Smaller side-kick dinosaurs for the home hero group. */
export function FriendMascot({
  friend,
  size = 100,
  delayMs = 0,
  flip = false,
}: FriendMascotProps) {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delayMs,
      withRepeat(
        withSequence(
          withTiming(-6, { duration: 780, easing: Easing.out(Easing.quad) }),
          withTiming(0, { duration: 780, easing: Easing.in(Easing.quad) }),
        ),
        -1,
        false,
      ),
    );
  }, [delayMs, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scaleX: flip ? -1 : 1 },
    ],
  }));

  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <Animated.View style={animatedStyle}>
        <Image
          source={FRIEND_SOURCES[friend]}
          style={{ width: size, height: size }}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});
