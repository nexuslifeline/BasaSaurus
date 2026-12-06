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
  madalasAudioModules,
  promptAudioModules,
  sentenceBlankAudioModules,
  sentenceFullAudioModules,
  syllableAudioModules,
  wordAudioModules,
} from '@/audio/audioManifest';

/** Display text → TTS-safe speak for madalas na salita (ng ≈ /nang/). */
const MADALAS_SPEAK: Record<string, string> = {
  ng: 'nang',
  o: 'oh',
};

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
/** Bumped on every new speak/stop so in-flight loads never play or clear a newer clip. */
let playEpoch = 0;

function resolvePlaybackDone() {
  const resolve = playbackDoneResolve;
  playbackDoneResolve = null;
  resolve?.();
}

function nextPlayEpoch(): number {
  playEpoch += 1;
  // Unblock waitUntilDone waiters superseded by a newer speak/stop.
  resolvePlaybackDone();
  return playEpoch;
}

function isCurrentEpoch(epoch: number): boolean {
  return epoch === playEpoch;
}

function stopSpeechFireAndForget(): void {
  try {
    void Speech.stop();
  } catch {
    // ignore
  }
}

/** Match generate-audio.py — Abakada pantig: ah/eh/ee/oh/ooh (no acute ó). */
const FILIPINO_VOWEL_SPEAK: Record<string, string> = {
  a: 'ah',
  e: 'eh',
  i: 'ee',
  o: 'oh',
  u: 'ooh',
};

function speakTextForSyllable(syllable: string): string {
  const syl = syllable.trim().toLowerCase();
  if (!syl) {
    return syl;
  }

  // Tagalog G is always hard /g/ — never English soft J (/dʒ/).
  // Spanish-style "gue"/"gui" keeps hard G for neural TTS.
  if (syl.startsWith('ge')) {
    const rest = syl.slice(2);
    return rest ? `gue${rest}` : 'gueh';
  }
  if (syl.startsWith('gi')) {
    const rest = syl.slice(2);
    return rest ? `gui${rest}` : 'guee';
  }

  // Pantig NU → "nuu" (bare "nu"/"nooh"/"noo" → English "new").
  if (syl === 'nu') {
    return 'nuu';
  }

  // Lone Abakada pantig I → "ih" (Tagalog /i/; bare "ee"/"eee" drift English-y).
  if (syl === 'i') {
    return 'ih';
  }

  // Lone U → "ooh" via the vowel map (bare "u"/"uu"/"oo" → English "you").
  const last = syl[syl.length - 1];
  if (FILIPINO_VOWEL_SPEAK[last]) {
    return `${syl.slice(0, -1)}${FILIPINO_VOWEL_SPEAK[last]}`;
  }
  return syl;
}

/** Match generate-audio.py — words this voice misreads as English. */
const WORD_SPEAK_OVERRIDES: Record<string, string> = {
  bibe: 'beebeh',
  // TTS-only respelling; on-screen word stays SORBETES.
  sorbetes: 'sor-beh-test',
};

/** Match generate-audio.py speak_text_for_word — natural Tagalog (not pantig-joined). */
function speakTextForWord(word: string): string {
  const cleaned = word.trim().toLowerCase().replace(/-/g, ' ');
  return WORD_SPEAK_OVERRIDES[cleaned] ?? cleaned;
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

/** Stop current mp3 without bumping epoch (caller owns epoch). */
function stopSoundSync(): void {
  resolvePlaybackDone();

  if (!currentPlayer) {
    return;
  }

  const previous = currentPlayer;
  currentPlayer = null;
  releasePlayer(previous);
}

/**
 * Invalidate in-flight audio and stop whatever is playing.
 * Newer speak/stop calls bump playEpoch so stale loads never resume.
 */
async function interruptPlayback(): Promise<void> {
  nextPlayEpoch();
  stopSoundSync();
  stopSpeechFireAndForget();
}

async function waitUntilPlayerLoaded(
  player: AudioPlayer,
  label: string,
  epoch: number,
): Promise<void> {
  if (player.isLoaded || !isCurrentEpoch(epoch)) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    let settled = false;
    let subscription: { remove: () => void } | null = null;

    const finish = (err?: Error) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timeout);
      clearInterval(poll);
      try {
        subscription?.remove();
      } catch {
        // ignore
      }
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    };

    const timeout = setTimeout(() => {
      finish(new Error(`Timed out loading audio for "${label}"`));
    }, 2500);

    // Tight poll so a newer tap can abort without waiting for status ticks.
    const poll = setInterval(() => {
      if (!isCurrentEpoch(epoch) || player.isLoaded) {
        finish();
      }
    }, 16);

    subscription = player.addListener('playbackStatusUpdate', (status) => {
      if (!isCurrentEpoch(epoch) || status.isLoaded) {
        finish();
      }
    });

    if (player.isLoaded || !isCurrentEpoch(epoch)) {
      finish();
    }
  });
}

async function playModule(
  moduleId: number,
  label: string,
  waitUntilDone = false,
): Promise<boolean> {
  const epoch = nextPlayEpoch();
  // Cut any current clip immediately so the new tap isn't stuck behind a load gate.
  stopSoundSync();
  stopSpeechFireAndForget();

  if (!isCurrentEpoch(epoch)) {
    return false;
  }

  try {
    await ensureAudioMode();

    if (!isCurrentEpoch(epoch)) {
      return false;
    }

    // Faster status ticks → quicker isLoaded / didJustFinish.
    const player = createAudioPlayer(moduleId, { updateInterval: 50 });
    player.volume = 1;
    currentPlayer = player;

    await waitUntilPlayerLoaded(player, label, epoch);

    if (!isCurrentEpoch(epoch) || currentPlayer !== player) {
      releasePlayer(player);
      if (currentPlayer === player) {
        currentPlayer = null;
      }
      return false;
    }

    const clearIfCurrent = () => {
      if (!isCurrentEpoch(epoch)) {
        return;
      }
      if (currentPlayer === player) {
        currentPlayer = null;
      }
      releasePlayer(player);
      resolvePlaybackDone();
    };

    player.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish) {
        clearIfCurrent();
      }
    });

    player.play();

    if (!waitUntilDone) {
      return true;
    }

    if (!isCurrentEpoch(epoch)) {
      return false;
    }

    await new Promise<void>((resolve) => {
      playbackDoneResolve = resolve;
    });

    return isCurrentEpoch(epoch);
  } catch (error) {
    if (__DEV__) {
      console.warn(`[audio] mp3 play failed for "${label}"`, error);
    }
    if (currentPlayer) {
      const abandoned = currentPlayer;
      currentPlayer = null;
      releasePlayer(abandoned);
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
): Promise<boolean> {
  if (options.enabled === false || !text.trim()) {
    return false;
  }

  const epoch = nextPlayEpoch();
  stopSoundSync();
  stopSpeechFireAndForget();

  if (!isCurrentEpoch(epoch)) {
    return false;
  }

  try {
    const resolved = await resolveFilipinoVoice();

    if (!isCurrentEpoch(epoch)) {
      return false;
    }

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
      return isCurrentEpoch(epoch);
    }

    await new Promise<void>((resolve) => {
      playbackDoneResolve = resolve;
      Speech.speak(text, {
        ...speakArgs,
        onDone: () => resolvePlaybackDone(),
        onStopped: () => resolvePlaybackDone(),
        onError: () => resolvePlaybackDone(),
      });
    });

    return isCurrentEpoch(epoch);
  } catch {
    // Swallow — audio is optional for gameplay.
    return false;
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
  /** @returns false if disabled, interrupted, or play failed (caller may retry). */
  async speakText(text: string, options?: SpeakOptions): Promise<boolean> {
    if (options?.enabled === false) {
      return false;
    }

    const moduleId = recordedModuleForPhrase(text);
    if (moduleId != null) {
      // Have a Filipino mp3 — never English-fallback if play was interrupted/failed.
      return playModule(moduleId, text);
    }

    return speakWithFallback(text, options);
  },

  /** @returns false if disabled, interrupted, or play failed (caller may retry). */
  async speakSyllable(
    syllable: string,
    options?: SpeakOptions,
  ): Promise<boolean> {
    if (options?.enabled === false) {
      return false;
    }

    const key = normalizeKey(syllable);
    const moduleId = syllableAudioModules[key];
    if (moduleId != null) {
      return playModule(moduleId, key);
    }

    return speakWithFallback(speakTextForSyllable(syllable), options);
  },

  /** @returns false if disabled, interrupted, or play failed (caller may retry). */
  async speakWord(word: string, options?: SpeakOptions): Promise<boolean> {
    if (options?.enabled === false) {
      return false;
    }

    const key = normalizeKey(word);
    const moduleId = wordAudioModules[key];
    if (moduleId != null) {
      return playModule(moduleId, key);
    }

    return speakWithFallback(speakTextForWord(word), options);
  },

  /** Madalas na salita (pantukoy + pang-ugnay + high-frequency). */
  async speakMadalas(
    text: string,
    options?: SpeakOptions,
  ): Promise<boolean> {
    if (options?.enabled === false) {
      return false;
    }

    const key = normalizeKey(text);
    const moduleId = madalasAudioModules[key];
    if (moduleId != null) {
      return playModule(moduleId, key);
    }

    const speak = MADALAS_SPEAK[key] ?? text.trim().toLowerCase();
    return speakWithFallback(speak, options);
  },

  /** @returns false if disabled, interrupted, or play failed. */
  async speakIntro(
    audioKey: string,
    fallbackText: string,
    options?: SpeakOptions,
  ): Promise<boolean> {
    if (options?.enabled === false) {
      return false;
    }

    const key = normalizeKey(audioKey);
    const moduleId = introAudioModules[key];
    if (moduleId != null) {
      // Back/skip interrupts the intro mp3 → playModule returns false.
      // Must NOT fall through to device TTS (English accent re-reading instructions).
      return playModule(moduleId, key, options?.waitUntilDone === true);
    }

    return speakWithFallback(fallbackText, {
      ...options,
      rate: options?.rate ?? 0.95,
    });
  },

  /** @returns false if disabled, interrupted, or play failed (caller may retry). */
  async speakSentence(
    params: {
      audioKey: string;
      fullText: string;
      blankSpeakText: string;
      mode: 'full' | 'blank';
    },
    options?: SpeakOptions,
  ): Promise<boolean> {
    if (options?.enabled === false) {
      return false;
    }

    const key = normalizeKey(params.audioKey);
    const moduleId =
      params.mode === 'blank'
        ? sentenceBlankAudioModules[key]
        : sentenceFullAudioModules[key];

    if (moduleId != null) {
      return playModule(moduleId, `${key}-${params.mode}`);
    }

    return speakWithFallback(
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
      await interruptPlayback();
    } catch {
      // ignore
    }
  },
};
