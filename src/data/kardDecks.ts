import { syllableCatalog } from '@/data/syllables';
import { allWordDefinitions } from '@/data/words';
import type { KardDeckId, KardItem } from '@/types/learning';
import { shuffle } from '@/utils/shuffle';

/**
 * High-frequency Tagalog words for early reading:
 * pantukoy + pang-ugnay + other madalas na salita.
 */
export const MADALAS_NA_SALITA = [
  // Pantukoy (pambalana + pantangi)
  'ang',
  'ng',
  'sa',
  'mga',
  'si',
  'ni',
  'kay',
  'sina',
  'nina',
  'kina',
  // Pang-ugnay / connectors
  'ay',
  'at',
  'na',
  'o',
  'kung',
  'kapag',
  'para',
  'pero',
  'dahil',
  'upang',
  // Other early high-frequency words
  'may',
  'wala',
  'ito',
  'iyan',
  'iyon',
] as const;

export interface KardDeckDefinition {
  id: KardDeckId;
  title: string;
  description: string;
  accentColor: string;
}

export const kardDecks: KardDeckDefinition[] = [
  {
    id: 'pantig',
    title: 'Pantig',
    description: `Lahat ng pantig (${syllableCatalog.length})`,
    accentColor: '#5BBF6A',
  },
  {
    id: 'salita',
    title: 'Salita',
    description: `Lahat ng salita (${allWordDefinitions.length})`,
    accentColor: '#FF8C42',
  },
  {
    id: 'madalas',
    title: 'Madalas na salita',
    description: `Mga karaniwang salita (${MADALAS_NA_SALITA.length})`,
    accentColor: '#E8A838',
  },
];

export function createKardDeck(deckId: KardDeckId): KardItem[] {
  if (deckId === 'madalas') {
    return shuffle([...MADALAS_NA_SALITA]).map((text, index) => ({
      id: `madalas-${index + 1}-${text}`,
      text,
      audioKind: 'madalas' as const,
    }));
  }

  if (deckId === 'pantig') {
    // Full abakada pantig set — not capped by questions-per-round.
    return shuffle([...syllableCatalog]).map((syllable, index) => ({
      id: `pantig-${index + 1}-${syllable.toLowerCase()}`,
      text: syllable,
      audioKind: 'syllable' as const,
    }));
  }

  // Full word bank — same as pantig/madalas, not capped by questions-per-round.
  return shuffle([...allWordDefinitions]).map((word, index) => ({
    id: `salita-${index + 1}-${word.id}`,
    text: word.word,
    imageKey: word.imageKey,
    audioKind: 'word' as const,
  }));
}
