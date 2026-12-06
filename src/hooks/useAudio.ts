import { useCallback } from 'react';

import { audioService } from '@/services/audioService';
import { useProgress } from '@/hooks/useProgress';

export function useAudio() {
  const { progress } = useProgress();

  const speak = useCallback(
    async (text: string) => {
      return audioService.speakText(text, { enabled: progress.soundEnabled });
    },
    [progress.soundEnabled],
  );

  const speakSyllable = useCallback(
    async (syllable: string) => {
      return audioService.speakSyllable(syllable, {
        enabled: progress.soundEnabled,
      });
    },
    [progress.soundEnabled],
  );

  const speakWord = useCallback(
    async (word: string) => {
      return audioService.speakWord(word, { enabled: progress.soundEnabled });
    },
    [progress.soundEnabled],
  );

  const speakSentence = useCallback(
    async (params: {
      audioKey: string;
      fullText: string;
      blankSpeakText: string;
      mode: 'full' | 'blank';
    }) => {
      return audioService.speakSentence(params, {
        enabled: progress.soundEnabled,
      });
    },
    [progress.soundEnabled],
  );

  const speakMadalas = useCallback(
    async (text: string) => {
      return audioService.speakMadalas(text, {
        enabled: progress.soundEnabled,
      });
    },
    [progress.soundEnabled],
  );

  const speakIntro = useCallback(
    async (
      audioKey: string,
      fallbackText: string,
      options?: { waitUntilDone?: boolean },
    ) => {
      return audioService.speakIntro(audioKey, fallbackText, {
        enabled: progress.soundEnabled,
        waitUntilDone: options?.waitUntilDone,
      });
    },
    [progress.soundEnabled],
  );

  const stop = useCallback(async () => {
    await audioService.stop();
  }, []);

  return {
    speak,
    speakSyllable,
    speakWord,
    speakSentence,
    speakMadalas,
    speakIntro,
    stop,
    soundEnabled: progress.soundEnabled,
  };
}
