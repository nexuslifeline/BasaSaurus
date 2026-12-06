import { useState } from 'react';

import { createKardDeck } from '@/data/kardDecks';
import { BasahinKardDeckSelect } from '@/features/basahin-kard/BasahinKardDeckSelect';
import { BasahinKardRound } from '@/features/basahin-kard/BasahinKardRound';
import type { KardDeckId, KardItem } from '@/types/learning';

export function BasahinKardGame() {
  const [selectedDeck, setSelectedDeck] = useState<KardDeckId | null>(null);
  const [cards, setCards] = useState<KardItem[]>([]);

  if (!selectedDeck) {
    return (
      <BasahinKardDeckSelect
        onSelectDeck={(deckId) => {
          setCards(createKardDeck(deckId));
          setSelectedDeck(deckId);
        }}
      />
    );
  }

  return (
    <BasahinKardRound
      key={`${selectedDeck}-${cards.map((card) => card.id).join('-')}`}
      deckId={selectedDeck}
      cards={cards}
      onBackToDecks={() => {
        setSelectedDeck(null);
        setCards([]);
      }}
    />
  );
}
