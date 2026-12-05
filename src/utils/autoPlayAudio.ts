import {
  AUTO_PLAY_DELAY_MS,
  AUTO_PLAY_RETRY_MS,
} from '@/constants/gameplay';

/**
 * Question auto-play with one retry.
 * Covers intro→game handoff races where the first playModule returns false
 * after a spurious stop/epoch bump — without fighting intentional Skip/Back.
 */
export function scheduleQuestionAutoPlay(
  play: () => Promise<boolean>,
  options?: { delayMs?: number; retryMs?: number },
): ReturnType<typeof setTimeout> {
  const delayMs = options?.delayMs ?? AUTO_PLAY_DELAY_MS;
  const retryMs = options?.retryMs ?? AUTO_PLAY_RETRY_MS;

  return setTimeout(() => {
    void (async () => {
      const ok = await play();
      if (ok) {
        return;
      }
      await new Promise<void>((resolve) => setTimeout(resolve, retryMs));
      await play();
    })();
  }, delayMs);
}
