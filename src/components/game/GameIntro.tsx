import { useCallback, useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, SkipForward } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { Screen } from '@/components/common/Screen';
import { Mascot } from '@/components/mascot/Mascot';
import { MascotMessage } from '@/components/mascot/MascotMessage';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import type { GameIntroContent } from '@/data/gameIntros';
import { useAudio } from '@/hooks/useAudio';
import { useContentLayout } from '@/hooks/useContentLayout';
import { safeGoBack } from '@/utils/navigation';

interface GameIntroProps {
  title: string;
  intro: GameIntroContent;
  /** Continue into gameplay after VO (or skip). */
  onStart: () => void;
}

/** Brief beat after VO so the last word isn't cut off by the transition. */
const AUTO_ADVANCE_PAUSE_MS = 450;
/** When sound is off, give kids time to read the bubble. */
const MUTED_READ_PAUSE_MS = 2800;

/**
 * Coach beat before every mini-game.
 * Back / Skip + auto-advance right after Basa-Saurus VO.
 */
export function GameIntro({ title, intro, onStart }: GameIntroProps) {
  const router = useRouter();
  const { speakIntro, stop, soundEnabled } = useAudio();
  const { introMascotSize, bubbleMaxWidth, isShort, isLandscape } =
    useContentLayout();

  const playGenRef = useRef(0);
  const finishedRef = useRef(false);
  const speakIntroRef = useRef(speakIntro);
  const stopRef = useRef(stop);
  const soundEnabledRef = useRef(soundEnabled);
  const onStartRef = useRef(onStart);
  speakIntroRef.current = speakIntro;
  stopRef.current = stop;
  soundEnabledRef.current = soundEnabled;
  onStartRef.current = onStart;

  /** @param stopAudio — true for skip/back (cut VO); false after natural VO end. */
  const finishIntro = useCallback((stopAudio: boolean) => {
    if (finishedRef.current) {
      return;
    }
    finishedRef.current = true;
    playGenRef.current += 1;
    // Avoid stop() after natural VO end — it was chopping the last phoneme
    // as the first question appeared. Gameplay auto-play replaces audio.
    if (stopAudio) {
      void stopRef.current();
    }
    onStartRef.current();
  }, []);

  const playIntro = useCallback(async (autoAdvance: boolean) => {
    const gen = ++playGenRef.current;
    await speakIntroRef.current(intro.audioKey, intro.speakText, {
      waitUntilDone: true,
    });

    if (!autoAdvance || finishedRef.current || gen !== playGenRef.current) {
      return;
    }

    const pauseMs = soundEnabledRef.current
      ? AUTO_ADVANCE_PAUSE_MS
      : MUTED_READ_PAUSE_MS;
    await new Promise((resolve) => setTimeout(resolve, pauseMs));

    if (finishedRef.current || gen !== playGenRef.current) {
      return;
    }

    finishIntro(false);
  }, [finishIntro, intro.audioKey, intro.speakText]);

  // Mount once — do not re-run when speakIntro/soundEnabled identities churn
  // (that was calling stop() mid-VO and killing the first in-game auto-play).
  useEffect(() => {
    void playIntro(true);
    return () => {
      playGenRef.current += 1;
      // Only stop when leaving without a finished handoff (e.g. navigate away).
      // After finishIntro(false), skipping stop here prevents a double-cut.
      if (!finishedRef.current) {
        void stopRef.current();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional mount-once
  }, []);

  const handleBack = () => {
    finishedRef.current = true;
    playGenRef.current += 1;
    void stopRef.current();
    safeGoBack(router, '/map');
  };

  const handleReplay = () => {
    if (finishedRef.current) {
      return;
    }
    void playIntro(true);
  };

  const coach = (
    <View
      style={[
        styles.body,
        isLandscape && styles.bodyLandscape,
        isShort && !isLandscape && styles.bodyShort,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
      <View style={[styles.mascotBlock, isLandscape && styles.mascotBlockLandscape]}>
        <View style={styles.copyCol}>
          <MascotMessage message={intro.message} maxWidth={bubbleMaxWidth} />
          <Text style={styles.hint}>Pindutin si Basa-Saurus!</Text>
        </View>
        <Mascot
          expression="waving"
          size={introMascotSize}
          playful
          onPress={handleReplay}
          accessibilityLabel="Pindutin si Basa-Saurus para ulitin"
        />
      </View>
    </View>
  );

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon={ArrowLeft}
          onPress={handleBack}
          accessibilityLabel="Bumalik sa mapa"
        />
      </View>

      {isShort && !isLandscape ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {coach}
        </ScrollView>
      ) : (
        coach
      )}

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Laktawan ang intro"
          onPress={() => finishIntro(true)}
          style={({ pressed }) => [
            styles.skipButton,
            pressed && styles.skipPressed,
          ]}
        >
          <Text style={styles.skipLabel}>LAKTAWAN</Text>
          <SkipForward
            size={22}
            color={colors.primaryDark}
            strokeWidth={2.75}
          />
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  skipButton: {
    minHeight: 52,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.pill,
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 3,
    borderColor: colors.primarySoft,
  },
  skipPressed: {
    opacity: 0.85,
  },
  skipLabel: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.primaryDark,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  bodyLandscape: {
    paddingVertical: spacing.sm,
  },
  bodyShort: {
    flex: undefined,
    paddingVertical: spacing.md,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
    textAlign: 'center',
  },
  mascotBlock: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  mascotBlockLandscape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    width: '100%',
  },
  copyCol: {
    flexShrink: 1,
    alignItems: 'center',
    gap: spacing.sm,
    maxWidth: 360,
  },
  hint: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
