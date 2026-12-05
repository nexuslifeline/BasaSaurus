import type { ImageSourcePropType } from 'react-native';

import type { MascotExpression } from '@/types/game';

/**
 * Soft 3D PNG mascot art. Missing expressions fall back to SVG.
 * Home uses the excited hero; other screens reuse the same plate for now.
 */
const biboExcited = require('../../assets/characters/mascot/bibo-excited.png');

export const mascotImageByExpression: Partial<
  Record<MascotExpression, ImageSourcePropType>
> = {
  excited: biboExcited,
  happy: biboExcited,
  celebrating: biboExcited,
  encouraging: biboExcited,
  surprised: biboExcited,
  thinking: biboExcited,
};

export function getMascotImage(
  expression: MascotExpression,
): ImageSourcePropType | null {
  return mascotImageByExpression[expression] ?? null;
}
