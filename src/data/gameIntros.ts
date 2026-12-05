import type { ActivityId } from '@/types/learning';

export interface GameIntroContent {
  /** Coach line shown in the bubble. */
  message: string;
  /** Spoken character line (child intro TTS). */
  speakText: string;
  /** Audio manifest key under introAudioModules. */
  audioKey: string;
}

const GREETING =
  'Ako si Basa-Saurus! Tara, maglaro tayo para matuto kang magbasa!';

/** Filipino Basa-Saurus intros — greet + encourage + clear “what to do” steps. */
export const gameIntros: Record<ActivityId, GameIntroContent> = {
  syllables: {
    message: `${GREETING} Sa laro na ito, pakinggan mo ang pantig. Tapos, piliin ang tamang pantig.`,
    speakText: `${GREETING} Sa laro na ito, pakinggan mo ang pantig. Tapos, piliin ang tamang pantig.`,
    audioKey: 'intro-syllables',
  },
  'build-word': {
    message: `${GREETING} Ayusin mo ang mga pantig para mabuo ang salita ayon sa larawan.`,
    speakText: `${GREETING} Ayusin mo ang mga pantig para mabuo ang salita ayon sa larawan.`,
    audioKey: 'intro-build-word',
  },
  'guess-word': {
    message: `${GREETING} Tingnan ang larawan at piliin ang tamang salita na tumutukoy sa pangalan ng larawan.`,
    speakText: `${GREETING} Tingnan ang larawan at piliin ang tamang salita na tumutukoy sa pangalan ng larawan.`,
    audioKey: 'intro-guess-word',
  },
  'find-picture': {
    message: `${GREETING} Pakinggan mo ang salita at piliin ang tamang larawan.`,
    speakText: `${GREETING} Pakinggan mo ang salita at piliin ang tamang larawan.`,
    audioKey: 'intro-find-picture',
  },
  sentences: {
    message: `${GREETING} Basahin ang pangungusap o pakinggan ito upang mahanap ang nawawalang salita sa patlang.`,
    speakText: `${GREETING} Basahin ang pangungusap o pakinggan ito upang mahanap ang nawawalang salita sa patlang.`,
    audioKey: 'intro-sentences',
  },
};

export function getGameIntro(activityId: string): GameIntroContent | null {
  if (activityId in gameIntros) {
    return gameIntros[activityId as ActivityId];
  }
  return null;
}
