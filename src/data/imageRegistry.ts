import type { ImageSourcePropType } from 'react-native';

import { allWordDefinitions } from '@/data/words/index';

/**
 * Static image registry for word illustrations.
 * AUTO-synced by scripts/sync-image-registry.py — prefer regenerating over hand-edits.
 */

type ImageMap = Record<string, ImageSourcePropType>;

export const wordImageByKey: ImageMap = {
  'aso': require('../../assets/illustrations/level-1/aso.png'),
  'baka': require('../../assets/illustrations/level-1/baka.png'),
  'baso': require('../../assets/illustrations/level-1/baso.png'),
  'bata': require('../../assets/illustrations/level-1/bata.png'),
  'bibe': require('../../assets/illustrations/level-1/bibe.png'),
  'bola': require('../../assets/illustrations/level-1/bola.png'),
  'buko': require('../../assets/illustrations/level-1/buko.png'),
  'daga': require('../../assets/illustrations/level-1/daga.png'),
  'damo': require('../../assets/illustrations/level-1/damo.png'),
  'gata': require('../../assets/illustrations/level-1/gata.png'),
  'kama': require('../../assets/illustrations/level-1/kama.png'),
  'kape': require('../../assets/illustrations/level-1/kape.png'),
  'lobo': require('../../assets/illustrations/level-1/lobo.png'),
  'lupa': require('../../assets/illustrations/level-1/lupa.png'),
  'mata': require('../../assets/illustrations/level-1/mata.png'),
  'mesa': require('../../assets/illustrations/level-1/mesa.png'),
  'paso': require('../../assets/illustrations/level-1/paso.png'),
  'pera': require('../../assets/illustrations/level-1/pera.png'),
  'puno': require('../../assets/illustrations/level-1/puno.png'),
  'pusa': require('../../assets/illustrations/level-1/pusa.png'),
  'puso': require('../../assets/illustrations/level-1/puso.png'),
  'sapa': require('../../assets/illustrations/level-1/sapa.png'),
  'susi': require('../../assets/illustrations/level-1/susi.png'),
  'tasa': require('../../assets/illustrations/level-1/tasa.png'),
  'tubo': require('../../assets/illustrations/level-1/tubo.png'),
  'basura': require('../../assets/illustrations/level-2/basura.png'),
  'buwaya': require('../../assets/illustrations/level-2/buwaya.png'),
  'daliri': require('../../assets/illustrations/level-2/daliri.png'),
  'gitara': require('../../assets/illustrations/level-2/gitara.png'),
  'gumamela': require('../../assets/illustrations/level-2/gumamela.png'),
  'guyabano': require('../../assets/illustrations/level-2/guyabano.png'),
  'kabayo': require('../../assets/illustrations/level-2/kabayo.png'),
  'kabute': require('../../assets/illustrations/level-2/kabute.png'),
  'kalabasa': require('../../assets/illustrations/level-2/kalabasa.png'),
  'kalapati': require('../../assets/illustrations/level-2/kalapati.png'),
  'kamote': require('../../assets/illustrations/level-2/kamote.png'),
  'kawali': require('../../assets/illustrations/level-2/kawali.png'),
  'kusina': require('../../assets/illustrations/level-2/kusina.png'),
  'lababo': require('../../assets/illustrations/level-2/lababo.png'),
  'maleta': require('../../assets/illustrations/level-2/maleta.png'),
  'manika': require('../../assets/illustrations/level-2/manika.png'),
  'palaka': require('../../assets/illustrations/level-2/palaka.png'),
  'papaya': require('../../assets/illustrations/level-2/papaya.png'),
  'paruparo': require('../../assets/illustrations/level-2/paruparo.png'),
  'patola': require('../../assets/illustrations/level-2/patola.png'),
  'pipino': require('../../assets/illustrations/level-2/pipino.png'),
  'raketa': require('../../assets/illustrations/level-2/raketa.png'),
  'regalo': require('../../assets/illustrations/level-2/regalo.png'),
  'telepono': require('../../assets/illustrations/level-2/telepono.png'),
  'tutubi': require('../../assets/illustrations/level-2/tutubi.png'),
  'araw': require('../../assets/illustrations/level-3/araw.png'),
  'bahay': require('../../assets/illustrations/level-3/bahay.png'),
  'bisikleta': require('../../assets/illustrations/level-3/bisikleta.png'),
  'bituin': require('../../assets/illustrations/level-3/bituin.png'),
  'bulaklak': require('../../assets/illustrations/level-3/bulaklak.png'),
  'buwan': require('../../assets/illustrations/level-3/buwan.png'),
  'elepante': require('../../assets/illustrations/level-3/elepante.png'),
  'eroplano': require('../../assets/illustrations/level-3/eroplano.png'),
  'gatas': require('../../assets/illustrations/level-3/gatas.png'),
  'gulay': require('../../assets/illustrations/level-3/gulay.png'),
  'ibon': require('../../assets/illustrations/level-3/ibon.png'),
  'ilog': require('../../assets/illustrations/level-3/ilog.png'),
  'kalabaw': require('../../assets/illustrations/level-3/kalabaw.png'),
  'kamatis': require('../../assets/illustrations/level-3/kamatis.png'),
  'kutsara': require('../../assets/illustrations/level-3/kutsara.png'),
  'mangga': require('../../assets/illustrations/level-3/mangga.png'),
  'pagong': require('../../assets/illustrations/level-3/pagong.png'),
  'pakwan': require('../../assets/illustrations/level-3/pakwan.png'),
  'payong': require('../../assets/illustrations/level-3/payong.png'),
  'pinya': require('../../assets/illustrations/level-3/pinya.png'),
  'pulis': require('../../assets/illustrations/level-3/pulis.png'),
  'saging': require('../../assets/illustrations/level-3/saging.png'),
  'sapatos': require('../../assets/illustrations/level-3/sapatos.png'),
  'sorbetes': require('../../assets/illustrations/level-3/sorbetes.png'),
  'talong': require('../../assets/illustrations/level-3/talong.png'),
  'tinapay': require('../../assets/illustrations/level-3/tinapay.png'),
  'ulap': require('../../assets/illustrations/level-3/ulap.png'),
};

export const wordImageById: ImageMap = {};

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
