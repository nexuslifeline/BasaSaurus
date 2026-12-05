export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandom<T>(items: readonly T[], count: number): T[] {
  return shuffle(items).slice(0, Math.min(count, items.length));
}

/** Prefer unique picks; if count exceeds pool, reshuffle and fill. */
export function pickRandomFill<T>(items: readonly T[], count: number): T[] {
  if (items.length === 0 || count <= 0) {
    return [];
  }
  if (count <= items.length) {
    return pickRandom(items, count);
  }

  const result: T[] = [];
  while (result.length < count) {
    result.push(...shuffle(items));
  }
  return result.slice(0, count);
}
