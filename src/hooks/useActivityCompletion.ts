import { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';

import { useProgress } from '@/hooks/useProgress';
import type { ActivityId } from '@/types/learning';

export function useActivityCompletion(params: {
  activityId: ActivityId;
  completed: boolean;
  starsEarned: number;
  totalQuestions: number;
}) {
  const router = useRouter();
  const { recordActivityCompletion } = useProgress();
  const savedRef = useRef(false);

  useEffect(() => {
    if (!params.completed || savedRef.current) {
      return;
    }

    savedRef.current = true;
    void (async () => {
      await recordActivityCompletion(
        params.activityId,
        params.starsEarned,
        params.totalQuestions,
      );
      router.replace({
        pathname: '/result',
        params: {
          activity: params.activityId,
          stars: String(params.starsEarned),
        },
      });
    })();
  }, [
    params.activityId,
    params.completed,
    params.starsEarned,
    params.totalQuestions,
    recordActivityCompletion,
    router,
  ]);
}
