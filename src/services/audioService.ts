import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';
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
let currentSound: Audio.Sound | null = null;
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
  o: 'ooo',
  u: 'oo',
};

function speakTextForSyllable(syllable: string): string {
  const syl = syllable.trim().toLowerCase();
  if (!syl) {
    return syl;
  }
  if (syl.length === 1 && FILIPINO_VOWEL_SPEAK[syl]) {
    return FILIPINO_VOWEL_SPEAK[syl];
  }
  if (syl.length === 2 && FILIPINO_VOWEL_SPEAK[syl[1]]) {
    return `${syl[0]}${FILIPINO_VOWEL_SPEAK[syl[1]]}`;
  }
  return syl;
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

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    playsInSilentModeIOS: true,
    staysActiveInBackground: false,
    interruptionModeIOS: InterruptionModeIOS.DuckOthers,
    interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
    shouldDuckAndroid: true,
    playThroughEarpieceAndroid: false,
  });
  audioModeReady = true;
}

async function stopSound(): Promise<void> {
  resolvePlaybackDone();

  if (!currentSound) {
    return;
  }

  const previous = currentSound;
  currentSound = null;
  try {
    await previous.stopAsync();
  } catch {
    // ignore
  }
  try {
    await previous.unloadAsync();
  } catch {
    // ignore
  }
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

    const { sound } = await Audio.Sound.createAsync(moduleId, {
      shouldPlay: true,
      volume: 1,
    });
    currentSound = sound;

    if (!waitUntilDone) {
      sound.setOnPlaybackStatusUpdate((status) => {
        if (!status.isLoaded) {
          return;
        }
        if (status.didJustFinish) {
          void sound.unloadAsync().catch(() => undefined);
          if (currentSound === sound) {
            currentSound = null;
          }
        }
      });
      return true;
    }

    await new Promise<void>((resolve) => {
      playbackDoneResolve = resolve;
      sound.setOnPlaybackStatusUpdate((status) => {
        if (!status.isLoaded) {
          return;
        }
        if (status.didJustFinish) {
          void sound.unloadAsync().catch(() => undefined);
          if (currentSound === sound) {
            currentSound = null;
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

    await speakWithFallback(word, options);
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
