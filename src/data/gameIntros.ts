import type { ActivityId } from '@/types/learning';

export interface GameIntroContent {
  /** Coach line shown in the bubble. */
  message: string;
  /** Spoken character line (child intro TTS). */
  speakText: string;
  /** Audio manifest key under introAudioModules. */
  audioKey: string;
}

/** Per-game how-to — no self-intro; BasaSaurus is already on screen. */
export const gameIntros: Record<ActivityId, GameIntroContent> = {
  syllables: {
    message:
      'Sa laro na ito, pakinggan mo ang pantig. Tapos, piliin ang tamang pantig.',
    speakText:
      'Sa laro na ito, pakinggan mo ang pantig. Tapos, piliin ang tamang pantig.',
    audioKey: 'intro-syllables',
  },
  'build-word': {
    message:
      'Ayusin mo ang mga pantig para mabuo ang salita ayon sa larawan.',
    speakText:
      'Ayusin mo ang mga pantig para mabuo ang salita ayon sa larawan.',
    audioKey: 'intro-build-word',
  },
  'guess-word': {
    message:
      'Tingnan ang larawan at piliin ang tamang salita na tumutukoy sa pangalan ng larawan.',
    speakText:
      'Tingnan ang larawan at piliin ang tamang salita na tumutukoy sa pangalan ng larawan.',
    audioKey: 'intro-guess-word',
  },
  'find-picture': {
    message: 'Pakinggan mo ang salita at piliin ang tamang larawan.',
    speakText: 'Pakinggan mo ang salita at piliin ang tamang larawan.',
    audioKey: 'intro-find-picture',
  },
  sentences: {
    message:
      'Basahin ang pangungusap o pakinggan ito upang mahanap ang nawawalang salita sa patlang.',
    speakText:
      'Basahin ang pangungusap o pakinggan ito upang mahanap ang nawawalang salita sa patlang.',
    audioKey: 'intro-sentences',
  },
};

export function getGameIntro(activityId: string): GameIntroContent | null {
  if (activityId in gameIntros) {
    return gameIntros[activityId as ActivityId];
  }
  return null;
}
