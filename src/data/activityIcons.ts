import type { ImageSourcePropType } from 'react-native';

import type { ActivityId } from '@/types/learning';

/**
 * Playful dino-themed PNG icons for map activity cards.
 */
export const activityIconById: Record<ActivityId, ImageSourcePropType> = {
  syllables: require('../../assets/activities/syllables.png'),
  'build-word': require('../../assets/activities/build-word.png'),
  'guess-word': require('../../assets/activities/guess-word.png'),
  'find-picture': require('../../assets/activities/find-picture.png'),
  'basahin-kard': require('../../assets/activities/basahin-kard.png'),
  sentences: require('../../assets/activities/sentences.png'),
};
