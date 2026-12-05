import type { ImageSourcePropType } from 'react-native';

import { allWordDefinitions } from '@/data/words/index';

/**
 * Static image registry for word illustrations.
 *
 * When final 3D cartoon PNGs are ready, import them at the top of this file
 * and map each word id / imageKey here. React Native cannot resolve dynamic paths.
 *
 * Expected files:
 *   assets/illustrations/level-1/pusa.png
 *   assets/illustrations/level-2/mangga.png
 *   assets/illustrations/level-3/elepante.png
 *   ...
 *
 * Example:
 *   import pusa from '../../assets/illustrations/level-1/pusa.png';
 *   export const wordImageByKey = { pusa };
 */

type ImageMap = Record<string, ImageSourcePropType>;

/** Populated as real PNG/WebP assets are added. Empty = use SVG placeholders. */
export const wordImageByKey: ImageMap = {
  // Level 1
  // pusa: require('../../assets/illustrations/level-1/pusa.png'),
};

export const wordImageById: ImageMap = {
  // 'l1-pusa': require('../../assets/illustrations/level-1/pusa.png'),
};

export function getWordImageSource(
  imageKey: string,
  wordId?: string,
): ImageSourcePropType | null {
  if (wordId && wordImageById[wordId]) {
    return wordImageById[wordId];
  }
  return wordImageByKey[imageKey] ?? null;
}

export function getMissingIllustrationKeys(): string[] {
  return allWordDefinitions
    .map((word) => word.imageKey)
    .filter((key, index, list) => list.indexOf(key) === index)
    .filter((key) => !wordImageByKey[key]);
}
