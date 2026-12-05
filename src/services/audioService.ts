import {
  createAudioPlayer,
  setAudioModeAsync,
  type AudioPlayer,
} from 'expo-audio';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

import {
  feedbackAudioModules,
  introAudioModules,
  promptAudioModules,
  sentenceBlankAudioModules,
  sentenceFullAudioModules,
  syllableAudioModules,
  wordAudioModules,
} from '@/audio/audioManifest';

/**
 * Prefer local Filipino neural mp3s; fall back to device Speech TTS.
 * Never throws — missing audio must not crash the app.
 *
 * Why English accent happens:
 * - Mac/browser usually has NO Filipino system voice
 * - Any text without a matching mp3 uses Speech.speak → English fallback
 */

export type SpeakOptions = {
  language?: string;
  rate?: number;
  enabled?: boolean;
  /** Resolve only after playback finishes (for intro auto-advance). */
  waitUntilDone?: boolean;
};

type ResolvedVoice = {
  language: string;
  voice?: string;
  isFilipino: boolean;
};

let cachedVoice: ResolvedVoice | null = null;
let voiceLookupPromise: Promise<ResolvedVoice> | null = null;
let audioModeReady = false;
let currentPlayer: AudioPlayer | null = null;
let playbackDoneResolve: (() => void) | null = null;

function resolvePlaybackDone() {
  const resolve = playbackDoneResolve;
  playbackDoneResolve = null;
  resolve?.();
}

/** Match generate-audio.py speak_text_for_syllable — keep Abakada vowels, not English. */
const FILIPINO_VOWEL_SPEAK: Record<string, string> = {
  a: 'ah',
  e: 'eh',
  i: 'ih',
  o: 'o',
  u: 'oo',
};

function speakTextForSyllable(syllable: string): string {
  const syl = syllable.trim().toLowerCase();
  if (!syl) {
    return syl;
  }

  // Tagalog G is always hard /g/. English softens ge/gi to /dʒ/ (J).
  // Spanish-style "gue"/"gui" keeps hard G for neural TTS.
  if (syl.startsWith('ge')) {
    const rest = syl.slice(2);
    return rest ? `gue${rest}` : 'gueh';
  }
  if (syl.startsWith('gi')) {
    const rest = syl.slice(2);
    return rest ? `gui${rest}` : 'guih';
  }

  // Lone O / U: plain / "oo" (accented alone often fails on the neural voice).
  if (syl === 'o') {
    return 'o';
  }
  if (syl === 'u') {
    return 'oo';
  }

  // English "so" hijacks Tagalog pantig SO — force clear Filipino /so/.
  if (syl === 'so') {
    return 'sóh';
  }

  // CV ending in O: acute accent → short Filipino /o/ (tó), not English "toe"/"tooo".
  if (syl.length === 2 && syl[1] === 'o') {
    return `${syl[0]}ó`;
  }

  // CV ending in U: acute accent → short /u/ (pú), not English "poo" (puno→"pun").
  if (syl.length === 2 && syl[1] === 'u') {
    return `${syl[0]}ú`;
  }

  if (syl.length === 1 && FILIPINO_VOWEL_SPEAK[syl]) {
    return FILIPINO_VOWEL_SPEAK[syl];
  }
  if (syl.length === 2 && FILIPINO_VOWEL_SPEAK[syl[1]]) {
    return `${syl[0]}${FILIPINO_VOWEL_SPEAK[syl[1]]}`;
  }
  return syl;
}

/** Match generate-audio.py speak_text_for_word — natural Tagalog (not pantig-joined). */
function speakTextForWord(word: string): string {
  return word.trim().toLowerCase().replace(/-/g, ' ');
}

function normalizeKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[!?.…,]+$/g, '')
    .replace(/,/g, '')
    .replace(/\s+/g, '-')
    .replace(/_/g, '-');
}

function normalizeLang(value: string): string {
  return value.trim().toLowerCase().replace('_', '-');
}

function isFilipinoLanguage(language: string): boolean {
  const normalized = normalizeLang(language);
  return (
    normalized === 'fil' ||
    normalized === 'tl' ||
    normalized.startsWith('fil-') ||
    normalized.startsWith('tl-')
  );
}

async function ensureAudioMode(): Promise<void> {
  if (audioModeReady) {
    return;
  }

  await setAudioModeAsync({
    playsInSilentMode: true,
    shouldPlayInBackground: false,
    interruptionMode: 'duckOthers',
    allowsRecording: false,
  });
  audioModeReady = true;
}

function releasePlayer(player: AudioPlayer | null) {
  if (!player) {
    return;
  }
  try {
    player.pause();
  } catch {
    // ignore
  }
  try {
    player.remove();
  } catch {
    // ignore
  }
}

async function stopSound(): Promise<void> {
  resolvePlaybackDone();

  if (!currentPlayer) {
    return;
  }

  const previous = currentPlayer;
  currentPlayer = null;
  releasePlayer(previous);
}

async function playModule(
  moduleId: number,
  label: string,
  waitUntilDone = false,
): Promise<boolean> {
  try {
    await ensureAudioMode();
    await stopSound();
    await Speech.stop();

    // Wait until the asset is loaded before play() — otherwise some pantig
    // clips (esp. short ones) can start “silently” and never audibly play.
    const player = createAudioPlayer(moduleId, { updateInterval: 100 });
    player.volume = 1;
    currentPlayer = player;

    await new Promise<void>((resolve, reject) => {
      let settled = false;
      const finish = (err?: Error) => {
        if (settled) {
          return;
        }
        settled = true;
        clearTimeout(timeout);
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      };

      const timeout = setTimeout(() => {
        finish(new Error(`Timed out loading audio for "${label}"`));
      }, 4000);

      if (player.isLoaded) {
        finish();
        return;
      }

      player.addListener('playbackStatusUpdate', (status) => {
        if (status.isLoaded) {
          finish();
        }
      });
    });

    if (currentPlayer !== player) {
      releasePlayer(player);
      return false;
    }

    player.play();

    if (!waitUntilDone) {
      player.addListener('playbackStatusUpdate', (status) => {
        if (status.didJustFinish) {
          releasePlayer(player);
          if (currentPlayer === player) {
            currentPlayer = null;
          }
        }
      });
      return true;
    }

    await new Promise<void>((resolve) => {
      playbackDoneResolve = resolve;
      player.addListener('playbackStatusUpdate', (status) => {
        if (status.didJustFinish) {
          releasePlayer(player);
          if (currentPlayer === player) {
            currentPlayer = null;
          }
          resolvePlaybackDone();
        }
      });
    });

    return true;
  } catch (error) {
    if (__DEV__) {
      console.warn(`[audio] mp3 play failed for "${label}"`, error);
    }
    return false;
  }
}

async function resolveFilipinoVoice(): Promise<ResolvedVoice> {
  if (cachedVoice) {
    return cachedVoice;
  }

  if (!voiceLookupPromise) {
    voiceLookupPromise = (async () => {
      try {
        const voices = await Speech.getAvailableVoicesAsync();
        const filipinoVoice = voices.find((voice) =>
          isFilipinoLanguage(voice.language),
        );

        if (filipinoVoice) {
          cachedVoice = {
            language: filipinoVoice.language,
            voice: filipinoVoice.identifier,
            isFilipino: true,
          };
          return cachedVoice;
        }
      } catch {
        // ignore and fall through
      }

      cachedVoice = {
        language: Platform.OS === 'ios' ? 'fil-PH' : 'fil',
        isFilipino: false,
      };
      return cachedVoice;
    })();
  }

  return voiceLookupPromise;
}

async function speakWithFallback(
  text: string,
  options: SpeakOptions = {},
): Promise<void> {
  if (options.enabled === false || !text.trim()) {
    return;
  }

  try {
    await stopSound();
    await Speech.stop();
    const resolved = await resolveFilipinoVoice();

    if (__DEV__ && !resolved.isFilipino) {
      console.warn(
        `[audio] No Filipino system voice; using device TTS for "${text}"`,
      );
    }

    const speakArgs = {
      language: options.language ?? resolved.language,
      voice: resolved.voice,
      rate: options.rate ?? 0.85,
      pitch: 1.05,
    };

    if (!options.waitUntilDone) {
      Speech.speak(text, {
        ...speakArgs,
        onError: () => {
          // Graceful no-op if speech engine fails.
        },
      });
      return;
    }

    await new Promise<void>((resolve) => {
      Speech.speak(text, {
        ...speakArgs,
        onDone: () => resolve(),
        onStopped: () => resolve(),
        onError: () => resolve(),
      });
    });
  } catch {
    // Swallow — audio is optional for gameplay.
  }
}

function recordedModuleForPhrase(text: string): number | undefined {
  const key = normalizeKey(text);
  return (
    feedbackAudioModules[key] ??
    promptAudioModules[key] ??
    introAudioModules[key]
  );
}

export const audioService = {
  async speakText(text: string, options?: SpeakOptions): Promise<void> {
    if (options?.enabled === false) {
      return;
    }

    const moduleId = recordedModuleForPhrase(text);
    if (moduleId != null) {
      const played = await playModule(moduleId, text);
      if (played) {
        return;
      }
    }

    await speakWithFallback(text, options);
  },

  async speakSyllable(syllable: string, options?: SpeakOptions): Promise<void> {
    if (options?.enabled === false) {
      return;
    }

    const key = normalizeKey(syllable);
    const moduleId = syllableAudioModules[key];
    if (moduleId != null) {
      const played = await playModule(moduleId, key);
      if (played) {
        return;
      }
    }

    await speakWithFallback(speakTextForSyllable(syllable), options);
  },

  async speakWord(word: string, options?: SpeakOptions): Promise<void> {
    if (options?.enabled === false) {
      return;
    }

    const key = normalizeKey(word);
    const moduleId = wordAudioModules[key];
    if (moduleId != null) {
      const played = await playModule(moduleId, key);
      if (played) {
        return;
      }
    }

    // Same pantig rules as syllable audio / generate-audio.py (paso → pah-sóh, not "pass").
    await speakWithFallback(speakTextForWord(word), options);
  },

  async speakIntro(
    audioKey: string,
    fallbackText: string,
    options?: SpeakOptions,
  ): Promise<void> {
    if (options?.enabled === false) {
      return;
    }

    const key = normalizeKey(audioKey);
    const moduleId = introAudioModules[key];
    if (moduleId != null) {
      const played = await playModule(
        moduleId,
        key,
        options?.waitUntilDone === true,
      );
      if (played) {
        return;
      }
    }

    await speakWithFallback(fallbackText, {
      ...options,
      rate: options?.rate ?? 0.95,
    });
  },

  async speakSentence(
    params: {
      audioKey: string;
      fullText: string;
      blankSpeakText: string;
      mode: 'full' | 'blank';
    },
    options?: SpeakOptions,
  ): Promise<void> {
    if (options?.enabled === false) {
      return;
    }

    const key = normalizeKey(params.audioKey);
    const moduleId =
      params.mode === 'blank'
        ? sentenceBlankAudioModules[key]
        : sentenceFullAudioModules[key];

    if (moduleId != null) {
      const played = await playModule(
        moduleId,
        `${key}-${params.mode}`,
      );
      if (played) {
        return;
      }
    }

    await speakWithFallback(
      params.mode === 'blank' ? params.blankSpeakText : params.fullText,
      options,
    );
  },

  async hasFilipinoVoice(): Promise<boolean> {
    if (Object.keys(wordAudioModules).length > 0) {
      return true;
    }
    const resolved = await resolveFilipinoVoice();
    return resolved.isFilipino;
  },

  async hasRecordedWordAudio(): Promise<boolean> {
    return Object.keys(wordAudioModules).length > 0;
  },

  async stop(): Promise<void> {
    try {
      await stopSound();
      await Speech.stop();
    } catch {
      // ignore
    }
  },
};
