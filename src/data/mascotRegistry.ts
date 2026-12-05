import type { ImageSourcePropType } from 'react-native';

import type { MascotExpression } from '@/types/game';

/**
 * Soft 3D PNG mascot art. Missing expressions fall back to SVG.
 */
const biboExcited = require('../../assets/characters/mascot/bibo-excited.png');
const biboWave = require('../../assets/characters/mascot/bibo-wave.png');

export const mascotImageByExpression: Partial<
  Record<MascotExpression, ImageSourcePropType>
> = {
  excited: biboExcited,
  happy: biboExcited,
  celebrating: biboExcited,
  encouraging: biboExcited,
  surprised: biboExcited,
  thinking: biboExcited,
  waving: biboWave,
};

export function getMascotImage(
  expression: MascotExpression,
): ImageSourcePropType | null {
  return mascotImageByExpression[expression] ?? null;
}
